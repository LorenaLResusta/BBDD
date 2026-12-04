---
title: "Learning outcomes and assessment criteria"
weight: 1
---

# Learning outcomes and assessment criteria

Module **0484. Databases** is governed by **Royal Decree 405/2023 of 29 May**, which updates the Higher Technician qualifications in DAM and DAW. The module is identical in both programmes: it has **12 ECTS credits**, a minimum duration of **105 hours** and **7 learning outcomes (RA, *resultados de aprendizaje*)** with **57 assessment criteria (CE, *criterios de evaluación*)**. The codes RA1–RA7 and CE letters are kept as in the official Spanish text.

> [!IMPORTANT]
> A **learning outcome** describes what you will be able to do when you finish the module. An **assessment criterion** is a specific piece of evidence that shows you have achieved it. Every unit, practical and exercise in these notes states which criteria it works on.

## Contribution map

```mermaid
flowchart TB
    RA1["RA1 · Database elements and DBMS"] --- U1[UD01]
    RA6["RA6 · Normalised relational design"] --- U2[UD02] & U3[UD03] & U4[UD04]
    RA2["RA2 · Creating databases (DDL/DCL)"] --- U5[UD05]
    RA3["RA3 · Queries"] --- U6[UD06]
    RA4["RA4 · Modification and transactions"] --- U7[UD07]
    RA5["RA5 · Programming in the DBMS"] --- U8[UD08]
    RA7["RA7 · Non-relational databases"] --- U9[UD09]
```

> [!NOTE]
> The order of the units does not follow the LO numbers. First you **design** (RA6) and then you **implement** (RA2). The curriculum describes *what* has to be achieved, not the order in which it is taught.

## Assessment criteria by learning outcome

Unofficial translation of the national minimum requirements. The last column shows the units where each criterion is worked on.

## RA1. Recognises the elements of databases, analysing their functions and assessing the usefulness of database management systems.

| AC | Assessment criterion | Units |
|---|---|---|
| RA1.a | The logical storage systems and their features have been analysed. | [UD01](/ud01-introduccion) |
| RA1.b | The different types of database have been identified according to the data model used. | [UD01](/ud01-introduccion), [UD09](/ud09-nosql) |
| RA1.c | The different types of database have been identified according to where the information is located. | [UD01](/ud01-introduccion) |
| RA1.d | The usefulness of a database management system has been assessed. | [UD01](/ud01-introduccion) |
| RA1.e | The function of each element of a database management system has been recognised. | [UD01](/ud01-introduccion) |
| RA1.f | Database management systems have been classified. | [UD01](/ud01-introduccion) |
| RA1.g | The usefulness of distributed databases has been recognised. | [UD01](/ud01-introduccion) |
| RA1.h | Information fragmentation policies have been analysed. | [UD01](/ud01-introduccion) |
| RA1.i | Current data protection legislation has been identified. | [UD01](/ud01-introduccion) |
| RA1.j | The concepts of Big Data and business intelligence have been recognised. | [UD01](/ud01-introduccion) |

## RA2. Creates databases, defining their structure and the features of their elements according to the relational model.

| AC | Assessment criterion | Units |
|---|---|---|
| RA2.a | The information storage format has been analysed. | [UD01](/ud01-introduccion), [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl) |
| RA2.b | Tables and the relationships between them have been created. | [UD05](/ud05-ddl-dcl) |
| RA2.c | Suitable data types have been selected. | [UD05](/ud05-ddl-dcl) |
| RA2.d | Key fields have been defined in the tables. | [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl) |
| RA2.e | The constraints in the logical design have been implemented. | [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl) |
| RA2.f | Views have been created. | [UD05](/ud05-ddl-dcl), [UD06](/ud06-consultas) |
| RA2.g | Users have been created and granted privileges. | [UD05](/ud05-ddl-dcl) |
| RA2.h | Wizards, graphical tools and the data definition and control languages have been used. | [UD05](/ud05-ddl-dcl) |

## RA3. Queries the information stored in a database using wizards, graphical tools and the data manipulation language.

| AC | Assessment criterion | Units |
|---|---|---|
| RA3.a | The tools and statements for running queries have been identified. | [UD06](/ud06-consultas), [UD06](/ud06-consultas) |
| RA3.b | Simple queries on one table have been carried out. | [UD06](/ud06-consultas) |
| RA3.c | Queries on the content of several tables have been carried out using inner joins. | [UD06](/ud06-consultas) |
| RA3.d | Queries on the content of several tables have been carried out using outer joins. | [UD06](/ud06-consultas) |
| RA3.e | Summary queries have been carried out. | [UD06](/ud06-consultas) |
| RA3.f | Queries with subqueries have been carried out. | [UD06](/ud06-consultas) |
| RA3.g | Queries involving multiple selections have been carried out. | [UD06](/ud06-consultas) |
| RA3.h | Query optimisation criteria have been applied. | [UD05](/ud05-ddl-dcl), [UD06](/ud06-consultas) |

## RA4. Modifies the information stored in the database using wizards, graphical tools and the data manipulation language.

| AC | Assessment criterion | Units |
|---|---|---|
| RA4.a | The tools and statements for modifying database content have been identified. | [UD07](/ud07-dml-transacciones) |
| RA4.b | Data has been inserted, deleted and updated in tables. | [UD07](/ud07-dml-transacciones) |
| RA4.c | The information resulting from a query has been stored in a table. | [UD07](/ud07-dml-transacciones) |
| RA4.d | Statement scripts have been designed to carry out complex tasks. | [UD07](/ud07-dml-transacciones), [UD08](/ud08-plsql) |
| RA4.e | How transactions work has been recognised. | [UD07](/ud07-dml-transacciones) |
| RA4.f | The changes made by a transaction have been partially or fully undone. | [UD07](/ud07-dml-transacciones) |
| RA4.g | The effects of the different record locking policies have been identified. | [UD07](/ud07-dml-transacciones) |
| RA4.h | Measures have been taken to maintain the integrity and consistency of the information. | [UD07](/ud07-dml-transacciones), [UD08](/ud08-plsql) |

## RA5. Develops stored procedures, assessing and using the statements of the language built into the database management system.

| AC | Assessment criterion | Units |
|---|---|---|
| RA5.a | The various ways of automating tasks have been identified. | [UD08](/ud08-plsql) |
| RA5.b | The methods for running scripts have been recognised. | [UD08](/ud08-plsql) |
| RA5.c | The tools available for editing scripts have been identified. | [UD08](/ud08-plsql) |
| RA5.d | Scripts have been defined and used to automate tasks. | [UD08](/ud08-plsql) |
| RA5.e | The functions provided by the management system have been used. | [UD06](/ud06-consultas), [UD08](/ud08-plsql) |
| RA5.f | User procedures and functions have been defined. | [UD08](/ud08-plsql) |
| RA5.g | Flow control structures have been used. | [UD08](/ud08-plsql) |
| RA5.h | Events and triggers have been defined. | [UD08](/ud08-plsql) |
| RA5.i | Cursors have been used. | [UD08](/ud08-plsql) |
| RA5.j | Exceptions have been used. | [UD08](/ud08-plsql) |

## RA6. Designs normalised relational models by interpreting entity/relationship diagrams.

| AC | Assessment criterion | Units |
|---|---|---|
| RA6.a | Graphical tools have been used to represent the logical design. | [UD02](/ud02-modelo-er), [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl) |
| RA6.b | The tables of the logical design have been identified. | [UD03](/ud03-modelo-relacional), [UD04](/ud04-normalizacion), [UD05](/ud05-ddl-dcl) |
| RA6.c | The fields that form part of the tables of the logical design have been identified. | [UD03](/ud03-modelo-relacional), [UD04](/ud04-normalizacion), [UD05](/ud05-ddl-dcl) |
| RA6.d | The relationships between the tables of the logical design have been analysed. | [UD02](/ud02-modelo-er), [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl) |
| RA6.e | The key fields have been identified. | [UD02](/ud02-modelo-er), [UD03](/ud03-modelo-relacional), [UD04](/ud04-normalizacion), [UD05](/ud05-ddl-dcl) |
| RA6.f | Integrity rules have been applied. | [UD03](/ud03-modelo-relacional), [UD05](/ud05-ddl-dcl), [UD07](/ud07-dml-transacciones) |
| RA6.g | Normalisation rules have been applied. | [UD04](/ud04-normalizacion) |
| RA6.h | The constraints that cannot be expressed in the logical design have been analysed and documented. | [UD02](/ud02-modelo-er), [UD03](/ud03-modelo-relacional), [UD04](/ud04-normalizacion), [UD05](/ud05-ddl-dcl), [UD08](/ud08-plsql) |

## RA7. Manages the information stored in non-relational databases, assessing and using the features the management system provides.

| AC | Assessment criterion | Units |
|---|---|---|
| RA7.a | Non-relational databases have been characterised. | [UD01](/ud01-introduccion), [UD09](/ud09-nosql) |
| RA7.b | The main types of non-relational database have been assessed. | [UD09](/ud09-nosql) |
| RA7.c | The elements used in these databases have been identified. | [UD09](/ud09-nosql) |
| RA7.d | Different ways of managing information have been identified according to the type of non-relational database. | [UD09](/ud09-nosql) |
| RA7.e | The tools of the management system have been used to manage the stored information. | [UD09](/ud09-nosql) |
## Evidence of learning

Different kinds of evidence are collected for each assessment criterion:

| Type of evidence | Examples | Criteria where it is mainly used |
|---|---|---|
| Quizzes and reasoning questions | Self-assessment in each unit, justification questions | RA1, RA7.a-b |
| Diagrams and design documents | E/R diagram, relational schema, normalisation report | RA6 |
| Runnable SQL scripts | DDL, DCL, query and modification scripts | RA2, RA3, RA4 |
| PL/SQL code with tests | Procedures, functions and triggers with their test suite | RA5 |
| Screenshots and execution logs | Execution plans, concurrent sessions, `mongosh` output | RA3.h, RA4.g, RA7.e |
| EduGest project deliverables | One project task at the end of each unit | All |

## Source

- [Royal Decree 405/2023 of 29 May updating the DAM and DAW qualifications (BOE-A-2023-13221, in Spanish)](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221).
