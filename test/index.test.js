/**
 * The package finds a Windows program, and on Windows loads it and answers one harmless call.
 * No case moves the mouse, types a key or reads the screen: each would act on the real desktop.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, test } = require('workkit-core/test');

const ROOT = path.join(__dirname, '..');
const noProgram = !fs.existsSync(path.join(ROOT, 'build', 'Release', 'libnut.node')) && 'build/Release is not in git, so a fresh clone has no program';
const wrongSystem = process.platform !== 'win32' && 'the program runs on Windows alone';

describe('automately-lib-win32', { skip: noProgram }, () => {
  test('the program it looks up is a Windows one', () => {
    const program = require('bindings')({ bindings: 'libnut', module_root: ROOT, path: true });
    assert.strictEqual(fs.readFileSync(program).toString('latin1', 0, 2), 'MZ');
  });

  test('getWindows() answers the open windows', { skip: wrongSystem }, () => {
    const windows = require(ROOT).getWindows();
    assert.ok(Array.isArray(windows));
    assert.ok(windows.every((handle) => typeof handle === 'number'));
  });
});
