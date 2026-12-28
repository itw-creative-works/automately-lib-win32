# automately-lib-win32

- The native part of `automately` for Windows on x64. A public npm package.
- The family of five packages, what git does not hold, and the order of a release: [automately's AGENTS.md](https://github.com/itw-creative-works/automately/blob/main/AGENTS.md).

## How it works

- [index.js](index.js) loads `build/Release/libnut.node` through `bindings`, and adds `screen.capture` and `screen.highlight` to what it answers.
- The program is `libnut`'s, at 2.3.0 by its CHANGELOG, and in no commit: git ignores `build/Release`. The CHANGELOG from 2.3.0 down is `libnut`'s own.
- The `.dll` files beside it are the Windows runtime it was built with. They ship with it, so a computer without that runtime loads it too.
- `cmake-js` and `node-addon-api` are for a build alone, so they stay under `devDependencies`.

## Tests

- `npm test` runs `workkit test`: [test/index.test.js](test/index.test.js) checks that the program is a Windows one, and on Windows loads it and lists the open windows.
- Both cases skip in a clone with no program.
