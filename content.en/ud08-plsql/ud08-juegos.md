---
title: "UD08 games"
weight: 3
bookToc: true
aliases:
  - /ud08-plsql/ud08-escape-room/
---

# Games · UD08

{{< ra "RA5:a,b,c,d,e,f,g,h,i" >}}

## Escape room · Blackout on Kepler station

An escape room of **clickable scenes** to close [UD08](/ud08-plsql/). The hatches of a space station are controlled by PL/SQL blocks: to reach the rescue ship you have to **read the code and run it in your head**.

| Room | Lock | What you revise |
|---|---|---|
| 🛰️ Command bridge | 3 digits + heating | Parts of a block, `FOR` and `WHILE` (with a **flowchart**), `IF` with null variables |
| 🧪 Laboratory | 4 digits + cursors | Cursor `FOR` loop, `SQL%ROWCOUNT`, `SELECT … INTO` and `TOO_MANY_ROWS`, steps of an explicit cursor |
| 🚀 Airlock | 3 digits + inspection | Functions in a `SELECT`, `IN`/`OUT`/`IN OUT` parameters, statement and row triggers, `:NEW` and `:OLD`, which tool to use |

> [!TIP]
> For each block, **write down on paper** the value of the variables on every iteration. The diagrams (loop flow, parameter passing, firing order) help you follow the code.

> [!WARNING]
> Hints add one minute to the timer and each mistake adds a few seconds. In the laboratory, each challenge starts from the original data in the table, without the changes made in the other challenges.

{{< escape-click data="escape_ud08" >}}

### Instructions

- **Duration:** 35-45 minutes in pairs. Three stars if you get out in under 45 minutes, including penalties.
- **How to play:** solve the challenges in each room, keep the results in your backpack and combine them in the lock. Some doors also require you to have solved certain objects (🔒).
- **To check it in Oracle:** all the blocks can be run with `SET SERVEROUTPUT ON` if you create the TRIPULANTE (crew) and SENSOR tables with the data in the notes.
- **When you finish:** the final screen shows the time, the stars and the challenges you found hardest, with a link to the theory.
