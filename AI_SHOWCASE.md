# What if the player invents the puzzle?
### Michael Edward Hamersly · Trenadox

I started with a square-packing problem. A player could drag and rotate tiles to make the smallest possible square. For a booth, I wanted people to earn something before they had mastered the controls. I was working from my phone when I asked my AI collaborator a different question.

> Can we make it to where see how many shapes you can make with a square? Or does it have to stay in that original game framing?

That question became Shape Hunt. The first point takes four taps and a save. The seventh opens a new set of shapes before the same minute runs out.

## Keeping packing playable

The first version gave us a testable starting point. I used the unittest runner bundled with JetBrains PyCharm Community 2024.3.5 from the command line. The [original run log](PyCharm-tests.txt) records the three Python tests. They check the starting grid, reject invalid configurations and run the release build. The release test calls Node to exercise the geometry in the generated game. That last step matters because touching edges must be legal while even a rotated overlap must fail.

The runner was the JetBrains component in that original workflow. The later Shape Hunt checks ran separately with Python, Node and a browser. I used ChatGPT and Codex for implementation and testing assistance.

## When a second line earns zero

A simple way to count discoveries would be to remember which buttons the player tapped. That would let a player score again by shifting the same line one row down. With AI assistance I turned the scoring rule into a check on coordinates. Move each of four rotations to the origin, sort its cells and keep the smallest resulting string. The same line always gets the same key. A mirrored L gets a different one.

The automated test tries every four- and five-cell selection on the board. Seven distinct four-cell shapes and eighteen five-cell shapes survive. In a browser run, the horizontal line earned bronze, the vertical line triggered a duplicate warning, and the eighth discovery used five tiles. The clock stopped at zero with eight on the local leaderboard.

That run checks the rules. The next question for a live booth is how many first-time players come back to beat their score.
