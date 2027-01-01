jest.mock("@flow-js/garmin-connect", () => ({
  GarminConnect: jest.fn().mockImplementation(() => ({
    login: jest.fn().mockResolvedValue(true),
    getUserProfile: jest.fn().mockResolvedValue({ userName: "tester" }),
    getWorkouts: jest.fn().mockResolvedValue([]),
    getWorkoutDetail: jest.fn().mockResolvedValue({ workoutSegments: [] }),
    scheduleWorkout: jest.fn().mockResolvedValue({}),
  })),
}));

import WorkoutEditor from "../workoutEditor";
import { GarminClient } from "../shared/garminClient";
import { WeeklyWorkoutPlan } from "../shared/types";

describe("WorkoutEditor", () => {
  let editor: WorkoutEditor;
  let garminClient: GarminClient;

  beforeEach(() => {
    garminClient = new GarminClient("test@example.com", "password123", true);
    editor = new WorkoutEditor(garminClient);
  });

  describe("Workout Plan Validation", () => {
    it("should validate valid workout plan", () => {
      const plan: WeeklyWorkoutPlan = {
        generatedAt: new Date().toISOString(),
        weekStart: "2026-02-01",
        weekEnd: "2026-02-07",
        workouts: [
          {
            workoutId: 1,
            workoutName: "Monday Workout",
            scheduledDate: "2026-02-02",
          },
        ],
      };

      expect(() =>
        (editor as any).validateWorkoutPlan(plan)
      ).not.toThrow();
    });

    it("should reject plan with missing weekStart", () => {
      const plan: any = {
        generatedAt: new Date().toISOString(),
        weekEnd: "2026-02-07",
        workouts: [],
      };

      expect(() =>
        (editor as any).validateWorkoutPlan(plan)
      ).toThrow("Invalid workout plan");
    });

    it("should reject plan with missing workoutName", () => {
      const plan: any = {
        generatedAt: new Date().toISOString(),
        weekStart: "2026-02-01",
        weekEnd: "2026-02-07",
        workouts: [{ workoutId: 1 }],
      };

      expect(() =>
        (editor as any).validateWorkoutPlan(plan)
      ).toThrow("workout name missing");
    });
  });

  describe("Workout Plan Parsing", () => {
    it("should parse a workout plan from JSON text", () => {
      const plan: WeeklyWorkoutPlan = {
        generatedAt: new Date().toISOString(),
        weekStart: "2026-02-01",
        weekEnd: "2026-02-07",
        workouts: [
          {
            workoutId: 1,
            workoutName: "Chest Day",
            scheduledDate: "2026-02-02",
            steps: [
              {
                stepType: "interval",
                exerciseName: "BARBELL_BENCH_PRESS",
                endCondition: "reps",
                endConditionValue: 8,
                reps: 8,
                weight: 225,
              },
            ],
          },
        ],
      };

      const imported = editor.parseWorkoutPlan(JSON.stringify(plan, null, 2));

      expect(imported.weekStart).toBe("2026-02-01");
      expect(imported.workouts[0].workoutName).toBe("Chest Day");
      expect(imported.workouts[0].steps).toBeDefined();
    });

    it("should reject text that is not JSON", () => {
      expect(() => editor.parseWorkoutPlan("not valid json")).toThrow();
    });
  });

  describe("Exercise Category Validation", () => {
    it("should reject workout steps with unknown exercise names", () => {
      const workout: any = {
        workoutName: "Unknown Exercise Test",
        steps: [
          {
            stepType: "exercise",
            exerciseName: "NOT_A_REAL_EXERCISE",
            endCondition: "reps",
            endConditionValue: 8,
            reps: 8,
            targetType: "no.target",
          },
        ],
      };

      expect(() => (editor as any).validateWorkout(workout)).toThrow(
        "Unknown exerciseName"
      );
    });

    it("should accept exercise names that normalize to JSON map keys", () => {
      const workout: any = {
        workoutName: "Normalized Exercise Test",
        steps: [
          {
            stepType: "exercise",
            exerciseName: "Barbell Bench Press",
            endCondition: "reps",
            endConditionValue: 8,
            reps: 8,
            targetType: "no.target",
          },
        ],
      };

      expect(() => (editor as any).validateWorkout(workout)).not.toThrow();
    });
  });

  describe("Workout Steps Transformation", () => {
    it("should transform workout steps correctly", () => {
      const transform = (editor as any).transformWorkoutSteps.bind(editor);

      const rawSteps = [
        {
          type: "ExecutableStepDTO",
          stepType: { stepTypeKey: "interval" },
          exerciseName: "Bench Press",
          targetType: { workoutTargetTypeKey: "zone" },
          targetValueOne: 4,
          targetValueTwo: 8,
          weightValue: 225,
          stepOrder: 0,
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 8,
        },
        {
          type: "ExecutableStepDTO",
          stepType: { stepTypeKey: "rest" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 120,
          stepOrder: 1,
        },
      ];

      const steps = transform(rawSteps);

      expect(steps.length).toBe(1);
      expect(steps[0].exerciseName).toBe("Bench Press");
      expect(steps[0].targetValueOne).toBe(4);
      expect(steps[0].restTimeSeconds).toBe(120);
      expect(steps[0].reps).toBe(8);
    });

    it("should handle null/undefined steps", () => {
      const transform = (editor as any).transformWorkoutSteps.bind(editor);

      expect(transform(null)).toEqual([]);
      expect(transform(undefined)).toEqual([]);
      expect(transform([])).toEqual([]);
    });

    it("should convert Garmin weight format", () => {
      const transform = (editor as any).transformWorkoutSteps.bind(editor);

      const stepsInPounds = [
        {
          type: "ExecutableStepDTO",
          stepType: { stepTypeKey: "interval" },
          weightValue: 99.99947750443862,
          weightUnit: { unitKey: "pound", factor: 453.59237 },
          stepOrder: 0,
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 5,
        },
      ];

      let steps = transform(stepsInPounds);
      expect(steps[0].weight).toBe(100);

      const stepsInGrams = [
        {
          type: "ExecutableStepDTO",
          stepType: { stepTypeKey: "interval" },
          weightValue: 102261,
          stepOrder: 0,
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 5,
        },
      ];

      steps = transform(stepsInGrams);
      expect(steps[0].weight).toBeCloseTo(225, 0);
    });
  });

  describe("Helper Methods", () => {
    it("should format exercise names", () => {
      const format = (editor as any).formatExerciseName.bind(editor);

      expect(format("BARBELL_BENCH_PRESS")).toBe("Barbell Bench Press");
      expect(format("DUMBBELL_SQUAT")).toBe("Dumbbell Squat");
      expect(format(undefined)).toBe("Unknown Exercise");
    });

    it("should convert Garmin weight to lbs", () => {
      const convert = (editor as any).convertGarminWeight.bind(editor);

      expect(convert(0)).toBe(0);
      
      expect(convert(100, { unitKey: "pound", factor: 453.59237 })).toBe(100);
      expect(convert(99.99947750443862, { unitKey: "pound" })).toBe(100);
      expect(convert(99999 / 453.59237, { unitKey: "pound" })).toBe(220.46);

      expect(convert(453.59237)).toBe(1);
      expect(convert(102058)).toBe(225);
      expect(convert(100000)).toBe(220.46);
    });
  });

  describe("Workout Step Transformation", () => {
    it("should flatten nested RepeatGroupDTO structures", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "warmup" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 300,
        },
        {
          type: "RepeatGroupDTO",
          stepOrder: 2,
          numberOfIterations: 3,
          workoutSteps: [
            {
              type: "ExecutableStepDTO",
              stepOrder: 3,
              stepType: { stepTypeKey: "interval" },
              exerciseName: "BARBELL_SQUAT",
              endCondition: { conditionTypeKey: "reps" },
              endConditionValue: 10,
            },
            {
              type: "ExecutableStepDTO",
              stepOrder: 4,
              stepType: { stepTypeKey: "rest" },
              endCondition: { conditionTypeKey: "time" },
              endConditionValue: 60,
            },
          ],
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed).toHaveLength(2);
      expect(transformed[0].stepType).toBe("warmup");
      expect(transformed[0].stepOrder).toBe(1);
      expect(transformed[1].stepType).toBe("interval");
      expect(transformed[1].numberOfRepeats).toBe(3);
      expect(transformed[1].restTimeSeconds).toBe(60);
      expect(transformed[1].stepOrder).toBe(2);
    });

    it("should merge only first rest step into preceding exercise", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "interval" },
          exerciseName: "BARBELL_BENCH_PRESS",
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 10,
        },
        {
          type: "ExecutableStepDTO",
          stepOrder: 2,
          stepType: { stepTypeKey: "rest" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 90,
        },
        {
          type: "ExecutableStepDTO",
          stepOrder: 3,
          stepType: { stepTypeKey: "rest" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 60,
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed).toHaveLength(2);
      expect(transformed[0].restTimeSeconds).toBe(90);
      expect(transformed[1].stepType).toBe("rest");
      expect(transformed[1].durationSeconds).toBe(60);
    });

    it("keeps a rest that ends on the lap button through a round trip, whatever value Garmin gives it", () => {
      const rest = (value: number | null) => ({
        type: "ExecutableStepDTO", stepType: { stepTypeKey: "rest" }, endCondition: { conditionTypeKey: "lap.button" }, endConditionValue: value,
      });
      const lift = (exerciseName: string) => ({
        type: "ExecutableStepDTO", stepType: { stepTypeKey: "interval" }, exerciseName, endCondition: { conditionTypeKey: "reps" }, endConditionValue: 10,
      });
      for (const value of [10, 0, null]) {
        const steps = (editor as any).transformWorkoutSteps([
          { type: "RepeatGroupDTO", numberOfIterations: 3, workoutSteps: [lift("BARBELL_ROW"), rest(value), lift("PUSH_UP")] },
        ]);
        expect(steps.map((s: any) => [s.exerciseName, s.restUntilLap, s.restTimeSeconds])).toEqual([["BARBELL_ROW", true, undefined], ["PUSH_UP", undefined, undefined]]);
        const [group] = (editor as any).unflattenSteps(steps);
        expect(group.workoutSteps.map((s: any) => [s.stepType.stepTypeKey, s.endCondition.conditionTypeKey])).toEqual([["interval", "reps"], ["rest", "lap.button"], ["interval", "reps"]]);
      }
    });

    it("keeps a lap rest that follows a repeat out of the repeat", () => {
      const steps = (editor as any).transformWorkoutSteps([
        { type: "RepeatGroupDTO", numberOfIterations: 3, workoutSteps: [{ stepType: { stepTypeKey: "interval" }, endCondition: { conditionTypeKey: "reps" }, endConditionValue: 10 }] },
        { type: "ExecutableStepDTO", stepType: { stepTypeKey: "rest" }, endCondition: { conditionTypeKey: "lap.button" }, endConditionValue: 0 },
      ]);
      expect(steps.map((s: any) => [s.stepType, s.restUntilLap])).toEqual([["interval", undefined], ["rest", undefined]]);
    });

    it("should convert weight from Garmin format to lbs", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "interval" },
          exerciseName: "BARBELL_DEADLIFT",
          weightValue: 102261,
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 5,
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed[0].weight).toBeCloseTo(225, 0);
    });

    it("should extract parallel fields based on endCondition", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "interval" },
          endCondition: { conditionTypeKey: "reps" },
          endConditionValue: 12,
        },
        {
          type: "ExecutableStepDTO",
          stepOrder: 2,
          stepType: { stepTypeKey: "interval" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 600,
        },
        {
          type: "ExecutableStepDTO",
          stepOrder: 3,
          stepType: { stepTypeKey: "interval" },
          endCondition: { conditionTypeKey: "distance" },
          endConditionValue: 1000,
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed[0].reps).toBe(12);
      expect(transformed[1].durationSeconds).toBe(600);
      expect(transformed[2].distanceMeters).toBe(1000);
    });

    it("should preserve targetValueOne and targetValueTwo", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "interval" },
          targetType: { workoutTargetTypeKey: "heart.rate.zone" },
          targetValueOne: 155,
          targetValueTwo: 165,
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 720,
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed[0].targetType).toBe("heart.rate.zone");
      expect(transformed[0].targetValueOne).toBe(155);
      expect(transformed[0].targetValueTwo).toBe(165);
    });

    it("should renumber stepOrder sequentially after flattening", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "warmup" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 300,
        },
        {
          type: "RepeatGroupDTO",
          stepOrder: 6,
          numberOfIterations: 2,
          workoutSteps: [
            {
              type: "ExecutableStepDTO",
              stepOrder: 7,
              stepType: { stepTypeKey: "interval" },
              endCondition: { conditionTypeKey: "reps" },
              endConditionValue: 10,
            },
            {
              type: "ExecutableStepDTO",
              stepOrder: 8,
              stepType: { stepTypeKey: "rest" },
              endCondition: { conditionTypeKey: "time" },
              endConditionValue: 60,
            },
          ],
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed[0].stepOrder).toBe(1);
      expect(transformed[1].stepOrder).toBe(2);
    });

    it("should expand running workout repeat groups", () => {
      const mockSteps = [
        {
          type: "ExecutableStepDTO",
          stepOrder: 1,
          stepType: { stepTypeKey: "warmup" },
          endCondition: { conditionTypeKey: "time" },
          endConditionValue: 600,
        },
        {
          type: "RepeatGroupDTO",
          stepOrder: 2,
          numberOfIterations: 4,
          workoutSteps: [
            {
              type: "ExecutableStepDTO",
              stepOrder: 3,
              stepType: { stepTypeKey: "interval" },
              targetType: { workoutTargetTypeKey: "pace.zone" },
              targetValueOne: 3.5,
              targetValueTwo: 3.8,
              endCondition: { conditionTypeKey: "distance" },
              endConditionValue: 1000,
            },
            {
              type: "ExecutableStepDTO",
              stepOrder: 4,
              stepType: { stepTypeKey: "recovery" },
              endCondition: { conditionTypeKey: "time" },
              endConditionValue: 120,
            },
          ],
        },
      ];

      const transformed = (editor as any).transformWorkoutSteps(mockSteps);

      expect(transformed).toHaveLength(3);
      expect(transformed[1].numberOfRepeats).toBe(4);
      expect(transformed[1].distanceMeters).toBe(1000);
      expect(transformed[2].numberOfRepeats).toBe(4);
      expect(transformed[2].durationSeconds).toBe(120);
    });
  });
});
