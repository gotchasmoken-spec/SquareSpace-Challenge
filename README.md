# SquareSpace Challenge | Shape Hunt

Download the repository ZIP, extract it and open index.html in a modern browser. The game works offline. For a booth, use one shared browser in full screen. Players can use a nickname or play as Guest.

## Shape Hunt

Select four tiles joined along edges on the 5 × 5 board. Save a line, then try turning it. The second line earns nothing. Try an L and its mirror instead. One point per distinct shape. Bronze starts at one, silver at four and gold at seven. Discover all seven to unlock five tiles for the remainder of the minute. Up to 25 shapes are available.

The two sprints keep separate top-five lists in browser storage when available. Clear site data to erase them. Menu abandons a round. Play again starts fresh with the same nickname. Use Menu to switch players.

## Packing

Drag numbered tiles and rotate in 15° steps. The dashed square must shrink to the target without overlaps. Bank each fit for 100 points plus the remaining whole seconds. Reset keeps the sprint deadline. Practice has no deadline and tracks session times for five puzzles.

## Reproduce

Python 3.10+ and Node.js 18+ are only needed to rebuild and test.

    python3 build.py
    python3 -m unittest test_build
    node hunt.test.cjs

The generator combines template.html with the layouts in build.py. The Python suite invokes geometry.test.cjs on the resulting file. The shape test enumerates every four- and five-cell selection on the board. See [the workflow story](AI_SHOWCASE.md) and [test output](TEST_RESULTS.txt).
