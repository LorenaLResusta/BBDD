---
title: "Databases"
bookToc: true
---

# Databases · Module 0484

Notes for the vocational module **0484. Databases** (*Bases de datos*), shared by the Spanish higher vocational qualifications **Cross-platform Application Development (DAM)** and **Web Application Development (DAW)**. Academic year **2026/27**.

| Feature | Value |
|---|---|
| **Curriculum reference** | Royal Decree 405/2023 of 29 May (updates the DAM and DAW qualifications) |
| **Duration** | 105 hours (national minimum) · 12 ECTS credits · 166 classroom hours at the school (144 before work placement and 22 in June) |
| **Learning outcomes** | 7 (RA1 to RA7) with 57 assessment criteria |
| **Relational DBMS** | Oracle AI Database 26ai Free (23.26) |
| **Non-relational DBMS** | MongoDB Community Server 8.0 |
| **Common project** | [EduGest: managing a school](/guia/proyecto-edugest) |

> [!NOTE]
> These notes are **not a SQL manual**. They are organised so that you achieve the official learning outcomes of the module. They cover the whole life cycle of a database:
> **analysis → conceptual model → logical model → normalisation → physical design → implementation → queries → modification → programming → optimisation → NoSQL.**

> [!IMPORTANT]
> **About this English version.** The original notes are in Spanish. In this version table and column names are in English (for example `STUDENT`, `birth_date`), and the class notation for relational schemas uses **PK** (primary key), **FK** (foreign key), **NN** (not null) and **UQ** (unique). Data values (names of people, modules, towns) stay as in the original Spanish school. The [identifier glossary](/guia/glosario) lists every equivalence.

## The database work cycle

```mermaid
flowchart LR
    A[Requirements] --> B[E/R model<br/>UD02]
    B --> C[Relational model<br/>UD03]
    C --> D[Normalisation<br/>UD04]
    D --> E[DDL / DCL<br/>UD05]
    E --> F[Queries<br/>UD06]
    F --> G[DML and transactions<br/>UD07]
    G --> H[PL/SQL<br/>UD08]
    C -.comparison.-> I[NoSQL<br/>UD09]
    H -.-> I
```

## Course guide 2026/27

The module is taught over **166 classroom hours** (5 hours a week, one per school day). **144 hours** are taught between **9 September 2026** and **30 April 2027**: on **3 May** first-year students start their in-company training (FE, *Formación en Empresa*). The **remaining 22 hours** are taught in **June** as reinforcement of queries and the EduGest project, on dates to be agreed with the school. The hours are spread across three assessment terms and fitted to the school calendar and the exam dates set by the school.

> [!NOTE]
> The national minimum in RD 405/2023 is 105 hours for the module. The 166 hours are the **school timetable** (144 before work placement and 22 in June); the extra time is spent on guided practice, the EduGest project and reinforcement. Every assessment criterion is covered in the units; the hour breakdown is a guide and can be adapted to each group.

{{< calendario >}}

### Hours per assessment term

| Term | Unit | Hours | From | To | Main RA |
|---|---|:-:|---|---|---|
| **1st** (65 h) | UD01 · Information storage | 3 | 09/09/2026 | 11/09/2026 | RA1 |
|  | UD02 · Conceptual design (Entity/Relationship) | 26 | 14/09/2026 | 21/10/2026 | RA6 |
|  | UD03 · Relational model | 20 | 22/10/2026 | 18/11/2026 | RA6 · RA2 |
|  | UD04 · Normalisation | 2 | 19/11/2026 | 20/11/2026 | RA6 |
|  | UD05 · DDL: data definition language (part 1) | 14 | 23/11/2026 | 11/12/2026 | RA2 |
| **2nd** (43 h) | UD05 · DDL: data definition language (part 2) | 21 | 14/12/2026 | 27/01/2027 | RA2 |
|  | UD06 · Queries (DML) (part 1) | 22 | 28/01/2027 | 26/02/2027 | RA3 · RA5 |
| **3rd** (36 h) | UD06 · Queries (DML) (part 2) | 18 | 01/03/2027 | 06/04/2027 | RA3 · RA5 |
| | *Easter holidays* | | 25/03/2027 | 05/04/2027 | |
|  | UD07 · DML, transactions and concurrency | 3 | 07/04/2027 | 09/04/2027 | RA4 |
|  | UD08 · PL/SQL programming (part 1) | 15 | 12/04/2027 | 30/04/2027 | RA5 |
| | *In-company training (FE)* | | 03/05/2027 | 18/06/2027 | |
| **June** (22 h) | UD08 · PL/SQL programming (part 2) | 20 | 21/06/2027 | 30/06/2027 (to be confirmed) | RA5 |
| | UD09 · Non-relational databases | 2 | | | RA7 |
| | **Total** | **166** | | | |

The resit assessment is planned for **21 June 2027**. Because work placement takes up May and June, the 3rd-term exam is brought forward to the last week of April (28 to 30).

### Planning criteria

- **Priorities.** Module time is concentrated on conceptual design (UD02), the relational model (UD03), DDL (UD05), queries and data manipulation (UD06, 40 classroom hours) and PL/SQL (UD08). Normalisation (UD04), transactions (UD07) and NoSQL (UD09) are reduced to the essentials; their notes are kept complete as study and extension material. Exams count within the hours of the unit being taught.
- **Theory and practice in the same unit.** Each unit's theory page includes a *schedule* that splits the sessions between theory (T) and practice (P). The hours of each unit add up to the figures in this table.
- **Guided practice in class, independent practice outside it.** Guided practicals and the EduGest project task are done in class. Independent practicals, challenges and extensions are personal work, and questions about them are dealt with in the practice sessions.
- **Exams.** Each term sets aside 3 hours for the exam and its review, in the week the school sets for higher-level programmes.
- **One school day equals one hour.** Public holidays and days without teaching do not count. There is no catch-up week: days lost to local holidays or school activities are recovered by cutting practice sessions from the last unit taught.

> [!WARNING]
> **In-company training starts on 3 May.** First-year students leave for work placement on 3 May, so the 3rd term **is compressed into April** and the final units are split like this: UD07 with 3 hours, UD08 with 15 hours before work placement and 20 in June, and UD09 (2 hours) in June. As a result, part of the practicals in those units is done as **independent work**; each theory page states which practicals are done in class and which outside it. If the calendar changes, each unit's *schedule* tables will be adjusted.

> [!CAUTION]
> **Provisional calendar.** The dates come from the provisional 2026/27 school calendar and the assessment dates set by the school. Local holidays and the three non-teaching days the school will set **have not been subtracted**: since there is no slack before work placement, practice sessions from UD08 and the final units will have to be cut. These dates will be reviewed when the final calendar is published.

## Units

Each unit has two pages: **theory** (concepts, examples and self-assessment) and **practicals** (guided and independent practicals, challenges and the EduGest project task).

<div class="bd-cards">
  <div class="bd-card"><span class="bd-card-ra">RA1</span><h3>UD01 · Storage systems and DBMS</h3><p>Files versus databases, DBMS architecture and functions, types of databases, distribution, Big Data and data protection.</p><div class="bd-card-links"><a href="ud01-introduccion/ud01-teoria/">Theory</a> · <a href="ud01-introduccion/ud01-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA6</span><h3>UD02 · Entity/Relationship model</h3><p>Requirements analysis, entities, attributes, relationships, cardinalities, weak entities and EER extensions.</p><div class="bd-card-links"><a href="ud02-modelo-er/ud02-teoria/">Theory</a> · <a href="ud02-modelo-er/ud02-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA6 · RA2</span><h3>UD03 · Relational model</h3><p>Relations, keys, constraints, integrity and mapping the E/R model to the relational model.</p><div class="bd-card-links"><a href="ud03-modelo-relacional/ud03-teoria/">Theory</a> · <a href="ud03-modelo-relacional/ud03-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA6</span><h3>UD04 · Normalisation</h3><p>Anomalies, functional dependencies, 1NF, 2NF, 3NF and BCNF. Constraints the logical design cannot express.</p><div class="bd-card-links"><a href="ud04-normalizacion/ud04-teoria/">Theory</a> · <a href="ud04-normalizacion/ud04-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA2</span><h3>UD05 · DDL: data definition</h3><p>DDL in Oracle: tables, types, constraints, indexes, views and sequences. DCL: users, roles and privileges.</p><div class="bd-card-links"><a href="ud05-ddl-dcl/ud05-teoria/">Theory</a> · <a href="ud05-ddl-dcl/ud05-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA3</span><h3>UD06 · Queries (DML)</h3><p>SELECT, null values, single-row functions, joins, grouping, subqueries and optimisation. Two parts: one table and several tables.</p><div class="bd-card-links"><a href="ud06-consultas/ud06-teoria/">Theory I</a> · <a href="ud06-consultas/ud06-practicas/">Practicals I</a> · <a href="ud06-consultas/ud06-teoria-avanzada/">Theory II</a> · <a href="ud06-consultas/ud06-practicas-avanzadas/">Practicals II</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA4</span><h3>UD07 · Data manipulation and transactions</h3><p>INSERT, UPDATE, DELETE, MERGE, transactions, ACID, concurrency and locking.</p><div class="bd-card-links"><a href="ud07-dml-transacciones/ud07-teoria/">Theory</a> · <a href="ud07-dml-transacciones/ud07-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA5</span><h3>UD08 · PL/SQL programming</h3><p>Blocks, variables, flow control, procedures, functions, cursors, exceptions, triggers and scheduled jobs.</p><div class="bd-card-links"><a href="ud08-plsql/ud08-teoria/">Theory</a> · <a href="ud08-plsql/ud08-practicas/">Practicals</a></div></div>
  <div class="bd-card"><span class="bd-card-ra">RA7</span><h3>UD09 · NoSQL databases</h3><p>Types of non-relational databases, document modelling, and CRUD and aggregation operations with MongoDB.</p><div class="bd-card-links"><a href="ud09-nosql/ud09-teoria/">Theory</a> · <a href="ud09-nosql/ud09-practicas/">Practicals</a></div></div>
</div>

## Units and learning outcomes

| Unit | RA1 | RA2 | RA3 | RA4 | RA5 | RA6 | RA7 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| UD01 Storage systems and DBMS | ● | ○ | | | | | ○ |
| UD02 Entity/Relationship model | | | | | | ● | |
| UD03 Relational model | | ○ | | | | ● | |
| UD04 Normalisation | | | | | | ● | |
| UD05 DDL: data definition | | ● | | | | ○ | |
| UD06 Queries (DML) | | ○ | ● | | ○ | | |
| UD07 Manipulation and transactions | | | | ● | | ○ | |
| UD08 PL/SQL programming | | | | ○ | ● | ○ | |
| UD09 NoSQL databases | ○ | | | | | | ● |

● main contribution · ○ secondary contribution. The detail for each assessment criterion is in [Learning outcomes and assessment criteria](/guia/ra-ce).

## How to read these notes

The notes use coloured boxes to highlight information:

> [!TIP]
> **Tip.** A more convenient or more professional way to do something.

> [!WARNING]
> **Warning.** A common mistake or something that can cause problems.

> [!IMPORTANT]
> **Key point.** A concept you need for the learning outcome.

> [!CAUTION]
> **Danger.** An operation that can destroy or expose data.

{{% details title="Hint (expand me)" %}}
Hints and exercise **solutions** appear folded. Try to solve the exercise before opening them.
{{% /details %}}

Code snippets always state the system they belong to, for example {{< sgbd "Oracle 26ai" >}}, {{< sgbd "MongoDB 8.0" >}} or {{< sgbd "Standard SQL" >}}.

See also the [module guide](/guia): the EduGest project, setting up the environment and the conventions used in the practicals.

## Sources

- [Royal Decree 405/2023 of 29 May](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221). Consolidated text in the BOE (in Spanish).
- [Oracle AI Database 26ai documentation](https://docs.oracle.com/en/database/oracle/oracle-database/26/).
- [MongoDB manual](https://www.mongodb.com/docs/manual/).
