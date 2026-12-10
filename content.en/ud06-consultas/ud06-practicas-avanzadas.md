---
title: "Advanced queries · Part II - Practicals"
weight: 4
bookToc: true
---

# UD06 · Practicals · Part II

{{< ra "RA3:a,c,d,e,f,g,h" "RA2:f" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [6.6 Summary queries](#practical-66--summary-queries) | Guided | ●○○ | RA3.e |
| [6.7 Joins step by step](#practical-67--joins-step-by-step) | Guided | ●●○ | RA3.c, RA3.d |
| [6.8 Reports for the head of studies](#practical-68--reports-for-the-head-of-studies) | Independent | ●●○ | RA3.c, RA3.d, RA3.e |
| [6.9 Subqueries](#practical-69--subqueries) | Independent | ●●○ | RA3.f |
| [6.10 Multiple selections and views](#practical-610--multiple-selections-and-views) | Independent | ●●○ | RA3.g, RA2.f |
| [6.11 Optimisation: measure before and after](#practical-611--optimisation-measure-before-and-after) | Guided | ●●● | RA3.h |
| [6.12 Challenge: the dashboard](#practical-612--challenge-the-dashboard) | Challenge | ●●● | RA3.c-h |
| [EduGest project · UD06](#edugest-project--ud06-reports) | Project | ●●● | All of RA3 |

> [!IMPORTANT]
> Work on **EDUGEST with the original data** (scripts 01 and 02) and with `ALTER SESSION SET NLS_DATE_FORMAT = 'DD/MM/YYYY';`. Try each query before opening the solution; at the very least, check that you get the **same number of rows**.

---

## Practical 6.6 · Summary queries

{{< practica num="6.6" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA3: e" sgbd="Oracle 26ai · EDUGEST" entrega="p7_1.sql" >}}

#### Objective

Use aggregate functions, `GROUP BY` and `HAVING`, and understand how null values affect the results.

#### Procedure

{{% steps %}}

1. **Overall totals.** How many students are there, how many have a group and how many different groups are they in?

    ```sql
    SELECT COUNT(*) AS students, COUNT(group_code) AS with_group, COUNT(DISTINCT group_code) AS num_groups
    FROM   student;
    ```

    | STUDENTS | WITH_GROUP | NUM_GROUPS |
    |---|---|---|
    | 32 | 29 | 5 |

    *1 row*


2. **Grouping by one column.** Number of students per town, from most to fewest.

    ```sql
    SELECT town, COUNT(*) AS students
    FROM   student
    GROUP  BY town
    ORDER  BY students DESC, town;
    ```

    | TOWN | STUDENTS |
    |---|---|
    | Alicante | 13 |
    | Mutxamel | 6 |
    | Sant Joan d'Alacant | 4 |
    | El Campello | 3 |
    | Elche | 3 |
    | San Vicente del Raspeig | 3 |

    *6 rows*


3. **Grouping by several columns.** Absences and hours of absence per month and per type (justified or not).

    ```sql
    SELECT TO_CHAR(absence_date, 'YYYY-MM') AS month, justified,
           COUNT(*) AS absences, SUM(hours) AS hours
    FROM   absence
    GROUP  BY TO_CHAR(absence_date, 'YYYY-MM'), justified
    ORDER  BY month, justified;
    ```

    | MONTH | JUSTIFIED | ABSENCES | HOURS |
    |---|---|---|---|
    | 2025-09 | N | 3 | 5 |
    | 2025-09 | S | 2 | 2 |
    | 2025-10 | N | 4 | 6 |
    | 2025-10 | S | 3 | 4 |
    | 2025-11 | N | 2 | 5 |
    | 2025-11 | S | 2 | 4 |
    | 2025-12 | N | 2 | 2 |
    | 2026-01 | N | 5 | 10 |
    | 2026-02 | N | 3 | 5 |
    | 2026-02 | S | 5 | 11 |
    | 2026-03 | N | 5 | 11 |
    | 2026-03 | S | 4 | 5 |
    | 2026-04 | N | 3 | 6 |
    | 2026-04 | S | 1 | 1 |
    | 2026-05 | S | 2 | 4 |

    *15 rows*


4. **Filtering groups.** Modules (by `module_id`) with at least one fail and their number of fails, only if there are **two or more**.

    ```sql
    SELECT module_id, COUNT(*) AS fails
    FROM   enrolment
    WHERE  final_mark < 5
    GROUP  BY module_id
    HAVING COUNT(*) >= 2
    ORDER  BY fails DESC, module_id;
    ```

    | MODULE_ID | FAILS |
    |---|---|
    | 3 | 4 |
    | 18 | 3 |
    | 2 | 2 |
    | 6 | 2 |
    | 7 | 2 |
    | 10 | 2 |
    | 11 | 2 |
    | 13 | 2 |

    *8 rows*


5. **Counting conditions.** For each attempt: enrolments, passed, failed and unmarked.

    ```sql
    SELECT attempt,
           COUNT(*) AS total,
           SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END) AS passed,
           SUM(CASE WHEN final_mark <  5 THEN 1 ELSE 0 END) AS failed,
           COUNT(*) - COUNT(final_mark)                    AS unmarked
    FROM   enrolment
    GROUP  BY attempt
    ORDER  BY attempt;
    ```

    | ATTEMPT | TOTAL | PASSED | FAILED | UNMARKED |
    |---|---|---|---|---|
    | 1 | 140 | 108 | 26 | 6 |
    | 2 | 3 | 2 | 1 | 0 |

    *2 rows*


6. **Trigger the typical errors** and write down the message:

    ```sql
    SELECT town, name, COUNT(*) FROM student GROUP BY town;   -- ORA-00979
    SELECT town, COUNT(*) FROM student;                       -- ORA-00937
    SELECT town FROM student WHERE COUNT(*) > 3 GROUP BY town;  -- ORA-00934
    ```

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] In step 1 you understand why `COUNT(*)` and `COUNT(group_code)` give different results.
- [ ] In step 5, passed plus failed plus unmarked equals the total for each attempt.
- [ ] You know how to fix each of the three errors in step 6.
{{% /comprobacion %}}

#### Extension

Repeat step 2 adding `ROLLUP`: `GROUP BY ROLLUP(town)`. What new row appears? What value does `town` have in it?

---

## Practical 6.7 · Joins step by step

{{< practica num="6.7" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA3: c, d" sgbd="Oracle 26ai · EDUGEST" entrega="p7_2.sql + answers" >}}

#### Objective

Build joins of several tables by following the path of foreign keys, and decide when an outer join is needed.

#### Procedure

{{% steps %}}

1. **Trace the path.** For each absence, we want the student's name, the module name and the programme. On the EduGest relational diagram, the path is:

    ```mermaid
    flowchart LR
        F[ABSENCE] -- enrolment_id --> M[ENROLMENT]
        M -- student_id --> A[STUDENT]
        M -- module_id --> MO[MODULE]
        MO -- programme_code --> C[PROGRAMME]
    ```

2. **Add the tables one at a time** and check the number of rows at each step. If the number **grows** unexpectedly, a condition is missing or the join does not follow a foreign key.

    ```sql
    -- Step a: absences only
    SELECT COUNT(*) FROM absence f;                                  -- 46
    -- Step b: + enrolment
    SELECT COUNT(*) FROM absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id;     -- 46
    -- Step c: + student and module
    SELECT COUNT(*) FROM absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id
           JOIN student a   ON a.student_id   = m.student_id
           JOIN module mo   ON mo.module_id   = m.module_id;        -- 46
    ```

3. **Write the final query**, limited to unjustified absences of 3 hours:

    ```sql
    SELECT f.absence_date, a.surnames || ', ' || a.name AS student,
           mo.name AS module, c.programme_code, f.hours
    FROM   absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id
           JOIN student a   ON a.student_id   = m.student_id
           JOIN module mo   ON mo.module_id   = m.module_id
           JOIN programme c ON c.programme_code = mo.programme_code
    WHERE  f.justified = 'N' AND f.hours = 3
    ORDER  BY f.absence_date;
    ```

    | ABSENCE_DATE | STUDENT | MODULE | PROGRAMME_CODE | HOURS |
    |---|---|---|---|---|
    | 22/09/2025 | Quiles Marco, Valeria | Entornos de desarrollo | DAM | 3 |
    | 21/10/2025 | Ripoll Agulló, Iván | Sistemas de gestión empresarial | DAM | 3 |
    | 25/11/2025 | Cerdá Tomás, Nerea | Sistemas informáticos | DAM | 3 |
    | 06/01/2026 | Amorós Guillem, Sara | Diseño de interfaces web | DAW | 3 |
    | 21/01/2026 | Tomás Vidal, Álex | Lenguajes de marcas y sistemas de gestión de información | ASIR | 3 |
    | 25/02/2026 | Alemany Vidal, Martina | Sistemas de gestión empresarial | DAM | 3 |
    | 10/03/2026 | Cerdá Pérez, Tomás | Programación | DAM | 3 |
    | 19/03/2026 | Ferri Baeza, Adrián | Programación | DAM | 3 |
    | 25/03/2026 | Alemany Pérez, Daniel | Entornos de desarrollo | DAW | 3 |
    | 29/04/2026 | Alemany Vidal, Martina | Programación de servicios y procesos | DAM | 3 |

    *10 rows*


4. **Cause a Cartesian product** by removing the `ON` condition for `MODULE` (in Oracle, replace `JOIN module mo ON ...` with `CROSS JOIN module mo`). How many rows do you get now in step c? Why?

5. **Inner versus outer.** Run both queries and explain the difference:

    ```sql
    -- (a) Inner
    SELECT c.programme_code, COUNT(g.group_code) AS num_groups
    FROM   programme c JOIN student_group g ON g.programme_code = c.programme_code
    GROUP  BY c.programme_code ORDER BY c.programme_code;

    -- (b) Outer
    SELECT c.programme_code, COUNT(g.group_code) AS num_groups
    FROM   programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code
    GROUP  BY c.programme_code ORDER BY c.programme_code;
    ```

    | (a) Inner | | (b) Outer | |
    |---|---|---|---|
    | ASIR | 2 | ASIR | 2 |
    | DAM | 2 | DAM | 2 |
    | DAW | 2 | DAW | 2 |
    | | | **SMR** | **0** |

6. **The WHERE trap.** We want all teachers and the hours they teach **in 2DAM** (0 if they do not teach there). Compare:

    ```sql
    -- (a) Wrong: the WHERE removes anyone who does not teach in 2DAM
    SELECT p.name, NVL(SUM(i.weekly_hours), 0) AS hours_2dam
    FROM   teacher p LEFT JOIN teaches i ON i.teacher_id = p.teacher_id
    WHERE  i.group_code = '2DAM'
    GROUP  BY p.teacher_id, p.name ORDER BY p.teacher_id;     -- 4 rows

    -- (b) Right: the condition on the optional table goes in the ON
    SELECT p.name, NVL(SUM(i.weekly_hours), 0) AS hours_2dam
    FROM   teacher p LEFT JOIN teaches i
           ON i.teacher_id = p.teacher_id AND i.group_code = '2DAM'
    GROUP  BY p.teacher_id, p.name ORDER BY p.teacher_id;     -- 12 rows
    ```

    | NAME | HOURS_2DAM |
    |---|---|
    | Marta | 0 |
    | Javier | 3 |
    | Lucía | 6 |
    | Andrés | 4 |
    | Elena | 0 |
    | Raúl | 3 |
    | Nuria | 0 |
    | Pablo | 0 |
    | Carmen | 0 |
    | Sergio | 0 |
    | Laura | 0 |
    | David | 0 |

    *12 rows*


{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] The three queries in step 2 return 46 rows.
- [ ] In step 4 you get 46 × 24 = 1104 rows and can explain why.
- [ ] You can explain why SMR only appears with `LEFT JOIN` and why the `COUNT` gives 0 and not 1.
- [ ] In step 6, version (b) returns all 12 teachers.
{{% /comprobacion %}}

---

## Practical 6.8 · Reports for the head of studies

{{< practica num="6.8" tipo="Autónoma" duracion="3 sessions" nivel="2" ra="RA3: c, d, e" sgbd="Oracle 26ai · EDUGEST" entrega="p7_3.sql with comments" >}}

#### Objective

Solve multi-table queries independently, choosing the type of join and combining joins with grouping.

#### Task

**J1.** List of modules with the full name of their programme, 2nd year only.

{{< solucion id="ud07-001" title="Solution J1" />}}

**J2.** Teachers with the name of their department and, if they are head of a department, the name of that department (otherwise, empty).

{{< solucion id="ud07-002" title="Solution J2" />}}

**J3.** Teaching load: for each teacher who teaches, number of modules, number of different groups and total weekly hours, from most to fewest hours.

{{< solucion id="ud07-003" title="Solution J3" />}}

**J4.** All groups with their number of students and their tutor; groups without students and without a tutor must appear.

{{< solucion id="ud07-004" title="Solution J4" />}}

**J5.** Pass percentage per DAM module (code, name, marked enrolments and percentage with one decimal place), from the worst to the best percentage.

{{< solucion id="ud07-005" title="Solution J5" />}}

**J6.** Students with more than 3 hours of **unjustified** absences in total (name, group and hours).

{{< solucion id="ud07-006" title="Solution J6" />}}

**J7.** Teachers in the Informática y Comunicaciones (IT and Communications) department who are **not** tutors of any group.

{{< solucion id="ud07-007" title="Solution J7" />}}

**J8.** For each 1DAM student, their mark in *Bases de datos* (0484) and in *Programación* (0485) in the same row.

{{< solucion id="ud07-008" title="Solution J8" />}}

#### Check

{{% comprobacion %}}
- [ ] You have chosen an inner or outer join according to the question and you justify it in a comment.
- [ ] J4 shows 2ASIR with 0 students and «(sin tutor)» (no tutor).
- [ ] J5 does not divide by the unmarked enrolments.
{{% /comprobacion %}}

---

## Practical 6.9 · Subqueries

{{< practica num="6.9" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA3: f" sgbd="Oracle 26ai · EDUGEST" entrega="p7_4.sql" >}}

#### Task

**S1.** The oldest students (there may be ties).

{{< solucion id="ud07-009" title="Solution S1" />}}

**S2.** DAW modules with more hours than **any** 2nd-year DAM module.

{{< solucion id="ud07-010" title="Solution S2" />}}

**S3.** Students who have **some** absence (use `EXISTS`).

{{< solucion id="ud07-011" title="Solution S3" />}}

**S4.** Students with a group who have **no** absences.

{{< solucion id="ud07-012" title="Solution S4" />}}

**S5.** For each 2DAW student, their average mark and the difference from the average of **their group** (correlated subquery).

{{< solucion id="ud07-013" title="Solution S5" />}}

**S6.** The group (or groups) with the most students. Solve it with a subquery in the `HAVING`.

{{< solucion id="ud07-014" title="Solution S6" />}}

**S7.** Explain why this query returns no rows and fix it in two ways:

```sql
SELECT name FROM teacher WHERE teacher_id NOT IN (SELECT tutor_id FROM student_group);
```

{{< solucion id="ud07-015" title="Solution S7" />}}

---

## Practical 6.10 · Multiple selections and views

{{< practica num="6.10" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA3: g · RA2: f" sgbd="Oracle 26ai · EDUGEST" entrega="p7_5.sql" >}}

#### Task

**U1.** A single list of all the **towns** where DAM or DAW students live (without repeats).

{{< solucion id="ud07-016" title="Solution U1" />}}

**U2.** Towns with students from **both** DAM **and** DAW.

{{< solucion id="ud07-017" title="Solution U2" />}}

**U3.** Official module codes that are in DAM but **not** in DAW.

{{< solucion id="ud07-018" title="Solution U3" />}}

**U4.** Create the view `v_mark_sheet` from section 7 of the [theory](/ud06-consultas/ud06-teoria-avanzada) (views with joins) and use it to get the number of APTOS (pass), NO APTOS (fail) and NC (not graded) for each 1DAW module.

{{< solucion id="ud07-019" title="Solution U4" />}}

---

## Practical 6.11 · Optimisation: measure before and after

{{< practica num="6.11" tipo="Guiada" duracion="2 sessions" nivel="3" ra="RA3: h" sgbd="Oracle 26ai · SQL Developer (Explain Plan, Autotrace) or SQLcl" entrega="p7_6.sql + table of measurements + screenshots of the plans" >}}

#### Objective

Check with real measurements how indexes and the way a query is written affect its execution plan and its performance.

#### Context

EduGest has too little data to notice any differences. We will simulate the **access log** of the student portal over several academic years: half a million rows.

#### Procedure

{{% steps %}}

1. **Create and fill the table** (connected as `EDUGEST`). `CONNECT BY LEVEL` is an Oracle trick for generating rows:

    ```sql
    CREATE TABLE portal_access (
        access_id    NUMBER(10)   CONSTRAINT pk_portal_access PRIMARY KEY,
        student_id   NUMBER(6)    NOT NULL,
        access_time  DATE         NOT NULL,
        ip           VARCHAR2(15) NOT NULL,
        section      VARCHAR2(20) NOT NULL
    );

    INSERT INTO portal_access
    SELECT LEVEL,
           MOD(LEVEL * 7, 5000) + 1,
           DATE '2022-09-01' + MOD(LEVEL * 13, 1460) + MOD(LEVEL, 86400) / 86400,
           '10.0.' || MOD(LEVEL, 256) || '.' || MOD(LEVEL * 3, 256),
           CASE MOD(LEVEL, 5) WHEN 0 THEN 'NOTAS' WHEN 1 THEN 'FALTAS' WHEN 2 THEN 'HORARIO'
                              WHEN 3 THEN 'MENSAJES' ELSE 'PERFIL' END
    FROM   dual
    CONNECT BY LEVEL <= 500000;
    COMMIT;

    EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'PORTAL_ACCESS');
    SET TIMING ON
    ```

2. **Query 1: search by student without an index.**

    ```sql
    SELECT COUNT(*) FROM portal_access WHERE student_id = 1234;
    ```

    Get the plan (F10 in SQL Developer, or `EXPLAIN PLAN FOR ...` + `SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);`). Write down the operation, the cost and the time. `TABLE ACCESS FULL` should appear.

3. **Create an index** and repeat the measurement:

    ```sql
    CREATE INDEX ix_access_student ON portal_access (student_id);
    ```

    The plan should change to `INDEX RANGE SCAN`, with a much lower cost. As only `COUNT(*)` is requested, Oracle does not even need to read the table.

4. **Query 2: a function on the column.** Compare these two equivalent queries:

    ```sql
    -- (a) Function on the access_time column
    SELECT COUNT(*) FROM portal_access WHERE TRUNC(access_time) = DATE '2024-03-15';
    -- (b) Range on the column without modifying it
    SELECT COUNT(*) FROM portal_access
    WHERE  access_time >= DATE '2024-03-15' AND access_time < DATE '2024-03-16';
    ```

    Create `CREATE INDEX ix_access_time ON portal_access (access_time);` and compare the plans of (a) and (b). Only (b) can use the index.

5. **Query 3: selectivity.** With an index on `section`, does Oracle use the index for `WHERE section = 'NOTAS'`? That condition returns 20 % of the table: the optimiser will most likely prefer `TABLE ACCESS FULL`. Check it and explain why it is the right decision.

6. **Query 4: join.** Measure the join with `STUDENT` before and after the index `ix_access_student` exists:

    ```sql
    SELECT a.group_code, COUNT(*) AS accesses
    FROM   portal_access ap JOIN student a ON a.student_id = ap.student_id
    GROUP  BY a.group_code;
    ```

7. **Clean up** when you finish: `DROP TABLE portal_access PURGE;`

{{% /steps %}}

#### Check

{{% comprobacion %}}
Complete the table of measurements with your data (the exact values depend on your computer):

| Query | Without index: operation / cost / time | With index: operation / cost / time |
|---|---|---|
| 1 · `student_id = 1234` | `TABLE ACCESS FULL` / … / … | `INDEX RANGE SCAN` / … / … |
| 2a · `TRUNC(access_time) = ...` | | |
| 2b · date range | | |
| 3 · `section = 'NOTAS'` | | |
| 4 · join with `STUDENT` | | |

- [ ] Query 1 returns 100 accesses and its cost drops clearly with the index.
- [ ] You explain why 2a does not use the index and how you would make it do so without rewriting it (a function-based index on `TRUNC(access_time)`).
- [ ] You explain why, in query 3, a full scan can be better than the index.

> [!WARNING]
> Time measurements vary between runs because Oracle caches the blocks it has read. Run each query **two or three times** and write down the time of the last runs. The plan **cost** is an estimate made by the optimiser, not a time.
{{% /comprobacion %}}

#### Extension

Add `/*+ FULL(ap) */` right after `SELECT` in query 1 with the index and compare. *Hints* force the optimiser to use a specific plan; in production they are only used when it has been shown that the optimiser gets it wrong.

---

## Practical 6.12 · Challenge: the dashboard

{{< practica num="6.12" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA3: c, d, e, f, g, h" sgbd="Oracle 26ai · EDUGEST" entrega="p7_7.sql + oral defence" >}}

#### Task

The school management wants a **dashboard** with a single query per indicator. Solve each one with the technique you consider most suitable and justify your choice:

1. For each programme (including SMR): number of groups, students and enrolments, and average mark.
2. The **two** best students in each group according to their average mark (hint: `RANK()` or `ROW_NUMBER()` with `PARTITION BY`).
3. For each teacher who teaches: the average mark of their students in the modules they teach **in the groups where they teach them**. (Careful: the join between `TEACHES` and `ENROLMENT` must use the module **and** the student's group.)
4. Students who have failed **all** the modules in which they have been marked.
5. Percentage of justified absence hours out of the total, per group.
6. Write one of the previous queries in two different ways (for example, subquery versus join) and compare their execution plans.

#### Check

{{% comprobacion %}}
- [ ] Indicator 1 has 4 rows and SMR appears with zeros.
- [ ] Indicator 3 does not mix in students from other groups with the same module.
- [ ] You can defend each query and explain its execution plan.

{{% details title="Hint for indicator 4" %}}
"All failed" is the same as "there is none passed" and "has at least one marked": `NOT EXISTS (... final_mark >= 5)` and `EXISTS (... final_mark IS NOT NULL)`. Another way: `GROUP BY` student with `HAVING MAX(final_mark) < 5`.
{{% /details %}}
{{% /comprobacion %}}

---

## EduGest project · UD06: reports

{{< practica num="EduGest-6b" tipo="Proyecto" duracion="Cross-unit work (2 weeks)" nivel="3" ra="RA3: a-h · RA2: f" sgbd="Oracle 26ai · EDUGEST" entrega="edugest/06_reports.sql + 07_report_views.sql + docs/07-optimisation.md" >}}

#### Task

1. Write **ten reports** for EduGest that, taken together, use: inner and outer joins (at least three tables in one of them), summary queries with `HAVING`, subqueries (one correlated and one with `EXISTS`), a set operator and an analytic function.
2. Turn the three most used reports into **views** and grant `SELECT` on them to the appropriate role from practical 5.7.
3. **Optimisation:** choose two of your reports, get their execution plan, propose an improvement (an index or a rewrite) and document the before and after in `07-optimisation.md`. If EduGest has too little data to notice the difference, explain this and rely on practical 6.11.

#### Check

{{% comprobacion %}}
- [ ] Each report has a comment with the profile that uses it, the question it answers and the number of rows.
- [ ] The views can be queried from the user with the corresponding role.
- [ ] The optimisation document includes the plans before and after.
{{% /comprobacion %}}
