---
title: "UD05 games"
weight: 3
bookToc: true
aliases:
  - /ud05-ddl-dcl/ud05-escape-room/
---

# Games · UD05

{{< ra "RA2:a,b,c,d,e,g,h" "RA3:h" >}}

## Escape room · Backstage: let the festival begin

An escape room of **clickable scenes** to close [UD05](/ud05-ddl-dcl/). You build the Brisa Fest database in Oracle and, when the venue goes into lockdown, the only way out is to prove that you master DDL and DCL.

| Room | Lock | What you revise |
|---|---|---|
| 📦 Production warehouse | 4 digits | Oracle types, `NUMBER(p,s)`, table creation order, syntax errors in `CREATE TABLE` |
| 🎤 Main stage | 5 letters | `PRIMARY KEY`, `UNIQUE`, `NOT NULL`, `CHECK` with nulls, `ON DELETE`, `ALTER TABLE`, `TRUNCATE` versus `DELETE` and `DROP` |
| 🎟️ Box office | 4 digits + security check | System and object privileges, roles, views, least privilege, `WITH GRANT OPTION`, sequences and indexes |

> [!TIP]
> Click on the scene or use the **object list** below it. The challenges include **diagrams** (tables and foreign keys, `NUMBER` precision, privilege chain): look at them before answering.

> [!WARNING]
> Hints add one minute to the timer and each mistake adds a few seconds. The syntax is **Oracle's**: some options are valid in other DBMSs, but not here.

{{< escape-click data="escape_ud05" >}}

### Instructions

- **Duration:** 30-40 minutes in pairs. Three stars if you get out in under 40 minutes, including penalties.
- **How to play:** explore each room, solve the object challenges and combine what you keep in your backpack to open the door lock. If an object is locked (🔒), another one in the same room has what is missing.
- **When you finish:** the final screen shows the time, the stars and the challenges you found hardest, with a link to the theory section you need to revise.
- **Progress:** it is saved in the browser; *Start again* deletes it.
