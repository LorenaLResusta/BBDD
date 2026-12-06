---
title: "UD02 games"
weight: 3
bookToc: true
aliases:
  - /ud02-modelo-er/ud02-escape-room/
---

# Games · UD02 E/R model

{{< ra "RA6:a,d,e,h" >}}

Five games to master the Entity/Relationship model, from easiest to hardest. The first three are played alone or in pairs; **memory** and the **duel** are also designed to be played **in teams** in class.

| Game | Format | Duration |
|---|---|---|
| 🎬 Escape room | Four rooms with objects and padlocks; the last one has the hardest challenges | 35-45 min |
| 🔤 Letter wheel | A *Pasapalabra*-style quiz with all the E/R vocabulary, against the clock | 2.5 min |
| 🔍 Error hunt | Five errors hidden in a diagram | 5-10 min |
| 🃏 Memory | 18 pairs situation ↔ modelling decision, very similar to each other | 15-20 min |
| ⚔️ Team duel | Twelve rounds on a large EER case, with rebounds and wildcards | 40-50 min |

## 1. Escape room · Cut! Escape from the set

You are locked in the set of *Instituto Cardinal* and you have to get through four rooms. In each one there are objects that hide challenges about the E/R model: solving them gives you numbers, letters or arrows that open the padlock on the door.

| Room | Padlock | What you review |
|---|---|---|
| 💄 Dressing room | 3 digits | Entities versus attributes, types of attributes, weak entities by identification |
| 💻 Writers' room | 4 arrows | Types of relationship, cardinalities, recursive relationships with roles, connectivity of a ternary relationship |
| 🎬 Control room | 4 letters | Hierarchies, aggregation, exclusivity and inclusion, crow's foot notation |
| 🎞️ Editing room | 4 letters, no stickers | Design phases, N:M relationships in a long problem statement, Chen ↔ crow's foot, 1:1:N ternary |

> [!TIP]
> Some objects are locked until you solve another one (🔒 in the list). In the **editing room** there are no order stickers: read the room's story carefully.

{{< escape-click data="escape_ud02" >}}

## 2. E/R model letter wheel

> [!TIP]
> **In teams:** project it and let each team answer one letter per turn; whoever says *pasapalabra* (pass) gives up the turn.

{{< rosco data="rosco_ud02" >}}

## 3. Error hunt in an E/R diagram

> [!TIP]
> Before clicking, say out loud **why** you think something is wrong. Clicking something correct counts as a mistake.

{{< caza data="caza_ud02" >}}

## 4. Memory pairs

> [!WARNING]
> The "Model" cards use generic names and many can only be told apart by a label: **(T, S)** versus **(P, S)**, *exclusion* versus *exclusivity*… Recognising the word is not enough.

{{< memory data="memory_ud02" >}}

## 5. Team duel

> [!TIP]
> Project the duel and split the class into two teams. Each round has its own time limit; if a team gets it wrong, the other team can **rebound** for half the points. The teacher marks the open rounds using the model answer.

{{< duelo data="duelo_ud02" >}}

## Instructions

- **Recommended order:** letter wheel and error hunt after finishing the theory; escape room and memory in the review session; duel as the final activity of the unit.
- **Difficulty:** the letter wheel is against the clock (150 s), memory has 18 pairs that look very similar and the duel works on a complete EER case with a hierarchy, a ternary relationship, a weak entity, aggregation and two roles on the same entity.
- **At the end** of each game you get a review of what you found hardest, with links to the theory.
- **Progress:** the escape room and your best letter wheel score are saved in the browser.
- **More:** the [end-of-term escape room](/escape-rooms/trimestre-1) mixes UD02 and UD03.
