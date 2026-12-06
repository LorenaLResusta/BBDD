---
title: "UD06 Games"
weight: 5
bookToc: true
aliases:
  - /ud06-consultas/ud06-escape-room/
---

# Games · UD06

{{< ra "RA3:a,b,c,d,e,f" "RA5:e" >}}

## Escape room · Spoiler: who leaked the finale?

An escape room of **clickable scenes** to round off [UD06](/ud06-consultas/). Someone has leaked the last episode of a series and you have the data: every query you read correctly opens a door and brings you closer to the culprit.

| Room | Lock | What you revise |
|---|---|---|
| 🎥 Screening room | 3 digits + card | Precedence of `AND` and `OR`, `LIKE`, `NULL` in `WHERE`, `ORDER BY` and `FETCH FIRST` |
| 📊 Data room | 4 digits | `COUNT(*)` versus `COUNT(column)`, `GROUP BY` and `HAVING` from a **chart**, `AVG` with nulls, ORA-00979 |
| 🕵️ Director's office | Culprit's name | `JOIN`, `LEFT JOIN` with `COUNT`, the `NOT IN` trap with nulls, single-row subqueries |

> [!TIP]
> The data is in notes inside each room (the screen, the monitor, the file): **open them first**. Every query can be solved by hand with those rows.

> [!WARNING]
> Hints add one minute to the timer and each mistake adds a few seconds. Watch out for `NULL`: it appears on purpose in all three rooms.

{{< escape-click data="escape_ud06" >}}

### Instructions

- **Duration:** 35-45 minutes in pairs. Three stars if you get out in under 45 minutes, including penalties.
- **How to play:** first open the notes with the data, work out by hand what each query returns and combine the results in your backpack to open the lock. In the last room, the lock asks for the culprit's **name**.
- **To check it in Oracle:** the data is small; you can create the tables and run the queries to see that the result matches.
- **When you finish:** the final screen shows your time, your stars and the challenges you found hardest, with a link to the theory.
