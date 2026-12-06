---
title: "UD03 games"
weight: 3
bookToc: true
aliases:
  - /ud03-modelo-relacional/ud03-escape-room/
---

# Games · UD03 Relational model

{{< ra "RA6:b,c,d,e,f,h" "RA2:a,d,e" >}}

Five games to master the relational model and the mapping from the E/R model, from easiest to hardest. **Memory** and the **duel** can be played **in teams**.

| Game | Format | Duration |
|---|---|---|
| 🏦 Escape room | Four rooms; the last one with superkeys, chains of weak entities and combined deletions | 40-50 min |
| 🔤 Word wheel | A *Pasapalabra*-style quiz on keys, integrity and mapping, against the clock | 2.5 min |
| 🔍 Bug hunt | Five errors in a transformed schema | 5-10 min |
| 🃏 Memory | 18 diagram ↔ schema pairs that differ only in their cardinalities | 15-20 min |
| ⚔️ Team duel | Twelve rounds to transform a complete EER case into 13 tables | 40-50 min |

## 1. Escape room · Lockdown at Codd Bank

Codd Bank's security system has locked you in the basement and only opens the doors to someone who shows they understand its relational database.

| Room | Lock | What you review |
|---|---|---|
| 📚 Archive | 4 digits | Degree and cardinality, candidate keys, null values, inherent constraints |
| 🖥️ Server room | 3 digits + power | Referential integrity, NN, deletion policies, cascade delete, composite FKs |
| 🏦 Vault | 3 digits + key | Mapping of N:M, 1:N and 1:1, number of tables, semantic losses |
| 🗄️ Director's office | 3 digits, no stickers | Superkeys, chain of weak entities, deletion with cascade and set null, partial hierarchies |

> [!TIP]
> In the server room, **read the whiteboard first**. In the director's office there are no stickers: the order is in the room's story.

{{< escape-click data="escape_ud03" >}}

## 2. Relational model word wheel

> [!TIP]
> **In teams:** project it and let each team answer one letter per turn; whoever says *pass* hands over the turn.

{{< rosco data="rosco_ud03" >}}

## 3. Bug hunt in a schema

> [!TIP]
> Before looking for errors, **transform the diagram yourself** with the rules of the unit and compare your schema with the intern's.

{{< caza data="caza_ud03" >}}

## 4. Memory pairs

> [!WARNING]
> Many cards use the same entities (EMPLOYEE, DEPARTMENT, STUDENT, EXAM, CLASSROOM…) and only change the cardinalities or a constraint: NN, UQ, nulls… Read them in full.

{{< memory data="memory_ud03" >}}

## 5. Team duel

> [!TIP]
> It is the same case as the UD02 duel, already solved. The open rounds are answered by writing the schema on the whiteboard.

{{< duelo data="duelo_ud03" >}}

## Instructions

- **Recommended order:** word wheel and bug hunt when you finish the theory; escape room and memory in the review session; duel as the final activity of the unit.
- **Difficulty:** the word wheel is against the clock (140 s), memory forces you to look at every cardinality and the duel requires transforming a case with an overlapping hierarchy, a ternary relationship, a weak entity, an aggregation and two FKs to the same table.
- **When you finish** each game, a review of what was hardest appears, with links to the theory.
- **Progress:** the escape room and the best word wheel score are saved in the browser.
- **More:** the [end-of-term escape room](/escape-rooms/trimestre-1) mixes UD02 and UD03.
