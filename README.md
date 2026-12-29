# automately-lib-win32

- The native part of [`automately`](https://github.com/itw-creative-works/automately) for Windows on x64.
- To automate the mouse, keyboard or screen in an app, install `automately`. It brings this package and has the simpler calls.

## Install

```shell
npm install automately-lib-win32
```

- The Windows runtime files it needs ship beside the program, so there is nothing else to install.

## Use

```js
const libnut = require('automately-lib-win32');

console.log(libnut.getScreenSize()); // { width: 1920, height: 1080 }
console.log(libnut.getMousePos()); // { x: 500, y: 500 }
```

- [index.d.ts](index.d.ts) holds the types of its calls.

## Build and test

```shell
npm install
npm test
```

- There is nothing to build: this repo does not hold the source of the program, `build/Release/libnut.node`, which ships in the npm package.
- The test checks that the program is a Windows one. On Windows it also loads it and lists the open windows. It never moves the mouse and never types.
- It skips in a clone without the program.
