# React Debugging Checkpoint

## Tools Used
- React Developer Tools (Chrome Extension)
- Vite + React

## Issues Found
1. Greeting component received `undefined` as `name` prop.
   - **Fix:** Added `name` prop in `<Greeting name={name} />`.

2. Counter was not updating.
   - **Fix:** Changed `onClick` handler from `count++` to `setCount(count + 1)`.

## Verification
After debugging:
- Greeting shows correct name.
- Counter increments correctly.
- No warnings in console.
