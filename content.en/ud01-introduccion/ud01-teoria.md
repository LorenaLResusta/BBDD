---
title: "Storage systems and DBMS"
weight: 1
bookToc: true
math: true
---

# UD01 · Storage systems and DBMS


## Unit summary

**Overview:**
A **database management system (DBMS)** is the essential piece of software that centralises, organises, queries, maintains and protects information in modern organisations. In the early days of computing, applications managed data directly through **independent file systems**, which caused serious problems of redundancy, inconsistency, physical and logical coupling, and security failures.

This unit covers in depth the historical shift from primitive physical media (punched cards, magnetic tape and flat disks) to today's relational and NoSQL DBMSs. It analyses file organisation methods in detail (sequential, random access by computing the *offset*, and indexed with B-trees), the standard three-level **ANSI/SPARC** architecture, the internal components of a database engine, referential and domain integrity rules, concurrency management through **ACID transactions**, security and recovery policies, deployment topologies and the subsets of the SQL language.

{{< ra "RA1:a,b,c,d,e,f,g,h,i,j" "RA2:a" "RA7:a" >}}
### Schedule

The unit takes **3 classroom hours** (2 of theory and 1 of practice).

{{< sesiones unidad="UD01" horas="3" >}}
items:
  - {h: 2, tipo: T, t: "Data, files versus databases, DBMS and architecture", ref: "§1 to §5"}
  - {h: 1, tipo: P, t: "First contact with Oracle", ref: "Practical 1.2"}
autonomo:
  - "Theory §6 to §13 (integrity, security, models, classification, distribution, Big Data and data protection)"
  - "Practical 1.1 (from the spreadsheet to the DBMS)"
  - "Practicals 1.3 to 1.6"
  - "EduGest project · UD01 (analysis report)"
  - "Worked exercises and self-assessment"
{{< /sesiones >}}


### Learning objectives

By the end of this unit you will be able to:

- Explain the difference between data, information and knowledge, and between a file and a database.
- Analyse the problems of file-based systems and assess the usefulness of a DBMS.
- Describe the ANSI/SPARC architecture, the components of a DBMS and the user profiles.
- Classify DBMSs by data model, location of the information and other criteria.
- Recognise the usefulness of distributed databases and fragmentation policies.
- Recognise the concepts of Big Data and business intelligence.
- Identify the data protection legislation that affects the design of a database.

> [!NOTE]
> This unit is **conceptual**: we do not install anything yet or write SQL systematically. The SQL snippets that appear are illustrative and use a generic syntax. From UD05 onwards we will work with Oracle.

{{< diagrama src="en/sgbd-overview.svg" caption="Overview of a DBMS" >}}

---


{{< sesion n="1" h="2" tipo="t" >}}Data, history and files{{< /sesion >}}

## 1. Data, information and representation

### 1.1 The value chain: data, information and knowledge

In computer science and database management it is essential to distinguish precisely between **data**, **information** and **knowledge**:

- **Data:** A symbolic representation (numeric, alphabetic, spatial or algorithmic) of an attribute, an event or a fact of the real world. On its own, a piece of data has no context, meaning or purpose that can be assessed.
  - *Examples of data:* `2026-10-01`, `1200`, `B`.
- **Information:** Arises when a set of processed, structured and contextualised data acquires meaning for a person or a computer system and helps reduce uncertainty and make decisions.
  - *Example of information:* "Patient Juan Pérez's medical appointment with Dr Martínez (`B`) is scheduled for `2026-10-01` at `12:00`".
- **Knowledge:** The integration of several streams of information combined with experience, business rules and logical inference, which makes it possible to predict behaviour or automate complex actions.
  - *Example of knowledge:* "85% of patients who book a 12:00 appointment in October arrive on time if they get an SMS reminder 24 hours before".

---

### 1.2 Tabular representation and data types

For a computer to interpret and store information efficiently, data is organised in tabular models made of **rows (records, tuples or occurrences)** and **columns (attributes or fields)**:

| Attribute / field | Logical data type | Domain constraint / rule | Example of a valid value |
| :--- | :--- | :--- | :--- |
| `customer_id` | Integer (`INT / BIGINT`) | Primary key (`PRIMARY KEY`), auto-increment, not null. | `10045` |
| `name` | Variable string (`VARCHAR(100)`) | Not null (`NOT NULL`), UTF-8 text. | `'Laura Gomez'` |
| `email` | String (`VARCHAR(150)`) | Unique (`UNIQUE`), valid email address. | `'laura@example.com'` |
| `account_balance` | Fixed decimal (`DECIMAL(12,2)`) | Greater than or equal to zero (`CHECK (account_balance >= 0)`). | `1250.75` |
| `start_date` | Standard date (`DATE`) | ISO format `YYYY-MM-DD`, not in the future. | `'2026-10-01'` |

#### Why choosing the right data types matters

Choosing an unsuitable data type during database design can have serious consequences:

1. **Losing the ability to filter and sort:** If dates are stored as plain text (`"01/10/2026"`), the DBMS cannot apply chronological operators to them (`WHERE start_date BETWEEN ...`) or sort them correctly (alphabetically, `"01/10/2026"` would come before `"02/01/2020"`).
2. **Wasting secondary storage and RAM:** Using `CHAR(255)` to store a two-digit numeric code wastes hundreds of bytes per row, penalises the engine's cache (*buffer pool*) and multiplies disk accesses (*I/O operations*).
3. **Being unable to guarantee integrity:** If text is allowed in numeric fields, arithmetic operations (`SUM`, `AVG`) cannot be applied directly and the database is exposed to format inconsistencies caused by bugs in the client application.

---

## 2. History and evolution of databases

Over the last century, information storage has been transformed: it has gone from purely mechanical and analogue devices to highly optimised relational platforms and distributed cloud architectures.

{{< diagrama src="en/timeline-evolution.svg" caption="Timeline: the history of databases" >}}

### 2.1 Mechanical forerunners and magnetic tape (1884-1950)

- **1884 — Punched-card tabulating machine (Herman Hollerith):**
  It was developed to process the 1890 United States census. Hollerith invented a system that encoded demographic data as holes in cardboard cards, which were read electrically. This milestone cut the time needed to process the census from eight years to just two, and gave rise to the company that would later become **IBM**.

- **1950s — Magnetic tape and batch processing:**
  With the arrival of the first commercial computers, such as the UNIVAC I, cards were replaced by **magnetic tape**. Data was organised in **sequential files**. To process payroll or accounts, the computer had to read the tape from start to finish without stopping. To find record number 5,000, it had to physically wind on and read the previous 4,999 records first.

---

{{% curiosidad titulo="From the 1890 census to IBM" %}}
Herman Hollerith's Tabulating Machine Company, which tabulated the 1890 US census with punched cards, merged in 1911 into the Computing-Tabulating-Recording Company, which was renamed **IBM** in 1924.
{{% /curiosidad %}}

### 2.2 Disk storage and pre-relational models (1960s)

The invention of the **moving-head magnetic disk**, such as the IBM 350, revolutionised computing because it made **random or direct access** possible: in milliseconds the head could jump to any track and sector of the disk without going through the rest of the file.

This technical innovation led to the first **pre-relational database management systems (DBMS)**:

- **Hierarchical model (IBM IMS, 1966):** Data was organised as a tree, with "parent" and "child" records. Each child record could only have one parent. This system was the backbone of NASA's **Apollo** programme.
- **Network model (CODASYL DBTG, 1969):** Allowed more complex graph structures in which a "child" record could have several "parent" records ($N:M$ relationships).
- **SABRE (*Semi-Automated Business Research Environment*):** Built jointly by IBM and American Airlines, it was the first OLTP (*Online Transaction Processing*) database system able to handle flight bookings in real time and on a global scale.

*Main drawback:* both the hierarchical and the network model required programmers to know the exact physical structure of the disk pointers to write the navigation code (*manual navigation through the links*). Any change to the disk structure could break the applications.

---

{{% curiosidad titulo="IMS: a database to go to the Moon" %}}
IBM's hierarchical **IMS** system started being developed around 1966 to manage the bill of materials of the Apollo programme. Sixty years later it is still used in banks and airlines.
{{% /curiosidad %}}

### 2.3 E. F. Codd's relational revolution (1970s)

In June 1970, the IBM mathematician and researcher **Edgar Frank Codd** published a landmark paper entitled *"A Relational Model of Data for Large Shared Data Banks"*. Codd proposed abstracting physical storage completely and representing data as **mathematical relations (tables)** made of rows and columns.

#### Principles of the relational revolution

1. **Data independence:** The user states *WHAT* data they want (declarative language), not *HOW* to physically traverse the disk to find it.
2. **Mathematical foundation:** It is based on set theory and first-order predicate logic.
3. **Notable prototypes (1974-1979):**
   - **System R (IBM):** A research project in San José that produced the **SEQUEL** language, later called **SQL**.
   - **Ingres (UC Berkeley):** Led by Michael Stonebraker, it developed the QUEL language and showed that open-source relational DBMSs were viable; it was a forerunner of PostgreSQL.

---

### 2.4 The rise of SQL, NoSQL and the cloud (from the 1980s)

- **1980s — Standardisation and commercialisation:** **ANSI (1986)** and **ISO (1987)** adopted SQL as an official standard. Companies such as **Oracle, IBM (DB2), Sybase and Microsoft (SQL Server)** made relational DBMSs the undisputed industry standard.
- **1990s and 2000s — Open source and the web:** Lightweight, high-performance open-source relational engines appeared, such as **PostgreSQL, MySQL and SQLite**, which drove the growth of the World Wide Web and CMS systems.
- **2010s — The era of NoSQL and Big Data:** The massive volume of unstructured data (*Big Data*), the need to scale horizontally across thousands of servers and the demand for low latency gave rise to **NoSQL (Not Only SQL)** databases:
  - *Document:* MongoDB and CouchDB.
  - *Key-value:* Redis and DynamoDB.
  - *Graph:* Neo4j.
  - *Wide-column:* Apache Cassandra.
- **Today — Multi-model and cloud-native databases:** Current engines combine strict SQL compatibility with semi-structured types (JSONB), vector extensions for artificial intelligence (pgvector) and scalable serverless architectures (*Serverless/Distributed SQL*), such as CockroachDB or Amazon Aurora.

---

## 3. Traditional file-based systems

Before DBMSs became widespread, organisations managed data in separate, individual files, handled directly by the operating system's input and output routines.

### 3.1 The concept of a file and the classification of formats

A **file** is a homogeneous set of structured information, created by an application or a user and stored in a non-volatile way on a secondary storage medium (hard disk, SSD or tape).

#### Classification by content and purpose

- **Configuration files:** `.ini`, `.conf`, `.json`, `.yaml`, `.xml`.
- **Source code and scripts:** `.sql`, `.py`, `.c`, `.java`, `.sh`.
- **Text documents and web pages:** `.html`, `.css`, `.docx`, `.pdf`, `.txt`.
- **Multimedia formats:** `.jpg`, `.png`, `.svg`, `.mp4`, `.wav`.
- **Executable and data files:** `.exe`, `.bin`, `.dat`, `.zip`, `.tar.gz`.

---

### 3.2 Organisation and physical access methods

The physical organisation method determines how records are laid out in the file and which algorithms are used to retrieve information.

{{< diagrama src="en/file-access-methods.svg" caption="File organisation and access methods" >}}

#### 1. Sequential files

Records are written one after another, in the order they are created.

- **Access mechanism:** To read record $N$, the system must go through the $N-1$ previous records.
- **Usual physical medium:** magnetic tape and flat log files (*logs*).
- **Efficiency:** Very suitable for processing large volumes of data in batches (*batch processing*), when all of it must be processed. However, performance is very poor for one-off interactive queries ($\mathcal{O}(N)$).

#### 2. Random (direct) access files

They let the read/write head go straight to the desired physical position without reading the rest of the file.

- **Technical requirement:** All the records in the file must have exactly the **same fixed length** ($L$).
- **Formula for the physical displacement (*offset*):**
  $$Byte\_Position = N \times L$$
  *Where $N$ is the index of the record to read (starting at 0) and $L$ is the fixed record length in bytes.*

  > [!WARNING]
  > The index starts at **0**: the first record is at byte 0 and the record with index 10 is ten lengths away, not nine. The formula only works if all records have the same length.

> **Detailed example of computing the physical offset:**
> Suppose we define a customer structure with ANSI character encoding (1 byte per character):
>
> - `name`: fixed string of 80 bytes.
> - `address`: fixed string of 100 bytes.
> - `town`: fixed string of 50 bytes.
>
> **Total fixed record length ($L$):**
> $$L = 80 + 100 + 50 = 230\text{ bytes}$$
>
> If the application needs to read **record number 10** directly (index $N=10$):
> $$Byte\_Position = 10 \times 230 = 2300\text{ bytes}$$
> The operating system calls `fseek(file_ptr, 2300, SEEK_SET)` and reads exactly the 230 bytes between positions 2300 and 2529.
>
> *The problem with deletion:* If record 5 is deleted, the later records cannot all be shifted because index $N$ would no longer match. Usually a gap is left marked with a **deletion marker (*tombstone*)** and filled with zeros, which fragments the disk space a lot.

#### 3. Indexed files

They combine a data file (which may contain variable-length records) with one or more auxiliary files called **indexes**.

- **Index:** A highly optimised secondary file made of `(Search_Key, Physical_Disk_Pointer)` pairs.
- **Physical structure:** Organised with advanced data structures such as **B-trees (B-Trees / B+ Trees)** or hash tables.
- **Performance:** They allow searching with a binary or tree search, with logarithmic complexity ($\mathcal{O}(\log N)$), and jumping immediately to the exact disk position.

---

#### Lab: why indexes matter

Move the slider and compare how many disk blocks a search reads with and without an index.

{{< coste-busqueda >}}

### 3.3 Drawbacks of traditional file-based management

When each application manages its own files without a central DBMS, architectural problems appear that are hard to solve:

{{< diagrama src="en/file-vs-sgbd.svg" caption="File systems compared with a DBMS" >}}

1. **Data redundancy and inconsistency:**
   The same data is duplicated in several files run by different departments (for example, a customer's phone number is stored both in the sales file and in the billing file). If the customer changes number and only the sales file is updated, the overall data becomes **inconsistent**.

2. **Physical and logical dependence (tight coupling):**
   The exact structure of the file (fields, offsets and data types) is coded directly into the programs. If the IT department decides to add a `postcode` field, **every** program that reads the file has to be changed, recompiled and retested.

3. **Rigidity and difficulty obtaining new information:**
   To answer a query not foreseen in the initial design, a new program has to be written in a low-level language that goes through the files.

4. **No concurrency control (lost update):**
   If two users open the same file at once and try to update the same record, whoever saves last can overwrite the other's changes without anyone noticing (*lost update*).

5. **Vulnerability to failures and loss of atomicity:**
   If the power goes off while the application is changing a file, it may be left half-written, unusable or corrupt, with no automatic mechanism to undo the changes (*rollback*).

6. **Poor security and no integrity rules:**
   The operating system only offers basic permissions on the whole file (read or write). It cannot restrict access to particular columns (for example, hiding salaries) or enforce complex business rules (such as a price never being negative).

---

{{< sesion n="3" h="2" tipo="t" >}}DBMS and architecture{{< /sesion >}}

## 4. Databases and database management systems (DBMS)

### 4.1 Definition, key concepts and functions of a DBMS

A **database (DB)** is an integrated, structured and interrelated set of shared data, stored permanently in secondary storage with as little redundancy as possible, which serves several applications at the same time.

A **database management system (DBMS)** is a complex set of specialised software that acts as an intermediate layer between the physical database, the users and the client applications, and provides controlled and secure access.

> [!NOTE]
> A **database** is the organised set of data; a **DBMS** is the software used to define, query and administer it. The terms are not interchangeable.

```text
[ Users / web and mobile applications ]
                   │
                   ▼ (SQL queries / API)
┌─────────────────────────────────────────────────────────┐
│          DBMS (Engine, Parser, Optimizer)               │
└─────────────────────────────────────────────────────────┘
                   │
                   ▼ (Reading / writing pages)
[ Physical data files + metadata dictionary ]
```

#### Core functions of a DBMS

- **Schema definition (DDL function):** Lets you specify structures, fields, types, keys and indexes.
- **Data manipulation (DML function):** Provides a high-level declarative query engine (SQL) to search, insert, modify and delete data.
- **Security and permission control (DCL function):** Authenticates users and checks privileges at table, row or column level.
- **Integrity maintenance:** Automatically applies primary and foreign key rules and range validations.
- **Transaction and concurrency management:** Guarantees the safe execution of concurrent operations through locks and isolation.
- **Resilience and failure recovery:** Keeps journal records (*Write-Ahead Logging*) so that no committed change is lost if the server fails.

---

### 4.2 Comparison: traditional files and DBMS

| Feature / criterion | Traditional flat-file management | Database management system (DBMS) |
| :--- | :--- | :--- |
| **Data redundancy** | High and uncontrolled (files duplicated per application). | Minimal, centralised and strictly controlled. |
| **Consistency** | Very low; constant risk of inconsistencies. | Guaranteed with transactions and centralised rules. |
| **Physical and logical coupling** | Total; physical changes force code to be rewritten. | None; physical and logical data independence. |
| **Concurrent access** | Unsafe; rudimentary locks on the whole file. | Fine-grained control (rows/pages) through ACID/MVCC. |
| **Security and privacy** | Basic operating-system control over the file. | Advanced control by roles, users, views and columns. |
| **Ad hoc queries** | Very complex; whole routines must be programmed. | Simple, fast and declarative, with SQL. |
| **Failure recovery** | Manual, slow and dependent on backups. | Automatic and immediate, using log files. |

---

### 4.3 Applications and impact in different sectors

1. **Banking and financial platforms:**
   International bank transfers are processed in real time. The **atomicity** property must be strictly respected: taking the money out of the source account and paying it into the destination account must be a single indivisible operation.

2. **Supermarket chains and point-of-sale (POS) systems:**
   When a barcode is scanned at the checkout, the DBMS looks up the current price in the product table, subtracts the unit sold from the warehouse stock and records the sale in a single transaction.

3. **Health and hospital systems:**
   A central electronic health record lets emergency staff, specialists and laboratories consult the same information at once, with strict privacy controls. For example, reception staff can see the appointment but not the detailed medical record.

4. **Global e-commerce:**
   Makes it possible to manage catalogues with millions of items, persistent shopping baskets, payments through external gateways and personalised real-time recommendations.

---

## 5. Architecture and components of a DBMS

### 5.1 The three-level ANSI/SPARC architecture

In 1975 the **ANSI/X3/SPARC** committee (Study Group on Data Base Management Systems) proposed a reference architecture with three levels of abstraction, in order to separate applications from physical storage:

{{< diagrama src="en/ansi-sparc-architecture.svg" caption="Three-level ANSI/SPARC architecture" >}}

1. **External level (external schema / user views):**
   The level closest to end users and developers. It defines several **external views**, adapted to each profile. Each view shows only the part of the database the user is interested in and hides the rest for simplicity and security.

2. **Conceptual level (conceptual schema):**
   The complete, global logical representation of the database. It describes all the entities, attributes and relationships, as well as data types and integrity constraints. It is independent of the details of physical storage on disk.

3. **Internal level (internal / physical schema):**
   The physical representation of the database on secondary storage. It specifies how the files are organised, the size of memory pages, disk pointers, indexes (B-Tree/Hash), compression techniques and physical encryption.

---

### 5.2 Types of data independence

The main contribution of the ANSI/SPARC architecture is **data independence**: the ability to change the schema at one level of abstraction without having to change the one at the level immediately above:

```text
[ EXTERNAL LEVEL ]   <--- (Views / Applications)
       ▲
       │  ===> LOGICAL DATA INDEPENDENCE
       ▼
[ CONCEPTUAL LEVEL ] <--- (Tables / Relationships / Rules)
       ▲
       │  ===> PHYSICAL DATA INDEPENDENCE
       ▼
[ INTERNAL LEVEL ]   <--- (Files / Pages / B-Tree indexes)
```

- **Logical data independence:**
  The ability to change the conceptual schema (for example, adding a table or a column, or changing a domain rule) without having to change the external views or rewrite the client applications that do not use the affected fields.

- **Physical data independence:**
  The ability to change the internal storage schema (for example, moving the files to a faster SSD, reorganising the B-Tree indexes, changing the packing factor or compressing the data) without altering the conceptual schema or the applications' SQL programs.

---

{{% paso-a-paso titulo="The journey of an SQL query" %}}
{{% etapa titulo="1. The application sends SQL" %}}
An application (or a person using a tool such as SQL Developer) sends a statement, for example `SELECT name FROM student WHERE student_id = 7;`, to the DBMS over a connection.
{{% /etapa %}}
{{% etapa titulo="2. Parsing" %}}
The DBMS checks the syntax, that the table and columns exist (it looks them up in the **data dictionary**) and that the user has the privileges.
{{% /etapa %}}
{{% etapa titulo="3. Optimisation" %}}
The **optimiser** generates several possible plans and chooses the one with the lowest estimated cost: for example, using an index or reading the whole table.
{{% /etapa %}}
{{% etapa titulo="4. Execution" %}}
The engine runs the plan and asks the buffer manager for blocks. If they are not in memory, they are read from disk.
{{% /etapa %}}
{{% etapa titulo="5. Result and guarantees" %}}
The rows go back to the application. If the statement modifies data, the transaction manager and the log guarantee the ACID properties.
{{% /etapa %}}
{{% /paso-a-paso %}}

### 5.3 Internal engine modules and components

A modern relational database engine is made up of several optimised internal modules:

1. **Data dictionary (system catalogue / metadata):**
   The "database of the database". It stores essential information about the structure of the system: table and column names, data types, primary and foreign keys, view definitions, users, roles, privileges and statistics about the distribution of the data.

2. **Query compiler and processor (SQL Parser & Translator):**
   Receives SQL statements from users or applications, checks their syntax, validates table and column names against the data dictionary and verifies that the necessary permissions are held to run them.

3. **Query optimiser:**
   The "brain" of the DBMS. It analyses the SQL query and generates several possible execution plans. Using the catalogue statistics (number of rows, cardinality and available indexes), it estimates the I/O and CPU cost of each plan and chooses the **lowest-cost execution plan**.

4. **Storage engine / buffer manager:**
   Manages the exchange of data pages between secondary storage (disk or SSD) and the server's high-speed RAM area (**buffer pool**).

5. **Transaction and lock manager:**
   Coordinates the simultaneous execution of transactions through locking algorithms or multi-version concurrency control (*MVCC*), to guarantee their isolation.

6. **Recovery manager and journal (Recovery Manager & WAL):**
   Guarantees durability and atomicity: before a data page is finally updated, every change is written to a persistent journal file on disk (*Write-Ahead Log*).

---

### 5.4 User profiles and professional roles

Professionals with different profiles and responsibilities take part in database management:

- **Database administrator (DBA):**
  In charge of installation and configuration, performance tuning, security policies and backups, as well as applying updates and keeping the DBMS available.

- **Database designers:**
  Analyse business needs and produce the conceptual (EER diagrams) and logical (relational normalisation) schemas.

- **Application programmers:**
  Develop the business logic with languages such as Python, Java, C# or Go, and interact with the database through SQL statements or ORM libraries (*Object-Relational Mapping*).

- **Advanced users / data analysts:**
  Write complex SQL queries to obtain metrics, business intelligence (BI) reports and analytical models.

- **End users:**
  Interact with the database through web or mobile forms and graphical interfaces, without needing to know SQL syntax.

---

{{< sesion n="5" h="2" tipo="t" >}}Integrity, security and models{{< /sesion >}}

## 6. Integrity, concurrency and transactions

### 6.1 Integrity rules of the relational model

Integrity rules are semantic constraints defined in the schema to guarantee that the stored data is always accurate, valid and consistent:

1. **Entity integrity rule (primary key):**
   Every relational table must have a **primary key (PK)**. No attribute that forms part of it can be null (`NULL`) or repeated in several rows.

2. **Referential integrity rule (foreign key):**
   If a table $B$ contains a **foreign key (FK)** that refers to the primary key of a table $A$, any value stored in it must exist in the primary key of $A$. It may also be null (`NULL`) if participation is optional.

3. **Domain integrity rule:**
   All the values in a column must belong to the set allowed by the data type and meet the constraints that have been set (for example, `NOT NULL`, `CHECK (price > 0)` or `UNIQUE`).

{{< diagrama src="en/relational-model-keys.svg" caption="The relational model: tables, primary keys and foreign keys" >}}

```sql
-- Complete SQL DDL example with integrity rules
CREATE TABLE department (
    department_id INT PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE employee (
    employee_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    salary DECIMAL(10,2) CHECK (salary >= 1080.00),
    department_id INT NOT NULL,
    CONSTRAINT fk_emp_dept FOREIGN KEY (department_id)
        REFERENCES department(department_id)
        ON DELETE RESTRICT ON UPDATE CASCADE
);
```

---

### 6.2 Concurrency control and read/write anomalies

When dozens or hundreds of users read and write the same database at once, the DBMS has to step in to avoid **concurrency anomalies**:

- **Lost update:**
  Transaction $T_1$ reads a record and then transaction $T_2$ reads the same record. $T_1$ modifies it and saves the changes; then $T_2$ saves its own change, based on its initial read, and **overwrites and cancels** $T_1$'s work.

- **Dirty read:**
  $T_1$ modifies a row but has not yet committed the changes (`COMMIT`) and $T_2$ reads the modified row. If an error then occurs and $T_1$ runs `ROLLBACK`, $T_2$ will have worked with data that never became part of the database.

- **Unrepeatable read:**
  $T_1$ reads a row. Then $T_2$ modifies or deletes it and runs `COMMIT`. If $T_1$ reads it again in the same session, it gets different values from the first read.

- **Phantom read:**
  $T_1$ runs a query that returns the rows meeting a condition (for example, `WHERE salary > 2000`). $T_2$ inserts a new row that also meets it and commits. If $T_1$ repeats the query, a "phantom" row appears.

---

### 6.3 Transactions and ACID properties

A **transaction** is a logical unit of work made of a set of SQL statements that must run as an atomic, indivisible block.

{{< diagrama src="en/acid-transactions.svg" caption="ACID properties of transactions" >}}

To guarantee reliability, every transactional DBMS must strictly comply with the four **ACID properties**:

- **A — Atomicity:**
  The "all or nothing" principle: either all the operations of the transaction run correctly, or the DBMS undoes them with `ROLLBACK` and leaves the database untouched.

- **C — Consistency:**
  The transaction takes the database from one valid, consistent state to another. No integrity rule can be broken during execution.

- **I — Isolation:**
  Concurrent transactions must not interfere with each other before they are committed. The result of running several at once must be the same as if they had run one after another.

- **D — Durability:**
  Once a transaction is committed (`COMMIT`), the changes become permanent in storage and survive even a power cut or an operating system failure.

#### Controlling transactions in practice with SQL

{{< sgbd "SQL Server / SQLite" >}}

```sql
-- Explicit start of a bank transaction
BEGIN TRANSACTION;

-- Step 1: take €500 from the source account
UPDATE account 
SET balance = balance - 500.00 
WHERE account_id = 101 AND balance >= 500.00;

-- Step 2: add €500 to the destination account
UPDATE account 
SET balance = balance + 500.00 
WHERE account_id = 202;

-- Safety check: if everything went well
COMMIT;

-- If there was a network failure or the balance was too low:
-- ROLLBACK;
```

> [!NOTE]
> How a transaction is **started** depends on the DBMS: `BEGIN TRANSACTION` (SQL Server), `START TRANSACTION` (MySQL/MariaDB) or `BEGIN` (PostgreSQL). **Oracle** has none of these commands: the transaction starts automatically with the first DML statement and ends with `COMMIT` or `ROLLBACK`. We will see it in UD07.

> [!IMPORTANT]
> Before running `COMMIT`, the application must check that **both updates** affected one row. If either fails, `ROLLBACK` must be run: opening a transaction does not by itself validate the result of the operations.

---

## 7. Security, recovery and administration

### 7.1 Access control, authentication and encryption

The DBMS protects the confidentiality, availability and integrity of the data with multi-layer mechanisms:

- **Authentication:** Rigorous verification of users' identity by username and password, SSL/TLS digital certificates, access tokens or integration with LDAP/Active Directory directory services.
- **Authorisation and role-based access control (RBAC):** Definition of detailed privileges. Specific roles are created (for example, `sales_role` or `auditor_role`) and given permissions on particular tables or views (`GRANT SELECT, INSERT ON sales TO sales_role`).
- **Data encryption:**
  - *Encryption in transit:* Protects data travelling over the network between the application and the database using TLS/SSL.
  - *Encryption at rest (TDE - Transparent Data Encryption):* Encrypts the data files and logs on the hard disk so they cannot be read if someone physically steals the disk.

---

### 7.2 Storing passwords securely (hashing and salt)

> [!CAUTION]
> **Golden rule of database security:** user passwords must **NEVER** be stored in plain text or encrypted with reversible symmetric algorithms (such as AES or RSA), because they could be decrypted if the master key were exposed.

#### The right way to store passwords

1. **Use one-way cryptographic *hash* functions:** Use functions designed specifically for passwords, such as **Argon2id, bcrypt or PBKDF2**.
2. **Add a random *salt*:** Before computing the *hash*, the system generates a unique random string for each user and concatenates it with the password. This prevents the use of **rainbow tables** (tables of pre-computed passwords) and ensures that two users with the same password have different *hashes* in the database.

```text
User's password ("Secret123") + random salt ("x9$kL2")
                      │
                      ▼
       [ Specialised hash function: Argon2id ]
                      │
                      ▼
 Resulting hash: "$argon2id$v=19$m=65536,t=3,p=4$x9$kL2$..."
```

---

### 7.3 Backups, logs (WAL) and disaster recovery

A professional administration plan must combine several types of backup:

1. **Full backup:** A complete copy of the database and the metadata.
2. **Differential backup:** Saves only the data blocks changed since the last full backup.
3. **Incremental backup:** Saves only the changes made since the last backup, whether full or incremental.
4. **Journal logs and point-in-time recovery (PITR):** The DBMS continuously saves transaction logs (**Write-Ahead Log - WAL**). After a disaster, the last full backup is restored and the WAL records are applied to it in order, to recover the database up to the moment just before the failure.

> [!IMPORTANT]
> **Verification principle:** a backup is not reliable until its **full restore** has been tested regularly on an isolated test server.

---

## 8. Data models, architectures and languages

### 8.1 Data models (relational and NoSQL)

```mermaid
graph TD
    MD[Data models] --> Rel[Relational SQL model]
    MD --> NoSQL[NoSQL models]

    Rel --> Rel_Ex[PostgreSQL, MariaDB, Oracle, SQL Server]

    NoSQL --> Doc[Document: MongoDB]
    NoSQL --> KV[Key-value: Redis]
    NoSQL --> Graph[Graph: Neo4j]
    NoSQL --> Col[Wide-column: Cassandra]
```

- **Relational model (SQL):** Based on tables and strict schemas, and complies with the ACID properties. It is ideal for structured data that needs a lot of integrity, such as that of banking, ERP and CRM systems.
- **NoSQL models:** Depending on the system and the use case, they prioritise horizontal scalability or flexibility for handling semi-structured data, although they may offer different transactional guarantees or not require a rigid schema:
  - *Document:* Store information in JSON/BSON format (MongoDB).
  - *Key-value:* Use high-speed in-memory hash structures (Redis).
  - *Graph:* Represent nodes and relationships natively (Neo4j).
  - *Wide-column:* Group data into column families to read and write it at large scale (Cassandra).

UD09 studies NoSQL models in detail and when it makes sense to use them.

> [!WARNING]
> **NoSQL does not necessarily mean "without ACID"**: transactional guarantees vary by product and configuration. Before choosing a system, check which properties it offers.

---

### 8.2 Deployment topologies and architectures

{{< diagrama src="en/db-architectures.svg" caption="Database deployment architectures" >}}

1. **Centralised architecture:**
   The DBMS, the physical database and the applications live on a single server. It is common in legacy or test environments. The main drawback is that there is a single point of failure.

2. **Client-server architecture (two or three tiers):**
   Users run thin clients or web applications on their devices (tier 1). These applications connect over the network to an application server (tier 2), which queries the database server centrally (tier 3).

3. **Distributed architecture (replication and fragmentation):**
   The database is spread across several networked nodes in different locations. It can use **primary-replica replication** for read-heavy workloads and **horizontal fragmentation (*sharding*)** to spread large volumes of data.

---

{{% curiosidad titulo="SQL used to be called SEQUEL" %}}
The language was born at IBM in the 1970s under the name **SEQUEL** (*Structured English Query Language*). It is said to have been shortened to SQL because of a trademark conflict; that is why some people still pronounce it "sequel".
{{% /curiosidad %}}

### 8.3 The SQL standard: DDL, DML and DCL

**SQL (Structured Query Language)** is the universal standard for working with relational databases. It is organised into three functional subsets:

#### 1. DDL (*Data Definition Language*)

Used to create, modify or delete the structures and schemas of the database:

{{< sgbd "Generic SQL (MySQL / PostgreSQL)" >}}

```sql
CREATE TABLE product (
    product_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) CHECK (price > 0)
);

ALTER TABLE product ADD COLUMN stock INT DEFAULT 0;
DROP TABLE product;
```

> [!WARNING]
> This example uses generic types and syntax. In Oracle the usual types are `NUMBER` and `VARCHAR2`, and `ALTER TABLE ... ADD` does not include the word `COLUMN`. You will see it in UD05.

#### 2. DML (*Data Manipulation Language*)

Used to query, insert, modify and delete rows of data:

```sql
INSERT INTO product (product_id, name, price, stock) 
VALUES (1, 'Mechanical keyboard', 59.90, 25);

SELECT name, price FROM product WHERE price < 100.00 ORDER BY price ASC;

UPDATE product SET price = 49.90 WHERE product_id = 1;

DELETE FROM product WHERE stock = 0;
```

#### 3. DCL (*Data Control Language*)

Used to manage permissions and control user access:

```sql
GRANT SELECT, INSERT ON product TO sales_user;

REVOKE DELETE ON product FROM sales_user;
```

---

{{< sesion n="6" h="1" tipo="t" >}}Classification and distribution{{< /sesion >}}

## 9. Classifying database management systems

There are hundreds of DBMSs. To choose one, you need to be able to **classify** them by criteria that reflect the needs of the project (RA1.f).

| Criterion | Type | Examples |
|---|---|---|
| **Data model** | Hierarchical, network, relational, object-relational, document, key-value, wide-column, graph, multi-model | IMS (hierarchical), Oracle and PostgreSQL (object-relational), MongoDB (document), Redis (key-value), Cassandra (wide-column), Neo4j (graph) |
| **Number of users** | Single-user or multi-user | SQLite (embedded, one application) versus Oracle or SQL Server (thousands of sessions) |
| **Location of the data** | Centralised or distributed | A single MariaDB instance versus CockroachDB or Oracle RAC/Sharding |
| **Execution architecture** | Embedded (library inside the application) or client/server (separate process) | SQLite, H2 or DuckDB (embedded) versus MySQL or PostgreSQL (server) |
| **Licence** | Proprietary, free (*open source*) or dual licence | Oracle, SQL Server (proprietary, with free editions); PostgreSQL, MariaDB (free); MySQL (dual licence) |
| **Deployment model** | On premises or in the cloud as a service (*DBaaS*) | Own installation versus Amazon RDS, Azure SQL Database, Oracle Autonomous Database or MongoDB Atlas |
| **Purpose** | Transactional (OLTP), analytical (OLAP), special-purpose (time series, search, vectors) | Oracle or PostgreSQL (OLTP), Snowflake or ClickHouse (OLAP), InfluxDB (time series), Elasticsearch (search) |

> [!TIP]
> The same product can belong to several categories. Oracle AI Database 26ai is relational, but it also stores JSON documents, graphs and vectors: it is **multi-model**. When comparing products, look at their **main use** and the guarantees they offer (transactions, scalability, licence).

### 9.1 How do you choose a DBMS?

Choosing a DBMS is a technical **and** an economic decision. These questions help to justify it:

1. **What is the data like?** Highly structured and related (relational) or with a variable structure (document).
2. **What guarantees do I need?** Strict ACID transactions (banking, enrolments) or availability with eventual consistency (social networks, catalogues).
3. **What volume and growth do I expect?** A few thousand rows or billions spread across several servers.
4. **What is the total cost?** Licences, support, hardware, cloud and team training.
5. **What does the team know and what does the client require?** Consider both the technology already in place and what the company can maintain.

---

## 10. Distributed databases and fragmentation

### 10.1 Databases by location of the information

Depending on **where** the data is stored (RA1.c), a database can be:

- **Centralised:** all the data is on a single server or site. It is simple to administer, but the server is a **single point of failure** and its capacity is limited.
- **Distributed:** the data is spread across several networked **nodes**, often in different geographical locations. To the user it works as **a single logical database**: they do not need to know which node each piece of data is on. This property is called **location transparency**.

### 10.2 Usefulness of distributed databases

A distributed database is useful when (RA1.g):

- The organisation is **geographically spread** (sites, branches, countries) and each site works mainly with its own data.
- **High availability** is needed: if one node fails, the others keep providing the service.
- The **volume** of data or requests exceeds what a single server can handle (horizontal scalability).
- You want to **reduce latency** by bringing data closer to users.

In return, the system is more complex: transactions have to be coordinated between nodes (for example, with the **two-phase commit** protocol), copies have to be kept consistent and network failures have to be tolerated.

> [!IMPORTANT]
> **CAP theorem.** When the network between nodes fails (*Partition*), a distributed system has to choose between continuing to answer with possibly out-of-date data (*Availability*) or rejecting requests until all the nodes are guaranteed to agree (*Consistency*). No distributed system can guarantee all three properties at once. This decision explains many differences between relational and NoSQL DBMSs (UD09).

### 10.3 Fragmentation policies

**Fragmenting** means splitting a table into parts (*fragments*) stored on different nodes (RA1.h). Every fragmentation must follow three rules:

1. **Completeness:** every piece of data in the original table is in some fragment.
2. **Reconstruction:** the original table can be rebuilt from the fragments.
3. **Disjointness:** a piece of data is not repeated in several fragments (except the key in vertical fragmentation).

Consider the `STUDENT` table of a network of schools with sites in Alicante and Elche:

| student_id | name | site | medical_record | photo |
|---|---|---|---|---|
| 1 | Ana | ALC | … | … |
| 2 | Luis | ELX | … | … |
| 3 | Marta | ALC | … | … |

```mermaid
flowchart LR
    T[(STUDENT)] --> H{Horizontal<br/>fragmentation}
    T --> V{Vertical<br/>fragmentation}
    H --> H1["Alicante node<br/>rows with site = 'ALC'"]
    H --> H2["Elche node<br/>rows with site = 'ELX'"]
    V --> V1["Office node<br/>student_id, name, site"]
    V --> V2["Counselling node<br/>student_id, medical_record"]
```

| Policy | How it splits | How it is rebuilt | When it is used |
|---|---|---|---|
| **Horizontal** | By **rows**, according to a condition (`site = 'ALC'`) | Union (`UNION ALL`) of the fragments | Each site mainly queries its own rows. In NoSQL it is called *sharding*. |
| **Vertical** | By **columns**. Each fragment contains the primary key | Join (`JOIN`) on the key | Groups of columns with different uses or levels of confidentiality |
| **Mixed** | One is applied first and then the other | Combination of unions and joins | Large systems with combined needs |

As well as fragmenting, data can be **replicated**: full or partial copies are kept on several nodes. Replication improves availability and read speed, but each write has to be propagated to all the copies.

> [!NOTE]
> Table **partitioning** is a very similar idea applied **within a single server**: Oracle can split an enrolment table by academic year so that queries for one year only read its partition. It is a physical design decision.

---

{{< sesion n="7" h="1" tipo="t" >}}Big Data and data protection{{< /sesion >}}

## 11. Big Data and business intelligence

### 11.1 Big Data

**Big Data** is the set of techniques and technologies used to store and analyse volumes of data so large, fast or varied that they cannot be handled with traditional tools (RA1.j). It is usually described with the **Vs**:

| V | Meaning | Example |
|---|---|---|
| **Volume** | Terabytes or petabytes of data | The history of every purchase in a supermarket chain |
| **Velocity** | Data that arrives continuously and must be processed almost in real time | Factory sensors, clicks on a website |
| **Variety** | Structured, semi-structured (JSON, XML) and unstructured data (text, images) | Receipts, reviews, product photos |
| **Veracity** | Quality and reliability of the data | Duplicate or wrong data that distorts the analysis |
| **Value** | Real usefulness for the organisation | Forecasting demand to reduce stock |

Big Data technologies are based on **distributed processing**: distributed file systems, processing engines such as Apache Spark, NoSQL databases and cloud storage (*data lakes*).

### 11.2 Business intelligence (BI)

**Business intelligence** is the process of turning an organisation's data into **useful information for decision-making**. A typical BI system has these parts:

```mermaid
flowchart LR
    A[(Transactional DB<br/>OLTP)] --> E[ETL<br/>extract · transform · load]
    B[Spreadsheets] --> E
    C[CSV files / API] --> E
    E --> DW[(Data warehouse<br/>OLAP)]
    DW --> R[Reports and<br/>dashboards]
    DW --> M[Analysis and<br/>predictive models]
```

| | Transactional systems (OLTP) | Analytical systems (OLAP) |
|---|---|---|
| **Use** | Day-to-day operations: enrolling, invoicing | Analysis and decision-making |
| **Operations** | Many small inserts and updates | Complex read queries over a lot of data |
| **Design** | Normalised (UD04) to avoid redundancy | Denormalised (star schemas) for faster querying |
| **Data** | Current | Historical and integrated from several sources |
| **EduGest example** | Recording an absence | Trend of the drop-out rate per programme over the last 10 years |

> [!TIP]
> The summary queries with `GROUP BY` that you will write in UD06 are the basis of any BI report. Tools such as Power BI, Tableau or Looker Studio internally generate very similar SQL queries.

---

## 12. Data protection legislation

Databases store a lot of **personal data**: name, ID card number, email, marks, health... Its processing is regulated by law (RA1.i). As a developer or administrator, you are responsible for designing systems that comply with the rules.

### 12.1 Current legislation

| Law | Scope | Key idea |
|---|---|---|
| **Regulation (EU) 2016/679, General Data Protection Regulation (GDPR)** | The whole European Union, since 25 May 2018 | Regulates the processing of natural persons' data and the rights of data subjects |
| **Organic Law 3/2018 on Personal Data Protection and guarantee of digital rights (LOPDGDD)** | Spain | Adapts the GDPR to Spanish law and adds digital rights |
| **Spanish Data Protection Agency (AEPD)** | Supervisory authority in Spain | Monitors compliance, handles complaints and imposes penalties |

### 12.2 Concepts that affect database design

- **Personal data:** any information about an identified or identifiable natural person (name, ID card number, email, IP address, photograph...).
- **Special categories of data:** health, ethnic origin, religion, biometric data, sexual orientation... They have reinforced protection. In EduGest, a student's medical report would be a special category.
- **Controller:** whoever decides why and how the data is processed (the school). **Processor:** whoever processes it on the controller's behalf (the company that develops or hosts EduGest).

### 12.3 GDPR principles and how they are applied technically

| Principle (art. 5 GDPR) | What it means | How it is reflected in the database |
|---|---|---|
| Lawfulness, fairness and transparency | Process data on a legal basis and inform the data subject | Record the consent or the legal basis |
| Purpose limitation | Use data only for the purpose for which it was collected | Views and privileges according to the user profile (UD05) |
| **Data minimisation** | Collect only the data that is needed | Do not create columns "just in case" in the design (UD02) |
| Accuracy | Keep data correct and up to date | `CHECK` constraints, validations and update processes |
| Storage limitation | Do not keep data longer than necessary | Periodic deletion or anonymisation procedures (UD08) |
| Integrity and confidentiality | Protect data against unauthorised access and loss | Users, roles, encryption, backups, auditing |
| Accountability | Be able to prove compliance | Design documentation, access logs |

**Data protection by design and by default** (art. 25 GDPR): privacy is considered **from the first diagram**, not added at the end. Some techniques are **pseudonymisation** (replacing the ID card number with an internal identifier, as `student_id` does in EduGest), encryption of sensitive columns and separating sensitive data into tables with restricted access (vertical fragmentation).

### 12.4 Rights of data subjects

The system must make it possible to deal with the rights of **access**, **rectification**, **erasure** ("right to be forgotten"), **restriction of processing**, **portability** and **objection**. In practice, this means the database must be able to locate, export, correct and delete all of a person's data.

> [!CAUTION]
> A **personal data breach** (loss, theft or unauthorised access to personal data) must be notified to the supervisory authority (the AEPD in Spain) within **72 hours** of becoming aware of it, unless it is unlikely to pose a risk to people. A database server exposed to the Internet without a password is one of the most common causes of these breaches.

---

{{< tarjetas titulo="Review the UD01 terms" >}}
- t: "Data"
  d: "Symbolic representation of a fact, without context."
- t: "Information"
  d: "Processed data with context that supports decisions."
- t: "DBMS"
  d: "Software that manages the storage, access, security and integrity of data."
- t: "Logical independence"
  d: "Changing the conceptual schema without modifying the applications (external views)."
- t: "Physical independence"
  d: "Changing how data is stored without altering the conceptual schema."
- t: "Transaction"
  d: "A set of operations run as a single unit: all or nothing."
- t: "Fragmentation"
  d: "Spreading the data of a distributed database across several nodes."
{{< /tarjetas >}}

## 13. Summary and conclusions

- **DBMSs** successfully replaced traditional management with separate files by removing uncontrolled redundancy, guaranteeing consistency and decoupling the physical structure from the application code.
- File access methods have evolved from strictly **sequential** reading to **direct access** by computing the offset ($Position = N \times L$) and **indexed files** structured with B-trees.
- The **three-level ANSI/SPARC architecture** establishes logical and physical data independence and lets storage evolve without breaking existing applications.
- Data integrity is based on the **primary key (PK)**, **foreign key (FK)** and **domain constraint** rules.
- **ACID transactions** are the safeguard against concurrency anomalies and power failures in critical systems.
- DBMSs are **classified** by data model, number of users, location, architecture, licence, deployment and purpose. Choosing one is a technical and economic decision that has to be justified.
- **Distributed databases** provide availability and scalability at the cost of greater complexity. Data is spread with horizontal, vertical or mixed **fragmentation**, and copies are kept with **replication**.
- **Big Data** and **business intelligence** use large volumes of data to make decisions; analytical systems (OLAP) are designed differently from transactional ones (OLTP).
- The **GDPR** and the Spanish **LOPDGDD** require databases to be designed with data protection built in from the start: minimisation, access control, limited retention and security.

---

## 14. Worked exercises

### 1. Theory question: why a DBMS rather than files

**Question:** Explain two fundamental reasons why a banking application cannot store its data directly in flat `.dat` files.
{{% details title="Explained solution" %}}
1. *No concurrency control or transactions (ACID):* If two customers withdraw money from the same account at the same time using flat files, the *lost update* anomaly would occur. If the server loses power while writing, the file could be corrupted and there would be no way to `ROLLBACK`.
2. *No centralised integrity rules:* With flat files, the check that the balance cannot be negative has to be programmed by hand in every application. If a new program is written and this check is forgotten, the database is exposed to inconsistencies that are hard to fix.
{{% /details %}}

---

### 2. Practical exercise: computing the physical offset

**Task:** A random-access data file stores customer records with a fixed length of $180\text{ bytes}$ per record (indexed from record $0$).

- a) Compute the exact byte where record number 15 starts.
- b) Show the formula used and explain which technical requirement is essential for this calculation to be valid.

{{% details title="Step-by-step solution" %}}
- a) **Computing the offset:**
  $$Byte\_Position = N \times L$$
  $$Byte\_Position = 15 \times 180 = 2700\text{ bytes}$$
  *Record number 15 starts exactly at byte 2700 of the file.*

- b) **Technical requirement:** it is essential that **all the records in the file have exactly the same fixed length ($L = 180\text{ bytes}$)**. If even one record had a variable length, the formula would not work and the head would read corrupt bytes.
{{% /details %}}

---

### 3. Analysing independence in ANSI/SPARC

**Question:** If a database administrator (DBA) creates a new B-Tree index on the `email` column to speed up queries:

- Which level of the ANSI/SPARC architecture is modified?
- Do the `SELECT` statements of the web applications that query by email have to be rewritten? Which independence principle is met?

{{% details title="Explained solution" %}}
- The **internal level (physical schema)** is modified by adding a new access structure on disk.
- **No** SQL statement has to be rewritten. The queries stay exactly the same (`SELECT * FROM app_user WHERE email = ...`). The query optimiser will detect the new index automatically and use it. This demonstrates the principle of **physical data independence**.
{{% /details %}}

---

## 15. Self-assessment

Answer the questions and press the check button. Each answer includes an explanation.

{{< quiz >}}
- q: "An academy keeps its students in one spreadsheet and its invoices in another, and copies each student's name and address into every invoice. Which problem of file systems occurs **directly**?"
  options: ["Lack of physical independence", "Data redundancy and inconsistency", "Record locking", "Vertical fragmentation"]
  answer: 1
  explain: "Because the name and address are repeated in several files, a change of address means updating every copy. If one is forgotten, the data becomes **inconsistent**."
- q: "A DBA creates an index on the `email` column. The applications keep working without changes. Which property makes this possible?"
  options: ["Logical independence", "Atomicity", "Physical independence", "Location transparency"]
  answer: 2
  explain: "The index is a change at the **internal level** of the ANSI/SPARC architecture. The fact that the applications do not change shows physical independence."
- q: "Which DBMS module decides **how** a query is run, for example whether it uses an index or scans the whole table?"
  options: ["The transaction manager", "The query optimiser", "The data dictionary", "The backup manager"]
  answer: 1
  explain: "The **optimiser** generates several possible execution plans and chooses the one with the lowest estimated cost. You will study it in UD06."
- q: "A chain of clinics stores only that city's patients on the server in each city. Which policy is being applied?"
  options: ["Vertical fragmentation", "Full replication", "Horizontal fragmentation", "Normalisation"]
  answer: 2
  explain: "**Rows** are distributed according to a condition (the city). It is horizontal fragmentation. The complete table is rebuilt with the union of the fragments."
- q: "Which of these statements about distributed databases is correct?"
  options: ["The user must know which node each piece of data is on", "They remove the need for transactions", "They improve availability but complicate coordination between nodes", "They only exist in NoSQL databases"]
  answer: 2
  explain: "If a node fails, the others keep providing the service. In return, transactions and copies have to be coordinated between nodes. Thanks to location transparency, the user does not need to know where each piece of data is."
- q: "SQLite is integrated as a library inside the application and needs no server process. How is it classified by architecture?"
  options: ["Distributed DBMS", "Embedded DBMS", "Document DBMS", "OLAP data warehouse"]
  answer: 1
  explain: "An **embedded** DBMS runs inside the application's process. It is common in mobile and desktop applications."
- q: "A dashboard shows the trend in enrolments per programme over the last ten years. What type of system does it correspond to?"
  options: ["OLTP", "OLAP / business intelligence", "Key-value", "Sequential file"]
  answer: 1
  explain: "It analyses aggregated **historical** data to make decisions: it is an analytical (OLAP) use, typical of business intelligence."
- q: "Under the GDPR, the school decides why and how student data is processed. Which role is this?"
  options: ["Processor", "Data protection officer", "Controller", "Supervisory authority"]
  answer: 2
  explain: "The **controller** decides the purposes and means of processing. The company that develops or hosts the application would be the **processor**."
- q: "While designing the student table, someone suggests adding religion, weight and height \"in case they are needed one day\". Which GDPR principle does this break?"
  options: ["Data minimisation", "Portability", "Accuracy", "Durability"]
  answer: 0
  explain: "Only the data **needed** for the purpose should be collected. Besides, religion is a special category of data with reinforced protection."
- q: "What is the maximum time to notify the supervisory authority of a personal data breach that poses a risk to people?"
  options: ["24 hours", "72 hours", "15 days", "It does not have to be notified"]
  answer: 1
  explain: "Article 33 of the GDPR sets a maximum of **72 hours** from when the controller becomes aware of the breach."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can restart and repeat them as many times as you like.

#### Test A · Basic concepts

{{< quiz >}}
- q: "What is the main problem with storing an organisation's information in separate files per application?"
  options: ["Files always take up more space than a database", "Redundancy and inconsistency: the same data is repeated and may differ between files", "Numbers cannot be stored", "They only allow one user"]
  answer: 1
  explain: "Each application keeps its own copy of the data, so it is repeated and, when one copy is updated, the others become out of date. It is one of the reasons DBMSs were created."
- q: "What is the difference between **data** and **information**?"
  options: ["None, they are synonyms", "Data is a value without context; information is data interpreted in a useful context", "Information is always numeric", "Data only exists in digital form"]
  answer: 1
  explain: "\"38.5\" is data; \"the patient's temperature is 38.5 °C\" is information, because it means something to the reader."
- q: "A **database** is…"
  options: ["The program that manages the data", "An organised set of related data stored in a structured way", "A spreadsheet with several tabs", "A server with a lot of disk"]
  answer: 1
  explain: "The program that manages it is the DBMS. A database and a DBMS are different things: the data and the software that administers it."
- q: "Which of these functions does **not** belong to a DBMS?"
  options: ["Controlling concurrent access", "Guaranteeing data integrity", "Designing the graphical interface of the business application", "Making backups and recovering"]
  answer: 2
  explain: "The application interface is built by the development team. The DBMS provides storage, querying, security, integrity, concurrency and recovery."
- q: "What is **data independence**?"
  options: ["Data does not depend on any user", "Being able to change the storage structure without having to modify the applications that use it", "Each table lives on a different server", "Data does not need keys"]
  answer: 1
  explain: "Thanks to the levels of abstraction (external, conceptual and internal), physical storage can be reorganised without rewriting the programs."
- q: "The level of the ANSI/SPARC architecture that describes **what data there is and how it is related**, without storage details, is the…"
  options: ["Internal level", "Conceptual level", "External level", "Physical level"]
  answer: 1
  explain: "The conceptual level describes the logical structure of the whole database; the external level, each user's views; the internal level, the storage."
{{< /quiz >}}

#### Test B · Cases and decisions

{{< quiz >}}
- q: "A shop keeps its sales in a spreadsheet that five employees edit at the same time, and sometimes they overwrite each other's changes. Which DBMS feature would best solve the problem?"
  options: ["Concurrency control and transactions", "A higher-resolution monitor", "More RAM in each computer", "Changing the format to PDF"]
  answer: 0
  explain: "Locks and transactions let several users modify data at the same time without losing changes."
- q: "Which role creates users, grants privileges and makes backups?"
  options: ["End user", "Application programmer", "Database administrator (DBA)", "Business analyst"]
  answer: 2
  explain: "The DBA is responsible for the administration, security and availability of the system."
- q: "A messaging application needs to store millions of messages with a flexible schema and scale horizontally. Which kind of DBMS fits best *a priori*?"
  options: ["Always a relational one", "A NoSQL one, weighing up the specific case", "A text file", "A spreadsheet"]
  answer: 1
  explain: "NoSQL systems stand out with flexible schemas and large distributed volumes, but the decision depends on the requirements (consistency, queries, relationships)."
- q: "In a **distributed** database, horizontal fragmentation consists of…"
  options: ["Splitting a table by columns", "Splitting a table by rows and putting each part on a node", "Copying the whole table to every node", "Encrypting the table"]
  answer: 1
  explain: "Horizontal fragmentation spreads rows (for example, by province); vertical spreads columns; replication copies."
- q: "A clinic stores its patients' health data. Which data protection law must it bear in mind in the EU?"
  options: ["Only the Civil Code", "The General Data Protection Regulation (GDPR) and, in Spain, the LOPDGDD", "None, the data is internal", "Intellectual property law"]
  answer: 1
  explain: "Health data is a special category: it requires a legal basis, reinforced security measures and respect for the rights of the people concerned."
- q: "What best describes **Big Data**?"
  options: ["A database of more than 1 GB", "Data of great volume, velocity and variety that needs specific techniques to process", "Any relational database", "A type of index"]
  answer: 1
  explain: "The classic \"Vs\" (volume, velocity, variety…) characterise Big Data; business intelligence aims to extract value from that data."
{{< /quiz >}}

## References

- Silberschatz, A., Korth, H. F. and Sudarshan, S. *Database System Concepts*. McGraw-Hill.
- [Regulation (EU) 2016/679 (GDPR)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679).
- [Organic Law 3/2018 (LOPDGDD, in Spanish)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673).
- [Spanish Data Protection Agency (AEPD)](https://www.aepd.es/).
