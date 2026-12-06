---
title: "DDL: data definition"
weight: 1
bookToc: true
---

# UD05 · DDL: data definition (and control with DCL)

## Unit summary

So far we have **designed**. In this unit we **implement**: we turn the relational schema into real tables inside a DBMS. To do so we use two SQL sublanguages:

- **DDL** (*Data Definition Language*): creates, modifies and removes the structure (tables, constraints, indexes, views, sequences).
- **DCL** (*Data Control Language*): controls who can do what (users, roles and privileges).

All the examples use **Oracle AI Database 26ai Free**. When a feature is specific to Oracle or to a particular version, this is stated.

{{< ra "RA2:a,b,c,d,e,f,g,h" "RA6:a,b,c,d,e,f,h" "RA3:h" >}}

### Schedule

The unit takes **35 classroom hours** (7 of theory and 28 of practice).

{{< sesiones unidad="UD05" horas="35" >}}
items:
  - {h: 1, tipo: T, t: "SQL and Oracle. Information storage", ref: "§1 and §2"}
  - {h: 1, tipo: T, t: "Oracle data types", ref: "§3 · NUMBER(p, s) calculator"}
  - {h: 1, tipo: T, t: "CREATE TABLE and integrity constraints", ref: "§4 and §5 · CREATE TABLE builder"}
  - {h: 3, tipo: P, t: "First tables and constraints in Oracle", ref: "Practical 5.1"}
  - {h: 3, tipo: P, t: "From the Chen diagram to DDL", ref: "Practical 5.2"}
  - {h: 1, tipo: T, t: "Modifying and removing the structure (ALTER, DROP)", ref: "§6"}
  - {h: 2, tipo: P, t: "Evolving the schema with ALTER", ref: "Practical 5.5"}
  - {h: 1, tipo: T, t: "Sequences, identity, indexes and views", ref: "§7, §8 and §9"}
  - {h: 2, tipo: P, t: "Indexes, views and sequences in EduGest", ref: "Practical 5.6"}
  - {h: 1, tipo: T, t: "Users, roles and privileges. Data dictionary", ref: "§10 to §12 · privileges workshop"}
  - {h: 2, tipo: P, t: "Users, roles and privileges in EduGest", ref: "Practical 5.7"}
  - {h: 3, tipo: P, t: "Implementing EduGest", ref: "EduGest-5 project"}
  - {h: 1, tipo: T, t: "Review of constraints and common DDL errors", ref: "§5 and §13"}
  - {h: 3, tipo: P, t: "Library: complete script and test battery", ref: "Practical 5.3"}
  - {h: 4, tipo: P, t: "Six cases to implement", ref: "Practical 5.4"}
  - {h: 3, tipo: P, t: "Debugging a faulty script", ref: "Practical 5.8"}
  - {h: 3, tipo: E, t: "Test and review of the 1st term", ref: ""}
autonomo:
  - "Extensions of practicals 5.1 to 5.8 and self-assessment"
{{< /sesiones >}}

> [!IMPORTANT]
> In this unit you move from paper to the DBMS. **Run every statement** as you read: a `CREATE TABLE` you have not tested is just a hypothesis. The interactive widgets simulate Oracle's behaviour for teaching purposes, but they **do not replace** a real DBMS.

### Learning objectives

By the end of this unit you will be able to:

- Explain how Oracle stores information (blocks, segments, *tablespaces*).
- Choose the right data type for each column.
- Create tables with all the constraints of the logical design: primary, foreign and alternate keys, `NOT NULL` and `CHECK`.
- Modify and remove objects safely.
- Create sequences, identity columns, indexes and views.
- Create users and roles, and grant privileges applying the principle of least privilege.
- Query the data dictionary to check what you have created.
- Use wizards and graphical tools without depending on them.

---

{{< sesion n="1" h="1" tipo="t" >}}SQL, Oracle and storage{{< /sesion >}}

{{% curiosidad titulo="Where does the name «Oracle» come from?" %}}
Before becoming a database company, Larry Ellison, Bob Miner and Ed Oates worked on a project for the CIA code-named **Oracle**. When they founded their own company in 1977 (then called Software Development Laboratories) they reused the name for the product.
{{% /curiosidad %}}

## 1. SQL and Oracle

### 1.1 SQL sublanguages

| Sublanguage | Statements | What for | Unit |
|---|---|---|---|
| **DDL** | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME`, `COMMENT` | Define the structure | UD05 |
| **DCL** | `GRANT`, `REVOKE` | Control access | UD05 |
| **DML** | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Query and modify data | UD06 to UD07 |
| **TCL** | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Control transactions | UD07 |

> [!WARNING]
> In Oracle, **every DDL statement performs an implicit `COMMIT`** before and after it runs. If you had pending data changes and you run a `CREATE TABLE`, those changes are committed and you can no longer undo them with `ROLLBACK`.

### 1.2 Standard SQL versus dialects

SQL is the ISO/IEC 9075 standard, but each DBMS implements part of it and adds **extensions**. That is why a MySQL script does not usually work in Oracle without changes:

{{< tabs >}}
{{% tab "Oracle 26ai" %}}
```sql
CREATE TABLE product (
    product_id   NUMBER(6) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR2(100) NOT NULL,
    price        NUMBER(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE      -- BOOLEAN since 23ai
);
```
{{% /tab %}}
{{% tab "MySQL 8" %}}
```sql
CREATE TABLE product (
    product_id   INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    price        DECIMAL(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE
) ENGINE = InnoDB;
```
{{% /tab %}}
{{% tab "PostgreSQL 17" %}}
```sql
CREATE TABLE product (
    product_id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    price        NUMERIC(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE
);
```
{{% /tab %}}
{{< /tabs >}}

### 1.3 Writing rules in Oracle

- Reserved words and identifiers are **not case-sensitive**: `CREATE TABLE Student` creates the table `STUDENT`. Oracle stores names in upper case in the dictionary.
- If you write an identifier in **double quotes** (`"Student"`), Oracle respects upper/lower case and spaces, and you will always have to use the quotes. **Avoid it.**
- Identifiers can be up to **128 bytes** long (since Oracle 12.2), start with a letter and may contain letters, digits, `_`, `$` and `#`.
- Every statement ends with `;`. PL/SQL blocks (UD08) also end with `/` on a line of its own.
- Comments: `-- to the end of the line` and `/* across several lines */`.
- Strings go in **single quotes**: `'DAM'`. To include a quote, double it: `'Sant Joan d''Alacant'`.

### 1.4 User and schema

In Oracle, a **schema** is the set of objects (tables, views, indexes...) that belong to a user, and it has the same name as the user. When you connect as `EDUGEST` and create the table `STUDENT`, its full name is `EDUGEST.STUDENT`. Another user with permission would query it like this:

```sql
SELECT * FROM edugest.student;
```

---

## 2. Information storage format

Criterion RA2.a asks you to analyse **how** information is stored. Oracle organises storage on two levels:

```mermaid
flowchart LR
    subgraph Logical
        TS[Tablespace USERS] --> SEG[Segment<br/>table STUDENT]
        SEG --> EXT[Extents]
        EXT --> BLK[Data blocks<br/>8 KB]
    end
    subgraph Physical
        DF[(Data files .dbf)] --> OSB[Operating system<br/>blocks]
    end
    TS -.stored in.-> DF
    BLK -.occupy.-> OSB
```

| Structure | What it is |
|---|---|
| **Data block** | The smallest unit of reading and writing (usually 8 KB). It holds several rows |
| **Extent** | A set of contiguous blocks allocated in one go |
| **Segment** | All the space of an object: a table, an index... |
| **Tablespace** | Logical container of segments. `USERS` is the one for user data; `SYSTEM` and `SYSAUX` hold the dictionary |
| **Data file** | Physical operating system file where a tablespace is stored |

Each row has a unique physical address, the **ROWID**, which indicates the file, the block and the position within the block. It is the fastest way to locate a row and the one indexes use internally.

```sql
SELECT ROWID, name FROM student FETCH FIRST 3 ROWS ONLY;
```

> [!NOTE]
> An ordinary Oracle table is a **heap** table: rows are stored wherever there is free space, **in no order at all**. That is why a query without `ORDER BY` can return rows in any order, and that order can change.

---

{{< sesion n="2" h="2" tipo="t" >}}Oracle data types{{< /sesion >}}

{{% curiosidad titulo="In Oracle, the empty string is NULL" %}}
Unlike the SQL standard, Oracle treats `''` (a zero-length string) as `NULL`. That is why `WHERE name = ''` never returns rows and you have to write `WHERE name IS NULL`.
{{% /curiosidad %}}

## 3. Data types

Choosing the right type for each column (RA2.c) avoids errors, saves space and lets the DBMS validate the data.

### 3.1 Main Oracle types

| Category | Type | Description | Example of use |
|---|---|---|---|
| Text | `VARCHAR2(n)` | **Variable**-length text, up to n bytes (max. 4000; 32767 with `MAX_STRING_SIZE=EXTENDED`) | name, email |
| | `CHAR(n)` | **Fixed**-length text: padded with spaces | ID card number, fixed-length codes |
| | `NVARCHAR2(n)` | Unicode text in the national character set | Rarely needed with AL32UTF8 |
| | `CLOB` | Very long text (gigabytes) | remarks, documents |
| Numeric | `NUMBER(p, s)` | Exact number with `p` digits in total and `s` decimal places | amounts, marks, quantities |
| | `NUMBER` | No precision: any number | avoid it in business columns |
| | `INTEGER` | Synonym of `NUMBER(38)` | counters |
| | `BINARY_DOUBLE` | IEEE 754 floating point | scientific calculations |
| Date and time | `DATE` | Date **and time** (to the second) | birth date, enrolment date |
| | `TIMESTAMP(n)` | Date and time with fractions of a second | audit logs |
| | `TIMESTAMP WITH TIME ZONE` | Includes the time zone | international applications |
| | `INTERVAL DAY TO SECOND` | Duration | time taken by a task |
| Boolean | `BOOLEAN` | `TRUE`, `FALSE` or `NULL` (**since 23ai**) | active, justified |
| Binary | `BLOB`, `RAW(n)` | Binary data | photos, *hashes* |
| Others | `JSON` | Native JSON document (since 21c) | semi-structured data |
| | `VECTOR` | Vectors for similarity search (since 23ai) | AI applications |

### 3.2 NUMBER precision and scale

`NUMBER(p, s)`: `p` is the **total** number of significant digits and `s` how many of them go after the decimal point.

| Declaration | Allowed range | Value inserted | Value stored |
|---|---|---|---|
| `NUMBER(4,2)` | -99.99 to 99.99 | 7.256 | 7.26 (rounds) |
| `NUMBER(4,2)` | | 123.5 | **Error** ORA-01438 |
| `NUMBER(5)` | -99999 to 99999 | 12.7 | 13 |
| `NUMBER(8,2)` | up to 999,999.99 | 1520.5 | 1520.50 |

### 3.3 Criteria for choosing the type

1. **Do you calculate with it?** If it is added up or compared numerically, it is `NUMBER`. If not (ID card number, phone, postcode), it is **text**: `'03690'` would lose its leading zero as a number.
2. **Does it have a fixed length?** `CHAR` only if it **always** takes the same space (Spanish ID card: `CHAR(9)`). Otherwise, `VARCHAR2`.
3. **Does it need exact decimals?** Money is always stored in `NUMBER(p, s)`, never in floating point.
4. **Is it a date?** Use `DATE` or `TIMESTAMP`, never text: that way you can sort, compare and calculate.
5. **Size it with a reasonable margin**, without exaggerating: `VARCHAR2(4000)` for a name makes validation harder and the design harder to read.

### 3.4 Equivalences with other DBMSs

| Concept | Oracle | MySQL / MariaDB | PostgreSQL | SQL Server |
|---|---|---|---|---|
| Variable text | `VARCHAR2(n)` | `VARCHAR(n)` | `VARCHAR(n)` | `VARCHAR(n)` |
| Integer | `NUMBER(10)` | `INT` | `INTEGER` | `INT` |
| Exact decimal | `NUMBER(p,s)` | `DECIMAL(p,s)` | `NUMERIC(p,s)` | `DECIMAL(p,s)` |
| Date without time | `DATE` (includes time) | `DATE` | `DATE` | `DATE` |
| Auto-increment | `IDENTITY` or sequence | `AUTO_INCREMENT` | `IDENTITY` or `SERIAL` | `IDENTITY` |
| Boolean | `BOOLEAN` (23ai) | `BOOLEAN` (= `TINYINT(1)`) | `BOOLEAN` | `BIT` |

> [!CAUTION]
> **In Oracle the empty string `''` is `NULL`.** `INSERT INTO student (..., email) VALUES (..., '')` stores a `NULL`, and the condition `email = ''` is never true. In MySQL and PostgreSQL the empty string and `NULL` are different things. It is one of the differences that causes most errors when migrating.

> [!WARNING]
> Oracle's `DATE` type **always stores the time**. `SYSDATE` returns the current date and time. If you compare `enrolment_date = DATE '2025-09-15'` and the row was inserted with `SYSDATE`, it will not match because the time is not 00:00:00. We will deal with this in UD06.

#### `NUMBER(p, s)` calculator

Try which values a column accepts and how Oracle rounds them. Watch what happens when the scale is negative or when the value exceeds the precision.

{{< number-prec >}}

{{< quiz >}}
- q: "What happens when you insert `123.456` into a `NUMBER(5,2)` column?"
  options: ["123.456 is stored", "123.46 is stored (it is rounded to the scale)", "Error ORA-01438 (value larger than the precision)", "123 is stored"]
  answer: 1
  explain: "`NUMBER(5,2)` allows 3 integer digits and 2 decimal places. Oracle **rounds** the extra decimals. Error ORA-01438 would appear with `1234.5`, which needs 4 integer digits."
- q: "Which type is most suitable for storing an amount in euros with cents?"
  options: ["`FLOAT`, because it is fast", "`NUMBER(10,2)`", "`VARCHAR2(10)`", "`NUMBER` with no precision or scale"]
  answer: 1
  explain: "Amounts require exact decimal arithmetic: `NUMBER(p,2)`. Floating-point types accumulate representation errors and text prevents calculations."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}CREATE TABLE and constraints{{< /sesion >}}

## 4. Creating tables: `CREATE TABLE`

### 4.1 Purpose and syntax

`CREATE TABLE` creates an empty table with its columns and constraints.

```text
CREATE TABLE [schema.]table_name (
    column type [DEFAULT value] [column_constraints],
    column type ...,
    [table_constraints]
);
```

### 4.2 Simple example, element by element

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE TABLE programme (
    programme_code   VARCHAR2(5)    CONSTRAINT pk_programme PRIMARY KEY,
    name             VARCHAR2(100)  NOT NULL,
    programme_level  VARCHAR2(8)    DEFAULT 'SUPERIOR' NOT NULL,
    total_hours      NUMBER(4)
);
```

| Element | Meaning |
|---|---|
| `CREATE TABLE programme` | Creates a table called `PROGRAMME` in the schema of the connected user |
| `programme_code VARCHAR2(5)` | Variable-length text column of up to 5 bytes |
| `CONSTRAINT pk_programme PRIMARY KEY` | Constraint **named** `PK_PROGRAMME`: `programme_code` is the primary key (unique and not null) |
| `NOT NULL` | The column is mandatory |
| `DEFAULT 'SUPERIOR'` | Value used if this column is not given in the `INSERT` |
| `NUMBER(4)` | Integer of up to 4 digits. Without `NOT NULL`, it accepts nulls |

Check the result with the client's `DESC` command:

```text
SQL> DESC programme
 Name             Null?    Type
 ---------------- -------- -------------
 PROGRAMME_CODE   NOT NULL VARCHAR2(5)
 NAME             NOT NULL VARCHAR2(100)
 PROGRAMME_LEVEL  NOT NULL VARCHAR2(8)
 TOTAL_HOURS               NUMBER(4)
```

### 4.3 Column and table constraints

A constraint can be written **next to the column** or **at the end**, as one more element of the table. Constraints that affect **several columns** (a composite primary key, a two-column `UNIQUE` or a `CHECK` that compares two columns) can only be written **at the end**.

```sql
CREATE TABLE teaches (
    module_id      NUMBER(5),
    group_code     VARCHAR2(10),
    academic_year  CHAR(7),
    teacher_id     NUMBER(5)  NOT NULL,
    weekly_hours   NUMBER(2)  NOT NULL,
    -- table constraints
    CONSTRAINT pk_teaches PRIMARY KEY (module_id, group_code, academic_year),
    CONSTRAINT ck_teaches_hours CHECK (weekly_hours BETWEEN 1 AND 12)
);
```

### 4.4 Default values and special columns

| Clause | Effect | Example |
|---|---|---|
| `DEFAULT expr` | Used if the column **does not appear** in the `INSERT` | `start_date DATE DEFAULT SYSDATE` |
| `DEFAULT ON NULL expr` | Also used if `NULL` is inserted **explicitly** | `attempt NUMBER(1) DEFAULT ON NULL 1` |
| `GENERATED ALWAYS AS IDENTITY` | Oracle generates the value; you cannot insert your own | `id NUMBER GENERATED ALWAYS AS IDENTITY` |
| `GENERATED BY DEFAULT ON NULL AS IDENTITY` | Oracle generates the value if none is given or if it is `NULL` | Used in EduGest's `STUDENT` |
| `GENERATED ALWAYS AS (expr) VIRTUAL` | **Virtual** column: it is calculated, not stored | `total NUMBER GENERATED ALWAYS AS (quantity * price) VIRTUAL` |

---

## 5. Integrity constraints

Constraints implement the rules of the logical design in the database (RA2.d, RA2.e, RA6.f). The DBMS **rejects** any operation that breaks them, whichever application it comes from.

### 5.1 Summary of constraints

| Constraint | Guarantees | Name prefix | Error if broken |
|---|---|---|---|
| `NOT NULL` | The column has a value | `nn_` | ORA-01400 *cannot insert NULL* |
| `PRIMARY KEY` | Unique, non-null identification of each row | `pk_` | ORA-00001 *unique constraint violated* |
| `UNIQUE` | No repeated values (several `NULL`s allowed) | `uq_` | ORA-00001 |
| `FOREIGN KEY` | The value exists in the referenced table | `fk_` | ORA-02291 *parent key not found* / ORA-02292 *child record found* |
| `CHECK` | A condition on the row is met | `ck_` | ORA-02290 *check constraint violated* |

> [!TIP]
> **Always name your constraints.** If you do not, Oracle makes one up such as `SYS_C008123`. When a user gets the error `ORA-02290: check constraint (EDUGEST.CK_ENROLMENT_MARK) violated`, they will know exactly which rule they have broken.

### 5.2 Primary key and alternate keys

```sql
CREATE TABLE teacher (
    teacher_id   NUMBER(5)     CONSTRAINT pk_teacher PRIMARY KEY,
    id_card      CHAR(9)       CONSTRAINT nn_teacher_id_card NOT NULL,
    email        VARCHAR2(100) NOT NULL,
    ...
    CONSTRAINT uq_teacher_id_card UNIQUE (id_card),
    CONSTRAINT uq_teacher_email   UNIQUE (email)
);
```

A **candidate** key not chosen as primary is implemented as `UNIQUE` + `NOT NULL`. Oracle automatically creates an **index** for each `PRIMARY KEY` and each `UNIQUE`.

### 5.3 Foreign keys

```sql
CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id)
    REFERENCES student (student_id)
    ON DELETE CASCADE
```

| Component | Meaning |
|---|---|
| `FOREIGN KEY (student_id)` | Column (or columns) of **this** table |
| `REFERENCES student (student_id)` | Referenced table and column: they must be its `PRIMARY KEY` or a `UNIQUE` |
| `ON DELETE CASCADE` | When the student is deleted, their enrolments are deleted |
| `ON DELETE SET NULL` | When the parent row is deleted, the column is set to `NULL` |
| *(nothing)* | Deleting the parent is **rejected** if it has children |

> [!IMPORTANT]
> - The referenced table must **exist first**. Create the "parent" tables first or add the foreign key later with `ALTER TABLE` (this is what EduGest does with the head of department, because `DEPARTMENT` and `TEACHER` reference each other).
> - A foreign key **accepts `NULL`** unless you add `NOT NULL`. A row whose foreign key is `NULL` is not checked.
> - Oracle does **not** create indexes on foreign keys. Create them yourself (section 8).

### 5.4 CHECK constraints

A `CHECK` is a condition that must be **true or unknown** (`NULL`) for every row:

```sql
CONSTRAINT ck_enrolment_mark   CHECK (final_mark BETWEEN 0 AND 10),
CONSTRAINT ck_group_shift      CHECK (shift IN ('M', 'T')),
CONSTRAINT ck_absence_hours    CHECK (hours BETWEEN 1 AND 6),
CONSTRAINT ck_enrolment_year   CHECK (REGEXP_LIKE(academic_year, '^[0-9]{4}-[0-9]{2}$')),
CONSTRAINT ck_booking_dates    CHECK (check_out_date > check_in_date)
```

> [!WARNING]
> If `final_mark` is `NULL`, the condition `final_mark BETWEEN 0 AND 10` is **unknown** and the `CHECK` **accepts it**. If the column must have a value, add `NOT NULL`.
>
> A `CHECK` **cannot** use subqueries, query other tables or call `SYSDATE`. Rules that need this are non-representable constraints (UD03, section 6) and are implemented with triggers (UD08).

### 5.5 Querying constraints in the dictionary

```sql
SELECT constraint_name, constraint_type, search_condition, r_constraint_name, delete_rule
FROM   user_constraints
WHERE  table_name = 'ENROLMENT'
ORDER  BY constraint_type;

SELECT constraint_name, column_name, position
FROM   user_cons_columns
WHERE  table_name = 'ENROLMENT'
ORDER  BY constraint_name, position;
```

`constraint_type`: **P** = primary key, **U** = unique, **R** = referential (foreign key), **C** = `CHECK` (also `NOT NULL`).

#### `CREATE TABLE` builder

Define columns, types and constraints and look at the script it generates. Constraints are **always named** (`pk_`, `fk_`, `uq_`, `ck_`, `nn_`), which makes Oracle's errors easier to interpret.

{{< ddl-builder >}}

> [!TIP]
> Switch to the **MATRICULA** (enrolment) example and find the composite primary key and the two foreign keys. Then remove one of them and work out which integrity you lose.

{{< quiz >}}
- q: "What does Oracle do with an empty string `''` in a `VARCHAR2` column with `NOT NULL`?"
  options: ["It accepts it as an empty string", "It treats it as `NULL` and rejects the row (ORA-01400)", "It converts it into a space", "It depends on `NLS_LANG`"]
  answer: 1
  explain: "In Oracle the empty string **is** `NULL`. This is a difference from the SQL standard and from other DBMSs, and a classic source of errors."
- q: "How many primary keys can a table have, and how many `UNIQUE` constraints?"
  options: ["One primary and one `UNIQUE`", "One primary (it can be composite) and as many `UNIQUE` as needed", "Several primary and one `UNIQUE`", "Unlimited of both"]
  answer: 1
  explain: "There is only one primary key per table, although it can consist of several columns. Alternate keys are defined with `UNIQUE` and there can be several."
{{< /quiz >}}

#### From the UD03 transformation rules to DDL

In UD03 you designed the relational schema without writing SQL. This table translates each design decision into its Oracle statement:

| Design decision (UD03) | Implemented in Oracle as |
|---|---|
| Primary key (PK) | `PRIMARY KEY`; if composite, table constraint `PRIMARY KEY (col1, col2)` |
| Alternate key (UK) | `UNIQUE`, and `NOT NULL` if the attribute is mandatory |
| Mandatory attribute | `NOT NULL` |
| Row rule | `CHECK (condition on the row itself)` |
| Mandatory foreign key (minimum participation 1) | `FOREIGN KEY` + `NOT NULL` column |
| 1:1 relationship with a foreign key | `FOREIGN KEY` + `UNIQUE` on the foreign key |
| Cascade delete | `ON DELETE CASCADE` |
| Set to null | `ON DELETE SET NULL` (the column must accept `NULL`) |
| Restricted delete | nothing is written: it is Oracle's default behaviour |
| Cascade key update | `ON UPDATE` **does not exist** in Oracle: that is why stable primary keys are used |

> [!TIP]
> When you translate a UD03 schema, follow this order: first the tables without foreign keys, then the child tables and, finally, the circular foreign keys with `ALTER TABLE`.


---

{{< sesion n="6" h="1" tipo="t" >}}Modifying and removing the structure{{< /sesion >}}

{{% curiosidad titulo="DDL commits on its own" %}}
In Oracle, every DDL statement (`CREATE`, `ALTER`, `DROP`) performs an implicit `COMMIT` before and after. It cannot be undone with `ROLLBACK`: that is why you test first in a test schema.
{{% /curiosidad %}}

## 6. Modifying and removing the structure

### 6.1 `ALTER TABLE`

{{< sgbd "Oracle 26ai" >}}

```sql
-- Add columns (in Oracle the word COLUMN is not written)
ALTER TABLE student ADD (start_date DATE DEFAULT SYSDATE);

-- Change the type, the size or whether it is mandatory
ALTER TABLE student MODIFY (phone VARCHAR2(20));
ALTER TABLE student MODIFY (town NOT NULL);   -- fails if there are rows with NULL

-- Rename and drop columns
ALTER TABLE student RENAME COLUMN phone TO mobile_phone;
ALTER TABLE student DROP COLUMN start_date;

-- Add and drop constraints
ALTER TABLE student ADD CONSTRAINT ck_student_email CHECK (email LIKE '%@%');
ALTER TABLE student DROP CONSTRAINT ck_student_email;

-- Temporarily disable a constraint (for example, during a bulk load)
ALTER TABLE enrolment DISABLE CONSTRAINT fk_enrolment_module;
ALTER TABLE enrolment ENABLE CONSTRAINT fk_enrolment_module;

-- Rename a table
RENAME student_tmp TO student_history;
```

> [!TIP]
> When you **enable** a constraint, Oracle checks all the existing rows. If any of them breaks it, the `ENABLE` fails. With `ENABLE NOVALIDATE` only new rows are checked, but then the table may contain incorrect data.

### 6.2 `DROP TABLE`, recycle bin and `TRUNCATE`

```sql
DROP TABLE enrolment;                       -- goes to the recycle bin
FLASHBACK TABLE enrolment TO BEFORE DROP;   -- recovers it

DROP TABLE enrolment PURGE;                 -- permanent deletion
DROP TABLE student CASCADE CONSTRAINTS;     -- also drops the FKs that point to STUDENT
DROP TABLE IF EXISTS student_tmp;           -- no error if it does not exist (23ai and later)

TRUNCATE TABLE absence;                     -- empties the table; cannot be undone
```

| Statement | Deletes | Structure | Can it be undone? |
|---|---|---|---|
| `DELETE FROM t` (DML, UD07) | Rows (all or some) | Kept | Yes, with `ROLLBACK` |
| `TRUNCATE TABLE t` | All rows | Kept | **No** (it is DDL) |
| `DROP TABLE t` | Table and data | Disappears | Only from the recycle bin |
| `DROP TABLE t PURGE` | Table and data | Disappears | **No** |

> [!CAUTION]
> `TRUNCATE` and `DROP ... PURGE` cannot be undone. On a production server, before running them: check **which database** you are connected to, make a **backup** and, if possible, have another person review the command.

### 6.3 Documenting the design with comments

```sql
COMMENT ON TABLE  enrolment IS 'Enrolment of a student in a module for an academic year';
COMMENT ON COLUMN enrolment.final_mark IS 'NULL = not yet marked';

SELECT column_name, comments FROM user_col_comments WHERE table_name = 'ENROLMENT';
```

---

{{< sesion n="8" h="1" tipo="t" >}}Sequences, identity, indexes and views{{< /sesion >}}

## 7. Sequences and identity columns

There are two mechanisms for generating artificial identifiers (surrogate keys):

{{< tabs >}}
{{% tab "Identity column (recommended)" %}}
```sql
CREATE TABLE incident (
    incident_id   NUMBER(8) GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1)
                  CONSTRAINT pk_incident PRIMARY KEY,
    description   VARCHAR2(200) NOT NULL
);

INSERT INTO incident (description) VALUES ('Projector in classroom 12 broken');
```
Oracle internally creates a sequence associated with the column. It is the simplest option since Oracle 12c.
{{% /tab %}}
{{% tab "Independent sequence" %}}
```sql
CREATE SEQUENCE seq_incident START WITH 1 INCREMENT BY 1 NOCACHE;

CREATE TABLE incident (
    incident_id   NUMBER(8) DEFAULT seq_incident.NEXTVAL
                  CONSTRAINT pk_incident PRIMARY KEY,
    description   VARCHAR2(200) NOT NULL
);

SELECT seq_incident.NEXTVAL FROM dual;   -- next value
SELECT seq_incident.CURRVAL FROM dual;   -- last value obtained in this session
```
A sequence is an independent object: it can be shared by several tables.
{{% /tab %}}
{{< /tabs >}}

> [!NOTE]
> Sequences **do not guarantee consecutive values**: a `ROLLBACK`, the cache or a restart can leave gaps. An artificial identifier only has to be **unique**, not consecutive. If the business requires invoice numbers without gaps, it has to be implemented in another way.

---

## 8. Indexes

An **index** is an additional structure, usually a **B+ tree**, that lets you locate rows without scanning the whole table, just like the alphabetical index of a book.

```sql
-- Simple index on a foreign key
CREATE INDEX ix_student_group ON student (group_code);

-- Composite index: useful for searches by surnames and name
CREATE INDEX ix_student_surnames_name ON student (surnames, name);

-- Unique index (equivalent to the UNIQUE constraint, but the constraint is preferable)
CREATE UNIQUE INDEX ux_module_code_programme ON module (code, programme_code);

-- Function-based index: case-insensitive searches
CREATE INDEX ix_student_email_upper ON student (UPPER(email));

DROP INDEX ix_student_surnames_name;
```

| Worth indexing | Not worth indexing |
|---|---|
| Foreign keys (used in `JOIN`s and when deleting in the parent table) | Very small tables |
| Columns frequently used in `WHERE` with highly selective values | Columns with few distinct values (`shift`: M/T) |
| Columns used to sort large results | Columns that are constantly modified |

> [!IMPORTANT]
> An index **speeds up reads** but **slows down writes**: every `INSERT`, `UPDATE` or `DELETE` also has to update all the indexes of the table, and it takes up space. Indexing is a **physical design** decision: UD06 shows you how to check with the execution plan whether an index is used.

---

### Lab: how much does an index help?

Move the slider to see how many blocks a search reads with and without an index.

{{< coste-busqueda >}}

## 9. Views

A **view** is a named, stored query that is used as if it were a table. It does not store data: every time it is queried, it runs its `SELECT` (RA2.f).

### 9.1 What they are for

- **Security:** show only some columns or rows to certain users.
- **Simplicity:** hide complex queries (several tables, calculations).
- **Logical independence:** if the structure of the tables changes, the view is adapted and the applications keep working.

### 9.2 Creating views

```sql
-- Teachers need the list of students, but not their ID card number or phone
CREATE OR REPLACE VIEW v_student_list AS
    SELECT student_id, student_number, name, surnames, email, group_code
    FROM   student;

-- Read-only view for tutoring: students of a specific group
CREATE OR REPLACE VIEW v_student_1dam AS
    SELECT student_id, name, surnames, email
    FROM   student
    WHERE  group_code = '1DAM'
    WITH READ ONLY;

-- Updatable view that prevents rows from being "moved out" of its scope
CREATE OR REPLACE VIEW v_open_enrolment AS
    SELECT enrolment_id, student_id, module_id, academic_year, final_mark
    FROM   enrolment
    WHERE  academic_year = '2026-27'
    WITH CHECK OPTION CONSTRAINT ck_v_open_enrolment;

SELECT * FROM v_student_list WHERE group_code = '2DAW';
DROP VIEW v_student_1dam;
```

| Clause | Effect |
|---|---|
| `OR REPLACE` | If the view exists, it replaces it without losing the privileges granted |
| `WITH READ ONLY` | Does not allow `INSERT`, `UPDATE` or `DELETE` through the view |
| `WITH CHECK OPTION` | Only allows inserting or modifying rows that **still meet** the view's `WHERE` |

> [!NOTE]
> A view on **a single table**, without grouping, `DISTINCT` or calculated columns, is usually **updatable**: an `UPDATE` on the view modifies the base table. Views with `JOIN`s are only partly updatable. A **materialised view** (`CREATE MATERIALIZED VIEW`) does store the result and is refreshed periodically: it is a performance tool for reports.

---

{{< sesion n="10" h="2" tipo="t" >}}Users, roles and privileges{{< /sesion >}}

## 10. Data control: users, privileges and roles

### 10.1 The principle of least privilege

Each user must have **only** the permissions essential for their work and **only** for as long as they need them. If an application connects as an administrator and suffers an SQL injection, the attacker gains full control of the database.

```mermaid
flowchart TB
    subgraph EDUGEST[EDUGEST schema: owner of the tables]
      T[(Tables)]
      V[(Views)]
    end
    S[role_office] -->|SELECT, INSERT, UPDATE| T
    P[role_teacher] -->|SELECT views · UPDATE final_mark| V
    C[role_readonly] -->|SELECT views| V
    u1([sec_ana]) --> S
    u2([prof_marta]) --> P
    u3([head_studies]) --> C
    app([app_edugest]) --> S
```

### 10.2 Users

{{< sgbd "Oracle 26ai" >}} (connected as `SYSTEM` to `FREEPDB1`)

```sql
CREATE USER prof_marta IDENTIFIED BY "Cambiar_2026"
    DEFAULT TABLESPACE users
    QUOTA 0 ON users          -- will not be able to create objects that take up space
    PASSWORD EXPIRE;          -- must change the password on first login

ALTER USER prof_marta IDENTIFIED BY "Nueva_Clave_2026";
ALTER USER prof_marta ACCOUNT LOCK;     -- lock (temporary leave)
ALTER USER prof_marta ACCOUNT UNLOCK;
DROP USER prof_marta CASCADE;           -- CASCADE also drops their objects
```

### 10.3 System and object privileges

| Type | What it allows | Examples |
|---|---|---|
| **System** | Performing an action in the database | `CREATE SESSION`, `CREATE TABLE`, `CREATE VIEW`, `CREATE ANY TABLE`, `SELECT ANY TABLE` |
| **Object** | Performing an action on a specific object | `SELECT`, `INSERT`, `UPDATE`, `DELETE` on a table or view; `EXECUTE` on a procedure; `REFERENCES` |

```sql
-- System privilege: being able to connect
GRANT CREATE SESSION TO prof_marta;

-- Object privileges (granted by the owner, EDUGEST, or an administrator)
GRANT SELECT ON edugest.v_student_list TO prof_marta;
GRANT SELECT, UPDATE (final_mark) ON edugest.enrolment TO prof_marta;   -- only that column

-- Revoke privileges
REVOKE UPDATE ON edugest.enrolment FROM prof_marta;
```

| Option | Meaning | Risk |
|---|---|---|
| `WITH ADMIN OPTION` (system privileges and roles) | The grantee can grant the privilege to others | When it is revoked, it is **not** revoked in cascade from those who received it |
| `WITH GRANT OPTION` (object privileges) | The grantee can grant the privilege on the object | When it is revoked, it **is** revoked in cascade |

> [!WARNING]
> Avoid `ANY` privileges (`SELECT ANY TABLE`, `DROP ANY TABLE`...): they apply to **all the schemas** in the database, including those of other applications.
>
> Since **Oracle 23ai** there are **schema privileges**, which limit `ANY` to a specific schema: `GRANT SELECT ANY TABLE ON SCHEMA edugest TO head_studies;`. They also cover tables created in that schema in the future.

### 10.4 Roles

A **role** is a named set of privileges. Privileges are granted to the role and the role to the users: so, when a new teacher arrives, a single command is enough.

```sql
CREATE ROLE role_teacher;
GRANT CREATE SESSION TO role_teacher;
GRANT SELECT ON edugest.v_student_list TO role_teacher;
GRANT SELECT, UPDATE (final_mark) ON edugest.enrolment TO role_teacher;
GRANT SELECT, INSERT, UPDATE ON edugest.absence TO role_teacher;

GRANT role_teacher TO prof_marta;
REVOKE role_teacher FROM prof_marta;
DROP ROLE role_teacher;
```

| Predefined role | Contents | Use |
|---|---|---|
| `CONNECT` | `CREATE SESSION` | Users who only connect |
| `RESOURCE` | Create tables, sequences, procedures, triggers, types | Inherited from old versions |
| `DB_DEVELOPER_ROLE` (23ai) | The usual privileges of a developer | Development accounts, such as `EDUGEST` |
| `DBA` | All administration privileges | Administrators only. Never for applications |

### 10.5 Password policies: profiles

```sql
CREATE PROFILE staff_profile LIMIT
    FAILED_LOGIN_ATTEMPTS 5       -- lock after 5 failed attempts
    PASSWORD_LOCK_TIME    1/24    -- for 1 hour
    PASSWORD_LIFE_TIME    180     -- expiry in days
    PASSWORD_REUSE_MAX    5;      -- do not reuse the last 5

ALTER USER prof_marta PROFILE staff_profile;
```

### 10.6 Querying users and privileges

| View | Information |
|---|---|
| `USER_SYS_PRIVS`, `USER_ROLE_PRIVS` | System privileges and roles of the connected user |
| `USER_TAB_PRIVS` | Object privileges granted or received by the user |
| `ROLE_TAB_PRIVS`, `ROLE_SYS_PRIVS` | Privileges contained in roles |
| `SESSION_PRIVS`, `SESSION_ROLES` | Privileges active in the current session |
| `DBA_USERS`, `DBA_ROLE_PRIVS` | (Administration) all users and their roles |

### 10.7 Other protection measures

- **Strong authentication:** long passwords, profiles with expiry and locking, and personal accounts (no shared users).
- **Credential protection:** never write passwords in the source code or push them to Git. Use environment variables or secret managers.
- **Secure connections:** encrypt traffic with TLS (in Oracle, *Native Network Encryption* or TCPS).
- **Service exposure:** port 1521 must **not** be reachable from the Internet; only from the application servers.
- **Backups:** Oracle Data Pump (`expdp`/`impdp`) to export schemas and RMAN for physical backups. A backup you have not tried restoring is not a backup.
- **Personal data:** views and column-level privileges to comply with the GDPR's **data minimisation** principle (UD01).

#### Roles and privileges workshop

Design a role, grant it to a user and check which statements they can run. The errors (`ORA-01031`, `ORA-00942`, `ORA-01045`) are the ones Oracle returns.

{{< privilegios >}}

> [!WARNING]
> `SELECT ANY TABLE` and `GRANT ... WITH ADMIN OPTION` are very broad privileges. Grant them only when there is a justified and documented reason: **least privilege** is a good security practice and a data protection requirement.

{{< quiz >}}
- q: "A user has `SELECT` on `STUDENT` but gets ORA-01045 when connecting. What is missing?"
  options: ["The `SELECT ANY TABLE` privilege", "The `CREATE SESSION` system privilege", "A `COMMIT`", "A public synonym"]
  answer: 1
  explain: "ORA-01045 means the user does not have `CREATE SESSION`: without it they cannot connect, whatever object privileges they have."
- q: "What is the main advantage of grouping privileges in a role?"
  options: ["Queries run faster", "Permissions are managed by job function, not user by user", "It avoids the need for passwords", "It lets you bypass least privilege"]
  answer: 1
  explain: "With roles a coherent set of permissions is granted or revoked at once, reducing errors and making auditing easier."
{{< /quiz >}}

---

## 11. Data dictionary

The dictionary is the DBMS catalogue: it describes all the objects. It is the way to **check** what has been created.

| Prefix | Shows | Example |
|---|---|---|
| `USER_` | The objects **in your schema** | `USER_TABLES` |
| `ALL_` | The objects **you have access to** | `ALL_TABLES` |
| `DBA_` | **All** objects (requires privileges) | `DBA_TABLES` |

```sql
SELECT table_name FROM user_tables ORDER BY 1;
SELECT column_name, data_type, data_length, data_precision, data_scale, nullable
FROM   user_tab_columns WHERE table_name = 'STUDENT' ORDER BY column_id;
SELECT index_name, index_type, uniqueness FROM user_indexes WHERE table_name = 'STUDENT';
SELECT view_name, text FROM user_views;
SELECT object_name, object_type, status FROM user_objects ORDER BY object_type;
```

---

## 12. Wizards and graphical tools

Criterion RA2.h asks you to use **wizards, graphical tools and the DDL and DCL languages**.

| Task | In SQL Developer | What you must check |
|---|---|---|
| Create a table | Right-click on *Tables* → *New Table* (advanced mode for constraints) | **DDL** tab: the code that is going to run |
| View the structure | Double-click on the table → *Columns*, *Constraints*, *Indexes*, *DDL* tabs | Constraint names |
| Create a user | *DBA* window → *Security* → *Users* → *Create* | Minimum privileges |
| Generate the complete schema | *Data Modeler* → relational model → *Generate DDL* | Creation order and names |

> [!TIP]
> Use the wizard to **learn** the syntax and for one-off tasks, but always save the **SQL script** it generates. A script is versioned in Git, reviewed, can be repeated on another server and documents exactly what was done. A click cannot.

---

## 13. Common errors

| Error | Message | Cause and solution |
|---|---|---|
| Creating an FK to a table that does not exist | ORA-00942 *table or view does not exist* | Create the parent table first or add the FK with `ALTER TABLE` |
| Foreign key to a column without PK/UNIQUE | ORA-02270 *no matching unique or primary key* | The referenced column must be PK or UNIQUE |
| Different types in FK and PK | It works, but causes conversions and errors | Declare the FK with **the same type and size** as the PK |
| Dropping a referenced table | ORA-02449 *unique/primary keys referenced by foreign keys* | `DROP TABLE ... CASCADE CONSTRAINTS` or drop the child tables first |
| Using `ADD COLUMN` | ORA-00904 *invalid identifier* | In Oracle it is `ALTER TABLE t ADD (col type)` |
| Repeated constraint name | ORA-02264 *name already used by an existing constraint* | Constraint names are unique across the whole schema |
| Empty string in a `NOT NULL` column | ORA-01400 | In Oracle `''` is `NULL` |

---

{{< tarjetas titulo="Review the UD05 terms" >}}
- t: "DDL"
  d: "Data definition language: CREATE, ALTER, DROP."
- t: "DCL"
  d: "Data control language: GRANT and REVOKE."
- t: "Primary key"
  d: "Constraint that identifies each row: unique and not null."
- t: "Foreign key"
  d: "Constraint that requires the value to exist in the referenced table."
- t: "CHECK"
  d: "Constraint that validates a condition on the values of the row."
- t: "View"
  d: "Named, stored query that is used as if it were a table."
- t: "Least privilege"
  d: "Giving each user only the permissions they need."
{{< /tarjetas >}}

## 14. Summary

- DDL defines the structure and DCL controls access. In Oracle, every DDL statement commits the current transaction.
- Oracle stores tables in segments inside *tablespaces*, in data blocks; each row has a `ROWID`.
- Choose types according to their use: `VARCHAR2`, `CHAR`, `NUMBER(p,s)`, `DATE`/`TIMESTAMP` and, since 23ai, `BOOLEAN`. In Oracle, `''` is `NULL`.
- Implement all the design constraints **with names**: `PRIMARY KEY`, `UNIQUE`, `FOREIGN KEY`, `NOT NULL` and `CHECK`.
- `ALTER TABLE` modifies the structure; `DROP` and `TRUNCATE` are destructive.
- Identity columns and sequences generate artificial keys; indexes speed up searches at the cost of slower writes.
- Views simplify and protect access. Users, privileges and roles apply the principle of least privilege.
- The data dictionary lets you check everything you have created.

---

## 15. Self-assessment

{{< quiz >}}
- q: "Which data type is most suitable for a Spanish postcode such as 03690?"
  options: ["NUMBER(5)", "CHAR(5)", "BINARY_DOUBLE", "DATE"]
  answer: 1
  explain: "You do not calculate with it and it has a fixed length. As a number it would lose its **leading zero**."
- q: "The value 123.456 is inserted into a NUMBER(5,2) column. What happens?"
  options: ["123.46 is stored", "123 is stored", "Error: the value is too large", "123.456 is stored"]
  answer: 0
  explain: "NUMBER(5,2) accepts up to 999.99. The value fits and is **rounded** to two decimal places: 123.46."
- q: "After running an uncommitted INSERT, a CREATE TABLE is run and then a ROLLBACK. What happens to the INSERT?"
  options: ["It is undone", "It is committed by the implicit COMMIT of the DDL", "It remains pending", "It causes an error"]
  answer: 1
  explain: "In Oracle, every DDL statement performs an **implicit COMMIT**. The INSERT can no longer be undone."
- q: "Which constraint allows several NULL values but no repeated value?"
  options: ["PRIMARY KEY", "UNIQUE", "NOT NULL", "FOREIGN KEY"]
  answer: 1
  explain: "UNIQUE prevents repeating non-null values. That is why `tutor_id` in STUDENT_GROUP is UNIQUE: there can be several groups without a tutor."
- q: "There is a CHECK (mark BETWEEN 0 AND 10) and a row with a NULL mark is inserted. What happens?"
  options: ["Error ORA-02290", "It is inserted: the condition is unknown and the CHECK accepts it", "It is inserted with mark 0", "Error ORA-01400"]
  answer: 1
  explain: "A CHECK only rejects rows for which the condition is **false**. If the value must be mandatory, NOT NULL is needed."
- q: "What is the correct Oracle syntax for adding a column?"
  options: ["ALTER TABLE student ADD COLUMN nickname VARCHAR2(30);", "ALTER TABLE student ADD (nickname VARCHAR2(30));", "UPDATE TABLE student ADD nickname;", "ALTER student INSERT nickname VARCHAR2(30);"]
  answer: 1
  explain: "Oracle does not use the word COLUMN in ADD. The brackets let you add several columns at once."
- q: "What does WITH CHECK OPTION do in a view?"
  options: ["It makes the view read-only", "It prevents inserting or modifying rows that do not meet the view's WHERE", "It checks the foreign keys", "It creates an index"]
  answer: 1
  explain: "It guarantees that the rows modified through the view remain visible in it."
- q: "A web application only needs to query and insert enrolments. Which option applies least privilege?"
  options: ["Connect it as SYSTEM", "Give it the DBA role", "Create a user with SELECT and INSERT on the necessary tables", "Give it SELECT ANY TABLE and INSERT ANY TABLE"]
  answer: 2
  explain: "Only the essential object privileges, on the specific objects. ANY privileges affect all schemas."
- q: "What is the difference between WITH ADMIN OPTION and WITH GRANT OPTION when revoking?"
  options: ["None", "Revoking a privilege granted WITH GRANT OPTION cascades; with ADMIN OPTION it does not", "ADMIN OPTION is used for tables and GRANT OPTION for roles", "GRANT OPTION cannot be revoked"]
  answer: 1
  explain: "Object privileges granted WITH GRANT OPTION are revoked in cascade. System privileges or roles granted WITH ADMIN OPTION are not."
- q: "Why is it advisable to create an index on a foreign key in Oracle?"
  options: ["Because Oracle does not allow foreign keys without an index", "Because Oracle does not create it automatically and it speeds up JOINs and deletions in the parent table", "Because it makes the foreign key unique", "It is never advisable"]
  answer: 1
  explain: "Oracle automatically indexes PK and UNIQUE, but not FKs. Without an index, every deletion in the parent table scans the whole child table and locks more than necessary."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · Types, tables and constraints (Oracle)

{{< quiz >}}
- q: "In Oracle, which data type is recommended for variable-length strings?"
  options: ["`CHAR`", "`VARCHAR2`", "`TEXT`", "`STRING`"]
  answer: 1
  explain: "`VARCHAR2(n)` is Oracle's variable text type. `CHAR(n)` pads with blanks up to n; `TEXT` and `STRING` do not exist in Oracle."
- q: "What does `NUMBER(7,2)` do?"
  options: ["Stores up to 7 digits in total, 2 of them decimals (maximum 99999.99)", "Stores 7 integer digits and 2 decimals (up to 9999999.99)", "Stores a 7-character string", "Stores a date"]
  answer: 0
  explain: "The first number is the precision (total digits); the second, the scale (decimal places). That leaves 5 digits for the integer part."
- q: "Which constraint prevents a column from having repeated values but **allows** nulls?"
  options: ["`PRIMARY KEY`", "`UNIQUE`", "`NOT NULL`", "`CHECK`"]
  answer: 1
  explain: "`PRIMARY KEY` is equivalent to `UNIQUE` + `NOT NULL`. In Oracle, `UNIQUE` accepts several nulls."
- q: "What does `ALTER TABLE student ADD CONSTRAINT ck_mark CHECK (mark BETWEEN 0 AND 10)` do?"
  options: ["It adds a column", "It adds a rule that rejects marks outside the 0-10 range", "It deletes the existing invalid marks", "It creates an index"]
  answer: 1
  explain: "If there were already rows that break the rule, the statement would fail (unless it is created with `NOVALIDATE`)."
- q: "Which is the correct statement to drop a table together with the foreign key constraints that reference it?"
  options: ["`DELETE TABLE t`", "`DROP TABLE t CASCADE CONSTRAINTS`", "`REMOVE TABLE t`", "`TRUNCATE TABLE t CASCADE`"]
  answer: 1
  explain: "`DROP TABLE` is DDL and cannot be undone with ROLLBACK (except from the recycle bin with `FLASHBACK`)."
- q: "What happens if you define a foreign key with `ON DELETE CASCADE` and delete the parent row?"
  options: ["The deletion is rejected", "The child rows are deleted as well", "The child rows are left with the key set to NULL", "The child table is dropped"]
  answer: 1
  explain: "`ON DELETE SET NULL` would set the foreign key to null. Without a clause, Oracle rejects the deletion (ORA-02292)."
{{< /quiz >}}

#### Test B · Objects, privileges and dictionary

{{< quiz >}}
- q: "What is a **sequence** (`CREATE SEQUENCE`) for?"
  options: ["To sort rows", "To generate unique numeric values, typically for primary keys", "To copy tables", "To encrypt data"]
  answer: 1
  explain: "Since Oracle 12c there are also identity columns (`GENERATED ... AS IDENTITY`), which use an internal sequence."
- q: "An **index** on a column…"
  options: ["Speeds up certain searches but takes up space and slows down writes", "Always speeds everything up", "Always prevents repeated values", "Replaces the primary key"]
  answer: 0
  explain: "Oracle automatically creates an index for each PRIMARY KEY and UNIQUE; foreign keys should be indexed explicitly if queries use them."
- q: "A **view** is…"
  options: ["A physical copy of the table", "A named, stored query that is used as if it were a table", "A type of index", "A special user"]
  answer: 1
  explain: "Views simplify queries and limit which columns or rows each user sees. They do not store data (except materialised views)."
- q: "Which statement gives user `ana` read permission on the `student` table?"
  options: ["`GRANT SELECT ON student TO ana;`", "`ALLOW SELECT student ana;`", "`REVOKE SELECT ON student FROM ana;`", "`CREATE USER ana SELECT;`"]
  answer: 0
  explain: "`GRANT` grants and `REVOKE` revokes. It is DCL (data control)."
- q: "The principle of **least privilege** says that…"
  options: ["Each user must have only the permissions essential for their work", "All users must be DBAs", "Permissions are granted to everyone by default", "Privileges are inherited from the operating system"]
  answer: 0
  explain: "It reduces the possible damage from mistakes or unauthorised access. **Roles** help to group privileges."
- q: "Which data dictionary view lets you see the current user's tables?"
  options: ["`USER_TABLES`", "`ALL_USERS_ONLY`", "`TABLES_NOW`", "`DUAL`"]
  answer: 0
  explain: "`USER_*` shows your own objects, `ALL_*` the accessible ones and `DBA_*` all of them (requires privileges)."
{{< /quiz >}}

## References

- [Oracle AI Database 26ai: SQL Language Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/).
- [Oracle AI Database 26ai: Database Concepts, *Logical Storage Structures*](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/).
- [Oracle AI Database 26ai: Security Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/).
