# LogLift Remote Routine Updates

`routines.json` is served through GitHub Pages at:

`https://ysndmk-dev.github.io/loglift-legal/routines.json`

The LogLift app downloads it only when a user selects **Settings > Update Built-in Routines**. It is a patch manifest: include every built-in program you want to change. Any program omitted from the manifest continues using the version bundled with the app.

To publish a routine update:

1. Copy the complete program object from `log-lift/src/constants/programs.ts` into the `programs` array.
2. Make the intended changes while preserving stable program IDs, day IDs, and `routineId` values. Changing those values can break history-name resolution.
3. Increase the top-level integer `version`.
4. Validate the JSON, commit the file, and push this GitHub Pages repository.
5. In a device build, select **Settings > Update Built-in Routines** to confirm the update.

Only built-in hidden template rows are refreshed. Personal routines, completed workouts, sets, and PRs are never modified.
