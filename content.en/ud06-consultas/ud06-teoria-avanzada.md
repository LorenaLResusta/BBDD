---
title: "Advanced queries (Part II)"
weight: 3
bookToc: true
---

# UD06 · Advanced queries: joins, summaries and subqueries

## Unit summary

In Part I you learnt to query **one** table. But a well-designed database spreads information across many tables: the student's name is in `STUDENT`, their mark in `ENROLMENT` and the module name in `MODULE`. Almost no real question at the school can be answered with a single table. This unit teaches you to **put back together** what the design separated (joins), to **summarise** many rows into a few (aggregate functions and `GROUP BY`) and to **chain queries** one inside another (subqueries).

The journey is cumulative. First you summarise a single table, because grouping is easier to understand without joins in the way. Then you combine tables, first with inner joins (only the rows that match) and then with outer joins (also keeping the ones that do not match: the group without a tutor, the programme without groups). Next you use subqueries for questions that need two steps ("who is above the average of their module"). Finally, useful queries are saved as **views**, results are combined with `UNION`, `INTERSECT` and `MINUS`, and **analytic functions** and **optimisation** with the execution plan are introduced.

This is the unit that turns SQL into a professional tool: when you finish it you will be able to answer practically any question that the school office, the head of studies or the teaching staff might ask EduGest. In UD07 you will reuse almost everything from here, because `UPDATE` and `DELETE` accept subqueries, and in UD08 you will wrap these queries in procedures and more elaborate views.

All the examples run on the **EDUGEST** reference schema with the data for the **2025-26** academic year loaded with the [project scripts](/guia/proyecto-edugest#4-downloadable-scripts): 5 departments, 12 teachers, 4 programmes, 24 modules, 6 groups, 32 students, 143 enrolments, 24 teaching assignments and 46 absences.

{{< ra "RA3:a,c,d,e,f,g,h" "RA2:f" >}}

### Learning objectives

By the end of this unit you will be able to:

- Summarise the contents of a table with aggregate functions, reasoning about how null values affect them.
- Form groups with `GROUP BY` and filter them with `HAVING`, distinguishing their role from that of `WHERE`.
- Combine several tables with inner joins by following the path of the foreign keys.
- Decide when a question requires an outer join and write it without cancelling it with a misplaced filter.
- Use self joins to answer questions in which a table is related to itself.
- Write single-row, multi-row, correlated and `EXISTS` subqueries, and replace them with a `WITH` clause when it improves readability.
- Create views that encapsulate joins and assess when they are updatable.
- Combine the results of several queries with `UNION`, `UNION ALL`, `INTERSECT` and `MINUS`.
- Use analytic functions to compare each row with its group without losing the detail.
- Obtain and interpret the execution plan of a query and apply optimisation criteria.

### Schedule

The schedule for the whole of UD06 (Parts I and II, 40 h) is in the [Part I theory](/ud06-consultas/ud06-teoria#schedule). This page corresponds to **Part II**: the second half of the block, from the aggregates session to the 2nd-term test.

> [!IMPORTANT]
> Study this unit with the database open and with a fixed method for each query:
>
> 1. Write in plain English the question you want to answer.
> 2. Decide **which tables** contain it and **through which keys** they are linked.
> 3. **Predict** how many rows it should return and of what kind.
> 4. Run it and compare with your prediction. If it does not match, the error is in your mental model, not in Oracle: find out where.
>
> If a query returns many more rows than expected, a join condition is almost always missing. If it returns fewer, there is almost always an extra filter or a missing outer join.

---

{{< sesion n="1" h="2" tipo="t" >}}Aggregate functions, GROUP BY and HAVING{{< /sesion >}}

## 1. Aggregate functions

### 1.1 What problem they solve

The row functions of UD06 (`UPPER`, `ROUND`, `TO_CHAR`…) return **one value per row**: 143 rows go in and 143 come out. But many questions do not ask for rows, they ask for **a number that summarises** the rows: "how many enrolments are there?", "what is the average mark?", "what is the highest mark?".

That is what **aggregate functions** (also called group or column functions) are for: they receive a set of rows and return **a single value**.

```mermaid
flowchart LR
    A[143 rows of ENROLMENT] -->|AVG final_mark| B[1 row: 6.36]
```

{{< sgbd "Oracle 26ai" >}}

| Function | Returns | Accepts `DISTINCT` | Supported types |
|---|---|---|---|
| `COUNT(*)` | Number of **rows** in the group | No | — |
| `COUNT(expr)` | Number of rows in which `expr` **is not null** | Yes | any |
| `SUM(expr)` | Sum | Yes | numeric |
| `AVG(expr)` | Arithmetic mean | Yes | numeric |
| `MIN(expr)` / `MAX(expr)` | Smallest / largest value | No (adds nothing) | numeric, text, dates |
| `STDDEV(expr)` / `VARIANCE(expr)` | Standard deviation / variance | Yes | numeric |
| `MEDIAN(expr)` | Median | No | numeric, dates |
| `LISTAGG(expr, sep)` | Concatenates the values of the group into a string | Yes | text |

> [!NOTE]
> `COUNT`, `SUM`, `AVG`, `MIN` and `MAX` are standard SQL and exist in every DBMS. `STDDEV`, `VARIANCE`, `MEDIAN` and `LISTAGG` are Oracle extensions (some also exist in PostgreSQL under another name). `MEDIAN` and `LISTAGG` are treated as extension material: what is assessed in RA3.e is the first five.

### 1.2 Simple example: counting

```sql
SELECT COUNT(*)                    AS enrolments,
       COUNT(final_mark)           AS marked,
       COUNT(*) - COUNT(final_mark) AS unmarked,
       COUNT(DISTINCT student_id)   AS distinct_students,
       COUNT(DISTINCT module_id)   AS distinct_modules
FROM   enrolment;
```

| ENROLMENTS | MARKED | UNMARKED | DISTINCT_STUDENTS | DISTINCT_MODULES |
|---|---|---|---|---|
| 143 | 137 | 6 | 29 | 24 |

*1 row*

Element by element:

| Element | Meaning |
|---|---|
| `COUNT(*)` | Counts **rows**, without looking at their content: 143 enrolments |
| `COUNT(final_mark)` | Counts the rows in which `final_mark` **has a value**: 137 |
| `COUNT(*) - COUNT(final_mark)` | The 6 unmarked enrolments |
| `COUNT(DISTINCT student_id)` | Distinct values of `student_id`: 29 students have an enrolment (out of 32) |

> [!IMPORTANT]
> **All aggregate functions except `COUNT(*)` ignore nulls.** They do not count them, do not add them and do not take them into account in the average. This is the number one cause of "strange" results in summary queries, and the reason why `COUNT(*)` and `COUNT(column)` give different numbers.

### 1.3 Applied example: mark statistics

```sql
SELECT COUNT(final_mark)            AS marked,
       ROUND(AVG(final_mark), 2)    AS average,
       MIN(final_mark)              AS lowest,
       MAX(final_mark)              AS highest,
       SUM(final_mark)              AS total,
       ROUND(SUM(final_mark) / COUNT(*), 2) AS wrong_average
FROM   enrolment;
```

| MARKED | AVERAGE | LOWEST | HIGHEST | TOTAL | WRONG_AVERAGE |
|---|---|---|---|---|---|
| 137 | 6.36 | 1.5 | 10 | 871 | 6.09 |

*1 row*

The last column is deliberately wrong and it is worth understanding it well:

- `AVG(final_mark)` calculates 871 / **137** = 6.36: it divides by the **marked** enrolments.
- `SUM(final_mark) / COUNT(*)` calculates 871 / **143** = 6.09: it divides by **all** the enrolments, including the six without a mark, as if they were zeros.

> [!WARNING]
> The two figures answer different questions and **neither is more correct than the other in the abstract**: it depends on what you are asked. "Average mark of the marked students" is 6.36. "Average mark counting those who did not sit the exam as zero" is 6.09, and in that case it is better to write it explicitly with `AVG(NVL(final_mark, 0))` so that the reader sees the decision. What must never happen is taking one for the other without realising.

### 1.4 MIN and MAX are not just for numbers

`MIN` and `MAX` work with text (alphabetical order according to `NLS_SORT`) and with dates, where `MIN` is the oldest:

```sql
SELECT MIN(birth_date) AS oldest,
       MAX(birth_date) AS youngest,
       MIN(surnames)        AS first_alphabetical
FROM   student;
```

| OLDEST | YOUNGEST | FIRST_ALPHABETICAL |
|---|---|---|
| 07/08/2000 | 25/12/2006 | Agulló Cerdá |

*1 row*

### 1.5 Counting conditions: SUM with CASE

A very common technique in reports is to count how many rows meet a condition **within** the same summary, instead of running one query per condition:

```sql
SELECT COUNT(*)                                            AS enrolments,
       SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END)     AS passed,
       SUM(CASE WHEN final_mark <  5 THEN 1 ELSE 0 END)     AS failed,
       COUNT(*) - COUNT(final_mark)                         AS unmarked,
       ROUND(100 * SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END)
             / COUNT(final_mark), 1)                        AS pct_passed
FROM   enrolment;
```

| ENROLMENTS | PASSED | FAILED | UNMARKED | PCT_PASSED |
|---|---|---|---|---|
| 143 | 110 | 27 | 6 | 80.3 |

*1 row*

Look at the denominator of the percentage: `COUNT(final_mark)`, not `COUNT(*)`. The pass rate is calculated over the **marked** enrolments.

> [!TIP]
> Instead of `SUM(CASE WHEN … THEN 1 ELSE 0 END)` you can also use `COUNT(CASE WHEN … THEN 1 END)`: since `COUNT` ignores nulls and a `CASE` without `ELSE` returns `NULL` when the condition is not met, the effect is the same. Use whichever form you find more readable, but **be consistent** within the same report.

### 1.6 Common mistakes with aggregates

```sql
-- (a) Mixing a normal column with an aggregate without GROUP BY
SELECT town, COUNT(*) FROM student;
-- ORA-00937: not a single-group group function

-- (b) Using an aggregate in the WHERE
SELECT town FROM student WHERE COUNT(*) > 3 GROUP BY town;
-- ORA-00934: group function is not allowed here

-- (c) Nesting aggregates without an intermediate GROUP BY
SELECT MAX(AVG(final_mark)) FROM enrolment;
-- ORA-00978: nested group function without GROUP BY
```

Mistake (a) is the most frequent one: if you ask for a normal column together with an aggregate, Oracle does not know **which** town to put next to a count of 32 students. The solution is the `GROUP BY` of the next section.

---

## 2. Grouping: GROUP BY and HAVING

### 2.1 How groups are formed

`GROUP BY` splits the rows into **groups** that share the same value in the given columns, and then applies the aggregate functions **to each group separately**. The result has **one row per group**.

```sql
SELECT group_code, COUNT(*) AS students
FROM   student
GROUP  BY group_code
ORDER  BY group_code;
```

| GROUP_CODE | STUDENTS |
|---|---|
| 1ASIR | 5 |
| 1DAM | 7 |
| 1DAW | 6 |
| 2DAM | 6 |
| 2DAW | 5 |
| (null) | 3 |

*6 rows*

Important observations:

- There are **six** rows because there are five distinct values of `group_code` plus the group of nulls.
- `GROUP BY` **gathers all nulls into a single group** (unlike the `=` operator, which never considers two nulls equal). Those are the 3 students with no group assigned.
- The sum of the counts is 32: no row is lost and no row is counted twice.
- The `NULL` values appear at the end because `ORDER BY … ASC` puts them last in Oracle.

> [!NOTE]
> `GROUP BY` **does not guarantee the order** of the result, even if it sometimes looks that way. If order matters, write `ORDER BY`. Relying on groups coming out sorted is a classic mistake.

### 2.2 What can appear in the SELECT

This is the rule that causes the most errors in the unit:

> [!IMPORTANT]
> In a query with `GROUP BY`, the `SELECT` can only contain:
>
> 1. the **columns or expressions that appear in the `GROUP BY`**,
> 2. **aggregate functions**,
> 3. constants and expressions calculated from 1 and 2.
>
> Any other column causes `ORA-00979: not a GROUP BY expression`.

```sql
-- Wrong: name is not in the GROUP BY and is not an aggregate
SELECT town, name, COUNT(*)
FROM   student
GROUP  BY town;
-- ORA-00979: not a GROUP BY expression
```

The query makes no sense: the "Alicante" group contains 13 students with 13 different names; which one should it show? You have three possible ways out, depending on what you really want:

| What you want | Solution |
|---|---|
| One row per town, without the name | Remove `name` from the `SELECT` |
| One row per town **and** name | Add `name` to the `GROUP BY` |
| One row per town with **one** representative name | `MIN(name)` or `MAX(name)` |
| One row per town with **all** the names in one cell | `LISTAGG(name, ', ') WITHIN GROUP (ORDER BY name)` |

```sql
SELECT town,
       COUNT(*) AS students,
       MIN(surnames) AS first_one,
       LISTAGG(name, ', ') WITHIN GROUP (ORDER BY name) AS names
FROM   student
WHERE  town IN ('Elche', 'El Campello')
GROUP  BY town
ORDER  BY town;
```

| TOWN | STUDENTS | FIRST_ONE | NAMES |
|---|---|---|---|
| El Campello | 3 | Alemany Pérez | Daniel, Elena, Jorge |
| Elche | 3 | Iborra Ferri | Rubén, Sofía, Víctor |

*2 rows*

{{% paso-a-paso titulo="Logical order of execution of a complete SELECT" %}}
{{% etapa titulo="1. FROM and JOIN" %}}
The starting set of rows is built by joining the given tables.
{{% /etapa %}}
{{% etapa titulo="2. WHERE" %}}
Filters rows **before** grouping. It cannot use aggregate functions.
{{% /etapa %}}
{{% etapa titulo="3. GROUP BY" %}}
Forms the groups with the remaining rows.
{{% /etapa %}}
{{% etapa titulo="4. HAVING" %}}
Filters groups **after** grouping. Here you can use `COUNT`, `AVG`…
{{% /etapa %}}
{{% etapa titulo="5. SELECT" %}}
Calculates the expressions and aliases of the result.
{{% /etapa %}}
{{% etapa titulo="6. ORDER BY" %}}
Sorts. It is the only phase that sees the SELECT aliases.
{{% /etapa %}}
{{% etapa titulo="7. FETCH FIRST" %}}
Limits the number of rows returned.
{{% /etapa %}}
{{% /paso-a-paso %}}

### 2.3 Order of evaluation: WHERE versus HAVING

You already know the logical order of the clauses; now it is completed with `GROUP BY` and `HAVING`:

```text
FROM  →  WHERE  →  GROUP BY  →  HAVING  →  SELECT  →  ORDER BY
  1        2          3            4         5           6
```

```mermaid
flowchart LR
    F["1 · FROM<br/>143 rows"] --> W["2 · WHERE<br/>filters ROWS"]
    W --> G["3 · GROUP BY<br/>forms groups"]
    G --> H["4 · HAVING<br/>filters GROUPS"]
    H --> S["5 · SELECT<br/>calculates columns"]
    S --> O["6 · ORDER BY<br/>sorts"]
```

All the practical rules follow from this order:

| Question | Answer | Because… |
|---|---|---|
| Can I use an aggregate in the `WHERE`? | **No** (ORA-00934) | The `WHERE` is evaluated before the groups are formed |
| Can I use an aggregate in the `HAVING`? | **Yes** | The `HAVING` is evaluated after grouping |
| Can I use a `SELECT` alias in the `HAVING`? | **No** in Oracle | The `SELECT` is evaluated after the `HAVING` |
| Can I use a `SELECT` alias in the `ORDER BY`? | **Yes** | The `ORDER BY` comes last |
| Do I filter by `final_mark < 5` in `WHERE` or in `HAVING`? | In the **`WHERE`** | It is a condition on rows, not on groups |

The two clauses are often combined, and each one does a different job:

```sql
-- Modules with 3 or more fails: who has failed is decided row by row
-- (WHERE); how many fails the group has is decided afterwards (HAVING).
SELECT module_id,
       COUNT(*)                  AS fails,
       ROUND(AVG(final_mark), 2) AS average_of_fails
FROM   enrolment
WHERE  final_mark < 5
GROUP  BY module_id
HAVING COUNT(*) >= 3
ORDER  BY fails DESC, module_id;
```

| MODULE_ID | FAILS | AVERAGE_OF_FAILS |
|---|---|---|
| 3 | 4 | 3.81 |
| 18 | 3 | 3 |

*2 rows*

{{% details title="What would happen if we moved the condition `final_mark < 5` to the HAVING?" %}}
It cannot be written as it is: `HAVING final_mark < 5` gives `ORA-00979`, because `final_mark` is not in the `GROUP BY`. If you write it as `HAVING MIN(final_mark) < 5`, the query is valid but answers **another** question: "modules in which there is at least one fail", and `COUNT(*)` would count **all** the enrolments of the module, not just the failed ones.

Practical rule: **if the condition can be decided by looking at a single row, it goes in the `WHERE`**. If it needs to see the whole group, it goes in the `HAVING`. Besides, filtering in the `WHERE` is more efficient, because rows are discarded before grouping.
{{% /details %}}

### 2.4 Grouping by several columns and by expressions

The `GROUP BY` can contain several columns: then one group is formed for each **combination** of values present in the data (combinations that do not exist are never invented).

```sql
SELECT academic_year, attempt,
       COUNT(*)                  AS enrolments,
       COUNT(final_mark)         AS marked,
       ROUND(AVG(final_mark), 2) AS average
FROM   enrolment
GROUP  BY academic_year, attempt
ORDER  BY academic_year, attempt;
```

| ACADEMIC_YEAR | ATTEMPT | ENROLMENTS | MARKED | AVERAGE |
|---|---|---|---|---|
| 2025-26 | 1 | 140 | 134 | 6.38 |
| 2025-26 | 2 | 3 | 3 | 5.25 |

*2 rows*

You can also group by an **expression**, as long as the same expression appears in the `GROUP BY`:

```sql
SELECT CASE WHEN final_mark IS NULL THEN 'Sin calificar'
            WHEN final_mark < 5     THEN 'Insuficiente'
            WHEN final_mark < 7     THEN 'Suficiente / Bien'
            WHEN final_mark < 9     THEN 'Notable'
            ELSE                         'Sobresaliente'
       END      AS band,
       COUNT(*) AS enrolments
FROM   enrolment
GROUP  BY CASE WHEN final_mark IS NULL THEN 'Sin calificar'
               WHEN final_mark < 5     THEN 'Insuficiente'
               WHEN final_mark < 7     THEN 'Suficiente / Bien'
               WHEN final_mark < 9     THEN 'Notable'
               ELSE                         'Sobresaliente'
          END
ORDER  BY enrolments DESC;
```

| BAND | ENROLMENTS |
|---|---|
| Suficiente / Bien | 52 |
| Notable | 49 |
| Insuficiente | 27 |
| Sobresaliente | 9 |
| Sin calificar | 6 |

*5 rows*

> [!NOTE]
> The band labels are the Spanish official grade names (*Sin calificar* = not marked, *Insuficiente* = fail, *Suficiente / Bien* = pass / good, *Notable* = very good, *Sobresaliente* = outstanding). They are kept as data values so that the results match the original school's reports.

> [!TIP]
> Repeating the whole `CASE` is awkward and error-prone. In Oracle you **cannot** write `GROUP BY band` using the alias, but you can give the calculation a name with a **subquery in the `FROM`** or with a `WITH` clause (section 6.6):
>
> ```sql
> WITH classified AS (
>     SELECT CASE WHEN final_mark IS NULL THEN 'Sin calificar'
>                 WHEN final_mark < 5     THEN 'Insuficiente'
>                 ELSE                         'Aprobada'
>            END AS band
>     FROM   enrolment)
> SELECT band, COUNT(*) AS enrolments
> FROM   classified
> GROUP  BY band
> ORDER  BY enrolments DESC;
> ```

### 2.5 Subtotals: ROLLUP, CUBE and GROUPING SETS

As well as the detail per group, a report usually needs a **totals row**. `GROUP BY ROLLUP(...)` adds it automatically:

{{< sgbd "Oracle 26ai" >}}

```sql
SELECT module_id,
       COUNT(*)                  AS enrolments,
       COUNT(final_mark)         AS marked,
       ROUND(AVG(final_mark), 2) AS average,
       GROUPING(module_id)       AS is_total
FROM   enrolment
WHERE  module_id IN (16, 17, 18, 19)
GROUP  BY ROLLUP(module_id)
ORDER  BY GROUPING(module_id), module_id;
```

| MODULE_ID | ENROLMENTS | MARKED | AVERAGE | IS_TOTAL |
|---|---|---|---|---|
| 16 | 5 | 4 | 6.38 | 0 |
| 17 | 5 | 5 | 5.8 | 0 |
| 18 | 5 | 5 | 4.9 | 0 |
| 19 | 5 | 5 | 6.75 | 0 |
| (null) | 20 | 19 | 5.93 | 1 |

*5 rows*

| Clause | What it adds |
|---|---|
| `ROLLUP(a, b)` | Subtotals by `a` and a grand total: a hierarchy from left to right |
| `CUBE(a, b)` | **All** the combinations of subtotals: by `a`, by `b` and total |
| `GROUPING SETS((a), (b))` | Exactly the subtotals you specify |
| `GROUPING(col)` | Returns 1 if the row is a subtotal with respect to `col`, and 0 otherwise |

> [!WARNING]
> In subtotal rows, the grouped column is `NULL`. If the column **already had** its own null values (like `group_code` in `STUDENT`), you will not be able to tell "the students without a group" from "the total" by looking at the column: you need `GROUPING(group_code)`. To present it, combine it with `CASE`: `CASE WHEN GROUPING(group_code) = 1 THEN 'TOTAL' ELSE NVL(group_code, '(sin grupo)') END`.
>
> `ROLLUP`, `CUBE` and `GROUPING SETS` are standard SQL and exist in Oracle, SQL Server and PostgreSQL; MySQL only has `WITH ROLLUP`. Here they are **extension material**: solve the reports without subtotals first.

### 2.6 Grouping lab

In the following lab you work with the **143 real enrolments** of EduGest (there are 6 marks missing, two of them in module 0490). Choose the grouping column, the aggregate function and, if you like, a `HAVING` condition, and watch three things at once: which rows form each group, what the aggregate returns and what SQL you are actually building.

Pay special attention to two experiments:

1. Group by `module_id` and compare `COUNT(*)` with `COUNT(final_mark)` in module 0490: there are two enrolments without a mark.
2. Tick the **"add `student_id` to the SELECT"** box: you will see the `ORA-00979` error, which is the one that appears most often in the first exercises of the unit.

{{< group-lab >}}

{{< quiz >}}
- q: "The `ENROLMENT` table has 143 rows and 6 of them have `final_mark` set to `NULL`. What does `SELECT COUNT(*), COUNT(final_mark) FROM enrolment` return?"
  options: ["143 and 143", "143 and 137", "137 and 137", "137 and 143"]
  answer: 1
  explain: "`COUNT(*)` counts rows (143) and `COUNT(column)` counts non-null values (137). All aggregate functions except `COUNT(*)` ignore nulls."
- q: "Why does `SELECT town, name, COUNT(*) FROM student GROUP BY town` fail?"
  options: ["Because `COUNT(*)` does not accept `GROUP BY`", "Because `name` is neither in the `GROUP BY` nor an aggregate: ORA-00979", "Because `ORDER BY` is missing", "Because `town` allows nulls"]
  answer: 1
  explain: "Each group contains several different names and Oracle cannot choose one. You would have to add `name` to the `GROUP BY`, remove it from the `SELECT` or summarise it with `MIN`, `MAX` or `LISTAGG`."
- q: "You want the modules whose average mark is above 6, calculated only with first-attempt enrolments. Where does each condition go?"
  options: ["Both in the `WHERE`", "Both in the `HAVING`", "`attempt = 1` in the `WHERE` and `AVG(final_mark) > 6` in the `HAVING`", "`attempt = 1` in the `HAVING` and `AVG(final_mark) > 6` in the `WHERE`"]
  answer: 2
  explain: "The attempt is decided by looking at a single row, so it is filtered in the `WHERE` (which also reduces the rows before grouping). The average only exists once the group has been formed: it goes in the `HAVING`."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}Inner joins: INNER JOIN{{< /sesion >}}

## 3. Inner joins: INNER JOIN

### 3.1 What problem they solve

Normalisation (UD04) spreads information so as not to repeat it: `ENROLMENT` does not store the student's name, but their `student_id`. It is the right design, but it leaves a practical problem: the assessment record needs the **name**, not the identifier.

A **join** is the operation that brings that information back together: it combines rows from two or more tables by pairing them through a condition, usually equality between a foreign key and the primary key it points to.

```mermaid
flowchart LR
    M["ENROLMENT<br/>student_id = 3<br/>mark = 8"] -->|student_id| A["STUDENT<br/>student_id = 3<br/>Noelia Verdú Espí"]
    M -->|module_id| MO["MODULE<br/>module_id = 2<br/>Bases de datos"]
```

{{% curiosidad titulo="The cost of a Cartesian product" %}}
A `FROM a, b` without a join condition combines every row of `a` with every row of `b`. With two tables of 1,000 rows you get **1,000,000** rows, and with three tables of 1,000 rows, a billion. That is why forgetting the `JOIN` condition is one of the mistakes that take longest to run.
{{% /curiosidad %}}

### 3.2 The starting point: the Cartesian product

If you write two tables in the `FROM` **without a condition**, Oracle combines **each** row of the first with **each** row of the second. That is the **Cartesian product**, and in modern SQL it is written `CROSS JOIN`:

```sql
SELECT (SELECT COUNT(*) FROM student_group) AS groups_count,
       (SELECT COUNT(*) FROM programme) AS programmes,
       (SELECT COUNT(*) FROM student_group g CROSS JOIN programme c) AS product
FROM   dual;
```

| GROUPS_COUNT | PROGRAMMES | PRODUCT |
|---|---|---|
| 6 | 4 | 24 |

*1 row*

The Cartesian product of `STUDENT_GROUP` and `PROGRAMME` has **24 rows**: 6 × 4. Predicting this number is exactly what you need to learn to do. The first rows, sorted, reveal the problem:

```sql
SELECT g.group_code, g.programme_code AS group_programme, c.programme_code AS table_programme
FROM   student_group g CROSS JOIN programme c
ORDER  BY g.group_code, c.programme_code
FETCH FIRST 8 ROWS ONLY;
```

| GROUP_CODE | GROUP_PROGRAMME | TABLE_PROGRAMME |
|---|---|---|
| 1ASIR | ASIR | ASIR |
| 1ASIR | ASIR | DAM |
| 1ASIR | ASIR | DAW |
| 1ASIR | ASIR | SMR |
| 1DAM | DAM | ASIR |
| 1DAM | DAM | DAM |
| 1DAM | DAM | DAW |
| 1DAM | DAM | SMR |

*8 rows*

Of the four rows for each group, **only one makes sense**: the one that pairs the group with *its* programme. An inner join is exactly the Cartesian product **plus the condition** that selects those meaningful rows.

> [!CAUTION]
> The Cartesian product grows by multiplication. With EduGest's 143 enrolments and 46 absences it is 6,578 rows; with two tables of a million rows it would be a trillion. If a query takes ages or returns an absurd number of rows, the first thing to suspect is **a forgotten join condition**.

### 3.3 `JOIN … ON` syntax

{{< sgbd "Standard SQL" >}}

```text
SELECT columns
FROM   table1 alias1
       [INNER] JOIN table2 alias2 ON matching_condition
       [INNER] JOIN table3 alias3 ON matching_condition
WHERE  filter_conditions
```

| Element | Meaning |
|---|---|
| `JOIN table2` | Table added to the join |
| `ON condition` | How the rows are paired; it is **mandatory** in `JOIN` |
| `INNER` | Optional: a plain `JOIN` is always an **inner** join |
| `alias` | Short name for the table; essential for qualifying columns |

Simple example, each module with the full name of its programme:

```sql
SELECT mo.code, mo.name AS module, c.name AS programme, mo.course_year, mo.hours
FROM   module mo
       JOIN programme c ON c.programme_code = mo.programme_code
WHERE  mo.programme_code = 'ASIR'
ORDER  BY mo.code;
```

| CODE | MODULE | PROGRAMME | COURSE_YEAR | HOURS |
|---|---|---|---|---|
| 0369 | Implantación de sistemas operativos | Administración de Sistemas Informáticos en Red | 1 | 224 |
| 0370 | Planificación y administración de redes | Administración de Sistemas Informáticos en Red | 1 | 192 |
| 0371 | Fundamentos de hardware | Administración de Sistemas Informáticos en Red | 1 | 96 |
| 0372 | Gestión de bases de datos | Administración de Sistemas Informáticos en Red | 1 | 160 |
| 0373 | Lenguajes de marcas y sistemas de gestión de información | Administración de Sistemas Informáticos en Red | 1 | 96 |

*5 rows*

Expected result: **5 rows**, the same as the number of ASIR modules. A join through a foreign key to a primary key **cannot multiply rows**: each module has exactly one programme. This is the most useful check in the unit.

> [!IMPORTANT]
> **Always use table aliases and qualify every column.** It is not a matter of looks:
>
> - `MODULE` and `PROGRAMME` both have a `name` column. Unqualified, `SELECT name` would give `ORA-00918: column ambiguously defined`.
> - When you read the query months later, `c.name` tells you where the data comes from; `name` does not.
> - If someone adds a column to a table, an unqualified query can suddenly become ambiguous and stop compiling.

### 3.4 Joining three and four tables

Joins are chained. The method is always the same: **trace the path of foreign keys** from the table that holds the data you are looking for to the one that holds the data you want to show.

```mermaid
flowchart LR
    F[ABSENCE] -->|enrolment_id| M[ENROLMENT]
    M -->|student_id| A[STUDENT]
    M -->|module_id| MO[MODULE]
    MO -->|programme_code| C[PROGRAMME]
    A -->|group_code| G[STUDENT_GROUP]
```

Three tables: the students of 2DAM with their group and the name of the programme.

```sql
SELECT a.surnames || ', ' || a.name AS student,
       g.group_code, g.shift, c.name AS programme
FROM   student a
       JOIN student_group g ON g.group_code = a.group_code
       JOIN programme c ON c.programme_code = g.programme_code
WHERE  g.group_code = '2DAM'
ORDER  BY a.surnames;
```

| STUDENT | GROUP_CODE | SHIFT | PROGRAMME |
|---|---|---|---|
| Alemany Vidal, Martina | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Belda Quiles, Lucía | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Brotons Iborra, Hugo | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Cerdá Tomás, Nerea | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Domènech Quiles, María | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Ripoll Agulló, Iván | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |

*6 rows*

Four tables: the teaching assignments of 2DAM, which combine `TEACHES` with `MODULE`, `STUDENT_GROUP` and `TEACHER`.

```sql
SELECT g.group_code, mo.code, mo.name AS module,
       p.surnames AS teacher, i.weekly_hours
FROM   teaches i
       JOIN module mo   ON mo.module_id   = i.module_id
       JOIN student_group g     ON g.group_code    = i.group_code
       JOIN teacher p  ON p.teacher_id  = i.teacher_id
WHERE  i.group_code = '2DAM'
ORDER  BY mo.code;
```

| GROUP_CODE | CODE | MODULE | TEACHER | WEEKLY_HOURS |
|---|---|---|---|---|
| 2DAM | 0486 | Acceso a datos | Ferrándiz Mora | 4 |
| 2DAM | 0488 | Desarrollo de interfaces | Navarro Ruiz | 4 |
| 2DAM | 0489 | Programación multimedia y dispositivos móviles | Cano Vidal | 3 |
| 2DAM | 0490 | Programación de servicios y procesos | Ferrándiz Mora | 2 |
| 2DAM | 0491 | Sistemas de gestión empresarial | Pastor Gil | 3 |

*5 rows*

> [!TIP]
> **Build joins one at a time.** Add a table, run `SELECT COUNT(*)`, check that the number is the one you expect and move on to the next. That way, when the number gets out of hand, you will know exactly which `JOIN` caused it. Practical 6.7 is built around this technique.

### 3.5 Joins and grouping together

The usual thing in a report is to join and then summarise. The logical order does not change: first `FROM` (with its joins), then `WHERE`, then `GROUP BY`.

```sql
SELECT c.programme_code, c.name AS programme,
       COUNT(m.enrolment_id)     AS enrolments,
       COUNT(m.final_mark)       AS marked,
       ROUND(AVG(m.final_mark), 2) AS average
FROM   programme c
       JOIN module mo    ON mo.programme_code = c.programme_code
       JOIN enrolment m  ON m.module_id  = mo.module_id
GROUP  BY c.programme_code, c.name
ORDER  BY c.programme_code;
```

| PROGRAMME_CODE | PROGRAMME | ENROLMENTS | MARKED | AVERAGE |
|---|---|---|---|---|
| ASIR | Administración de Sistemas Informáticos en Red | 25 | 24 | 7.07 |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 68 | 65 | 6.29 |
| DAW | Desarrollo de Aplicaciones Web | 50 | 48 | 6.09 |

*3 rows*

One of the four programmes is missing: **SMR does not appear** because it has no modules and, therefore, none of its rows survives the inner join. That is precisely the problem solved in section 4.

> [!NOTE]
> Both `c.programme_code` **and** `c.name` have been put in the `GROUP BY`, even though the name depends functionally on the code. Oracle requires all the non-aggregated columns of the `SELECT` to be in the `GROUP BY`. When you group by an entity, include its primary key in the `GROUP BY`: it guarantees that two entities with the same name are not merged.

### 3.6 Old syntax and other forms of join

#### Comma syntax (legacy)

Before the SQL-92 standard, the join condition was written in the `WHERE`:

```sql
-- Old syntax: do NOT use it in new code
SELECT mo.code, c.name
FROM   module mo, programme c
WHERE  c.programme_code = mo.programme_code
AND    mo.course_year = 2;
```

It returns exactly the same as the `JOIN … ON` version, but it has two serious problems that explain why the professional rule is not to use it:

1. It **mixes** join conditions with filter conditions: in a query with six tables and ten conditions it is impossible to see at a glance whether a pairing is missing.
2. If you **forget** a condition, there is no error at all: you silently get a partial Cartesian product with wrong results.

You must be able to read it because it appears in a great deal of legacy code and in old Oracle documentation, but always write `JOIN … ON`.

#### `USING`

When the columns being paired have **the same name** in both tables, `USING` shortens the syntax:

```sql
SELECT code, programme_code, programme_name
FROM   (SELECT mo.code, mo.programme_code, c.name AS programme_name
        FROM   module mo JOIN programme c USING (programme_code))
FETCH FIRST 3 ROWS ONLY;
```

> [!WARNING]
> `USING` has a surprising quirk: the common column **no longer belongs to a specific table** and cannot be qualified. `SELECT mo.programme_code … USING (programme_code)` gives `ORA-25154: column part of USING clause cannot have qualifier`. You have to write `programme_code` without an alias.

#### `NATURAL JOIN`

`NATURAL JOIN` automatically pairs by **all** the columns that have the same name in both tables. It sounds convenient and it is dangerous:

```sql
SELECT COUNT(*) FROM module NATURAL JOIN programme;
```

| COUNT(*) |
|---|
| 0 |

*1 row*

Zero rows. `MODULE` and `PROGRAMME` share **two** column names: `programme_code` **and** `name`. The `NATURAL JOIN` requires both to match, and no module has the same name as its programme.

> [!CAUTION]
> **Do not use `NATURAL JOIN` in real code.** The join depends on the column names, so adding a column called `name`, `start_date` or `remarks` to a table can silently change the result of queries that had been working for years. Always write the condition explicitly in the `ON`.

#### Conditions in the `ON` or in the `WHERE`

In an **inner** join it makes no difference whether you put a filter condition in the `ON` or in the `WHERE`: the result is identical, and the Oracle optimiser rearranges it in the same way.

```sql
-- Equivalent (inner join)
FROM module mo JOIN programme c ON c.programme_code = mo.programme_code AND mo.course_year = 2
FROM module mo JOIN programme c ON c.programme_code = mo.programme_code WHERE mo.course_year = 2
```

In an **outer** join they are **not** equivalent, and the difference is one of the most common traps in the module: it is analysed in section 4.4. Recommended convention: in the `ON`, only what pairs; in the `WHERE`, what filters.

### 3.7 Joins lab

The following lab joins two real EduGest tables: the 6 **groups** (one of them, 2ASIR, with no tutor assigned) and 7 **teachers** (two of whom are not tutors of any group). Change the type of join and watch three things: the SQL that is generated, which rows are kept and how many rows come out.

Before touching anything, predict the numbers: how many rows should each type of join return? Then check. Also use the two boxes at the bottom, which reproduce the two classic mistakes of the unit: the filter in the `WHERE` that cancels an outer join, and the difference between putting a condition in the `ON` or in the `WHERE`.

{{< join-lab >}}

{{< quiz >}}
- q: "`ABSENCE` has 46 rows and `ENROLMENT` 143. How many rows does `SELECT * FROM absence f JOIN enrolment m ON m.enrolment_id = f.enrolment_id` return?"
  options: ["46", "143", "189", "6578"]
  answer: 0
  explain: "Each absence points to exactly one enrolment through a mandatory foreign key, so no row is duplicated or lost: 46. The 6578 rows (46 × 143) would be the Cartesian product, which is what you would get if you forgot the `ON`."
- q: "Why does `SELECT name FROM module mo JOIN programme c ON c.programme_code = mo.programme_code` give ORA-00918?"
  options: ["Because `INNER` is missing", "Because `name` exists in both tables and has not been qualified", "Because `programme_code` allows nulls", "Because you have to use `USING`"]
  answer: 1
  explain: "ORA-00918 is *column ambiguously defined*. You have to write `mo.name` or `c.name`. That is why every column is always qualified."
- q: "A query that joins `STUDENT` with `ENROLMENT` returns 143 rows instead of 32. What is happening?"
  options: ["There is a mistake: it should return 32", "It is correct: a student has several enrolments, so their row is repeated once per enrolment", "A `DISTINCT` is missing", "An outer join is missing"]
  answer: 1
  explain: "When you join through the 'many' side of a 1:N relationship, the row on the 'one' side appears repeated. This is the expected behaviour; if you want one row per student you will have to group."
{{< /quiz >}}

---

{{< sesion n="5" h="2" tipo="t" >}}Outer joins and self joins{{< /sesion >}}

## 4. Outer joins: LEFT, RIGHT and FULL JOIN

### 4.1 What problem they solve

An inner join only returns the rows that **match**. That silently removes information that is often the most important in the report:

| EduGest question | What the inner join hides |
|---|---|
| How many groups does each programme have? | SMR, which has none |
| Who is the tutor of each group? | 2ASIR, which does not have a tutor yet |
| How many students does each group have? | 2ASIR, with no students enrolled |
| Which teachers are there in each department? | Matemáticas, with no teachers assigned |
| Which students have an enrolment? | The 3 students with no group and no enrolment |

In all these cases, the row "without a partner" is precisely the one that has to be detected and resolved. An **outer join** keeps the rows of a table even if they find no partner in the other, filling the missing columns with `NULL`.

| Type | Keeps | When to use it |
|---|---|---|
| `A LEFT [OUTER] JOIN B` | **All** the rows of `A` | "All the groups, with their tutor if they have one" |
| `A RIGHT [OUTER] JOIN B` | **All** the rows of `B` | The same the other way round; rarely used in practice |
| `A FULL [OUTER] JOIN B` | All those of `A` **and** all those of `B` | Reconciling two lists: detecting orphans on both sides |

The word `OUTER` is optional: `LEFT JOIN` and `LEFT OUTER JOIN` are the same.

### 4.2 `LEFT JOIN`: the usual case

```sql
SELECT g.group_code, g.programme_code, g.shift, g.tutor_id,
       p.surnames || ', ' || p.name AS tutor
FROM   student_group g
       LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
ORDER  BY g.group_code;
```

| GROUP_CODE | PROGRAMME_CODE | SHIFT | TUTOR_ID | TUTOR |
|---|---|---|---|---|
| 1ASIR | ASIR | M | 105 | Brotons Sala, Elena |
| 1DAM | DAM | M | 103 | Ferrándiz Mora, Lucía |
| 1DAW | DAW | T | 106 | Cano Vidal, Raúl |
| 2ASIR | ASIR | M | (null) | (null) |
| 2DAM | DAM | M | 104 | Navarro Ruiz, Andrés |
| 2DAW | DAW | T | 107 | Gómez Pérez, Nuria |

*6 rows*

Expected result: **the 6 rows of `STUDENT_GROUP`**, because `STUDENT_GROUP` is on the left. The 2ASIR row is kept with all the `TEACHER` columns set to `NULL`. To present it, combine it with the UD06 functions:

```sql
SELECT g.group_code,
       NVL(p.surnames || ', ' || p.name, '(sin tutor asignado)') AS tutor
FROM   student_group g
       LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
ORDER  BY g.group_code;
```

Another classic case, with the join in the 1:N direction. All the programmes, with their groups:

```sql
SELECT c.programme_code, c.name AS programme, g.group_code, g.shift
FROM   programme c
       LEFT JOIN student_group g ON g.programme_code = c.programme_code
ORDER  BY c.programme_code, g.group_code;
```

| PROGRAMME_CODE | PROGRAMME | GROUP_CODE | SHIFT |
|---|---|---|---|
| ASIR | Administración de Sistemas Informáticos en Red | 1ASIR | M |
| ASIR | Administración de Sistemas Informáticos en Red | 2ASIR | M |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 1DAM | M |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 2DAM | M |
| DAW | Desarrollo de Aplicaciones Web | 1DAW | T |
| DAW | Desarrollo de Aplicaciones Web | 2DAW | T |
| SMR | Sistemas Microinformáticos y Redes | (null) | (null) |

*7 rows*

Seven rows: the six real pairs plus SMR, which appears **once** with the group columns null.

### 4.3 COUNT in an outer join: COUNT(*) versus COUNT(column)

Here the two concepts of the unit meet and produce the most subtle mistake of the unit:

```sql
SELECT g.group_code,
       COUNT(*)           AS group_rows,
       COUNT(a.student_id) AS students
FROM   student_group g
       LEFT JOIN student a ON a.group_code = g.group_code
GROUP  BY g.group_code
ORDER  BY g.group_code;
```

| GROUP_CODE | GROUP_ROWS | STUDENTS |
|---|---|---|
| 1ASIR | 5 | 5 |
| 1DAM | 7 | 7 |
| 1DAW | 6 | 6 |
| 2ASIR | **1** | **0** |
| 2DAM | 6 | 6 |
| 2DAW | 5 | 5 |

*6 rows*

> [!IMPORTANT]
> In an outer join, the row without a partner **exists** (that is why `COUNT(*)` is 1 for 2ASIR) but **has no data** from the optional table (that is why `COUNT(a.student_id)` is 0). In a `LEFT JOIN`, always count a **column of the optional table**, never `COUNT(*)`, if what you want is "how many children each parent has". The same applies to `SUM`, which will return `NULL` instead of 0: wrap it in `NVL(SUM(...), 0)`.

### 4.4 The WHERE trap: how to cancel an outer join

```sql
-- (a) WRONG: the WHERE discards the null row that the LEFT JOIN has just created
SELECT g.group_code, p.surnames AS tutor
FROM   student_group g LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
WHERE  p.department_id = 1;
-- 5 rows: 2ASIR disappears

-- (b) RIGHT: the condition on the optional table goes in the ON
SELECT g.group_code, p.surnames AS tutor
FROM   student_group g LEFT JOIN teacher p
       ON p.teacher_id = g.tutor_id AND p.department_id = 1;
-- 6 rows: 2ASIR appears with a null tutor
```

The explanation lies in the order of evaluation: the `LEFT JOIN` creates the 2ASIR row with `p.department_id` set to `NULL`; then the `WHERE` evaluates `NULL = 1`, which is `UNKNOWN`, and discards the row. A `WHERE` on a column of the optional table **turns a `LEFT JOIN` into an `INNER JOIN`**.

> [!WARNING]
> **Rule to remember:** in an outer join, conditions on the **optional table** go in the `ON`; conditions on the **preserved table** can go in the `WHERE`.
>
> There is one deliberate exception: `WHERE optional_column IS NULL`, which is exactly the opposite, as shown in the next section.

### 4.5 Anti-join: finding what does NOT exist

If what you want is precisely the rows **without a partner**, the pattern is outer join + `IS NULL` on a column of the optional table. It is called an *anti-join*:

```sql
-- Students without any enrolment
SELECT a.student_id, a.name, a.surnames, a.group_code
FROM   student a
       LEFT JOIN enrolment m ON m.student_id = a.student_id
WHERE  m.enrolment_id IS NULL
ORDER  BY a.student_id;
```

| STUDENT_ID | NAME | SURNAMES | GROUP_CODE |
|---|---|---|---|
| 30 | Zoe | Iborra Valero | (null) |
| 31 | Lucas | Agulló Cerdá | (null) |
| 32 | Irene | Belda Iborra | (null) |

*3 rows*

They are the three students who neither have a group nor are enrolled: a data quality issue that the school office must review before closing enrolment.

> [!TIP]
> For the `IS NULL`, choose a column of the optional table **that does not allow nulls** in its own table (usually its primary key). If you chose a column that does allow nulls, you could not tell "there is no partner" from "there is a partner with that null value".

### 4.6 `FULL OUTER JOIN`

It keeps the rows of both tables. It is the tool for **reconciling** two lists:

```sql
-- Group ↔ tutor reconciliation: groups without a tutor and teachers who are not tutors
SELECT g.group_code, p.teacher_id, p.surnames
FROM   student_group g
       FULL OUTER JOIN teacher p ON p.teacher_id = g.tutor_id
WHERE  g.group_code IS NULL OR p.teacher_id IS NULL
ORDER  BY g.group_code, p.teacher_id;
```

| GROUP_CODE | TEACHER_ID | SURNAMES |
|---|---|---|
| 2ASIR | (null) | (null) |
| (null) | 101 | Soler Ivars |
| (null) | 102 | Pastor Gil |
| (null) | 108 | Lillo Martí |
| (null) | 109 | Ortiz Llorca |
| (null) | 110 | Ramos Climent |
| (null) | 111 | Vicent Ribes |
| (null) | 112 | Esteve Juan |

*8 rows*

One group without a tutor and seven teachers who are not tutors of any group. Without the `WHERE`, the join would return 13 rows: 5 pairs + 1 + 7.

### 4.7 Historical note: Oracle's `(+)` operator

Before SQL-92, Oracle expressed outer joins with the `(+)` operator next to the column of the table **that may be left without data**:

{{< sgbd "Oracle 26ai" >}}

```sql
-- Old proprietary syntax: equivalent to STUDENT_GROUP LEFT JOIN TEACHER
SELECT g.group_code, p.surnames
FROM   student_group g, teacher p
WHERE  p.teacher_id(+) = g.tutor_id;
```

Oracle still accepts it for compatibility, but its own documentation recommends the standard syntax: `(+)` is not portable, does not allow `FULL OUTER JOIN`, cannot be freely combined with `OR` or `IN`, and in multi-table queries it is very hard to read. You must recognise it when reading old code and **not** write it.

{{% details title="What does this query return and why?" %}}
```sql
SELECT c.programme_code, COUNT(g.group_code) AS groups_count
FROM   programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code
WHERE  g.shift = 'M'
GROUP  BY c.programme_code;
```

It returns **two** rows (ASIR with 2 and DAM with 2), not four. The `WHERE g.shift = 'M'` removes the rows in which `g.shift` is null, that is, the SMR row created by the `LEFT JOIN`, and also DAW, whose two groups are afternoon groups. The outer join has been cancelled for SMR.

To get the four programmes with the number of **morning** groups of each one, the condition must go in the `ON`:

```sql
SELECT c.programme_code, COUNT(g.group_code) AS groups_count
FROM   programme c LEFT JOIN student_group g
       ON g.programme_code = c.programme_code AND g.shift = 'M'
GROUP  BY c.programme_code
ORDER  BY c.programme_code;
```

Now there are 4 rows: ASIR 2, DAM 2, DAW **0**, SMR **0**.
{{% /details %}}

---

## 5. Self joins and other joins

### 5.1 Self join

A table can also be joined **with itself**. This happens whenever a relationship is established between rows of the same table: an employee's manager, a module's prerequisite, the teacher who heads a department they belong to.

The technical key is that **two different aliases are needed** so that Oracle (and the reader) knows which "copy" of the table is being referred to.

In EduGest, each teacher belongs to a department and each department has a head who is, in turn, a teacher. To show next to each teacher the name of their head of department, `TEACHER` appears **twice**:

```sql
SELECT p.surnames || ', ' || p.name AS teacher,
       d.name                        AS department,
       NVL(j.surnames || ', ' || j.name, '(vacante)') AS head_of_department,
       CASE WHEN j.teacher_id = p.teacher_id THEN 'Sí' ELSE 'No' END AS is_head
FROM   teacher p
       JOIN department d  ON d.department_id = p.department_id
       LEFT JOIN teacher j ON j.teacher_id     = d.head_id
WHERE  d.department_id IN (2, 3, 5)
ORDER  BY d.name, p.surnames;
```

| TEACHER | DEPARTMENT | HEAD_OF_DEPARTMENT | IS_HEAD |
|---|---|---|---|
| Esteve Juan, David | Administración y Gestión | Esteve Juan, David | Sí |
| Ortiz Llorca, Carmen | Formación y Orientación Laboral | Ortiz Llorca, Carmen | Sí |
| Ramos Climent, Sergio | Formación y Orientación Laboral | Ortiz Llorca, Carmen | No |
| Vicent Ribes, Laura | Inglés | Vicent Ribes, Laura | Sí |

*4 rows*

Look at the two aliases of `TEACHER`: `p` is "the teacher" and `j` is "their head of department". The `LEFT JOIN` is necessary because a department may have the head position vacant.

> [!IMPORTANT]
> In a self join, aliases are not optional: without them, `WHERE head_id = teacher_id` would be ambiguous and Oracle would give `ORA-00918`. Choose aliases that state **the role** each copy plays (`p`/`j`, `employee`/`manager`, `module`/`prerequisite`), not `t1`/`t2`.

### 5.2 Self join to compare rows with each other

The other use of a self join is comparing rows of the same table: duplicates, pairs, matches.

```sql
-- Pairs of students in the same group who live in the same town
SELECT a.group_code, a.town,
       a.surnames AS student_1, b.surnames AS student_2
FROM   student a
       JOIN student b ON b.group_code = a.group_code
                    AND b.town = a.town
                    AND b.student_id > a.student_id
WHERE  a.group_code = '1DAM'
ORDER  BY a.town, a.surnames, b.surnames;
```

| GROUP_CODE | TOWN | STUDENT_1 | STUDENT_2 |
|---|---|---|---|
| 1DAM | Alicante | Brotons Soriano | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Brotons Soriano |
| 1DAM | Alicante | Ferri Baeza | Brotons Soriano |
| 1DAM | Alicante | Ferri Baeza | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Ferri Baeza |
| 1DAM | Sant Joan d'Alacant | Verdú Espí | Quiles Marco |

*7 rows*

Two essential details:

- The condition `b.student_id > a.student_id` prevents a student from being paired **with themselves** and each pair from appearing **twice** (A-B and B-A). If you remove it, the 7 rows become 22.
- In 1DAM there are two different students with the surnames "Ferri Baeza" (Adrián and Paula), which explains the apparently repeated rows: they are different pairs with the same surnames. It is a good reminder that **surnames do not identify a person**: that is why the primary key is `student_id`.

### 5.3 Legitimate `CROSS JOIN`: building a complete grid

The Cartesian product of section 3.2 seemed to be just a source of errors, but it has an important professional use: **generating all the possible combinations** so that a report also shows the cells with a value of zero.

A real example: the termly absence report asks, for **each group**, for justified and unjustified absences. If it is calculated with normal joins, groups without any absences simply do not appear, and neither do combinations without absences:

```sql
-- Without a grid: only the combinations that exist appear -> 10 rows
SELECT a.group_code, f.justified, COUNT(*) AS absences, SUM(f.hours) AS hours
FROM   absence f
       JOIN enrolment m ON m.enrolment_id = f.enrolment_id
       JOIN student a    ON a.student_id    = m.student_id
GROUP  BY a.group_code, f.justified
ORDER  BY a.group_code, f.justified;
```

With `CROSS JOIN` you first build the "6 groups × 2 types of absence" grid and then attach the data with outer joins:

```sql
SELECT g.group_code, t.justified,
       COUNT(f.absence_id)    AS absences,
       NVL(SUM(f.hours), 0) AS hours
FROM   student_group g
       CROSS JOIN (SELECT 'N' AS justified FROM dual
                   UNION ALL
                   SELECT 'S'                FROM dual) t
       LEFT JOIN student a           ON a.group_code    = g.group_code
       LEFT JOIN enrolment m        ON m.student_id    = a.student_id
       LEFT JOIN absence f ON f.enrolment_id = m.enrolment_id
                                   AND f.justified  = t.justified
GROUP  BY g.group_code, t.justified
ORDER  BY g.group_code, t.justified;
```

| GROUP_CODE | JUSTIFIED | ABSENCES | HOURS |
|---|---|---|---|
| 1ASIR | N | 4 | 6 |
| 1ASIR | S | 5 | 5 |
| 1DAM | N | 7 | 13 |
| 1DAM | S | 2 | 5 |
| 1DAW | N | 5 | 9 |
| 1DAW | S | 2 | 5 |
| 2ASIR | N | 0 | 0 |
| 2ASIR | S | 0 | 0 |
| 2DAM | N | 6 | 14 |
| 2DAM | S | 6 | 11 |
| 2DAW | N | 5 | 8 |
| 2DAW | S | 4 | 5 |

*12 rows*

Now there are **12 rows** (6 × 2) instead of 10, and 2ASIR appears with explicit zeros, which is what the head of studies needs to see in a report.

> [!NOTE]
> Notice the combination of techniques: a **deliberate** `CROSS JOIN` for the grid, `LEFT JOIN` so as not to lose the empty cells, the condition `f.justified = t.justified` in the **`ON`** (if it were in the `WHERE` we would lose 2ASIR again), `COUNT` of a column of the optional table and `NVL` around the `SUM`. The four rules from the previous sections working together.

### 5.4 Joining with a subquery or with a view

A join does not require both operands to be tables: one can be a **view** (section 7) or a **subquery in the `FROM`**, also called an *inline table* or *inline view*. This lets you summarise first and join afterwards:

```sql
-- Summary per module (subquery) joined with the module catalogue
SELECT mo.code, mo.programme_code, mo.name AS module,
       r.marked, ROUND(r.average, 2) AS average
FROM   (SELECT module_id,
               COUNT(final_mark) AS marked,
               AVG(final_mark)   AS average
        FROM   enrolment
        GROUP  BY module_id) r
       JOIN module mo ON mo.module_id = r.module_id
WHERE  r.average < 6
ORDER  BY r.average, mo.code;
```

| CODE | PROGRAMME_CODE | MODULE | MARKED | AVERAGE |
|---|---|---|---|---|
| 0614 | DAW | Despliegue de aplicaciones web | 5 | 4.9 |
| 0488 | DAM | Desarrollo de interfaces | 6 | 5.42 |
| 0485 | DAM | Programación | 8 | 5.56 |
| 0483 | DAW | Sistemas informáticos | 6 | 5.71 |
| 0613 | DAW | Desarrollo web en entorno servidor | 5 | 5.8 |
| 0484 | DAW | Bases de datos | 6 | 5.92 |
| 0484 | DAM | Bases de datos | 7 | 5.93 |

*7 rows*

The seven modules with an average mark below 6. Notice that code 0484 appears twice, once per programme: in EduGest the same official module exists in DAM and in DAW with a different `module_id`, and that is why the `programme_code` column is essential to interpret the report.

---

{{< sesion n="7" h="2" tipo="t" >}}Subqueries, EXISTS and WITH{{< /sesion >}}

## 6. Subqueries

### 6.1 What problem they solve

Some questions cannot be answered in one go because they need **a piece of data that itself has to be calculated**: "the modules with more hours than the average" requires calculating the average first. A **subquery** is a `SELECT` query written inside another, in brackets, whose result is used by the outer query.

Depending on **where** it is written and **how many rows** it returns, it behaves differently:

| Position | Name | Must return | Example of use |
|---|---|---|---|
| In the `WHERE` / `HAVING` | **Single-row** subquery | 1 row, 1 column | `hours > (SELECT AVG(hours) …)` |
| In the `WHERE` / `HAVING` | **Multi-row** subquery | N rows, 1 column | `student_id IN (SELECT …)` |
| In the `FROM` | Inline table | N rows, N columns | Summarise before joining |
| In the `SELECT` | **Scalar** subquery | 1 row, 1 column | A value calculated per row |
| With `EXISTS` | **Existence** subquery | Anything | "is there any row that…?" |

### 6.2 Single-row subqueries

They are used with the normal comparison operators (`=`, `<>`, `>`, `<`, `>=`, `<=`). The subquery must return **exactly one row and one column**; this is usually guaranteed by an aggregate function without `GROUP BY`.

```sql
-- Average hours of the DAM modules: 132
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAM'
AND    hours > (SELECT AVG(hours) FROM module WHERE programme_code = 'DAM')
ORDER  BY hours DESC, code;
```

| CODE | NAME | HOURS |
|---|---|---|
| 0485 | Programación | 256 |
| 0483 | Sistemas informáticos | 160 |
| 0484 | Bases de datos | 160 |

*3 rows*

> [!WARNING]
> If a single-row subquery returns **more than one**, Oracle raises `ORA-01427: single-row subquery returns more than one row`. It is the typical error of `WHERE hours > (SELECT hours FROM module WHERE programme_code = 'DAM')`: there are 10 DAM modules, so there are 10 values. The solution is either to summarise (`AVG`, `MAX`…) or to use a multi-row operator (`ANY`, `ALL`, `IN`).

Subqueries also work in the `HAVING`, when the condition on the group is compared with a global value:

```sql
-- Modules whose average mark is above the school's overall average (6.36)
SELECT module_id, COUNT(final_mark) AS marked, ROUND(AVG(final_mark), 2) AS average
FROM   enrolment
GROUP  BY module_id
HAVING AVG(final_mark) > (SELECT AVG(final_mark) FROM enrolment)
ORDER  BY average DESC
FETCH FIRST 5 ROWS ONLY;
```

| MODULE_ID | MARKED | AVERAGE |
|---|---|---|
| 21 | 4 | 8 |
| 20 | 5 | 7.4 |
| 5 | 7 | 7.21 |
| 24 | 5 | 6.85 |
| 22 | 5 | 6.8 |

*5 rows*

### 6.3 Multi-row subqueries: IN, ANY and ALL

| Operator | Meaning | Equivalent |
|---|---|---|
| `IN (subquery)` | Equal to **any** of the values | `= ANY` |
| `NOT IN (subquery)` | Different from **all** the values | `<> ALL` |
| `> ANY (subquery)` | Greater than **at least one**: greater than the **minimum** | `> MIN(…)` |
| `> ALL (subquery)` | Greater than **all**: greater than the **maximum** | `> MAX(…)` |
| `< ANY` / `< ALL` | Less than the maximum / less than the minimum | |

```sql
-- Students enrolled in Bases de datos (code 0484, in any programme)
SELECT a.student_id, a.surnames || ', ' || a.name AS student, a.group_code
FROM   student a
WHERE  a.student_id IN (SELECT m.student_id
                       FROM   enrolment m
                              JOIN module mo ON mo.module_id = m.module_id
                       WHERE  mo.code = '0484')
ORDER  BY a.group_code, a.surnames;
```

| STUDENT_ID | STUDENT | GROUP_CODE |
|---|---|---|
| 5 | Brotons Soriano, Andrea | 1DAM |
| 6 | Cerdá Pérez, Tomás | 1DAM |
| 1 | Ferri Baeza, Adrián | 1DAM |
| 4 | Ferri Baeza, Paula | 1DAM |
| 2 | Iborra Ferri, Rubén | 1DAM |
| 7 | Quiles Marco, Valeria | 1DAM |
| 3 | Verdú Espí, Noelia | 1DAM |
| 18 | Alemany Pérez, Daniel | 1DAW |
| 16 | Espí Marco, Julia | 1DAW |
| 17 | Iborra Alemany, Jorge | 1DAW |
| 15 | Soriano Domènech, Manuel | 1DAW |
| 19 | Torregrosa Planelles, Alba | 1DAW |
| 14 | Valero Cerdá, Carla | 1DAW |

*13 rows*

```sql
-- DAW modules with more hours than the shortest ASIR module (96 h)
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAW'
AND    hours > ANY (SELECT hours FROM module WHERE programme_code = 'ASIR')
ORDER  BY hours, code;
```

| CODE | NAME | HOURS |
|---|---|---|
| 0615 | Diseño de interfaces web | 120 |
| 0373 | Lenguajes de marcas y sistemas de gestión de información | 128 |
| 0612 | Desarrollo web en entorno cliente | 140 |
| 0483 | Sistemas informáticos | 160 |
| 0484 | Bases de datos | 160 |
| 0613 | Desarrollo web en entorno servidor | 160 |
| 0485 | Programación | 256 |

*7 rows*

> [!TIP]
> `ANY` and `ALL` are hard to read. Always translate them into the aggregate form before writing them: `> ANY` is `> (SELECT MIN(...))` and `> ALL` is `> (SELECT MAX(...))`. If in doubt, write the version with `MIN`/`MAX`: it is equivalent and much clearer. The only practical difference appears with empty subqueries.

### 6.4 The NOT IN trap with nulls

```sql
-- Teachers who are NOT tutors of any group
SELECT COUNT(*) AS row_count
FROM   teacher
WHERE  teacher_id NOT IN (SELECT tutor_id FROM student_group);
```

| ROW_COUNT |
|---|
| 0 |

*1 row*

Zero rows, when we know there are seven teachers without a tutor group. **It is not an Oracle bug**: it is the three-valued logic of UD06. The subquery returns six values, and one of them is `NULL` (2ASIR has no tutor). Therefore:

```text
teacher_id NOT IN (105, 103, 106, NULL, 104, 107)
   ≡  teacher_id <> 105 AND … AND teacher_id <> NULL
   ≡  TRUE AND … AND UNKNOWN
   ≡  UNKNOWN   →  the WHERE lets no row through
```

There are two correct ways to write it:

```sql
-- (a) Exclude the nulls from the subquery
SELECT teacher_id, surnames
FROM   teacher
WHERE  teacher_id NOT IN (SELECT tutor_id FROM student_group WHERE tutor_id IS NOT NULL)
ORDER  BY teacher_id;

-- (b) NOT EXISTS: immune to nulls (recommended)
SELECT p.teacher_id, p.surnames || ', ' || p.name AS teacher
FROM   teacher p
WHERE  NOT EXISTS (SELECT 1 FROM student_group g WHERE g.tutor_id = p.teacher_id)
ORDER  BY p.teacher_id;
```

| TEACHER_ID | TEACHER |
|---|---|
| 101 | Soler Ivars, Marta |
| 102 | Pastor Gil, Javier |
| 108 | Lillo Martí, Pablo |
| 109 | Ortiz Llorca, Carmen |
| 110 | Ramos Climent, Sergio |
| 111 | Vicent Ribes, Laura |
| 112 | Esteve Juan, David |

*7 rows*

> [!CAUTION]
> **`NOT IN` on a subquery that may return `NULL` is a design error waiting to happen.** The day someone leaves a foreign key null, the query will stop returning rows without raising any error. Use `NOT EXISTS` or add `IS NOT NULL` in the subquery. `IN` (affirmative) does not suffer from this problem: with nulls it simply does not match.

### 6.5 Correlated subqueries and EXISTS

A subquery is **correlated** when it refers to a column of the outer query. Conceptually it is evaluated **once for each row** of the outer query, with the value of that row.

```sql
-- 2DAW enrolments whose mark is above the average of THEIR module
SELECT a.surnames || ', ' || a.name AS student, mo.code, m.final_mark,
       (SELECT ROUND(AVG(m2.final_mark), 2)
        FROM   enrolment m2
        WHERE  m2.module_id = m.module_id) AS module_average
FROM   enrolment m
       JOIN student a  ON a.student_id  = m.student_id
       JOIN module mo ON mo.module_id = m.module_id
WHERE  a.group_code = '2DAW'
AND    m.final_mark > (SELECT AVG(m2.final_mark)
                       FROM   enrolment m2
                       WHERE  m2.module_id = m.module_id)
ORDER  BY mo.code, m.final_mark DESC;
```

| STUDENT | CODE | FINAL_MARK | MODULE_AVERAGE |
|---|---|---|---|
| Carbonell Soriano, Elena | 0612 | 8.75 | 6.38 |
| Sala Brotons, Mateo | 0612 | 6.5 | 6.38 |
| Carbonell Soriano, Elena | 0613 | 7.25 | 5.8 |
| Amorós Guillem, Sara | 0613 | 6 | 5.8 |
| Verdú Castelló, Nicolás | 0614 | 8 | 4.9 |
| Sala Brotons, Mateo | 0614 | 7.5 | 4.9 |
| Sala Brotons, Mateo | 0615 | 9.25 | 6.75 |
| Amorós Guillem, Sara | 0615 | 7.25 | 6.75 |
| Planelles Marco, Sofía | 0615 | 7 | 6.75 |

*9 rows*

The correlation is in `m2.module_id = m.module_id`: `m` is the outer row and `m2` goes through all the enrolments of **that** module. Without the correlation, the average would be the school's overall one and the result would be different.

**`EXISTS`** is an operator that only asks whether the subquery returns **at least one row**; it does not look at the values. That is why `SELECT 1` (or `SELECT *`) is written inside: it makes no difference.

```sql
-- Students with at least one unjustified absence
SELECT a.student_id, a.surnames || ', ' || a.name AS student, a.group_code
FROM   student a
WHERE  EXISTS (SELECT 1
               FROM   absence f
                      JOIN enrolment m ON m.enrolment_id = f.enrolment_id
               WHERE  m.student_id    = a.student_id
               AND    f.justified  = 'N')
ORDER  BY a.group_code, a.surnames
FETCH FIRST 6 ROWS ONLY;
```

| STUDENT_ID | STUDENT | GROUP_CODE |
|---|---|---|
| 25 | Iborra Torregrosa, Diego | 1ASIR |
| 27 | Tomás Vidal, Álex | 1ASIR |
| 6 | Cerdá Pérez, Tomás | 1DAM |
| 1 | Ferri Baeza, Adrián | 1DAM |
| 7 | Quiles Marco, Valeria | 1DAM |
| 3 | Verdú Espí, Noelia | 1DAM |

*6 rows*

| Technique | When to prefer it |
|---|---|
| `JOIN` | You need to **show** columns from the other table |
| `IN (subquery)` | You only filter, the subquery is small and returns no nulls |
| `EXISTS` | You only filter, the subquery is large or correlated; or there are nulls |
| `NOT EXISTS` | "There is none that…": always preferable to `NOT IN` |
| `LEFT JOIN … IS NULL` | Same as `NOT EXISTS`; choose whichever your team reads better |

> [!NOTE]
> A join can **duplicate** rows if the other table has several matches; `EXISTS` never does, because it only asks whether there is any. If a query with `JOIN` returns repeated rows and all you wanted was to filter, change it to `EXISTS` instead of adding a `DISTINCT`.

### 6.6 Naming the steps: the WITH clause (CTE)

When a query needs two or three intermediate steps, nesting subqueries makes it unreadable. The `WITH` clause, also called a **Common Table Expression** (CTE), lets you **give a name** to each step and write them in the order in which you think them.

{{< sgbd "Standard SQL" >}}

```text
WITH name1 AS (SELECT …),
     name2 AS (SELECT … FROM name1 …)
SELECT … FROM name2 …
```

The same query as in section 5.4, rewritten:

```sql
WITH module_summary AS (
    SELECT module_id,
           COUNT(final_mark) AS marked,
           AVG(final_mark)   AS average
    FROM   enrolment
    GROUP  BY module_id
)
SELECT mo.code, mo.programme_code, mo.name AS module,
       r.marked, ROUND(r.average, 2) AS average
FROM   module_summary r
       JOIN module mo ON mo.module_id = r.module_id
WHERE  r.average < 6
ORDER  BY r.average, mo.code;
```

It returns exactly the **7 rows** of section 5.4. What changes is readability:

| Nested subquery | `WITH` clause |
|---|---|
| Read from the inside out | Read from top to bottom, in the order of the reasoning |
| The intermediate step has no name | `module_summary` documents what it is |
| If it is needed twice, it has to be repeated | Written once and used several times |
| Hard to debug | You can run the CTE on its own to check it |

An example with two steps, where the advantage is obvious:

```sql
WITH student_average AS (
    SELECT a.student_id, a.group_code,
           a.surnames || ', ' || a.name AS student,
           AVG(m.final_mark) AS average
    FROM   student a
           JOIN enrolment m ON m.student_id = a.student_id
    WHERE  a.group_code IS NOT NULL
    GROUP  BY a.student_id, a.group_code, a.surnames, a.name
),
group_average AS (
    SELECT group_code, AVG(average) AS group_avg
    FROM   student_average
    GROUP  BY group_code
)
SELECT sa.group_code, sa.student,
       ROUND(sa.average, 2)                      AS student_avg,
       ROUND(ga.group_avg, 2)            AS group_avg,
       ROUND(sa.average - ga.group_avg, 2) AS difference
FROM   student_average sa
       JOIN group_average ga ON ga.group_code = sa.group_code
WHERE  sa.group_code = '2DAM'
ORDER  BY sa.average DESC;
```

| GROUP_CODE | STUDENT | STUDENT_AVG | GROUP_AVG | DIFFERENCE |
|---|---|---|---|---|
| 2DAM | Alemany Vidal, Martina | 8.4 | 6.18 | 2.22 |
| 2DAM | Cerdá Tomás, Nerea | 6.42 | 6.18 | 0.24 |
| 2DAM | Ripoll Agulló, Iván | 5.94 | 6.18 | -0.24 |
| 2DAM | Brotons Iborra, Hugo | 5.8 | 6.18 | -0.38 |
| 2DAM | Belda Quiles, Lucía | 5.38 | 6.18 | -0.8 |
| 2DAM | Domènech Quiles, María | 5.15 | 6.18 | -1.03 |

*6 rows*

> [!NOTE]
> Here `group_average` is the **average of the averages** of the students in the group: **6.18**. It does not match the average of all the 2DAM marks, which is **6.17** (`AVG` over the group's 31 marks), because students do not have the same number of enrolments and the average of averages weights them all equally. The difference is small with this data, but it is real: it is a calculation decision that must be **documented** in the report, because both figures are used in school statistics and confusing them is a common mistake.
>
> `WITH` is standard SQL and has been in Oracle since version 9i. Oracle also supports **recursive** CTEs (`WITH … UNION ALL` referring to itself) to traverse hierarchies; this is extension material, as is the proprietary `CONNECT BY` clause.

{{< quiz >}}
- q: "Why does `SELECT name FROM teacher WHERE teacher_id NOT IN (SELECT tutor_id FROM student_group)` return no rows?"
  options: ["Because all the teachers are tutors", "Because the subquery returns a `NULL` and the comparison becomes `UNKNOWN` for every row", "Because a `DISTINCT` is missing in the subquery", "Because `NOT IN` does not accept subqueries"]
  answer: 1
  explain: "2ASIR has no tutor, so the subquery includes `NULL`. `x <> NULL` is `UNKNOWN` and the conjunction never reaches `TRUE`. It is fixed with `WHERE tutor_id IS NOT NULL` in the subquery or, better, with `NOT EXISTS`."
- q: "What error does Oracle return for `WHERE hours > (SELECT hours FROM module WHERE programme_code = 'DAM')`?"
  options: ["ORA-00979: not a GROUP BY expression", "ORA-01427: single-row subquery returns more than one row", "ORA-00918: column ambiguously defined", "None: it compares with the first row"]
  answer: 1
  explain: "The subquery returns 10 values and the `>` operator expects just one. You have to summarise with `AVG`/`MAX` or use `> ANY` / `> ALL`."
- q: "What is the main advantage of a `WITH` clause over the same nested subquery?"
  options: ["It always runs faster", "It lets you name and reuse the intermediate steps, and it reads in the order of the reasoning", "It avoids having to use `GROUP BY`", "It is the only way to use an aggregate in the `WHERE`"]
  answer: 1
  explain: "The advantage is readability, reuse and debugging. Performance depends on the optimiser: a CTE may be materialised or merged into the query, and it is not automatically faster."
{{< /quiz >}}

---

{{< sesion n="9" h="1" tipo="t" >}}Views with joins and set operators{{< /sesion >}}

## 7. Views with joins

### 7.1 From a useful query to a view

In UD05 you created views on a single table. Their real value appears now: a view can **encapsulate a join of several tables** and offer it to the rest of the school as if it were a simple table.

| Advantage | In practice |
|---|---|
| **Reuse** | The assessment record is written once; the school office, tutors and the head of studies query it |
| **Simplicity** | Whoever queries it does not need to know the foreign keys or the `JOIN`s |
| **Security** | `SELECT` is granted on the view, not on the tables: the ID card number is not exposed |
| **Logical independence** | If the structure of the tables changes, the view is adapted and the applications keep working |
| **Consistency** | The rule "a pass is a mark ≥ 5" is written in **one** place, not in every report |

### 7.2 The `v_grade_report` view

A module's assessment record is the most used report at the school: student, module, mark and grade. It needs three tables (`ENROLMENT`, `STUDENT` and `MODULE`), and the grade is a business rule that should not be repeated in every query.

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE VIEW v_grade_report AS
    SELECT m.enrolment_id,
           a.group_code,
           a.student_id,
           a.student_number,
           a.surnames || ', ' || a.name AS student,
           mo.code                       AS module_code,
           mo.name                       AS module,
           m.academic_year,
           m.attempt,
           m.final_mark                    AS mark,
           CASE WHEN m.final_mark IS NULL THEN 'NC'
                WHEN m.final_mark >= 5    THEN 'APTO'
                ELSE                           'NO APTO'
           END                             AS grade
    FROM   enrolment m
           JOIN student a  ON a.student_id  = m.student_id
           JOIN module mo ON mo.module_id = m.module_id
WITH READ ONLY;
```

| Element | Why it is there |
|---|---|
| `OR REPLACE` | Lets you correct the view without losing the privileges already granted |
| Aliases `AS student`, `AS module_code`… | Every calculated column **needs** an alias: without it, `CREATE VIEW` fails with `ORA-00998` |
| `CASE … 'NC'` | `NC` (*no calificado*, not marked) is distinguished from `NO APTO` (fail): someone who did not sit the exam has not failed |
| The `CASE` asks about `NULL` first | Otherwise, `NULL >= 5` would be `UNKNOWN` and would fall into the `ELSE`, marking as `NO APTO` someone who did not sit the exam |
| `WITH READ ONLY` | It is a report: nobody should modify marks through it |

> [!NOTE]
> The grade values `APTO` (pass), `NO APTO` (fail) and `NC` (not marked) are the official labels used in Spanish assessment records, so they are kept as data values.

Querying it is like querying a table:

```sql
-- Assessment record for Bases de datos (0484) in group 1DAM
SELECT student_number, student, mark, grade
FROM   v_grade_report
WHERE  group_code = '1DAM' AND module_code = '0484'
ORDER  BY student;
```

| STUDENT_NUMBER | STUDENT | MARK | GRADE |
|---|---|---|---|
| 10450185 | Brotons Soriano, Andrea | 5.75 | APTO |
| 10450222 | Cerdá Pérez, Tomás | 5.25 | APTO |
| 10450037 | Ferri Baeza, Adrián | 4.75 | NO APTO |
| 10450148 | Ferri Baeza, Paula | 6.5 | APTO |
| 10450074 | Iborra Ferri, Rubén | 4.75 | NO APTO |
| 10450259 | Quiles Marco, Valeria | 6.5 | APTO |
| 10450111 | Verdú Espí, Noelia | 8 | APTO |

*7 rows*

And, above all, it can be **grouped** like any table. The summary for the 1DAW assessment meeting:

```sql
SELECT module_code, module,
       SUM(CASE WHEN grade = 'APTO'    THEN 1 ELSE 0 END) AS passed,
       SUM(CASE WHEN grade = 'NO APTO' THEN 1 ELSE 0 END) AS failed,
       SUM(CASE WHEN grade = 'NC'      THEN 1 ELSE 0 END) AS nc
FROM   v_grade_report
WHERE  group_code = '1DAW'
GROUP  BY module_code, module
ORDER  BY module_code;
```

| MODULE_CODE | MODULE | PASSED | FAILED | NC |
|---|---|---|---|---|
| 0373 | Lenguajes de marcas y sistemas de gestión de información | 5 | 1 | 0 |
| 0483 | Sistemas informáticos | 4 | 2 | 0 |
| 0484 | Bases de datos | 6 | 0 | 0 |
| 0485 | Programación | 4 | 2 | 0 |
| 0487 | Entornos de desarrollo | 5 | 0 | 1 |

*5 rows*

Compare the size of this query with the one you would need without the view: three joins, the `CASE` repeated three times and the pass rule written once again. That reduction is the raison d'être of views.

> [!TIP]
> Name views with a prefix (`v_`) and document their purpose in the data dictionary:
>
> ```sql
> COMMENT ON TABLE v_grade_report IS 'Assessment record: one row per enrolment with its APTO/NO APTO/NC grade';
> ```

### 7.3 Updatable views

A view does not store data, but in some cases you can **modify data through it** and Oracle passes the change on to the base table. For that, the view must have a **key-preserved table**: Oracle must be able to identify unambiguously which row of which table corresponds to each row of the view.

| A view is **not** updatable if it contains | Typical error |
|---|---|
| `GROUP BY`, `DISTINCT` or aggregate functions | `ORA-01732: data manipulation operation not legal on this view` |
| Set operators (`UNION`, `INTERSECT`, `MINUS`) | `ORA-01732` |
| Calculated columns (if you try to modify that column) | `ORA-01733: virtual column not allowed here` |
| `WITH READ ONLY` | `ORA-42399: cannot perform a DML operation on a read-only view` |

In a view with joins, only the columns of the tables whose key is preserved can be modified:

```sql
-- v_grade_report has WITH READ ONLY: this UPDATE fails (ORA-42399)
UPDATE v_grade_report SET mark = 7 WHERE enrolment_id = 10001;
```

If we wanted to let teachers enter marks through a view, we would have to create it **without** `WITH READ ONLY` and check that `ENROLMENT` keeps its key:

```sql
CREATE OR REPLACE VIEW v_marks_1dam AS
    SELECT m.enrolment_id, m.student_id, m.module_id, m.final_mark, a.group_code
    FROM   enrolment m
           JOIN student a ON a.student_id = m.student_id
    WHERE  a.group_code = '1DAM'
WITH CHECK OPTION CONSTRAINT ck_v_marks_1dam;

-- Check which columns are updatable
SELECT column_name, updatable, insertable, deletable
FROM   user_updatable_columns
WHERE  table_name = 'V_MARKS_1DAM';
```

| Clause | Effect |
|---|---|
| `WITH READ ONLY` | Forbids `INSERT`, `UPDATE` and `DELETE` through the view |
| `WITH CHECK OPTION` | Allows modifications, but **rejects** changes that would make the row no longer meet the view's `WHERE` (`ORA-01402`) |
| *(none)* | Whatever Oracle considers updatable is allowed |

> [!IMPORTANT]
> **Professional criterion:** a **report** view is always created `WITH READ ONLY`. It is a free security decision that prevents accidental modifications and documents the intention of the view. It is only omitted when the view exists precisely to allow controlled modifications, and then `WITH CHECK OPTION` is added.

### 7.4 Querying views in the data dictionary

```sql
SELECT view_name, read_only, text_length
FROM   user_views
ORDER  BY view_name;

-- See the SELECT that defines a view
SELECT text FROM user_views WHERE view_name = 'V_GRADE_REPORT';

-- Which tables each view depends on (useful before an ALTER TABLE)
SELECT name, referenced_name, referenced_type
FROM   user_dependencies
WHERE  name = 'V_GRADE_REPORT';

DROP VIEW v_marks_1dam;
```

> [!WARNING]
> If a table that a view depends on is dropped or modified, the view becomes **invalid** (`status = 'INVALID'` in `USER_OBJECTS`) and any query on it fails with `ORA-04063: view has errors`. Before an `ALTER TABLE` or a `DROP TABLE`, check `USER_DEPENDENCIES`. Oracle does **not** prevent you from dropping a table because it has views on top of it: views are not constraints.

---

## 8. Multiple selections: UNION, INTERSECT and MINUS

### 8.1 What problem they solve

Joins combine tables **horizontally** (they add columns). **Set operators** combine them **vertically**: they take the results of two or more queries and stack them, intersect them or subtract them. They are the tool when the question has the shape "this **and also** that", "what is in both" or "what is here **but not** there".

| Operator | Returns | Duplicates | Standard |
|---|---|---|---|
| `UNION` | Rows from both queries | **Removes** them | Yes |
| `UNION ALL` | Rows from both queries | **Keeps** them | Yes |
| `INTERSECT` | Only the rows that are in **both** | Removes them | Yes |
| `MINUS` | Rows from the first that are **not** in the second | Removes them | `EXCEPT` in the standard and in PostgreSQL and SQL Server |

```mermaid
flowchart LR
    subgraph UNION
        A1((A)) --- B1((B))
    end
    subgraph INTERSECT
        A2((A)) --- B2((B))
    end
    subgraph MINUS
        A3((A)) --- B3((B))
    end
```

> [!NOTE]
> `MINUS` is Oracle's historical name. Since **Oracle 21c** `EXCEPT` is also accepted, which is the standard name and the one used by PostgreSQL and SQL Server. In this course we write `MINUS`, which works in every version of Oracle, and the equivalence is noted here.

### 8.2 Compatibility requirements

To combine two queries with a set operator:

1. They must have the **same number of columns**. Otherwise: `ORA-01789: query block has incorrect number of result columns`.
2. The columns must have **compatible** types, in the **same order**. Otherwise: `ORA-01790: expression must have same datatype as corresponding expression`.
3. The column **names** are set by the **first** query.
4. The `ORDER BY` goes **only once, at the end**, and refers to the columns of the result (by name from the first query or by position).

### 8.3 `UNION ALL` and `UNION`

```sql
-- 1DAM group directory: students and their tutor in a single list
SELECT 'Alumno' AS person_type, a.surnames || ', ' || a.name AS person, a.email
FROM   student a
WHERE  a.group_code = '1DAM'
UNION ALL
SELECT 'Tutor', p.surnames || ', ' || p.name, p.email
FROM   teacher p
       JOIN student_group g ON g.tutor_id = p.teacher_id
WHERE  g.group_code = '1DAM'
ORDER  BY person_type, person;
```

| PERSON_TYPE | PERSON | EMAIL |
|---|---|---|
| Alumno | Brotons Soriano, Andrea | andreabrotons5@alu.edugest.es |
| Alumno | Cerdá Pérez, Tomás | tomascerda6@alu.edugest.es |
| Alumno | Ferri Baeza, Adrián | adrianferri1@alu.edugest.es |
| Alumno | Ferri Baeza, Paula | paulaferri4@alu.edugest.es |
| Alumno | Iborra Ferri, Rubén | rubeniborra2@alu.edugest.es |
| Alumno | Quiles Marco, Valeria | valeriaquiles7@alu.edugest.es |
| Alumno | Verdú Espí, Noelia | noeliaverdu3@alu.edugest.es |
| Tutor | Ferrándiz Mora, Lucía | lferrandiz@edugest.es |

*8 rows*

The literal column `'Alumno'` (student) / `'Tutor'` is a very useful device: it **labels the origin** of each row in the combined result.

The difference between `UNION` and `UNION ALL` shows up with duplicates:

```sql
-- UNION ALL: 13 rows (6 + 7), with repeated towns
SELECT town FROM student WHERE group_code = '1DAM'
UNION ALL
SELECT town FROM student WHERE group_code = '1DAW';

-- UNION: 5 rows, each town only once
SELECT town FROM student WHERE group_code = '1DAM'
UNION
SELECT town FROM student WHERE group_code = '1DAW'
ORDER  BY 1;
```

| TOWN |
|---|
| Alicante |
| El Campello |
| Elche |
| Mutxamel |
| Sant Joan d'Alacant |

*5 rows*

> [!TIP]
> **Use `UNION ALL` unless you need to remove duplicates.** To remove them, `UNION` has to sort or hash the whole result, which costs time and memory. And if the two queries are disjoint by construction (students and teachers, two different academic years), `UNION` does that work **for nothing**.

### 8.4 `INTERSECT` and `MINUS`

```sql
-- Module codes that exist in both DAM and ASIR
SELECT code FROM module WHERE programme_code = 'DAM'
INTERSECT
SELECT code FROM module WHERE programme_code = 'ASIR'
ORDER  BY 1;
```

| CODE |
|---|
| 0373 |

*1 row*

A single cross-programme module, *Lenguajes de marcas* (0373), common to both programmes.

```sql
-- Modules specific to ASIR: those that do NOT exist in DAM
SELECT code FROM module WHERE programme_code = 'ASIR'
MINUS
SELECT code FROM module WHERE programme_code = 'DAM'
ORDER  BY 1;
```

| CODE |
|---|
| 0369 |
| 0370 |
| 0371 |
| 0372 |

*4 rows*

> [!IMPORTANT]
> `MINUS` **is not symmetric**: `A MINUS B` and `B MINUS A` return different things. Here `DAM MINUS ASIR` would give 9 codes. Before writing it, say out loud which is "what I want" and which is "what I discard".

### 8.5 Set operator or join?

Many questions can be solved both ways, and it is worth knowing how to choose:

| Question | With set operators | Alternative | Which to prefer |
|---|---|---|---|
| Towns of DAM **or** DAW | `UNION` | `WHERE programme_code IN ('DAM','DAW')` + `DISTINCT` | The alternative: a single pass |
| Towns of DAM **and** DAW | `INTERSECT` | Double `EXISTS` | `INTERSECT`, more readable |
| ASIR codes that are not in DAM | `MINUS` | `NOT EXISTS` | `MINUS` for lists, `NOT EXISTS` if more columns must be shown |
| Stacking two reports with different columns | `UNION ALL` with a label | — | `UNION ALL` |

The general criterion: if the two queries are **structurally different** (different tables, different filters), set operators win on clarity. If only one condition changes, a single query with `IN` or `OR` is usually better.

---

{{< sesion n="11" h="1" tipo="t" >}}Analytic functions and optimisation{{< /sesion >}}

{{% curiosidad titulo="Analytic functions arrived before the standard" %}}
Oracle introduced analytic functions (`RANK`, `LAG`, `SUM … OVER`) in version 8i, around 1999. The SQL standard did not include them until SQL:2003.
{{% /curiosidad %}}

## 9. Analytic functions

> [!NOTE]
> This section is **professional extension material**. It is not part of the minimum content of RA3, but it appears in almost every real report and in job offers, and it solves in one line what would otherwise require two subqueries. It is implicitly in the curriculum, through summary queries and optimisation.

### 9.1 The problem: summarising without losing the detail

`GROUP BY` summarises, but it **destroys** the detail: if you group by module to calculate the average, you lose the individual marks. If you want to see **each mark next to the average of its module**, with `GROUP BY` you need a correlated subquery (section 6.5) or a CTE and a join.

**Analytic functions** (or window functions) solve this: they calculate an aggregate over a set of related rows, but **return one value per row**, without collapsing them.

```text
function(arguments) OVER ( [PARTITION BY columns] [ORDER BY columns] )
```

| Clause | Meaning |
|---|---|
| `OVER (...)` | Marks the function as analytic rather than aggregate |
| `PARTITION BY` | Splits the rows into partitions (the equivalent of `GROUP BY`, but without collapsing) |
| `ORDER BY` | Sorts within each partition: essential for rankings, `LAG` and `LEAD` |

### 9.2 Analytic `AVG` versus grouped `AVG`

```sql
-- Marks in Programación (0485) in 1DAW, each one next to the module average
SELECT a.surnames                           AS student,
       mo.code,
       m.final_mark,
       ROUND(AVG(m.final_mark) OVER (PARTITION BY m.module_id), 2) AS module_avg,
       ROUND(m.final_mark
             - AVG(m.final_mark) OVER (PARTITION BY m.module_id), 2) AS difference
FROM   enrolment m
       JOIN student a  ON a.student_id  = m.student_id
       JOIN module mo ON mo.module_id = m.module_id
WHERE  a.group_code = '1DAW' AND mo.code = '0485'
ORDER  BY m.final_mark DESC, a.surnames;
```

| STUDENT | CODE | FINAL_MARK | MODULE_AVG | DIFFERENCE |
|---|---|---|---|---|
| Alemany Pérez | 0485 | 7.25 | 6 | 1.25 |
| Espí Marco | 0485 | 7.25 | 6 | 1.25 |
| Torregrosa Planelles | 0485 | 7.25 | 6 | 1.25 |
| Soriano Domènech | 0485 | 6 | 6 | 0 |
| Valero Cerdá | 0485 | 4.25 | 6 | -1.75 |
| Iborra Alemany | 0485 | 4 | 6 | -2 |

*6 rows*

Six detail rows **and** the average repeated in each one. With `GROUP BY` the result would have a single row. Without `PARTITION BY`, the average would be that of all the rows in the result (the same, in this case, because there is only one module).

### 9.3 Rankings: `ROW_NUMBER`, `RANK` and `DENSE_RANK`

All three number the rows within each partition according to the `ORDER BY`, but they treat **ties** differently:

```sql
-- Ranking for Programación in 1st year DAM (module_id 3)
SELECT a.surnames || ', ' || a.name AS student, m.final_mark,
       ROW_NUMBER() OVER (ORDER BY m.final_mark DESC, a.surnames) AS row_num,
       RANK()       OVER (ORDER BY m.final_mark DESC)              AS ranking,
       DENSE_RANK() OVER (ORDER BY m.final_mark DESC)              AS dense_ranking
FROM   enrolment m
       JOIN student a ON a.student_id = m.student_id
WHERE  m.module_id = 3
ORDER  BY row_num;
```

| STUDENT | FINAL_MARK | ROW_NUM | RANKING | DENSE_RANKING |
|---|---|---|---|---|
| Quiles Marco, Valeria | 8 | 1 | 1 | 1 |
| Cerdá Pérez, Tomás | 7.25 | 2 | 2 | 2 |
| Ferri Baeza, Adrián | 7.25 | 3 | 2 | 2 |
| Verdú Espí, Noelia | 6.75 | 4 | 4 | 3 |
| Brotons Soriano, Andrea | 4.75 | 5 | 5 | 4 |
| Iborra Ferri, Rubén | 4.5 | 6 | 6 | 5 |
| Ferri Baeza, Paula | 3.25 | 7 | 7 | 6 |
| Belda Quiles, Lucía | 2.75 | 8 | 8 | 7 |

*8 rows*

| Function | With two tied in 2nd place | When to use it |
|---|---|---|
| `ROW_NUMBER()` | 2 and 3 (chosen arbitrarily) | Paging, choosing **one** row per group |
| `RANK()` | 2 and 2, and the next one is **4** | Sports or academic rankings |
| `DENSE_RANK()` | 2 and 2, and the next one is **3** | "Distinct mark positions" |

> [!WARNING]
> `ROW_NUMBER()` is **non-deterministic** if the `ORDER BY` of the `OVER` does not distinguish the tied rows: each run may assign the numbers the other way round. If the result is going to be published or compared, always add a tie-breaker (here, `a.surnames`).
>
> Lucía Belda Quiles is in 2DAM and appears in the ranking of a first-year module: she is **retaking** the module in a second attempt. Real data has these cases, and you should not assume that "first-year module" means "first-year students".

### 9.4 The best in each group

An analytic function cannot be used in the `WHERE` (it is evaluated **later**, together with the `SELECT`). To filter by its result you have to wrap it in a subquery or a CTE. This is the standard *top-N per group* pattern:

```sql
WITH ranking AS (
    SELECT a.group_code,
           a.surnames || ', ' || a.name AS student,
           AVG(m.final_mark)                                                   AS average,
           RANK() OVER (PARTITION BY a.group_code ORDER BY AVG(m.final_mark) DESC) AS position
    FROM   student a
           JOIN enrolment m ON m.student_id = a.student_id
    WHERE  a.group_code IS NOT NULL
    GROUP  BY a.group_code, a.student_id, a.surnames, a.name
)
SELECT group_code, position, student, ROUND(average, 2) AS average
FROM   ranking
WHERE  position <= 2
ORDER  BY group_code, position;
```

| GROUP_CODE | POSITION | STUDENT | AVERAGE |
|---|---|---|---|
| 1ASIR | 1 | Pascual Brotons, Aitana | 8.4 |
| 1ASIR | 2 | Tomás Guillem, Víctor | 7.85 |
| 1DAM | 1 | Cerdá Pérez, Tomás | 6.95 |
| 1DAM | 2 | Brotons Soriano, Andrea | 6.7 |
| 1DAW | 1 | Espí Marco, Julia | 7.05 |
| 1DAW | 2 | Torregrosa Planelles, Alba | 6.85 |
| 2DAM | 1 | Alemany Vidal, Martina | 8.4 |
| 2DAM | 2 | Cerdá Tomás, Nerea | 6.42 |
| 2DAW | 1 | Sala Brotons, Mateo | 7.13 |
| 2DAW | 2 | Verdú Castelló, Nicolás | 6 |

*10 rows*

Notice that the analytic function is applied **to an aggregate** (`AVG(m.final_mark)`): first the rows are grouped by student and then ranked within the group. This is perfectly valid, because analytic functions are evaluated after the `GROUP BY`.

### 9.5 `LAG` and `LEAD`: looking at the previous and next row

```sql
-- Absence history of Martina Alemany Vidal (student_id 9) and days between absences
SELECT f.absence_date, f.hours, f.justified,
       LAG(f.absence_date) OVER (ORDER BY f.absence_date)            AS previous_absence,
       f.absence_date - LAG(f.absence_date) OVER (ORDER BY f.absence_date)  AS days_since_previous
FROM   absence f
       JOIN enrolment m ON m.enrolment_id = f.enrolment_id
WHERE  m.student_id = 9
ORDER  BY f.absence_date;
```

| ABSENCE_DATE | HOURS | JUSTIFIED | PREVIOUS_ABSENCE | DAYS_SINCE_PREVIOUS |
|---|---|---|---|---|
| 25/02/2026 | 3 | N | (null) | (null) |
| 11/03/2026 | 1 | S | 25/02/2026 | 14 |
| 29/04/2026 | 3 | N | 11/03/2026 | 49 |

*3 rows*

The first row has `NULL` because there is no previous row. `LAG(expr, n, default_value)` accepts an offset and a value for that case: `LAG(f.absence_date, 1, f.absence_date)` would give 0 days in the first one. `LEAD` does the same looking forward.

| Useful analytic function | What for |
|---|---|
| `SUM(x) OVER (ORDER BY f)` | Running total (total to date) |
| `COUNT(*) OVER (PARTITION BY g)` | Size of the group next to each row |
| `LAG` / `LEAD` | Comparing with the previous or next period |
| `FIRST_VALUE` / `LAST_VALUE` | The best and the worst in the partition |
| `NTILE(4)` | Splitting into quartiles |
| `RATIO_TO_REPORT(x)` | Percentage of each row over the total of its partition |

---

## 10. Query optimisation and execution plan

### 10.1 What optimising means

Criterion RA3.h asks you to apply optimisation criteria. Optimising is **not** writing the shortest query: it is getting the DBMS to read **less data** to answer the same question, and checking it with measurements.

In Oracle, the one who decides **how** a query is executed is the **cost-based optimiser** (CBO). You write *what* you want (SQL is declarative) and it chooses the plan: which table to read first, whether to use an index and which join algorithm to apply. Its decisions are based on table **statistics** (number of rows, distinct values, distribution). If the statistics are out of date, the plan can be terrible.

### 10.2 Getting the execution plan

{{< sgbd "Oracle 26ai" >}}

```sql
-- Option 1: EXPLAIN PLAN (does not run the query, it only analyses it)
EXPLAIN PLAN FOR
SELECT a.group_code, COUNT(*) AS enrolments
FROM   enrolment m JOIN student a ON a.student_id = m.student_id
GROUP  BY a.group_code;

SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
```

```sql
-- Option 2: AUTOTRACE in SQLcl or SQL*Plus (runs it and shows plan + real statistics)
SET AUTOTRACE ON EXPLAIN STATISTICS
SET TIMING ON
SELECT ... ;
SET AUTOTRACE OFF
```

| Tool | How | What it gives |
|---|---|---|
| **SQL Developer / VS Code** | *Explain Plan* (`F10`) | Estimated plan, as a tree |
| **SQL Developer** | *Autotrace* (`F6`) | **Real** plan plus reads and sorts |
| **SQLcl / SQL\*Plus** | `EXPLAIN PLAN` + `DBMS_XPLAN.DISPLAY` | Plan as text, easy to save as evidence |
| **Any** | `DBMS_XPLAN.DISPLAY_CURSOR` | Plan actually used in the last execution |

### 10.3 Reading a plan

A plan looks like this (the exact values of `Rows`, `Bytes`, `Cost` and `Time` depend on the statistics, the version and the machine, so **yours will not be identical**):

```text
-------------------------------------------------------------------------------
| Id | Operation            | Name      | Rows | Bytes | Cost (%CPU)| Time     |
-------------------------------------------------------------------------------
|  0 | SELECT STATEMENT     |           |    5 |    65 |     7  (15)| 00:00:01 |
|  1 |  HASH GROUP BY       |           |    5 |    65 |     7  (15)| 00:00:01 |
|* 2 |   HASH JOIN          |           |  143 |  1859 |     6   (0)| 00:00:01 |
|  3 |    TABLE ACCESS FULL | STUDENT   |   32 |   288 |     3   (0)| 00:00:01 |
|  4 |    TABLE ACCESS FULL | ENROLMENT |  143 |   572 |     3   (0)| 00:00:01 |
-------------------------------------------------------------------------------
```

How to read it:

- **From the inside out and from top to bottom**: first the most indented operations (3 and 4), then the one that uses them (2), and so on up to 0.
- **`Rows`** is the **estimated cardinality**: how many rows the optimiser thinks that step will return. If the estimate is far from reality, the statistics are bad and the plan will be bad.
- **`Cost`** is a **relative** estimate of the effort (disk reads and CPU). It is used to compare two plans for the **same** query; it is not a time and cannot be compared between different queries.

Operations you must recognise:

| Operation | What it does | When it is a good sign |
|---|---|---|
| `TABLE ACCESS FULL` | Reads the **whole** table | Small tables, or when a large part of the rows is needed |
| `INDEX UNIQUE SCAN` | Locates **one** row through a unique index | Search by primary key: optimal |
| `INDEX RANGE SCAN` | Goes through a range of the index | Selective filter: almost always what you want |
| `TABLE ACCESS BY INDEX ROWID` | Goes to the table for the rows the index pointed to | Normal after a `RANGE SCAN` |
| `INDEX FAST FULL SCAN` | Reads the whole index instead of the table | When the index already has all the requested columns |
| `NESTED LOOPS` | For each row of A, searches in B (usually through an index) | A returns few rows and B is indexed |
| `HASH JOIN` | Builds a *hash* table with the small table and goes through the large one | Joining large tables: normal and efficient |
| `MERGE JOIN` | Sorts both inputs and goes through them in parallel | When they already come sorted |
| `SORT ORDER BY` / `HASH GROUP BY` | Sorts / groups | Normal; watch out if it uses a lot of memory |

> [!NOTE]
> In EduGest, with 32 students and 143 enrolments, **it is correct for `TABLE ACCESS FULL` to appear**. Reading a whole 143-row table costs a single block read; using an index would cost more. The optimiser ignoring your indexes on tiny tables is not a failure: it is the right decision. To see measurable differences you need volume, and that is what **practical 6.11** builds with a 500,000-row table.

### 10.4 Indexes and joins

Oracle automatically creates indexes for `PRIMARY KEY` and `UNIQUE`, but **not** for foreign keys. Since foreign keys are precisely the columns used for joining, indexing them is the first optimisation measure in any schema. EduGest already does this in script 01:

```sql
CREATE INDEX ix_enrolment_module ON enrolment (module_id);
CREATE INDEX ix_student_group     ON student (group_code);
CREATE INDEX ix_teaches_teacher ON teaches (teacher_id);
```

| Worth indexing | Not worth indexing |
|---|---|
| Foreign keys used in joins | Very small tables |
| Highly selective columns in the `WHERE` | Columns with few distinct values (`shift`, `justified`) |
| `ORDER BY` columns on large results | Columns that are updated constantly |
| Sets of columns in a critical query (covering index) | "Just in case": every index slows down `INSERT`s |

### 10.5 How to ruin an index without noticing

An index on `column` can only be used if the `WHERE` compares **the column as it is**. If you apply a function or an operation to it, the index becomes useless because Oracle would have to evaluate the function on every row to know which ones qualify:

```sql
-- (a) CANNOT use an index on enrolment_date: there is a function on it
SELECT * FROM enrolment WHERE TRUNC(enrolment_date) = DATE '2025-09-15';

-- (b) CAN use it: the column appears unmodified, the range is equivalent
SELECT * FROM enrolment
WHERE  enrolment_date >= DATE '2025-09-15'
AND    enrolment_date <  DATE '2025-09-16';
```

```sql
-- (c) Implicit conversion: student_number is CHAR(8) and is compared with a number
SELECT * FROM student WHERE student_number = 10450037;    -- does not use the index
SELECT * FROM student WHERE student_number = '10450037';  -- uses it
```

Other common index killers:

| Pattern | Why it does not use the index | Alternative |
|---|---|---|
| `UPPER(email) = 'A@B.ES'` | Function on the column | Function-based index: `CREATE INDEX … ON student (UPPER(email))` |
| `LIKE '%web%'` | The leading wildcard prevents walking the tree | Text search (`Oracle Text`) or rethinking the data |
| `final_mark + 1 > 6` | Operation on the column | `final_mark > 5` |
| `group_code <> '1DAM'` | Not selective: returns almost everything | A full scan is usually correct |
| `WHERE col IS NULL` | B\*Tree indexes do not index rows whose columns are all null | Composite or function-based index |

> [!IMPORTANT]
> A condition that can use an index is called **"sargable"**. The practical rule is: **leave the column alone on one side of the operator** and move all the calculations to the other side.

### 10.6 Statistics

```sql
-- Recalculate the statistics of a table (needed after a bulk load)
EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'ENROLMENT');

-- The whole schema
EXEC DBMS_STATS.GATHER_SCHEMA_STATS(USER);

-- Check when they were gathered and what Oracle thinks is in the table
SELECT table_name, num_rows, blocks, last_analyzed
FROM   user_tables
ORDER  BY table_name;
```

Oracle gathers statistics automatically in a nightly maintenance window, but **after loading or deleting many rows you have to gather them manually**: if the optimiser thinks the table has 0 rows and it really has half a million, it will choose a catastrophic `NESTED LOOPS`.

### 10.7 Before and after: a measurable example

This is the experiment of practical 6.11, summarised. On a `PORTAL_ACCESS` table with **500,000 generated rows**, the query `SELECT COUNT(*) FROM portal_access WHERE student_id = 1234` returns **100 rows**, that is, 0.02% of the table: a very selective filter.

| Situation | Plan operation | Blocks read | Interpretation |
|---|---|---|---|
| **Without an index** | `TABLE ACCESS FULL PORTAL_ACCESS` | The whole table | Reads 500,000 rows to keep 100 |
| **With the index** `ix_access_student (student_id)` | `INDEX RANGE SCAN ix_access_student` | A few index blocks | Only goes through the index range; since `COUNT(*)` is requested, it does not even visit the table |

The estimated cost drops by two orders of magnitude, and so does the time. But the same index does **not** help with `WHERE section = 'NOTAS'`, which returns 20% of the rows: there the optimiser prefers the full scan, and rightly so, because going back and forth to the index 100,000 times is more expensive than reading the table in one pass.

> [!WARNING]
> Always measure each query **two or three times** and keep the last results: the first execution loads the blocks into Oracle's cache and is artificially slow. And remember that `Cost` is an **estimate**, not a time: the definitive test is the response time and the number of blocks read (`SET AUTOTRACE ON STATISTICS`).

### Chart: block reads with and without an index

{{< grafico tipo="barras" titulo="Blocks read to locate one row (simplified model)" datos="No index · 1 million rows=10000;With index · 1 million=4;No index · 100 million=1000000;With index · 100 million=5" unidad="blocks" log="true" nota="Model: 100 rows per block and a B-tree with about 200 keys per node. Press the button to switch to a logarithmic scale." >}}

Try the model with other sizes:

{{< coste-busqueda >}}

### 10.8 Checklist before accepting a query

- [ ] It returns the number of rows you had predicted.
- [ ] Every table in the `FROM` has its matching condition: no unintended Cartesian product.
- [ ] Outer joins are not cancelled by a filter in the `WHERE`.
- [ ] `COUNT` and `SUM` on optional tables use a column of that table and are protected with `NVL` where appropriate.
- [ ] Only the necessary columns are requested; no `SELECT *` in a report.
- [ ] Filters are applied as early as possible (in the `WHERE`, not in the `HAVING`).
- [ ] The `WHERE` conditions leave the column alone: no functions or implicit conversions on indexed columns.
- [ ] `UNION ALL` instead of `UNION` when there cannot be duplicates.
- [ ] There are indexes on the foreign keys involved in the joins.
- [ ] The execution plan has been checked and every operation is understood.
- [ ] The query has a comment with the question it answers and the expected number of rows.

---

## 11. Common mistakes

| Symptom | Cause | Solution |
|---|---|---|
| `ORA-00979: not a GROUP BY expression` | A column in the `SELECT` is neither in the `GROUP BY` nor an aggregate | Add it to the `GROUP BY`, remove it from the `SELECT` or summarise it with `MIN`, `MAX` or `LISTAGG` |
| `ORA-00937: not a single-group group function` | A normal column is mixed with an aggregate **without** `GROUP BY` | Add the `GROUP BY` or remove the column |
| `ORA-00934: group function is not allowed here` | An aggregate in the `WHERE`, in the `GROUP BY` or in a constraint | Conditions on aggregates go in the `HAVING` |
| `ORA-00918: column ambiguously defined` | A column with the same name in two joined tables, unqualified | Use table aliases and qualify **all** columns |
| `ORA-00904: invalid identifier` | A `SELECT` alias used in the `WHERE` or `HAVING`, or a misspelt column | Repeat the expression, or name it with a `WITH` clause |
| `ORA-01427: single-row subquery returns more than one row` | A subquery compared with `=`, `>`… that returns several rows | Summarise with `AVG`/`MAX`, or use `IN`, `ANY` or `ALL` |
| `ORA-00933: SQL command not properly ended` | `ORDER BY` in the middle of a `UNION`, or clauses out of order | The `ORDER BY` goes only once, at the end of the set |
| `ORA-01789: query block has incorrect number of result columns` | The queries of a `UNION`/`MINUS` do not have the same number of columns | Match the number and type of columns, in the same order |
| `ORA-25154: column part of USING clause cannot have qualifier` | The common column of a `USING` has been qualified | Write it without an alias, or switch to `JOIN … ON` |
| `ORA-01732: data manipulation operation not legal on this view` | `UPDATE`/`INSERT` on a view with `GROUP BY`, `DISTINCT` or aggregates | Modify the base table, or redesign the view |
| The query returns **far more** rows than expected | A join condition is missing (Cartesian product) | Check that there are N−1 `ON` conditions for N tables |
| An outer join "does not work" | A filter in the `WHERE` on the optional table has turned it into an inner join | Move the condition to the `ON` |
| A `COUNT` is 1 where it should be 0 | `COUNT(*)` in a `LEFT JOIN` counts the row without a partner | Count a column of the optional table |
| `NOT IN` returns nothing and raises no error | The subquery contains a `NULL` | Use `NOT EXISTS` or add `IS NOT NULL` to the subquery |

---

## 12. Good practices

- **Write the question before the SQL.** A query without a clear question behind it cannot be checked or reviewed.
- **Predict the number of rows** before running it and compare afterwards. It is the most cost-effective check there is.
- **Build joins one at a time**, verifying the count at each step.
- **Always use `JOIN … ON`**, never the comma syntax or `(+)`, and never `NATURAL JOIN`.
- **Short, meaningful table aliases**, and every column qualified.
- **In the `ON`, what pairs; in the `WHERE`, what filters.** In outer joins this separation is not a matter of style: it changes the result.
- **Filter as early as possible:** in the `WHERE`, not in the `HAVING`; and do not filter in the application what the DBMS can filter.
- **Be careful with nulls in aggregates.** Decide and document whether a student who did not sit the exam counts as zero or does not count.
- **Prefer `NOT EXISTS` to `NOT IN`** when the subquery may return nulls.
- **Name intermediate steps with `WITH`** as soon as the query goes beyond two levels of nesting.
- **Encapsulate recurring reports in views**, with `WITH READ ONLY` and a comment explaining their purpose.
- **Name calculated columns** with understandable aliases: that is what whoever reads the report will see.
- **Look at the execution plan** of any query that will be run regularly, and save it as evidence when you optimise.
- **Comment the queries you hand in**: what they answer, what decisions you have taken and how many rows they return.

---

{{< tarjetas titulo="Review the terms of UD06" >}}
- t: "INNER JOIN"
  d: "Returns only the rows that have a partner in both tables."
- t: "LEFT JOIN"
  d: "Keeps all the rows of the left table, with NULL if there is no partner."
- t: "HAVING"
  d: "Filter applied to groups, after GROUP BY."
- t: "Correlated subquery"
  d: "Subquery that uses columns of the outer query and is evaluated row by row."
- t: "CTE (WITH)"
  d: "Named query defined before the main one that makes it more readable."
- t: "UNION ALL"
  d: "Combines results without removing duplicates (faster than UNION)."
- t: "Analytic function"
  d: "Calculates over a set of rows without reducing them to one (OVER)."
{{< /tarjetas >}}

## 13. Summary

| Concept | Key idea | Essential syntax |
|---|---|---|
| Aggregate functions | Turn many rows into one value; **ignore nulls** except `COUNT(*)` | `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` |
| `GROUP BY` | One row per group; in the `SELECT`, only what is grouped or aggregated | `GROUP BY col1, col2` |
| `HAVING` | Filters **groups**; `WHERE` filters **rows** | `HAVING COUNT(*) >= 3` |
| Logical order | `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` | — |
| Cartesian product | All combinations; unintended = error, deliberate = grid | `CROSS JOIN` |
| Inner join | Only the rows that match | `JOIN t ON cond` |
| Outer join | Keeps the rows without a partner, with `NULL` | `LEFT` / `RIGHT` / `FULL OUTER JOIN` |
| Anti-join | Finding what does not exist | `LEFT JOIN … WHERE t.pk IS NULL` |
| Self join | A table with itself, with **two aliases** | `FROM teacher p JOIN teacher j ON …` |
| Subquery | A `SELECT` inside another; single-row, multi-row or correlated | `IN`, `ANY`, `ALL`, `EXISTS` |
| `WITH` (CTE) | Names the intermediate steps and improves readability | `WITH step AS (…) SELECT …` |
| Views | Stored query; reuse, simplicity and security | `CREATE OR REPLACE VIEW … WITH READ ONLY` |
| Set operators | Combine results vertically | `UNION`, `UNION ALL`, `INTERSECT`, `MINUS` |
| Analytic functions | Summarise **without losing** the detail | `AVG(x) OVER (PARTITION BY g ORDER BY f)` |
| Optimisation | Read less data; measure it with the plan | `EXPLAIN PLAN FOR` + `DBMS_XPLAN.DISPLAY` |

Ideas worth remembering:

1. If a query returns more rows than expected, **a join condition is missing**.
2. If it returns fewer, **there is an extra filter** or **an outer join is missing**.
3. `COUNT(*)` and `COUNT(column)` are not the same, and in a `LEFT JOIN` the difference is exactly what you want.
4. `NULL` is still the cause of half the surprises: in `AVG`, in `NOT IN` and in outer joins.

---

## 14. Self-assessment

{{< quiz >}}
- q: "`ENROLMENT` has 143 rows, 6 of them with a null `final_mark`. Which pair of values does `SELECT AVG(final_mark), SUM(final_mark)/COUNT(*) FROM enrolment` return?"
  options: ["Both the same value", "6.36 and 6.09: `AVG` divides by 137 and the expression by 143", "6.09 and 6.36", "`AVG` raises an error because there are nulls"]
  answer: 1
  explain: "`AVG` ignores nulls and divides by the 137 marked enrolments; `COUNT(*)` counts the 143 rows, so the second expression treats those who did not sit the exam as zeros. They answer different questions."
- q: "Which of these queries is correct in Oracle?"
  options: ["`SELECT group_code, name, COUNT(*) FROM student GROUP BY group_code`", "`SELECT group_code, COUNT(*) FROM student WHERE COUNT(*) > 3 GROUP BY group_code`", "`SELECT group_code, COUNT(*) AS n FROM student GROUP BY group_code HAVING COUNT(*) > 3 ORDER BY n`", "`SELECT group_code, COUNT(*) AS n FROM student GROUP BY group_code HAVING n > 3`"]
  answer: 2
  explain: "The first gives ORA-00979 (`name` is not grouped); the second, ORA-00934 (aggregate in the `WHERE`); the fourth fails because the alias `n` does not exist yet when the `HAVING` is evaluated. In the `ORDER BY`, which comes last, it can be used."
- q: "`PROGRAMME` has 4 rows and `STUDENT_GROUP` 6, and the 6 groups belong to 3 of the programmes. How many rows does `SELECT * FROM programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code` return?"
  options: ["4", "6", "7", "24"]
  answer: 2
  explain: "The 6 real pairs plus one row for SMR, which has no groups, with the `STUDENT_GROUP` columns set to `NULL`: 7. The 24 rows would be the Cartesian product (4 × 6)."
- q: "Why does `SELECT g.group_code, p.surnames FROM student_group g LEFT JOIN teacher p ON p.teacher_id = g.tutor_id WHERE p.department_id = 1` lose the group without a tutor?"
  options: ["Because `LEFT JOIN` does not keep rows without a partner", "Because the `WHERE` condition is evaluated after the join and `NULL = 1` is `UNKNOWN`", "Because `OUTER` is missing", "Because `department_id` is a foreign key"]
  answer: 1
  explain: "The `LEFT JOIN` creates the row with the `TEACHER` columns set to `NULL`, and the `WHERE` discards it because the condition is not `TRUE`. To keep it, the condition on the optional table must go in the `ON`."
- q: "In `GROUP BY g.group_code` over a `STUDENT_GROUP LEFT JOIN STUDENT`, what does `COUNT(*)` return for a group without students?"
  options: ["0", "1, because the row exists even though it has no STUDENT data", "NULL", "It depends on the Oracle version"]
  answer: 1
  explain: "The outer join generates a row for that group, so `COUNT(*)` is 1. To get 0 you have to count a column of the optional table: `COUNT(a.student_id)`."
- q: "What do you need to write a query that pairs each teacher with the head of their department?"
  options: ["A `FULL OUTER JOIN`", "A self join: `TEACHER` appears twice with different aliases", "A materialised view", "A `UNION` of two queries"]
  answer: 1
  explain: "It is a self join through `DEPARTMENT`: one alias represents the teacher and the other their head of department. Without two aliases, the columns would be ambiguous (ORA-00918)."
- q: "When is `EXISTS` preferable to a `JOIN`?"
  options: ["Always: `EXISTS` is faster", "When you only want to filter and not show columns from the other table, especially if it could duplicate rows", "When the other table has a composite primary key", "Never: `EXISTS` is old syntax"]
  answer: 1
  explain: "`EXISTS` only checks whether there is any matching row, so it does not duplicate rows or force you to add `DISTINCT`. If you need to **show** data from the other table, you need a `JOIN`."
- q: "What is the difference between `UNION` and `UNION ALL`?"
  options: ["`UNION ALL` only accepts two queries", "`UNION` removes duplicate rows (and that is why it has to sort or hash); `UNION ALL` keeps them and is faster", "`UNION` requires the same number of rows in both queries", "There is no practical difference"]
  answer: 1
  explain: "`UNION` does additional work to remove duplicates. If by construction there cannot be duplicates, `UNION ALL` gives the same result at a lower cost."
- q: "What is the difference between `RANK()` and `DENSE_RANK()` when two rows tie in 2nd place?"
  options: ["`RANK` assigns 2 and 3; `DENSE_RANK`, 2 and 2", "Both assign 2 and 2, but the next row gets 4 with `RANK` and 3 with `DENSE_RANK`", "`DENSE_RANK` does not allow ties", "They are synonyms"]
  answer: 1
  explain: "Both give the same rank to the tied rows. `RANK` leaves a gap (the next one is 4) and `DENSE_RANK` does not (the next one is 3). `ROW_NUMBER` would give 2 and 3, non-deterministically if there is no tie-breaker."
- q: "A query on a 500,000-row table uses `WHERE TRUNC(access_time) = DATE '2024-03-15'` and the plan shows `TABLE ACCESS FULL` even though there is an index on `access_time`. Why?"
  options: ["Because the index is corrupted", "Because the `TRUNC` function is applied to the column and the index indexes the unmodified column", "Because statistics are missing", "Because `DATE` cannot be indexed"]
  answer: 1
  explain: "A function on the column prevents the index from being used: it would have to be evaluated on every row. It is fixed with a date range (`>= … AND < …`) or by creating a function-based index on `TRUNC(access_time)`."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · Aggregates, GROUP BY and JOIN

{{< quiz >}}
- q: "What is the difference between `COUNT(*)` and `COUNT(phone)`?"
  options: ["None", "`COUNT(*)` counts all rows; `COUNT(phone)` only those with a non-null phone", "`COUNT(phone)` counts distinct phones", "`COUNT(*)` ignores nulls"]
  answer: 1
  explain: "Aggregate functions, except `COUNT(*)`, ignore nulls."
- q: "What is `HAVING` for?"
  options: ["To filter rows before grouping", "To filter groups after grouping", "To sort", "To join tables"]
  answer: 1
  explain: "`WHERE` filters rows before grouping; `HAVING` filters the resulting groups, and can use aggregates."
- q: "What does an `INNER JOIN` between `STUDENT` and `STUDENT_GROUP` return?"
  options: ["All the students, whether they have a group or not", "Only the student-group pairs that meet the join condition", "All possible combinations", "The groups without students"]
  answer: 1
  explain: "Students without a group (null foreign key) and groups without students do not appear."
- q: "To list **all the programmes**, including those without groups, you would use…"
  options: ["`programme c INNER JOIN student_group g ON ...`", "`programme c LEFT JOIN student_group g ON ...`", "`student_group g LEFT JOIN programme c ON ...`", "`CROSS JOIN`"]
  answer: 1
  explain: "The `LEFT JOIN` keeps all the rows of the left table (programme) and fills with nulls if there is no partner."
- q: "What happens with `SELECT group_code, name, COUNT(*) FROM student GROUP BY group_code;`?"
  options: ["It works", "Error ORA-00979: `name` is neither in the `GROUP BY` nor an aggregate", "It returns a single group", "It ignores `name`"]
  answer: 1
  explain: "Every non-aggregated column in the `SELECT` must be in the `GROUP BY`."
- q: "A `CROSS JOIN` of a 10-row table with a 20-row table returns…"
  options: ["30 rows", "200 rows", "10 rows", "20 rows"]
  answer: 1
  explain: "Cartesian product: 10 × 20. Forgetting the join condition produces exactly this."
{{< /quiz >}}

#### Test B · Subqueries, set operators and performance

{{< quiz >}}
- q: "What does `SELECT name FROM student WHERE mark > (SELECT AVG(mark) FROM student);` return?"
  options: ["The students with a mark above the average", "The average of the marks", "All the students", "Error: queries cannot be nested"]
  answer: 0
  explain: "It is a scalar subquery: it returns a single value that is compared with each row."
- q: "`NOT IN (subquery)` fails treacherously when…"
  options: ["The subquery returns some NULL: the result returns no rows", "The subquery returns many rows", "There are indexes", "It never fails"]
  answer: 0
  explain: "Because of three-valued logic, `x NOT IN (..., NULL)` is never true. `NOT EXISTS` avoids the problem."
- q: "A **correlated** subquery is one that…"
  options: ["Runs only once", "References columns of the outer query, and is conceptually evaluated for each row", "Does not use `SELECT`", "Is always faster than a JOIN"]
  answer: 1
  explain: "The optimiser usually transforms it, but you should know how to read it and compare it with a JOIN."
- q: "`UNION` differs from `UNION ALL` in that…"
  options: ["`UNION` removes duplicates; `UNION ALL` keeps them", "`UNION ALL` removes duplicates", "There is no difference", "`UNION` only works with numbers"]
  answer: 0
  explain: "`UNION ALL` is faster because it does not sort to remove duplicates. In Oracle, set difference is `MINUS`."
- q: "Which Oracle tool lets you see how the optimiser will execute a query?"
  options: ["`EXPLAIN PLAN FOR ...` and `DBMS_XPLAN.DISPLAY`", "`SHOW PLAN`", "`DESCRIBE`", "`TRACE ON`"]
  answer: 0
  explain: "The plan shows whether it uses indexes (`INDEX RANGE SCAN`) or reads the whole table (`TABLE ACCESS FULL`)."
- q: "A query with `WHERE UPPER(surnames) = 'PEREZ'` on an indexed column…"
  options: ["Always uses the index", "May not use the normal index, because the function is applied to the column", "Is faster", "Raises an error"]
  answer: 1
  explain: "One solution is a function-based index or avoiding applying the function to the column."
{{< /quiz >}}

## References

- [Oracle AI Database 26ai: SQL Language Reference, *SELECT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html) — full syntax of `JOIN`, `GROUP BY`, `HAVING`, subqueries and set operators.
- [Oracle AI Database 26ai: SQL Language Reference, *Aggregate Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Aggregate-Functions.html).
- [Oracle AI Database 26ai: SQL Language Reference, *Analytic Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Analytic-Functions.html).
- [Oracle AI Database 26ai: SQL Language Reference, *CREATE VIEW*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-VIEW.html).
- [Oracle AI Database 26ai: SQL Tuning Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/) — optimiser, execution plans, indexes and statistics.
- [Oracle AI Database 26ai: Database PL/SQL Packages and Types Reference, *DBMS_XPLAN*](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/DBMS_XPLAN.html).
- [Real Decreto 405/2023, de 29 de mayo](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221) (in Spanish) — minimum teaching requirements for module 0484 Databases (RA3 and RA2).
