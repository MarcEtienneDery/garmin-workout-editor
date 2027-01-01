# Garmin Workout Editor

Edit your workout plans in a web editor or through Claude (MCP), log what you eat, and, if you have them, keep your Garmin activities and health data in a database and push workouts to Garmin. **Garmin is optional, and so is a Renpho scale**: a profile with neither still has the plan editor, the calendar and the food log.

![The Today page: today's workout and readiness, steps, intensity minutes, Body Battery, sleep, the food of the day and the week ahead](docs/media/today.webp)

Every recording below runs on the demo database (`npm run demo`, see [Try it with demo data](#try-it-with-demo-data)), so none of it is anyone's data.

## Features

- [Today](#today) · [Plans](#plans-a-workout-form-with-the-json-a-tap-away) · [Calendar](#calendar) · [Activities](#activities-graphs-map-and-laps) · [Strength and lifetime stats](#strength-and-lifetime-stats) · [Recovery](#recovery-and-readiness) · [Weight](#weight) · [Food logging](#food-logging) · [Logging a meal with AI](#logging-a-meal-with-ai) · [On a phone](#on-a-phone) · [With Claude](#with-claude-mcp)

The views keep to the numbers: how one is made sits behind a small ⓘ (at a view's foot, *About these numbers*), and *Show explanations* in the account menu shows every note at once.

### Today

The page that opens first: the workout the plans schedule for today, drawn as its steps, with a ✓ once an activity was started from it; the day's readiness and what to do with it; steps, intensity minutes, Body Battery and last night's sleep against their goals; what you ate against your goals; and the workouts of the next 7 days with their distance and time. It always says how old the numbers are, and when the watch has not synced for a while.

### Plans: a workout form, with the JSON a tap away

![Opening a plan, one more rep and a faster pace on an interval workout in the form, the change already in its JSON, then a strength workout: two exercises made a superset and one added from Garmin's list](docs/media/plans.webp)

A plan opens on a form: its week, its notes and its workouts. A **strength** workout is a list of exercises, each with its sets, its reps (or a time, or *until done*), its weight and its rest; an exercise is picked from Garmin's list with a few words (`rdl`, `db row`), the ones your plans use first; a set that differs (a top set, a pyramid) is a line of its own, and two exercises make a superset, with a rest until you press the lap button between them (time to correct the set's weight and reps on the watch) and the timed rest after the round. A **run** or a **ride** is a list of steps and repeats, each ending after a distance, a time or the lap button and aiming for one target: a pace range typed as runners say it (`4:55–5:05 /km`), heart rate, power, cadence (rpm on a ride) or speed. Weights are in pounds, or in kilograms when *Settings → Units* says so. Every change is in the plan's JSON at once: *JSON* shows it (Monaco, with the workout schema's autocompletion), Undo takes it back, Save keeps it, and the same checks as an upload run as you go. The outline lists the plan's workouts, each with a small profile; the picture of a workout (one block per step, height for effort, estimated time and distance from your own recent runs) and, for a strength workout, the muscles it trains, darker the more sets, sit at the top of its form. Every save keeps the version it replaces. With a Garmin login, the *Garmin* menu uploads, schedules and sends a plan to the watch, and each workout shows whether Garmin's copy matches.

### Calendar

![The calendar in its three modes, a workout dragged onto another day (the drop asks before it moves, and the toast offers Undo), another month, and a workout chip opening its plan](docs/media/calendar.webp)

A month of what the plans schedule: *Both* draws each plan as a bar holding its workouts of the week, *Plans* only the bars (which weeks each plan covers, where they overlap), *Workouts* only the workouts, coloured by type. A day lists its plans and workouts; a chip opens the workout's picture. **Drag a workout onto another day to move it** (on a phone, hold it until it lifts), say *Move*, and the plan is saved; a workout on Garmin's calendar moves there too, and *Undo* moves it back.

### Activities: graphs, map and laps

![An interval run: its numbers, heart-rate zones, graphs with one cursor, the route on a map coloured by pace, its laps and the planned workout it came from](docs/media/activity.webp)

Your Garmin history is stored once and read from the database. The view has two modes, **Log** (a ribbon of the last 12 weeks, then every activity, newest first, with its sport's colour) and **Progress** (a consistency heatmap, running and strength over time, and a muscle map of the last weeks). A run gets its heart rate (with the zones), pace, elevation and cadence graphs sharing one cursor, its route on an OpenStreetMap map coloured by pace or heart rate (hovering one moves the other), the watch's laps and kilometer splits, and the plan workout it was started from, compared with what was done as bars beside its effort and effect.

### Strength and lifetime stats

![A gym session's numbers and its sets with the plan it came from, then the Progress view: the consistency calendar and the lifetime stats](docs/media/activities.webp)

A strength session shows the muscles it worked as a compact muscle map (*Show all* opens the full one in place), and each exercise with its sets as chips (`3 × 5 @ 215 lb 86 %`) that carry their share of your estimated one-rep max. *Progress* adds everything up: best efforts over 1 km to 10 km, records, the VO2max trend, the biggest week and month, every lift with its estimated 1RM and how it moved, and the muscles of the last 7 days, 4 weeks or 12 weeks with the push, pull, legs and core shares and the muscles under 4 sets.

### Recovery and readiness

![The readiness of the day with its signals, the trend charts sharing one cursor, and a click on a day of the charts showing its readiness](docs/media/recovery.webp)

A band for the day's workout, **go-harder**, **as-planned** or **back-off**, with a score and the signals behind it: HRV against Garmin's baseline, resting heart rate and sleep against your own normal, Body Battery, stress and recent training load. A strip of the week shows how recovered each day was, and the charts over 14 to 90 days start with the readiness itself. These are heuristics from watch data, not medical advice.

### Weight

![The weight view: its trend with one cursor, then the Body tab with body fat, muscle and BMI, where the change came from, and a longer range in kilograms](docs/media/weight.webp)

The weigh-ins from Garmin or a Renpho scale (with or without Garmin): the straight line through them and where it goes, a week at a time, the calories burned and eaten, and what the scale measured of the body.

### Food logging

![Logging food: the day at a glance, one tap on a food logged lately, a food found on Open Food Facts at its quantity, and a food typed by hand whose calories follow the macros](docs/media/food.webp)

The top of the day is a glance: a ring of the calories eaten, split into protein, carbs and fat, with what is left of your goal in its middle, a bar per macro beside it, and the nine Nutrition Facts nutrients a tap away. Over it is the week, a day to a button with its calories as a ring, to pick the day from; next to it the card to add a food has the meal to add to as pills and the foods you log often, which log again in one tap. Everything else goes through one *Add food* sheet, opened from the bar at the bottom or a meal's **+**: the meal at its top, then *Search* (your recent foods, then Open Food Facts, products sold in Canada first, with a quantity picker), *Scan* (the barcode, with the camera), *AI* and *By hand* (the calories follow the macros). It stays open for the next food and shows where the meal and the day stand. The calories Garmin says you burned are shown when there is a Garmin login. The log is kept here, never sent to Garmin.

### Logging a meal with AI

![Describing a meal in words, Claude's estimate food by food with each amount, and logging it in one go](docs/media/food-ai.webp)

✨ in the bar at the bottom of the Food view opens the AI. Describe what you ate, or photograph the plate or a Nutrition Facts label, and Claude (on your Claude plan) or Gemini (free) estimates each food with its amount and meal; correct what is wrong and log them all at once. It needs one of them set up on the server (see [Install, step 4](#4-the-ai-food-box-with-claude-or-gemini-optional)). The estimate in this recording is a canned answer: the recorder does not call an AI.

### On a phone

<img src="docs/media/phone.webp" width="320" alt="The editor on a phone: the Today page, the calendar with a day's plans, a strength workout opened in the form and a set added, and the food log with its add sheet">

Below 900 px wide every view is one pane at a time, the header's views scroll sideways, and a tap on a calendar day lists it below the grid. A plan opens on its outline (its week and the plan day by day are the first thing in the Editor tab), and a workout tapped there opens in the form: a line of sets is two columns of fields big enough for a thumb, a ⋯ menu is a sheet at the foot of the screen and the exercise picker covers it. The Food view is made for logging with a thumb: the day's glance fits in the top third of the screen, the search, barcode and AI wait in a bar at the bottom, and the add sheet covers the screen. Add it to the home screen for its icon.

### With Claude (MCP)

The MCP server gives Claude the same data and actions: last week's activities, the plans, readiness, the food log. Ask it to *"review last week and adjust this week's plan"*, *"how recovered am I, should I still do the intervals?"* or *"log lunch: a chicken burrito bowl and a coffee"*. It edits the plan files, validates them, and touches Garmin only after you confirm. See [MCP Server](#mcp-server-claudeai--claude-desktop).

Not shown above: the *Workouts* view (your Garmin workout library beside the plans) and the *Garmin* menu, which need a Garmin login.

## Install

Two ways to run it: **on your computer** with Node (to try it, or for yourself on one machine), or **with Docker** on a server or a NAS (always on, and reachable from your phone). Both keep everything in one database file and read their settings from a `.env` file at the root of the checkout; [`.env.example`](.env.example) explains every setting.

### 1. Get the code

```bash
git clone https://github.com/MarcEtienneDery/garmin-workout-editor.git
cd garmin-workout-editor
```

### 2. Start it

**On your computer** (Node 22.13 or newer, for its built-in SQLite):

```bash
npm install
cp .env.example .env    # optional here: every line is commented out, the defaults work
npm run web             # the editor, http://127.0.0.1:8788
```

The database is created at `data/garmin.db`. Stop it with Ctrl+C; `npm run mcp` starts the MCP server for Claude Desktop (see [MCP Server](#mcp-server-claudeai--claude-desktop)).

**With Docker** (Docker with Compose; on a NAS, from a checkout of the repo):

```bash
mkdir -p data
echo "MCP_AUTH_TOKEN=$(openssl rand -hex 32)" >> .env    # the MCP server's secret
echo "WEB_AUTH_TOKEN=$(openssl rand -hex 16)" >> .env    # the editor's admin password
echo "CREDENTIALS_KEY=$(openssl rand -hex 32)" >> .env   # encrypts the Garmin and Renpho passwords you save
echo "TZ=America/Toronto" >> .env                        # your time zone, for "today"
docker compose up -d --build
```

The editor is on <http://127.0.0.1:8788> (`WEB_BIND=0.0.0.0` in `.env` to reach it from your network) and the MCP server on port 8787. Sign in with any user name and `WEB_AUTH_TOKEN` as the password. Keep `.env` safe and out of git (it is in `.gitignore`), and back up `data/garmin.db`. More in [Run it in Docker](#run-it-in-docker-eg-on-a-nas).

### 3. Add a profile

On the Today page of a new install press *Add a profile* (or *Settings → + Add profile*) and give it a name and a **web sign-in password, typed twice** (at least 8 characters; it is mandatory). Its plans, calendar and food log need nothing else. Once a profile has a password the editor asks for a sign-in: the name and the password you just chose.

- **Garmin and Renpho, optional, per profile, in Settings**: connect **Garmin** (email and password) to sync activities and health data and to send workouts to the watch, and a **Renpho** scale for weigh-ins (they show in the Weight view with or without Garmin; uploading them to Garmin needs a Garmin login). Views that need a connection that a profile does not have are left out of the header: Workouts needs Garmin; Activities and Recovery need Garmin or data stored from it; Weight needs Garmin, a Renpho scale or stored weigh-ins.
- A profile without Garmin needs a time zone for "today" (`TZ`, or `GARMIN_TZ`), as there are no activities to read it from.

### 4. The AI food box, with Claude or Gemini (optional)

The Food view works without it (search, barcode scan, recent foods, by hand); only its *AI* (✨, *Describe or photograph what you ate*) needs one. Pick one:

| | **Claude**, on your Claude plan | **Gemini**, free |
|---|---|---|
| Costs | nothing more than a Claude Pro or Max plan you already have; each estimate uses the plan's usage limits | nothing: a free key from Google AI Studio, with a few estimates a minute and a daily number |
| Needs | a Claude Pro or Max subscription | a Google account, in a country where Gemini is offered |
| Your words and photos | go to Anthropic, to be read | go to Google, which **may keep them and use them to improve its products** on the free tier |
| In a test of 11 meals (October 2026) | all estimated in 3 to 6 s; logged nothing for a message that tried to slip in a fake food | all estimated in 1 to 5 s; close to Claude, a little lower when it had to guess a portion; logged nothing for the fake-food message |

**Claude, on your Claude plan.** Anthropic's API is billed apart from the plan; this asks through [Claude Code](https://claude.com/claude-code) (`claude -p`) instead, which runs on the plan.

1. On a computer where you can open a terminal, install Claude Code (`npm install -g @anthropic-ai/claude-code`), run `claude` once and sign in with your Claude account.
2. Run `claude setup-token` in that terminal. It prints a token that starts with `sk-ant-oat01-` and lasts a year. It signs in as you: keep it out of chats and screenshots.
3. Add to `.env`:
   ```bash
   FOOD_AI_BACKEND=cli
   CLAUDE_CODE_OAUTH_TOKEN=sk-ant-oat01-...
   ```
   On your own computer, where Claude Code is installed and signed in, `FOOD_AI_BACKEND=cli` alone is enough. The Docker image has Claude Code installed.
4. Restart: `docker compose up -d` (or stop and start `npm run web` again).

Every profile of the server asks on that one login. Renew the token before the year is out (`claude setup-token` again, then restart).

**Gemini, free.**

1. Open <https://aistudio.google.com/apikey>, sign in with a Google account and press *Create API key* (a key on a project without billing stays on the free tier).
2. Add to `.env`:
   ```bash
   FOOD_AI_BACKEND=gemini
   GEMINI_API_KEY=AIza...
   ```
3. Restart: `docker compose up -d` (or stop and start `npm run web` again).

It uses `gemini-3.5-flash-lite`, which answered every meal of the test in a few seconds. `FOOD_AI_MODEL` names another model, or a comma-separated list asked in turn, the next when one is busy, over its limit or slower than 20 s (`gemini-3.6-flash` is a little more careful, but on a free key it was often busy or slow).

**Check it** in the Food view: ✨ in the bar at the bottom opens the AI, and the note under it says where the words and photos go. To switch, change `FOOD_AI_BACKEND` and restart; the other's settings can stay in `.env`. `FOOD_AI_DAILY_LIMIT` caps the estimates a profile may ask for in a day (default 30). With Anthropic API credit there is a third way, `ANTHROPIC_API_KEY` (see [Food log](#food-log)).

### 5. On your phone, and with Claude (optional)

- **Phone:** the editor is made for one. To reach it away from home, and for the camera (barcodes, meal photos), it needs HTTPS: a reverse proxy on the NAS, or a [Cloudflare Tunnel](#make-it-reachable-from-claudeai) public hostname pointing at `http://garmin-web:8788`. Behind one, set `TRUST_PROXY` (see `.env.example`), or one visitor's wrong passwords lock everyone out. Then *Add to Home Screen*.
- **Claude (MCP):** to let Claude read your training and log your meals, see [Make it reachable from claude.ai](#make-it-reachable-from-claudeai).

### Updating

```bash
git pull
docker compose up -d --build    # or: npm install, then start npm run web again
```

The database is kept and brought up to date when it is opened.

**Upgrading from `.env.<profile>` files.** They are not read any more. Every profile that already has data (activities, food, plans, a saved login) stays, and one that has no web sign-in password yet is asked to set one (a notice on its Today page, and *Settings → Web sign-in* says "password required"). To bring in a login or a web password that lived only in a file, run once `npm run store -- import-env <dir of the files>` (Docker: `docker exec garmin-mcp node dist/storeCli.js import-env /config`, with the old `./config` mounted for that one run). It registers each file's profile, saves its `GARMIN_EMAIL`/`GARMIN_PASSWORD`, and keeps `WEB_PASSWORD` as a hash; what the database already holds is never replaced.

## Try it with demo data

```bash
npm run demo        # http://127.0.0.1:8790, sign in as Sam / demo-password
```

The editor on a throwaway database (`scripts/demo/seed.ts`): Sam, a runner halfway through a half-marathon block, with four plans, ten weeks of runs, rides and gym sessions, 70 days of health data and weigh-ins, and three weeks of food. The dates follow the day you run it. It has no Garmin login, so nothing reaches Garmin; the database is deleted when the server stops. `DEMO_PORT` sets another port.

`npm run demo:record` records the animations of this README again from it (`docs/media/*.webp`; `-- food plans` for some, `-- --gif` for GIFs). It needs ffmpeg with libwebp, and a color emoji font for the emoji (or `FONTCONFIG_FILE` pointing at a `fonts.conf` that adds one).

## Usage

### Activities

Your Garmin activities are stored in the database (see [Storage](#storage)) and read through the MCP tool `get_activities`; there is no file to extract. The first call lists your whole history and a background job fetches every activity's details (about 1 second each, so a long history takes a while; it can be interrupted and resumes). After the details, the same background job fetches each activity's **chart data** once (three read-only calls: the time series and route, the watch's laps, the heart-rate zones), kept in an `activity_charts` table in the shape Garmin sent it, thinned to 300 samples and without nested objects (about 100 KB an activity at most, so 40-50 MB for 500 activities); the charts are read from that on every view, so a change in how they are read never needs Garmin again. An activity with no GPS or no series (strength, indoor, manual) stores an empty answer and is not retried. Later calls ask Garmin only for what is new. In mock mode (`MOCK_MODE=true` or `--mock`) `get_activities` returns generated activities and stores nothing. A run comes back as its **laps** as the watch recorded them (the chart data's `lapDTOs`: distance, time, pace, average and max heart rate, the kind of lap and the step of the structured workout), so two 3 km reps are two reps with the heart rate of each kilometer in them, not the one 6 km block Garmin's own summary makes of them; a call fetches the laps of its three newest runs that are not stored yet, and a run without laps keeps Garmin's summary.

## Plan Editor (web UI)

A small website to manage plan files: a form for each workout and the plan's JSON one tap away (Monaco, with schema autocompletion), plus CRUD, and buttons to upload, schedule and send plans to your watch.

```bash
npm run web          # http://127.0.0.1:8788
```

- **Icon**: a barbell with a heartbeat line, `src/web/public/icon.svg` (the tab icon) and `apple-touch-icon.png` (180 px, for the phone's home screen, where iOS takes no SVG; redo it from the SVG with square corners if the drawing changes). Both load without a login. The MCP server carries the same two files as `icons` in its `serverInfo` (data URIs, PNG first because clients must take PNG and may not take SVG) and serves them without the token at `/favicon.ico` and `/icon.svg` on its own port, for a client that looks for a favicon at the host. Whether a client shows it is up to the client.
- **Today view** (*Today* in the header switcher, the page that opens first): how far the day is, from the database, without calling Garmin on a read (`GET /api/today`). At the top, four tiles, each with a bar against its goal and a small line of its last seven days (`trend` in the answer: the stored days up to today, in order; a day that is not stored leaves a gap in the line, it never drops to zero, and the line is described in words for a screen reader): **steps** against Garmin's daily goal (with the distance), the week's **intensity minutes** against Garmin's weekly goal (Monday to today, a vigorous minute counted twice, as Garmin does. Garmin starts its intensity weeks on Monday whatever *first day of the week* the account is set to: its weekly totals, keyed by Monday, equal the stored daily minutes added up that way. The tile says when some days of the week are not stored, so a short total is not taken for the truth), **Body Battery** now, and **last night's sleep** against the sleep needed. Then **today's workout**: the workouts the plan files schedule for today (their `scheduledDate`, not Garmin's own calendar) with a ✓ *Done* once an activity today was started from that workout (the same Garmin workout id), the readiness band and score for the day (from the Recovery view) as a ring beside it, with its suggestion, and *Done so far*, the activities of today. Below, the Food view's figures for today (eaten, burned so far, the difference, the macros) and the workouts of the **next 7 days** (the same weekday next week is in), each with its distance and time totalled from its steps (a time that rests on an assumed pace has a "~"). A tile opens the view it comes from; a workout opens its plan. A number Garmin has not given yet reads "not synced yet", never zero. **How old the numbers are** is always on screen: the steps are as of the last time the watch synced with Garmin, which can be hours before the page fetched them, so it says both ("Watch synced 3 h ago · fetched 12 min ago"). The watch uploads through the Garmin Connect app on the phone and Garmin has no call to make it do so, so when it has not synced for more than three hours a hint at the top says to open Garmin Connect (pull down to sync) and then press Sync here; Sync alone only fetches what Garmin already has. Opening the page takes the same cheap look at Garmin as the Recovery view (the server asks again for today's data only when it is over five minutes old, and for the two days before when it is over half an hour old) and looks for new activities (at most every ten minutes, once some are stored); **Sync** asks again for everything the page shows: every kind of health data for today when it is over a minute old (the two days before keep their half hour), the days of the page not stored yet, and the new activities. The button is disabled, with the seconds left on it, until a minute after the last time Garmin was asked for today's data; nothing syncs by itself every minute. A page left open looks again when you come back to it after five minutes. **Dark and light:** the button at the right of the day's bar switches the view between a dark and a light theme (one choice for Today, Food and the Calendar, kept in the browser; the other views are dark for now). The view's colours are two blocks of variables on `#tview` in `index.html`, which the shared parts it draws (the Food ring, the workout picture) read as well; its type is Fira Sans and Fira Code, served from `public/fonts/` (SIL Open Font License, the licences are beside the files).
- **Files**: create, duplicate, rename and delete plans in `workout-plans/` and `data/<profile>/` (the same [stored documents](#storage) the MCP plan tools reach).
- **File list**: a *Sort* menu orders the files inside each folder by name, plan date (newest or oldest first), last modified or number of workouts; files without a plan date go last, and the choice is remembered in the browser.
- **Plans view**, in the new look (dark and light, one Garmin button, the plan beside its outline): the title is the plan's name with a dot while it has unsaved changes, and the pill beside it says how the checks stand (*Valid · 6 workouts · 1 warning*, or the errors) and opens them. *Form / JSON*, *Save*, *Garmin* and the ⋯ file menu (reload from disk, history, duplicate, rename, archive, delete) sit in the same bar; the files are listed on the left (each row has its own ⋯ menu, and archived plans wait in a shelf), the outline on the right, the checks under the form. In the JSON, Monaco keeps its editor and takes the page's colours (Ember, dark or light) with *Format* and *Validate* on its own bar.
- **Workout form** (the middle pane; the Editor tab on a phone), with *Form / JSON* in the bar above it (the choice is kept in the browser). With no workout chosen it shows the plan: its week, its notes and **the plan day by day** — a row for each week (Monday to Sunday) with what is on each day, the kilometres or lifting sets of the week, and what the plan adds up to (sessions, run distance, time, lifting sets); a tap on a workout opens it, *Open in Calendar* shows the same weeks there, and workouts with no day (or a date that is not a day) are listed under it. From a workout, *‹ The plan* goes back. *+ Add workout* asks a name and a type and starts the workout with that type's steps. The head of a workout: its name, type, days (`scheduledDate`: one day is a date, several a list) and notes, *Send to watch*, and Garmin's id when it has one. A lifting workout's overview draws its muscles compactly (small figures, the five most worked, *Show all* for the rest). Changing the type of a run to a ride keeps its steps (a pace becomes a speed: both are kept in m/s); changing a lifting workout to a run, or back, asks first and starts its steps again (Undo brings them back).
  - **Strength**: one card per exercise, its name a button that opens the picker (Garmin's 1,490 exercises: words match anywhere in the name, `db`, `bb`, `kb`, `rdl` and `ohp` are understood, a category narrows it, and the exercises of your plans come first; the muscles each one works are named). A line of sets: *Sets* (± buttons), *Reps* (or *Time*, or *Until done* on the lap button), *Weight* (in the unit of *Settings → Units*; kept in lb, so 100 kg is 220.46 lb) or a *% of 1RM*, and *Rest* after each set (`1:30` or seconds, or *lap*: until you press the lap button). *+ Different set* adds a line with its own reps, weight or rest; the ⋯ menu gives each set its own line, makes alike lines one again, makes a superset with the next exercise (a lap-button rest between the exercises, and the last exercise's rest after the round), switches reps and time, or weight and %, and moves, duplicates or deletes (with Undo). A superset card has its rounds and each exercise's line; its ⋯ menu gives one without them its lap rests (*Lap rest between exercises*). Warm-ups, rests and cool-downs are steps.
  - **Run and ride** (and cardio): one row per step, its kind (warm up, run or ride, recover, rest, cool down), how it ends (km, m, a time such as `25`, `4:30` or `90s`, the lap button) and its target, with a range typed in the target's unit: a pace fast end first (`4:40` to `4:55`, kept as speeds, the slower first), heart rate, power in watts, cadence (spm, rpm on a ride) or speed in km/h. A repeat card holds its steps and how many times; *Rest after* on a step is the rest the watch counts after it (strides). *+ Ready-made…* adds intervals, strides or a tempo to a run, sweet spot, VO2 or cadence blocks to a ride.
  - A card moves by its grip (⠿, dragged with a mouse or a finger), by Alt+↑ / Alt+↓, or from its ⋯ menu; *Edit in JSON* in the same menu opens the JSON on that step. What a field would not be accepted for (a missing reps count, an exercise that is not Garmin's) is said under it as you go; Checks still runs the full validation.
  - The form keeps nothing of its own: it reads the workout from the JSON and writes each change into it, so the JSON shows it at once, Undo (↶ ↷, or Ctrl+Z outside a field) takes it back, and Save, the checks and the comparison with Garmin work on what the form wrote. A workout opened and saved untouched keeps its JSON as it was. The steps are written the way the upload reads them: a repeat as consecutive steps with the same `repeatGroupIndex` and its `numberOfRepeats`, a rest after a step as its `restTimeSeconds`, `stepOrder` in order. Steps written as nested `repeatSteps` are shown and written flat on the first change. A swim (the plan format has no pool lengths or strokes), a repeat inside a repeat, or JSON that does not parse is shown as a note with *Edit in JSON*.
- **Outline panel**: add, duplicate and delete individual workouts (*+ Add*, and each row's ⋯ menu: upload this workout, use Garmin's version, duplicate, remove). Each row carries a small profile of its steps and when it is and how long: *The plan* is its first row; in the form, a workout's name opens it there; with *JSON* chosen, its name opens the workout's picture (see below), with *Edit in JSON* underneath to jump to it in the editor. With Garmin available, each workout shows whether it is up to date on Garmin: ✓ up to date, ≠ differs (click it for what differs), ○ not uploaded (no `workoutId`), ✗ missing (the `workoutId` is not on Garmin). It compares the editor's text, unsaved edits included, with the Garmin copy, and updates as you type.
- **Workouts view** (*Workouts* in the header switcher): your Garmin workout library next to the plan workouts. A strip of tiles counts them by state (all, need a look, up to date, not on Garmin, only on Garmin); a tile shows only those, a second tap shows all again. Each row has its type, a chip for how it stands, the plans that carry it and its next day, and a ⋯ menu (upload, use Garmin's version, clone, delete). Click one to see the plan against Garmin: when they differ you see what differs and can push the plan's version to Garmin or use Garmin's version in the plan, a *Garmin / Plan* switch draws either copy with the steps that differ flagged, a lifting workout shows its muscles, and the plans that hold it are listed with *Open plan ›*. *+ New workout*, *Edit* (the workout form, or its JSON with the same schema and validation, as in the Plans view) and *Delete* change the plan file and Garmin together. The list can be sorted (recently updated, name, type, needing attention first, next scheduled day) and filtered by plan or none, by type and by upcoming (scheduled today or later), on top of the name search; a count and *Clear* show when anything is filtered, and the sort is remembered in the browser.
  - Edit saves into the plan entry and, if ticked, replaces the workout on Garmin (Garmin deletes and recreates it, so the `workoutId` changes; every plan entry that pointed at the old one gets the new id; ticking *Re-schedule upcoming dates* adds its future `scheduledDate`s to the calendar again). Workouts that only exist on Garmin are edited on Garmin alone.
  - New adds the workout to a plan, to Garmin, or both. Delete removes it from Garmin and/or the plan; if you keep it in the plan it stays there as "not uploaded".
  - Each row has four buttons. **Upload** puts the plan's version on Garmin (greyed out when they already match, or when only Garmin has the workout). **Download** brings Garmin's version into the plan, or, for a Garmin-only workout, adds it to a plan you choose, linked to the Garmin workout so a later upload replaces it instead of duplicating it. **Clone** opens the New dialog with a copy (no `workoutId`, no `scheduledDate`) that you can send to a plan and/or Garmin. **Delete** asks what to remove, as above.
  - Garmin changes ask for confirmation first. Garmin lists at most the 100 most recently updated workouts, and exports such as `data/<profile>/workouts.json` are not treated as plans.
- **Activities view** (*Activities* in the header switcher): the activities stored in the database (see [Storage](#storage)), as a **Log** and as **Progress**, read without calling Garmin. The Log opens with a ribbon of the last 12 weeks (time by week, the sports stacked in their colours; tap a week to list only it, and the same week again to let it go), then groups the activities by week, newest first, with each week's sessions, distance and time; each row has the sport's icon and colour, the name, the start, a *planned* tag when it answers a planned workout, and a big figure (distance, or time) with a small line under it: pace for a run, speed in km/h for a ride, the sets for a lift, and the average heart rate. Filter by type, by name and by how far back (4 weeks to all). An activity answers a planned workout when it carries its `workoutId`, or failing that when it is the same sport on the same day (an upload makes a new `workoutId`, so an activity done before it carries the old one); two plans that schedule the same session on the same day count once. Click an activity for its details: distance, time, pace, HR, elevation, cadence, calories, training effect, body battery, feel and RPE, and more (lowest HR, fastest 1 km and 5 km, stride, steps, descent, VO2max, place, moving time, run/walk/stand time); a bar of the time in each heart-rate zone; **graphs** of heart rate (with the zone bands when Garmin gave their bounds), pace (faster at the top, smoothed), elevation and cadence against distance or time, with a cursor that shows the values at the pointer (a finger drags it on a phone); the watch's **laps** and **kilometer splits** as bars of speed with the fastest and slowest marked; for strength, each exercise with its sets (identical sets merged, `3 × 6 @ 40 lb`) and, in each exercise's chips, the share of the lift's one-rep max each loaded set is, estimated from your best set of that exercise ever (the stored strength activities, including later ones) by the Epley formula, weight × (1 + reps ÷ 30), counting sets of 1 to 12 counted reps, with the set it came from named. The Stats view shows the same maxes, so the two always agree; no plan file or benchmark is read; for a run with no laps, the intervals; and the plan workout it came from, with the planned and the done distance and time as bars side by side with the effort and effect, and a link to the plan. A run, ride or any activity with GPS also gets a **route on a tile map**, coloured by pace or heart rate (red slower or harder, green faster or easier): hovering the route moves the graphs' cursor and the other way round, and on a phone one finger scrolls the pane while two pan and zoom the map. The map library (Leaflet) is served from this server, but the **tiles come from OpenStreetMap**: your browser asks `tile.openstreetmap.org` for the tiles around each route you open, which tells OSM roughly where it is; nothing is prefetched, the OSM attribution stays on the map, and an activity without GPS shows no map. The graphs come from the chart data the background job stores (see Storage); an activity opened before they are stored fetches its own (three Garmin calls). A fresh database is empty: the view offers *Fetch history from Garmin*, which lists the whole history and starts the background fill of every activity's details (it never starts by itself); *Sync* then asks Garmin only for what is new, and the view does that once per page load. While a sync runs (here or in the MCP server) it follows along, and an activity whose details are not stored yet fetches them when opened. It is read-only.

  **Progress** (the second mode beside Log) shows what the stored activities add up to over a lifetime, from `GET /api/activities/stats`. Overall: activities, time, active days, since, and the count per type, then a **Running** part (runs, distance, time, climb, average pace, VO2max; the fastest time over each distance the watch timed inside a run (1 km, 1 mile, 5 km, 10 km, from the `fastestSplit_*` fields of the list item); the longest run, best pace over 3 km or more, biggest climb, biggest week (Monday to Sunday) and biggest month) and a **Strength** part (sessions, time, sets, reps from the list items, and the volume lifted; then each exercise with its sessions, sets, reps, volume, the est. 1RM (the same as in *% of 1RM*), heaviest weight and last day), and a table by year, a **consistency heatmap** of every day of the last 12 months (26 weeks on a phone: the sessions of the day, with the days active and the longest streak), the **VO2max over time** (`running.vo2max.series`), each exercise's est. 1RM over time (`history`) and a **muscle map of the last 7 days, 4 weeks or 12 weeks**, worked out from the sets of the recent sessions (`strength.recent`, the sets of each detailed session in the last 120 days of the stored sessions): 2 points for a muscle a set works directly and 1 for one it helps (hatched: only helped), darker for more, with the share of push, pull, legs and core, and the muscles that got under 4 sets. Hovering or focusing a muscle in the drawing or in the list lights both and names the exercises behind it. A record that belongs to one activity opens it. Nothing is stored twice: the numbers are worked out from the activities table, and the answer is kept only while the table is unchanged (a fingerprint of the row count and the newest `synced_at` and `detail_at`), so a new activity, or the details of one that arrived late, are in the next look; the view looks again by itself when a sync stores something. The exercise figures come from the sessions whose details are stored, and the view says how many that is.
- **Workout picture**, in the Workouts view and in the outline: a profile bar with one block per step (width is time, colour is the kind of step, height is effort: harder targets and heavier sets are taller; a hatched block is a step that ends on the lap button), the estimated time and distance, and one card per step with its distance, time or reps, target (heart rate, or pace in min/km from the plan's m/s), weight and rest. Repeats are drawn as an "N times" box (a "Superset" when it mixes exercises), and an exercise's sets share one card. Hover or tap a bar or a card to light up the other. Each day the workout is scheduled on is a button: it opens a *Move* menu (the day before or after, a week later, or any day) that moves the workout to that day, saving the plan (a plan with unsaved changes is saved first, once you agree) and moving it on Garmin's calendar too when it is there; *Undo* in the toast moves it back. The estimates are marked `~`. A step's own pace target sets its speed; a step with none is timed from your recent runs (the profile's stored activities): at the pace you ran at that heart rate, or your easy pace when it has no heart-rate target, and at 6:00/km when there are fewer than three recent runs to learn from. A rep counts 3 s, and a lap-button step is not counted. The picture says which of these it used. Where the plan and Garmin differ, the Workouts view switches between the two copies and flags the steps that differ. A workout of sets (strength) is not drawn as time, which says little about lifting: it shows the **muscles it trains** instead, on a front and a back figure shaded in one colour, darker the more sets (`src/web/public/muscleMap.js`). Each exercise name gives the muscles it works first (primary) and those it helps (secondary); a set counts 2 for a primary muscle and 1 for a secondary one, shown as sets (a secondary set is half a set), with the list of numbers beside the figures. The Activities view draws the same for a strength activity's sets (*Muscles worked*). The muscles of every exercise Garmin lists are written out, one line each, in `src/web/public/exerciseMuscles.js`: nothing is guessed from the words of a name, and a test fails when an exercise in `exercise-category-map.json` has no line there. Exercises that train no muscle (cardio and machines, warm-ups, stretches) and names that are not in Garmin's list are named under the figures and not counted. It is read-only: the form changes a workout. The Calendar's chips and the Workouts view's "In plans" links open the plan on that workout, in the form (with *JSON* chosen, on this picture in the outline).
- **Calendar view** (*Calendar* in the header switcher): a month grid of what the plan files schedule, with three modes. *Plans* draws a bar for each plan across its span, so you see which weeks each plan covers and where plans overlap; *Workouts* puts a chip on each day a workout is scheduled, coloured by type; *Both*, the one it opens on, draws each plan's bar with its workouts of the week inside it, under the plan's name (a week where the plan schedules nothing keeps a plain bar), and lists both legends. Click a bar or chip to open that plan (a chip opens that workout's picture), click a day to list its plans and workouts in the side panel, and use the legend to jump to a plan's first month. **Moving a workout**: drag its chip onto another day (with a mouse it lifts once it moves a few pixels; on a phone, where the chips are thin bars, hold a finger on the day until its workout lifts, while a finger that moves at once still scrolls); the day under it is lit, held over ◀ or ▶ the month turns, and Escape or letting go off the days puts it back. Letting go on a day asks *Move Easy run?* (from which day to which, and that Garmin's calendar follows when the workout is on Garmin) before anything changes. The side panel's *Move…* on each of the day's workouts opens the same Move menu as the workout picture. A move changes only that day of the workout (a workout scheduled on several days keeps the others; dropped on a day it already has, it is on that day once), saves the plan file at once (`POST /api/plans/move`), and the toast offers *Undo*. When the workout has a `workoutId` and its profile a Garmin login, Garmin's calendar follows: if Garmin has the workout on the day it leaves, the new day is scheduled first and the old entry then removed, so a failure in between leaves it on both days rather than none; the toast says whether Garmin's calendar moved, did not have it that day, or failed (the plan keeps the move either way). A plan's span is its `weekStart` / `weekEnd` widened by every `scheduledDate` (the week range alone is often stale), drawn dashed when no workout has a `scheduledDate`; plans without any date are listed as "No dates yet". It reads the plan files in `workout-plans/` and `data/<profile>/` (never the Garmin library exports), so it needs no Garmin profile, and it shows what the files say, not what Garmin's own calendar holds. Weeks start on Monday. The month is one card with its weekdays on top (they stay there when it scrolls on a desktop), today is an accent circle and the day picked an accent outline, and the day, the plans and the workout types are a card each at the side (the mode takes away the card it does not use). The button at the right of the bar switches the dark and light theme, the one Today and Food have. **It opens on the week**: seven days, Monday to Sunday, a column each, with a card for every workout (its type, distance and time totalled from its steps with a "~" where the time rests on an assumed pace, its profile drawn small, the plan it is in, and a ✓ when an activity was started from that workout), the workouts of the week above them as numbers (sessions, distance, time, how the time compares with the week before, and the load of each day as seven bars), and at the side the workout picked in full with *Open plan* and *Move…* (a double click on a card opens its plan). A card can be dragged to another day, as a chip can in the month (the drop asks first), or moved with the ⋯ on it, or *Move…* at the side. On a phone the days are one under another and the week opens at today. **Week | Month** at the top picks the layout (kept in the browser): the month is the grid below, with its three modes, and the day card there has *Open this week →*.
- **Validation**: the same pre-upload checks as `validate_plan`, run as you type; saving is never blocked by validation errors. `Ctrl/Cmd+S` saves.
- **Safe writes**: *Save* is enabled, with a ● on it, only while the editor has unsaved changes. A save is refused (409) if someone else saved the file since you opened it (e.g. through the MCP server). Reload to see their version.
- **History**: every save keeps the version it replaces. *History* (in the *File* menu, with *Reload*, *Duplicate*, *Rename* and *Delete*) lists the earlier versions of the open file with who saved them (web, mcp, cli, restore); *Load* puts one in the editor and *Save* makes it the current version again. A deleted file can be brought back from the command line (see [Storage](#storage)).
- **Config**: `WEB_PORT` (8788), `WEB_HOST` (127.0.0.1). Binding to a non-loopback host requires `WEB_AUTH_TOKEN` or at least one profile with a web sign-in password (below). `FOOD_AI_BACKEND`, `CLAUDE_CODE_OAUTH_TOKEN`, `ANTHROPIC_API_KEY`, `GEMINI_API_KEY`, `FOOD_AI_MODEL` and `FOOD_AI_DAILY_LIMIT` are for the Food view's AI (see [Food log](#food-log)).
- **Logins**: the page opens with a sign-in form. Every profile has a **web sign-in password**: it is given when the profile is added, and *Settings → Web sign-in* changes it (typed in two fields that must match, at least 8 characters; kept as a salted scrypt hash in the database; it cannot be removed). Sign in with the profile name as user name (any case: `med` signs in as `MED`). That login sees only `data/<profile>/`, the shared plans in `workout-plans/` and the plans it created itself, and its Garmin buttons always act as that profile. `WEB_AUTH_TOKEN` (any user name, the token as password) stays the admin login with access to everything, and is the only login that can add a profile or make invites (below). The header shows who is signed in (the profile name, or *Admin*) with a *Sign out* entry; a login lasts 7 days (kept in an `HttpOnly` cookie, in memory, so a restart signs everyone out) and ends when its password changes or is removed. Passwords are checked on every request, so a change applies without a restart. Generate a token with `openssl rand -hex 16`. Scripts can skip the form and send the same credentials as HTTP Basic.
- **Garmin drawer** (the *Garmin* button of the Plans view; *Put on Garmin…* in a plan's ⋯ menu opens it for that plan): a sheet with *Upload*, *Schedule*, *Upload + schedule* and *Send to watch*, which run the same code as the MCP tools `upload_workouts`, `schedule_plan`, `upload_and_schedule_plan` and `send_to_device`. It lists the checks before it goes (uploads are refused while validation has errors; an unsaved plan is saved first) and **what will change on your Garmin account**, a line for every workout with a tick: an upload starts with *only what needs it* (not on Garmin, differing, or gone from Garmin — one tap on the chip returns to that choice), a workout that has a `workoutId` is deleted and recreated, and you can tick any other. There is no second dialog: the button at the foot names the action and the count (*Upload 3 workouts*, *Schedule 8 days*, *Upload and schedule 3 workouts*, *Send 2 workouts to the watch*), and nothing is sent until it is pressed. New `workoutId`s are written back and the editor reloads them, and the Garmin log appears under *This session* in the drawer.
- The buttons need a Garmin login on the profile they act as (*Settings → Garmin account*). For a profile without one (or in mock mode) they stay disabled, and a request that needs Garmin is answered 409. Plans under `data/<profile>/` use that profile; for `workout-plans/` a profile picker appears when you have several.
- Anyone with `WEB_AUTH_TOKEN` (or a profile's web sign-in password, for that profile) can change that Garmin account from here; use HTTPS (reverse proxy or tunnel) if the editor is reachable beyond your LAN. Behind an HTTPS proxy, forward `X-Forwarded-Proto` so the session cookie is marked `Secure`. Wrong passwords are limited to 10 a minute per client address; behind a Cloudflare Tunnel or proxy that address is the proxy's unless you set `TRUST_PROXY=cloudflare` (reads `CF-Connecting-IP`) or `TRUST_PROXY=proxy` (the last `X-Forwarded-For` entry), and without it anyone on the internet can lock every login out by guessing. Set it only when the proxy alone can reach the editor's port.
- **Header status** (`syncActivityModel.js`, `GET /api/sync-activity`): a pill in the header, between the view switcher and your account, says **Syncing activities · health data · weight…** while a sync runs (the page asks every 3 s while one does, every 15 s otherwise; it reads the syncs' leases in the database, so a run started by the MCP server shows too), and **Garmin: 429 · too many requests** when Garmin has turned a request away with HTTP 429 (a login or a sync; the `garmin_limits` table, written by whichever process met it). A 429 outranks a sync; it stays until a login or an API call works again, or for a day. Hover (or, on a phone, tap) the pill for the details: when Garmin last refused, how many requests since, and the advice to leave it alone, as trying again can make a block last longer. On a phone the words shorten to *Syncing* and *429*.
- **Navigation** is the same in every view and at every width: the header always shows the *Today / Plans / Workouts / Calendar / Activities / Recovery / Weight / Food* switcher (each with an icon) and your account. On a desktop it is a **rail down the left side**: the mark at the top, the views one under another, and at the foot the sync pill (a short word under a dot; the full words are in its tooltip) and your account as an avatar whose menu opens beside it. On a phone it is a strip of icon-and-name pills along the top that scrolls sideways, with the open view brought into sight. The rail turns light with the Today, Calendar, Recovery and Food views when they are in their light theme. The Plans view adds a toolbar under it (Save, the file tools and the Garmin menu); the other views keep their own controls in their panes. A plan opens on its **Outline** on a phone; the Editor tab (the middle pane on desktop) holds the form, or the JSON when it is chosen, and a file with no workout list, or with broken JSON, says so in the form and offers the JSON.
- Works on phones: below 900px the Plans view shows one pane at a time (Files / Editor / Outline / Checks tabs at the bottom) with *Save*, *Garmin* and the ⋯ menu under the title, the Garmin drawer comes up from the foot of the screen and the Workouts view is a list, then the workout; in the Calendar the bars and chips only colour the days, and a tap lists the day below the grid; the Activities Log and an activity's details are one pane at a time.

## MCP Server (claude.ai / Claude Desktop)

An MCP server exposes this repo's functionality to Claude, so the model can review last week's activities, edit your plans, validate them, and (after you confirm) upload and schedule workouts on Garmin.

### Tools

| Group | Tools |
|---|---|
| Garmin reads | `list_profiles`, `get_activities`, `list_workouts`, `get_workout`, `export_workouts`, `list_devices` |
| Recovery | `get_readiness`, `get_wellness` |
| Food log | `log_meal`, `get_nutrition`, `update_meal_entry`, `delete_meal_entry`, `set_nutrition_goals` |
| Plans | `list_plans`, `read_plan`, `write_plan`, `upsert_plan_workout`, `validate_plan`, `list_exercise_names`, `unarchive_plan` |
| Garmin writes | `upload_workouts`, `upload_single_workout`, `schedule_plan`, `upload_and_schedule_plan`, `archive_plan`, `send_to_device` |
| Garmin writes, no plan file | `create_workout`, `schedule_workout` |

There is also an `update_weekly_workouts` prompt that walks through the weekly review. Plans are addressed as `workout-plans/<name>.json` or `data/<profile>/<name>.json`; only `.json` documents under those two roots exist (the token cache and `.env` files are never reachable). Every `write_plan` / `upsert_plan_workout` keeps the previous version in the [history](#storage). A new plan under `workout-plans/` belongs to the profile named in `write_plan`'s `profile` argument (or the default or only profile) and other profiles do not see it; an existing plan keeps its owner.

Garmin write tools are marked destructive so the client asks before running them, and the server instructions tell Claude to get your explicit confirmation first. Uploads delete and recreate any workout that already has a `workoutId` and write the new IDs back into the plan file.

**Archiving a plan.** `archive_plan` (and the archive button in the web editor's file list and File menu) deletes a plan's workouts from the Garmin library, which also clears them from the Garmin calendar, takes their `workoutId`s out of the plan and keeps the plan in the database, marked archived. An archived plan is listed apart, left out of the Today, Calendar and Workouts views, and refused by every upload, schedule and send-to-watch action until `unarchive_plan` (or the unarchive button) brings it back; its workouts then reach Garmin again with the next upload. A workout that another plan which is not archived also carries stays on Garmin, and the result says so. Overwriting an archived plan with `write_plan` keeps it archived.

**One workout, no plan file.** `create_workout` takes the workout itself (`workoutName`, `workoutType`, `description`, `steps`; the same step format as a plan) and creates it in your Garmin workout library. It always makes a new workout and never replaces one, so it takes no `workoutId`, and it schedules nothing; it returns the new `workoutId`. `dryRun: true` only validates it (no Garmin login needed, and it works in mock mode). `schedule_workout` takes a `workoutId` and a `date` (`YYYY-MM-DD`) and puts any workout of the library on that day of the Garmin calendar: one `create_workout` made, one a plan uploaded, or one made in the Garmin app. A `workoutId` Garmin does not have is an error (a workout that was uploaded again has a new id; `list_workouts` shows the current ones), and a date that does not exist (`2026-02-30`) is refused. It does not look at what is on the calendar already, so asking twice for the same workout and day may add it twice. To create a workout and put it on a day, call the two in turn with the `workoutId` the first returned.

### Readiness and daily health data

`get_readiness` says how recovered you are on a day (today by default) as a band for that day's workout: **go-harder**, **as-planned** or **back-off**, with a 0-100 score, the signals behind it, what is missing, and a suggestion. It reads: last night's **HRV** against Garmin's own baseline band, your **resting heart rate** against your own 28-day median, the night's **length and score** against the sleep Garmin says you need, the **Body Battery on waking**, **yesterday's stress**, and the **load of the last days** (session RPE × minutes from your activities, else heart rate, and Garmin's **intensity minutes**, moderate plus twice the vigorous, which count all day whether or not the effort was recorded as an activity, such as a ride to work: the 3 days before the day against the usual 3 days, and the higher of the two ratios scores the load). Garmin computes no readiness for every watch (the vívoactive 5 has none), which is why this is computed from the signals the watch does have. Each signal scores -2 to +2 with its reason, and a signal Garmin has no data for is left out and lowers the confidence, never counting as fine. It is a heuristic for adjusting training, not medical advice; the thresholds are named constants at the top of `src/shared/readiness.ts`. The prompt `adjust_todays_workout` has Claude read it, look at the day's planned workout and propose a small change (never an upload without your confirmation).

`get_wellness` returns the stored daily numbers (sleep stages and score, HRV and its baseline, resting heart rate, Body Battery, stress, respiration (asleep and awake, lowest and highest), SpO2, steps, intensity minutes, calories burned, and the weigh-in with body fat, muscle and BMI) for a range, with your own baselines and the weight trend (`body`: the last weigh-in and the kilograms a week, from a line fitted through every weigh-in); with `rawKinds` and a single day it returns Garmin's full stored responses.

The data is kept in a `wellness` table of the same database, one row per profile, day and kind (`summary`, `sleep`, `hrv`, `heart_rate`, `stress`, `body_battery`, `respiration`, `spo2`, `weight`), holding **Garmin's response exactly as it came** (about 160 KB a day, mostly the sleep series; roughly 10 MB for 60 days). Nothing derived is stored: the views read the fields out of the responses with SQL, so a better reading of them never needs Garmin again. A call fetches the last days' sleep, HRV and daily summary at once (a day's data keeps changing until the watch has synced, so a response fetched less than 2 days after its day began is fetched again, today's at most once a minute for a Sync button (which fetches every kind, and fills the days a page shows, even beyond the 60 kept) and once in five minutes otherwise (the four kinds a readiness is made of), the days before at most every 30 minutes; older and empty ones are final), then a background job fills in the last 60 days (`WELLNESS_DAYS` to change it), one call per day and kind, the kinds a daily check reads first and the newest day first, so a rate limit half way still leaves a usable baseline. It stops on a rate limit or a login failure and says why in the `sync` part of the answer (a rate limit of the activity sync holds it back too: the limit is the account's); after a rate limit it starts again by itself. Your calendar day is taken from `GARMIN_TZ` (or `TZ`) when set, else from the offset the newest activity shows. A day's sleep and HRV are the night that ended that morning.

The same data is in the web editor's **Recovery** view, in three parts under the **week** the day is in (Monday to Sunday: a button a day with a ring and the score of how recovered it was, in the colour of its zone, and the band under it; a day to come cannot be opened; ◀ ▶ step a day, the week follows them; the day's name in the bar opens the date picker). **Verdict** is the day: a **gauge** of the score (0 to 100, a normal day is 50) with its three zones, Back off under 37.5, As planned, Go harder from 70, the band in large type and what to do, and a line on **what would change it** (how many points to the next band, which of HRV, resting heart rate and sleep still have to reach normal, and that an HRV well below its range sets Back off by itself); under it **each signal against your own normal** as a meter of five steps, from well below to well above, with its value, its reason and its baseline, the HRV marked as the one that counts most; beside it **last night** (the time slept and its score, the stages, how much of the sleep you need it was, the awakenings) and the **training load before the day** (the sessions and Garmin's intensity minutes of the 3 days, each a bar against your usual with a tick at the usual, in a colour for how heavy it was, and the last hard session), and what was not counted. **Trends** has charts over 14 to 90 days (the range is picked in its header) that share one cursor: the readiness (a bar a day in the colour of its zone, across the whole width), overnight HRV against Garmin's balanced range, resting heart rate, breathing asleep against awake, sleep stages against the sleep needed, Body Battery, stress, steps and intensity minutes; a click picks the day and the trends stay. **Data** has **every stored number** of each day in one table (a click on a row opens that day in the Verdict) and **Garmin's complete stored responses** for the picked day, one per kind, loaded when you open it; both are cards that open. The dark and light theme is the one of Today and Food, with a button in the bar. It reads the database only (`GET /api/wellness`, which sends `week`, the verdict of each day of the week, and `readinessDays`, the verdict of each day of the range, next to the day's readiness; `GET /api/wellness/raw`); **Sync** (`POST /api/wellness/sync`) fetches the last days now and starts the background fill, and opening the view does the same once when something is stored already. The first fill of an empty table is yours to start with the button.

The **Weight** view is a tab of its own, from the same table. Under its title are the parts *Weight*, *Body* (only when the scale measured a body fat) and *Data*, and under them the **week** of the day shown, Monday to Sunday: a button a day with its weigh-in and how far it sat from the line (a dash and *none* for a day without one, a day to come cannot be opened; ◀ ▶ step a day, within the days shown). Then the unit (pounds or kilograms, remembered) and the range (14 to 90 days). **Weight** opens with the verdict: *Losing*, *Steady* or *Gaining* and the rate a week, from the **straight line fitted through every weigh-in** of the range (one weigh-in moves a kilo or more with water and meals, so the last one against the first says little; the line is the one `bodyTrend` fits, and it needs three weigh-ins over a week), what the line says (the change over the days between the first and the last weigh-in), the last weigh-in, how far it is from the line and the usual day-to-day swing, and where the line will be in four weeks. With a **goal** it says whether the line moves *toward* it (and about how many weeks that takes) or *away*, or that it is steady or at the goal; it says nothing of the way there without a line. The goal is set under the verdict (*Set a goal weight*, then *Change* or *Remove*) or in *Settings → Nutrition goals → Weight*, typed in the unit shown and kept in kilograms (20 to 400), with the other goals but not one of the food goals; the assistant can set it too (`weightKg` of `set_nutrition_goals`). Beside the verdict: the calories **burned** a day on the days that are over (Garmin's estimate from the watch, at rest and active, the last 14 days as bars) and, when some days have a food log and a burn, the calories **eaten against burned**: the days with both, the rate a week they come to by the numbers (7,700 kcal a kilogram) against the scale's, in words that say a day without a log is unknown, not zero, so a gap usually means food that was not logged. Under them the chart (the weigh-ins as dots, the line through them, a band of the usual swing and the goal as a line, over every day of the range; a click picks a day), the **weeks** one by one (the Monday weeks, the average weigh-in and how many there were, and a bar for the change from the week before) and, with a body fat, the last body fat, muscle and BMI with a small picture each. **Body** has the figures, **where the change came from** (the lines through fat mass, weight times body fat, and through lean mass, the rest, over the days the scale measured both, and what part of a loss was fat when both fell: scale body fat is an estimate and moves with water) and the pictures of fat mass and lean mass since the first weigh-in, body fat and muscle. **Data** has every stored number per day and the raw weigh-in and daily summary of the picked day, each a card that opens. It reads the database only (`GET /api/weight`, which also sends `goalKg` and `intake`) and syncs through the same button. The weight comes from Garmin's day view (`/weight-service/weight/dayview/<date>`), one call a day, so it is as good as what Garmin Connect holds: weigh-ins from a Garmin scale or typed in by hand. The calories burned are Garmin's estimate from the watch, what the day burned.

#### Settings: logins and the Renpho scale

The web editor's **Settings** view (the account menu, top right) is a list of sections with the one shown beside it (on a phone the list is the home screen and a section opens over the whole screen, with *‹ Settings* to go back):

- **Overview:** one verdict, *Everything is set up* or *N things need attention*, each problem with a button to where it is fixed (a Garmin login that was refused or whose saved password cannot be read, a Renpho login or run that failed, saved passwords still in plain text, a profile with no sign-in password), then a tile each for Garmin, the Renpho scale, the Food AI (which one answers and how many estimates are left today) and sign-in and storage, and the goals set as chips. A dot in the list marks the sections that need a look.
- **Connections:** the Garmin account (with when the last *Test login* was accepted or refused, kept until the login changes), the Renpho scale with its sync switches, monitor and log, and the Food AI, read only (it is chosen in the server's settings).
- **Goals:** a preview of how the Food view will draw the goals, which follows what is typed before it is saved (a slider moves a sample day; the calorie goal that follows the burn is worked through as an example), the goals form, and an unsaved bar with *Discard* and *Save* at the first change. *Clear all goals* asks first and its toast offers *Undo*.
- **Display:** the theme, *Show every explanation* and the unit of lifting weights, in one place.
- **Sign-in & security:** the password (changed, never removed; the checks are listed as it is typed), how the saved passwords are kept, and *Sign out*.
- **Profiles** (admin login only): every profile with what it has connected, the one Settings shows, and *+ Add profile*.

- **Profiles:** *+ Add profile* (admin login only) makes a profile from a name and its web sign-in password, typed twice. Nothing else is needed for it to have plans, a calendar and a food log.
- **Invites (admin login only):** *Settings → Invites* lets someone make their own profile without you typing it for them. *Make an invite* takes a note for yourself (who it is for; only you see it), how many people may use it (1 to 100, default 1) and how long it works (1 day, 7 days, 30 days or never; default 7). Each invite is listed with a **link** (`https://your-editor/?invite=XXXX-XXXX-XXXX`) and a **code** to copy, how many have used it and which profiles it made; *Cancel* stops it at once (profiles already made stay) and *Remove* forgets it. The sign-in page has *Have an invite code? Create an account*, and a link opens the same form with the code filled in. The person chooses a profile name (a name is taken whatever its case) and a password (typed twice, at least 8 characters), is signed in as that profile and is taken once through a short **welcome**: optional daily calorie and protein goals, an optional Garmin login (saved only if Garmin accepts it), and where to start. It can be skipped, is not shown again, and *Welcome tour* in the account menu replays it. A profile the admin adds with *+ Add profile* gets no welcome. Wrong codes are limited like wrong passwords (10 a minute per client address, counted apart: see `TRUST_PROXY` above), and a code that is used up, expired or cancelled says which. A code is kept as made in the database, so anyone who can read the database can read the live invites; cancel what you no longer need.
- **Garmin account (optional):** the email and password the web editor and the MCP server sign in to Garmin with, saved in the database. *Disconnect Garmin* forgets the login and its session and switches the Renpho upload off; the profile and everything synced stay (the views that have data stay, the ones that only fed on Garmin go). The MCP server reads the same database, so a change applies to it at once, without a restart. A password is only ever sent to the server, never back to the page.
- **Units:** the unit lifting weights are shown and typed in, pounds or kilograms, for the profile: the workout form and pictures, and the activities' sets, 1RM and volume. Plans keep pounds whatever it is (Garmin is sent pounds), so a weight typed in kilograms is kept as pounds to the hundredth (100 kg is 220.46 lb). The Weight view has its own pounds or kilograms, in its bar.
- **Claude (MCP):** a token that lets an assistant use the MCP server as this profile and no other, with the lines to paste into Claude (see [One profile's token](#one-profiles-token)).
- **Web sign-in (required):** the password this profile signs in to the web editor with (see *Logins* above), typed twice to change it. A profile made before the password was mandatory, or imported without one, shows *password required* here and a notice on its Today page until it has one.
- **Encryption:** set `CREDENTIALS_KEY` (`openssl rand -hex 32`) in `.env` (`docker-compose.yml` passes it to both services; a deployment with its own compose or env file must pass it to **every service that shares the database**; both servers log a warning at start-up while saved passwords are still plain text), and saved passwords are encrypted in the database (AES-256-GCM, bound to their row), so a copy or a backup of `garmin.db` gives no password; a password saved before the key was set is encrypted the first time it is read. The view says whether passwords are encrypted. The key protects the file at rest, not a running container whose environment can be read. Without a key passwords are stored as plain text, as the Garmin tokens in the same database are. If a login is encrypted and the key is missing or wrong, the tools say so instead of acting as if there were no login.
- **Renpho scale (optional):** brings your Renpho weigh-ins in, with or without Garmin: the Weight view shows them from the ledger (on a day Garmin has a weight of its own, Garmin's is shown, so an uploaded weigh-in is not counted twice), and `get_wellness`'s `body` trend counts them. With a Garmin login it can also upload them to Garmin Connect with their body composition. Renpho has **no public API**: the client follows what the Renpho Health app does (an encrypted JSON protocol on `cloud.renpho.com`, as others have documented it), so it can stop working when Renpho changes the app, and an account that signs in with Google or Apple needs a password set in the Renpho app first. Only reads from Renpho. Every weigh-in is kept as Renpho sent it in `renpho_measurements`, a ledger with when it was uploaded to Garmin. *Fetch my weigh-ins* runs on a schedule (every 1 to 24 hours; the web editor's timer looks every 5 minutes); *Sync now* runs once. *Upload new weigh-ins to Garmin* is **off by default, needs a Garmin login, and changes your Garmin account**: each weigh-in is sent once, as a FIT weight file like a Garmin scale's (built with Garmin's FIT SDK) through the endpoint of Garmin Connect's import page, from the day you choose on (today when you switch it on, so the history is not sent by surprise). Try one file by hand first: *Download the latest 3 as a FIT file*, import it on connect.garmin.com and look at what the Weight view shows. A day uploaded is read from Garmin again after ten minutes, so the Weight view shows it. A refused login stops the schedule until the login is saved or tested again; a rate limit waits six hours; every step is in the log. The numbers are mapped from sources that disagree in places (the weight is read as kilograms, `muscle` as a percentage of the weight, `bone` as kilograms): check the table in the Monitor against the Renpho app and the first imported file, and change `toWeighIn` in `src/shared/renphoFit.ts` if they differ.

### Food log

The **Food** view of the web editor logs what you ate, per meal (breakfast, lunch, dinner, snacks) with calories and protein, carbs and fat in grams, and the same log is filled and read by the MCP server. **Garmin has nowhere to store food:** its daily summary has `consumedKilocalories`, but that is read-only and filled by a linked MyFitnessPal account, and neither Garmin's API nor the client library has a call to log a meal. So the log lives in the `nutrition` table of the database (one row per food: day, meal, name, calories, protein, carbs, fat, and whether the web editor or the MCP server wrote it) and nothing is sent to Garmin. It needs no Garmin login and works with Garmin disabled.

- **The view:** a bar with the day as its title (*Today · Sat 31 Oct*, a tap opens the date picker), *Log* and *Insights* to switch between the two parts of the view, and at its right the dark / light button, which is the one Today has. Under it the **week** the day shown is in, Monday to Sunday, a button to a day: its number, a small ring of the calories eaten against the goal (rose when the day went past it by more than the 10 % that counts as on target; a day under the goal counts as on target) and the calories under it, a dash for a day with nothing logged; a day to come cannot be opened; ◀ ▶ step a day, and the week follows them. On a phone the week scrolls to the day shown. **Log** is the day: on a wide screen the card to add a food and the meals on the left, the day at a glance on the right (it stays in view while the meals are scrolled); on a phone the glance comes first, then the card, then the meals. The glance is a **ring** of the calories eaten, split into protein, carbs and fat against the calorie goal, with what is left of it in the middle (or what is past it, or without a goal what was eaten), a bar for each macro beside it (against its goal when one is set: see *Daily goals*), the share of the calories each macro makes, a line with the calories **Garmin says the day burned** (today's is what has burned so far) and the difference, and the nutrients, shut, a tap away. The **card to add a food** holds the search, the barcode and the ✨ (the bar that was at the foot of the screen; on a phone it stays at the foot), the four meals as **pills** (the one chosen is the meal the bar, the foods below and the sheet add to; the one the hour suggests until you choose) and *Log again*: the foods you log often (see *Recent foods*) as pills that log again in one tap. The four **meals** are cards: the calories, the macros and the share of the day's goal (of the day without a goal), a bar of what the calories are made of, the foods, and *+ Add to Lunch*; the meal being added to says *adding here*, and a meal with nothing in it is a single line with a short *+ Add*. A food is one line (name, macros, calories); a tap on it shows its nutrients and its buttons: *Change*, a *Move to…* choice of another meal of the day, *Delete* (the toast's **Undo** logs it again as it was), and *Add again* (today) or *Copy to today* (a past day); a food just logged flashes where it lands. Foods are added in one **Add food** sheet (the whole screen on a phone, a panel on the right on a desktop), opened from the **bar at the bottom** (*Add food to Dinner*, the barcode, ✨ for the AI) or a meal's **+**: the meal at its top (the one the hour suggests until you choose), then four ways in, *Search*, *Scan*, *AI* and *By hand*. It stays open for the next food, its foot saying where the meal and the day stand, and shuts with ✕, *Done*, Esc or Back; *Change* opens it on the food. By hand takes a name, kcal and P, C, F grams. Once a macro is typed the calories are worked out from the macros (4 kcal a gram of protein and carbs, 9 of fat) and shown in their box, which can then no longer be typed in, so the two never disagree; a food with no macro (a coffee) keeps the calories typed, and so does a food being changed whose macros are left as they were. The name offers the foods you logged lately and fills their numbers in. The address holds the day shown (`#food/2026-10-29`; `#food/ai` opens the add sheet on the AI, the two go together), so a reload or a bookmark comes back to it. **Insights** is what the days add up to, over 14 to 90 days (picked in the top right; a click on a chart picks the day, which the charts read out, and a row of the table opens it in the Log): tiles with the **average** of the finished days (today is unfinished, a day with nothing logged unknown, not zero), how many were **on target** and how many over, the **protein** against its goal, and from three days with the burn the calories **eaten against burned**; **your usual week**, the calories of each weekday (from two days of it, the goal dashed, a weekday over it in rose) and a sentence on which weekday runs highest and where the protein is lowest, once three weekdays have enough days; charts of the calories eaten against the burn (a solid line; the goal is the dashed one; a day that ended over the calorie goal, beyond the 10 % that counts as on target, is drawn in rose and named in the legend and the hover, and a line under the title says how many finished days were on target and how many over; the protein chart says how many reached the goal) and of the macros; and the table of every day, shut under *Every day*. The view is laid out for a phone first: the glance fits in the top third of the screen, the ways to add sit under the thumb, and adding a food does not bring the keyboard up again. The burn comes from the `wellness` table, so it shows once the Recovery or Weight view has stored the day. It reads and writes the database only (`GET` and `POST /api/nutrition`).
- **Recent foods:** the sheet's search opens on the foods you logged lately (the newest of each name, from the web editor or the MCP server), the ones you last logged in the meal chosen first; one tap on a food logs it again in that meal as it was (name, calories, macros, nutrients), and a toast offers **Undo**. The list keeps its order while it is open, so the food just added does not jump under your finger; it shows 8, and *Show more* the rest. Typing filters it at once (every word, in any case, accents or not) under *Logged before*, above the Open Food Facts results, which come after a pause. The first ten are also the pills of *Log again* in the card to add a food, for the meal chosen there, to log one without opening the sheet. To log a different quantity, add it and *Change* it.
- **Copy to today:** on a past day, *Copy the day to today* (at the top), *Copy to today* on a meal, or on a food (tap it) logs those foods again today, each in its meal, with their numbers and nutrients (`POST /api/nutrition` with `action: "copy"`: the server copies to its own today, all or none). The page stays on the past day and the toast's **Undo** deletes the copies. A food copied is not copied again by another button: its button says *Copied ✓*, and copying Dinner then the whole day copies the rest of the day only. Leftovers, the same breakfast, yesterday's lunch: one tap.
- **Fiber and other nutrients:** beyond the calories and macros the log holds the nine nutrients of a Canadian Nutrition Facts table: **fiber, sugars, saturated fat, trans fat, cholesterol, sodium, potassium, calcium and iron** (grams for the first four, milligrams for the rest). Vitamins are left out on purpose: labels rarely state them, so Open Food Facts has almost none. Every one is optional and **unknown is never zero**: a food either states a nutrient or it does not, and a form field left empty stays unknown (a *More nutrients* section of the by-hand form, which opens by itself when a food has some; emptying a field when changing a food removes it). A food picked by search or barcode brings the nutrients its product states, scaled to the quantity. A tap on an entry lists its nutrients, and the day has its **Nutrients** under the summary card, shut, their line naming those with a goal (a tap shows a bar for each nutrient that has a goal, the amount for the others) and a *Nutrients* group in the table of every day. A total adds only the foods that state the nutrient, so it says how many that is ("from 2 of 8 foods") and reads **≥** (at least) when some foods leave it out: a fiber total of 8 g from 2 foods of 8 is a floor, not what you ate. Nothing is averaged or charted yet. The nutrients are one JSON `extras` column of the `nutrition` table (added to an existing database when it is opened); the list is `src/shared/nutrients.ts`, mirrored in `nutritionModel.js` with a test that keeps them equal.
- **Finding a food:** the add sheet has a *Search a food* box and a **Scan** way in (the bar at the bottom has the barcode too). Search by name (results after a short pause, with the nutrition per 100 g; **the products sold in Canada come first**: the search asks Open Food Facts for Canadian products only, and when fewer than ten usable ones match, foods from anywhere follow them under an *Other countries* heading, so a brand that exists in several countries finds its Canadian product instead of a look-alike; the words are read as plain words, because the index treats quotes, brackets and AND as query syntax) or scan the barcode with the **phone's camera**; either way you get the food, say the **quantity** (grams or millilitres, or a number of portions when the product states a portion size) and the calories and macros are worked out and logged, as `Greek Yogurt (Chobani) · 170 g`. A barcode typed or pasted into the search box is looked up too. A product Open Food Facts does not have, or has no numbers for, says so and opens the by-hand form. The foods come from **[Open Food Facts](https://world.openfoodfacts.org)**, a free community-made database (ODbL licence, credited in the view): the server asks it, never the browser, and only the words searched or the barcode are sent. A barcode lookup returns every nutrient the product states; the search index holds only fiber, sugars, saturated fat and sodium, so a food picked from a search fetches its product page too (Add waits a moment for it, and goes ahead with what the search gave if that fails). The data is uneven, so check the numbers against the package when they matter; a scanned product is kept in the database (`food_cache`, 30 days) so a rescan needs no call, and an entry keeps the numbers it was logged with whatever Open Food Facts says later.
- **Changing a scanned food:** *Change* on a food found by search or barcode opens the add sheet on its quantity picker (the product, the grams or portions, what they come to), with *Save*: the calories, macros, nutrients and name follow the new quantity. *Other food* puts another product in its place (search, scan, or a recent food that has a quantity, at the quantity it was logged at), and *Edit the numbers* opens the by-hand form instead. The entry keeps the product it was scaled from in a `product` JSON column of the `nutrition` table (its numbers per 100 g as they were, the portion size, the quantity), so a change needs no call to Open Food Facts; copies, *Add again* and recent foods keep it too. A change of the name or numbers without a product (the by-hand form, or an assistant's `update_meal_entry`) drops it, as the food is no longer that quantity of that product; moving it to another meal or day keeps it. A food logged before this, or corrected since, is changed by quantity from its own numbers and the quantity its name ends with (`· 150 g`): exact at that quantity, within rounding at another. A food typed in or estimated is changed by its numbers, as before.
- **The camera** needs a secure page: HTTPS (or `localhost`); the editor on plain `http://<nas>:8788` cannot use it, and the Scan button says so. Where the browser has `BarcodeDetector` (Chrome on Android) it reads EAN-13, EAN-8, UPC-A and UPC-E itself; elsewhere (Safari on iPhone) the page loads [ZXing](https://github.com/zxing-js/library) from `node_modules` (`/vendor/zxing/`) and decodes camera frames, upright or lying. A read is only accepted when its check digit is right. The camera stops when the dialog closes, however it closes.
- **Logging with AI:** the add sheet's *AI* (✨ in the bar at the bottom), *Describe or photograph what you ate*, estimates a meal with Claude or Gemini, as you do by telling Claude and letting it call `log_meal`. Type what you ate ("2 scrambled eggs, a slice of whole wheat toast with butter, black coffee"), send a photo of the plate or of a Nutrition Facts label (**📷 Take photo** opens the camera in a dialog, **Upload** picks photos already on the device; up to 3 photos), or both; your words win over the photo ("I only ate half"). The AI answers with a row per food: the amount it assumed (`assumed: 2 large eggs`, 100 g), its calories, macros and the nutrients it can reasonably estimate, a line on its main assumption, and under the total how sure it is (*Confidence: Low*, *Medium* or *High*, coloured) with a few words on what would sharpen the estimate (*Say how big the bowl was*). **Nothing is logged yet**: check the rows (change the grams or ml and the numbers follow, move a food to another meal, or all of them with the meal at the top of the sheet, leave one out) and tap **Log**; the foods go to the day shown, each in its meal, the sheet shuts and a toast offers **Undo**. A food logged this way is named with its amount (`Scrambled eggs · 100 g`) and keeps its numbers per 100 g, so *Change* opens the quantity picker as it does for a scanned food. Estimates are estimates (`≈`): the numbers are the AI's from your words or photo, not measured. **Photos** are shrunk to 1568 px and encoded again as JPEG in the browser first (`foodPhoto.js`), so a 12 MP phone photo is about 300 KB and its location data does not leave the phone; the camera dialog needs HTTPS like the barcode camera (on plain `http://` it hands over to the phone's own camera app instead, which needs none), and *Upload* needs neither. **Setup:** [Install, step 4](#4-the-ai-food-box-with-claude-or-gemini-optional) walks through the two ways most people want; there are three (`FOOD_AI_BACKEND`). **`cli`** runs Claude Code's `claude -p` on **your Claude plan** (Pro or Max), so it needs no API credit: `FOOD_AI_BACKEND=cli` and `CLAUDE_CODE_OAUTH_TOKEN=<the token from claude setup-token>` in the environment of `garmin-web` (the image has Claude Code installed, at a pinned version). Each estimate then runs on the plan's usage limits: Anthropic's support article says `claude -p` and the Agent SDK still draw from them, which has changed before, and a plan is for one person, so every profile of this server asks on that one login. Claude Code is started with no tools, none of the machine's settings and an environment without `ANTHROPIC_API_KEY`, with the food log's own prompt and JSON Schema; an estimate takes about 2 to 8 seconds, and when the plan's limit is reached the AI says when it opens again. **`gemini`** calls Google's Gemini API (`generateContent`) with `GEMINI_API_KEY`, a key from Google AI Studio, free with per-minute and daily limits: the same prompt and JSON Schema, the photos as inline data, the key in a header and never in the address. It asks `gemini-3.5-flash-lite`, or the models of `FOOD_AI_MODEL` in turn (comma-separated): the next when one is busy (503), over its limit (429), unknown, or slower than 20 s (the last gets 45 s); a refused key or country stops there. Google's own error text is logged by its code only and never reaches the page. **`api`** calls the Anthropic API with `ANTHROPIC_API_KEY`, a key from console.anthropic.com with credit (a Claude plan includes none, except Max and Team, which can link a monthly credit): about 1¢ an estimate, 1.5¢ with a photo. Unset, `FOOD_AI_BACKEND` is `api` when there is an Anthropic key, else `cli` when there is a token, else `gemini` when there is a Gemini key, and without any the AI says it is not set up. `FOOD_AI_MODEL` picks Claude's model (default `claude-sonnet-5-5`) and `FOOD_AI_DAILY_LIMIT` caps the estimates a profile may ask for in a day (default 30; counted in memory, so a restart gives the day back, and one runs at a time per profile). **Privacy:** only the words and photos you send go to Anthropic (Google with Gemini), to be read; on Gemini's free tier Google may keep them and use them to improve its products, and the AI's note says so. This app keeps neither, and an estimate is not logged until you tap Log. **Bookmark:** `/#food/ai` opens the Food view with the add sheet on the AI and the cursor in its words. The address keeps `/ai` while the AI is shown (and `#food` otherwise), so bookmarking, or *Add to Home Screen*, from it captures it. A page cannot open the camera by itself, so *📷 Take photo* is one tap from there. The code is `src/shared/foodAi.ts` (the question, the schema, the checks, the day's limit, the API; `POST /api/foods/ai`, which writes nothing), `src/shared/foodAiCli.ts` (`claude -p`), `src/shared/foodAiGemini.ts` (Gemini), `public/foodPhoto.js` and the AI functions of `public/nutritionModel.js`.
- **Daily goals:** *Settings → Nutrition goals* holds one number a day for the calories, protein, carbs, fat and each of the nine nutrients (leave a field empty for no goal). What reaching a goal means depends on the nutrient: protein, fiber, potassium, calcium and iron are goals to **reach**, sugars, saturated fat, trans fat, cholesterol and sodium are **limits**, and calories, carbs and fat are an **aim** (within 10 %). The Food view then shows the day as progress: a card at the top with the calories eaten as a ring split into protein, carbs and fat, what is left of the goal in its middle (a tick where the goal was passed), a bar for each macro with what is left ("48 g to go", "✓ reached", "▲ over by 6.9 g") and the nutrients a tap away (a bar for each one that has a goal), the calories of each meal against the goal under the meals, and a dashed goal line on the calorie chart (plus a protein chart) in the trends. The Today view's *Eaten* tile says what is left of the calorie goal. **Adding the calories you burn is opt-in:** off, the calorie goal is the same every day; turn on *Add the calories I burn to the calorie goal* in Settings and pick a share (100 % adds all the active calories back, 50 % half) and the day's goal becomes the number you set plus that share of the **active** calories Garmin counted that day (what is above resting), so a day of training lets you eat more. The goal grows through today as the watch counts, a past day keeps the goal its own burn gave (the calorie chart draws it as a stepped line), a day Garmin has no burn for keeps the number you set, and the Food view says how the goal came about ("2,470 = 2,200 set + 270"). An assistant can switch it on with `set_nutrition_goals` (`kcalBurnPct`), and it needs a calorie goal. A bar needs an amount: a day with nothing logged, or a nutrient no food states, shows "nothing logged" or "no food states it", never an empty bar of zero, and a nutrient only some foods state reads "≥" and says "up to … to go". The goals are the `nutrition_goals` table (`GET` and `POST /api/settings/goals`), and with no goals the Food view looks as before, with a pointer to Settings. The same table keeps the **weight goal** (`weightKg`, in kilograms, 20 to 400: the last of the settings, typed in Settings in the unit the Weight view shows): it is not a food goal, so no day is measured against it and the Food view still asks for daily goals without one; the Weight view draws it as a line and says whether the trend moves toward it.
- **The MCP tools:** `set_nutrition_goals` sets the goals (a number sets one, `null` removes it, a key left out stays; the assistant is told not to invent goals the person did not ask for), and `log_meal` and `get_nutrition` report where the day stands against them (`goalProgress`: per goal the amount, the percentage, the state and what is left). `log_meal` adds the foods of a meal (one item per food, each with an optional `nutrients` object such as `{ "fiberG": 3, "sodiumMg": 410 }`; the assistant estimates the numbers from your description and says they are estimates, and leaves out a nutrient it does not know) and answers with the new entry ids and the meal and day totals, each nutrient total as `{ amount, foods }`; `update_meal_entry` sets nutrients by key and removes one given as `null`; `get_nutrition` reads the log by day with the totals (a nutrient total with fewer `foods` than `entries` is a lower bound), the burn, the net and the average of the logged days that are over; `update_meal_entry` and `delete_meal_entry` correct it by id. Calling `log_meal` twice adds the foods twice, which is why it returns the ids.
- **What it is not:** a day with nothing logged is not a day of zero, and the numbers are as good as the estimates typed in. Foods found by search or barcode come from Open Food Facts, a community-made database: check them against the package when they matter.

### Run it in Docker (e.g. on a NAS)

Run this from a checkout of the repo on the NAS. Everything (profiles, plans, food, logins, activities) lives in the database (`./data/garmin.db`), so nothing else needs to be mounted.

```bash
mkdir -p data
echo "MCP_AUTH_TOKEN=$(openssl rand -hex 32)" >> .env
echo "WEB_AUTH_TOKEN=$(openssl rand -hex 16)" >> .env
docker compose up -d --build
```

Then open the plan editor, sign in with any user name and `WEB_AUTH_TOKEN`, and add a profile (a name and a password, typed twice). Volumes (see `docker-compose.yml`):

| Mount | Purpose |
|---|---|
| `./data:/data` | the database `garmin.db`: profiles, all plans and data, the food log, the activities, the logins and the Garmin login tokens (see [Storage](#storage)) |

The container runs as `PUID:PGID` (default 1000:1000), so `data/` must be writable by that user. Set `PUID`/`PGID` in `.env` to match your NAS user. Set `TZ` (for example `TZ=America/Toronto`) so "today" is right for a profile without Garmin. The port is published on `127.0.0.1:8787` only; set `MCP_BIND=0.0.0.0` to allow LAN clients. `GET /healthz` is the unauthenticated health check.

The same compose file also starts `garmin-web`, the [plan editor](#plan-editor-web-ui) (shared image, the same `/data` mount). It needs `WEB_AUTH_TOKEN` in `.env` and is published on `127.0.0.1:8788`; set `WEB_BIND=0.0.0.0` for LAN access. Sign in with any user name and the token as password (or with a profile name and its web sign-in password). To turn on the Food view's AI add `FOOD_AI_BACKEND=cli` and `CLAUDE_CODE_OAUTH_TOKEN=...` (a Claude plan, from `claude setup-token`), `FOOD_AI_BACKEND=gemini` and `GEMINI_API_KEY=...` (free, from Google AI Studio), or `ANTHROPIC_API_KEY=...` (API credit) to `.env` (see [Install, step 4](#4-the-ai-food-box-with-claude-or-gemini-optional)); compose passes them on, with the optional `FOOD_AI_MODEL` and `FOOD_AI_DAILY_LIMIT`.

### Storage

Plans and per-profile data (`workout-plans/*.json`, `data/<profile>/*.json`: workout exports, `training-plan.json`), every profile's Garmin activities and the food log live in one SQLite database, `garmin.db` in the data directory, shared by the MCP server and the web editor. It needs no extra service and no native module (it uses `node:sqlite`, which comes with Node 22.13+).

- **History**: every save keeps the version it replaces (the last 100 per document), with who saved it. Saving identical text changes nothing. Saves from the web editor carry the version they were based on and are refused if someone else saved in between.
- **Ownership**: a plan a profile login creates in `workout-plans/` belongs to that profile; the admin and MCP tools create shared plans. `data/<profile>/` always belongs to its profile.
- **Command line** (`npm run store -- <command>`, in Docker `docker exec garmin-mcp node dist/storeCli.js <command>`): `list [prefix]`, `history <path>`, `show <path> [id]`, `restore <path> [id]` (the last earlier version by default; also brings back a deleted document), `trash`, `owner <path> <profile|shared>`, `export <dir>`.
- **Backups**: the database is one file. Copy it while the services are idle, or use `sqlite3 garmin.db ".backup copy.db"`; `export <dir>` writes every document back out as a plain `.json` file for git or editing.
- **Activities** are not documents but rows of an `activities` table in the same database, one per Garmin activity and profile: Garmin's list item as it came, the activity's details (RPE and feel, strength sets, run splits) once fetched, and the columns the views sort by. An activity is written once and rarely changes on Garmin, so a stored one is never fetched again, except the details of a young one (under 3 days old), which are fetched again at most every 6 hours until they are 3 days old, because feel and RPE are entered after the workout. The first `get_activities` call on a profile lists the whole history (100 per call to Garmin) and stores it, then a background job fetches every activity's details, one call every half second (`GARMIN_DETAIL_GAP_MS`), newest first; it stops on a rate limit or a login failure and says why in the `sync` part of the next answer. After a rate limit it starts again by itself ten minutes later (up to 12 times in a row); after a login failure it never retries on its own, because repeated logins could lock the account, and the next `get_activities` call after ten minutes resumes it. A listing that gets through clears the error. Later calls ask Garmin only for what is new. A lease in the database keeps the MCP server and the web editor from syncing the same profile at once. Mock mode stores nothing.
- **No plan files**: plans and data are never read from or written to the disk by the services. `export <dir>` writes every document out as a `.json` file when you want one for git or editing.

### Make it reachable from claude.ai

claude.ai connects from the internet, so the server needs a public HTTPS URL. Either put it behind your NAS reverse proxy (Let's Encrypt), or use the bundled Cloudflare Tunnel:

```bash
# Cloudflare dashboard: create a tunnel, add a public hostname -> http://garmin-mcp:8787
echo "TUNNEL_TOKEN=<tunnel token>" >> .env
docker compose --profile tunnel up -d
```

Then in claude.ai (or Claude Desktop): **Settings → Connectors → Add custom connector**, with URL

```
https://<your-hostname>/mcp/<MCP_AUTH_TOKEN>
```

That token is the **admin's**: it reaches every profile. To give a person (or yourself) a connection that reaches **one profile only**, see [One profile's token](#one-profiles-token) below.

The token is the only credential, so anyone with that URL can change your Garmin account. It is compared in constant time, never logged by the server, and wrong tokens get a plain 404. Reverse proxies and tunnels may log request paths; rotate the token (edit `.env`, `docker compose up -d`) if it leaks. For clients that can send headers, `POST /mcp` with `Authorization: Bearer <token>` also works.

#### One profile's token

*Settings → Claude (MCP)* (on the profile's own page; the admin can open any profile's) makes a token that works for **that profile only**, and shows the lines to paste into Claude: the connector address (`https://<host>/mcp/<token>`), a `claude mcp add` command for Claude Code, and a `.mcp.json` entry. With it every tool acts as that profile without being told which, however many profiles there are, and none can reach another: a `profile` argument naming someone else is refused, `list_profiles` shows only the one, `list_plans` and every plan tool see only what that profile's web sign-in sees (its `data/<profile>/` folder, the shared plans and the plans it made), and its Garmin tools use its own Garmin login. The server's `MCP_AUTH_TOKEN` is unaffected and still reaches everything.

- The token is **shown once**, when it is made: the database keeps only its SHA-256, so a copy of the database can't be used to connect. After a reload the lines carry `<your-token>`; *Make a new token* gives lines you can paste again, and the old token stops working at once, as it does when you *Remove the token*. Settings says when it was made and last used.
- Set **`MCP_PUBLIC_URL`** on `garmin-web` (the address the MCP server is reached at from outside, such as `https://mcp.example.com`; compose passes it on) and the lines carry it. Without it they have `https://<your-mcp-host>` for you to replace.
- Tokens look like `gwm_` and 64 hex characters, are sent the same two ways as the admin token (in the path, or `Authorization: Bearer` on `/mcp`) and get the same plain 404 when wrong. Treat the address as a password: reverse proxies and tunnels may log paths, so a client that can send headers should use the header.

Notes:
- The first call after a restart logs in to Garmin; the OAuth token is cached in the database (the `garmin_tokens` table, shared by the MCP server and the web editor) and kept until Garmin refuses it (the OAuth1 token lasts about a year; the library trades it for a new access token when the old one runs out, and that one is saved too), so a working session is never thrown away for its age and the next call does not have to log in, which Garmin throttles with 429; no file is written. If a fresh login fails (2FA accounts), log in once on a machine where it works and copy its `.garmin-token-cache.json` into `./data/<profile>/`: the next start takes it into the database (when it is newer than what the database has) and deletes the file.
- Bulk uploads are slow (about a second per workout plus Garmin round trips), and the 14–20 workout plans can take a minute or more. If a client or proxy times out, upload per workout with `upload_single_workout`.
- Garmin calls are serialized, one at a time.

### Local development

```bash
npm run mcp -- --mock                    # stdio, for the MCP Inspector
MCP_AUTH_TOKEN=$(openssl rand -hex 32) npm run mcp:http -- --mock --port 8787
npx @modelcontextprotocol/inspector      # then connect to http://127.0.0.1:8787/mcp/<token>
```

`--mock` (or `MOCK_MODE=true`) serves mock data and refuses every Garmin write except `dryRun` validation. Use `--profile <name>` or `GARMIN_PROFILE` to choose the default account. `GARMIN_DATA_DIR` relocates the data directory (the database); the Docker image sets it to `/data`. `GARMIN_STORE_PATH` moves the database (default `<GARMIN_DATA_DIR>/garmin.db`). Every HTTP call to Garmin (logins and the OAuth refresh included) is logged as one line, `📡 Garmin MED GET connectapi.garmin.com/usersummary-service/… → 200 143ms`, with the profile, host and path (never the query string, headers or tokens), the status and the time, and a 429 adds the `retry-after` Garmin sent: `docker logs garmin-mcp` and `garmin-web` show them; `GARMIN_CALL_LOG=0` turns the lines off. `GARMIN_DETAIL_GAP_MS` sets the pause between two activity-detail calls of the sync (default 500; the wellness sync uses it too). `GARMIN_TZ` (or `TZ`) is your time zone, for "today" (needed for a profile without Garmin; with Garmin the newest activity's offset is the fallback); `CREDENTIALS_KEY` encrypts the logins saved in the Settings view; `WELLNESS_DAYS` is how many days of health data the background sync keeps (default 60).

## Testing

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run the browser suite
```bash
npm run e2e
```

Playwright, against servers it starts on databases of its own; see [e2e/README.md](e2e/README.md).

### Generate coverage report
```bash
npm run test:coverage
```

### Test Coverage

The project includes:
- **Unit Tests**: Core functionality and edge cases
- **Integration Tests**: End-to-end workflows and data integrity

Current coverage:
- Statements: ~52%
- Functions: ~70%
- Branches: ~37%

## Project Structure

```
src/
├── activityExporter.ts     # Garmin activity -> slim planning format
├── workoutEditor.ts        # Garmin workouts <-> the plan format, upload and scheduling
├── mocks.setup.ts          # Mock Garmin data for mock mode and tests
├── index.ts                # Main export
├── shared/                 # Garmin client, profiles, the SQLite store, the activity sync
├── mcp/                    # MCP server and its tools
├── web/                    # Plan editor (server and page)
└── __tests__/
e2e/                        # Playwright browser suite
scripts/demo/               # Demo database, `npm run demo`, and the recorder of docs/media
docs/media/                 # The animations of this README
```

## Real Garmin API Endpoints

The application uses the official Garmin Connect API endpoints:

- **Primary**: `https://connect.garmin.com/modern/proxy/activitylist-service/activities/search/activities`
- **Authentication**: `https://sso.garmin.com/sso/signin`

For detailed endpoint information and troubleshooting, see [GARMIN_API.md](GARMIN_API.md).

## Activity Data Structure

Each extracted activity includes comprehensive data organized into categories:

### Basic Information
- `id`: Unique activity identifier
- `activityName`: Name of the activity
- `activityType`: Type (running, cycling, swimming, strength_training, yoga, etc.)
- `eventType`: Event category
- `manufacturer`: Device manufacturer
- `deviceId`: Device identifier
- `workoutId`: Associated workout ID

### Time & Duration
- `startTime`: Activity start time (GMT)
- `startTimeLocal`: Activity start time (local timezone)
- `endTimeGMT`: Activity end time (GMT)
- `duration`: Total duration in seconds
- `elapsedDuration`: Elapsed duration including pauses
- `movingDuration`: Active moving time

### Distance & Speed (Running/Cycling)
- `distance`: Distance in kilometers
- `avgSpeed`: Average speed in m/s
- `maxSpeed`: Maximum speed in m/s
- `avgPace`: Average pace
- `maxPace`: Maximum pace

### Heart Rate
- `calories`: Total calories burned
- `bmrCalories`: BMR calories
- `avgHR`: Average heart rate (bpm)
- `maxHR`: Maximum heart rate (bpm)
- `minHR`: Minimum heart rate (bpm)

### Self Evaluation (in the activity's details)
- `directWorkoutFeel`: How fresh you felt (1-100; 100=perfect, 50=avg, 1=very tired)
- `directWorkoutRpe`: How hard the workout was (1-100; 100=super hard, 50=avg/good target, 1=too easy)

### Heart Rate Zones (Time in seconds)
- `hrZone1Time`: Time in Zone 1 (recovery)
- `hrZone2Time`: Time in Zone 2 (easy)
- `hrZone3Time`: Time in Zone 3 (aerobic)
- `hrZone4Time`: Time in Zone 4 (threshold)
- `hrZone5Time`: Time in Zone 5 (maximum)

### Intensity
- `moderateIntensityMinutes`: Moderate intensity minutes
- `vigorousIntensityMinutes`: Vigorous intensity minutes

### Running Metrics
- `avgCadence`: Average running cadence (steps/min)
- `maxRunningCadence`: Maximum running cadence
- `strideLength`: Average stride length (cm)
- `steps`: Total step count
- `avgVerticalOscillation`: Average vertical oscillation
- `avgGroundContactTime`: Average ground contact time
- `avgGroundContactBalance`: Average ground contact balance

### Elevation
- `elevationGain`: Total elevation gain (m)
- `elevationLoss`: Total elevation loss (m)
- `minElevation`: Minimum elevation (m)
- `maxElevation`: Maximum elevation (m)
- `elevationCorrected`: Whether elevation was corrected

### Temperature
- `avgTemperature`: Average temperature (°C)
- `maxTemperature`: Maximum temperature (°C)
- `minTemperature`: Minimum temperature (°C)

### Training Effect
- `aerobicTrainingEffect`: Aerobic training effect score
- `aerobicTrainingEffectMessage`: Aerobic benefit description
- `anaerobicTrainingEffect`: Anaerobic training effect score
- `anaerobicTrainingEffectMessage`: Anaerobic benefit description
- `trainingEffectLabel`: Overall training effect label
- `vO2MaxValue`: Estimated VO2 Max

### Power Metrics (Cycling)
- `avgPower`: Average power (watts)
- `maxPower`: Maximum power (watts)
- `normPower`: Normalized power (watts)
- `trainingStressScore`: Training Stress Score (TSS)
- `intensityFactor`: Intensity Factor (IF)

### Strength Training
- `totalSets`: Total number of sets performed
- `totalReps`: Total number of repetitions
- `exerciseSets`: Array of exercise details including:
  - `category`: Exercise category (e.g., BENCH_PRESS, DEADLIFT)
  - `subCategory`: Specific exercise variation
  - `reps`: Number of repetitions
  - `sets`: Number of sets
  - `volume`: Total volume (weight × reps)
  - `maxWeight`: Maximum weight used
  - `duration`: Time spent on exercise

### Activity Metadata
- `lapCount`: Number of laps
- `hasPolyline`: GPS track available
- `hasImages`: Photos attached
- `hasVideo`: Video attached
- `hasSplits`: Lap splits available
- `hasHeatMap`: Heat map data available
- `pr`: Personal records achieved
- `favorite`: Marked as favorite
- `manualActivity`: Manually entered activity

### Body Metrics
- `differenceBodyBattery`: Change in Body Battery

### Location
- `locationName`: Location name (e.g., city)
- `startLatitude`: Starting latitude
- `startLongitude`: Starting longitude

Example strength training activity excerpt:
```json
{
  "id": 21740207949,
  "activityName": "09-25 - Monday",
  "activityType": "strength_training",
  "totalSets": 25,
  "totalReps": 282,
  "exerciseSets": [
    {
      "category": "BENCH_PRESS",
      "subCategory": "BARBELL_BENCH_PRESS",
      "reps": 30,
      "sets": 6,
      "volume": 2498368,
      "maxWeight": 102062
    }
  ]
}
```

Example running activity excerpt:
```json
{
  "id": 21723558307,
  "activityName": "Montreal - Zone 2 Saturday",
  "activityType": "running",
  "distance": 8.56,
  "avgSpeed": 2.82,
  "avgHR": 151,
  "avgCadence": 177.5,
  "hrZone1Time": 26.8,
  "hrZone2Time": 42.7,
  "hrZone3Time": 1888.4,
  "hrZone4Time": 1070.0,
  "vO2MaxValue": 50
}
```