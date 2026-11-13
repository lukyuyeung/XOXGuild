# Local prototype checks

These checks load the complete script list from `dist/index.html`. They verify state transitions, arithmetic, permission/actor separation, exact links, source-section coverage, native art geometry and four-language DOM structure. JavaScript load/runtime errors fail the checks.

Install the test-only dependency with `npm --prefix tests install`, then run `npm --prefix tests test`. Static hosting requires no Node runtime or build step. This session uses the preinstalled dependency via `NODE_PATH=/workspace/work/xox-qa/node_modules` without installing packages.

Tests use simulated DOM/canvas/dialogs. Original asset storage/decoding is mocked where needed; the tests do not prove actual desktop/mobile rendering or device gestures.
