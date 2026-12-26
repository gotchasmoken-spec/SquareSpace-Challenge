# SquareSpace Challenge

A five-level puzzle for a shared event screen. Open index.html in a modern browser on a phone or desktop. No installation or network connection is required.

Drag numbered squares to shrink the dashed outline. Select a piece and rotate in 15° steps. Pieces may touch but cannot overlap. Press Check fit to unlock the next puzzle. The timer begins when the board loads. New player returns to the first puzzle while keeping each level’s fastest time in memory. Reload to clear the session.

## Build and verify

Run `python3 build.py` to generate index.html from template.html. The generator lays out each opening board on a quarter-unit grid. Run `python3 -m unittest test_build` with Python 3.10+ and Node.js 18+ to rebuild and test. Run `node geometry.test.cjs` for geometry checks alone.

The tests load the actual shipped geometry functions, validate all five starts, and check a winning layout for every level. The game uses the separating axis theorem for rotated squares. Efficiency divides total tile area by the area of the smallest enclosing axis-aligned square.

## JetBrains tooling

The release build and tests ran through the bundled Python unittest runner from JetBrains PyCharm Community 2024.3.5, invoked from the command line. See PyCharm-tests.txt for the run with local paths shortened. The runner executed the Python generator, checked invalid configurations and grid alignment, and invoked the JavaScript geometry tests. The graphical IDE was not used.

[Watch the gameplay demo](https://www.youtube.com/watch?v=Nd6iJ08mlm4) · [Download the offline game](https://github.com/gotchasmoken-spec/SquareSpace-Challenge/archive/refs/heads/main.zip)
