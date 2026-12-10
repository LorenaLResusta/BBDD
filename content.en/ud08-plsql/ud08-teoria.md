---
title: "Database programming with PL/SQL"
weight: 1
bookToc: true
---

# UD08 · Database programming with PL/SQL

## Unit summary

Until now, the logic of our tasks lived **outside** the database: in a `.sql` script that we ran by hand or in the application that queries Oracle. That works as long as the task is a sequence of statements. It stops working when we need to **decide** (does the student have enough absences to lose continuous assessment?), **repeat** (go through all the students in a group), **react to an error** (what do I do if the module does not exist?) or **guarantee a rule** that nobody can bypass, including the ones we called in UD03 *constraints that the logical model cannot express*.

The solution is to program **inside the server**. For this, Oracle includes the **PL/SQL** language (*Procedural Language / SQL*): SQL plus variables, conditions, loops, cursors and exceptions, organised in **blocks**. With it we build objects that are stored in the database itself: **functions**, **procedures**, **packages** and **triggers**, and with the `DBMS_SCHEDULER` scheduler they run on their own at the time we specify.

The unit moves forward in five steps: first, the ways of automating tasks and the tools we work with (§1 and §2); then the language (blocks, variables, flow control, DBMS functions and cursors, §3 to §7); next, stored subprograms and error handling (§8 to §10); then triggers, with mark auditing, the integrity that constraints cannot reach and the famous **mutating table** error (§11); and finally scheduled jobs, packages and the comparison with other DBMSs (§12 to §14).

All the examples run on the **EDUGEST** reference schema with the [project scripts](/guia/proyecto-edugest#4-downloadable-scripts) loaded (32 students, 143 enrolments, 46 absences) and use the syntax of **Oracle AI Database 26ai Free**. Each example shows the output you should get. When something is specific to a particular DBMS, it is marked with a label or a note.

{{< ra "RA5:a,b,c,d,e,f,g,h,i,j" "RA4:d,h" "RA6:h" >}}

### Learning objectives

By the end of this unit you will be able to:

- Distinguish a query, a script, an anonymous block, a function, a procedure, a package, a trigger and a scheduled job, and choose the right form of automation for each need (RA5.a).
- Edit and run scripts with SQL Developer, SQLcl or SQL\*Plus, using substitution variables and the output of `DBMS_OUTPUT` (RA5.b, RA5.c).
- Write PL/SQL blocks with variables, constants and `%TYPE` and `%ROWTYPE` types, and distinguish the client's substitution variables from the server's PL/SQL variables.
- Apply flow control structures (`IF`, `CASE`, `LOOP`, `WHILE`, `FOR`) and the DBMS's built-in functions (RA5.e, RA5.g).
- Go through sets of rows with implicit, explicit, `FOR` loop and parameterised cursors (RA5.i).
- Define user functions and procedures with `IN`, `OUT` and `IN OUT` parameters (RA5.f).
- Handle errors with predefined and user-defined exceptions, `PRAGMA EXCEPTION_INIT` and `RAISE_APPLICATION_ERROR` (RA5.j).
- Implement with triggers the auditing of changes and the integrity rules that the logical model cannot declare, and solve the mutating table error with a compound trigger (RA5.h, RA4.h, RA6.h).
- Schedule periodic jobs with `DBMS_SCHEDULER`, group subprograms into packages and recognise the equivalents in MySQL/MariaDB, PostgreSQL and SQL Server (RA5.a, RA5.d, RA4.d).

### Schedule

The unit takes **35 classroom hours** (11 of theory and 24 of practice). It is the unit with the most code in the course and one of the **priority** units: it is worth writing the code by hand and recompiling it, not copying and pasting it. The final part of the unit (20 hours) is taught in **June**, after the work placement (Formación en Empresa).

{{< sesiones unidad="UD08" horas="35" >}}
items:
  - {h: 2, tipo: T, t: "Ways of automating, tools, block structure, variables, types and `DBMS_OUTPUT`", ref: "§1 to §4"}
  - {h: 2, tipo: P, t: "First blocks: a student's record", ref: "Practical 8.1"}
  - {h: 2, tipo: T, t: "Flow control, DBMS functions, cursors and user functions", ref: "§5 to §8 · block lab"}
  - {h: 3, tipo: P, t: "EduGest function library", ref: "Practical 8.2"}
  - {h: 1, tipo: T, t: "Exceptions and stored procedures", ref: "§9 and §10"}
  - {h: 3, tipo: P, t: "Enrolment with exceptions and report cards with cursors", ref: "Practicals 8.3 and 8.4"}
  - {h: 2, tipo: T, t: "Triggers, scheduled jobs with `DBMS_SCHEDULER` and packages", ref: "§11 to §14 · trigger simulator"}
  - {h: 3, tipo: P, t: "Integrity and audit triggers", ref: "Practical 8.5"}
  - {h: 2, tipo: P, t: "Scheduled jobs", ref: "Practical 8.7"}
  - {h: 3, tipo: P, t: "Challenge: the mutating table", ref: "Practical 8.6"}
  - {h: 3, tipo: P, t: "Challenge: the school office package", ref: "Practical 8.8"}
  - {h: 1, tipo: T, t: "Common mistakes and good practices in PL/SQL", ref: "§15 and §16"}
  - {h: 2, tipo: P, t: "Server-side logic for EduGest", ref: "EduGest project · UD08"}
  - {h: 1, tipo: T, t: "Advanced triggers and the mutating table", ref: "§11"}
  - {h: 1, tipo: T, t: "Packages and scheduled jobs", ref: "§12 and §13"}
  - {h: 1, tipo: T, t: "Comparison with other DBMSs", ref: "§14"}
  - {h: 3, tipo: E, t: "Test and review of the 3rd assessment", ref: ""}
autonomo:
  - "Extensions of practicals 8.1 to 8.8 and self-assessment"
{{< /sesiones >}}

> [!IMPORTANT]
> Always work connected as `EDUGEST` and with output enabled (`SET SERVEROUTPUT ON`). All the code in this unit is tested with a fixed method:
>
> 1. **Predict** what it should display or return before running it.
> 2. Run it and compare with the output shown in the notes.
> 3. If it fails, read the error **from top to bottom**: the first message (`PLS-` at compile time, `ORA-` at run time) is the cause; the following ones only say where it happened.
> 4. Save each subprogram in its own `.sql` file ending in `/`: that way it can be recompiled and versioned.

---

{{< sesion n="1" h="1" tipo="t" >}}Ways of automating, tools, blocks and variables{{< /sesion >}}

## 1. Programming inside the server

### 1.1 What problem it solves

SQL is a **declarative** language: you say *what* you want, not *how* to get it. It is excellent for querying and modifying sets of rows, but it has no variables, no conditions, no loops and no way of reacting to an error. As soon as a task needs any of those things, there are two options: take the data out to an application and program the logic there, or **program it inside the database**.

Think about enrolling a student in EduGest. Before inserting the row we must check that the student exists and has a group, that the module belongs to their programme, that they are not already enrolled that year and that they have not used up their four attempts. That is four queries, three decisions and one `INSERT`, and those rules must **always** be met, whether the enrolment comes from the web application, from a school office script or from a graphical tool.

UD03 already identified the EduGest business rules that the logical model cannot express. This unit implements them:

| Code | Business rule | Why a declarative constraint is not enough | Where it is implemented |
|---|---|---|---|
| R1 | The head of a department belongs to that department | It compares a row of `DEPARTMENT` with one of `TEACHER` | Trigger (§11.3) |
| R2 | A student only enrols in modules of their group's programme, up to 4 attempts | It involves `STUDENT`, `STUDENT_GROUP`, `MODULE` and `ENROLMENT` | Enrolment procedure (§10.5) |
| R3 | There are no absences before the enrolment date | It compares two tables | Trigger (practical 8.5) |
| R4 | A teacher does not exceed 20 teaching hours per week | It is a **sum** over several rows | Compound trigger (practical 8.6) |
| R5 | A group does not exceed 30 students | It is a **count** over several rows | Compound trigger (§11.6) |
| R6 | The mark goes in multiples of 0.25 | It is a **single-row** rule | `CHECK` (UD05): it does not need PL/SQL |

> [!NOTE]
> Rule R6 is in the table on purpose: **not everything is solved with a trigger**. If a declarative constraint (`CHECK`, `UNIQUE`, foreign key) can express the rule, it is always preferable: it is faster, clearer and the optimiser knows about it.

### 1.2 Ways of automating tasks

Criterion RA5.a asks us to identify the ways of automating a task in a DBMS. In Oracle they are these:

| Form | What it is | When it runs | Example in EduGest |
|---|---|---|---|
| **Script** | Text file with SQL statements and client commands | When someone launches it (`@file.sql`) | `edugest_01_schema.sql` |
| **Anonymous block** | Unnamed PL/SQL block that the client sends to the server | When the client sends it; it is not stored | A one-off check calculation |
| **Stored function** | Named subprogram that **returns a value** | When it is invoked from SQL or PL/SQL | `fn_grade` |
| **Stored procedure** | Named subprogram that **performs an action** | When it is invoked (`EXEC`, `CALL`, another block) | `pr_enrol` |
| **Package** | Group of subprograms, constants and variables | When one of its elements is invoked | `pkg_admin_office` |
| **Trigger** | PL/SQL block associated with an **event** | **Automatically** when the event occurs (an `UPDATE`, a `CREATE`, a login) | `trg_mark_audit` |
| **Scheduled job** | Execution of a subprogram or block according to a calendar | At the specified time, with no human intervention | `JOB_NIGHTLY_SUMMARY` |

Outside the server there are other ways of automating, which are also valid: the operating system's task scheduler (`cron`, Windows Task Scheduler) launching SQLcl, or the application itself. The difference is **where the logic lives**: inside, it travels with the database and is protected by its privileges; outside, it depends on another system.

### 1.3 Query, script, block, function, procedure, package and trigger

This is the most common confusion when starting out. This table separates them by their properties:

| | Query | Script | Anonymous block | Function | Procedure | Package | Trigger |
|---|---|---|---|---|---|---|---|
| **Content** | One SQL statement | Several statements and client commands | One PL/SQL block | One PL/SQL block with `RETURN` | One PL/SQL block | Specification + body | One PL/SQL block + event |
| **Is it stored in the DB?** | No (except as a view) | No: it lives in a file | No | **Yes** | **Yes** | **Yes** | **Yes** |
| **Does it have a name?** | No | The file name | No | Yes | Yes | Yes | Yes |
| **Who runs it?** | The client | The client | The client | Whoever calls it | Whoever calls it | Whoever calls it | **Oracle itself** |
| **Does it return a value?** | A set of rows | No | No | **One value** | No (it uses `OUT` parameters) | Depends on the element | No |
| **Can it be used inside a `SELECT`?** | As a subquery | No | No | **Yes** | No | Its functions, yes | No |
| **Compiled** | On every execution | On every execution | On every execution | **Once**, when created | **Once** | **Once** | **Once** |

Three ideas to take away from the table:

1. **What is stored in the database is compiled only once** and run many times. A script or an anonymous block is parsed every time it is sent.
2. **A function returns a value and can be used in a query; a procedure does something.** If you need to call it from a `SELECT`, it is a function.
3. **Nobody calls a trigger:** it runs when its event occurs. That is why triggers must be written very carefully.

### 1.4 Client or server: where to put the logic

Every time an application sends a SQL statement there is a **round trip** over the network. If enrolling a student in five modules is programmed in the application, that means dozens of trips; if it is programmed in a stored procedure, it is **one** call.

```text
 Logic in the application                      Logic in the server
 ────────────────────────                      ───────────────────
 App ──SELECT student─────────► Oracle         App ──pr_enrol(1, 2, '2026-27')────────► Oracle
 App ◄─────────────rows───────  Oracle                                                  │ validates
 App ──SELECT module──────────► Oracle                                                  │ calculates
 App ◄─────────────rows───────  Oracle                                                  │ inserts
 App ──INSERT enrolment───────► Oracle         App ◄──────────────────────OK / error─────┘
 App ◄──────────────rows──────  Oracle
 (at least 3 trips)                            (1 trip)
```

| In favour of programming in the server | Against |
|---|---|
| **Less network traffic**: one call instead of many | **Portability**: PL/SQL only works in Oracle; changing DBMS means rewriting |
| **A single implementation** of the rule, valid for all applications | Harder to **test, debug and version** than application code |
| **Security**: you can grant `EXECUTE` on a procedure without giving access to the tables | It uses **server CPU**, which is the most expensive resource to scale |
| **Integrity**: the rule cannot be bypassed by inserting some other way | The logic ends up **split** between the database and the application |
| **Performance**: the code is already compiled and the SQL statements already parsed | A badly designed trigger is **hidden logic** that surprises everyone |

> [!TIP]
> Rule of thumb: put in the server whatever protects the **integrity** of the data and whatever is an **atomic business operation** (enrol, promote, cancel). Leave in the application the presentation, the user flows and everything that does not affect the correctness of the data.

### 1.5 What PL/SQL is

**PL/SQL** is Oracle's procedural extension of SQL. A PL/SQL program is sent to the server and run by the **PL/SQL engine**, which handles the procedural instructions (assignments, conditions, loops) and passes the SQL statements it finds (`SELECT`, `INSERT`, `UPDATE`...) to the **SQL engine**.

```text
       Client (SQL Developer, SQLcl, application)
                       │  PL/SQL block
                       ▼
        ┌─────────────────────────────────┐
        │          ORACLE SERVER          │
        │   PL/SQL engine ──statements──► SQL engine ──► Data
        │   (variables, IF, loops,       │  (SELECT, INSERT...)
        │    exceptions)  ◄──result──────┘
        └─────────────────────────────────┘
```

Each step from one engine to the other (*context switch*) has a small but measurable cost. That is why, when a task can be written as **a single SQL statement**, that is almost always the best version (§7.7).

{{< sgbd "Oracle 26ai" >}}

PL/SQL is specific to Oracle. Each DBMS has its own language: PostgreSQL uses **PL/pgSQL**, MySQL and MariaDB use the **SQL/PSM** stored routine language, and SQL Server uses **Transact-SQL (T-SQL)**. The concepts (variables, conditions, loops, cursors, exceptions, triggers) are the same; the syntax changes. Section 14 compares them.

---

## 2. Tools and running scripts

### 2.1 Tools for editing scripts

Criterion RA5.c asks us to identify the tools available. A PL/SQL script is text: it can be written in any editor, but specialised tools provide syntax highlighting, direct execution and access to the data dictionary.

| Tool | Type | What it provides | When to use it |
|---|---|---|---|
| **Oracle SQL Developer** | Graphical, free | Editor with autocompletion, object tree, PL/SQL debugger, *DBMS Output* panel | Day-to-day development and debugging |
| **SQL Developer extension for VS Code** | Graphical (VS Code extension) | The same inside the editor you already work with, with built-in version control | If the rest of the project is edited in VS Code |
| **SQLcl** (`sql`) | Command line | A modern SQL\*Plus: history, autocompletion, result formatting (`SET SQLFORMAT`) | Automation and remote work |
| **SQL\*Plus** (`sqlplus`) | Command line | The classic tool, present in every installation | Servers where this is all there is |
| **Text editor + Git** | Text | Versioned, reviewable scripts | Always: **the script in Git is the source of truth** |

> [!NOTE]
> In the *Oracle AI Database 26ai Free* container, the service that students connect to is `FREEPDB1`: `sql edugest@localhost:1521/FREEPDB1`.

### 2.2 Methods for running scripts

Criterion RA5.b asks us to recognise the methods for running scripts. A script can be run in several ways:

| Method | Where | What it does |
|---|---|---|
| `@path/file.sql` | SQLcl, SQL\*Plus | Runs the script. The path is relative to the current directory |
| `@@file.sql` | SQLcl, SQL\*Plus | Runs the script **relative to the script that calls it**: useful in a master script that invokes others |
| `START file.sql` | SQLcl, SQL\*Plus | Synonym of `@` |
| `sql edugest@service @file.sql` | Terminal | Connects and runs the script in *batch* mode (no interaction) |
| `F5` (*Run Script*) | SQL Developer | Runs the **whole** script as it is; `Ctrl+Enter` runs only the statement under the cursor |
| Scheduled job | `DBMS_SCHEDULER` | Runs a procedure or block at the specified time (§12) |

A script can receive **positional parameters** (`&1`, `&2`...), which are replaced by the client before anything is sent to the server:

```sql
-- group_report.sql · Usage: @group_report.sql 2DAW
SET VERIFY OFF
WHENEVER SQLERROR EXIT FAILURE ROLLBACK
SPOOL group_report_&1..txt

SELECT student_number, surnames, name
FROM   student
WHERE  group_code = '&1'
ORDER  BY surnames;

SPOOL OFF
```

{{< sgbd "Oracle 26ai" >}}

Running `@group_report.sql 2DAW` creates the file `group_report_2DAW.txt` (the second dot in `&1..txt` is the literal one; the first one ends the variable name) containing:

| STUDENT_NUMBER | SURNAMES | NAME |
|---|---|---|
| 10450851 | Amorós Guillem | Sara |
| 10450777 | Carbonell Soriano | Elena |
| 10450814 | Planelles Marco | Sofía |
| 10450740 | Sala Brotons | Mateo |
| 10450888 | Verdú Castelló | Nicolás |

*5 rows*

The commands in a script are of two kinds that should not be confused:

| Kind | Examples | Who understands them |
|---|---|---|
| **SQL statements and PL/SQL blocks** | `SELECT`, `INSERT`, `CREATE TABLE`, `BEGIN ... END;` | The Oracle **server** |
| **Client commands** | `SET SERVEROUTPUT ON`, `SET VERIFY OFF`, `SPOOL`, `DEFINE`, `ACCEPT`, `WHENEVER`, `@` | Only **SQLcl and SQL\*Plus** (SQL Developer understands most of them). The server does not know them |

### 2.3 How each thing is terminated: `;` and `/`

The client needs to know where each statement ends in order to send it to the server. The rule is simple, but it causes many beginner mistakes:

| What you write | Terminator | Reason |
|---|---|---|
| SQL statement (`SELECT`, `UPDATE`...) | `;` | The semicolon belongs to the client: it tells it "send this" |
| Client command (`SET`, `SPOOL`...) | Nothing (end of line) | It is not SQL |
| Anonymous PL/SQL block, `CREATE PROCEDURE`, `CREATE FUNCTION`, `CREATE TRIGGER`, `CREATE PACKAGE` | `;` **and** `/` on a line of its own | Inside the block there are many `;`, so `;` no longer tells where it ends. The `/` says "the block ends here, send it" |

```sql
BEGIN
    DBMS_OUTPUT.PUT_LINE('Hello');  -- this ; closes the PL/SQL instruction
END;                                 -- this ; closes the block
/                                    -- this / sends it to the server
```

> [!WARNING]
> If you forget the `/`, SQLcl keeps waiting without running anything (sometimes it shows a line number, `2  3  4...`). If you write an extra one, you run the last block **again**. A repeated `CREATE OR REPLACE` is harmless; a block with an `INSERT` is not.

### 2.4 Server output: `DBMS_OUTPUT`

PL/SQL has no `PRINT` instruction. The `DBMS_OUTPUT` package writes text to a **server buffer**, and it is the client that dumps it to the screen when the block finishes, **if it has been asked to**:

```sql
SET SERVEROUTPUT ON
```

| Element | What it does |
|---|---|
| `SET SERVEROUTPUT ON` | Asks the client to display the buffer when each block finishes. Without this command the block works, but **nothing is shown** |
| `SET SERVEROUTPUT ON SIZE UNLIMITED` | The same, with no limit on the buffer size |
| `DBMS_OUTPUT.PUT_LINE(text)` | Adds a line to the buffer |
| `DBMS_OUTPUT.PUT(text)` and `NEW_LINE` | Add text without a line break, and the line break, respectively |

In SQL Developer, as well as `SET SERVEROUTPUT ON`, the *View → DBMS Output* panel must be open and the connection enabled with the **+** button.

> [!WARNING]
> `DBMS_OUTPUT` is a **debugging and practice** tool, not a production mechanism: the text only exists while the execution lasts, it is shown at the end (not while the block is working), and a procedure run from an application or a scheduled job has nobody in front of it to read it. To keep a record you must write to a **log table** (practical 8.7).

### 2.5 Compilation errors

A procedure, function or trigger is **compiled when it is created**. If there are errors, Oracle still creates it but in `INVALID` status and warns with `Warning: Procedure created with compilation errors.` Compilation errors start with `PLS-`:

```sql
SHOW ERRORS
-- or, from any client:
SELECT line, position, text
FROM   user_errors
WHERE  name = 'FN_AGE'
ORDER  BY sequence;
```

| Message | Usual cause |
|---|---|
| `PLS-00103: Encountered the symbol "..." when expecting one of the following` | Syntax error: a forgotten `;`, an unclosed `END IF`, an extra comma |
| `PLS-00201: identifier 'X' must be declared` | Misspelt name, undeclared variable, or missing privilege on the object |
| `PLS-00302: component 'X' must be declared` | A column or field that does not exist is used (`r_student.phon`) |
| `PLS-00306: wrong number or types of arguments in call to 'X'` | Call with more, fewer or different parameters from those declared |
| `PLS-00428: an INTO clause is expected in this SELECT statement` | A `SELECT` inside a block without `INTO` (or a cursor) |
| `PLS-00363: expression 'X' cannot be used as an assignment target` | Assigning to a constant, an `IN` parameter or the index of a `FOR` loop |

---

{{% curiosidad titulo="PL/SQL looks like Ada" %}}
The syntax of PL/SQL (`BEGIN … END;`, `:=`, `IF … THEN … END IF;`, exceptions) is inspired by the **Ada** language. It appeared in the late 1980s, so that program logic could be put inside the server and not just isolated statements.
{{% /curiosidad %}}

## 3. Structure of a PL/SQL block

### 3.1 The four sections

Every PL/SQL program is built with **blocks**. A block has up to four sections, and only `BEGIN ... END` is mandatory:

```text
DECLARE        -- 1. Declarations (optional): variables, constants, cursors, exceptions
    ...
BEGIN          -- 2. Instructions (mandatory): the program itself
    ...
EXCEPTION      -- 3. Error handling (optional)
    ...
END;           -- 4. End of the block
```

{{< sgbd "Oracle 26ai" >}}

```sql
SET SERVEROUTPUT ON
DECLARE
    c_school  CONSTANT VARCHAR2(20) := 'EduGest';      -- constant
    v_today   DATE := SYSDATE;                          -- initialised variable
BEGIN
    DBMS_OUTPUT.PUT_LINE('School: ' || c_school);
    DBMS_OUTPUT.PUT_LINE('User:   ' || USER);
    DBMS_OUTPUT.PUT_LINE('Date:   ' || TO_CHAR(v_today, 'DD/MM/YYYY'));
END;
/
```

```text
School: EduGest
User:   EDUGEST
Date:   07/10/2026

PL/SQL procedure successfully completed.
```

The date is your system's date. The last line is written by the client, not by the block: it confirms that the server has run it without errors.

| Part | What it does |
|---|---|
| `DECLARE` | Reserves a name and type for the data the block will use. If there is nothing to declare, it is omitted |
| `CONSTANT` | The value cannot change after the declaration |
| `:=` | Assignment operator. (Equality is written `=`) |
| `BEGIN ... END;` | The instructions, each one ending in `;` |
| `\|\|` | Text concatenation. It converts numbers and dates to text implicitly |
| `USER` | System function: the connected user |

### 3.2 What can be written inside a block

| Instruction | Allowed directly? | Notes |
|---|---|---|
| `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Yes | They are written as in SQL |
| `SELECT` | Yes, **with `INTO`** or inside a cursor | `SELECT` without `INTO` gives `PLS-00428` |
| `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Yes | Transaction control (UD07) works the same way |
| `CREATE`, `ALTER`, `DROP` (DDL) | **Not directly** | You must use dynamic SQL: `EXECUTE IMMEDIATE 'CREATE TABLE ...'` |
| `GRANT`, `REVOKE` (DCL) | **Not directly** | Also with `EXECUTE IMMEDIATE` |
| Client commands (`SET`, `SPOOL`, `DEFINE`...) | **No** | They belong to the client, not the server |

### 3.3 Nested blocks and scope

A block can contain other blocks in its executable section or in its exception section. A variable is visible in the block where it is declared and in the blocks it contains; if an inner block declares one with the same name, it **hides** the outer one while it lasts.

```sql
DECLARE
    v_x  NUMBER := 1;                                    -- outer block
BEGIN
    DECLARE
        v_x  NUMBER := 2;                                -- hides the outer one
        v_y  NUMBER := 10;
    BEGIN
        DBMS_OUTPUT.PUT_LINE('Inner: x=' || v_x || ' y=' || v_y);
    END;
    DBMS_OUTPUT.PUT_LINE('Outer: x=' || v_x);
    -- DBMS_OUTPUT.PUT_LINE(v_y);   -- PLS-00201: v_y does not exist outside its block
END;
/
```

```text
Inner: x=2 y=10
Outer: x=1
```

Nested blocks are not just for organising code: they are the tool for **limiting the scope of an exception** (§9.7).

### 3.4 Comments, case and naming conventions

PL/SQL is not case-sensitive in code (`begin` is `BEGIN`), but it is in **text literals** (`'EduGest'` and `'EDUGEST'` are different). Comments are single-line (`-- text`) or multi-line (`/* text */`).

A prefix on each name avoids the most common mistake: a variable with the same name as a column. If in `WHERE student_id = student_id` both are the column, the condition is always true. EduGest uses these conventions:

| Element | Prefix | Example |
|---|---|---|
| Local variable | `v_` | `v_average` |
| Constant | `c_` | `c_max_attempts` |
| Parameter | `p_` | `p_student_id` |
| Record | `r_` | `r_student` |
| Cursor | `c_` or `cur_` | `c_marks` |
| User-defined exception | `e_` | `e_no_group` |
| User-defined type | `t_` | `t_groups` |
| Function / procedure | `fn_` / `pr_` | `fn_age`, `pr_enrol` |
| Trigger | `trg_` | `trg_mark_audit` |
| Package | `pkg_` | `pkg_admin_office` |

---

## 4. Variables, constants and types

### 4.1 Declaration

```text
name  [CONSTANT]  type  [NOT NULL]  [:= initial_value | DEFAULT initial_value];
```

| Type | Used for | Notes |
|---|---|---|
| `VARCHAR2(n)` | Variable-length text | **The length is mandatory** in variables. In PL/SQL it allows up to 32,767 bytes; in a column, 4000 |
| `NUMBER(p,s)` | Exact numbers | As in tables. `NUMBER` without parameters accepts any value |
| `PLS_INTEGER` | Integers (counters, indexes) | Integer arithmetic faster than `NUMBER` |
| `DATE` | Dates with time down to the second | `SYSDATE`, `DATE '2027-05-14'` |
| `TIMESTAMP` | Date and time with fractions of a second | `SYSTIMESTAMP` |
| `BOOLEAN` | `TRUE`, `FALSE`, `NULL` | It has always existed in PL/SQL; since Oracle 23ai also in SQL (columns and expressions) |

Two rules apply to all of them: a variable with no initial value is `NULL`, and a constant **must** have an initial value.

### 4.2 Assigning values: `:=` and `SELECT ... INTO`

A variable receives a value in two ways: with the `:=` operator or by reading from a query with `INTO`.

```sql
DECLARE
    v_student_number  student.student_number%TYPE;
    v_name            VARCHAR2(130);
BEGIN
    SELECT student_number, surnames || ', ' || name
    INTO   v_student_number, v_name
    FROM   student
    WHERE  student_id = 20;

    DBMS_OUTPUT.PUT_LINE(v_student_number || ' · ' || v_name);
END;
/
```

```text
10450740 · Sala Brotons, Mateo
```

`SELECT ... INTO` requires the query to return **exactly one row**:

| The query returns | Result |
|---|---|
| One row | Correct: the columns are copied into the variables, **in order** |
| No rows | `NO_DATA_FOUND` exception (`ORA-01403`) |
| More than one row | `TOO_MANY_ROWS` exception (`ORA-01422`), and nothing is assigned |

The lab in section 7.6 lets you see it step by step with the three cases.

> [!CAUTION]
> A `SELECT ... INTO` with an aggregate function **without `GROUP BY`** always returns one row, even if there is no data: `SELECT AVG(final_mark) INTO v_average FROM enrolment WHERE student_id = 30;` does not raise `NO_DATA_FOUND`; `v_average` is left as `NULL`. This is an important difference between "the query finds nothing" and "the aggregate of nothing".

### 4.3 `%TYPE` and `%ROWTYPE`: inheriting the type from the table

Writing `v_student_number CHAR(8)` works until the day someone widens the column. The `%TYPE` and `%ROWTYPE` attributes make the variable **inherit its type directly from the data dictionary**:

| Attribute | Declares | Example |
|---|---|---|
| `table.column%TYPE` | A variable with the exact type of that column | `v_student_number student.student_number%TYPE;` |
| `variable%TYPE` | A variable of the same type as another | `v_other v_student_number%TYPE;` |
| `table%ROWTYPE` | A **record** with one field for each column of the table | `r_mod module%ROWTYPE;` |
| `cursor%ROWTYPE` | A record with the cursor's columns | `r_mark c_marks%ROWTYPE;` |

```sql
DECLARE
    r_mod  module%ROWTYPE;                              -- one field per column of MODULE
BEGIN
    SELECT * INTO r_mod FROM module WHERE module_id = 2;

    DBMS_OUTPUT.PUT_LINE(r_mod.code || ' ' || r_mod.name ||
                         ' (' || r_mod.programme_code || ', year ' || r_mod.course_year ||
                         ', ' || r_mod.hours || ' h)');
END;
/
```

```text
0484 Bases de datos (DAM, year 1, 160 h)
```

Each field is accessed with `record.column`. Advantages of `%ROWTYPE`: `SELECT *` does not need one variable per column, and if a column is added to `MODULE` the block still compiles. Its drawback: **it brings all the columns**, even if you only use two.

When you want a record with chosen fields, you define your own type with `RECORD`:

```sql
DECLARE
    TYPE t_summary IS RECORD (
        student_number  student.student_number%TYPE,
        name            VARCHAR2(130),
        average         NUMBER(4,2)
    );
    r  t_summary;
BEGIN
    SELECT s.student_number, s.surnames || ', ' || s.name, ROUND(AVG(e.final_mark), 2)
    INTO   r
    FROM   student s
           JOIN enrolment e ON e.student_id = s.student_id
    WHERE  s.student_id = 20
    GROUP  BY s.student_number, s.surnames, s.name;

    DBMS_OUTPUT.PUT_LINE(r.student_number || ' · ' || r.name || ' · average ' || r.average);
END;
/
```

```text
10450740 · Sala Brotons, Mateo · average 7.13
```

> [!NOTE]
> Numbers are converted to text with the session's decimal separator (`NLS_NUMERIC_CHARACTERS`). In the practice container it is the full stop, as in the outputs in these notes; with Spanish regional settings you would see `7,13`. To control it, use `TO_CHAR(x, '990D00')`.

### 4.4 Substitution variables versus PL/SQL variables

This is the most common confusion in the unit. Look at this block:

```sql
SET VERIFY ON
DEFINE g_group = 2DAW
BEGIN
    DBMS_OUTPUT.PUT_LINE('Group: &g_group');
END;
/
```

```text
old   2:     DBMS_OUTPUT.PUT_LINE('Group: &g_group');
new   2:     DBMS_OUTPUT.PUT_LINE('Group: 2DAW');
Group: 2DAW
```

The two lines `old` and `new` are written by the **client** (SQLcl, SQL\*Plus, SQL Developer): it has **substituted** `&g_group` with `2DAW` in the text of the block and only then sent it to Oracle. The server never saw the `&`. A substitution variable is not a variable: it is a **client "find and replace" marker**.

| | Substitution variable (`&name`) | PL/SQL variable (`v_name`) |
|---|---|---|
| **Who resolves it?** | The **client**, before sending the text | The **server**, while running |
| **When?** | Before the block exists | At run time |
| **What is it?** | Text pasted into the code | A typed value, inside the block's memory |
| **Declaration** | `DEFINE`, `ACCEPT` or asked for at run time | `DECLARE v_name type;` |
| **Does it exist in a stored procedure?** | **No**: it would be resolved once, when created | Yes |
| **Does it change inside a loop?** | **No**: it is already fixed text | Yes |
| **Belongs to** | SQL\*Plus / SQLcl / SQL Developer | PL/SQL |

| Command | Effect |
|---|---|
| `DEFINE name = value` | Creates the substitution variable with that value (no quotes: it is pasted literally) |
| `ACCEPT name PROMPT 'text'` | Asks for the value from the keyboard |
| `&name` | It is substituted. If it is not defined, the client **asks** for it |
| `&&name` | Like `&`, but it also leaves it defined: it does not ask again |
| `SET VERIFY ON \| OFF` | Shows (or hides) the `old` and `new` lines |
| `SET DEFINE OFF` | Disables substitution: `&` becomes an ordinary character |

> [!WARNING]
> Because `&variable` is text pasted into the code, **writing `&student_id` in a script that receives data from a person is a code injection route**. It is fine for practicals with a script that you run yourself; in an application, **bind variables** (`:name`) or procedure parameters are always used. And the other way round: if your data contains an `&` (`'Gómez & Pérez'`), the client will try to substitute it and ask for a variable; the EduGest data script starts with `SET DEFINE OFF` for that reason.

**Bind variables** are declared in the client with `VARIABLE` and read with `:name`. The server does understand them, as it receives them as values:

```sql
VARIABLE v_total NUMBER
BEGIN
    SELECT COUNT(*) INTO :v_total FROM student WHERE group_code = '2DAW';
END;
/
PRINT v_total
```

```text
   V_TOTAL
----------
         5
```

### 4.5 System and session context variables

PL/SQL does not have global system variables as such: they are obtained with functions. These are the most useful:

| Expression | Returns |
|---|---|
| `USER` | Connected user (`EDUGEST`) |
| `SYSDATE` | Server date and time (`DATE` type) |
| `SYSTIMESTAMP` | Date and time with fractions of a second and time zone |
| `SYS_CONTEXT('USERENV', 'SESSION_USER')` | Session user |
| `SYS_CONTEXT('USERENV', 'HOST')` | Name of the client machine |
| `SYS_CONTEXT('USERENV', 'IP_ADDRESS')` | IP address of the client |
| `SYS_CONTEXT('USERENV', 'DB_NAME')` | Database name |
| `SYS_CONTEXT('USERENV', 'CON_NAME')` | Name of the pluggable database (*PDB*), e.g. `FREEPDB1` |
| `SQLCODE`, `SQLERRM` | Code and message of the last error (only inside a handler, §9.3) |
| `SQL%ROWCOUNT` | Rows affected by the last DML statement (§7.1) |

These functions are what make it possible to record **who** made a change and **from where**: they are used in auditing (§11.2).

{{< quiz >}}
- q: "In the block `BEGIN DBMS_OUTPUT.PUT_LINE('Hello'); END;` nothing appears on screen, but there is no error either. What is missing?"
  options: ["A `COMMIT` before the `END`", "`SET SERVEROUTPUT ON` in the client", "Declaring a text variable", "Changing `PUT_LINE` to `PRINT`"]
  answer: 1
  explain: "`DBMS_OUTPUT` writes to a server buffer and it is the client that displays it, only if it has been asked to with `SET SERVEROUTPUT ON`. Without that command the block runs correctly, but nothing is shown."
- q: "A block contains `WHERE group_code = '&g'` and is run in SQLcl. Who substitutes `&g` and when?"
  options: ["Oracle, while running the block", "The client, before sending the block to the server", "The PL/SQL engine, when it reads the variable `g`", "Nobody: it is a PL/SQL variable whose value is `NULL`"]
  answer: 1
  explain: "`&g` is a **substitution** variable: the client (SQLcl, SQL*Plus, SQL Developer) replaces the text before sending anything. The server already receives the value and does not know an `&` ever existed. That is why it does not exist inside a stored procedure."
- q: "What happens with `SELECT name INTO v_name FROM student WHERE student_number LIKE '104507%';` if the pattern matches three students?"
  options: ["The first one is assigned and the rest are ignored", "The last one is assigned", "`TOO_MANY_ROWS` is raised and no value is assigned", "`NO_DATA_FOUND` is raised"]
  answer: 2
  explain: "`SELECT ... INTO` requires exactly one row. With several, `TOO_MANY_ROWS` (`ORA-01422`) is raised. To go through several rows you need a cursor (§7)."
- q: "What is the advantage of declaring `v_student_number student.student_number%TYPE` instead of `v_student_number CHAR(8)`?"
  options: ["The variable is faster", "The variable inherits the column's type and stays correct if the column changes", "It allows null values to be stored", "It makes the variable a constant"]
  answer: 1
  explain: "`%TYPE` looks up the data dictionary: if the column is widened or changed, the code stays consistent without touching it. A length written by hand becomes outdated."
{{< /quiz >}}


---

{{< sesion n="3" h="1" tipo="t" >}}Flow control, DBMS functions, cursors and user functions{{< /sesion >}}

## 5. Flow control structures

Criterion RA5.g asks us to use control structures. PL/SQL has the three usual families: **conditional** (`IF`, `CASE`), **iterative** (`LOOP`, `WHILE`, `FOR`) and **jump** (`EXIT`, `CONTINUE`, `GOTO`).

### 5.1 `IF`, `ELSIF` and `ELSE`

```text
IF condition1 THEN
    instructions;
[ELSIF condition2 THEN
    instructions;]
[ELSE
    instructions;]
END IF;
```

It is written `ELSIF` (without the `E` of *else if*) and closed with `END IF;`. The conditions are evaluated **in order** and the first true branch is executed.

```sql
DECLARE
    v_mark  enrolment.final_mark%TYPE := 6.5;
    v_text  VARCHAR2(15);
BEGIN
    IF v_mark IS NULL THEN
        v_text := 'NC';
    ELSIF v_mark < 5 THEN
        v_text := 'Insuficiente';
    ELSIF v_mark < 6 THEN
        v_text := 'Suficiente';
    ELSIF v_mark < 7 THEN
        v_text := 'Bien';
    ELSIF v_mark < 9 THEN
        v_text := 'Notable';
    ELSE
        v_text := 'Sobresaliente';
    END IF;

    DBMS_OUTPUT.PUT_LINE(v_mark || ' -> ' || v_text);
END;
/
```

```text
6.5 -> Bien
```

The grade labels (*Insuficiente* = fail, *Suficiente* = pass, *Bien* = good, *Notable* = very good, *Sobresaliente* = outstanding, *NC* = not assessed) are those of the Spanish grading scale, and they are kept as data values.

> [!WARNING]
> **A condition with `NULL` is neither true nor false: it is unknown** (*three-valued logic*, UD06), and `IF` only runs the `THEN` branch when the condition is **true**. With `v_mark` set to `NULL`, `IF v_mark >= 5 THEN ... ELSE` would run the `ELSE` and mark as failed someone who did not sit the exam. That is why in the example the first question is `IS NULL`. And never write `v_mark = NULL`: it is never true.

| `x` | `y` | `x = y` | `x <> y` | `x IS NULL` |
|---|---|---|---|---|
| 5 | 5 | `TRUE` | `FALSE` | `FALSE` |
| 5 | 6 | `FALSE` | `TRUE` | `FALSE` |
| 5 | `NULL` | **`NULL`** | **`NULL`** | `FALSE` |
| `NULL` | `NULL` | **`NULL`** | **`NULL`** | `TRUE` |

### 5.2 `CASE`: statement and expression

`CASE` is the most readable alternative when there are many branches. It comes in two forms, and each one has two uses:

| Form | Syntax | Used when |
|---|---|---|
| **Simple** | `CASE variable WHEN value1 THEN ... WHEN value2 THEN ... END` | **One expression is compared with several values** |
| **Searched** | `CASE WHEN condition1 THEN ... WHEN condition2 THEN ... END` | Each branch has **its own condition** |

| Use | Ends with | What it produces |
|---|---|---|
| `CASE` **statement** | `END CASE;` | It runs instructions |
| `CASE` **expression** | `END` | It **returns a value** that is assigned or concatenated |

```sql
DECLARE
    v_shift  student_group.shift%TYPE;
BEGIN
    SELECT shift INTO v_shift FROM student_group WHERE group_code = '2DAW';

    -- Simple CASE as a statement
    CASE v_shift
        WHEN 'M' THEN DBMS_OUTPUT.PUT_LINE('2DAW: morning shift');
        WHEN 'T' THEN DBMS_OUTPUT.PUT_LINE('2DAW: afternoon shift');
        ELSE          DBMS_OUTPUT.PUT_LINE('2DAW: unknown shift');
    END CASE;

    -- Searched CASE as an expression
    DBMS_OUTPUT.PUT_LINE('Start time: ' ||
        CASE WHEN v_shift = 'M' THEN '08:00' ELSE '15:00' END);
END;
/
```

```text
2DAW: afternoon shift
Start time: 15:00
```

> [!CAUTION]
> If no branch of a `CASE` **statement** is met and there is no `ELSE`, Oracle raises `CASE_NOT_FOUND` (`ORA-06592`). The `CASE` **expression** without `ELSE` silently returns `NULL`. Always write the `ELSE`.

### 5.3 Loops

| Loop | When to use it | Syntax |
|---|---|---|
| Basic **`LOOP`** | You do not know how many times; the exit is decided in the middle | `LOOP ... EXIT WHEN cond; ... END LOOP;` |
| **`WHILE`** | The condition is checked **before** each iteration (it may never run) | `WHILE cond LOOP ... END LOOP;` |
| Numeric **`FOR`** | You know how many times | `FOR i IN 1..n LOOP ... END LOOP;` |
| **Cursor `FOR`** | Going through the rows of a query (§7.3) | `FOR r IN (SELECT ...) LOOP ... END LOOP;` |

An example with each one, on the attempts left for a student who is on their second:

```sql
DECLARE
    v_attempt  PLS_INTEGER := 2;                   -- current attempt
BEGIN
    -- Basic LOOP: the exit is in the middle
    LOOP
        EXIT WHEN v_attempt > 4;
        DBMS_OUTPUT.PUT_LINE('Attempt left: ' || v_attempt);
        v_attempt := v_attempt + 1;
    END LOOP;

    -- WHILE: equivalent, with the condition at the start
    v_attempt := 2;
    WHILE v_attempt <= 4 LOOP
        DBMS_OUTPUT.PUT_LINE('(while) attempt ' || v_attempt);
        v_attempt := v_attempt + 1;
    END LOOP;
END;
/
```

```text
Attempt left: 2
Attempt left: 3
Attempt left: 4
(while) attempt 2
(while) attempt 3
(while) attempt 4
```

The numeric `FOR` loop declares its counter **itself**; it only exists inside the loop and **cannot be modified**:

```sql
DECLARE
    v_name  module.name%TYPE;
BEGIN
    FOR i IN 1..3 LOOP
        SELECT name INTO v_name FROM module WHERE module_id = i;
        DBMS_OUTPUT.PUT_LINE(i || '. ' || v_name);
    END LOOP;

    FOR i IN REVERSE 1..3 LOOP                       -- countdown
        DBMS_OUTPUT.PUT_LINE('Countdown: ' || i);
    END LOOP;
END;
/
```

```text
1. Sistemas informáticos
2. Bases de datos
3. Programación
Countdown: 3
Countdown: 2
Countdown: 1
```

### 5.4 `EXIT`, `CONTINUE`, labels and `GOTO`

| Instruction | Effect |
|---|---|
| `EXIT;` / `EXIT WHEN cond;` | Leaves the innermost loop |
| `CONTINUE;` / `CONTINUE WHEN cond;` | Jumps to the start of the next iteration |
| `<<label>>` before a loop | Gives it a name; allows `EXIT label;` to leave an outer loop from an inner one |
| `GOTO label;` | Unconditional jump. **Avoid it**: it breaks the linear reading of the code |

```sql
BEGIN
    <<outer_loop>>
    FOR g IN 1..3 LOOP
        FOR a IN 1..3 LOOP
            CONTINUE WHEN a = 2;                     -- skips the iteration a = 2
            EXIT outer_loop WHEN g = 2;              -- leaves BOTH loops
            DBMS_OUTPUT.PUT_LINE('g=' || g || ' a=' || a);
        END LOOP;
    END LOOP outer_loop;
END;
/
```

```text
g=1 a=1
g=1 a=3
```

### 5.5 Common mistakes with loops

| Mistake | Symptom | Solution |
|---|---|---|
| `LOOP` with no reachable `EXIT` | Infinite loop: the client hangs | Check that the condition variable changes inside the loop |
| Assigning to the `FOR` counter | `PLS-00363: expression 'I' cannot be used as an assignment target` | Copy the value to another variable |
| Using the counter outside the `FOR` | `PLS-00201: identifier 'I' must be declared` | It is local to the loop |
| `SELECT ... INTO` inside a loop over rows | One query per iteration and a possible `NO_DATA_FOUND` | Use a cursor `FOR` loop (§7.3) |

{{% details title="Try it yourself: marking the long modules" %}}
**Task.** Write a block that shows the modules with identifiers 1 to 5 and marks with an asterisk those with more than 150 hours.

**Solution.**

```sql
DECLARE
    r_mod  module%ROWTYPE;
BEGIN
    FOR i IN 1..5 LOOP
        SELECT * INTO r_mod FROM module WHERE module_id = i;
        DBMS_OUTPUT.PUT_LINE(
            CASE WHEN r_mod.hours > 150 THEN '* ' ELSE '  ' END ||
            r_mod.code || ' ' || r_mod.name || ' (' || r_mod.hours || ' h)');
    END LOOP;
END;
/
```

```text
* 0483 Sistemas informáticos (160 h)
* 0484 Bases de datos (160 h)
* 0485 Programación (256 h)
  0487 Entornos de desarrollo (96 h)
  0373 Lenguajes de marcas y sistemas de gestión de información (128 h)
```

The `CASE` is an **expression**: it returns the prefix that is concatenated to the text.
{{% /details %}}

---

## 6. Functions provided by the DBMS

Criterion RA5.e asks us to make use of the DBMS's functions. You already know them from SQL (UD06); in PL/SQL they are the same and are used in the same way in expressions.

### 6.1 Catalogue of useful functions

{{< sgbd "Oracle 26ai" >}}

| Category | Function | Example | Result |
|---|---|---|---|
| **Text** | `UPPER`, `LOWER` | `UPPER('Sala Brotons')` | `SALA BROTONS` |
| | `INITCAP` | `INITCAP('sala BROTONS')` | `Sala Brotons` |
| | `SUBSTR(t, start, n)` | `SUBSTR('10450740', 1, 4)` | `1045` |
| | `INSTR(t, searched)` | `INSTR('mateosala20@alu.edugest.es', '@')` | `12` |
| | `LENGTH` | `LENGTH('Bases de datos')` | `14` |
| | `LPAD`, `RPAD` | `LPAD(7, 3, '0')` | `007` |
| | `TRIM` | `TRIM('  hello  ')` | `hello` |
| | `REPLACE` | `REPLACE('2025-26', '-', '/')` | `2025/26` |
| **Numeric** | `ROUND(n, d)` | `ROUND(7.125, 2)` | `7.13` |
| | `TRUNC(n, d)` | `TRUNC(7.125, 1)` | `7.1` |
| | `MOD`, `CEIL`, `FLOOR`, `ABS` | `MOD(10, 3)`, `CEIL(4.2)` | `1`, `5` |
| **Date** | `SYSDATE` | `TRUNC(SYSDATE)` | Today at 00:00 |
| | `ADD_MONTHS` | `ADD_MONTHS(DATE '2026-09-09', 9)` | `09/06/2027` |
| | `MONTHS_BETWEEN` | `MONTHS_BETWEEN(DATE '2027-06-09', DATE '2026-09-09')` | `9` |
| | `LAST_DAY` | `LAST_DAY(DATE '2027-02-10')` | `28/02/2027` |
| | `EXTRACT` | `EXTRACT(YEAR FROM DATE '2027-05-14')` | `2027` |
| **Conversion** | `TO_CHAR(date, format)` | `TO_CHAR(DATE '2027-05-14', 'DD/MM/YYYY')` | `14/05/2027` |
| | `TO_DATE(text, format)` | `TO_DATE('14/05/2027', 'DD/MM/YYYY')` | `14/05/2027` |
| **Nulls** | `NVL(x, y)` | `NVL(NULL, 0)` | `0` |
| | `NVL2(x, if_not_null, if_null)` | `NVL2(mark, 'marked', 'NC')` | `marked` if `mark` is not null |
| | `COALESCE(a, b, c...)` | `COALESCE(NULL, NULL, 5)` | `5` |
| | `NULLIF(a, b)` | `NULLIF(5, 5)` | `NULL` |

A block that combines them on a real student:

```sql
DECLARE
    r_stu  student%ROWTYPE;
BEGIN
    SELECT * INTO r_stu FROM student WHERE student_id = 20;

    DBMS_OUTPUT.PUT_LINE('Record:   ' || UPPER(r_stu.surnames) || ', ' || r_stu.name);
    DBMS_OUTPUT.PUT_LINE('Initials: ' || SUBSTR(r_stu.name, 1, 1) || SUBSTR(r_stu.surnames, 1, 1));
    DBMS_OUTPUT.PUT_LINE('Born:     ' ||
        TO_CHAR(r_stu.birth_date, 'fmDD Month YYYY', 'NLS_DATE_LANGUAGE=ENGLISH'));
    DBMS_OUTPUT.PUT_LINE('Age:      ' ||
        TRUNC(MONTHS_BETWEEN(DATE '2026-10-06', r_stu.birth_date) / 12) || ' years');
    DBMS_OUTPUT.PUT_LINE('Domain:   ' ||
        SUBSTR(r_stu.email, INSTR(r_stu.email, '@') + 1));
END;
/
```

```text
Record:   SALA BROTONS, Mateo
Initials: MS
Born:     9 April 2003
Age:      23 years
Domain:   alu.edugest.es
```

> [!TIP]
> Notice that the age is calculated with `MONTHS_BETWEEN(...) / 12` and `TRUNC`, not with `(date1 - date2) / 365`. Subtracting dates gives days, and leap years throw the result off. That expression is the core of the `fn_age` function (§8.3).

### 6.2 Which functions are Oracle's and which are standard

Not all functions exist in other DBMSs. If the code must be portable, it is worth knowing:

| Need | Oracle function | Standard or portable equivalent |
|---|---|---|
| Replacing a null | `NVL(x, y)` (Oracle) | `COALESCE(x, y)` (standard SQL) |
| Conditional | `DECODE(x, a, r1, r2)` (Oracle) | `CASE WHEN ... END` (standard) |
| Current date and time | `SYSDATE` (Oracle) | `CURRENT_DATE`, `CURRENT_TIMESTAMP` (standard) |
| Substring | `SUBSTR`, `INSTR` (Oracle, also in MySQL) | `SUBSTRING`, `POSITION` (standard) |
| Converting to formatted text | `TO_CHAR(d, 'DD/MM/YYYY')` (Oracle and PostgreSQL) | `CAST` + each DBMS's own format |
| Concatenating | `\|\|` (standard; MySQL uses `CONCAT`) | `CONCAT` |

> [!NOTE]
> **Aggregate** functions (`SUM`, `AVG`, `COUNT`...), **analytic** functions and `DECODE` can only be used inside a SQL statement, not in a procedural instruction. To get a total, you must write it in a `SELECT ... INTO`; to make a decision, use `CASE`.

### 6.3 PL/SQL's own functions

In addition to SQL's functions, PL/SQL offers functions and attributes that only exist in the procedural language:

| Element | What it does | Section |
|---|---|---|
| `SQLCODE`, `SQLERRM` | Code and text of the error being handled | §9.3 |
| `SQL%ROWCOUNT`, `SQL%FOUND`, `SQL%NOTFOUND` | Result of the last DML statement | §7.1 |
| `c%FOUND`, `c%NOTFOUND`, `c%ROWCOUNT`, `c%ISOPEN` | State of an explicit cursor | §7.2 |
| `COUNT`, `FIRST`, `LAST`, `NEXT`, `EXISTS`... | Collection methods | §11.6 |
| `DBMS_OUTPUT`, `DBMS_SCHEDULER`, `DBMS_UTILITY`... | Packages supplied by Oracle | §2.4, §12 |

---

## 7. Cursors

### 7.1 What a cursor is and which one is implicit

When Oracle runs a SQL statement, it reserves a private memory area (the **context area**) with the parsed statement and the rows of the result. A **cursor** is the pointer to that area. `SELECT ... INTO` can only bring back **one row**; to go through a result with several rows you need a cursor.

| Type | Who manages it | Used for |
|---|---|---|
| **Implicit** | Oracle, automatically, for each SQL statement in the block | Knowing the result of the last DML statement (`SQL%ROWCOUNT`) |
| **Explicit** | The programmer: `CURSOR`, `OPEN`, `FETCH`, `CLOSE` | Going through multi-row queries with full control |
| **Cursor `FOR` loop** | The programmer declares the query; Oracle opens, reads and closes | The usual way of going through rows |
| **`REF CURSOR`** | The programmer; the query is decided at run time | Returning a result to an application (JDBC, Python...) |

After each `INSERT`, `UPDATE`, `DELETE` or `MERGE`, the implicit cursor `SQL` reports what happened:

| Attribute | Meaning |
|---|---|
| `SQL%ROWCOUNT` | Number of rows affected by the last statement |
| `SQL%FOUND` | `TRUE` if the statement affected at least one row |
| `SQL%NOTFOUND` | `TRUE` if it affected none |
| `SQL%ISOPEN` | Always `FALSE`: Oracle has already closed it |

```sql
BEGIN
    UPDATE absence
    SET    justified = 'S'
    WHERE  justified = 'N' AND absence_date < DATE '2025-11-01';

    DBMS_OUTPUT.PUT_LINE('Absences justified: ' || SQL%ROWCOUNT);    -- read it RIGHT NOW

    IF SQL%NOTFOUND THEN
        DBMS_OUTPUT.PUT_LINE('There were no absences to justify');
    END IF;
    ROLLBACK;                                                         -- it is a test
END;
/
```

```text
Absences justified: 7
```

> [!WARNING]
> `SQL%ROWCOUNT` is **overwritten by every SQL statement** run afterwards, including a `SELECT INTO`. Read it in the instruction immediately after the DML, or save it in a variable. And remember: an `UPDATE` that finds no rows **does not raise an error** (`SQL%NOTFOUND` is `TRUE`); only `SELECT ... INTO` raises `NO_DATA_FOUND`.

### 7.2 Explicit cursors

An explicit cursor follows four steps:

| Step | Instruction | What happens |
|---|---|---|
| 1. Declare | `CURSOR c_marks IS SELECT ...;` | A query is given a name. **It is not run** |
| 2. Open | `OPEN c_marks;` | Oracle runs the query and leaves the cursor **before the first row** |
| 3. Fetch | `FETCH c_marks INTO variables;` | Copies the current row into the variables and moves forward one row |
| 4. Close | `CLOSE c_marks;` | Frees the resources |

```sql
DECLARE
    CURSOR c_marks IS
        SELECT mo.code, e.final_mark
        FROM   enrolment e JOIN module mo ON mo.module_id = e.module_id
        WHERE  e.student_id = 20
        ORDER  BY mo.code;
    v_code  module.code%TYPE;
    v_mark  enrolment.final_mark%TYPE;
    v_rows  PLS_INTEGER := 0;
BEGIN
    OPEN c_marks;
    LOOP
        FETCH c_marks INTO v_code, v_mark;
        EXIT WHEN c_marks%NOTFOUND;                  -- right after the FETCH
        v_rows := v_rows + 1;
        DBMS_OUTPUT.PUT_LINE(v_code || '  ' || v_mark);
    END LOOP;
    CLOSE c_marks;
    DBMS_OUTPUT.PUT_LINE('Modules read: ' || v_rows);
END;
/
```

```text
0612  6.5
0613  5.25
0614  7.5
0615  9.25
Modules read: 4
```

The cursor attributes tell you where it is:

| Attribute | Before `OPEN` | After `OPEN` | After a `FETCH` with a row | After a `FETCH` without a row | After `CLOSE` |
|---|---|---|---|---|---|
| `%ISOPEN` | `FALSE` | `TRUE` | `TRUE` | `TRUE` | `FALSE` |
| `%FOUND` | `ORA-01001` | `NULL` | `TRUE` | `FALSE` | `ORA-01001` |
| `%NOTFOUND` | `ORA-01001` | `NULL` | `FALSE` | `TRUE` | `ORA-01001` |
| `%ROWCOUNT` | `ORA-01001` | `0` | no. of rows read | no. of rows read | `ORA-01001` |

> [!CAUTION]
> Two classic mistakes: (1) putting the `EXIT WHEN c%NOTFOUND` **after** using the variables. The last `FETCH`, the one that finds no row, **does not change the variables**, and the last row would be processed twice. (2) Forgetting the `CLOSE`: the cursor stays open until the end of the session and, in a loop that opens it again and again, the `OPEN_CURSORS` limit is reached (`ORA-01000`).

### 7.3 Cursor `FOR` loop: the usual way

The cursor `FOR` loop **does the four steps for you**: it opens the cursor, reads row by row, declares the record and closes the cursor at the end, even if it is left because of an exception. It is shorter and safer, and should be preferred unless you need the fine control of an explicit cursor.

```sql
BEGIN
    FOR r IN (SELECT g.group_code, COUNT(s.student_id) AS students
              FROM   student_group g
                     LEFT JOIN student s ON s.group_code = g.group_code
              GROUP  BY g.group_code
              ORDER  BY g.group_code) LOOP
        DBMS_OUTPUT.PUT_LINE(RPAD(r.group_code, 7) || LPAD(r.students, 2) || ' students');
    END LOOP;
END;
/
```

```text
1ASIR   5 students
1DAM    7 students
1DAW    6 students
2ASIR   0 students
2DAM    6 students
2DAW    5 students
```

Compare with the previous section: there is no longer any `OPEN`, `FETCH`, `CLOSE`, variables to declare or `EXIT WHEN`. The record `r` has one field for each column of the `SELECT` (`r.group_code`, `r.students`) and **only exists inside the loop**. Notice also that the `LEFT JOIN` keeps group 2ASIR, which has no students (UD06).

If the query is long or reused, it can be declared with a name and used in the `FOR`:

```sql
DECLARE
    CURSOR c_groups IS SELECT group_code, shift FROM student_group ORDER BY group_code;
BEGIN
    FOR r IN c_groups LOOP
        DBMS_OUTPUT.PUT_LINE(r.group_code || ' · ' || r.shift);
    END LOOP;
END;
/
```

### 7.4 Parameterised cursors

A cursor can receive parameters so that the same query can be reused with different values. The parameters are declared **without a length** and passed when the cursor is opened:

```sql
DECLARE
    CURSOR c_modules (p_programme  module.programme_code%TYPE,
                      p_year       module.course_year%TYPE) IS
        SELECT code, name, hours
        FROM   module
        WHERE  programme_code = p_programme AND course_year = p_year
        ORDER  BY code;
    v_total  PLS_INTEGER := 0;
BEGIN
    DBMS_OUTPUT.PUT_LINE('DAW modules · second year');
    FOR r IN c_modules('DAW', 2) LOOP
        DBMS_OUTPUT.PUT_LINE(r.code || '  ' || RPAD(r.name, 36) || LPAD(r.hours, 4) || ' h');
        v_total := v_total + r.hours;
    END LOOP;
    DBMS_OUTPUT.PUT_LINE('Total: ' || v_total || ' h');
END;
/
```

```text
DAW modules · second year
0612  Desarrollo web en entorno cliente     140 h
0613  Desarrollo web en entorno servidor    160 h
0614  Despliegue de aplicaciones web         80 h
0615  Diseño de interfaces web              120 h
Total: 500 h
```

With an explicit cursor you would write `OPEN c_modules('DAW', 2);`. Inside the query, the parameter is used like any value; the `p_` prefix stops it being confused with a column.

### 7.5 `FOR UPDATE`, `WHERE CURRENT OF` and `REF CURSOR`

When the loop is going to **modify** the rows it reads, they are locked with `FOR UPDATE` (pessimistic locking, UD07 §8.5) and the current row is updated with `WHERE CURRENT OF`:

```sql
-- Syntax example: adds 0.25 points to the marks of module 16 (capped at 10)
DECLARE
    CURSOR c_marks IS
        SELECT enrolment_id, final_mark
        FROM   enrolment
        WHERE  module_id = 16 AND final_mark IS NOT NULL
        FOR UPDATE OF final_mark;
BEGIN
    FOR r IN c_marks LOOP
        UPDATE enrolment
        SET    final_mark = LEAST(r.final_mark + 0.25, 10)
        WHERE CURRENT OF c_marks;
    END LOOP;
    ROLLBACK;                                      -- it is only a demonstration
END;
/
```

A **`REF CURSOR`** (`SYS_REFCURSOR`) is a cursor whose query is decided at run time and that can be **returned** to the caller. It is the mechanism for delivering a result to an application:

```sql
CREATE OR REPLACE FUNCTION fn_group_students (p_group_code IN student_group.group_code%TYPE)
RETURN SYS_REFCURSOR
IS
    c_res  SYS_REFCURSOR;
BEGIN
    OPEN c_res FOR
        SELECT student_number, surnames, name
        FROM   student
        WHERE  group_code = p_group_code
        ORDER  BY surnames;
    RETURN c_res;                  -- the caller is responsible for reading and closing it
END fn_group_students;
/
```

### 7.6 Lab: debugging blocks step by step

The following debugger reproduces, line by line, three of the blocks in this unit on real EduGest data. It shows the **line being executed**, the value of each **variable** (highlighted when it changes) and the contents of the **`DBMS_OUTPUT` buffer**. The traces are precalculated: it is a teaching simulation, not a PL/SQL interpreter.

{{< plsql-trace >}}

**Experiment 1 · One query, three outcomes.** Choose the block "`SELECT … INTO` and the `EXCEPTION` section" and run it with its three inputs:

1. With student number `10450740`, step through to the end. Check that `INTO` copies the two values and that the `EXCEPTION` section is **not** reached.
2. With `10459999` (a student number that does not exist), see which line execution jumps to when the query returns no rows, and what values `v_student_number` and `v_name` have at that point.
3. With `104507%` the query matches three students. Notice that Oracle does not assign **even the first row**, and that the `NO_DATA_FOUND` handler is skipped.

{{% details title="What you should have observed" %}}
With no rows, `NO_DATA_FOUND` is raised, execution leaves the body of the block and jumps to the handler; both variables are still `NULL` because `INTO` never got to assign anything. With three rows, `TOO_MANY_ROWS` is raised and nothing is assigned either. In both cases the block ends without an error **because the exception is handled**; if the `EXCEPTION` section were removed, the error would reach the client (`ORA-01403` or `ORA-01422`) and the block would have failed.
{{% /details %}}

**Experiment 2 · When does the cursor find out there are no rows left?** Switch to the block "Explicit cursor: `OPEN`, `FETCH`, `CLOSE`" and step through to the fifth `FETCH`:

1. After `OPEN`, what are the values of `%ROWCOUNT` and `%NOTFOUND`? Has any row been read yet?
2. On the fifth `FETCH`, see what happens to `%NOTFOUND`, `%ROWCOUNT` and `v_code`/`v_mark`.
3. Now switch to block 1 ("`FOR` loop") and compare: which explicit cursor instructions have disappeared, and who performs them?

{{% details title="What you should have observed" %}}
After `OPEN`, `%ROWCOUNT` is 0 and `%NOTFOUND` is `NULL`: the cursor is before the first row and has not read anything. The fifth `FETCH` finds no row: `%NOTFOUND` becomes `TRUE`, `%ROWCOUNT` stays at 4 and the variables **keep** the values of the last row (0615 and 9.25). If the `EXIT WHEN` were after the `PUT_LINE`, that last row would be written twice. In the `FOR` block, `OPEN`, `FETCH`, `CLOSE` and the variable declarations disappear: the loop itself does them.
{{% /details %}}

### 7.7 When not to use a cursor

A cursor processes **row by row**, and each iteration costs a context switch between the PL/SQL engine and the SQL engine. If the task can be written as a single statement, the SQL engine does it as a set and much faster:

```sql
-- Slow and long: one UPDATE statement for each row
BEGIN
    FOR r IN (SELECT absence_id FROM absence
              WHERE justified = 'N' AND absence_date < DATE '2025-11-01') LOOP
        UPDATE absence SET justified = 'S' WHERE absence_id = r.absence_id;
    END LOOP;
END;
/

-- Better: a single SQL statement that does the same thing
UPDATE absence
SET    justified = 'S'
WHERE  justified = 'N' AND absence_date < DATE '2025-11-01';
```

> [!TIP]
> A cursor is the right tool when, **for each row, you must do something that SQL cannot do as a set**: write a report, call a procedure, apply logic with several decisions, handle each row with its own error control. When you really do need to process many rows with PL/SQL, `BULK COLLECT` reads a batch at once into a collection and `FORALL` sends all its modifications to the SQL engine in a single call; these are optimisations worth knowing, not a starting point.

{{< quiz >}}
- q: "When reading an explicit cursor in a loop, `EXIT WHEN c%NOTFOUND;` is written…"
  options: ["Before the `FETCH`", "Immediately after the `FETCH`, before using the variables", "After using the variables", "Inside the `EXCEPTION` section"]
  answer: 1
  explain: "A `FETCH` that finds no row does not change the variables. If they are used before checking `%NOTFOUND`, the last row is processed twice."
- q: "What is the difference between an explicit cursor and a cursor `FOR` loop?"
  options: ["The cursor `FOR` loop cannot have parameters", "The cursor `FOR` loop opens, fetches, declares the record and closes by itself", "The explicit cursor does not allow `ORDER BY`", "There is none: they are synonyms"]
  answer: 1
  explain: "The `FOR` loop does `OPEN`, `FETCH`, `CLOSE` and the record declaration automatically, even if the loop ends because of an exception. Both allow parameters and any query."
- q: "After `UPDATE enrolment SET final_mark = 5 WHERE student_id = 999;` (that student does not exist), what happens?"
  options: ["`NO_DATA_FOUND`", "`TOO_MANY_ROWS`", "There is no error: `SQL%ROWCOUNT` is 0 and `SQL%NOTFOUND` is `TRUE`", "`ORA-02291`"]
  answer: 2
  explain: "An `UPDATE` or `DELETE` that finds no rows is a correct operation that affects zero rows. Only `SELECT ... INTO` raises `NO_DATA_FOUND`."
- q: "You must add one point to the mark of the 5,000 enrolments in a module. What is the best solution?"
  options: ["A cursor `FOR` loop with one `UPDATE` per row", "A `WHILE` loop with `SELECT INTO`", "A single statement `UPDATE ... SET final_mark = final_mark + 1 WHERE ...`", "A `REF CURSOR`"]
  answer: 2
  explain: "If the task can be expressed as a single SQL statement, the SQL engine runs it as a set, with no context switches per row. The cursor is kept for what SQL cannot do as a set."
{{< /quiz >}}

---

## 8. User functions

### 8.1 What a function is and when to create one

A **user function** is a subprogram stored in the database that **receives parameters and returns a single value**. Criterion RA5.f asks us to define them. A function is created when there is a calculation that is repeated and that you want to write **only once**: the text grade for a mark, the age from a date, a student's average.

Its great advantage over a procedure is that **it can be used inside a SQL query**, like any DBMS function:

```sql
SELECT student_number, fn_age(birth_date) FROM student WHERE group_code = '2DAW';
```

### 8.2 Syntax

```text
CREATE [OR REPLACE] FUNCTION name
    [(parameter [IN] type [DEFAULT value], ...)]
RETURN return_type
[DETERMINISTIC]
IS | AS
    -- local declarations
BEGIN
    ...
    RETURN value;
[EXCEPTION
    ...]
END [name];
```

| Element | Meaning |
|---|---|
| `CREATE OR REPLACE` | Creates the function or, if it already exists, **replaces it while keeping its privileges**. It is the way to recompile without losing the `GRANT`s |
| `parameter [IN] type` | Input parameters. **No length** in the type: `VARCHAR2`, not `VARCHAR2(20)`. In a function it is recommended to use only `IN` |
| `RETURN type` | Type of the returned value (in the header, without a length) |
| `DETERMINISTIC` | Promises that with the same arguments it always returns the same value; the optimiser can reuse results. Only if it is true |
| `RETURN value;` | Instruction that returns the value and **ends** the function. It must be executed on every path |
| `IS` / `AS` | Equivalent: they separate the header from the declarations |

### 8.3 Two EduGest functions: `fn_grade` and `fn_age`

The first one converts a mark into its text grade. It is the rule we already saw in the `v_mark_sheet` view (UD06), now written **only once**:

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE FUNCTION fn_grade (p_mark IN NUMBER)
RETURN VARCHAR2
DETERMINISTIC
IS
BEGIN
    RETURN CASE
               WHEN p_mark IS NULL THEN 'NC'
               WHEN p_mark < 5     THEN 'Insuficiente'
               WHEN p_mark < 6     THEN 'Suficiente'
               WHEN p_mark < 7     THEN 'Bien'
               WHEN p_mark < 9     THEN 'Notable'
               ELSE                     'Sobresaliente'
           END;
END fn_grade;
/
```

The second one calculates age in completed years. It has a parameter with a default value: if the reference date is not given, it uses today's.

```sql
CREATE OR REPLACE FUNCTION fn_age (
    p_birth_date  IN DATE,
    p_ref_date    IN DATE DEFAULT SYSDATE
) RETURN NUMBER
IS
BEGIN
    IF p_birth_date IS NULL THEN
        RETURN NULL;
    END IF;
    RETURN TRUNC(MONTHS_BETWEEN(p_ref_date, p_birth_date) / 12);
END fn_age;
/
```

If all goes well, SQLcl answers `Function FN_GRADE compiled`. If there are compilation errors, it shows them with `SHOW ERRORS` (§2.5).

### 8.4 Using a function

From **SQL**, in the `SELECT`, the `WHERE` or the `ORDER BY`:

```sql
SELECT s.student_number,
       fn_age(s.birth_date, DATE '2026-10-06')     AS age,
       ROUND(AVG(e.final_mark), 2)                 AS average,
       fn_grade(ROUND(AVG(e.final_mark), 2))       AS grade
FROM   student s
       JOIN enrolment e ON e.student_id = s.student_id
WHERE  s.group_code = '2DAW'
GROUP  BY s.student_number, s.birth_date
ORDER  BY s.student_number;
```

| STUDENT_NUMBER | AGE | AVERAGE | GRADE |
|---|---|---|---|
| 10450740 | 23 | 7.13 | Notable |
| 10450777 | 21 | 5.44 | Suficiente |
| 10450814 | 22 | 5.56 | Suficiente |
| 10450851 | 26 | 5.42 | Suficiente |
| 10450888 | 21 | 6 | Bien |

*5 rows*

From **PL/SQL**, in an assignment or an expression:

```sql
DECLARE
    v_mark  NUMBER := 9.25;
BEGIN
    DBMS_OUTPUT.PUT_LINE(v_mark || ' = ' || fn_grade(v_mark));
    DBMS_OUTPUT.PUT_LINE('Mateo''s age in 2027: ' ||
                         fn_age(DATE '2003-04-09', DATE '2027-04-09'));
END;
/
```

```text
9.25 = Sobresaliente
Mateo's age in 2027: 24
```

Arguments can be passed by **position** (in the order of the declaration) or by **name** with `=>`, which lets you skip optional ones and improves readability:

```sql
SELECT fn_age(p_ref_date => DATE '2026-10-06',
              p_birth_date => DATE '2003-04-09') AS age
FROM   dual;
```

### 8.5 A function with a query: `fn_module_name`

A function can read from tables. This one returns the name of a module, or `NULL` if it does not exist, instead of propagating the error to the caller:

```sql
CREATE OR REPLACE FUNCTION fn_module_name (p_module_id IN module.module_id%TYPE)
RETURN module.name%TYPE
IS
    v_name  module.name%TYPE;
BEGIN
    SELECT name INTO v_name FROM module WHERE module_id = p_module_id;
    RETURN v_name;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN NULL;                       -- design decision: "does not exist" is not an error
END fn_module_name;
/
```

```sql
SELECT fn_module_name(2) AS existing, fn_module_name(999) AS non_existing FROM dual;
```

| EXISTING | NON_EXISTING |
|---|---|
| Bases de datos | *(null)* |

*1 row*

> [!NOTE]
> Deciding what a function does when it does not find the data is a **design decision** that you must document: return `NULL` (convenient in a query) or raise an error (forces the caller to handle it). In practical 8.2, `fn_full_name` returns `NULL`; in the enrolment procedure (§10.5), a non-existent student is an error.

### 8.6 Restrictions on functions called from SQL

A function that runs inside a `SELECT` is subject to rules, because Oracle must be able to evaluate it many times and in whatever order suits it best:

| Rule | If it is broken |
|---|---|
| It cannot do `INSERT`, `UPDATE` or `DELETE` (in a query) | `ORA-14551: cannot perform a DML operation inside a query` |
| It cannot do `COMMIT`, `ROLLBACK` or change the session | `ORA-14552: cannot perform a DDL, commit or rollback inside a query or DML` |
| It should not depend on data that changes during the statement itself | Unpredictable results or `ORA-04091` if it reads the table being modified |
| Each call is a context switch between the SQL engine and the PL/SQL engine | A function called 500,000 times in a `SELECT` can be slow: if possible, express the calculation in SQL |

> [!TIP]
> Mark pure functions such as `fn_grade` with `DETERMINISTIC`; that way Oracle can reuse the result for repeated arguments and, in addition, it is a requirement for using them in a function-based index.

### 8.7 Managing functions

```sql
-- Which functions do I have and what status are they in?
SELECT object_name, status FROM user_objects WHERE object_type = 'FUNCTION' ORDER BY object_name;

-- View the stored source code
SELECT text FROM user_source WHERE name = 'FN_AGE' ORDER BY line;

-- Drop it
DROP FUNCTION fn_age;
```

If a function depends on a table and the table changes (for example, `ALTER TABLE`), Oracle marks it `INVALID` and recompiles it automatically the next time it is used; to force it: `ALTER FUNCTION fn_age COMPILE;`.


---

{{< sesion n="5" h="1" tipo="t" >}}Exceptions and stored procedures{{< /sesion >}}

## 9. Exceptions

### 9.1 What an exception is

An **exception** is an error that occurs while a block is running. When it happens, the normal flow is **interrupted**: Oracle abandons the remaining instructions in the `BEGIN` section and looks for a **handler** in the `EXCEPTION` section.

```text
BEGIN
    instruction 1;          ← runs
    instruction 2;          ← error! an exception is raised
    instruction 3;          ← does NOT run
EXCEPTION
    WHEN an_exception THEN  ← Oracle looks here, from top to bottom, for the first matching WHEN
        handling;
    WHEN OTHERS THEN        ← wildcard: any other exception
        handling;
END;
```

| Situation | Result |
|---|---|
| There is a matching handler | Its code runs and the block **ends normally** (as if nothing had happened, except for what the handler does) |
| There is no handler in this block | The exception **propagates** to the outer block, and so on |
| No block handles it | The error reaches the client: `ORA-xxxxx` |

Criterion RA5.j asks us to use exceptions. There are three kinds:

| Kind | Who raises it | Example |
|---|---|---|
| **Predefined** | Oracle, with a name already assigned | `NO_DATA_FOUND`, `ZERO_DIVIDE` |
| **Unnamed Oracle exception** | Oracle, with an `ORA-` code but no name in the language | `ORA-02292` (deleting a parent with children) |
| **User-defined** | The programmer, with `RAISE` or `RAISE_APPLICATION_ERROR` | "The student has no group" |

### 9.2 Predefined exceptions

| Exception | Code | Raised when… |
|---|---|---|
| `NO_DATA_FOUND` | `ORA-01403` | A `SELECT ... INTO` returns no rows |
| `TOO_MANY_ROWS` | `ORA-01422` | A `SELECT ... INTO` returns more than one row |
| `DUP_VAL_ON_INDEX` | `ORA-00001` | A primary key or a `UNIQUE` constraint is violated |
| `ZERO_DIVIDE` | `ORA-01476` | Division by zero |
| `INVALID_NUMBER` | `ORA-01722` | Impossible conversion from text to number inside a SQL statement |
| `VALUE_ERROR` | `ORA-06502` | Conversion or size error in a PL/SQL assignment (`VARCHAR2(3) := 'Sala'`) |
| `CURSOR_ALREADY_OPEN` | `ORA-06511` | A cursor that is already open is opened |
| `INVALID_CURSOR` | `ORA-01001` | Operation not allowed on a cursor (reading a closed one) |
| `CASE_NOT_FOUND` | `ORA-06592` | No branch of a `CASE` without `ELSE` is met |
| `OTHERS` | any | Wildcard: catches everything not handled before |

A block that calculates the absence hours per student in a group. Group 2ASIR exists, but **has no students**:

```sql
DECLARE
    v_students  PLS_INTEGER;
    v_hours     PLS_INTEGER;
    v_average   NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_students FROM student WHERE group_code = '2ASIR';

    SELECT NVL(SUM(a.hours), 0)
    INTO   v_hours
    FROM   absence a
           JOIN enrolment e ON e.enrolment_id = a.enrolment_id
           JOIN student s   ON s.student_id   = e.student_id
    WHERE  s.group_code = '2ASIR';

    v_average := v_hours / v_students;                          -- 0 / 0 → ZERO_DIVIDE
    DBMS_OUTPUT.PUT_LINE('Absence hours per student: ' || v_average);
EXCEPTION
    WHEN ZERO_DIVIDE THEN
        DBMS_OUTPUT.PUT_LINE('2ASIR has no students: the average cannot be calculated');
END;
/
```

```text
2ASIR has no students: the average cannot be calculated
```

And an `INSERT` that violates the primary key of `PROGRAMME`:

```sql
BEGIN
    INSERT INTO programme (programme_code, name, programme_level, total_hours)
    VALUES ('DAW', 'Desarrollo de Aplicaciones Web', 'SUPERIOR', 2000);
EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        DBMS_OUTPUT.PUT_LINE('The DAW programme already exists');
END;
/
```

```text
The DAW programme already exists
```

You can follow the `NO_DATA_FOUND` and `TOO_MANY_ROWS` case step by step in the lab in section 7.6.

### 9.3 `OTHERS`, `SQLCODE` and `SQLERRM`

Inside a handler, two functions describe the error being handled:

| Function | Returns |
|---|---|
| `SQLCODE` | Error number. Negative for `ORA-` errors (`-1476`); `+100` for `NO_DATA_FOUND`; the one given to `RAISE_APPLICATION_ERROR` (`-20010`) |
| `SQLERRM` | Full text with the prefix: `ORA-01476: divisor is equal to zero` |

```sql
DECLARE
    v_zero  NUMBER := 0;
BEGIN
    DBMS_OUTPUT.PUT_LINE(10 / v_zero);
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('SQLCODE = ' || SQLCODE);
        DBMS_OUTPUT.PUT_LINE('SQLERRM = ' || SQLERRM);
END;
/
```

```text
SQLCODE = -1476
SQLERRM = ORA-01476: divisor is equal to zero
```

> [!CAUTION]
> **`WHEN OTHERS THEN NULL;` is the worst code you can write in PL/SQL.** It swallows any error, even an unexpected one, and leaves the database in an uncertain state without a trace. An `OTHERS` handler is only acceptable if it **logs** the error and **re-raises** it with `RAISE;`:
>
> ```sql
> EXCEPTION
>     WHEN OTHERS THEN
>         DBMS_OUTPUT.PUT_LINE('Error ' || SQLCODE || ': ' || SQLERRM);   -- or, better, to a log table
>         RAISE;                                                          -- the SAME error continues on its way
> ```

`SQLERRM` is limited to 512 bytes and does not include *where* the error occurred. For debugging, `DBMS_UTILITY.FORMAT_ERROR_STACK` returns the full stack and `DBMS_UTILITY.FORMAT_ERROR_BACKTRACE` gives the line numbers of each subprogram it went through.

### 9.4 User-defined exceptions

When the "anomaly" is a business one and not a DBMS one, you declare your own exception in the `DECLARE` section, raise it with `RAISE` and handle it like the others:

```sql
DECLARE
    e_no_marks  EXCEPTION;                      -- 1. it is declared
    v_marks     PLS_INTEGER;
BEGIN
    SELECT COUNT(final_mark) INTO v_marks FROM enrolment WHERE student_id = 30;

    IF v_marks = 0 THEN
        RAISE e_no_marks;                       -- 2. it is raised
    END IF;
    DBMS_OUTPUT.PUT_LINE('Student 30 has ' || v_marks || ' marks');
EXCEPTION
    WHEN e_no_marks THEN                        -- 3. it is handled
        DBMS_OUTPUT.PUT_LINE('Student 30 has no marks at all');
END;
/
```

```text
Student 30 has no marks at all
```

An exception declared like this only exists inside its block. If it is not handled, when it reaches the client it is shown as `ORA-06510: PL/SQL: unhandled user-defined exception`, a message that helps nobody: that is why, for errors that must reach the application, `RAISE_APPLICATION_ERROR` is preferred (§9.6).

### 9.5 `PRAGMA EXCEPTION_INIT`: giving a name to an Oracle error

There are many `ORA-` errors that have no predefined name. `PRAGMA EXCEPTION_INIT` associates a name of your own with a code, so that it can be handled in a `WHEN`. A typical EduGest case: deleting a teacher who still teaches modules (`ORA-02292`, foreign key without `ON DELETE`):

```sql
DECLARE
    e_has_children  EXCEPTION;
    PRAGMA EXCEPTION_INIT(e_has_children, -2292);       -- ORA-02292: child record found
BEGIN
    DELETE FROM teacher WHERE teacher_id = 105;
    DBMS_OUTPUT.PUT_LINE('Teacher deleted');
EXCEPTION
    WHEN e_has_children THEN
        DBMS_OUTPUT.PUT_LINE('Teacher 105 cannot be deleted: they teach modules (TEACHES table)');
END;
/
```

```text
Teacher 105 cannot be deleted: they teach modules (TEACHES table)
```

The second argument is the code **with a negative sign** (`-2292`, not `2292`). Other codes that are often associated:

| Code | Meaning | Usual name |
|---|---|---|
| `-2291` | `ORA-02291`: *parent key not found* (the foreign key points to a row that does not exist) | `e_parent_not_found` |
| `-2292` | `ORA-02292`: *child record found* (a parent with children is deleted) | `e_has_children` |
| `-1400` | `ORA-01400`: cannot insert `NULL` into a `NOT NULL` column | `e_null_not_allowed` |
| `-2290` | `ORA-02290`: a `CHECK` constraint is violated | `e_check` |
| `-54` | `ORA-00054`: resource busy (`FOR UPDATE NOWAIT`, UD07) | `e_busy` |

### 9.6 `RAISE_APPLICATION_ERROR`: business errors sent to the client

`RAISE_APPLICATION_ERROR(code, message)` stops the subprogram and returns to the caller an error with the **code** and **message** you choose. It is the standard way of telling an application that a business rule has been broken.

```sql
BEGIN
    RAISE_APPLICATION_ERROR(-20010, 'Module 12 does not belong to the student''s programme');
END;
/
```

```text
ORA-20010: Module 12 does not belong to the student's programme
ORA-06512: at line 2
```

| Rule | Detail |
|---|---|
| Code | Between **-20000 and -20999**: the range that Oracle reserves for applications |
| Message | Up to 2048 bytes; it must say **what** failed and with **what data** |
| Effect | The exception propagates; if nobody handles it, the statement that invoked the code is undone |
| From a trigger | It aborts the DML statement that fired it (§11) |

> [!TIP]
> Reserve a **catalogue of codes** for the project and document it, just like a table of HTTP errors. That way the application can react to the code (`-20013` → "you are already enrolled") instead of parsing the text. EduGest uses:
>
> | Code | Meaning | Where |
> |---|---|---|
> | `-20010` | The module does not belong to the student's programme (R2) | `pr_enrol` |
> | `-20011` | Attempts used up (maximum 4) | `pr_enrol` |
> | `-20012` | Non-existent student or module, or student without a group | `pr_enrol` |
> | `-20013` | Student already enrolled in the module in that year | `pr_enrol` |
> | `-20020` | The head does not belong to the department (R1) | `trg_department_head` |
> | `-20021` | A head of department who changes department (R1) | `trg_teacher_change_dept` |
> | `-20022` | Absence before the enrolment date (R3) | `trg_absence_date` |
> | `-20030` | A teacher exceeds 20 hours per week (R4) | `trg_teaches_max_hours` |
> | `-20040` | A group exceeds 30 students (R5) | `trg_group_max_students` |

### 9.7 Nested blocks: limiting the scope of an error

A `SELECT ... INTO` that finds no data in the middle of a loop aborts the **whole** loop. If what you want is to handle the case and **carry on with the next row**, the solution is to wrap the risky part in its own block:

```sql
DECLARE
    TYPE t_ids IS TABLE OF PLS_INTEGER;
    v_ids   t_ids := t_ids(20, 999, 30);
    v_name  VARCHAR2(130);
BEGIN
    FOR i IN 1..v_ids.COUNT LOOP
        BEGIN                                              -- inner block, one per iteration
            SELECT surnames || ', ' || name
            INTO   v_name
            FROM   student
            WHERE  student_id = v_ids(i);
            DBMS_OUTPUT.PUT_LINE(v_ids(i) || ': ' || v_name);
        EXCEPTION
            WHEN NO_DATA_FOUND THEN
                DBMS_OUTPUT.PUT_LINE(v_ids(i) || ': does not exist');
        END;
    END LOOP;
END;
/
```

```text
20: Sala Brotons, Mateo
999: does not exist
30: Iborra Valero, Zoe
```

Two peculiarities that surprise people:

1. **An exception in the `DECLARE` section is not handled by the handler of the same block**, but by that of the outer block. With `v_short VARCHAR2(3) := 'Sala';` the block fails with `ORA-06502` even though it has a `WHEN VALUE_ERROR`: it had not yet started running.
2. **An exception inside a handler** is not handled by the same block either: it goes up to the outer one.

### 9.8 Exceptions and transactions

An error does **not** `ROLLBACK` the transaction. What happens depends on whether it is handled or not:

| Situation | What happens to the changes |
|---|---|
| The exception **is not handled** and reaches the client | Oracle undoes the changes of **the call that failed** (statement-level atomicity, UD07). What was done earlier in the transaction remains, uncommitted |
| The exception **is handled** and the block ends | **Nothing is undone.** What the block had already done before the error stays done |
| Only part of it needs to be undone | `SAVEPOINT` at the beginning and `ROLLBACK TO SAVEPOINT` in the handler |

```sql
BEGIN
    SAVEPOINT before_delete;
    DELETE FROM absence WHERE enrolment_id = 10060;
    DELETE FROM teacher WHERE teacher_id = 105;            -- ORA-02292
EXCEPTION
    WHEN OTHERS THEN
        ROLLBACK TO before_delete;                          -- also undoes the first DELETE
        RAISE;
END;
/
```

> [!IMPORTANT]
> Do not rely on implicit behaviour. A subprogram that makes several modifications and handles its own errors must decide **explicitly** what is kept and what is undone, and whoever calls it must know. In practical 8.8 the school office package uses exactly this technique.

---

## 10. Stored procedures

### 10.1 What a procedure is

A **stored procedure** is a named subprogram, saved and compiled in the database, that **performs an action** and does not return a value (output information travels through the `OUT` parameters). It is invoked from a client, from another subprogram or from a scheduled job.

```text
CREATE [OR REPLACE] PROCEDURE name
    [(parameter [IN | OUT | IN OUT] type [DEFAULT value], ...)]
[AUTHID DEFINER | CURRENT_USER]
IS | AS
    -- local declarations
BEGIN
    -- statements
[EXCEPTION
    -- handlers]
END [name];
```

The structure is that of the anonymous block, with the `CREATE PROCEDURE` header instead of `DECLARE`: local declarations are written **between `IS` and `BEGIN`**, without the word `DECLARE`.

| Function | Procedure |
|---|---|
| Returns **a value** with `RETURN` | Does not return a value |
| Can be used **inside a `SELECT`** | Is invoked with `EXEC`, `CALL` or from another block |
| Calculates | **Does**: inserts, modifies, validates, records |
| Parameters are normally only `IN` | `IN`, `OUT` and `IN OUT` parameters |

### 10.2 `IN`, `OUT` and `IN OUT` parameters

| Mode | Direction | Inside the procedure | What is passed in the call |
|---|---|---|---|
| `IN` (default) | Input | Read-only | A value, a variable or an expression |
| `OUT` | Output | Starts as `NULL`; a value is assigned to it | **A variable** that will receive the result |
| `IN OUT` | Input and output | It is read and modified | **A variable** with an initial value |

A procedure that returns the details of a module through `OUT` parameters:

```sql
CREATE OR REPLACE PROCEDURE pr_module_details (
    p_module_id  IN  module.module_id%TYPE,
    p_code       OUT module.code%TYPE,
    p_name       OUT module.name%TYPE,
    p_hours      OUT module.hours%TYPE
)
IS
BEGIN
    SELECT code, name, hours
    INTO   p_code, p_name, p_hours
    FROM   module
    WHERE  module_id = p_module_id;
END pr_module_details;
/
```

To call it you need one variable for each `OUT` parameter:

```sql
DECLARE
    v_code   module.code%TYPE;
    v_name   module.name%TYPE;
    v_hours  module.hours%TYPE;
BEGIN
    pr_module_details(2, v_code, v_name, v_hours);                  -- positional notation
    DBMS_OUTPUT.PUT_LINE(v_code || ' ' || v_name || ': ' || v_hours || ' h');
END;
/
```

```text
0484 Bases de datos: 160 h
```

An `IN OUT` parameter goes in with a value and comes out transformed:

```sql
CREATE OR REPLACE PROCEDURE pr_normalise_name (p_text IN OUT VARCHAR2)
IS
BEGIN
    p_text := INITCAP(TRIM(p_text));
END pr_normalise_name;
/

DECLARE
    v_name  VARCHAR2(40) := '  mateo SALA  ';
BEGIN
    pr_normalise_name(v_name);
    DBMS_OUTPUT.PUT_LINE('[' || v_name || ']');
END;
/
```

```text
[Mateo Sala]
```

**Positional and named notation.** Arguments can be passed in the order of the declaration or by name with `=>`; the second form is more readable and lets you omit the parameters that have a `DEFAULT`:

```sql
pr_module_details(2, v_code, v_name, v_hours);                                         -- positional
pr_module_details(p_module_id => 2, p_hours => v_hours, p_name => v_name, p_code => v_code);   -- named
```

> [!WARNING]
> Three common mistakes with parameters: (1) **giving them the name of a column** (`student_id`): inside a `WHERE student_id = student_id` both are the column and the condition is always true. That is why we use the `p_` prefix. (2) **Specifying a length** in the type (`p_text VARCHAR2(40)`): it is a syntax error; the parameter takes the length of the argument. (3) Passing a **literal** to an `OUT` parameter (`PLS-00363`): it needs a variable.

### 10.3 Invoking a procedure

| Method | Where | Example |
|---|---|---|
| From a PL/SQL block | Any client | `BEGIN pr_enrol(1, 2, '2026-27'); END;` |
| `EXEC` / `EXECUTE` | SQLcl, SQL\*Plus, SQL Developer | `EXEC pr_enrol(1, 2, '2026-27')` (it is shorthand for the previous block; no `;` or `/`) |
| `CALL` | Any SQL client | `CALL pr_enrol(1, 2, '2026-27');` (the brackets are mandatory, even with no parameters) |
| From another subprogram or a trigger | PL/SQL | `pr_enrol(...);` |
| From a scheduled job | `DBMS_SCHEDULER` | `job_type => 'STORED_PROCEDURE'` (§12) |

### 10.4 Procedures, transactions and privileges

**Who commits the transaction?** A procedure that modifies data **should not `COMMIT`**: the caller may be chaining several operations that must be committed together (UD07). The practical rule:

| Type of subprogram | `COMMIT` |
|---|---|
| Business operation **called from the application or from another subprogram** (`pr_enrol`) | **No**: the caller decides |
| **Unattended** task with nobody above it (a procedure run by a scheduled job) | Yes: nobody else will do it |

**With which privileges does it run?** By default a procedure runs with the privileges of its **owner** (`AUTHID DEFINER`), not with those of the caller:

| | `AUTHID DEFINER` (default) | `AUTHID CURRENT_USER` |
|---|---|---|
| Privileges used | The owner's | The caller's |
| Roles of the user | Not taken into account | Applied |
| What it is for | Providing **controlled access**: `EXECUTE` on the procedure without granting access to the tables | Generic utilities that must respect each user's permissions |

This is the basis of security in the unit project: the admin office can enrol students **only through** `pr_enrol`, without `INSERT` permission on `ENROLMENT`:

```sql
GRANT EXECUTE ON pr_enrol TO role_admin_office;
```

> [!NOTE]
> In a definer's rights procedure, the privileges it needs on the tables must be granted **directly** to its owner; those received through a role do not count at compile time (the symptom is a `PLS-00201` or an `ORA-00942` on a table that you *can* "see" from SQL). If the owner is the same schema as the tables, as with `EDUGEST`, there is no problem.

### 10.5 Complete example: enrolment procedure

`pr_enrol` implements rule R2 of the constraint catalogue (UD03) and the attempt rules. It receives the student, the module and the academic year, validates them and, if everything is correct, inserts the enrolment, calculating the attempt number. It brings together everything we have seen: parameters, `SELECT INTO`, nested blocks, exceptions and `RAISE_APPLICATION_ERROR`.

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE PROCEDURE pr_enrol (
    p_student_id     IN student.student_id%TYPE,
    p_module_id      IN module.module_id%TYPE,
    p_academic_year  IN enrolment.academic_year%TYPE
)
IS
    c_max_attempts        CONSTANT PLS_INTEGER := 4;
    v_student_programme   student_group.programme_code%TYPE;
    v_module_programme    module.programme_code%TYPE;
    v_already_enrolled    PLS_INTEGER;
    v_attempt             PLS_INTEGER;
BEGIN
    -- 1. The student exists and has a group (otherwise the JOIN returns no rows)
    BEGIN
        SELECT g.programme_code
        INTO   v_student_programme
        FROM   student s
               JOIN student_group g ON g.group_code = s.group_code
        WHERE  s.student_id = p_student_id;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20012, 'Student ' || p_student_id || ' does not exist or has no group assigned');
    END;

    -- 2. The module exists
    BEGIN
        SELECT programme_code INTO v_module_programme FROM module WHERE module_id = p_module_id;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RAISE_APPLICATION_ERROR(-20012, 'Module ' || p_module_id || ' does not exist');
    END;

    -- 3. R2: the module belongs to the programme of the student's group
    IF v_module_programme <> v_student_programme THEN
        RAISE_APPLICATION_ERROR(-20010, 'Module ' || p_module_id || ' (' || v_module_programme || ') does not belong to the programme of student ' || p_student_id || ' (' || v_student_programme || ')');
    END IF;

    -- 4. Not already enrolled in that academic year
    SELECT COUNT(*)
    INTO   v_already_enrolled
    FROM   enrolment
    WHERE  student_id = p_student_id AND module_id = p_module_id AND academic_year = p_academic_year;

    IF v_already_enrolled > 0 THEN
        RAISE_APPLICATION_ERROR(-20013, 'Student ' || p_student_id || ' is already enrolled in module ' || p_module_id || ' in ' || p_academic_year);
    END IF;

    -- 5. Attempt: one more than the last enrolment in the module (maximum 4)
    SELECT NVL(MAX(attempt), 0) + 1
    INTO   v_attempt
    FROM   enrolment
    WHERE  student_id = p_student_id AND module_id = p_module_id;

    IF v_attempt > c_max_attempts THEN
        RAISE_APPLICATION_ERROR(-20011, 'Student ' || p_student_id || ' has used up the ' || c_max_attempts || ' attempts for module ' || p_module_id);
    END IF;

    -- 6. Everything is correct: insert. No COMMIT: the caller decides
    INSERT INTO enrolment (student_id, module_id, academic_year, attempt)
    VALUES (p_student_id, p_module_id, p_academic_year, v_attempt);
END pr_enrol;
/
```

Design decisions worth understanding:

| Decision | Reason |
|---|---|
| The first two `SELECT INTO` statements are in **nested blocks** | They turn `NO_DATA_FOUND` into a business error with its own code and message (`-20012`), instead of letting an incomprehensible `ORA-01403` through |
| The attempt is calculated as `MAX(attempt) + 1` over **all** the student's enrolments in that module | If the student has never enrolled, `MAX` returns `NULL`, `NVL(..., 0)` turns it into 0 and the attempt is 1 |
| `RAISE_APPLICATION_ERROR` for each rule | A different code for each rule: the application can react without parsing the text |
| **There is no `COMMIT`** | The enrolment is part of a larger transaction (enrolling the student in the whole year, UD07); the caller decides |
| The academic year is **not validated** in the procedure | The table's `CK_ENROLMENT_YEAR` constraint does it. Duplicating the validation would create two rules to maintain |

**Tests.** With student 1 (group 1DAM, programme DAM), who already took module 2 in 2025-26 and failed it (mark 4.75):

```sql
EXEC pr_enrol(1, 2, '2026-27')

SELECT enrolment_id, module_id, academic_year, attempt
FROM   enrolment
WHERE  student_id = 1 AND academic_year = '2026-27';
```

| ENROLMENT_ID | MODULE_ID | ACADEMIC_YEAR | ATTEMPT |
|---|---|---|---|
| 20001 | 2 | 2026-27 | 2 |

*1 row* (the identifier depends on the inserts previously made in the table)

The enrolment has been created as the **second attempt**. Now, the errors:

```sql
EXEC pr_enrol(1, 2, '2026-27')      -- repeated
```

```text
ORA-20013: Student 1 is already enrolled in module 2 in 2026-27
ORA-06512: at "EDUGEST.PR_ENROL", line 45
ORA-06512: at line 1
```

```sql
EXEC pr_enrol(1, 12, '2026-27')     -- module 12 belongs to DAW; student 1 is in DAM
```

```text
ORA-20010: Module 12 (DAW) does not belong to the programme of student 1 (DAM)
ORA-06512: at "EDUGEST.PR_ENROL", line 35
ORA-06512: at line 1
```

The `ORA-06512` line numbers count from the `PROCEDURE pr_enrol` line and take you to the exact `RAISE_APPLICATION_ERROR` (`SELECT text FROM user_source WHERE name = 'PR_ENROL' ORDER BY line`). The full set of eight tests is in [practical 8.3](/ud08-plsql/ud08-practicas#practical-83--enrolment-procedure-with-exceptions). When you finish, `ROLLBACK;` returns the table to its original state.

> [!TIP]
> A procedure that validates always has the same structure: **check → reject with a clear error → act**. The checks come first, from the cheapest to the most expensive; the `INSERT` goes at the end, when it can no longer fail because of a business rule.

### 10.6 Managing procedures

| Task | Statement |
|---|---|
| List subprograms and their status | `SELECT object_name, object_type, status FROM user_objects WHERE object_type IN ('PROCEDURE','FUNCTION','PACKAGE','TRIGGER') ORDER BY 2, 1;` |
| View the code | `SELECT text FROM user_source WHERE name = 'PR_ENROL' ORDER BY line;` |
| View compilation errors | `SHOW ERRORS` or `SELECT * FROM user_errors WHERE name = 'PR_ENROL';` |
| Recompile | `ALTER PROCEDURE pr_enrol COMPILE;` |
| What it depends on | `SELECT referenced_name, referenced_type FROM user_dependencies WHERE name = 'PR_ENROL';` |
| Grant its use | `GRANT EXECUTE ON pr_enrol TO role_admin_office;` |
| Drop | `DROP PROCEDURE pr_enrol;` |

A subprogram becomes `INVALID` when something it depends on changes (a table, another function). Oracle recompiles it automatically the next time it is used, but a structural change in production should be followed by a **recompilation of the schema** and a check that everything is `VALID`.

{{< quiz >}}
- q: "In a procedure, what must be passed as the argument for an `OUT` parameter?"
  options: ["A literal with the initial value", "A variable that will receive the result", "A constant", "Nothing: `OUT` parameters are not passed"]
  answer: 1
  explain: "The `OUT` parameter returns a value to the caller, which needs a variable to receive it. Passing a literal gives `PLS-00363`."
- q: "A block has `WHEN OTHERS THEN NULL;` and the program \"works\", but data is missing from the table. What is the problem?"
  options: ["`NULL` is not a valid statement", "The handler swallows any error without leaving a trace", "`OTHERS` can only be used in functions", "A `COMMIT` is missing in the handler"]
  answer: 1
  explain: "With `WHEN OTHERS THEN NULL` any error disappears silently. An `OTHERS` handler is only acceptable if it logs the error and re-raises it with `RAISE;`."
- q: "`PRAGMA EXCEPTION_INIT(e_has_children, -2292);` is used to…"
  options: ["Create the error `ORA-02292`", "Give a name to an Oracle error so it can be handled in a `WHEN`", "Prevent the error from occurring", "Turn the error into a warning"]
  answer: 1
  explain: "The pragma only associates a name in the program with an Oracle error code that has no predefined name. It does not change when or why the error occurs."
- q: "Which codes does `RAISE_APPLICATION_ERROR` accept?"
  options: ["Any `ORA-` code", "Only -20000 to -20999", "Only positive ones", "Only those in the `USER_ERRORS` table"]
  answer: 1
  explain: "The range -20000 to -20999 is reserved by Oracle for applications. Any other value raises `ORA-21000`."
- q: "The `pr_enrol` procedure does not run `COMMIT`. Why?"
  options: ["Because Oracle does not allow `COMMIT` in procedures", "Because the enrolment is part of a larger transaction and the caller must decide", "Because `INSERT` already commits automatically", "Because the table's trigger does it"]
  answer: 1
  explain: "A `COMMIT` inside a business operation would prevent grouping several operations into a single transaction. Oracle does allow `COMMIT` in a procedure; it is a design decision."
{{< /quiz >}}


---

{{< sesion n="7" h="1" tipo="t" >}}Triggers, scheduled jobs and packages{{< /sesion >}}

{{% paso-a-paso titulo="What fires a trigger and in what order" %}}
{{% etapa titulo="1. The statement arrives" %}}
A user runs `UPDATE employee SET salary = salary * 1.05 WHERE dept_id = 10;` and it affects, say, 3 rows.
{{% /etapa %}}
{{% etapa titulo="2. BEFORE STATEMENT" %}}
Runs **once**, before any row is touched.
{{% /etapa %}}
{{% etapa titulo="3. BEFORE EACH ROW" %}}
Runs **for each affected row**, just before changing it. This is where `:NEW` can be modified.
{{% /etapa %}}
{{% etapa titulo="4. The row is modified" %}}
Oracle applies the change to that row.
{{% /etapa %}}
{{% etapa titulo="5. AFTER EACH ROW" %}}
Runs for each row, just afterwards. Steps 3-5 are repeated for the 3 rows.
{{% /etapa %}}
{{% etapa titulo="6. AFTER STATEMENT" %}}
Runs **once** at the end. If anything fails at any point, the whole statement is undone.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 11. Triggers

### 11.1 What a trigger is and how it is built

A **trigger** is a PL/SQL block stored in the database and associated with an **event**. Nobody calls it: Oracle runs it automatically when the event occurs. It is the tool used to implement the integrity rules that the logical model cannot declare (RA6.h), auditing, and calculated values that must **always** be applied, wherever the change comes from (RA4.h).

```text
CREATE [OR REPLACE] TRIGGER name
{BEFORE | AFTER | INSTEAD OF}
{INSERT | UPDATE [OF column, ...] | DELETE} [OR ...]
ON {table | view}
[FOR EACH ROW]
[WHEN (condition)]
[DECLARE declarations]
BEGIN
    statements
[EXCEPTION handlers]
END;
```

Three decisions define how a trigger behaves:

| Decision | Options | Effect |
|---|---|---|
| **Timing** | `BEFORE` / `AFTER` / `INSTEAD OF` | Before or after the change is applied; or instead of it (views only) |
| **Event** | `INSERT`, `UPDATE [OF col]`, `DELETE` (can be combined with `OR`) | Which statement fires it. `UPDATE OF final_mark` only if that column appears in the `SET` |
| **Level** | **Statement** (default) or **row** (`FOR EACH ROW`) | One execution per statement or one per affected row |

Combining timing and level gives the four classic timing points:

| Timing point | How many times | What can be done | Typical use |
|---|---|---|---|
| `BEFORE STATEMENT` | 1 per statement | Check general conditions | Reject changes outside working hours or without permission |
| `BEFORE EACH ROW` | 1 per row, before the change | **Read and modify `:NEW`** | Normalise data, fill in values, validate the row |
| `AFTER EACH ROW` | 1 per row, after the change | Read `:OLD` and `:NEW` | **Auditing**, propagating changes to another table |
| `AFTER STATEMENT` | 1 per statement | Query the complete result of the statement | Checks on the whole set of rows |

#### `:NEW`, `:OLD` and conditions

In a **row** trigger, `:OLD` contains the values of the row **before** the change and `:NEW` the values **after** it:

| Event | `:OLD.column` | `:NEW.column` |
|---|---|---|
| `INSERT` | `NULL` (there was no row) | The values being inserted |
| `UPDATE` | Values before the change | Values after the change |
| `DELETE` | Values of the deleted row | `NULL` (no row remains) |

Rules worth memorising:

- Inside the body they are written **with a colon**: `:NEW.final_mark`. In the `WHEN` clause they are written **without it**: `WHEN (NEW.final_mark <> OLD.final_mark)`.
- **Only a `BEFORE EACH ROW` trigger can assign to `:NEW`**. Doing so in an `AFTER` trigger produces `ORA-04084: cannot change NEW values for this trigger type`.
- A trigger that handles several events tells which one occurred with the predicates `INSERTING`, `UPDATING` (or `UPDATING('column')`) and `DELETING`.
- `WHEN` avoids running the body when it is not needed: it is the most efficient way to filter.

Restrictions on a trigger:

| It cannot… | Error | Reason |
|---|---|---|
| `COMMIT` or `ROLLBACK` | `ORA-04092: cannot COMMIT in a trigger` | It is part of the transaction of the statement that fired it |
| Run DDL | It commits the transaction (and is not allowed) | DDL carries an implicit `COMMIT` |
| Query or modify the table that the statement is changing (row trigger) | `ORA-04091: table is mutating` | This is the **mutating table** error (§11.6) |

> [!IMPORTANT]
> A trigger belongs to the transaction of the statement that fires it: if the statement fails or is rolled back, **what the trigger did is also undone**. That is what you want for integrity; it is not what you want for a log of failed attempts (§11.2, final note).

### 11.2 Auditing mark changes

Mark changes are the most sensitive data in EduGest. An `AFTER UPDATE` trigger records, for each change, **who** made it, **when**, and what the value was **before** and **after**. First, the table where it is stored:

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE TABLE mark_audit (
    audit_id       NUMBER(10) GENERATED BY DEFAULT ON NULL AS IDENTITY
                   CONSTRAINT pk_mark_audit PRIMARY KEY,
    enrolment_id   NUMBER(8)     CONSTRAINT nn_audit_enrolment NOT NULL,
    old_mark       NUMBER(4,2),
    new_mark       NUMBER(4,2),
    username       VARCHAR2(128) CONSTRAINT nn_audit_username NOT NULL,
    changed_at     TIMESTAMP     DEFAULT SYSTIMESTAMP CONSTRAINT nn_audit_changed_at NOT NULL
);
COMMENT ON TABLE mark_audit IS 'History of changes to ENROLMENT.FINAL_MARK (trg_mark_audit)';
```

> [!NOTE]
> The audit table **has no foreign key** to `ENROLMENT`: the history must outlive the audited row. If an enrolment were deleted and the foreign key prevented it (or cascaded the deletion), the audit would lose its purpose.

And the trigger:

```sql
CREATE OR REPLACE TRIGGER trg_mark_audit
AFTER UPDATE OF final_mark ON enrolment
FOR EACH ROW
WHEN (NVL(NEW.final_mark, -1) <> NVL(OLD.final_mark, -1))
BEGIN
    INSERT INTO mark_audit (enrolment_id, old_mark, new_mark, username)
    VALUES (:OLD.enrolment_id, :OLD.final_mark, :NEW.final_mark, USER);
END trg_mark_audit;
/
```

| Part | Why |
|---|---|
| `AFTER` | The audit is recorded once the change has been accepted: if a constraint rejects it, no trace is left of something that did not happen |
| `UPDATE OF final_mark` | The trigger is only evaluated when the statement touches that column |
| `FOR EACH ROW` | It needs `:OLD` and `:NEW`, which exist per row |
| `WHEN (NVL(NEW.final_mark, -1) <> NVL(OLD.final_mark, -1))` | It only audits if the mark **really changes**. `NVL` handles nulls: without it, going from `NULL` to 6, or from 6 to `NULL`, would give an unknown result and would not be audited. The sentinel value `-1` is safe because a valid mark goes from 0 to 10 |
| `USER` | Who made the change |

**Test.** With enrolment `10002` (student 1, module 2, mark 4.75):

```sql
UPDATE enrolment SET final_mark = 6    WHERE enrolment_id = 10002;   -- changes 4.75 → 6
UPDATE enrolment SET final_mark = 6    WHERE enrolment_id = 10002;   -- the value does not change
UPDATE enrolment SET final_mark = NULL WHERE enrolment_id = 10002;   -- 6 → NULL (the mark is cancelled)

SELECT enrolment_id, old_mark, new_mark, username
FROM   mark_audit
ORDER  BY audit_id;
```

| ENROLMENT_ID | OLD_MARK | NEW_MARK | USERNAME |
|---|---|---|---|
| 10002 | 4.75 | 6 | EDUGEST |
| 10002 | 6 | *(null)* | EDUGEST |

*2 rows*

All three statements updated one row, but only **two** changes have been recorded: the second did not change the value and the `WHEN` clause prevented the body from running. Finish with `ROLLBACK;`: since the trigger belongs to the transaction, the audit is also undone and the table returns to its initial state.

> [!NOTE]
> That is exactly the property you want for integrity (if the change is not committed, neither is its audit), but not for an **attempt log**: if you want to keep a record of an attempt even when the transaction is rolled back, the record must be written in an **autonomous transaction** (`PRAGMA AUTONOMOUS_TRANSACTION`), which commits on its own. This is what practical 8.5 and the project ask for.

### 11.3 R1: the head of a department belongs to that department

Rule R1 compares a row of `DEPARTMENT` with a row of `TEACHER`: no declarative constraint can do that. **Two sides** must be watched: when the head is assigned (this trigger) and when a teacher who is a head changes department (practical 8.5).

```sql
CREATE OR REPLACE TRIGGER trg_department_head
BEFORE INSERT OR UPDATE OF head_id ON department
FOR EACH ROW
WHEN (NEW.head_id IS NOT NULL)
DECLARE
    v_dept  teacher.department_id%TYPE;
BEGIN
    SELECT department_id INTO v_dept FROM teacher WHERE teacher_id = :NEW.head_id;
    IF v_dept <> :NEW.department_id THEN
        RAISE_APPLICATION_ERROR(-20020, 'Teacher ' || :NEW.head_id || ' belongs to department ' || v_dept || ', not to ' || :NEW.department_id);
    END IF;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        NULL;      -- non-existent teacher: the foreign key will reject it
END;
/
```

It is a `BEFORE` trigger because it **rejects** the change before applying it. It queries `TEACHER`, not the table being modified (`DEPARTMENT`), so there is no mutating table problem. Tests:

```sql
UPDATE department SET head_id = 111 WHERE department_id = 1;   -- 111 is Laura Vicent, from dept. 3
```

```text
ORA-20020: Teacher 111 belongs to department 3, not to 1
ORA-06512: at "EDUGEST.TRG_DEPARTMENT_HEAD", line 10
ORA-04088: error during execution of trigger 'EDUGEST.TRG_DEPARTMENT_HEAD'
```

```sql
UPDATE department SET head_id = 102 WHERE department_id = 1;   -- 102 is Javier Pastor, from dept. 1
-- 1 row updated
```

Notice that the error has **three lines**: our own message (`ORA-20020`), the place in the code where it occurred (`ORA-06512`, line number counted from the `TRIGGER` line) and the generic notice that a trigger failed (`ORA-04088`). The cause is always the first one.

> [!TIP]
> The sample data in script 02 meets the rule: heads 101, 109, 111 and 112 belong to their departments (1, 2, 3 and 5). That is why the trigger does not prevent the data from being reloaded.

### 11.4 Normalising data on save

A `BEFORE ... FOR EACH ROW` trigger can **correct** the data before it is saved. It is the right place to make sure names always arrive in the same form, whether the `INSERT` comes from the application or from a graphical tool:

```sql
CREATE OR REPLACE TRIGGER trg_student_normalise
BEFORE INSERT OR UPDATE OF name, surnames, email ON student
FOR EACH ROW
BEGIN
    :NEW.name     := INITCAP(TRIM(:NEW.name));
    :NEW.surnames := INITCAP(TRIM(:NEW.surnames));
    :NEW.email    := LOWER(TRIM(:NEW.email));
END trg_student_normalise;
/
```

```sql
INSERT INTO student (student_number, name, surnames, birth_date, email)
VALUES ('10459999', '  marina ', 'lópez ortega', DATE '2007-01-01', ' Marina@Mail.COM ');

SELECT name, surnames, email FROM student WHERE student_number = '10459999';
```

| NAME | SURNAMES | EMAIL |
|---|---|---|
| Marina | López Ortega | marina@mail.com |

*1 row*

Two observations:

1. The `BEFORE` trigger runs **before** the email's `UNIQUE` constraint **is checked**. So `Marina@Mail.COM` and `marina@mail.com` are detected as duplicates: without normalisation, the constraint would have considered them different.
2. `INITCAP` is not perfect: it turns `de la Cruz` into `De La Cruz`. Automatic normalisation must be **conservative** and documented.

Finish with `ROLLBACK;` so as not to leave the test student behind.

### 11.5 `INSTEAD OF` triggers: views that can be modified

A view built with joins is not always updatable. An `INSTEAD OF` trigger runs **instead of** the DML statement on the view, and decides what to do with the real tables. It is always a row trigger. For example, a view that lets the admin office enrol students by giving the student number (NIA) and the module code, instead of internal identifiers:

```sql
CREATE OR REPLACE VIEW v_enrolment_number AS
    SELECT s.student_number, mo.code AS module_code, mo.programme_code,
           e.academic_year, e.attempt, e.final_mark
    FROM   enrolment e
           JOIN student s ON s.student_id  = e.student_id
           JOIN module mo ON mo.module_id = e.module_id;

CREATE OR REPLACE TRIGGER trg_v_enrolment_number_ins
INSTEAD OF INSERT ON v_enrolment_number
FOR EACH ROW
DECLARE
    v_student_id  student.student_id%TYPE;
    v_module_id   module.module_id%TYPE;
BEGIN
    SELECT student_id INTO v_student_id FROM student WHERE student_number = :NEW.student_number;
    SELECT module_id INTO v_module_id FROM module
    WHERE  code = :NEW.module_code AND programme_code = :NEW.programme_code;

    pr_enrol(v_student_id, v_module_id, :NEW.academic_year);   -- reuses §10.5
END trg_v_enrolment_number_ins;
/
```

```sql
INSERT INTO v_enrolment_number (student_number, module_code, programme_code, academic_year)
VALUES ('10450037', '0484', 'DAM', '2026-27');
-- 1 row created (internally: pr_enrol(1, 2, '2026-27'))
```

The `INSERT` on the view does not touch the view (it stores nothing): it activates the trigger, which translates the student number and the code into identifiers and delegates to the procedure, **with all its validations**. Try it and then `ROLLBACK`.

### 11.6 The mutating table (`ORA-04091`) and the compound trigger

Rule R5 says that a group cannot have more than 30 students. It is a **count over several rows**: it cannot be declared. The obvious idea is an `AFTER ... FOR EACH ROW` trigger that counts the students in the group:

```sql
CREATE OR REPLACE TRIGGER trg_group_max_row               -- WRONG! Only to see the error
AFTER INSERT OR UPDATE OF group_code ON student
FOR EACH ROW
DECLARE
    v_n  PLS_INTEGER;
BEGIN
    SELECT COUNT(*) INTO v_n FROM student WHERE group_code = :NEW.group_code;
    IF v_n > 30 THEN
        RAISE_APPLICATION_ERROR(-20040, 'Group ' || :NEW.group_code || ' exceeds 30 students');
    END IF;
END;
/
```

It compiles without problems. It fails when it runs:

```sql
UPDATE student SET group_code = '2ASIR' WHERE student_id = 30;
```

```text
ORA-04091: table EDUGEST.STUDENT is mutating, trigger/function may not see it
ORA-06512: at "EDUGEST.TRG_GROUP_MAX_ROW", line 7
ORA-04088: error during execution of trigger 'EDUGEST.TRG_GROUP_MAX_ROW'
```

**Why.** While a statement modifies a table, the table is in an intermediate state: some rows have already changed and others have not. A row trigger that queried it would get a result that **depends on the order** in which Oracle processes the rows. To prevent this, Oracle forbids a row trigger (or a function called from it) from reading or modifying the table being modified: this is the **mutating table** error.

> [!NOTE]
> There are specific exceptions to the restriction (for example, some single-row `INSERT ... VALUES` statements), but they should not be used: a correct design does not depend on them. **Statement** triggers do not have this restriction, because they run before or after the table changes.

**The solution: the compound trigger.** A `COMPOUND` trigger groups into a single object the sections of several timing points (`BEFORE STATEMENT`, `BEFORE EACH ROW`, `AFTER EACH ROW`, `AFTER STATEMENT`), which **share the same variables for the duration of the statement**. The technique has two steps:

1. In `AFTER EACH ROW` the table is **not queried**: the trigger only *notes down* in a collection which groups the statement has touched.
2. In `AFTER STATEMENT`, when the statement has finished and the table **is no longer mutating**, the collection is traversed and the count is made.

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE TRIGGER trg_group_max_students
FOR INSERT OR UPDATE OF group_code ON student
COMPOUND TRIGGER

    c_max  CONSTANT PLS_INTEGER := 30;                       -- R5: maximum students per group

    TYPE t_groups IS TABLE OF PLS_INTEGER INDEX BY VARCHAR2(10);
    g_groups  t_groups;                                      -- groups touched by the statement
    v_group   student_group.group_code%TYPE;
    v_n       PLS_INTEGER;

    AFTER EACH ROW IS
    BEGIN
        IF :NEW.group_code IS NOT NULL THEN
            g_groups(:NEW.group_code) := 1;                  -- only note it down: do NOT query STUDENT
        END IF;
    END AFTER EACH ROW;

    AFTER STATEMENT IS
    BEGIN
        v_group := g_groups.FIRST;
        WHILE v_group IS NOT NULL LOOP
            SELECT COUNT(*) INTO v_n FROM student WHERE group_code = v_group;
            IF v_n > c_max THEN
                RAISE_APPLICATION_ERROR(-20040, 'Group ' || v_group || ' would exceed ' || c_max || ' students (it would have ' || v_n || ')');
            END IF;
            v_group := g_groups.NEXT(v_group);
        END LOOP;
    END AFTER STATEMENT;

END trg_group_max_students;
/
```

| Element | What it does |
|---|---|
| `FOR INSERT OR UPDATE OF group_code ON student` | The header of a compound trigger uses `FOR` instead of `BEFORE`/`AFTER`, and does **not** include `FOR EACH ROW` |
| Declarative section (before the sections) | Variables and types **shared** by all the sections. They are initialised when each statement starts and discarded when it ends |
| `TYPE t_groups ... INDEX BY VARCHAR2(10)` | Associative array indexed by group code: it stores each group only once, even if the statement touches several rows |
| `AFTER EACH ROW IS ... END AFTER EACH ROW;` | Runs per row; `:NEW` is available. It notes down the group |
| `AFTER STATEMENT IS ... END AFTER STATEMENT;` | Runs once at the end; now it can query `STUDENT` |
| `FIRST` / `NEXT` | Traverse the keys of the associative array |

**Tests.** Students 30, 31 and 32 have no group, and `2ASIR` is empty. With `c_max = 30` the rule is met:

```sql
UPDATE student SET group_code = '2ASIR' WHERE group_code IS NULL;
-- 3 rows updated
ROLLBACK;
```

To cause the error without creating 28 students, recompile the trigger with `c_max CONSTANT PLS_INTEGER := 2;`:

```sql
UPDATE student SET group_code = '2ASIR' WHERE group_code IS NULL;
```

```text
ORA-20040: Group 2ASIR would exceed 2 students (it would have 3)
ORA-06512: at "EDUGEST.TRG_GROUP_MAX_STUDENTS", line 25
ORA-04088: error during execution of trigger 'EDUGEST.TRG_GROUP_MAX_STUDENTS'
```

The whole statement is undone: the three rows still have no group. Notice that the rule is checked against the **final result**, not row by row, and that `ORA-04091` does not appear.

> [!WARNING]
> This trigger checks the rule in the **session that makes the change**, but it does not see the uncommitted changes of other sessions (read consistency, UD07). Two office staff adding a student at the same time to a group with 29 can both commit and leave it with 31. The solution is to **serialise** access: lock the group's row (`SELECT ... FROM student_group WHERE group_code = ... FOR UPDATE`) before counting. This is step 5 of [practical 8.6](/ud08-plsql/ud08-practicas#practical-86--challenge-the-mutating-table).

Other ways of solving a constraint that needs to read its own table:

| Solution | When | Remarks |
|---|---|---|
| **Compound trigger** | The general option since Oracle 11g | The one used in this unit |
| Simple statement trigger (`AFTER STATEMENT`) | You do not need to know *which rows* changed | It rechecks the whole table |
| Package variable + three triggers | Before Oracle 11g | Obsolete: it is the same as a compound trigger, with more pieces |
| A single access procedure (and revoke direct DML) | Every change goes through an API (`pkg_admin_office`) | The rule lives in the procedure, not in the table |
| Redesign | The rule is a counter | A column with the number of students maintained by the API, or a materialised view with a constraint |
| `PRAGMA AUTONOMOUS_TRANSACTION` | **Never for this** | It would remove the error, but it would read the committed state and not the statement's state: the rule would no longer be reliable |

{{% details title="Try it yourself: a row trigger that calculates an average" %}}
**Task.** A classmate writes an `AFTER UPDATE OF final_mark ON enrolment FOR EACH ROW` trigger that runs `SELECT AVG(final_mark) FROM enrolment WHERE module_id = :NEW.module_id`. What error do they get when running `UPDATE enrolment SET final_mark = final_mark + 0.25 WHERE module_id = 16;`? How would you fix it?

**Solution.** They get `ORA-04091` (table `ENROLMENT` is mutating): the row trigger reads the table that the statement is modifying. It is fixed with a compound trigger: `AFTER EACH ROW` notes down the affected `module_id` values in a collection and `AFTER STATEMENT` calculates the average of each module noted. If all you want is to maintain a summary table, it is simpler to calculate it in a scheduled job (§12).
{{% /details %}}

### 11.7 Lab: firing order and the mutating table

This simulator reproduces an `UPDATE` of **three rows** of `STUDENT` (students 30, 31 and 32, who move to group 2ASIR) and shows, step by step, **when each timing point runs** and at what moment the table is "mutating". It is a teaching simulation: the traces are generated with fixed rules, not by a real DBMS.

{{< trigger-lab >}}

**Experiment 1 · The firing order.** With scenario 1, step through to the end and answer:

1. How many times do `BEFORE STATEMENT` and `AFTER STATEMENT` run? And the row triggers?
2. Do the three `BEFORE EACH ROW` run one after another and then the three `AFTER EACH ROW`, or are they interleaved?
3. At which timing points does the table appear as "mutating"? Where would it be safe to query `STUDENT`?

**Experiment 2 · Two ways of checking rule R5.** Run scenario 2 (the row trigger that counts) and watch what happens to row 30 when the error is raised. Then run scenario 3 with the limit of 30 students and with the limit of 2: compare **when** the `COUNT(*)` query is made and **what it sees** in each case.

{{% details title="What you should have observed" %}}
`BEFORE STATEMENT` and `AFTER STATEMENT` run **once**; the row triggers, **three times** (once per row). The row triggers **are interleaved per row** (before–change–after for row 30, then for row 31...) and the table is only safe to query in `BEFORE STATEMENT` and `AFTER STATEMENT`, the two points that lie outside the pass over the rows.

In scenario 2, the row trigger's query fails as soon as the first row is changed, and Oracle undoes the whole statement: row 30 goes back to `NULL`. In scenario 3 the query is moved to `AFTER STATEMENT`, where there is no longer a mutating table, and it returns 3. With a limit of 30 the statement finishes successfully; with a limit of 2 the trigger raises `ORA-20040` and the whole statement is undone as well.
{{% /details %}}

### 11.8 Managing triggers, and system triggers

| Task | Statement |
|---|---|
| List the triggers | `SELECT trigger_name, trigger_type, triggering_event, table_name, status FROM user_triggers ORDER BY table_name, trigger_name;` |
| Disable one | `ALTER TRIGGER trg_mark_audit DISABLE;` |
| Enable it | `ALTER TRIGGER trg_mark_audit ENABLE;` |
| Disable all the triggers on a table | `ALTER TABLE enrolment DISABLE ALL TRIGGERS;` (and `ENABLE ALL TRIGGERS`) |
| View the code | `SELECT text FROM user_source WHERE name = 'TRG_MARK_AUDIT' ORDER BY line;` |
| Drop it | `DROP TRIGGER trg_mark_audit;` |

> [!WARNING]
> Disabling a trigger **switches off the rule** it implements. It is done during controlled bulk loads (and it is re-enabled and **checked** afterwards), never "to make it work". A disabled trigger in production is an integrity constraint that no longer exists.

Triggers are not limited to DML statements. Oracle supports **system** triggers, which respond to database or session events (RA5.h: "events and triggers"):

| Category | Event (example) | Typical use |
|---|---|---|
| **DML** | `BEFORE`/`AFTER INSERT OR UPDATE OR DELETE ON table` | Integrity, auditing, calculated values |
| **View** | `INSTEAD OF INSERT OR UPDATE OR DELETE ON view` | Making a complex view updatable |
| **DDL** | `AFTER CREATE OR ALTER OR DROP ON SCHEMA` | Logging structural changes (with `ORA_SYSEVENT`, `ORA_DICT_OBJ_NAME`) |
| **Session** | `AFTER LOGON ON SCHEMA` | Setting session parameters, logging access |
| **Database** | `STARTUP`, `SHUTDOWN`, `SERVERERROR` | Start-up tasks, logging server errors |

### 11.9 When NOT to use a trigger

A trigger is **invisible** logic: it does not appear in the application code and it runs without anybody calling it. Use it when there is no declarative alternative:

| Need | Better than a trigger |
|---|---|
| Default value | `DEFAULT` on the column |
| Value of a single row within a range or list | `CHECK` |
| Uniqueness | `UNIQUE` |
| Referential integrity | `FOREIGN KEY` |
| Auto-generated key | `IDENTITY` column (instead of sequence + trigger) |
| Complete business operation called by the application | Stored procedure (such as `pr_enrol`) |

> [!TIP]
> Design triggers to be **short and single-purpose**: one for auditing, another for each rule. A 200-line trigger that validates, audits, recalculates and sends notices is impossible to test. Document in a comment which constraint from the catalogue it implements (R1, R3...), and have a test for each one.

{{< quiz >}}
- q: "In an `AFTER UPDATE ... FOR EACH ROW` row trigger, what do `:OLD.final_mark` and `:NEW.final_mark` contain when the mark is changed from 4.75 to 6?"
  options: ["`:OLD` is 6 and `:NEW` is 4.75", "`:OLD` is 4.75 and `:NEW` is 6", "Both are 6", "Both are `NULL`"]
  answer: 1
  explain: "`:OLD` contains the row before the change and `:NEW` the row after it. In an `INSERT`, `:OLD` is null; in a `DELETE`, `:NEW` is null."
- q: "Why does `trg_mark_audit` use `NVL(NEW.final_mark, -1) <> NVL(OLD.final_mark, -1)` instead of `NEW.final_mark <> OLD.final_mark`?"
  options: ["Because `<>` does not exist in `WHEN`", "Because if either mark is `NULL` the comparison is unknown and the change would not be audited", "Because `NVL` is faster", "Because `-1` is the minimum mark"]
  answer: 1
  explain: "A comparison with `NULL` is neither true nor false. Without `NVL`, going from `NULL` to 6 (or cancelling a mark) would not fire the body and the change would not be audited."
- q: "An `AFTER INSERT ... FOR EACH ROW` trigger on `STUDENT` runs `SELECT COUNT(*) FROM student ...`. What happens?"
  options: ["It works and counts all the rows", "Oracle returns `ORA-04091` (mutating table)", "The trigger does not compile", "It runs but counts zero rows"]
  answer: 1
  explain: "A row trigger cannot read the table that the statement is modifying: the result would depend on the order in which the rows are processed. It compiles fine and fails when it runs."
- q: "In a compound trigger, in which section is it safe to query the table being modified?"
  options: ["`BEFORE EACH ROW`", "`AFTER EACH ROW`", "`AFTER STATEMENT`", "In none"]
  answer: 2
  explain: "In `AFTER STATEMENT` the statement has finished and the table is no longer mutating. That is why the technique consists of noting down in `AFTER EACH ROW` and checking in `AFTER STATEMENT`."
- q: "An `INSTEAD OF INSERT` trigger on a view…"
  options: ["Runs after the `INSERT` on the view", "Runs instead of the `INSERT` and decides what to do with the real tables", "Can only be created on tables", "Is a statement trigger, not a row trigger"]
  answer: 1
  explain: "`INSTEAD OF` only exists on views, is always a row trigger and replaces the DML statement: the programmer decides how it is translated to the base tables."
{{< /quiz >}}


---


## 12. Events and scheduled jobs {#12-events-and-scheduled-jobs}

### 12.1 Trigger, procedure or scheduled job

There are three ways of running code without a person launching it by hand. They differ in **what sets them off**:

| | What sets it off | Example in EduGest |
|---|---|---|
| **Trigger** | A **data event**: a DML statement, a login, a `CREATE` | Auditing a mark change |
| **Procedure** | An **explicit call** by a person or an application | Enrolling a student |
| **Scheduled job** (*job*) | The **clock**: a calendar | Recalculating the summary per group every night |

A scheduled job is used for periodic, unattended work: summaries, clean-ups, closings, notices. In Oracle it is provided by the **`DBMS_SCHEDULER`** package; other DBMSs call it an *event* (MySQL/MariaDB) or delegate it to an external agent (§12.5).

### 12.2 A case: the summary table per group

Querying a group's average goes through many rows. If the admin office needs that figure constantly, it is worth having it already calculated in a **summary table** (UD07 §5.3) that is refreshed in the early hours of the morning.

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE TABLE group_summary (
    group_code     VARCHAR2(10) CONSTRAINT pk_group_summary PRIMARY KEY,
    students       NUMBER(3)    CONSTRAINT nn_group_summary_students NOT NULL,
    enrolments     NUMBER(5)    CONSTRAINT nn_group_summary_enrol NOT NULL,
    average_mark   NUMBER(4,2),
    absence_hours  NUMBER(5)    DEFAULT 0 CONSTRAINT nn_group_summary_absences NOT NULL,
    calculated_at  TIMESTAMP    DEFAULT SYSTIMESTAMP CONSTRAINT nn_group_summary_calc NOT NULL,
    CONSTRAINT fk_group_summary FOREIGN KEY (group_code) REFERENCES student_group (group_code)
);
COMMENT ON COLUMN group_summary.average_mark IS 'Average of the non-null marks of the group';
```

The procedure that fills it uses `MERGE` (UD07 §5.4): it inserts the new groups and updates the existing ones. Each figure is calculated with its own subquery so that the joins with `ENROLMENT` and `ABSENCE` do not duplicate rows:

```sql
CREATE OR REPLACE PROCEDURE pr_recalculate_summary
IS
BEGIN
    MERGE INTO group_summary r
    USING (
        SELECT g.group_code,
               (SELECT COUNT(*) FROM student s
                WHERE  s.group_code = g.group_code)                        AS students,
               (SELECT COUNT(*) FROM enrolment e
                       JOIN student s ON s.student_id = e.student_id
                WHERE  s.group_code = g.group_code)                        AS enrolments,
               (SELECT ROUND(AVG(e.final_mark), 2) FROM enrolment e
                       JOIN student s ON s.student_id = e.student_id
                WHERE  s.group_code = g.group_code)                        AS average_mark,
               (SELECT NVL(SUM(a.hours), 0) FROM absence a
                       JOIN enrolment e ON e.enrolment_id = a.enrolment_id
                       JOIN student s   ON s.student_id   = e.student_id
                WHERE  s.group_code = g.group_code)                        AS absence_hours
        FROM   student_group g
    ) o
    ON (r.group_code = o.group_code)
    WHEN MATCHED THEN
        UPDATE SET r.students      = o.students,
                   r.enrolments    = o.enrolments,
                   r.average_mark  = o.average_mark,
                   r.absence_hours = o.absence_hours,
                   r.calculated_at = SYSTIMESTAMP
    WHEN NOT MATCHED THEN
        INSERT (group_code, students, enrolments, average_mark, absence_hours)
        VALUES (o.group_code, o.students, o.enrolments, o.average_mark, o.absence_hours);

    COMMIT;          -- unattended task: nobody else will commit (see §10.4)
END pr_recalculate_summary;
/
```

```sql
EXEC pr_recalculate_summary
SELECT group_code, students, enrolments, average_mark, absence_hours FROM group_summary ORDER BY group_code;
```

| GROUP_CODE | STUDENTS | ENROLMENTS | AVERAGE_MARK | ABSENCE_HOURS |
|---|---|---|---|---|
| 1ASIR | 5 | 25 | 7.07 | 11 |
| 1DAM | 7 | 35 | 6.4 | 18 |
| 1DAW | 6 | 30 | 6.19 | 14 |
| 2ASIR | 0 | 0 | *(null)* | 0 |
| 2DAM | 6 | 33 | 6.17 | 25 |
| 2DAW | 5 | 20 | 5.93 | 13 |

*6 rows*

Check: the enrolments add up to 143 and the absence hours to 81, the totals in the database. Group `2ASIR` has no students: its average is `NULL`, not 0.

### 12.3 `DBMS_SCHEDULER`: creating and controlling jobs

`DBMS_SCHEDULER` separates what is run (the **action**) from when it is run (the **calendar**). The basic unit is the *job*:

| Concept | What it is |
|---|---|
| **Job** | An action plus a calendar: "run this at this time" |
| **Action** (`job_type`) | `STORED_PROCEDURE` (calls a procedure), `PLSQL_BLOCK` (an anonymous block), `EXECUTABLE` (an operating system program) |
| **Calendar** (`repeat_interval`) | A calendar string, e.g. `FREQ=DAILY; BYHOUR=2` |
| **Program** and **Schedule** | Named action and calendar, reusable by several jobs |
| **Chain**, **Window** | Chains of jobs with dependencies; resource windows. Not covered here |

{{< sgbd "Oracle 26ai" >}}

```sql
BEGIN
    DBMS_SCHEDULER.CREATE_JOB(
        job_name        => 'JOB_NIGHTLY_SUMMARY',
        job_type        => 'STORED_PROCEDURE',
        job_action      => 'PR_RECALCULATE_SUMMARY',
        start_date      => SYSTIMESTAMP AT TIME ZONE 'Europe/Madrid',
        repeat_interval => 'FREQ=DAILY; BYHOUR=2; BYMINUTE=0; BYSECOND=0',
        enabled         => TRUE,
        auto_drop       => FALSE,
        comments        => 'Recalculates GROUP_SUMMARY every night at 02:00');
END;
/
```

| Parameter | Meaning |
|---|---|
| `job_name` | Name of the job. It is stored in upper case |
| `job_type`, `job_action` | What is run. With `STORED_PROCEDURE`, the name of the procedure |
| `start_date` | From when the calendar is valid. With a named time zone (`Europe/Madrid`) the job respects the change to and from summer time |
| `repeat_interval` | The calendar (see below). If omitted, the job runs **once** |
| `enabled` | `TRUE` activates it when it is created. With `FALSE` it has to be activated with `ENABLE` |
| `auto_drop` | `TRUE` drops the job when its last run finishes (useful for one-off jobs) |

> [!NOTE]
> Creating jobs requires the `CREATE JOB` privilege. If you see `ORA-27486: insufficient privileges`, the database administrator must run `GRANT CREATE JOB TO edugest;`. Jobs with `DBMS_SCHEDULER` replace `DBMS_JOB`, the old mechanism that still appears in old documentation.

**Calendar strings.** They follow a format based on the iCalendar standard (RFC 5545): a frequency (`FREQ`) and restrictions (`BY...`).

| String | When it runs |
|---|---|
| `FREQ=MINUTELY; INTERVAL=1` | Every minute (for testing) |
| `FREQ=HOURLY; INTERVAL=4` | Every 4 hours |
| `FREQ=DAILY; BYHOUR=2; BYMINUTE=0` | Every day at 02:00 |
| `FREQ=WEEKLY; BYDAY=MON,TUE,WED,THU,FRI; BYHOUR=7; BYMINUTE=30` | Monday to Friday at 07:30 |
| `FREQ=MONTHLY; BYMONTHDAY=1; BYHOUR=6` | On the 1st of every month at 06:00 |
| `FREQ=YEARLY; BYMONTH=9; BYMONTHDAY=1; BYHOUR=0` | On 1 September, at midnight |

Oracle can **calculate when a calendar would run** without creating anything, with `EVALUATE_CALENDAR_STRING`. It is the way to check that the string says what you think it says:

```sql
DECLARE
    v_next_run  TIMESTAMP WITH TIME ZONE;
BEGIN
    DBMS_SCHEDULER.EVALUATE_CALENDAR_STRING(
        calendar_string   => 'FREQ=WEEKLY; BYDAY=MON,TUE,WED,THU,FRI; BYHOUR=7; BYMINUTE=30',
        start_date        => NULL,
        return_date_after => TO_TIMESTAMP_TZ('14/05/2027 08:00 Europe/Madrid', 'DD/MM/YYYY HH24:MI TZR'),
        next_run_date     => v_next_run);
    DBMS_OUTPUT.PUT_LINE('Next run: ' || TO_CHAR(v_next_run, 'DD/MM/YYYY HH24:MI'));
END;
/
```

```text
Next run: 17/05/2027 07:30
```

14 May 2027 is a Friday and 07:30 has already passed, so the next run is on Monday the 17th.

**Controlling the jobs:**

| Task | Statement |
|---|---|
| Run now, without waiting | `EXEC DBMS_SCHEDULER.RUN_JOB('JOB_NIGHTLY_SUMMARY')` |
| Disable / enable | `EXEC DBMS_SCHEDULER.DISABLE('JOB_NIGHTLY_SUMMARY')` / `ENABLE` |
| Change the calendar | `EXEC DBMS_SCHEDULER.SET_ATTRIBUTE('JOB_NIGHTLY_SUMMARY', 'repeat_interval', 'FREQ=WEEKLY; BYDAY=MON,TUE,WED,THU,FRI; BYHOUR=7; BYMINUTE=30')` |
| Drop | `EXEC DBMS_SCHEDULER.DROP_JOB('JOB_NIGHTLY_SUMMARY')` |
| View the jobs and their next run | `SELECT job_name, enabled, state, last_start_date, next_run_date FROM user_scheduler_jobs;` |
| View the run history | `SELECT log_date, job_name, status, error#, additional_info FROM user_scheduler_job_run_details ORDER BY log_date DESC;` |

The history is the diagnostic tool: each run is recorded with its `STATUS` (`SUCCEEDED` or `FAILED`) and, if it fails, the error code (`ERROR#`) and its text (`ADDITIONAL_INFO`).

> [!WARNING]
> A scheduled job runs **with nobody watching**: there is no screen on which to read a `DBMS_OUTPUT` and nobody to ask. Three consequences: the procedure must do its own `COMMIT` (§10.4); it must **record its result** in a log table; and you must **check the history** from time to time, because a job that fails every night warns nobody. And do not forget to drop your test jobs (`DROP_JOB`): they keep running in your container for as long as they exist.

### 12.4 Event-based jobs

As well as calendar-based jobs, `DBMS_SCHEDULER` supports **event-based** jobs: they run when another part of the system sends a message to a queue (for example, when a file arrives or a load finishes). They are jobs with `event_condition` and `queue_spec` instead of `repeat_interval`. They are beyond the scope of this unit, but it is worth knowing that the Oracle scheduler is really a system that reacts to events, not just a clock.

### 12.5 Equivalents in other DBMSs

Portability here is almost zero: each DBMS handles scheduled jobs differently, and two of them do not even include them out of the box.

{{< sgbd "MySQL / MariaDB" >}}

They are **events** (`CREATE EVENT`), run by the *event scheduler*, which must be switched on:

```sql
SET GLOBAL event_scheduler = ON;

CREATE EVENT ev_nightly_summary
ON SCHEDULE EVERY 1 DAY
STARTS (TIMESTAMP(CURRENT_DATE) + INTERVAL 1 DAY + INTERVAL 2 HOUR)
DO CALL pr_recalculate_summary();
```

{{< sgbd "PostgreSQL" >}}

**It has no built-in scheduler.** The options are the **`pg_cron`** extension, the **pgAgent** agent (from pgAdmin) or the operating system's `cron`:

```sql
-- Requires installing the pg_cron extension and loading it (shared_preload_libraries)
CREATE EXTENSION pg_cron;
SELECT cron.schedule('nightly-summary', '0 2 * * *', 'CALL pr_recalculate_summary()');
```

{{< sgbd "SQL Server" >}}

They are scheduled with **SQL Server Agent** (not available in the Express edition) through procedures in `msdb`:

```sql
EXEC msdb.dbo.sp_add_job         @job_name = N'nightly_summary';
EXEC msdb.dbo.sp_add_jobstep     @job_name = N'nightly_summary', @step_name = N'recalculate',
                                 @subsystem = N'TSQL', @command = N'EXEC dbo.pr_recalculate_summary;',
                                 @database_name = N'edugest';
EXEC msdb.dbo.sp_add_jobschedule @job_name = N'nightly_summary', @name = N'daily_2am',
                                 @freq_type = 4, @freq_interval = 1, @active_start_time = 020000;
EXEC msdb.dbo.sp_add_jobserver   @job_name = N'nightly_summary';
```

| | Oracle | MySQL / MariaDB | PostgreSQL | SQL Server |
|---|---|---|---|---|
| **Mechanism** | `DBMS_SCHEDULER` (built in) | `EVENT` (built in) | `pg_cron` / pgAgent / `cron` (external) | SQL Server Agent (separate service) |
| **Calendar** | `FREQ=...` string | `EVERY n unit` | `cron` expression | `@freq_type`... parameters |
| **History** | `*_SCHEDULER_JOB_RUN_DETAILS` views | Keeps no history; you have to log it | `cron.job_run_details` table | `msdb.dbo.sysjobhistory` |
| **Activation** | Active by default | `event_scheduler = ON` | Install and configure the extension | Agent service running |

---

## 13. Packages

### 13.1 What a package is

A **package** groups related subprograms, constants, variables and types under a single name. It is the organisational unit of PL/SQL (RA5.d, RA5.f): instead of twenty separate procedures, a `pkg_admin_office` with the admin office's operations. It has two parts:

| Part | What it contains | Who can see it |
|---|---|---|
| **Specification** (*package specification*) | The **public interface**: headers of the subprograms and visible constants | Anyone with `EXECUTE` on the package |
| **Body** (*package body*) | The **implementation** and the private elements | Only the package |

Advantages: a single `GRANT EXECUTE`; details can be hidden (whatever is not in the specification is private); package variables keep their value during the session; and changing the body does not invalidate the callers, only changing the specification does.

### 13.2 Example: `pkg_reports`

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE PACKAGE pkg_reports AS
    c_pass_mark  CONSTANT NUMBER(3,1) := 5;                      -- public constant

    FUNCTION  group_students (p_group_code IN student_group.group_code%TYPE) RETURN PLS_INTEGER;
    PROCEDURE group_summary  (p_group_code IN student_group.group_code%TYPE);
END pkg_reports;
/

CREATE OR REPLACE PACKAGE BODY pkg_reports AS

    -- Private: not in the specification, only the package's subprograms can see it
    FUNCTION group_average (p_group_code IN student_group.group_code%TYPE) RETURN NUMBER
    IS
        v_average  NUMBER;
    BEGIN
        SELECT ROUND(AVG(e.final_mark), 2)
        INTO   v_average
        FROM   enrolment e JOIN student s ON s.student_id = e.student_id
        WHERE  s.group_code = p_group_code;
        RETURN v_average;
    END group_average;

    FUNCTION group_students (p_group_code IN student_group.group_code%TYPE) RETURN PLS_INTEGER
    IS
        v_n  PLS_INTEGER;
    BEGIN
        SELECT COUNT(*) INTO v_n FROM student WHERE group_code = p_group_code;
        RETURN v_n;
    END group_students;

    PROCEDURE group_summary (p_group_code IN student_group.group_code%TYPE)
    IS
    BEGIN
        DBMS_OUTPUT.PUT_LINE('Group ' || p_group_code || ': ' ||
                             group_students(p_group_code) || ' students, average ' ||
                             NVL(TO_CHAR(group_average(p_group_code)), 'no marks'));
    END group_summary;

END pkg_reports;
/
```

```sql
EXEC pkg_reports.group_summary('2DAW')
EXEC pkg_reports.group_summary('2ASIR')
SELECT pkg_reports.group_students('1DAM') AS students FROM dual;
```

```text
Group 2DAW: 5 students, average 5.93
Group 2ASIR: 0 students, average no marks

  STUDENTS
----------
         7
```

It is called with `package.element`. `group_average` cannot be accessed from outside (`pkg_reports.group_average(...)` would give `PLS-00302`); `group_students` is public and can even be used in an SQL query.

| Rule | Detail |
|---|---|
| Order in the body | A private subprogram must be **declared before** another one uses it (that is why `group_average` comes first) |
| Body and specification | Each public header must match its implementation **exactly** |
| State | A package variable or constant keeps its value for the duration of each user's **session** |
| `ORA-04068` | If you recompile a package with state while other sessions are using it, those sessions get "existing state of packages has been discarded"; simply repeat the call |
| Overloading | Inside a package there can be several subprograms with the same name and different parameters |

> [!TIP]
> The challenge in [practical 8.8](/ud08-plsql/ud08-practicas#practical-88--challenge-the-admin-office-package) is to build `pkg_admin_office` with `enrol`, `enrol_full_year`, `promote` and `average`. In the project, that package is the admin office's **only way** of enrolling students: it has `EXECUTE` on it but no `INSERT` on `ENROLMENT`. This means the catalogue rules cannot be bypassed with a direct statement.

---

## 14. Comparison with other DBMSs

PL/SQL belongs to Oracle. If tomorrow you work with another DBMS, the **concepts** are the same (variables, conditions, loops, cursors, exceptions, triggers); what changes is the syntax and some design decisions. The table shows what is **specific to each DBMS**:

| | Oracle | PostgreSQL | MySQL / MariaDB | SQL Server |
|---|---|---|---|---|
| **Language** | PL/SQL | PL/pgSQL (and others: PL/Python...) | SQL/PSM (stored routines) | Transact-SQL (T-SQL) |
| **Anonymous block** | `DECLARE ... BEGIN ... END;` | `DO $$ ... $$;` | MariaDB: `BEGIN NOT ATOMIC ... END`; MySQL: does not exist, you have to create a routine | A T-SQL batch, no block needed |
| **Variable** | `v_x NUMBER;` in `DECLARE` | `v_x numeric;` in `DECLARE` | `DECLARE v_x DECIMAL;` inside `BEGIN` | `DECLARE @x DECIMAL;` |
| **Assignment** | `v_x := 1;` | `v_x := 1;` | `SET v_x = 1;` | `SET @x = 1;` |
| **Conditional** | `IF ... ELSIF ... END IF;` | `IF ... ELSIF ... END IF;` | `IF ... ELSEIF ... END IF;` | `IF ... ELSE ...` (with `BEGIN/END`) |
| **Loops** | `LOOP`, `WHILE`, `FOR` | `LOOP`, `WHILE`, `FOR` | `LOOP`, `WHILE`, `REPEAT` | Only `WHILE` |
| **Parameters** | `IN`, `OUT`, `IN OUT` | `IN`, `OUT`, `INOUT` | `IN`, `OUT`, `INOUT` | `@p type [OUTPUT]` |
| **Call** | `EXEC` / `CALL` | `CALL` | `CALL` | `EXEC` |
| **Cursors** | `CURSOR`, cursor `FOR` loop | `FOR r IN SELECT ... LOOP` or explicit cursor | Explicit cursor with `HANDLER ... NOT FOUND` | Explicit cursor with `@@FETCH_STATUS` |
| **Catching errors** | `EXCEPTION WHEN ...` | `EXCEPTION WHEN ...` | `DECLARE HANDLER FOR ...` | `TRY ... CATCH` |
| **Custom error** | `RAISE_APPLICATION_ERROR(-20xxx, ...)` | `RAISE EXCEPTION '...'` | `SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = ...` | `THROW 50000, '...', 1` |
| **Triggers** | Row and statement; `BEFORE`/`AFTER`/`INSTEAD OF`; `:NEW`/`:OLD`; compound | Row and statement; separate trigger function; `NEW`/`OLD` | Row only; `BEFORE`/`AFTER`; `NEW.`/`OLD.`; no `INSTEAD OF` | Statement only; `AFTER`/`INSTEAD OF`; `inserted` and `deleted` tables |
| **Mutating table** | Yes (`ORA-04091`) | Does not exist as an error | Yes (error 1442) | No (the trigger sees the whole batch) |
| **Packages** | Yes | No (schemas and extensions) | No | No (schemas) |
| **Scheduled jobs** | `DBMS_SCHEDULER` | `pg_cron` / `cron` | `CREATE EVENT` | SQL Server Agent |

### 14.1 The same function in four DBMSs

The `fn_grade` function from §8.3 written in each of them. Notice what changes: the header, the way the return type is declared and the block delimiters; the logic (`CASE`) is identical.

{{< sgbd "PostgreSQL 17" >}}

```sql
CREATE OR REPLACE FUNCTION fn_grade(p_mark NUMERIC) RETURNS TEXT
LANGUAGE plpgsql IMMUTABLE
AS $$
BEGIN
    RETURN CASE
               WHEN p_mark IS NULL THEN 'NC'
               WHEN p_mark < 5     THEN 'Insuficiente'
               WHEN p_mark < 6     THEN 'Suficiente'
               WHEN p_mark < 7     THEN 'Bien'
               WHEN p_mark < 9     THEN 'Notable'
               ELSE                     'Sobresaliente'
           END;
END;
$$;
```

{{< sgbd "MySQL / MariaDB" >}}

```sql
DELIMITER //
CREATE FUNCTION fn_grade(p_mark DECIMAL(4,2)) RETURNS VARCHAR(15)
DETERMINISTIC
BEGIN
    RETURN CASE
               WHEN p_mark IS NULL THEN 'NC'
               WHEN p_mark < 5     THEN 'Insuficiente'
               WHEN p_mark < 6     THEN 'Suficiente'
               WHEN p_mark < 7     THEN 'Bien'
               WHEN p_mark < 9     THEN 'Notable'
               ELSE                     'Sobresaliente'
           END;
END //
DELIMITER ;
```

`DELIMITER` is a command of the `mysql` client: it temporarily changes the terminator so that the inner `;` does not close the routine, the same problem that Oracle's `/` solves.

{{< sgbd "SQL Server" >}}

```sql
CREATE OR ALTER FUNCTION dbo.fn_grade (@mark DECIMAL(4,2))
RETURNS VARCHAR(15)
AS
BEGIN
    RETURN CASE
               WHEN @mark IS NULL THEN 'NC'
               WHEN @mark < 5     THEN 'Insuficiente'
               WHEN @mark < 6     THEN 'Suficiente'
               WHEN @mark < 7     THEN 'Bien'
               WHEN @mark < 9     THEN 'Notable'
               ELSE                    'Sobresaliente'
           END;
END;
```

### 14.2 The same audit trigger in three DBMSs

The `trg_mark_audit` trigger (§11.2) in the other three DBMSs. The most visible difference is how each one accesses the values before and after the change.

{{< sgbd "PostgreSQL 17" >}}

```sql
-- In PostgreSQL the trigger is TWO objects: a function and the trigger that invokes it
CREATE OR REPLACE FUNCTION fn_trg_mark_audit() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.final_mark IS DISTINCT FROM OLD.final_mark THEN
        INSERT INTO mark_audit (enrolment_id, old_mark, new_mark, username)
        VALUES (OLD.enrolment_id, OLD.final_mark, NEW.final_mark, current_user);
    END IF;
    RETURN NEW;
END;
$$;

CREATE TRIGGER trg_mark_audit
AFTER UPDATE OF final_mark ON enrolment
FOR EACH ROW EXECUTE FUNCTION fn_trg_mark_audit();
```

{{< sgbd "MySQL / MariaDB" >}}

```sql
-- No "UPDATE OF column" and no WHEN: the condition goes inside the body.
-- "<=>" is the equality operator that treats NULL as just another value.
DELIMITER //
CREATE TRIGGER trg_mark_audit
AFTER UPDATE ON enrolment
FOR EACH ROW
BEGIN
    IF NOT (NEW.final_mark <=> OLD.final_mark) THEN
        INSERT INTO mark_audit (enrolment_id, old_mark, new_mark, username)
        VALUES (OLD.enrolment_id, OLD.final_mark, NEW.final_mark, CURRENT_USER());
    END IF;
END //
DELIMITER ;
```

{{< sgbd "SQL Server" >}}

```sql
-- Fires once per STATEMENT: there is no :NEW/:OLD but the "inserted" and "deleted" tables,
-- with all the affected rows. You work with sets, not row by row.
CREATE OR ALTER TRIGGER trg_mark_audit
ON enrolment
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO mark_audit (enrolment_id, old_mark, new_mark, username)
    SELECT d.enrolment_id, d.final_mark, i.final_mark, SUSER_SNAME()
    FROM   deleted d
           JOIN inserted i ON i.enrolment_id = d.enrolment_id
    WHERE  ISNULL(i.final_mark, -1) <> ISNULL(d.final_mark, -1);
END;
```

> [!NOTE]
> SQL Server's design requires a change of mindset: there is no row trigger, so **the mutating table problem does not arise**, but you must always think in sets of rows. And in MySQL/MariaDB, since there are no `INSTEAD OF` or statement triggers, multi-row rules (R4, R5) are usually implemented with procedures that control access.

---

## 15. Common errors

| Symptom | Cause | Solution |
|---|---|---|
| The block "works" but shows nothing | `SET SERVEROUTPUT ON` is missing or the output panel is closed | Enable it in every session (§2.4) |
| SQLcl keeps waiting after you type the block | The final `/` is missing | Write it on a line on its own (§2.3) |
| `PLS-00103: Encountered the symbol ...` | Forgotten `;`, unclosed `END IF` or `END LOOP`, extra comma | Check the line indicated and the one before it (§2.5) |
| `PLS-00428: an INTO clause is expected` | `SELECT` in a block without `INTO` or a cursor | Add `INTO` or use a cursor `FOR` loop |
| `Warning: ... created with compilation errors` | The subprogram has `PLS-` errors | `SHOW ERRORS` or `USER_ERRORS` |
| `ORA-01403: no data found` | `SELECT ... INTO` with no rows | Handle `NO_DATA_FOUND` or use an aggregate (§9.2) |
| `ORA-01422: exact fetch returns more than requested number of rows` | `SELECT ... INTO` with several rows | Make the `WHERE` more specific or use a cursor (§7) |
| The condition `WHERE student_id = student_id` returns all rows | Parameter or variable with the same name as the column | `p_` and `v_` prefixes (§3.4) |
| An `IF x > 5 ... ELSE` marks a student with no mark as failed | The comparison with `NULL` is unknown and falls into the `ELSE` | Ask `IS NULL` first (§5.1) |
| The last record of the cursor appears twice | `EXIT WHEN c%NOTFOUND` placed after using the variables | Right after the `FETCH` (§7.2) |
| `ORA-01000: maximum open cursors exceeded` | Explicit cursors without `CLOSE` | Always close them, or use a cursor `FOR` loop |
| `ORA-14551: cannot perform a DML operation inside a query` | Function with `INSERT`/`UPDATE` called from a `SELECT` | Turn it into a procedure (§8.6) |
| `ORA-04091: table is mutating` | Row trigger that reads its own table | Compound trigger (§11.6) |
| `ORA-04092: cannot COMMIT in a trigger` | `COMMIT` or `ROLLBACK` inside a trigger | Remove it; the trigger is part of the statement's transaction |
| `ORA-04084: cannot change NEW values for this trigger type` | Assigning `:NEW` in an `AFTER` trigger | Use a `BEFORE` trigger |
| `ORA-04088` + `ORA-20xxx` | The trigger has deliberately rejected the statement | The cause is the `ORA-20xxx`: read its message |
| `ORA-06510: unhandled user-defined exception` | `RAISE` of a custom exception with no handler | Handle it or use `RAISE_APPLICATION_ERROR` |
| `ORA-27486: insufficient privileges` when creating a job | The `CREATE JOB` privilege is missing | `GRANT CREATE JOB TO edugest;` run by the administrator |
| `ORA-04068: existing state of packages has been discarded` | A package with state was recompiled while in use | Repeat the call |
| `WHEN OTHERS THEN NULL` and data that does not add up | An error has been silently swallowed | Log it and re-raise with `RAISE;` (§9.3) |
| The procedure's changes do not appear in another session | The `COMMIT` is missing (which, by design, the procedure does not do) | Commit from the caller (§10.4) |

---

## 16. Good practices

- **One SQL statement rather than a loop.** If the task fits in an `UPDATE` or an `INSERT ... SELECT`, do not write it with a cursor (§7.7).
- **Use `%TYPE` and `%ROWTYPE`** instead of repeating the column types.
- **Prefixes in names** (`v_`, `p_`, `c_`, `r_`, `e_`) so as not to confuse variables, parameters and columns.
- **Always write the `ELSE`** of a `CASE` and the `IS NULL` branch of conditions that handle data that may be missing.
- **A cursor `FOR` loop rather than an explicit cursor**, unless you need the fine control of `OPEN`/`FETCH`/`CLOSE`.
- **A function calculates and does not modify data; a procedure does things.** Functions called from SQL must be pure.
- **Only handle the errors you know how to handle.** No `WHEN OTHERS THEN NULL`: log the error and re-raise it with `RAISE;`.
- **Define a catalogue of custom errors** (`-20010`...), with one code per rule and a message that says which data failed.
- **Do not `COMMIT` in business operations** that others call; do so in unattended tasks.
- **If you have to undo part of the work, use `SAVEPOINT`** explicitly; do not rely on what happens implicitly.
- **One rule, one trigger; every trigger short.** Comment which constraint from the catalogue it implements and write a test for each one.
- **Before writing a trigger, ask yourself whether a `CHECK`, a `DEFAULT`, a foreign key or a procedure is enough** (§11.9).
- **Grant `EXECUTE` on the procedure instead of `INSERT` on the table** when the business rule matters.
- **A scheduled job records its result** in a table and its history is reviewed. Do not forget to drop the test jobs.
- **Each object in its own `.sql` file**, with `CREATE OR REPLACE`, ending in `/` and under version control.
- **Mark what is Oracle-specific in the documentation** if the code has to be ported to another DBMS.

---

{{< tarjetas titulo="Review the UD08 terms" >}}
- t: "Anonymous block"
  d: "Unnamed PL/SQL code: DECLARE, BEGIN, EXCEPTION, END."
- t: "Procedure"
  d: "Named stored subprogram that performs an action."
- t: "Function"
  d: "Stored subprogram that returns a value and can be used in SQL."
- t: "Cursor"
  d: "Pointer that goes through the rows of a query one by one."
- t: "Exception"
  d: "Error handled in the EXCEPTION section."
- t: "Trigger"
  d: "Code that runs automatically in response to a DML, DDL or system event."
- t: "Package"
  d: "Group of related procedures, functions and variables."
{{< /tarjetas >}}

## 17. Summary

| Concept | Key idea | Essential syntax |
|---|---|---|
| Ways of automating | Script, anonymous block, function, procedure, package, trigger and scheduled job: they differ in **where they live** and **what runs them** | — |
| Running scripts | Client commands (`SET`, `SPOOL`, `@`) are not understood by the server; PL/SQL blocks end with `;` and `/` | `@file.sql`, `SET SERVEROUTPUT ON` |
| Block | `DECLARE` (optional), `BEGIN` ... `EXCEPTION` (optional) ... `END;` | `DECLARE ... BEGIN ... END;` |
| Variables | Typed, can inherit from the table with `%TYPE` and `%ROWTYPE`. Different from **substitution** variables (`&`), which the client resolves | `v_x table.col%TYPE;`, `SELECT ... INTO` |
| Flow control | `IF`/`ELSIF`, `CASE`, `LOOP`/`WHILE`/`FOR`; beware of `NULL` | `IF ... THEN ... END IF;` |
| DBMS functions | SQL functions work in PL/SQL (except aggregate and analytic functions and `DECODE`); `NVL` and `SYSDATE` are Oracle's | `NVL`, `TO_CHAR`, `MONTHS_BETWEEN` |
| Cursors | Implicit (`SQL%ROWCOUNT`), explicit (`OPEN`/`FETCH`/`CLOSE`), `FOR`, with parameters | `FOR r IN (SELECT ...) LOOP` |
| User functions | Return a value and are used in SQL; no DML if called from a query | `CREATE OR REPLACE FUNCTION ... RETURN` |
| Procedures | Do something; `IN`, `OUT`, `IN OUT` parameters; `EXECUTE` instead of direct `INSERT` | `CREATE OR REPLACE PROCEDURE` |
| Exceptions | Predefined, custom, `PRAGMA EXCEPTION_INIT`; `RAISE_APPLICATION_ERROR` between -20000 and -20999 | `EXCEPTION WHEN ... THEN` |
| Triggers | Run on their own in response to an event; `:NEW`/`:OLD`; `BEFORE` modifies, `AFTER` audits; `INSTEAD OF` on views | `CREATE TRIGGER ... FOR EACH ROW` |
| Mutating table | A row trigger cannot read its own table (`ORA-04091`); solved by noting down in `AFTER EACH ROW` and checking in `AFTER STATEMENT` | `COMPOUND TRIGGER` |
| Scheduled jobs | A calendar + an action; nobody watching: you must log and monitor | `DBMS_SCHEDULER.CREATE_JOB` |
| Packages | Specification (interface) and body (implementation); private elements | `CREATE PACKAGE` / `PACKAGE BODY` |
| Other DBMSs | Same concepts, different syntax; triggers and scheduled jobs are what changes most | PL/pgSQL, SQL/PSM, T-SQL |

Ideas to remember:

1. **What is stored in the database is compiled once.** Everything else is parsed every time.
2. **An `&` is resolved by the client; a `v_` is resolved by the server.**
3. **The most dangerous exception is the one that is silently swallowed.**
4. **A business operation does not commit; the caller decides.** An unattended task does.
5. **A trigger is a constraint that runs on its own:** small, single-purpose and with its own test.
6. **If you need to read the table you are modifying, do not do it row by row:** note down per row and check at the end.

---

## 18. Self-assessment

{{< quiz >}}
- q: "What distinguishes a function from a stored procedure?"
  options: ["A function cannot have parameters", "A function returns a value and can be used inside a `SELECT`; a procedure performs an action", "A procedure is not stored in the database", "A function can only be called from a trigger"]
  answer: 1
  explain: "Both are stored subprograms with parameters. A function ends with `RETURN` and can be part of an SQL expression; a procedure is invoked as a statement and returns information, if at all, through `OUT` parameters."
- q: "A script uses `WHERE group_code = '&group'`. Which statement is correct?"
  options: ["`&group` is a PL/SQL variable declared on the server", "The client replaces `&group` before sending the text to the server", "The value changes on each iteration of a loop", "It works the same inside a stored procedure"]
  answer: 1
  explain: "A substitution variable is text that the client pastes into the code before sending it. That is why it does not exist in a stored procedure and does not change inside a loop."
- q: "What does `SELECT AVG(final_mark) INTO v_average FROM enrolment WHERE student_id = 30;` do if student 30 has no enrolments?"
  options: ["Raises `NO_DATA_FOUND`", "Raises `TOO_MANY_ROWS`", "Assigns `NULL` to `v_average`, with no error", "Assigns 0 to `v_average`"]
  answer: 2
  explain: "An aggregate without `GROUP BY` always returns exactly one row, even if there is no input data. `AVG` of no values is `NULL`: there is no exception, and `v_average` is left as `NULL`."
- q: "In a loop with an explicit cursor, why is `EXIT WHEN c%NOTFOUND` written right after the `FETCH`?"
  options: ["Because the cursor closes by itself", "Because a `FETCH` with no row does not change the variables and the last row would be repeated", "Because `%NOTFOUND` is only valid after `CLOSE`", "Because the syntax requires it"]
  answer: 1
  explain: "A `FETCH` that finds no row leaves the variables with their previous values. If they are processed before checking `%NOTFOUND`, the last row is handled twice."
- q: "`RAISE_APPLICATION_ERROR(-20013, 'Already enrolled')` inside `pr_enrol` causes…"
  options: ["An automatic `COMMIT`", "An `ORA-20013` error that propagates to the caller, which can handle it", "The procedure to be disabled", "The `INSERT` to be committed anyway"]
  answer: 1
  explain: "The error stops the procedure and reaches the caller with that code and message. It commits nothing; the statement that invoked the procedure is undone if nobody handles it."
- q: "A procedure handles an exception with `WHEN OTHERS THEN DBMS_OUTPUT.PUT_LINE('error');` and ends. What happens to what it did before the error?"
  options: ["Oracle always undoes it", "It stays done: handling the exception avoids the implicit rollback", "It is committed with `COMMIT`", "It depends on the value of `SERVEROUTPUT`"]
  answer: 1
  explain: "If the exception is handled and the block ends normally, Oracle undoes nothing. To undo part of the work you need a `SAVEPOINT` and a `ROLLBACK TO` in the handler, and normally re-raise the error with `RAISE;`."
- q: "Which of these triggers can modify the value that is going to be saved?"
  options: ["`AFTER UPDATE FOR EACH ROW`", "`BEFORE INSERT FOR EACH ROW`", "`AFTER STATEMENT`", "None: `:NEW` is read-only"]
  answer: 1
  explain: "Only a `BEFORE` row trigger can assign to `:NEW`. In an `AFTER` trigger, Oracle returns `ORA-04084`."
- q: "To implement \"a group cannot exceed 30 students\" without `ORA-04091`, the usual solution is…"
  options: ["A `CHECK` on `group_code`", "`AFTER EACH ROW` with `SELECT COUNT(*)`", "A compound trigger: note down the group in `AFTER EACH ROW` and count in `AFTER STATEMENT`", "Disable the trigger during the load"]
  answer: 2
  explain: "A `CHECK` cannot look at other rows. The row trigger that counts causes the mutating table error. The compound trigger notes down during the statement and queries at the end, when the table is no longer mutating."
- q: "What security advantage does granting `EXECUTE` on `pr_enrol` have over granting `INSERT` on `ENROLMENT`?"
  options: ["None: they are equivalent", "The only way to enrol goes through the procedure's validations", "The user can delete enrolments without control", "The procedure runs with the caller's privileges"]
  answer: 1
  explain: "By default a procedure runs with its owner's privileges. So the admin office can enrol students, but only through the procedure, which applies the catalogue rules."
- q: "A job created with `DBMS_SCHEDULER` fails every night. Where can you see the cause?"
  options: ["In the `DBMS_OUTPUT` buffer", "In `USER_SCHEDULER_JOB_RUN_DETAILS` (columns `STATUS`, `ERROR#` and `ADDITIONAL_INFO`)", "On the screen of whoever created the job", "Nowhere: jobs keep no history"]
  answer: 1
  explain: "The run history records the status of each run and, if it fails, the error code and text. Since nobody watches the output of an unattended job, reviewing the history regularly is essential."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · Blocks, variables and flow control (PL/SQL)

{{< quiz >}}
- q: "What are the sections of a PL/SQL block and which are mandatory?"
  options: ["`DECLARE`, `BEGIN`, `EXCEPTION`; only `BEGIN ... END` is mandatory", "`START`, `RUN`, `STOP`; all mandatory", "`DECLARE`, `BEGIN`, `END`; all mandatory", "Only `BEGIN`"]
  answer: 0
  explain: "`DECLARE` (variables) and `EXCEPTION` (errors) are optional. The block ends with `END;`."
- q: "What does `v_name student.name%TYPE;` do?"
  options: ["Declares a variable with the same type as the `student.name` column", "Creates a new column", "Converts the value to text", "Declares a constant"]
  answer: 0
  explain: "`%TYPE` avoids duplicating the type: if the column changes, the variable adapts."
- q: "How is a value assigned to a variable in PL/SQL?"
  options: ["`v := 5;`", "`v = 5;`", "`SET v = 5;`", "`LET v 5;`"]
  answer: 0
  explain: "`:=` assigns; `=` compares."
- q: "To store the result of a single-row query in variables you use…"
  options: ["`SELECT ... INTO ...`", "`SELECT ... TO ...`", "`FETCH ALL`", "`RETURN`"]
  answer: 0
  explain: "If it returns zero rows, `NO_DATA_FOUND` is raised; if it returns several, `TOO_MANY_ROWS`."
- q: "Which structure repeats while a condition is met?"
  options: ["`WHILE cond LOOP ... END LOOP;`", "`IF cond THEN`", "`CASE`", "`RAISE`"]
  answer: 0
  explain: "There are also `LOOP ... EXIT WHEN` and `FOR i IN 1..10 LOOP`."
- q: "What is `DBMS_OUTPUT.PUT_LINE` used for?"
  options: ["To display text in the script output (with `SET SERVEROUTPUT ON`)", "To save to a table", "To send an email", "To delete data"]
  answer: 0
  explain: "It is useful for debugging and for simple scripts."
{{< /quiz >}}

#### Test B · Cursors, procedures, exceptions and triggers

{{< quiz >}}
- q: "A **cursor** is used to…"
  options: ["Go row by row through the result of a query", "Move the mouse", "Create indexes", "Define users"]
  answer: 0
  explain: "`FOR r IN (SELECT ...) LOOP` is the most convenient form: it opens, traverses and closes the cursor."
- q: "Main difference between a stored **function** and a stored **procedure**:"
  options: ["A function returns a value with `RETURN` and can be used in a `SELECT`; a procedure performs actions", "There is none", "A procedure always returns a value", "Functions do not accept parameters"]
  answer: 0
  explain: "Both are stored on the server and accept `IN`, `OUT` and `IN OUT` parameters."
- q: "In a block with `EXCEPTION WHEN NO_DATA_FOUND THEN ...`, when is that branch run?"
  options: ["When a `SELECT INTO` query returns no rows", "Always", "When a table is dropped", "At compile time"]
  answer: 0
  explain: "`WHEN OTHERS` catches any other exception; it should be logged or re-raised."
- q: "A `BEFORE INSERT FOR EACH ROW` **trigger** runs…"
  options: ["Before inserting each row, and lets you validate or modify it with `:NEW`", "Once a day", "Only if a `COMMIT` is made", "When the user calls it"]
  answer: 0
  explain: "Triggers are fired by the system in response to an event; they are not called directly."
- q: "Why is it advisable not to overuse triggers?"
  options: ["Because they create implicit logic, hard to debug, and they can chain with unexpected effects", "Because they are illegal", "Because they do not work with `UPDATE`", "Because they cannot be disabled"]
  answer: 0
  explain: "Use them for rules that cannot be expressed with constraints (auditing, complex rules)."
- q: "What do you need in order to use `:NEW` and `:OLD`?"
  options: ["A row trigger (`FOR EACH ROW`)", "A procedure", "A cursor", "A package"]
  answer: 0
  explain: "`:OLD` holds the previous values (UPDATE/DELETE) and `:NEW` the new ones (INSERT/UPDATE)."
{{< /quiz >}}

## References

- [Oracle AI Database 26ai: Database PL/SQL Language Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/lnpls/) — blocks, variables, flow control, cursors, subprograms, packages, exceptions and triggers (including compound triggers and the mutating table restriction).
- [Oracle AI Database 26ai: Database PL/SQL Packages and Types Reference, *DBMS_OUTPUT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/DBMS_OUTPUT.html).
- [Oracle AI Database 26ai: Database PL/SQL Packages and Types Reference, *DBMS_SCHEDULER*](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/DBMS_SCHEDULER.html) — jobs, calendars and `EVALUATE_CALENDAR_STRING`.
- [Oracle AI Database 26ai: Database Administrator's Guide, *Scheduling Jobs with Oracle Scheduler*](https://docs.oracle.com/en/database/oracle/oracle-database/26/admin/scheduling-jobs-with-oracle-scheduler.html).
- [Oracle AI Database 26ai: SQL*Plus User's Guide and Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/) — substitution variables, `SET SERVEROUTPUT`, `SPOOL` and running scripts.
- [Oracle SQLcl: documentation](https://docs.oracle.com/en/database/oracle/sql-developer-command-line/) and [Oracle SQL Developer](https://docs.oracle.com/en/database/oracle/sql-developer/).
- [Oracle AI Database 26ai: Database Error Messages](https://docs.oracle.com/en/error-help/db/) — `ORA-04091`, `ORA-04088`, `ORA-01403`, `ORA-02292`, `ORA-27486`...
- [Oracle AI Database 26ai: Database Concepts, *Data Concurrency and Consistency*](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-concurrency-and-consistency.html) — read consistency, relevant to triggers.
- [PostgreSQL: PL/pgSQL](https://www.postgresql.org/docs/current/plpgsql.html) and [`pg_cron`](https://github.com/citusdata/pg_cron).
- [MySQL: Stored Objects](https://dev.mysql.com/doc/refman/8.4/en/stored-objects.html) and [MariaDB: Events](https://mariadb.com/kb/en/events/).
- [Microsoft: Transact-SQL, triggers and SQL Server Agent](https://learn.microsoft.com/sql/t-sql/).
- [Royal Decree 405/2023, of 29 May](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221) (in Spanish) — minimum teaching requirements of module 0484 Databases (RA5, and criteria RA4.d, RA4.h and RA6.h).
