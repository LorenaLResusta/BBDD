---
title: "Single-table queries (Part I)"
weight: 1
bookToc: true
---

# UD06 · Single-table queries and functions

## Unit summary

Querying is the most frequent operation in any database. In this unit you will learn the `SELECT` statement applied to **a single table**: choosing columns (projection), filtering rows (selection), sorting, removing duplicates, handling null values and transforming data with the **functions** that Oracle provides. In UD06 we will combine several tables and group results.

All the examples run on the **EDUGEST** reference schema loaded with the [project scripts](/guia/proyecto-edugest#4-downloadable-scripts), and they show the result you should get.

{{< ra "RA3:a,b" "RA5:e" >}}

### Timing

The unit takes **40 classroom hours** (18 of theory and 22 of practice, including the 2nd term test). It is the **queries (DML)** block, the one with the most weight in the module, and it is studied in two parts: **Part I** (single-table queries and functions, 19 h) and **Part II** (advanced queries, 21 h; [theory](/ud06-consultas/ud06-teoria-avanzada)). This is where you gain the skill with `SELECT` that you will use until the end of the course.

{{< sesiones unidad="UD06" horas="40" >}}
items:
  - {h: 2, tipo: T, t: "Tools and the SELECT statement. Projection, aliases, concatenation and DISTINCT", ref: "§1 and §2"}
  - {h: 2, tipo: P, t: "First queries and tools", ref: "Practical 6.1"}
  - {h: 2, tipo: T, t: "Sorting and selection with WHERE: comparison, LIKE and logical operators", ref: "§3 and §4 · SELECT lab"}
  - {h: 3, tipo: P, t: "Queries for the school office", ref: "Practical 6.2"}
  - {h: 1, tipo: T, t: "The NULL value, three-valued logic and limiting rows", ref: "§5 and §6 · three-valued logic simulator"}
  - {h: 2, tipo: P, t: "Null values lab", ref: "Practical 6.3"}
  - {h: 2, tipo: T, t: "Row functions: text, numeric, date, conversion and CASE", ref: "§7"}
  - {h: 1, tipo: T, t: "Regular expressions and DECODE", ref: "§7.5 and §7.6"}
  - {h: 3, tipo: P, t: "Functions for reports", ref: "Practical 6.4"}
  - {h: 1, tipo: P, t: "Validating data with SQL", ref: "Practical 6.5"}
  - {h: 2, tipo: T, t: "Aggregate functions, GROUP BY and HAVING", ref: "§1 and §2 · grouping lab"}
  - {h: 1, tipo: P, t: "Summary queries", ref: "Practical 6.6"}
  - {h: 2, tipo: T, t: "Inner joins: INNER JOIN and several tables", ref: "§3 · joins lab"}
  - {h: 2, tipo: P, t: "Joins step by step", ref: "Practical 6.7"}
  - {h: 2, tipo: T, t: "Outer joins and self-join", ref: "§4 and §5"}
  - {h: 1, tipo: P, t: "Reports for the head of studies", ref: "Practical 6.8"}
  - {h: 2, tipo: T, t: "Subqueries, EXISTS and WITH", ref: "§6"}
  - {h: 2, tipo: P, t: "Subqueries", ref: "Practical 6.9"}
  - {h: 1, tipo: T, t: "Views with joins and set operators", ref: "§7 and §8"}
  - {h: 1, tipo: T, t: "Analytic functions and query optimisation", ref: "§9 and §10"}
  - {h: 1, tipo: P, t: "Optimisation: measure before and after", ref: "Practical 6.11"}
  - {h: 1, tipo: P, t: "Multiple selections and views", ref: "Practical 6.10"}
  - {h: 3, tipo: E, t: "2nd term test and review", ref: ""}
autonomo:
  - "EduGest project · UD06 (everyday queries)"
  - "Extensions of practicals 6.2 to 6.5"
  - "Practical 6.12 (challenge: the dashboard)"
  - "EduGest project · UD06 (reports for the school office and head of studies)"
  - "Analytic functions extension"
{{< /sesiones >}}

> [!IMPORTANT]
> Queries **are learnt by writing them**. Before running each one, predict how many rows it will return and why; then check it. The interactive labs simulate Oracle's behaviour on the real EduGest data, but they do not replace a DBMS.

### Learning objectives

By the end of this unit you will be able to:

- Identify the tools and the clauses of the `SELECT` statement.
- Select columns, calculate expressions and use aliases.
- Filter rows with comparison and logical operators, `BETWEEN`, `IN`, `LIKE` and `IS NULL`.
- Sort results and limit the number of rows.
- Reason with the three-valued logic that `NULL` introduces.
- Use Oracle's text, numeric, date, conversion and conditional functions.

> [!TIP]
> **Prepare your session** so that dates and numbers look the same as in these notes. Run this when you connect:
>
> ```sql
> ALTER SESSION SET NLS_DATE_FORMAT = 'DD/MM/YYYY';
> ALTER SESSION SET NLS_NUMERIC_CHARACTERS = '.,';
> ```
>
> The display format does **not** change the stored data, only how it is shown.

---

{{< sesion n="1" h="2" tipo="t" >}}Tools, SELECT and projection{{< /sesion >}}

## 1. Tools and statements for querying

To query an Oracle database you can use:

| Tool | Use |
|---|---|
| **SQL Worksheet** in SQL Developer or VS Code | Write and run queries (`Ctrl+Enter`); the result appears in a grid |
| **Query Builder** in SQL Developer | Build the query by dragging tables and ticking columns; it generates the SQL |
| **SQLcl / SQL\*Plus** | Command line; ideal for scripts and for saving evidence with `SPOOL` |
| **Data tab** of a table in SQL Developer | View and filter the content without writing SQL |

The statement for querying is `SELECT`. Its general form, with all the clauses you will see in this unit and the next, is:

```sql
SELECT    [DISTINCT] columns or expressions      -- 5. which columns
FROM      table(s)                               -- 1. where from
WHERE     condition on the rows                  -- 2. which rows
GROUP BY  grouping columns                       -- 3. how to group        (UD06)
HAVING    condition on the groups                -- 4. which groups        (UD06)
ORDER BY  sort criteria                          -- 6. in what order
FETCH FIRST n ROWS ONLY;                         -- 7. how many rows
```

> [!IMPORTANT]
> The **order in which a query is written** is not the **order in which it is evaluated**. The DBMS first processes `FROM`, then `WHERE`, `GROUP BY`, `HAVING`, `SELECT` and finally `ORDER BY`. That is why an alias defined in the `SELECT` **can be used in `ORDER BY`** but **not in `WHERE`**.

---

## 2. Projection: choosing columns

### 2.1 All columns or only some

```sql
SELECT * FROM programme;
```


| PROGRAMME_CODE | NAME | PROGRAMME_LEVEL | TOTAL_HOURS |
|---|---|---|---|
| DAM | Desarrollo de Aplicaciones Multiplataforma | SUPERIOR | 2000 |
| DAW | Desarrollo de Aplicaciones Web | SUPERIOR | 2000 |
| ASIR | Administración de Sistemas Informáticos en Red | SUPERIOR | 2000 |
| SMR | Sistemas Microinformáticos y Redes | MEDIO | 2000 |

*4 rows*


`*` is useful for exploring, but in an application or a report always write the columns you need: the result is clearer, less data is transferred and it does not change if someone adds a column to the table.

```sql
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAM';
```

### 2.2 Expressions and aliases

**Expressions** can be calculated in the `SELECT`. An **alias** gives a name to the resulting column; if it contains spaces or capital letters, it goes in double quotes.

```sql
SELECT code,
       name,
       hours,
       hours / 32            AS hours_per_week,
       ROUND(hours / 32, 1)  AS "Hours/week"
FROM   module
WHERE  programme_code = 'DAW' AND course_year = 2;
```


| CODE | NAME | HOURS | HOURS_PER_WEEK | Hours/week |
|---|---|---|---|---|
| 0612 | Desarrollo web en entorno cliente | 140 | 4.375 | 4.4 |
| 0613 | Desarrollo web en entorno servidor | 160 | 5 | 5 |
| 0614 | Despliegue de aplicaciones web | 80 | 2.5 | 2.5 |
| 0615 | Diseño de interfaces web | 120 | 3.75 | 3.8 |

*4 rows*


### 2.3 Concatenation

The `||` operator joins strings:

```sql
SELECT surnames || ', ' || name AS student, town
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY student;
```


| STUDENT | TOWN |
|---|---|
| Amorós Guillem, Sara | Mutxamel |
| Carbonell Soriano, Elena | El Campello |
| Planelles Marco, Sofía | Elche |
| Sala Brotons, Mateo | Alicante |
| Verdú Castelló, Nicolás | Alicante |

*5 rows*


### 2.4 Removing duplicates with DISTINCT

```sql
SELECT DISTINCT town FROM student ORDER BY town;
```


| TOWN |
|---|
| Alicante |
| El Campello |
| Elche |
| Mutxamel |
| San Vicente del Raspeig |
| Sant Joan d'Alacant |

*6 rows*


`DISTINCT` applies to the **whole row** of the result: `SELECT DISTINCT town, group_code` returns the distinct combinations of the two columns.

{{% curiosidad titulo="The DUAL table has its name for a reason" %}}
According to its creator, Chuck Weiss, `DUAL` was originally designed with **two rows**, so that rows could be duplicated with a join. Today it has only one, but it keeps the name: it is used to evaluate expressions, such as `SELECT SYSDATE FROM DUAL`.
{{% /curiosidad %}}

### 2.5 The DUAL table

`DUAL` is a special Oracle table with a single row. It is used to evaluate expressions that do not depend on any table:

```sql
SELECT SYSDATE, 7 * 24 AS hours_per_week, UPPER('edugest') FROM dual;
```

> [!NOTE]
> Since **Oracle 23ai** the `FROM` clause is optional in these cases: `SELECT SYSDATE;` also works. In earlier versions (and in the exam, if you use 19c) write `FROM dual`.

---

{{< quiz >}}
- q: "What does `SELECT DISTINCT town FROM student` return?"
  options: ["One row per student", "Each town only once (`NULL` counts as one more value)", "Only the towns with no students", "An error: `GROUP BY` is missing"]
  answer: 1
  explain: "`DISTINCT` removes duplicate rows from the result. It considers two `NULL`s equal, so at most one null row appears."
- q: "In Oracle 26ai, how do you evaluate an expression such as `1+1` without querying any table?"
  options: ["It is only possible with `FROM dual`", "With `FROM dual` (valid in every version) or, since 23ai, without `FROM`", "It is not possible: every query needs a real table", "With `VALUES (1+1)`"]
  answer: 1
  explain: "`DUAL` is a table with one row and one column. Oracle required `FROM` up to 21c; since 23ai it can be omitted, but for code that must be portable to earlier versions `DUAL` is used."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}Sorting and selection{{< /sesion >}}

## 3. Sorting: ORDER BY

```sql
SELECT code, name, programme_code, hours
FROM   module
WHERE  hours > 150
ORDER  BY hours DESC, code;
```


| CODE | NAME | PROGRAMME_CODE | HOURS |
|---|---|---|---|
| 0485 | Programación | DAM | 256 |
| 0485 | Programación | DAW | 256 |
| 0369 | Implantación de sistemas operativos | ASIR | 224 |
| 0370 | Planificación y administración de redes | ASIR | 192 |
| 0372 | Gestión de bases de datos | ASIR | 160 |
| 0483 | Sistemas informáticos | DAM | 160 |
| 0483 | Sistemas informáticos | DAW | 160 |
| 0484 | Bases de datos | DAM | 160 |
| 0484 | Bases de datos | DAW | 160 |
| 0613 | Desarrollo web en entorno servidor | DAW | 160 |

*10 rows*


- `ASC` (the default) sorts from lowest to highest and `DESC` from highest to lowest.
- With several columns, the second one only decides when there is a tie in the first.
- You can sort by an **alias** or by an expression.
- In Oracle, `NULL`s go **last** in ascending order and **first** in descending order. You can change this with `NULLS FIRST` or `NULLS LAST`.

> [!WARNING]
> **Without `ORDER BY`, the order of the rows is not guaranteed.** Even if today they come out sorted by the primary key, tomorrow they may come out in a different order.
>
> In addition, sorting text with accents depends on the `NLS_SORT` session parameter. With the default value (`BINARY`), "Álex" is sorted **after** "Zoe". With `ALTER SESSION SET NLS_SORT = SPANISH;` it is sorted as in a dictionary. If your results appear in a different order from the notes, check this parameter.

---

{{% paso-a-paso titulo="The order in which Oracle evaluates a simple SELECT" %}}
{{% etapa titulo="1. FROM" %}}
First it decides **where** the rows come from: `FROM student`. That is why a column alias defined in the SELECT cannot be used yet.
{{% /etapa %}}
{{% etapa titulo="2. WHERE" %}}
It discards the rows that do not meet the condition: `WHERE mark >= 5`. Only the table's columns exist here.
{{% /etapa %}}
{{% etapa titulo="3. SELECT" %}}
It calculates the expressions and the aliases of the columns that are shown: `SELECT name, mark * 10 AS out_of_100`.
{{% /etapa %}}
{{% etapa titulo="4. ORDER BY" %}}
It sorts the result. It is the **only** clause that can use the aliases from the SELECT.
{{% /etapa %}}
{{% etapa titulo="5. Row limit" %}}
Finally the result is trimmed with `FETCH FIRST n ROWS ONLY`. In UD06 `GROUP BY` and `HAVING` will be added between WHERE and SELECT.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 4. Selection: filtering rows with WHERE

### 4.1 Comparison operators

| Operator | Meaning | Example |
|---|---|---|
| `=` | Equal | `group_code = '1DAM'` |
| `<>` or `!=` | Not equal | `shift <> 'M'` |
| `<`, `>`, `<=`, `>=` | Less than, greater than... | `final_mark >= 5` |
| `BETWEEN a AND b` | Between a and b, **both included** | `hours BETWEEN 100 AND 160` |
| `IN (list)` | Equal to one of the list | `programme_code IN ('DAM', 'DAW')` |
| `LIKE pattern` | Matches a pattern | `surnames LIKE 'B%'` |
| `IS NULL` / `IS NOT NULL` | Is (or is not) null | `group_code IS NULL` |

```sql
SELECT name, surnames, town
FROM   student
WHERE  town = 'Mutxamel'
ORDER  BY surnames;
```


| NAME | SURNAMES | TOWN |
|---|---|---|
| Martina | Alemany Vidal | Mutxamel |
| Sara | Amorós Guillem | Mutxamel |
| Irene | Belda Iborra | Mutxamel |
| Hugo | Brotons Iborra | Mutxamel |
| Álex | Tomás Vidal | Mutxamel |
| Alba | Torregrosa Planelles | Mutxamel |

*6 rows*


> [!WARNING]
> Text comparisons **are case-sensitive**: `town = 'mutxamel'` returns nothing. To compare without distinguishing case use `UPPER(town) = 'MUTXAMEL'`.

### 4.2 Patterns with LIKE

| Wildcard | Meaning | Example | Matches |
|---|---|---|---|
| `%` | Any sequence of characters (even empty) | `'B%'` | Belda, Brotons |
| `_` | Exactly one character | `'_DAM'` | 1DAM, 2DAM |

```sql
SELECT name, surnames
FROM   student
WHERE  surnames LIKE 'B%'
ORDER  BY surnames;
```


| NAME | SURNAMES |
|---|---|
| Irene | Belda Iborra |
| Lucía | Belda Quiles |
| Hugo | Brotons Iborra |
| Andrea | Brotons Soriano |

*4 rows*


To search for a literal `%` or `_` use `ESCAPE`: `email LIKE '%\_%' ESCAPE '\'` finds emails that contain an underscore.

### 4.3 Logical operators and precedence

`NOT` is evaluated before `AND`, and `AND` before `OR`. Always use **brackets** when you mix `AND` and `OR`.

```sql
-- Failed enrolments in modules 2 or 8
SELECT enrolment_id, student_id, final_mark
FROM   enrolment
WHERE  final_mark < 5
AND    module_id IN (2, 8)
ORDER  BY enrolment_id;
```


| ENROLMENT_ID | STUDENT_ID | FINAL_MARK |
|---|---|---|
| 10002 | 1 | 4.75 |
| 10007 | 2 | 4.75 |
| 10038 | 8 | 4 |

*3 rows*


{{% details title="What would `WHERE final_mark < 5 AND module_id = 2 OR module_id = 8` return?" %}}
Because of precedence, it is evaluated as `(final_mark < 5 AND module_id = 2) OR module_id = 8`: it would return the fails in module 2 **and all** the enrolments in module 8, passed or not. That is why you need brackets, or `IN`.
{{% /details %}}

#### `SELECT` lab

Build a query on the `STUDENT` table by choosing columns, conditions and order. Compare the result with the one you predicted.

{{< select-lab >}}

> [!WARNING]
> `WHERE a OR b AND c` is **not** evaluated from left to right: `AND` has higher precedence than `OR`. Always use brackets when you mix the two.

{{< quiz >}}
- q: "`WHERE name LIKE 'M_ría'`: which strings match the pattern?"
  options: ["Those that start with M and end in ría, with any number of characters in between", "Those with exactly one character between `M` and `ría` (María, Mería...)", "Only the literal string `M_ría`", "None: `_` is not allowed in `LIKE`"]
  answer: 1
  explain: "`%` stands for zero or more characters and `_` for exactly one."
- q: "What is the correct way to find enrolments without a mark?"
  options: ["`WHERE final_mark = NULL`", "`WHERE final_mark IS NULL`", "`WHERE final_mark == NULL`", "`WHERE NOT final_mark`"]
  answer: 1
  explain: "Any comparison with `NULL` using `=` gives `UNKNOWN`, and `WHERE` only keeps the `TRUE` rows. You must use `IS NULL`."
{{< /quiz >}}

---

{{< sesion n="5" h="2" tipo="t" >}}The NULL value{{< /sesion >}}

{{% curiosidad titulo="NULL is not zero or \"empty\"" %}}
`NULL` means "unknown value". That is why `NULL = NULL` is not true but unknown, and that is why SQL uses a **three-valued** logic: true, false and unknown.
{{% /curiosidad %}}

## 5. The NULL value

`NULL` means **"unknown or not applicable value"**. It is not a zero or an empty string: it is the absence of a value.

### 5.1 Three-valued logic

Any comparison with `NULL` gives the result **unknown** (`UNKNOWN`), and `WHERE` only returns the rows whose condition is **true**.

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| T | T | T | T | F |
| T | F | F | T | F |
| T | ? | ? | T | F |
| F | ? | F | ? | T |
| ? | ? | ? | ? | ? |

Practical consequences:

```sql
SELECT COUNT(*) FROM student WHERE group_code = NULL;      -- 0 rows: always!
SELECT COUNT(*) FROM student WHERE group_code IS NULL;     -- 3 rows
SELECT COUNT(*) FROM student WHERE group_code <> '1DAM';   -- 22: the 3 without a group do NOT appear
```

```sql
SELECT student_number, name, surnames
FROM   student
WHERE  group_code IS NULL;
```


| STUDENT_NUMBER | NAME | SURNAMES |
|---|---|---|
| 10451110 | Zoe | Iborra Valero |
| 10451147 | Lucas | Agulló Cerdá |
| 10451184 | Irene | Belda Iborra |

*3 rows*


#### Three-valued logic simulator

Combine `TRUE`, `FALSE` and `UNKNOWN` with `AND`, `OR` and `NOT`, and check which rows `WHERE` keeps.

{{< null-logic >}}

{{< quiz >}}
- q: "`TRUE AND UNKNOWN` is…"
  options: ["`TRUE`", "`FALSE`", "`UNKNOWN`", "Error"]
  answer: 2
  explain: "If one operand is `UNKNOWN` and the other does not decide the result, the result is `UNKNOWN`. On the other hand, `FALSE AND UNKNOWN` is `FALSE`."
- q: "What does `WHERE final_mark NOT IN (5, NULL)` return?"
  options: ["The marks other than 5", "No rows", "Only the rows with a null mark", "Syntax error"]
  answer: 1
  explain: "`x NOT IN (5, NULL)` is equivalent to `x <> 5 AND x <> NULL`; the second part is `UNKNOWN` and the conjunction never reaches `TRUE`. It is a classic trap."
{{< /quiz >}}


### 5.2 Functions for handling nulls

| Function | Returns | Example |
|---|---|---|
| `NVL(expr, value)` | `value` if `expr` is null; otherwise, `expr` | `NVL(email, '(no email)')` |
| `NVL2(expr, if_not_null, if_null)` | One value or another depending on whether `expr` is null | `NVL2(tutor_id, 'Has tutor', 'No tutor')` |
| `COALESCE(e1, e2, ...)` | The first non-null value (standard SQL) | `COALESCE(email, phone, 'no contact')` |
| `NULLIF(a, b)` | `NULL` if a = b; otherwise, a | `NULLIF(hours, 0)` avoids dividing by zero |

```sql
SELECT student_id, name, NVL(email, '(sin correo)') AS email
FROM   student
WHERE  email IS NULL OR phone IS NULL
ORDER  BY student_id;
```


| STUDENT_ID | NAME | EMAIL |
|---|---|---|
| 4 | Paula | paulaferri4@alu.edugest.es |
| 8 | Iván | (sin correo) |
| 10 | Nerea | nereacerda10@alu.edugest.es |
| 16 | Julia | juliaespi16@alu.edugest.es |
| 19 | Alba | (sin correo) |
| 22 | Sofía | sofiaplanelles22@alu.edugest.es |
| 28 | Pablo | pabloamoros28@alu.edugest.es |
| 30 | Zoe | (sin correo) |

*8 rows*


> [!CAUTION]
> Any arithmetic operation with `NULL` gives `NULL`: `final_mark + 1` is `NULL` if there is no mark. And in Oracle, `''` **is** `NULL`. Check it with `SELECT NVL('', 'was null') FROM dual;`.

---

{{< sesion n="7" h="1" tipo="t" >}}Limiting the number of rows{{< /sesion >}}

## 6. Limiting the number of rows

```sql
-- The five best marks (ties broken by enrolment_id)
SELECT enrolment_id, student_id, module_id, final_mark
FROM   enrolment
WHERE  final_mark IS NOT NULL
ORDER  BY final_mark DESC, enrolment_id
FETCH FIRST 5 ROWS ONLY;
```


| ENROLMENT_ID | STUDENT_ID | MODULE_ID | FINAL_MARK |
|---|---|---|---|
| 10143 | 29 | 24 | 10 |
| 10045 | 9 | 10 | 9.75 |
| 10132 | 27 | 23 | 9.75 |
| 10020 | 4 | 5 | 9.5 |
| 10048 | 10 | 8 | 9.25 |

*5 rows*


| Variant | Effect |
|---|---|
| `FETCH FIRST 5 ROWS ONLY` | The first 5 rows |
| `FETCH FIRST 5 ROWS WITH TIES` | The first 5 and any tied with the fifth |
| `OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY` | Rows 11 to 20 (pagination) |
| `FETCH FIRST 10 PERCENT ROWS ONLY` | 10 % of the rows |

> [!NOTE]
> `FETCH FIRST` is standard SQL and has been in Oracle since version 12c. In old code you will see the `ROWNUM` pseudocolumn (`WHERE ROWNUM <= 5`), which is evaluated **before** `ORDER BY` and produces errors if it is not used with a subquery. MySQL and PostgreSQL use `LIMIT 5`.

---

{{< sesion n="8" h="3" tipo="t" >}}Row functions: text, numeric and date{{< /sesion >}}

## 7. Row functions

**Row functions** are applied to each row and return one value per row. They are part of the functions provided by the database management system (RA5.e). **Group functions** (`COUNT`, `SUM`, `AVG`...), which summarise several rows, are studied in UD06.

### 7.1 Text functions

| Function | Example result |
|---|---|
| `UPPER('Bases de Datos')` / `LOWER(...)` | `BASES DE DATOS` / `bases de datos` |
| `INITCAP('marta soler')` | `Marta Soler` |
| `LENGTH('Oracle')` | `6` |
| `SUBSTR('10450037', 1, 4)` | `1045` (from position 1, 4 characters) |
| `INSTR('msoler@edugest.es', '@')` | `7` (position of the first @) |
| `TRIM('  hola  ')`, `LTRIM`, `RTRIM` | `hola` |
| `LPAD('7', 3, '0')` / `RPAD('7', 3, '*')` | `007` / `7**` |
| `REPLACE('1DAM', 'DAM', 'DAW')` | `1DAW` |
| `CONCAT('a', 'b')` | `ab` (only two arguments; `\|\|` is better) |

```sql
-- Username of the teachers' email (what comes before the @)
SELECT name, email, SUBSTR(email, 1, INSTR(email, '@') - 1) AS username
FROM   teacher
WHERE  department_id = 2;
```

| NAME | EMAIL | USERNAME |
|---|---|---|
| Carmen | cortiz@edugest.es | cortiz |
| Sergio | sramos@edugest.es | sramos |

```sql
SELECT UPPER(surnames) || ', ' || name AS student, LENGTH(name) AS letters
FROM   student
WHERE  group_code = '1ASIR'
ORDER  BY surnames;
```

| STUDENT | LETTERS |
|---|---|
| AMORÓS CARBONELL, Pablo | 5 |
| IBORRA TORREGROSA, Diego | 5 |
| PASCUAL BROTONS, Aitana | 6 |
| TOMÁS GUILLEM, Víctor | 6 |
| TOMÁS VIDAL, Álex | 4 |

### 7.2 Numeric functions

| Function | Result |
|---|---|
| `ROUND(7.256, 2)` / `ROUND(7.5)` | `7.26` / `8` |
| `TRUNC(7.256, 1)` / `TRUNC(7.9)` | `7.2` / `7` |
| `CEIL(4.1)` / `FLOOR(4.9)` | `5` / `4` |
| `MOD(17, 5)` | `2` (remainder) |
| `ABS(-3)`, `POWER(2, 10)`, `SQRT(81)` | `3`, `1024`, `9` |

```sql
-- Marks rounded to a whole number, as they appear on the report card
SELECT enrolment_id, final_mark, ROUND(final_mark) AS report_mark, TRUNC(final_mark) AS truncated_mark
FROM   enrolment
WHERE  student_id = 1
ORDER  BY enrolment_id;
```

| ENROLMENT_ID | FINAL_MARK | REPORT_MARK | TRUNCATED_MARK |
|---|---|---|---|
| 10001 | 8.75 | 9 | 8 |
| 10002 | 4.75 | 5 | 4 |
| 10003 | 7.25 | 7 | 7 |
| 10004 | 4.75 | 5 | 4 |
| 10005 | 6.75 | 7 | 6 |

> [!WARNING]
> Look at enrolment 10002: with `ROUND`, a 4.75 appears as **5** on the report card, but the module is **failed**. Decisions (pass or fail) are always taken on the **real value**, never on the formatted value.

### 7.3 Date functions

In Oracle, subtracting two dates gives the number of **days** between them, and adding a number to a date adds days.

| Function | Result |
|---|---|
| `SYSDATE` / `SYSTIMESTAMP` | Current date and time of the server |
| `ADD_MONTHS(DATE '2026-01-31', 1)` | `28/02/2026` |
| `MONTHS_BETWEEN(date1, date2)` | Months between two dates (with decimals) |
| `EXTRACT(YEAR FROM date_expr)` | The year (also `MONTH`, `DAY`) |
| `TRUNC(SYSDATE)` | Today's date at 00:00:00 |
| `LAST_DAY(DATE '2026-02-10')` | `28/02/2026` |
| `NEXT_DAY(DATE '2026-10-06', 'LUNES')` | The following Monday (the name depends on the session language; `'MONDAY'` in an English session) |

```sql
-- Age of the 2DAW students on 6 October 2026
SELECT student_id, name, birth_date,
       TRUNC(MONTHS_BETWEEN(DATE '2026-10-06', birth_date) / 12) AS age
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY birth_date;
```

| STUDENT_ID | NAME | BIRTH_DATE | AGE |
|---|---|---|---|
| 23 | Sara | 07/08/2000 | 26 |
| 20 | Mateo | 09/04/2003 | 23 |
| 22 | Sofía | 13/07/2004 | 22 |
| 24 | Nicolás | 11/05/2005 | 21 |
| 21 | Elena | 21/06/2005 | 21 |

> [!TIP]
> In a real application `SYSDATE` would be used instead of `DATE '2026-10-06'`. Here the date is fixed so the result does not change depending on the day you run the query. **Date literals** `DATE 'YYYY-MM-DD'` are standard SQL and do not depend on the session settings: always use them instead of strings such as `'15/09/2025'`.

**Comparing dates that have a time.** As `DATE` stores the time, to find "what happened on the 15th" compare with a half-open interval:

```sql
SELECT * FROM enrolment
WHERE  enrolment_date >= DATE '2025-09-15'
AND    enrolment_date <  DATE '2025-09-16';
```

{{< sesion n="9" h="2" tipo="t" >}}Conversion, CASE and regular expressions{{< /sesion >}}

### 7.4 Conversion functions

| Function | Use | Example | Result |
|---|---|---|---|
| `TO_CHAR(date, format)` | Date → text | `TO_CHAR(DATE '2026-10-06', 'DD/MM/YYYY')` | `06/10/2026` |
| | | `TO_CHAR(DATE '2026-10-06', 'fmDay, DD "de" Month', 'NLS_DATE_LANGUAGE=SPANISH')` | `Martes, 6 de Octubre` |
| `TO_CHAR(number, format)` | Number → text | `TO_CHAR(1520.5, '9G990D00')` | `1,520.50` (depending on NLS) |
| `TO_DATE(text, format)` | Text → date | `TO_DATE('15/09/2025', 'DD/MM/YYYY')` | date |
| `TO_NUMBER(text)` | Text → number | `TO_NUMBER('42')` | `42` |

Most common date format elements: `DD` (day), `MM` (month), `MON`/`MONTH` (month name), `YYYY` (year), `HH24` (hour), `MI` (minutes), `SS` (seconds), `D` (day of the week), `Q` (quarter).

```sql
SELECT name, surnames,
       TO_CHAR(start_date, 'DD/MM/YYYY') AS joined,
       EXTRACT(YEAR FROM DATE '2026-10-06') - EXTRACT(YEAR FROM start_date) AS approx_years
FROM   teacher
WHERE  start_date < DATE '2015-01-01'
ORDER  BY start_date;
```

| NAME | SURNAMES | JOINED | APPROX_YEARS |
|---|---|---|---|
| Marta | Soler Ivars | 01/09/2009 | 17 |
| Carmen | Ortiz Llorca | 01/09/2010 | 16 |
| Javier | Pastor Gil | 01/09/2012 | 14 |

> [!WARNING]
> Avoid **implicit conversions**: `WHERE start_date < '01/01/2015'` works or fails depending on each session's `NLS_DATE_FORMAT`, and `WHERE student_number = 10450037` (without quotes) forces Oracle to convert **every** row of the column, which prevents it from using its index.

### 7.5 Conditional functions: CASE and DECODE

`CASE` is standard SQL and lets you choose a value depending on conditions.

```sql
SELECT enrolment_id, module_id, final_mark,
       CASE                                                -- Spanish grading scale
           WHEN final_mark IS NULL THEN 'Sin calificar'    -- not yet marked
           WHEN final_mark < 5     THEN 'Insuficiente'     -- fail
           WHEN final_mark < 6     THEN 'Suficiente'       -- pass
           WHEN final_mark < 7     THEN 'Bien'             -- good
           WHEN final_mark < 9     THEN 'Notable'          -- very good
           ELSE                         'Sobresaliente'    -- excellent
       END AS grade
FROM   enrolment
WHERE  student_id = 1
ORDER  BY module_id;
```


| ENROLMENT_ID | MODULE_ID | FINAL_MARK | GRADE |
|---|---|---|---|
| 10001 | 1 | 8.75 | Notable |
| 10002 | 2 | 4.75 | Insuficiente |
| 10003 | 3 | 7.25 | Notable |
| 10004 | 4 | 4.75 | Insuficiente |
| 10005 | 5 | 6.75 | Bien |

*5 rows*


The conditions are evaluated **in order** and the first one that is met is used. That is why `final_mark < 6` is enough in the second branch: if it were less than 5, it would already have stopped at the first.

**Simple CASE** (compares an expression with values) and its Oracle-specific equivalent, `DECODE`:

```sql
SELECT group_code,
       CASE shift WHEN 'M' THEN 'Mañana' WHEN 'T' THEN 'Tarde' END AS shift,   -- morning / afternoon
       DECODE(shift, 'M', 'Mañana', 'T', 'Tarde', 'Desconocido') AS shift_decode
FROM   student_group
ORDER  BY group_code;
```


| GROUP_CODE | SHIFT | SHIFT_DECODE |
|---|---|---|
| 1ASIR | Mañana | Mañana |
| 1DAM | Mañana | Mañana |
| 1DAW | Tarde | Tarde |
| 2ASIR | Mañana | Mañana |
| 2DAM | Mañana | Mañana |
| 2DAW | Tarde | Tarde |

*6 rows*


### 7.6 Regular expressions

Oracle includes regular expression functions for searches more powerful than `LIKE`: `REGEXP_LIKE`, `REGEXP_SUBSTR`, `REGEXP_REPLACE`, `REGEXP_INSTR`, `REGEXP_COUNT`.

```sql
-- Teachers whose ID card starts with 2 and ends in C or E
SELECT name, id_card FROM teacher WHERE REGEXP_LIKE(id_card, '^2[0-9]{7}[CE]$') ORDER BY name;
```

| NAME | ID_CARD |
|---|---|
| Carmen | 21369874E |
| Marta | 21456789C |

---

## 8. Common mistakes

| Mistake | Example | Correction |
|---|---|---|
| Comparing with `= NULL` | `WHERE email = NULL` | `WHERE email IS NULL` |
| Using a `SELECT` alias in the `WHERE` | `WHERE age > 20` | Repeat the expression or use a subquery (UD06) |
| Double quotes for text | `WHERE shift = "M"` | Text goes in **single** quotes; double quotes are for identifiers (ORA-00904) |
| Forgetting brackets when mixing `AND` and `OR` | `a AND b OR c` | `a AND (b OR c)` |
| Relying on the order without `ORDER BY` | — | Always sort when the order matters |
| Comparing dates with text | `date_col > '01/09/2025'` | `date_col > DATE '2025-09-01'` |
| `BETWEEN` with dates that have a time | `BETWEEN DATE '2025-09-15' AND DATE '2025-09-15'` | Half-open interval `>=` and `<` |

## 9. Good practice

- Write reserved words in capitals and align the clauses: the query is easier to read.
- Name the columns explicitly; use `*` only for exploring.
- Use clear aliases for calculated expressions.
- Use `DATE 'YYYY-MM-DD'` literals and avoid implicit conversions.
- Comment the queries you hand in: what question they answer and what decisions you have taken.

---

{{< tarjetas titulo="Revise the UD06 terms" >}}
- t: "Projection"
  d: "Choosing columns: the SELECT list."
- t: "Selection"
  d: "Choosing rows: the WHERE condition."
- t: "Alias"
  d: "Alternative name for a column or a table in the query."
- t: "DISTINCT"
  d: "Removes duplicate rows from the result."
- t: "LIKE"
  d: "Compares with a pattern: % (any text) and _ (one character)."
- t: "IS NULL"
  d: "The only correct way to check whether a value is null."
{{< /tarjetas >}}

## 10. Summary

- `SELECT` chooses columns (**projection**), `WHERE` filters rows (**selection**) and `ORDER BY` sorts.
- The DBMS evaluates `FROM` → `WHERE` → `SELECT` → `ORDER BY`.
- `NULL` introduces a three-valued logic: it is compared with `IS NULL` and handled with `NVL`, `COALESCE` or `NVL2`.
- `FETCH FIRST n ROWS ONLY` limits the number of rows.
- Oracle provides text, numeric, date, conversion and conditional functions (`CASE`, `DECODE`).

---

## 11. Self-assessment

{{< quiz >}}
- q: "Which clause removes duplicate rows from the result?"
  options: ["UNIQUE", "DISTINCT", "GROUP BY", "ORDER BY"]
  answer: 1
  explain: "`SELECT DISTINCT` removes repeated rows from the result, taking into account all the selected columns."
- q: "The STUDENT table has 32 rows; 3 have `group_code` set to NULL and 7 are in 1DAM. How many rows does `WHERE group_code <> '1DAM'` return?"
  options: ["25", "22", "32", "29"]
  answer: 1
  explain: "For the 3 rows with NULL the comparison is unknown and they are not returned: 32 − 7 − 3 = **22**."
- q: "Which LIKE pattern finds the first-year groups ('1DAM', '1DAW', '1ASIR')?"
  options: ["'1_'", "'%1'", "'1%'", "'_1%'"]
  answer: 2
  explain: "`'1%'`: starts with 1 followed by any sequence. `'1_'` would only match two-character codes."
- q: "Why does `SELECT hours*2 AS double_hours FROM module WHERE double_hours > 300` fail?"
  options: ["Because you cannot multiply in the SELECT", "Because WHERE is evaluated before SELECT and the alias does not exist yet", "Because ORDER BY is missing", "Because aliases must go in quotes"]
  answer: 1
  explain: "The logical order is FROM → WHERE → SELECT. In WHERE you have to repeat the expression: `WHERE hours*2 > 300`."
- q: "What does `NVL2(email, 'Yes', 'No')` return for a student without an email?"
  options: ["NULL", "'Yes'", "'No'", "An error"]
  answer: 2
  explain: "NVL2 returns the second argument if the expression is **not** null and the third if it is null."
- q: "What does `ROUND(4.75)` return and what does `TRUNC(4.75)` return?"
  options: ["5 and 4", "4 and 5", "5 and 5", "4.8 and 4.7"]
  answer: 0
  explain: "ROUND rounds to the nearest whole number; TRUNC removes the decimals without rounding."
- q: "What is the most reliable way to filter the enrolments of 15 September 2025 if the column is DATE?"
  options: ["`enrolment_date = '15/09/2025'`", "`enrolment_date = DATE '2025-09-15'`", "`enrolment_date >= DATE '2025-09-15' AND enrolment_date < DATE '2025-09-16'`", "`enrolment_date LIKE '15/09/2025%'`"]
  answer: 2
  explain: "DATE includes the time. The half-open interval includes any time on that day and does not depend on the session settings."
- q: "In a CASE with several WHEN branches that are true at the same time, which one is used?"
  options: ["The last one", "The first one that is met", "All of them, concatenated", "An error occurs"]
  answer: 1
  explain: "The conditions are evaluated in order and CASE returns the result of the **first** true branch."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · SELECT, WHERE and ORDER BY

{{< quiz >}}
- q: "What does `SELECT name, surnames FROM student;` return?"
  options: ["All the columns of `student`", "Only the `name` and `surnames` columns of all the rows", "Only the first row", "An error: `WHERE` is missing"]
  answer: 1
  explain: "Choosing columns is **projection**; `WHERE` is optional and is used to **select** rows."
- q: "Which query returns the students born from 2005 onwards (inclusive)?"
  options: ["`WHERE birth_date >= DATE '2005-01-01'`", "`WHERE birth_date = 2005`", "`WHERE birth_date LIKE 2005`", "`HAVING birth_date > 2005`"]
  answer: 0
  explain: "In Oracle it is best to compare dates with `DATE 'YYYY-MM-DD'` or `TO_DATE`, not with numbers or ambiguous strings."
- q: "What does `WHERE name LIKE 'A%'` do?"
  options: ["Filters names that start with A", "Filters names that end in A", "Filters one-letter names", "Gives an error"]
  answer: 0
  explain: "`%` stands for any sequence of characters and `_` for exactly one. `LIKE` is case-sensitive in Oracle."
- q: "How do you sort by mark from highest to lowest and, in a tie, by surnames?"
  options: ["`ORDER BY mark DESC, surnames`", "`ORDER BY mark, surnames DESC`", "`SORT BY mark DESC`", "`GROUP BY mark, surnames`"]
  answer: 0
  explain: "`ASC` is the default. Criteria can be chained, separated by commas."
- q: "`SELECT * FROM student WHERE phone = NULL;` returns…"
  options: ["The students without a phone", "No rows, because nothing is equal to NULL", "All the students", "Syntax error"]
  answer: 1
  explain: "To check for nulls you must use `IS NULL` or `IS NOT NULL`: comparison with `=` gives *unknown*."
- q: "How do you limit the result to 5 rows in Oracle 12c or later?"
  options: ["`LIMIT 5`", "`FETCH FIRST 5 ROWS ONLY`", "`TOP 5`", "`SHOW 5`"]
  answer: 1
  explain: "`LIMIT` belongs to MySQL/PostgreSQL and `TOP` to SQL Server. In Oracle `ROWNUM` was also used."
{{< /quiz >}}

#### Test B · Functions, nulls and common mistakes

{{< quiz >}}
- q: "What does `SELECT UPPER('hola') FROM dual;` return?"
  options: ["hola", "HOLA", "Hola", "An error"]
  answer: 1
  explain: "`DUAL` is a one-row table used to evaluate expressions in Oracle."
- q: "Which function replaces a null with a default value?"
  options: ["`NVL(column, 0)`", "`ISNULL(column)`", "`IFNULL`", "`DEFAULT(column)`"]
  answer: 0
  explain: "`NVL` is Oracle-specific; `COALESCE(a, b, c)` is standard and accepts more than two arguments."
- q: "What does `SELECT 10 + NULL FROM dual;` return?"
  options: ["10", "0", "NULL", "Error"]
  answer: 2
  explain: "Any arithmetic operation with NULL gives NULL."
- q: "How do you concatenate two strings in Oracle?"
  options: ["`name + surnames`", "`name || ' ' || surnames`", "`CONCAT(name, ' ', surnames)`", "`name & surnames`"]
  answer: 1
  explain: "`||` is the standard operator. Oracle's `CONCAT` only accepts two arguments."
- q: "Why is using `SELECT *` in an application usually bad practice?"
  options: ["Because it does not work", "Because it brings unnecessary columns and the result changes if the table changes", "Because it is faster", "Because Oracle forbids it"]
  answer: 1
  explain: "Listing the columns makes the code clearer, more stable and more efficient."
- q: "`WHERE mark > 5 OR mark < 3 AND repeater = 'S'` is evaluated as…"
  options: ["`(mark > 5 OR mark < 3) AND repeater = 'S'`", "`mark > 5 OR (mark < 3 AND repeater = 'S')`", "From left to right with no priority", "Gives an error"]
  answer: 1
  explain: "`AND` has higher priority than `OR`. If in doubt, use brackets."
{{< /quiz >}}

## References

- [Oracle AI Database 26ai: SQL Language Reference, *SELECT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html).
- [Oracle AI Database 26ai: SQL Language Reference, *Single-Row Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Single-Row-Functions.html).
- [Oracle AI Database 26ai: *Format Models*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Format-Models.html).
