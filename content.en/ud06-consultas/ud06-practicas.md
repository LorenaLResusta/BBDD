---
title: "Single-table queries · Part I - Practicals"
weight: 2
bookToc: true
---

# UD06 · Practicals · Part I

{{< ra "RA3:a,b" "RA5:e" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [6.1 First queries and tools](#practical-61--first-queries-and-tools) | Guided | ●○○ | RA3.a, RA3.b |
| [6.2 Queries for the school office](#practical-62--queries-for-the-school-office) | Independent | ●●○ | RA3.b |
| [6.3 Null values lab](#practical-63--null-values-lab) | Guided | ●●○ | RA3.b |
| [6.4 Functions for reports](#practical-64--functions-for-reports) | Independent | ●●○ | RA3.b, RA5.e |
| [6.5 Validating data with SQL](#practical-65--validating-data-with-sql) | Challenge | ●●● | RA3.b, RA5.e |
| [EduGest project · UD06](#edugest-project--ud06-everyday-queries) | Project | ●●○ | RA3.a, RA3.b |

> [!IMPORTANT]
> All the practicals use the **EDUGEST** reference schema with the data from [script 02](/guia/proyecto-edugest#4-downloadable-scripts). Before you start, run this in your session:
>
> ```sql
> ALTER SESSION SET NLS_DATE_FORMAT = 'DD/MM/YYYY';
> ```
>
> If you have changed the data in other practicals, run scripts 01 and 02 again so that your results match the solutions.

---

## Practical 6.1 · First queries and tools

{{< practica num="6.1" tipo="Guiada" duracion="1 session" nivel="1" ra="RA3: a, b" sgbd="Oracle 26ai · SQL Developer (or VS Code extension)" entrega="p6_1.sql + screenshot of the Query Builder" >}}

#### Objective

Get to know the query tools (worksheet, Query Builder, Data tab) and write the first queries on a single table.

#### Procedure

{{% steps %}}

1. **Explore without SQL.** In the connections browser, expand *Tables* → `MODULE` → *Data* tab. Use the filter at the top (type `programme_code = 'DAW'`). Notice that the tool **generates** an SQL condition.

2. **Use the Query Builder.** Open a worksheet, right-click → *Query Builder*. Drag the `TEACHER` table, tick `NAME`, `SURNAMES` and `SPECIALISM`, and add the criterion `DEPARTMENT_ID = 1`. Go to the *SQL* tab and copy the generated query. Take a screenshot.

3. **Write and run** each query with `Ctrl+Enter`. Check that the number of rows matches.

    ```sql
    -- 1. All the groups
    SELECT * FROM student_group;                                              -- 6 rows

    -- 2. Name and hours of the 2nd-year DAM modules
    SELECT name, hours FROM module WHERE programme_code = 'DAM' AND course_year = 2;   -- 5 rows

    -- 3. Afternoon groups
    SELECT group_code, programme_code FROM student_group WHERE shift = 'T';   -- 2 rows

    -- 4. Teachers sorted by start date, from the longest-serving to the most recent
    SELECT name, surnames, start_date FROM teacher ORDER BY start_date;       -- 12 rows
    ```

4. **Run the whole script** with `F5` and compare: the result appears as text in the *Script Output*, as in SQLcl.

5. **Export a result.** Right-click on the result grid of query 4 → *Export* → CSV format.

{{% /steps %}}

#### Checks

{{% comprobacion %}}
- [ ] The four queries return 6, 5, 2 and 12 rows.
- [ ] The Query Builder query is equivalent to `SELECT name, surnames, specialism FROM teacher WHERE department_id = 1;` and returns 8 rows.
- [ ] You can explain the difference between running with `Ctrl+Enter` and with `F5`.
{{% /comprobacion %}}

---

## Practical 6.2 · Queries for the school office

{{< practica num="6.2" tipo="Autónoma" duracion="3 sessions" nivel="2" ra="RA3: b" sgbd="Oracle 26ai · EDUGEST schema" entrega="p6_2.sql with comments" >}}

#### Objective

Independently solve real queries on a single table combining projection, selection, sorting, operators and removal of duplicates.

#### Context

The school office needs quick answers to everyday questions. Write a query for each one. Before looking at the solution, check that you get **the same number of rows**.

#### Task

**Block A · Projection and sorting**

**A1.** Code, name and hours of all the ASIR modules, from most to fewest hours.

{{< solucion id="ud06-001" title="Solution A1" />}}

**A2.** Full name of the teachers in the format "Surnames, Name", sorted alphabetically, with a column called `teacher`.

{{< solucion id="ud06-002" title="Solution A2" />}}

**A3.** The different specialisms of the teachers, without repetition.

{{< solucion id="ud06-003" title="Solution A3" />}}

**A4.** The different (programme, year) pairs that exist in the modules table.

{{< solucion id="ud06-004" title="Solution A4" />}}

**Block B · Selection**

**B1.** Students who live in Elche or El Campello (name, surnames and town).

{{< solucion id="ud06-005" title="Solution B1" />}}

**B2.** Modules that have between 96 and 128 hours, both included.

{{< solucion id="ud06-006" title="Solution B2" />}}

**B3.** Students born before 2005, from oldest to youngest.

{{< solucion id="ud06-007" title="Solution B3" />}}

**B4.** Teachers in department 1 who do **not** have the specialism "Informática".

{{< solucion id="ud06-008" title="Solution B4" />}}

**B5.** Modules whose name contains the word "web" (in any combination of upper and lower case).

{{< solucion id="ud06-009" title="Solution B5" />}}

**B6.** Enrolments in the second attempt or later (enrolment id, student, module, attempt and mark).

{{< solucion id="ud06-010" title="Solution B6" />}}

**B7.** **Justified** absences of 3 hours.

{{< solucion id="ud06-011" title="Solution B7" />}}

**B8.** Absences recorded in December 2025.

{{< solucion id="ud06-012" title="Solution B8" />}}

**Block C · Null values and limits**

**C1.** **Unmarked** enrolments.

{{< solucion id="ud06-013" title="Solution C1" />}}

**C2.** Groups with no tutor assigned.

{{< solucion id="ud06-014" title="Solution C2" />}}

**C3.** The three enrolments with the lowest mark (among those marked), with ties broken by `enrolment_id`.

{{< solucion id="ud06-015" title="Solution C3" />}}

**C4.** The two longest-serving teachers at the school.

{{< solucion id="ud06-016" title="Solution C4" />}}

#### Checks

{{% comprobacion %}}
- [ ] Each query starts with a comment that repeats the question.
- [ ] No query compares with `= NULL` or uses dates as text.
- [ ] All the queries that return lists have `ORDER BY`.
- [ ] The number of rows of each query matches the solution.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - In B4, the condition `specialism <> 'Informática'` also excludes anyone whose specialism is `NULL`. There are none in this data, but in a real query you would have to decide whether to include them with `OR specialism IS NULL`.
> - In B8, `absence_date BETWEEN DATE '2025-12-01' AND DATE '2025-12-31'` would not include an absence on the 31st at 10:00. In this data all the dates are at 00:00, but get used to the half-open interval.

#### Extension

Write B5 in three different ways (with `UPPER`, with `LOWER` and with `REGEXP_LIKE(name, 'web', 'i')`) and check that they give the same result.

---

## Practical 6.3 · Null values lab

{{< practica num="6.3" tipo="Guiada" duracion="1 session" nivel="2" ra="RA3: b" sgbd="Oracle 26ai · EDUGEST schema" entrega="Table of predictions + real results" >}}

#### Objective

Understand three-valued logic by **predicting** the result of queries with `NULL` before running them.

#### Procedure

For each query, **first write your prediction** of the number of rows. Then run it and note the real result. If they do not match, explain why.

Starting data: `STUDENT` has 32 rows; 3 without a group, 4 without an ID card, 3 without an email and 5 without a phone. `ENROLMENT` has 143 rows, of which 6 are unmarked.

| # | Query | Your prediction | Real |
|---|---|---|---|
| 1 | `SELECT COUNT(*) FROM student WHERE id_card = NULL;` | | |
| 2 | `SELECT COUNT(*) FROM student WHERE id_card IS NULL;` | | |
| 3 | `SELECT COUNT(*) FROM student WHERE group_code <> '1DAM';` | | |
| 4 | `SELECT COUNT(*) FROM student WHERE group_code <> '1DAM' OR group_code IS NULL;` | | |
| 5 | `SELECT COUNT(*) FROM student WHERE email IS NULL OR phone IS NULL;` | | |
| 6 | `SELECT COUNT(*) FROM enrolment WHERE final_mark >= 5;` | | |
| 7 | `SELECT COUNT(*) FROM enrolment WHERE NOT (final_mark >= 5);` | | |
| 8 | `SELECT COUNT(*) FROM enrolment WHERE NVL(final_mark, 0) < 5;` | | |
| 9 | `SELECT COUNT(*) FROM student WHERE group_code NOT IN ('1DAM', '2DAM');` | | |
| 10 | `SELECT COUNT(*) FROM student WHERE group_code NOT IN ('1DAM', NULL);` | | |

{{< solucion id="ud06-017" title="Real results and explanation" />}}

> [!CAUTION]
> Case 10 is a classic trap that will appear again in UD06 with subqueries: `WHERE id NOT IN (SELECT ...)` returns nothing if the subquery returns any `NULL`.

---

## Practical 6.4 · Functions for reports

{{< practica num="6.4" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA3: b · RA5: e" sgbd="Oracle 26ai · EDUGEST schema" entrega="p6_4.sql with comments" >}}

#### Objective

Use Oracle's row functions to transform and present data.

#### Task

**F1.** Generate the **locker label** for each 1DAM student: initial of the name, a full stop, first surname in capitals and the student number in square brackets. Example: `A. FERRI [10450037]`.

{{< solucion id="ud06-018" title="Solution F1" />}}

**F2.** For each DAW module, show the code, the name and a `duration` column with the text "Corto" (short, under 100 hours), "Medio" (medium, 100 to 159) or "Largo" (long, 160 or more).

{{< solucion id="ud06-019" title="Solution F2" />}}

**F3.** For the teachers, show the name, the start date in the format "01/09/2009" and the number of **complete years** of service on 1 September 2026.

{{< solucion id="ud06-020" title="Solution F3" />}}

**F4.** Show the phone of the 2DAM students so that, if they have none, "Sin teléfono" (no phone) appears, and a `contact` column that shows the email if there is one and, if not, the phone.

{{< solucion id="ud06-021" title="Solution F4" />}}

**F5.** Name of the day of the week (in Spanish) of each absence for enrolment 10044.

{{< solucion id="ud06-022" title="Solution F5" />}}

**F6.** For the enrolments of student 9, show the mark with **two decimal places** as text (`TO_CHAR`), the rounded mark and a `status` column with "Aprobado" (passed), "Suspenso" (failed) or "Pendiente" (pending).

{{< solucion id="ud06-023" title="Solution F6" />}}

#### Checks

{{% comprobacion %}}
- [ ] F1 works even if a surname has accents.
- [ ] F3 calculates **complete** years, not the difference between calendar years.
- [ ] F5 shows the days in Spanish even if your session is in English.
{{% /comprobacion %}}

---

## Practical 6.5 · Validating data with SQL

{{< practica num="6.5" tipo="Reto" duracion="1 session" nivel="3" ra="RA3: b · RA5: e" sgbd="Oracle 26ai · EDUGEST schema" entrega="p6_5.sql + data quality report" >}}

#### Objective

Use queries and DBMS functions to audit **data quality**, a common professional task before migrating or exploiting a database.

#### Context

The head of studies suspects that some data has been entered incorrectly and asks you for a quality report.

#### Task

1. **ID card letter.** The letter of a Spanish ID card (DNI) is the character in position `MOD(number, 23) + 1` of the string `'TRWAGMYFPDXBNJZSQVHLCKE'`. Write a query that shows the teachers whose ID card has the **wrong** letter.
2. **Email format.** List the students whose email does not follow the pattern `text@alu.edugest.es`.
3. **Student number.** Check that all the student numbers have exactly 8 numeric digits.
4. **Age consistency.** Are there any students under 16 on 15/09/2025? And over 30?
5. **Absence dates.** Are there any absences recorded on a Saturday or Sunday?
6. Write a **report** with the problems you found and propose, for each one, a constraint (UD05) or a trigger (UD08) that would have prevented it.

{{% details title="Hint for part 1" %}}
```sql
SELECT name, surnames, id_card,
       SUBSTR('TRWAGMYFPDXBNJZSQVHLCKE', MOD(TO_NUMBER(SUBSTR(id_card, 1, 8)), 23) + 1, 1) AS correct_letter
FROM   teacher
WHERE  SUBSTR(id_card, 9, 1) <> SUBSTR('TRWAGMYFPDXBNJZSQVHLCKE', MOD(TO_NUMBER(SUBSTR(id_card, 1, 8)), 23) + 1, 1);
```
You should find **2** teachers with the wrong letter. Would this query work for an NIE (foreigner's ID, which starts with X, Y or Z)?
{{% /details %}}

{{% details title="Hint for part 5" %}}
`TO_CHAR(absence_date, 'D')` depends on the session territory (in some countries the week starts on Sunday and in others on Monday). `TO_CHAR(absence_date, 'DY', 'NLS_DATE_LANGUAGE=ENGLISH') IN ('SAT', 'SUN')` is more reliable.
{{% /details %}}

---

## EduGest project · UD06: everyday queries

{{< practica num="EduGest-6" tipo="Proyecto" duracion="Cross-unit work (1 week)" nivel="2" ra="RA3: a, b" sgbd="Oracle 26ai · EDUGEST schema" entrega="edugest/05_consultas_basicas.sql" >}}

#### Task

Interview (or imagine) three EduGest profiles: school office, tutor and head of studies. For each one, write **five questions** that can be answered with a query on **a single table** and solve them. Each query must:

1. Be preceded by a comment with the profile, the question and the number of rows it returns.
2. Use at least one of these techniques: `CASE`, a date function, a text function, `NVL`/`COALESCE`, `FETCH FIRST`, `LIKE`, `IN` or `BETWEEN`.
3. Be sorted when it returns a list.

Also include a query created with the SQL Developer **Query Builder** and explain what it generated.

#### Checks

{{% comprobacion %}}
- [ ] 15 queries, all of which run without errors.
- [ ] Each of the techniques listed appears at least once.
- [ ] The questions are realistic and different from those in practical 6.2.
{{% /comprobacion %}}
