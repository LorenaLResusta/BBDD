---
title: "NoSQL databases"
weight: 1
bookToc: true
---

# UD09 · Non-relational databases (NoSQL)

## Unit summary

For nine units you have worked with a single data model: the **relational** model. You have learnt to analyse requirements, draw an entity/relationship diagram, normalise, create tables with constraints, query, modify data inside transactions and program the server itself. This last unit does not come to dismantle any of that: it comes to **widen the map**. There are families of database management systems that deliberately give up some guarantees of the relational model in order to obtain other things (flexible schema, horizontal scaling, very low latency), and a professional must know **when that trade-off is worth it**.

The term **NoSQL** groups those systems together. We will study the four big families (key-value, document, column-family and graph) and work in depth with a **document** database, **MongoDB Community Server 8.0**, because it is the type closest to what you already know and the most widespread in application development. To make the comparison fair we will use the **same data** as always: a document version of EduGest with the 32 student records of the 2025-26 academic year, so that each MongoDB query can be placed next to its Oracle equivalent and compared result by result.

The common thread of the unit is not `mongosh` syntax but the **selection criteria**. In the curriculum, RA7 asks you to characterise these databases, evaluate their types, identify their elements and manage information with the DBMS tools; in professional practice, what you will be asked to do is justify an architecture decision. That is why the unit ends with three reasoned cases and with a conclusion worth stating now: **for the academic management of a school, the relational model is still the right choice**. Knowing exactly why is the goal of this unit.

It links with **UD01** (data models, distributed databases, Big Data and data protection), with **UD03** and **UD04** (the relational model and normalisation, which will now serve as a contrast), with **UD06** (the reports we will rewrite with the aggregation *pipeline*) and with **UD07** (transactions and ACID properties, which are discussed here in a distributed environment).

{{< ra "RA7:a,b,c,d,e" "RA1:b" >}}

### Learning objectives

By the end of this unit you will be able to:

- Characterise non-relational databases and explain which problems led to their appearance.
- Distinguish ACID properties from BASE properties and reason about the CAP theorem on a specific case.
- Evaluate the four main types of NoSQL databases and identify suitable use cases for each one.
- Identify the elements of a document database: database, collection, document, field, BSON types and `_id`.
- Use `mongosh` and MongoDB Compass to manage the stored information.
- Perform CRUD operations and queries on subdocuments and arrays, stating their SQL equivalent.
- Build aggregation pipelines and compare them with the SQL query that produces the same report.
- Design a document model, deciding with justification what information is embedded and what is referenced.
- Declare schema validators and indexes, and check their effect.
- Choose between the relational model and NoSQL using technical criteria, not fashions.

### Schedule

The unit takes **2 classroom hours** (1 of theory and 1 of practice). It is a **minimal** unit about professional judgement: knowing **when** to choose each model matters more than memorising `mongosh` syntax. The rest of the content is independent work.

{{< sesiones unidad="UD09" horas="2" >}}
items:
  - {h: 1, tipo: T, t: "NoSQL, BASE and CAP, database types, MongoDB and CRUD", ref: "§1 to §5 · SQL ↔ MongoDB translator"}
  - {h: 1, tipo: P, t: "Setting up MongoDB and CRUD on the student records", ref: "Practicals 9.1 and 9.2"}
autonomo:
  - "Theory §6 to §14 (subdocuments, aggregations, modelling, indexes, security and SQL versus NoSQL)"
  - "Practicals 9.3 to 9.7"
  - "EduGest project · UD09 (the document-based student record)"
{{< /sesiones >}}

> [!IMPORTANT]
> Study this unit **in parallel**: every time a `mongosh` command appears, cover the right-hand column and write the equivalent SQL statement yourself. If you cannot translate it, you have not understood the command. And when an operation has **no** direct equivalent (in either direction), write down why: that is where the real difference between the two models lies, and that is where an architecture is decided.

---

{{< sesion n="1" h="1" tipo="t" >}}NoSQL, BASE and CAP, types and elements of MongoDB{{< /sesion >}}

## 1. What NoSQL databases are

### 1.1 The problem they came to solve

The relational model was designed in the early 1970s for a specific scenario: a moderate volume of data, a known and stable structure, a powerful server and the absolute need for the data to be correct. In that scenario it is still unbeatable.

From the second half of the 2000s, some companies found themselves in different scenarios:

1. **Volume and velocity.** A portal with millions of simultaneous users generates more writes than a single server can handle, however big it is.
2. **Schema variability.** In an e-commerce catalogue, a laptop and a mouse do not share features. Modelling this with tables forces you to have one table per product type, an *entity-attribute-value* table or dozens of columns that are almost always null.
3. **Semi-structured data.** JSON documents coming from APIs, activity logs, device messages: tree-shaped information that has to be cut up into several tables to store it and reassembled with `JOIN` to read it.
4. **Horizontal scaling.** It is cheaper and more fault-tolerant to spread the data across twenty modest machines than to buy one machine twenty times more powerful.
5. **Agile development.** If the schema changes every two weeks, every change means an `ALTER TABLE` and a migration coordinated with the application deployment.

> [!NOTE]
> Notice that **none** of those five problems appears in EduGest. A school's enrolment has a small volume, a stable schema set by regulations, complex relationships and the highest demand for integrity. Being clear about this from the start avoids the wrong conclusion that NoSQL is "the modern version" of databases.

### 1.2 What "NoSQL" really means

The name is unfortunate and has a historical origin: it was used as the label for a technical meetup in 2009. Today it is read as **"Not only SQL"**, and it is worth being precise about what it states and what it does not:

| What it does **not** mean | What it **usually** implies |
|---|---|
| That there is no query language | That the language is not standard SQL but specific to the product (and sometimes very similar: Cypher, CQL, the MongoDB *pipeline*) |
| That there is no schema | That the schema is **not imposed by the DBMS by default**: it is imposed by the application, or by a validator declared separately |
| That there are no transactions or integrity | That the guarantees are configurable and usually cover a single document or aggregate, not several collections |
| That it replaces the relational model | That it **coexists** with it: the normal situation in a company is to have both (*polyglot persistence*, §11.4) |

> [!IMPORTANT]
> A NoSQL database is not a database "without rules". It is a database in which **the rules move somewhere else**: from the declarative schema of the DBMS to the application code or to an explicit validator. That move has a cost that must be decided consciously.

### 1.3 Flexible schema versus rigid schema

In Oracle, the structure is declared before anything is stored: {{< sgbd "Oracle 26ai" >}}

```sql
-- The columns, types and constraints have to be decided now
CREATE TABLE student (
    student_id   NUMBER(6)    PRIMARY KEY,
    student_number CHAR(8)    NOT NULL,
    name         VARCHAR2(40) NOT NULL,
    birth_date   DATE         NOT NULL
);
-- An INSERT without birth_date fails: ORA-01400
```

In MongoDB, the collection is created when the first document is written and **each document can have different fields**: {{< sgbd "MongoDB 8.0" >}}

```javascript
// Two documents in the same collection, with a different shape
db.student_records.insertOne({ _id: 1, studentNumber: "10450037", name: "Adrián", idCard: "55568986C" })
db.student_records.insertOne({ _id: 5, studentNumber: "10450185", name: "Andrea" })   // no idCard: accepted
```

This flexibility solves problem 2 of the previous section, but it has immediate consequences:

- A query may return documents that lack the field you expected. In Oracle the field would be present with the value `NULL`; in MongoDB **it is not there**, and that is queried differently (`$exists`, §5.2).
- Nothing prevents storing `mark: "siete"` in one document and `mark: 7` in another. The comparison `mark: { $gte: 5 }` will ignore the first one, because MongoDB compares **by type** before comparing by value.
- The schema still exists: it lives in the programmer's head and in the code. If it is not written down somewhere (§9), it degrades as soon as the team changes.

> [!WARNING]
> "Flexible schema" does not mean "no schema". In a serious project, a MongoDB collection has a **`$jsonSchema` validator** (§9.1), just as a table has constraints. The difference is that in MongoDB it is **optional**, and that is why the team has to agree on it.

### 1.4 Denormalisation as a design decision

In UD04 you learnt to remove redundancy because it causes **anomalies**: the same data stored in two places ends up being different in the two places. That conclusion was correct **for the relational model**, where reassembling the information with `JOIN` is cheap.

In a distributed system the situation changes: a `JOIN` between tables spread across different machines requires network traffic and coordination. That is why document modelling deliberately **embeds** (duplicates) information, so that what is read together is stored together and each read touches a single document and a single machine.

| | Normalised relational model | Denormalised document model |
|---|---|---|
| The module name "Bases de datos" | It is stored **once** in `MODULE` | It is repeated in **every** enrolment of every student record |
| Fixing a typo in that name | An `UPDATE` of one row | An `updateMany` that goes through the whole collection |
| Reading a student's complete record | `JOIN` of three or four tables | One read of one document |
| Risk of inconsistency | The DBMS removes it | It has to be prevented from the application |

> [!TIP]
> The question that decides duplication is: **does this data change or is it practically immutable?** The name of a module published in the BOE (Spain's Official State Gazette) will not change during the year: duplicating it is safe. A group's tutor can change: duplicating it in 30 student records is a problem waiting to happen.

### 1.5 Scaling, replication and partitioning

| Strategy | What it consists of | Limit |
|---|---|---|
| **Vertical scaling** (*scale up*) | Adding more CPU, more memory or faster disks to the **same** server | There is a physical ceiling and the price grows faster than the power; there is still a single point of failure |
| **Horizontal scaling** (*scale out*) | Spreading load and data across **more** servers (nodes) | It requires coordination between nodes; the problems of §2 appear |

Two mechanisms that you already saw in UD01 under other names are built on horizontal scaling:

- **Replication** (*replica set* in MongoDB): several nodes store **a complete copy** of the data. One is the **primary** and receives the writes; the **secondaries** replicate them. It improves availability (if the primary fails, another one is elected) and allows reads to be spread.
- **Partitioning** (*sharding*): the data is **distributed** among several replica sets according to a **partition key** (*shard key*). It is the horizontal fragmentation of UD01. It allows growth with no theoretical limit, but choosing the key badly concentrates the load on a single node.

```mermaid
flowchart LR
    APP[Application] --> R[Router]
    R --> S1[(Shard A<br/>Student no. 10450000-10450999)]
    R --> S2[(Shard B<br/>Student no. 10451000-10451999)]
    S1 --> S1a[(Replica)]
    S1 --> S1b[(Replica)]
    S2 --> S2a[(Replica)]
    S2 --> S2b[(Replica)]
```

> [!NOTE]
> Oracle also scales horizontally (Oracle RAC, *Oracle Globally Distributed Database*). The difference is not that "SQL doesn't scale", but the **cost and complexity** of doing it while keeping all the transactional guarantees between nodes.

### 1.6 What you gain and what you lose

| You gain | You lose |
|---|---|
| Flexible schema: the model evolves without costly migrations | **Declarative** referential integrity: there is no `FOREIGN KEY` between collections |
| Reading a complete aggregate in a single operation | Natural, cheap joins (`JOIN`) between any pair of entities |
| Simple horizontal scaling and fault tolerance | Unforeseen *ad hoc* queries: the model is optimised for the access paths it was designed for |
| A data model very close to the application objects | Automatic normalisation against update anomalies |
| Very low latency for key-based access | Maturity and standardisation: SQL is an ISO standard; each NoSQL product has its own language |
| A good fit for semi-structured or hierarchical data | Less uniform reporting, auditing and administration tools |

{{% details title="What about “unstructured” data?" %}}
You often read that NoSQL is for "unstructured data". The vocabulary needs some nuance:

- **Structured:** fits into rows and columns of known types (EduGest's enrolment).
- **Semi-structured:** has a structure, but a variable and self-describing one (JSON, XML). It is the natural territory of the document model.
- **Unstructured:** images, audio, video, free text. No database *interprets* them: they are stored as binaries (or in an object store) and what is indexed is their **metadata**, which is again structured or semi-structured.

A document database works mainly with **semi-structured** data.
{{% /details %}}

---

{{% curiosidad titulo="The term “NoSQL” is older than MongoDB" %}}
Carlo Strozzi used it in 1998 for a lightweight relational database that did not use SQL. The current meaning was born in 2009, at a meetup in San Francisco organised by Johan Oskarsson about distributed non-relational databases.
{{% /curiosidad %}}

## 2. Distributed transactions: BASE and the CAP theorem

### 2.1 Reminder: ACID

In UD07 you defined a transaction as a unit of work that meets four properties: **A**tomicity (all or nothing), **C**onsistency (it moves from one valid state to another valid state), **I**solation (concurrent transactions do not interfere with each other) and **D**urability (what is committed survives a crash). Oracle guarantees them on a server without you having to ask.

Maintaining ACID **across several machines** is much more expensive: each commit requires all the nodes involved to agree (consensus protocols or two-phase commit), which adds latency and, if a node does not respond, blocks the operation.

### 2.2 BASE: the pragmatic alternative

As opposed to ACID, part of the NoSQL world adopted a deliberately weaker set of properties, summarised in the acronym **BASE**:

| Property | Meaning | What it implies |
|---|---|---|
| **B**asically **A**vailable | Basically available | The system always responds, even if the answer is not the most recent or is incomplete |
| **S**oft state | Soft state | The state of a node can change with no new writes, just because replication arrives |
| **E**ventual consistency | Eventual consistency | If writes stop arriving, all nodes **will end up** agreeing; in the meantime, they may disagree |

The classic example is a "like" counter: if for two seconds one user sees 1,034 and another sees 1,035, there is no consequence at all. The classic counter-example is a mark in an official grade report: two teachers seeing different marks for the same student is unacceptable.

### 2.3 The CAP theorem

Formulated by Eric Brewer and later formally proved, the **CAP theorem** states that a distributed system cannot guarantee the following three properties at the same time:

- **C**onsistency: every read returns the most recent write.
- **A**vailability: every request receives a non-error response.
- **P**artition tolerance: the system keeps working even if messages between nodes are lost.

**A concrete example.** Imagine EduGest replicated across two sites, Alicante and Elche, and the fibre between them is cut. A teacher in Elche tries to save a student's mark:

```mermaid
flowchart LR
    PA[Alicante school office] --> A[(Alicante node)]
    PE[Teacher in Elche] --> B[(Elche node)]
    A -. network cut .- B
```

The Elche node can only do two things:

1. **Accept** the write and propagate it when the network comes back. The system remains **available** (A), but during the outage Alicante reads an out-of-date mark: **consistency** has been sacrificed.
2. **Reject** the write ("I cannot guarantee this is consistent, try again later"). **Consistency** (C) is kept at the expense of **availability**.

> [!IMPORTANT]
> Since network partitions **happen** in a distributed system and cannot be avoided, the **P** is not optional. The real design choice is between **C and A during the partition**. Systems that prioritise C are called CP (MongoDB with its default configuration, HBase); those that prioritise A are called AP (Cassandra, DynamoDB with eventually consistent reads). A relational DBMS on a single server **is not covered by the theorem**: without several nodes there are no partitions.

### 2.4 What eventual consistency implies for an application

If the system is eventually consistent, the application must assume that:

- It may **read what it has just written... or not**. A user saves their profile, the next screen reads from a node that does not have it yet and it looks as if the change has been lost. This is mitigated by directing reads to the primary node (*read your own writes*).
- Two simultaneous writes on different nodes can **conflict**, and someone has to resolve it: the last one wins, both versions are kept, they are merged by business rules...
- Checks such as "do not allow two enrolments of the same student in the same module" **cannot be delegated** to a global `UNIQUE` constraint without coordination between nodes.

### 2.5 An essential nuance: NoSQL does not mean "without ACID"

The contrast "relational = ACID, NoSQL = BASE" was reasonable around 2010 and is **inaccurate** today:

- **MongoDB has supported multi-document ACID transactions since version 4.0** (2018) on replica sets, and since 4.2 also on sharded clusters. In 8.0 they are a normal feature of the product.
- Moreover, and this is older and more important day to day, **every write operation on a single document is atomic**, including the subdocuments and arrays it contains. Many of the transactions that span several tables in the relational model disappear if the information that changes together is in the same document.
- In the other direction, Oracle 23ai and 26ai include a `JSON` data type, indexes on JSON and **JSON-relational duality views**, with which the same relational data is read and modified as documents. The boundary is increasingly blurred.

```javascript
// Multi-document transaction in mongosh (MongoDB 8.0)
const s = db.getMongo().startSession()
s.startTransaction()
try {
  const sr = s.getDatabase("edugest").student_records
  sr.updateOne({ _id: 1 }, { $push: { enrolments: { module: { code: "0486" }, academicYear: "2026-27" } } })
  sr.updateOne({ _id: 1 }, { $inc: { enrolledCredits: 12 } })
  s.commitTransaction()
} catch (e) {
  s.abortTransaction()
  print("Aborted: " + e.message)
} finally {
  s.endSession()
}
```

> [!TIP]
> If, when designing in MongoDB, you need multi-document transactions **often**, it is usually a sign that the document model is not well designed (or that the problem is relational). Use them as a safety net, not as an everyday tool: they have a cost and time limits.

{{< quiz >}}
- q: "During a network outage between two nodes, an **AP** system decides to…"
  options: ["Reject writes until coordination is recovered", "Accept writes and reconcile later, even if some reads are out of date", "Replicate the data synchronously to all nodes", "Stop completely until the administrator steps in"]
  answer: 1
  explain: "An AP system prioritises availability: it always responds and accepts eventual consistency. The first option describes a CP system, which is what MongoDB does with its default configuration."
- q: "Is it correct to say that \"MongoDB has no transactions\"?"
  options: ["Yes: no NoSQL database can be ACID", "No: since version 4.0 it supports multi-document ACID transactions, and writing a single document has always been atomic", "Yes, unless relational mode is enabled", "No, but they only work on a single collection"]
  answer: 1
  explain: "Per-document atomicity has existed from the start and multi-document transactions have been available since 4.0 (4.2 on sharded clusters). The statement \"NoSQL = no ACID\" is out of date."
{{< /quiz >}}

---

{{% curiosidad titulo="The CAP theorem, from conjecture to theorem" %}}
Eric Brewer put it forward as a conjecture in 2000 and Seth Gilbert and Nancy Lynch proved it in 2002: a distributed system cannot guarantee consistency, availability and partition tolerance at the same time.
{{% /curiosidad %}}

## 3. Types of NoSQL databases

### 3.1 Key-value

**Structure.** A giant, distributed *hash* table: a unique **key** and a **value** that is opaque to the DBMS (a string, a number, a binary or a simple structure). Access by key is practically instantaneous; without the key, there is no efficient way to search.

**Reference product:** **Valkey** (open-source fork of Redis, used in practical 9.6), Redis, Amazon DynamoDB, etcd.

```text
SET  session:abc123 "student_id=1;role=ALUMNO"
EXPIRE session:abc123 1800       # automatic expiry in 30 minutes
INCR visits:portal               # atomic increment
```

**Real use cases:** user sessions of the virtual school office (with automatic expiry); a cache for the heaviest Oracle queries, so they are not repeated; counters and rate limiters; job queues.

**Limits:** you cannot query by the content of the value ("give me all the students in 1DAM" is impossible unless that list has been stored as another key); there are no relationships or reports; most of these systems keep the data in memory, with optional persistence, so they are not the main store for information that must not be lost.

### 3.2 Document

**Structure.** Collections of self-describing **documents** in JSON format (BSON in MongoDB), with nested fields and arrays. It supports queries on any field, secondary indexes and aggregations.

**Reference product:** **MongoDB** (the one we will use), CouchDB, Amazon DocumentDB, Elasticsearch (search-oriented).

**Real use cases:** product catalogues with variable features (practical 9.5); records, histories and editorial content where each entry has different sections; user profiles and application settings.

**Limits:** no declarative referential integrity between collections; queries that cross many collections are awkward and slower than a well-indexed `JOIN`; a document has a **16 MB limit**, which rules out embedding collections that grow without end (such as a product's reviews).

### 3.3 Column-family (wide-column)

**Structure.** Rows identified by a **partition key** that are grouped into *column families*; each row can have different columns and storage is column-oriented, which compresses very well and allows a huge range of a single column to be read with very little input/output. Writes are appended at the end (*append*), so they are very fast.

**Reference product:** **Apache Cassandra**, HBase, ScyllaDB; in analytics, pure columnar databases such as ClickHouse.

**Real use cases:** time series and telemetry (CO₂ sensors in the classrooms measuring every 30 seconds, practical 9.7); large-scale activity and audit logs; messaging systems with massive writes.

**Limits:** the model is designed **from the queries** that will be run, and querying by an unforeseen criterion may be unfeasible; there is no `JOIN`; aggregates and uniqueness are handled with great care.

### 3.4 Graph

**Structure.** **Nodes** (entities) and **edges** (relationships), both with properties. The relationship is a first-class element, not a foreign key: traversing "friends of my friends" does not multiply the cost the way a chain of `JOIN`s would.

**Reference product:** **Neo4j** (with the Cypher language, practical 9.6), ArangoDB, Amazon Neptune.

```text
MATCH (a:Student {name:'Adrián'})-[:ENROLLED_IN]->(m)<-[:ENROLLED_IN]-(c:Student)
RETURN DISTINCT c.name
```

**Real use cases:** social networks and recommendations ("people who studied the same as you chose…"); route calculation and logistics; fraud detection through relationship patterns; analysis of dependencies and permission trees.

**Limits:** a poor fit for massive aggregations over all the data or for tabular reports; horizontal scaling is harder, because splitting a graph breaks precisely the edges you want to traverse.

### 3.5 Summary table

| Type | Data unit | Queried by | Product | Shines at | Struggles with |
|---|---|---|---|---|---|
| **Key-value** | Key → value pair | The key, and little else | Valkey / Redis | Cache, sessions, counters | Any search by content |
| **Document** | JSON/BSON document | Any field, with indexes | MongoDB | Self-contained aggregates, variable schemas | Crossing many collections |
| **Column-family** | Wide row per partition key | Partition key and ranges of the clustering key | Cassandra | Massive writes, time series | Unforeseen queries, `JOIN` |
| **Graph** | Node and edge | Traversals from a node | Neo4j | Deep and variable relationships | Aggregated reports, horizontal scaling |
| *(reference)* **Relational** | Table row | Any column, with SQL | Oracle 26ai | Integrity, *ad hoc* queries, reports | Highly variable schemas, extreme scaling |

### 3.6 The same data in the five models

To see the difference, let us take a real piece of EduGest data: **Adrián Ferri Baeza (student number 10450037) is enrolled in 0484 Bases de datos with a 4.75 and in 0485 Programación with a 7.25**.

**Relational** (what you already have in Oracle): the data lives in three tables and is reassembled with `JOIN`.

| STUDENT | | | ENROLMENT | | |
|---|---|---|---|---|---|
| STUDENT_ID | STUDENT_NUMBER | NAME | STUDENT_ID | MODULE_ID | FINAL_MARK |
| 1 | 10450037 | Adrián | 1 | 2 | 4.75 |
| | | | 1 | 3 | 7.25 |

**Document:** a single self-contained document.

```javascript
{ _id: 1, studentNumber: "10450037", name: "Adrián",
  enrolments: [ { module: "0484", mark: 4.75 }, { module: "0485", mark: 7.25 } ] }
```

**Key-value:** one key for each piece of data you want to retrieve.

```text
student:1:name           -> "Adrián"
student:1:mark:0484      -> "4.75"
student:1:mark:0485      -> "7.25"
```

**Column-family:** a wide row, with the student as partition key and the module as clustering key.

| partition key | 0484 | 0485 |
|---|---|---|
| student#1 | mark=4.75 | mark=7.25 |

**Graph:** two nodes and an edge with properties for each enrolment.

```text
(Student {studentNumber:'10450037'})-[:ENROLLED_IN {mark:4.75}]->(Module {code:'0484'})
(Student {studentNumber:'10450037'})-[:ENROLLED_IN {mark:7.25}]->(Module {code:'0485'})
```

> [!IMPORTANT]
> The data is the same; what changes is **which question becomes cheap**. The relational model answers almost any question well. The document model instantly answers "give me this student's record". The key-value model only answers "give me this specific value". The column-family model answers "give me all this student's marks ordered by module". The graph model answers "which students share modules with this one". Choosing the model means choosing **which questions you want to be cheap**.

---

{{% curiosidad titulo="Why “Mongo”?" %}}
The name MongoDB comes from *humongous* ("enormous"), referring to its design for handling large volumes of data.
{{% /curiosidad %}}

## 4. MongoDB: elements and tools

### 4.1 The server and its client tools

| Component | What it is | Approximate equivalent in Oracle |
|---|---|---|
| **`mongod`** | The **server** process; listens on port **27017** by default | The database instance |
| **`mongosh`** | The official *shell*: a **JavaScript** interpreter with access to the database | SQL\*Plus / SQLcl |
| **MongoDB Compass** | Graphical tool: explore collections, analyse the real schema, build aggregations step by step, view execution plans | SQL Developer |
| **Database Tools** | Command-line utilities: `mongodump`, `mongorestore`, `mongoimport`, `mongoexport` | Data Pump, SQL\*Loader |
| **Drivers** | Official libraries for Java, Python, C#, Node.js… | JDBC / OCI |

Since `mongosh` is JavaScript, variables, loops and functions are valid in it, which is very handy for automation:

```javascript
// Scripting in mongosh: an example of using the client language
for (const g of ["1DAM", "1DAW", "1ASIR"]) {
  print(g + ": " + db.student_records.countDocuments({ "group.code": g }))
}
```

> [!NOTE]
> `mongosh` replaced the old `mongo` *shell* (removed in version 6.0). If you find notes or forum answers that use `mongo` as the command, they are older than 2021 and probably also use deprecated methods (§5).

### 4.2 Database, collection, document and field

The hierarchy of elements has four levels, and it maps almost term by term onto that of the relational model:

```mermaid
flowchart LR
    S[mongod server] --> D[(Database<br/>edugest)]
    D --> C1[Collection<br/>student_records]
    D --> C2[Collection<br/>teachers]
    D --> C3[Collection<br/>programmes]
    C1 --> DOC[Document<br/>one student record]
    DOC --> F[Fields<br/>studentNumber, name, enrolments…]
```

| Relational model | MongoDB | Important nuance |
|---|---|---|
| Database / schema | **Database** | In MongoDB the database is created when the first document is written |
| Table | **Collection** | The collection does not impose columns or types |
| Row (tuple) | **Document** | A document can contain arrays and other documents: it is not flat |
| Column (attribute) | **Field** | Each document has the fields it has; there are no "collection columns" |
| Primary key | **`_id`** field | Mandatory, unique, indexed and **immutable**; if you do not set it, the server generates it |
| Foreign key | Manual reference (`_id` of another document) | Declarative referential integrity **does not exist** |
| `JOIN` | `$lookup` or **embedded document** | The normal approach is to avoid the join by embedding the data |
| Index | Index | Same concept and usefulness as in UD05 and UD06 |
| View | View (`db.createView`) | Read-only, defined with an aggregation pipeline |

### 4.3 BSON and data types

Documents are written as JSON, but MongoDB stores them in **BSON** (*Binary JSON*), a binary encoding that adds **types** that JSON does not have and that allows the document to be traversed without parsing all of it.

| BSON type | How it is written in `mongosh` | Oracle equivalent | Be careful |
|---|---|---|---|
| `Double` | `7.25` | `NUMBER` / `BINARY_DOUBLE` | It is the default type for any number with decimals: floating point |
| `Int32` / `Int64` | `NumberInt(3)` / `NumberLong(…)` | `NUMBER(p)` | An integer literal such as `3` is stored as `Int32` from `mongosh` |
| `Decimal128` | `NumberDecimal("7.25")` | `NUMBER(p,s)` | **The right type for amounts and official marks**: exact decimal |
| `String` | `"Adrián"` | `VARCHAR2` | Always UTF-8 |
| `Boolean` | `true` / `false` | `BOOLEAN` (since 23ai) or `CHAR(1)` | |
| `Date` | `ISODate("2026-05-20")` | `DATE` / `TIMESTAMP` | Milliseconds since 1970 in UTC; do **not** store dates as text |
| `ObjectId` | `ObjectId("6710f1…")` | — | 12 bytes: timestamp + random + counter. Default value of `_id` |
| `Array` | `[1, 2, 3]` | No direct equivalent (child table) | The query operator is applied to **each** element |
| `Object` | `{ email: "…", phone: "…" }` | No direct equivalent (columns or child table) | Queried with dot notation |
| `Null` | `null` | `NULL` | **`null` and "missing field" are not the same thing** |

> [!WARNING]
> `{ mark: 7.25 }` is stored as double-precision floating point, just like an Oracle `BINARY_DOUBLE`: `0.1 + 0.2` does not give exactly `0.3`. For marks, amounts or any value that is added up and compared for equality, use `NumberDecimal("7.25")`, which is the equivalent of EduGest's `NUMBER(4,2)`. With 32 student records you will not notice; in an accounting system, you will.

#### The `_id` field

- It is the document's **primary key**. If it is not given, the server generates an `ObjectId`.
- It always has a unique index that **cannot be dropped**.
- It is **immutable**: it cannot be changed with `$set`; you would have to delete the document and insert it again.
- It can be of any scalar type. In the document version of EduGest we use `_id: 1 … 32`, **the same values as `student_id`** in Oracle, so that the two systems can be compared row against document.

### 4.4 First commands

```javascript
show dbs                          // databases with data (empty ones do not appear)
use edugest                       // selects the database; creates it if it does not exist
db                                // shows the active database
show collections                  // collections in the active database
db.getCollectionNames()           // the same, as a JavaScript array
db.stats()                        // size, number of collections, objects and indexes
db.student_records.countDocuments()   // 32
db.student_records.getIndexes()       // only the _id index, created automatically
```

```text
edugest> show collections
programmes
student_records
teachers
edugest> db.student_records.countDocuments()
32
```

> [!TIP]
> `use edugest` **does not create anything**: the database and the collection appear with the first write. That is why a typo (`use edugets`) does not give an error and the data ends up in a new database. Always check with `db` before inserting, and with `show dbs` afterwards.

In MongoDB 8.0, `db.collection.stats()` is still available in `mongosh`, but the recommended way to obtain a collection's statistics is the `$collStats` aggregation stage:

```javascript
db.student_records.aggregate([ { $collStats: { storageStats: {} } } ])
```

### 4.5 Naming conventions

There is no official rule, but the ecosystem follows very stable conventions that are worth respecting:

| Element | Convention | Example | Remarks |
|---|---|---|---|
| Database | lower case, no spaces | `edugest` | Maximum 63 characters; case-sensitive |
| Collection | **plural**, lower case | `student_records` | Avoid `$` and names starting with `system.` |
| Field | `camelCase` | `birthDate` | Avoid dots and a leading `$`: they complicate query paths |
| Reference to another document | name + `Id` | `programmeId` | This shows it is a reference, not embedded data |

> [!NOTE]
> In Oracle, identifiers are **not** case-sensitive (`STUDENT` and `student` are the same table); in MongoDB **they are**: `Student_records` and `student_records` would be two different collections, and `db.student_records.find({ Name: "Adrián" })` returns nothing if the field is called `name`. It is one of the most frequent causes of "my query returns nothing".

### 4.6 EduGest's `student_records` collection

The whole unit works on the document version of EduGest loaded by the script {{< recurso "nosql/en/edugest_mongo_en.js" >}}: three collections (`student_records`, `teachers` and `programmes`) obtained from the same Oracle tables. This is the complete document of student 1: {{< sgbd "MongoDB 8.0" >}}

```javascript
db.student_records.findOne({ _id: 1 })
```

```javascript
{
  _id: 1,
  studentNumber: '10450037',
  idCard: '55568986C',
  name: 'Adrián',
  surnames: 'Ferri Baeza',
  birthDate: ISODate('2006-10-18T00:00:00.000Z'),
  town: 'Alicante',
  contact: { email: 'adrianferri1@alu.edugest.es', phone: '610608088' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.75,
      module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75,
      module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25,
      module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 },
      absences: [ { date: ISODate('2026-02-04'), hours: 3, justified: true },
                  { date: ISODate('2026-03-19'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.75,
      module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 },
      absences: [ { date: ISODate('2026-05-08'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.75,
      module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información',
                programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
}
```

Three decisions in this load are worth understanding from the start, because they explain many results:

1. **Missing values are not stored.** The export uses `ABSENT ON NULL`, so a student with no ID card **has no** `idCard` field (this happens in 4 of the 32 records), a student with no group has no `group` (3 records) and an ungraded enrolment has no `mark` (6 enrolments). There is no `null`: there is absence.
2. **The `enrolments` array is always present**, even when empty (`[]`): students 30, 31 and 32 have no enrolments, just as in Oracle they have no rows in `ENROLMENT`.
3. **There are two fields with similar names and different meanings:** `enrolments[].academicYear` is the **academic year** (`'2025-26'`, the `ACADEMIC_YEAR` of the `ENROLMENT` table) and `enrolments[].module.programmeYear` is the **programme year** the module belongs to (1 or 2). Since a document has no table header to clarify the meaning, field names must be more explicit than column names.

#### SQL ↔ MongoDB translator

Before writing a single command, use the following lab. It works on a reduced collection of **6 student records** (students 1, 2, 9, 14, 21 and 25, with their real enrolments simplified) and, for each operation you choose, it shows three things at once: the `mongosh` command, the Oracle SQL query that would do the same and the result. The button at the end toggles between seeing Adrián's data as **two relational tables** or as **one document**.

Pay special attention to two operations: *"The array trap"* and *"Replacing the whole document"*. Both show behaviours that have no parallel in SQL and are a common source of errors.

{{< mongo-lab >}}

> [!WARNING]
> The lab is a **teaching simulation** written in JavaScript: it reproduces the behaviour and messages of MongoDB 8.0 on six documents, but it is not a server. The results of the unit and of the practicals are obtained by running the commands on the MongoDB you installed in practical 9.1.

{{< quiz >}}
- q: "Which of these statements about `_id` is correct?"
  options: ["It is optional and, if it is not given, the document has no primary key", "It is mandatory, unique, indexed and immutable; if it is not given, the server generates an `ObjectId`", "It must always be an `ObjectId`", "It can be modified with `$set` like any other field"]
  answer: 1
  explain: "`_id` is always the primary key, it has a unique index that cannot be dropped and it cannot be modified. It can be of any scalar type: in EduGest we use integers equal to `student_id`."
- q: "In the `student_records` collection, 4 documents have no `idCard` field. What would there be in Oracle?"
  options: ["The same 4 rows, without the ID_CARD column", "4 rows with `ID_CARD` set to `NULL`, because the column exists for all of them", "An error when loading the data", "4 rows with `ID_CARD` set to an empty string, which in Oracle is different from NULL"]
  answer: 1
  explain: "In the relational model the column is part of the table and an unknown value is represented with `NULL`. In the document model the field is simply not there, which forces you to query with `$exists` instead of `IS NULL`. (In Oracle the empty string **is** `NULL`, but here the data is simply missing.)"
{{< /quiz >}}

---

{{< sesion n="3" h="1" tipo="t" >}}CRUD operations, subdocuments, arrays and aggregations{{< /sesion >}}

## 5. CRUD operations

**CRUD** are the four basic operations on data: *Create*, *Read*, *Update*, *Delete*. In the relational model they are `INSERT`, `SELECT`, `UPDATE` and `DELETE`; in MongoDB, collection methods. The general table of equivalences is this:

| Operation | MongoDB 8.0 | Oracle 26ai |
|---|---|---|
| Create | `insertOne`, `insertMany` | `INSERT` |
| Read | `find`, `findOne`, `countDocuments`, `aggregate` | `SELECT` |
| Update | `updateOne`, `updateMany`, `replaceOne`, `findOneAndUpdate` | `UPDATE`, `MERGE` |
| Delete | `deleteOne`, `deleteMany` | `DELETE` |
| Empty / remove the structure | `db.col.drop()` | `TRUNCATE TABLE`, `DROP TABLE` |
| Commit | — (atomic per document) | `COMMIT` / `ROLLBACK` |

> [!CAUTION]
> The **`insert()`, `update()`, `remove()`, `save()` and `count()`** methods you will see in old tutorials are deprecated; `save()` no longer exists in `mongosh`. Do not use them: they do not distinguish between affecting one or many documents, which is precisely the most expensive mistake. Always use the methods with the `One` or `Many` suffix, so that **the command itself states how many documents it can touch**.

### 5.1 Create: insertOne and insertMany

**Purpose.** Add documents to a collection (creating it if it does not exist).

**Syntax.**

```javascript
db.<collection>.insertOne( <document> )
db.<collection>.insertMany( [ <document>, <document>, … ], { ordered: true } )
```

**Components.** The document is a JavaScript object; if it has no `_id`, the server adds an `ObjectId`. In `insertMany`, the `ordered: true` option (the default value) stops the insertion at the first error; with `ordered: false` it carries on with the rest and reports the failed ones at the end.

**Simple example.** We enrol a new student in 1DAM: {{< sgbd "MongoDB 8.0" >}}

```javascript
db.student_records.insertOne({
  _id: 33,
  studentNumber: "10451221",
  idCard: "48219376P",
  name: "Marina",
  surnames: "López Server",
  birthDate: ISODate("2006-03-14"),
  town: "Alicante",
  contact: { email: "marinalopez33@alu.edugest.es", phone: "612004455" },
  group: { code: "1DAM", programme: "DAM", year: 1, shift: "M" },
  enrolments: []
})
```

```text
{ acknowledged: true, insertedId: 33 }
```

**Oracle equivalent.** It takes two statements and a `COMMIT`, because the information is spread across two tables and the contact details are in columns: {{< sgbd "Oracle 26ai" >}}

```sql
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date,
                     email, phone, town, group_code)
VALUES (33, '10451221', '48219376P', 'Marina', 'López Server', DATE '2006-03-14',
        'marinalopez33@alu.edugest.es', '612004455', 'Alicante', '1DAM');
COMMIT;
```

**Applied example.** Two more students, one of them **without `_id`**:

```javascript
db.student_records.insertMany([
  { _id: 34, studentNumber: "10451258", name: "Nadia", surnames: "Ruiz Pastor",
    birthDate: ISODate("2005-09-30"), town: "Elche", enrolments: [] },
  {        studentNumber: "10451295", name: "Omar",  surnames: "Sellés Giner",
    birthDate: ISODate("2006-01-22"), town: "Alicante", enrolments: [] }
])
```

```text
{
  acknowledged: true,
  insertedIds: { '0': 34, '1': ObjectId('6714a3c9f1b2e45d7c0a9e01') }
}
```

**Expected result.** `db.student_records.countDocuments()` now returns 35. Notice that the second document received an `ObjectId` generated by the server: an artificial primary key, like the identity column of UD05, but generated **on the client or on the server** without the need for a sequence.

**Common errors.**

| Message | Cause | Oracle equivalent |
|---|---|---|
| `E11000 duplicate key error collection: edugest.student_records index: _id_ dup key: { _id: 33 }` | That `_id` already exists | `ORA-00001: unique constraint violated` |
| `MongoBulkWriteError` with an `insertedCount` lower than expected | A document in the array failed and `ordered: true` stopped there | Equivalent to stopping the `INSERT ... SELECT` at the first violation |
| No error, but the document is not where you expected | You forgot `use edugest` and wrote it to the `test` database | It does not happen: in Oracle the schema is fixed by the connection |

> [!WARNING]
> MongoDB has accepted Nadia and Omar **without an ID card, group or contact details**. Oracle would have rejected the insertion if a `NOT NULL` column were missing, and would also have rejected it if `group_code` pointed to a non-existent group (`ORA-02291`). That check does not disappear: the application has to do it, or a validator (§9).

### 5.2 Read: find and findOne

**Purpose.** Retrieve documents that meet a filter, returning only the fields of interest.

**Syntax.**

```javascript
db.<collection>.find( <filter>, <projection> )      // returns a cursor
db.<collection>.findOne( <filter>, <projection> )   // returns a document or null
```

The **filter** is the `WHERE` and the **projection** is the list of columns of the `SELECT`: `1` includes the field, `0` excludes it, and `_id` is always returned unless `_id: 0` is requested.

```javascript
// The two parts of a SELECT, in the same conceptual order
db.student_records.find(
  { town: "Mutxamel" },                           // WHERE
  { _id: 0, name: 1, surnames: 1, town: 1 }       // SELECT
).sort({ surnames: 1 })                           // ORDER BY
```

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

*6 rows (6 documents)*

#### Comparison operators

| MongoDB | Meaning | Oracle | Example on EduGest | Documents |
|---|---|---|---|---|
| `$eq` | Equal (implicit when writing `field: value`) | `=` | `{ town: "Alicante" }` | 13 |
| `$ne` | Not equal | `<>` | `{ town: { $ne: "Alicante" } }` | 19 |
| `$gt`, `$gte` | Greater, greater or equal | `>`, `>=` | `{ "enrolments.mark": { $gte: 9 } }` | 6 |
| `$lt`, `$lte` | Less, less or equal | `<`, `<=` | `{ birthDate: { $lt: ISODate("2005-01-01") } }` | 10 |
| `$in` | Is in the list | `IN` | `{ town: { $in: ["Elche", "El Campello"] } }` | 6 |
| `$nin` | Is not in the list | `NOT IN` | `{ town: { $nin: ["Elche", "El Campello"] } }` | 26 |

> [!IMPORTANT]
> `$ne` and `$nin` **do** return the documents in which the field **does not exist**, whereas in Oracle `WHERE town <> 'Alicante'` **never** returns the rows with `town` set to `NULL` (three-valued logic, UD06). It is a difference of criteria, not a mistake by either of them: in MongoDB "is not Alicante" includes "unknown".

#### Logical operators

| MongoDB | Oracle | Note |
|---|---|---|
| `$and` | `AND` | Implicit: the conditions of the same filter object are combined with `AND` |
| `$or` | `OR` | Needs an array: `{ $or: [ {…}, {…} ] }` |
| `$not` | `NOT` | Applied to an operator, not to a complete condition |
| `$nor` | `NOT (… OR …)` | None of the conditions is met |

```javascript
// Students in 1DAM or 1DAW born in 2006 or later
db.student_records.find({
  $and: [
    { "group.code": { $in: ["1DAM", "1DAW"] } },
    { birthDate: { $gte: ISODate("2006-01-01") } }
  ]
}, { _id: 1, name: 1, "group.code": 1 })
```

```sql
SELECT student_id, name, group_code
FROM   student
WHERE  group_code IN ('1DAM', '1DAW')
AND    birth_date >= DATE '2006-01-01';
```

#### Existence and type

With a flexible schema, two questions appear that make no sense in SQL: does the field exist? And what type is it?

```javascript
db.student_records.find({ "contact.phone": { $exists: false } }, { _id: 1 })   // 4, 10, 16, 22, 28
db.student_records.find({ idCard: { $exists: false } }, { _id: 1 })            // 5, 14, 23, 32
db.student_records.countDocuments({ "enrolments.mark": { $type: "double" } })  // 29
```

```sql
-- The relational equivalent of "the field does not exist" is "the column is null"
SELECT student_id FROM student WHERE phone IS NULL;   -- 4, 10, 16, 22, 28
```

*5 documents and 5 rows*

> [!NOTE]
> `$type` checks the real BSON type of each value: it is the tool for auditing a collection in which someone may have stored `mark: "7"` instead of `mark: 7`. In Oracle that check is unnecessary because the column guarantees the type.

#### Regular expressions

```javascript
db.student_records.find({ surnames: /^Iborra/ }, { _id: 1, surnames: 1 })
// explicit equivalent: { surnames: { $regex: "^Iborra" } }
```

| _id | surnames |
|---|---|
| 2 | Iborra Ferri |
| 17 | Iborra Alemany |
| 25 | Iborra Torregrosa |
| 30 | Iborra Valero |

*4 documents*

```sql
SELECT student_id, surnames FROM student WHERE surnames LIKE 'Iborra%';
```

> [!TIP]
> A regular expression **anchored at the start** (`/^Iborra/`) can use an index, just like `LIKE 'Iborra%'` in Oracle. If it starts with a wildcard (`/Iborra/` or `LIKE '%Iborra%'`), both systems have to scan the whole collection or table. The UD06 criterion about indexes and wildcards applies here unchanged.

#### Sorting, limiting, skipping and counting

| MongoDB | Oracle | Meaning |
|---|---|---|
| `.sort({ field: 1 })` / `-1` | `ORDER BY column ASC` / `DESC` | Sorting |
| `.limit(n)` | `FETCH FIRST n ROWS ONLY` | First *n* |
| `.skip(n).limit(m)` | `OFFSET n ROWS FETCH NEXT m ROWS ONLY` | Pagination |
| `.countDocuments(filter)` | `SELECT COUNT(*) … WHERE` | Exact count |
| `.estimatedDocumentCount()` | — (similar to reading the statistics) | Approximate, immediate count |

```javascript
// The three youngest students
db.student_records.find({}, { _id: 0, name: 1, surnames: 1, birthDate: 1 })
  .sort({ birthDate: -1 }).limit(3)
```

```sql
SELECT name, surnames, birth_date
FROM   student
ORDER  BY birth_date DESC
FETCH FIRST 3 ROWS ONLY;
```

| NAME | SURNAMES | BIRTH_DATE |
|---|---|---|
| Manuel | Soriano Domènech | 25/12/2006 |
| Alba | Torregrosa Planelles | 21/12/2006 |
| Víctor | Tomás Guillem | 06/12/2006 |

*3 rows (3 documents)*

> [!WARNING]
> Without `sort()` the order of the documents is **not guaranteed**, exactly as without `ORDER BY` in SQL (UD06). And pagination with a large `skip()` is expensive in both systems: the server has to go through and discard everything it skips.

### 5.3 Update: updateOne, updateMany and $set

**Purpose.** Modify fields of existing documents.

**Syntax.**

```javascript
db.<collection>.updateOne ( <filter>, { <operator>: { <field>: <value> } }, <options> )
db.<collection>.updateMany( <filter>, { <operator>: { <field>: <value> } }, <options> )
```

**Components.** The second argument **must** start with an update operator. The most used ones:

| Operator | What it does | Oracle equivalent |
|---|---|---|
| `$set` | Assigns a value (creates the field if it does not exist) | `SET column = value` |
| `$unset` | **Removes** the field from the document | `SET column = NULL` (similar, not the same) |
| `$inc` | Adds (or subtracts, with a negative number) | `SET column = column + n` |
| `$mul` | Multiplies | `SET column = column * n` |
| `$min`, `$max` | Assigns only if the new value is lower / higher | `SET column = LEAST(column, n)` |
| `$rename` | Renames the field | `ALTER TABLE … RENAME COLUMN` (that is DDL!) |
| `$currentDate` | Sets the current date and time | `SET column = SYSDATE` |
| `$setOnInsert` | Assigns only if the `upsert` ends up inserting | `WHEN NOT MATCHED` branch of `MERGE` |

**Simple example.** Add Paula's missing phone number (`_id: 4`): {{< sgbd "MongoDB 8.0" >}}

```javascript
db.student_records.updateOne(
  { _id: 4 },
  { $set: { "contact.phone": "612345678" } }
)
```

```text
{ acknowledged: true, insertedId: null, matchedCount: 1,
  modifiedCount: 1, upsertedCount: 0 }
```

```sql
UPDATE student SET phone = '612345678' WHERE student_id = 4;
COMMIT;
```

> [!IMPORTANT]
> `matchedCount` tells you how many documents the filter **found** and `modifiedCount` how many it **changed**. If you assign the value that was already there, you will see `matchedCount: 1, modifiedCount: 0`. Oracle reports a single figure ("1 row updated"), even if the value does not change.

**Applied example.** Several chained operations on the academic year:

```javascript
// a) A piece of data common to a whole group: home classroom
db.student_records.updateMany(
  { "group.code": "1DAM" },
  { $set: { homeRoom: "I-12" }, $currentDate: { updatedAt: true } }
)
// { matchedCount: 7, modifiedCount: 7 }

// b) Increase the attempt number of a specific enrolment
db.student_records.updateOne(
  { _id: 1, "enrolments.module.code": "0484" },
  { $inc: { "enrolments.$.attempt": 1 } }
)

// c) Remove a field that is no longer used, from the whole collection
db.student_records.updateMany({}, { $unset: { homeRoom: "" } })
// { matchedCount: 32, modifiedCount: 7 }   <- only the 7 that had it
```

> [!NOTE]
> `$unset` **removes** the field; it does not set it to `null`. That is the difference from Oracle's `UPDATE … SET phone = NULL`, where the column still exists. After a `$unset`, that document matches `{ field: { $exists: false } }`.

#### `upsert`: update or insert

```javascript
db.student_records.updateOne(
  { studentNumber: "10451332" },
  { $set: { name: "Lara", surnames: "Ortuño Mas" },
    $setOnInsert: { enrolments: [] } },
  { upsert: true }
)
```

```text
{ acknowledged: true, insertedId: ObjectId('6714a4...'), matchedCount: 0,
  modifiedCount: 0, upsertedCount: 1 }
```

It is the equivalent of Oracle's `MERGE`: if the filter finds a document it updates it, and if not, it inserts a new one with the fields of the filter and of the update.

```sql
MERGE INTO student a
USING (SELECT '10451332' AS student_number FROM dual) s
ON (a.student_number = s.student_number)
WHEN MATCHED THEN UPDATE SET a.name = 'Lara', a.surnames = 'Ortuño Mas'
WHEN NOT MATCHED THEN INSERT (student_number, name, surnames) VALUES (s.student_number, 'Lara', 'Ortuño Mas');
```

#### `replaceOne`: the most dangerous conceptual difference

`replaceOne` **replaces the entire document** with the one passed to it, keeping only `_id`:

```javascript
db.student_records.replaceOne({ _id: 1 }, { name: "Adrián", surnames: "Ferri Baeza" })
```

```javascript
// What is left in the collection:
{ _id: 1, name: 'Adrián', surnames: 'Ferri Baeza' }
// studentNumber, idCard, birthDate, town, contact, group and the 5 enrolments have disappeared
```

> [!CAUTION]
> There is nothing equivalent in SQL: `UPDATE` only touches the columns that are named and the others stay as they were. The closest thing would be `DELETE` followed by `INSERT`, with the aggravating factor that in EduGest the `DELETE` of the student would take their enrolments with it (`ON DELETE CASCADE`). **Always use `$set`**; save `replaceOne` for when you deliberately want to rewrite a whole document.

Fortunately, the driver protects against the most common slip:

```javascript
db.student_records.updateOne({ _id: 1 }, { name: "Adrián" })
// MongoInvalidArgumentError: Update document requires atomic operators
```

That message means "`$set` is missing". The old `update()` method, removed from `mongosh`, **did** silently replace the document in this situation: that is why mutilated documents are found in old code.

### 5.4 Delete: deleteOne and deleteMany

```javascript
db.student_records.deleteOne({ _id: 33 })                  // { acknowledged: true, deletedCount: 1 }
db.student_records.deleteMany({ studentNumber: { $in: ["10451258", "10451295"] } })
db.student_records.deleteMany({ group: { $exists: false } })   // the 3 students with no group
```

```sql
DELETE FROM student WHERE student_id = 33;
DELETE FROM student WHERE student_number IN ('10451258', '10451295');
DELETE FROM student WHERE group_code IS NULL;
COMMIT;
```

| Operation | MongoDB | Oracle | Key difference |
|---|---|---|---|
| Delete the documents/rows that meet a filter | `deleteMany(filter)` | `DELETE … WHERE` | In Oracle it can be undone with `ROLLBACK` as long as there is no `COMMIT` |
| Empty the collection/table | `deleteMany({})` | `TRUNCATE TABLE` or `DELETE` without `WHERE` | `TRUNCATE` is DDL, cannot be undone and frees the space |
| Remove the structure | `db.student_records.drop()` | `DROP TABLE` | `drop()` also removes the indexes |

> [!CAUTION]
> `deleteMany({})` deletes the **whole** collection without asking and **with no possible `ROLLBACK`**: in MongoDB each operation commits on its own. Before deleting, run the same filter with `countDocuments()` and check the number. In Oracle a badly written `DELETE` can be undone; here, it cannot.
>
> And in the document model **there is no `ON DELETE CASCADE`**: if you delete the document of a programme that 24 modules point to by reference, the references are left orphaned and nobody warns you. In Oracle, `ORA-02292` would have prevented it.

{{% details title="What does `db.student_records.deleteMany({ \"group.code\": \"1DAM\" })` return if you have previously done a `$unset` of the group?" %}}
`{ acknowledged: true, deletedCount: 0 }`. The filter finds nothing because the field no longer exists, so it deletes nothing: it is a correct result, not an error. This is why it is worth checking first with `countDocuments()` that the filter selects what you think. A badly written filter in a `deleteMany` can delete zero documents... or all of them.
{{% /details %}}

---

## 6. Queries on subdocuments and arrays

This is where the real difference between querying a table and querying a document lies. A document has an **internal structure**, and filters are applied inside it.

### 6.1 Embedded documents and dot notation

To reach a nested field you use **dot notation**, always **in quotes** (because the dot is not valid in a JavaScript property name):

```javascript
db.student_records.find({ "group.code": "1DAW" }, { _id: 0, name: 1, "group.shift": 1 })
db.student_records.countDocuments({ "group.programme": "DAM" })                // 13
db.student_records.countDocuments({ "contact.email": { $exists: true } })      // 29
```

```sql
SELECT COUNT(*) FROM student a JOIN student_group g ON g.group_code = a.group_code
WHERE  g.programme_code = 'DAM';     -- 13
```

> [!WARNING]
> Searching for the **whole subdocument** is not the same as searching for one of its fields:
>
> ```javascript
> db.student_records.find({ group: { code: "1DAM" } })        // 0 documents
> db.student_records.find({ "group.code": "1DAM" })           // 7 documents
> ```
>
> The first form requires the subdocument to be **exactly equal**, with the same fields, the same values and **in the same order**. Since EduGest's `group` subdocuments have four fields, none matches. It is a very common mistake at the beginning.

### 6.2 Modifying arrays

| Operator | What it does | Relational equivalent |
|---|---|---|
| `$push` | Adds an element at the end (allows duplicates) | `INSERT` into the child table |
| `$addToSet` | Adds it **only if it does not already exist** | `INSERT` preceded by a check, or a `UNIQUE` constraint |
| `$pull` | Removes the elements that meet a condition | `DELETE … WHERE` on the child table |
| `$pop` | Removes the last (`1`) or the first (`-1`) element | No equivalent: in SQL rows have no order |
| `$each`, `$slice`, `$sort` | `$push` modifiers: several elements, trimming and sorting the array | — |

```javascript
// Record an absence in Adrián's 0484 enrolment
db.student_records.updateOne(
  { _id: 1, "enrolments.module.code": "0484" },
  { $push: { "enrolments.$.absences": { date: ISODate("2026-05-20"), hours: 2, justified: false } } }
)

// Keep only the 5 most recent absences of that enrolment
db.student_records.updateOne(
  { _id: 1, "enrolments.module.code": "0484" },
  { $push: { "enrolments.$.absences": { $each: [], $sort: { date: -1 }, $slice: 5 } } }
)

// Remove the justified absences from all of a student's enrolments
db.student_records.updateOne({ _id: 1 }, { $pull: { "enrolments.$[].absences": { justified: true } } })
```

```sql
-- In Oracle, each absence is a row in another table
INSERT INTO absence (enrolment_id, absence_date, hours, justified)
VALUES (10002, DATE '2026-05-20', 2, 'N');

DELETE FROM absence
WHERE  justified = 'S'
AND    enrolment_id IN (SELECT enrolment_id FROM enrolment WHERE student_id = 1);
COMMIT;
```

> [!IMPORTANT]
> Look at what has happened: in the document model, **adding an absence and reading the complete record are operations on a single document**, atomic and without `JOIN`. In the relational model there are two tables and a foreign key, but in return the absence has its own identity, it can be queried directly ("all the absences on 20 May across the whole school") and the DBMS guarantees that it does not point to a non-existent enrolment.

### 6.3 Querying arrays

When a filter is applied to a field that is an array, MongoDB compares it **with each element**: the document matches if **any** element meets the condition.

```javascript
// Students with an enrolment in module 0484
db.student_records.countDocuments({ "enrolments.module.code": "0484" })    // 13
// Students with any mark of 9 or more
db.student_records.countDocuments({ "enrolments.mark": { $gte: 9 } })      // 6
```

```sql
SELECT COUNT(DISTINCT m.student_id)
FROM   enrolment m JOIN module mo ON mo.module_id = m.module_id
WHERE  mo.code = '0484';      -- 13
```

| Operator | What it checks | Example |
|---|---|---|
| *(implicit)* | **Some** element meets the condition | `{ "enrolments.mark": { $gte: 9 } }` |
| `$all` | The array contains **all** the given values | `{ "enrolments.module.code": { $all: ["0484", "0485"] } }` → 13 |
| `$size` | The array has **exactly** *n* elements | `{ enrolments: { $size: 6 } }` → 3 (`_id` 10, 11 and 12) |
| `$elemMatch` | **One and the same** element meets **all** the conditions | see below |
| `$expr` + `$size` | Comparisons on the size (`$size` only supports equality) | `{ $expr: { $gt: [ { $size: "$enrolments" }, 5 ] } }` → 3 |

#### Exact match versus partial match

```javascript
db.student_records.find({ "enrolments.module.code": ["0484", "0485"] })   // 0 documents
db.student_records.find({ "enrolments.module.code": { $all: ["0484", "0485"] } })  // 13
```

The first form looks for an array **exactly equal** to `["0484", "0485"]`, with those two elements and in that order. The second looks for arrays that **contain** both values. The same distinction we saw with subdocuments.

#### `$elemMatch` and the array trap

This is probably the conceptual difference that causes the most errors when coming from SQL:

```javascript
// (A) It looks like: "some enrolment with a mark between 5 and 6"
db.student_records.countDocuments({ "enrolments.mark": { $gte: 5, $lt: 6 } })        // 26

// (B) What we really wanted was this:
db.student_records.countDocuments({ enrolments: { $elemMatch: { mark: { $gte: 5, $lt: 6 } } } })   // 18
```

*26 documents versus 18*

Query (A) returns 26 documents because the two conditions **can be met by different elements of the array**: it is enough for the student to have *some* mark greater than or equal to 5 and *some* (other) mark lower than 6. Query (B) requires it to be **the same** enrolment.

```sql
-- In SQL the problem does not exist: each row is evaluated separately
SELECT COUNT(DISTINCT student_id) FROM enrolment
WHERE  final_mark >= 5 AND final_mark < 6;      -- 18, same as (B)
```

> [!IMPORTANT]
> Rule of thumb: **if you put two or more conditions on the same array, use `$elemMatch`**. With a single condition, it is not needed. Query (A) is not a MongoDB bug, it is its documented semantics; the mistake is writing it while thinking in rows.

Applied example: who has failed Bases de datos.

```javascript
db.student_records.find(
  { enrolments: { $elemMatch: { "module.code": "0484", mark: { $lt: 5 } } } },
  { _id: 1, name: 1, surnames: 1 }
)
```

| _id | name | surnames |
|---|---|---|
| 1 | Adrián | Ferri Baeza |
| 2 | Rubén | Iborra Ferri |

*2 documents*

```sql
SELECT a.student_id, a.name, a.surnames
FROM   student a
WHERE  EXISTS (SELECT 1
               FROM   enrolment m JOIN module mo ON mo.module_id = m.module_id
               WHERE  m.student_id = a.student_id
               AND    mo.code = '0484' AND m.final_mark < 5);
```

*2 rows*

> [!TIP]
> `$elemMatch` is the **correlated `EXISTS`** of UD06, and implicit matching on the array is `IN` with a subquery. If you master that pair from UD06, this section is just a translation.

#### The positional operator `$`

To update **the element that matched the filter** without knowing its position:

```javascript
db.student_records.updateOne(
  { _id: 1, "enrolments.module.code": "0484" },   // the filter locates the element
  { $set: { "enrolments.$.mark": 5 } }            // $ = that element
)
```

```sql
UPDATE enrolment SET final_mark = 5
WHERE  student_id = 1
AND    module_id = (SELECT module_id FROM module WHERE code = '0484' AND programme_code = 'DAM');
COMMIT;
```

| Operator | Affects | Example |
|---|---|---|
| `$` | **The first** element that matches the filter | `{ $set: { "enrolments.$.mark": 5 } }` |
| `$[]` | **All** the elements of the array | `{ $inc: { "enrolments.$[].attempt": 1 } }` |
| `$[<id>]` | The elements that meet an `arrayFilters` | see below |

```javascript
// Add 0.25 to all of a student's failed enrolments
db.student_records.updateOne(
  { _id: 14 },
  { $inc: { "enrolments.$[failed].mark": 0.25 } },
  { arrayFilters: [ { "failed.mark": { $lt: 5 } } ] }
)
```

> [!WARNING]
> `$` needs the **filter** to include a condition on the array; otherwise the error is `The positional operator did not find the match needed from the query`. And it updates **only the first** match: if Adrián had two 0484 enrolments (from two attempts), only one would change. For both, use `arrayFilters`.

{{< quiz >}}
- q: "`db.student_records.find({ group: { code: '1DAM' } })` returns 0 documents. Why?"
  options: ["Because the filter has to be written in quotes", "Because it compares the whole subdocument and EduGest's `group` subdocuments have four fields", "Because `group` is an array", "Because `$elemMatch` is missing"]
  answer: 1
  explain: "Searching for a literal subdocument requires exact equality of fields, values and order. To filter by a field of the subdocument you use dot notation: `{ 'group.code': '1DAM' }`, which returns 7 documents."
- q: "Which query answers \"students with a failed enrolment in 0485\"?"
  options: ["`{ 'enrolments.module.code': '0485', 'enrolments.mark': { $lt: 5 } }`", "`{ enrolments: { $elemMatch: { 'module.code': '0485', mark: { $lt: 5 } } } }`", "`{ enrolments: { $all: ['0485'] } }`", "`{ 'enrolments.$.mark': { $lt: 5 } }`"]
  answer: 1
  explain: "Without `$elemMatch`, the first option accepts 0485 being in one enrolment and the fail in a different one. `$all` checks membership of values and the positional operator `$` is only used in updates."
{{< /quiz >}}

---


## 7. Aggregations

### 7.1 The pipeline concept

UD06's `GROUP BY`, `HAVING` and group functions are handled in MongoDB with the **aggregation framework**: a **pipeline** of **stages** that the documents pass through, being transformed at each step.

```mermaid
flowchart LR
    C[(student_records<br/>32 documents)] --> U["$unwind<br/>one row per enrolment"] --> M["$match<br/>filters"] --> G["$group<br/>groups and calculates"] --> P["$project<br/>shapes"] --> S["$sort<br/>sorts"] --> R[Result]
```

```javascript
db.<collection>.aggregate([ <stage1>, <stage2>, … ])
```

The idea is the same as the evaluation order of a `SELECT` (UD06), with one important difference: in SQL the order is decided by the language and **you do not control it**; in MongoDB **you write the order**, and that has consequences for correctness and performance.

### 7.2 Main stages and their SQL equivalent

| Stage | What it does | SQL equivalent |
|---|---|---|
| `$match` | Filters documents | `WHERE` (or `HAVING`, if it comes after `$group`) |
| `$group` | Groups by a key and calculates accumulators | `GROUP BY` + group functions |
| `$project` | Chooses, renames and calculates fields | List of columns and expressions in the `SELECT` |
| `$addFields` / `$set` | Adds calculated fields while keeping the rest | Additional calculated column |
| `$sort` | Sorts | `ORDER BY` |
| `$limit` / `$skip` | Limits and skips | `FETCH FIRST` / `OFFSET` |
| `$unwind` | Turns each element of an array into a document | Denormalising: the `JOIN` with the child table |
| `$lookup` | Looks up related documents in another collection | `LEFT OUTER JOIN` |
| `$count` | Counts documents | `COUNT(*)` |
| `$facet` | Runs **several** pipelines on the same input | Several queries with `UNION ALL` or `WITH` |

The most used `$group` accumulators: `$sum`, `$avg`, `$min`, `$max`, `$count`, `$first`, `$last`, `$push` (collects all the values in an array) and `$addToSet` (without duplicates). The first four correspond to `SUM`, `AVG`, `MIN` and `MAX`, and like them they **ignore missing or non-numeric values**.

> [!IMPORTANT]
> The order of the stages matters. `$match` **at the beginning** reduces the documents that go through the rest of the pipeline and can use indexes; after a `$group` there are no indexes left to use and it acts like a `HAVING`. Always put `$match` and `$project` as early as possible: it is the same UD06 criterion about filtering before grouping.

### 7.3 The same report in Oracle and in MongoDB

Let us produce a real report for the head of studies: **number of enrolments, graded enrolments and average mark for each first-year module of the DAM programme**.

{{< sgbd "Oracle 26ai" >}}

```sql
SELECT mo.code,
       mo.name,
       COUNT(*)                     AS enrolments,
       COUNT(m.final_mark)          AS graded,
       ROUND(AVG(m.final_mark), 2)  AS average
FROM   enrolment m
       JOIN module mo ON mo.module_id = m.module_id
WHERE  mo.programme_code = 'DAM'
AND    mo.course_year = 1
GROUP  BY mo.code, mo.name
ORDER  BY mo.code;
```

| CODE | NAME | ENROLMENTS | GRADED | AVERAGE |
|---|---|---|---|---|
| 0373 | Lenguajes de marcas y sistemas de gestión de información | 8 | 7 | 7.21 |
| 0483 | Sistemas informáticos | 8 | 8 | 6.38 |
| 0484 | Bases de datos | 7 | 7 | 5.93 |
| 0485 | Programación | 8 | 8 | 5.56 |
| 0487 | Entornos de desarrollo | 7 | 7 | 6.57 |

*5 rows*

{{< sgbd "MongoDB 8.0" >}}

```javascript
db.student_records.aggregate([
  { $unwind: "$enrolments" },
  { $match: { "enrolments.module.programme": "DAM", "enrolments.module.programmeYear": 1 } },
  { $group: {
      _id:        "$enrolments.module.code",
      name:       { $first: "$enrolments.module.name" },
      enrolments: { $sum: 1 },
      graded:     { $sum: { $cond: [ { $eq: [ { $type: "$enrolments.mark" }, "missing" ] }, 0, 1 ] } },
      average:    { $avg: "$enrolments.mark" } } },
  { $project: { name: 1, enrolments: 1, graded: 1, average: { $round: ["$average", 2] } } },
  { $sort: { _id: 1 } }
])
```

```javascript
[
  { _id: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información',
    enrolments: 8, graded: 7, average: 7.21 },
  { _id: '0483', name: 'Sistemas informáticos',  enrolments: 8, graded: 8, average: 6.38 },
  { _id: '0484', name: 'Bases de datos',         enrolments: 7, graded: 7, average: 5.93 },
  { _id: '0485', name: 'Programación',           enrolments: 8, graded: 8, average: 5.56 },
  { _id: '0487', name: 'Entornos de desarrollo', enrolments: 7, graded: 7, average: 6.57 }
]
```

*5 groups: the same five modules and the same five averages*

A side-by-side reading, stage by stage:

| Pipeline stage | Equivalent line in SQL | Comment |
|---|---|---|
| `$unwind: "$enrolments"` | `JOIN enrolment m` | Generates 143 documents from 32: one per enrolment |
| `$match: { … programme: "DAM" … }` | `WHERE mo.programme_code = 'DAM' AND mo.course_year = 1` | It goes **after** the `$unwind`, because it filters by a field of the element |
| `$group: { _id: "$…code" }` | `GROUP BY mo.code` | The grouping key is always called `_id` |
| `$sum: 1` | `COUNT(*)` | Adds one for each document in the group |
| `$avg: "$enrolments.mark"` | `AVG(m.final_mark)` | Both ignore the missing marks: hence the `graded` column |
| `$round: ["$average", 2]` | `ROUND(…, 2)` | Careful: the tie-breaking rules are not identical (see warning) |
| `$sort: { _id: 1 }` | `ORDER BY mo.code` | |

> [!WARNING]
> **Two warnings about this report.**
>
> 1. `$match` goes **after** `$unwind` because the condition is about the module of each enrolment. If it were placed before, it would select the *students* who have some DAM enrolment and then add up **all** their enrolments, including those from other programmes. It is the same reasoning as choosing between `WHERE` and `HAVING`.
> 2. Oracle's `AVG` rounds ties upwards and MongoDB's `$round` rounds them **to the even digit**. For the 0483 average (exactly 6.375) both give 6.38, but they will not always match; practical 9.4 analyses the case.

{{% details title="Why `name: { $first: ... }` and not `name: 1` in the $group?" %}}
Because after `$group` only the fields declared in that stage exist: the `_id` key and the accumulators. The module name is constant within each group, but `$group` does not know that, so it has to be collected with an accumulator (`$first`, `$last` or `$max`).

It is exactly the reason why in SQL `mo.name` has to appear in the `GROUP BY`: a column that is neither grouped nor aggregated cannot appear in the result (in Oracle, `ORA-00979: not a GROUP BY expression`).
{{% /details %}}

### 7.4 `$lookup`: the `JOIN` you hardly ever wanted to need

When the information is **not** embedded, collections have to be joined. `$lookup` performs a left outer join: for each input document it adds an **array** with the related documents from the other collection.

```javascript
db.student_records.aggregate([
  { $match: { _id: 1 } },
  { $lookup: {
      from: "programmes",                // collection to join
      localField: "group.programme",     // field in this collection
      foreignField: "_id",               // field in the other one
      as: "programmeInfo" } },           // name of the resulting array
  { $unwind: "$programmeInfo" },         // from a 1-element array to a subdocument
  { $project: { _id: 1, name: 1, programme: "$programmeInfo.name", level: "$programmeInfo.level" } }
])
```

```javascript
[ { _id: 1, name: 'Adrián',
    programme: 'Desarrollo de Aplicaciones Multiplataforma', level: 'SUPERIOR' } ]
```

*1 document*

```sql
SELECT a.student_id, a.name, c.name AS programme, c.programme_level
FROM   student a
       JOIN student_group g ON g.group_code = a.group_code
       LEFT JOIN programme c ON c.programme_code = g.programme_code
WHERE  a.student_id = 1;
```

*1 row*

| Difference | Oracle | MongoDB |
|---|---|---|
| Syntax | Declarative: the optimiser chooses the algorithm | Imperative: you write the stage and its order |
| Result | Columns from both tables in the same row | A nested **array**, which usually has to be `$unwind`-ed |
| Join type | `INNER`, `LEFT`, `RIGHT`, `FULL` | Always left outer (an inner join can be simulated with `$match`) |
| Performance | Indexes, several `JOIN` algorithms, statistics | An index on `foreignField` is advisable; it does not support sharding to the same degree |

> [!TIP]
> If your document design needs `$lookup` in most queries, you are using MongoDB as a relational database without its advantages. Either the information is embedded (§8), or the problem was relational from the start.

### 7.5 `$facet`: several reports in a single pass

```javascript
db.student_records.aggregate([
  { $facet: {
      byTown:      [ { $group: { _id: "$town", n: { $sum: 1 } } }, { $sort: { n: -1 } } ],
      byProgramme: [ { $group: { _id: "$group.programme", n: { $sum: 1 } } } ],
      total:       [ { $count: "documents" } ] } }
])
```

It returns a single document with three arrays, one for each sub-pipeline. In SQL it would be equivalent to three queries or to a `WITH` with several branches. It is very useful for the dashboards of web applications, where a single call feeds several indicators.

---

{{< sesion n="4" h="1" tipo="p" practica="10.5" >}}Document modelling and reasoned decisions{{< /sesion >}}

{{% paso-a-paso titulo="From tables to document: embed or reference?" %}}
{{% etapa titulo="1. The relational model" %}}
An order is stored in `ORDERS` and its lines in `ORDER_LINE`; to see a complete order you need a **join**.
{{% /etapa %}}
{{% etapa titulo="2. Embedding" %}}
In a document, the lines can go **inside** the order: `{ _id: 1, customer: 'Ana', lines: [ { product: 'P1', quantity: 2 } ] }`. Everything is read in a single operation.
{{% /etapa %}}
{{% etapa titulo="3. When to embed" %}}
When the child data is **always read together with the parent**, there is little of it and it has no life of its own.
{{% /etapa %}}
{{% etapa titulo="4. When to reference" %}}
When the child data is shared by many documents (the product catalogue) or can grow without limit. Its `_id` is stored and it is queried separately or with `$lookup`.
{{% /etapa %}}
{{% etapa titulo="5. The rule" %}}
You design according to **how the data is queried**, not according to how it is normalised. In NoSQL it is common to duplicate some information in exchange for faster reads.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 8. Modelling information in a document database

### 8.1 The central question: embedded or referenced?

In the relational model, the design is decided by **normalisation**: one entity, one table; one relationship, a foreign key or a junction table. The result is independent of the queries that will be run.

In the document model there is no normalisation to apply: the decision is **what is stored together**, and it depends on **how the information will be read and written**. For each relationship between two entities there are two options:

```javascript
// EMBEDDED: the data from the other side lives inside the document
{ _id: 1, name: "Adrián",
  enrolments: [ { module: { code: "0484", name: "Bases de datos" }, mark: 4.75 } ] }

// REFERENCED: only the identifier is stored, like a manual foreign key
{ _id: 1, name: "Adrián", enrolmentIds: [ 10001, 10002, 10003 ] }
// … and in another collection
{ _id: 10002, studentId: 1, moduleId: 2, mark: 4.75 }
```

### 8.2 Decision criteria

| Criterion | Favours **embedding** | Favours **referencing** |
|---|---|---|
| **Cardinality** | One to **few** (one student, 4-6 enrolments) | One to **many** or to **very many** (one module, thousands of historical enrolments) |
| **Size** | The document stays well below **16 MB** | The array would grow without limit |
| **Frequency of joint reading** | They are almost always read together | They are queried separately |
| **Volatility of the duplicated data** | It is stable (the official name of a module) | It changes often (a group's tutor) |
| **Independent access** | The data is not queried on its own | It is queried on its own ("all of today's absences") |
| **Atomicity** | The whole set has to be modified at once | Each part is modified separately |
| **Acceptable duplication** | The cost of updating in several places is affordable | The duplication would be unmanageable |

> [!IMPORTANT]
> The golden rule of document modelling is **"what is read together is stored together"**, limited by three ceilings: 16 MB per document, arrays that grow without end and volatile data duplicated many times.

### 8.3 Common patterns

| Pattern | When | How |
|---|---|---|
| **Embedded one-to-few** | A student and their enrolments for the year; an address | An array of subdocuments inside the parent document |
| **Referenced one-to-many** | A module and all its historical enrolments | A separate collection with the parent's `_id` in each child |
| **Many-to-many with references on both sides** | Students and modules, if queried in both directions | `moduleIds` in the student and `studentIds` in the module (with the risk of getting out of sync) |
| **Subset** | A product with thousands of reviews, of which only 5 are shown | All of them in a separate collection **and** the latest 5 embedded (practical 9.5) |
| **Data duplicated for performance** (*extended reference*) | Showing the module name without joining collections | Copy the 2-3 fields that are shown, not the whole document |
| **Computed field** | Average mark of the record, used in every listing | Store the computed value and update it on every write |

### 8.4 The EduGest student record, modelled and compared

In our document version these decisions were made:

| Information | Decision | Why |
|---|---|---|
| The student's enrolments | **Embedded** | There are 4-6 per student, they are always read with the record and written once at enrolment |
| Module data inside each enrolment | **Duplicated** (extended reference) | The name and the hours do not change during the year and they avoid a `$lookup` on every read |
| Absences | **Embedded in the enrolment** | There are few per enrolment (46 in the whole school) and they are always queried in the context of the enrolment |
| The student's group | **Code, programme, year and shift duplicated** | They are stable within the academic year; the tutor, who **can** change, was **not** duplicated: it is in `teachers` |
| Programmes and teachers | **Separate collections** | They have a life of their own, they are queried on their own and many records reference them |

**Which queries become trivial:**

| Query | MongoDB | Oracle |
|---|---|---|
| A student's complete record | `findOne({ _id: 1 })`: one read | `JOIN` of `student`, `enrolment`, `module` and `absence` |
| Report card to print | The document **already has** the shape of the report card | The hierarchy has to be rebuilt in the application |
| Adding an enrolment with its data | One atomic `updateOne` | `INSERT` into `enrolment` (and foreign key checks) |

**Which queries become more complicated:**

| Query | Oracle | MongoDB |
|---|---|---|
| Average mark per module across the whole school | Direct `GROUP BY` | `$unwind` of all the records and then `$group` |
| All the absences on 20 May | `WHERE absence_date = DATE '2026-05-20'` on an indexed table | Double `$unwind` of 32 documents and subsequent filtering |
| Renaming a module | `UPDATE module SET name = …` (one row) | `updateMany` with `arrayFilters` over the whole collection |
| "Which students share a module with Adrián?" | `JOIN` of `enrolment` with itself | Two queries, or `$lookup` on the collection itself |

### 8.5 The integrity that is now your responsibility

When moving from the UD03 schema to the document model, these constraints **are no longer guaranteed by the DBMS**:

| EduGest constraint | How Oracle guarantees it | What has to be done in MongoDB |
|---|---|---|
| `final_mark BETWEEN 0 AND 10` | `CHECK` | `$jsonSchema` validator with `minimum` and `maximum` (§9) |
| Unique student number | `UNIQUE (student_number)` | Unique index: `createIndex({ studentNumber: 1 }, { unique: true })` |
| `group_code` must exist in `STUDENT_GROUP` | `FOREIGN KEY` | **Application code**: check it before writing |
| Do not enrol twice in the same module in the same year | `UNIQUE (student_id, module_id, academic_year)` | Application logic, or a unique index on a computed field |
| When a student is deleted, delete their enrolments | `ON DELETE CASCADE` | Automatic **if they are embedded**; manual if they are referenced |
| The duplicated module name matches the official one | It cannot fail to match: it is stored only once | An update process that propagates the change to the whole collection |

> [!CAUTION]
> This table is the real cost of the document model, and it hardly ever appears in tutorials. Each row on the right is **code that has to be written, tested and maintained**, and which in Oracle is three words of DDL. Before choosing NoSQL for a system with many integrity rules, estimate that work.

---

## 9. Schema validation and indexes

### 9.1 Validators with `$jsonSchema`

The fact that MongoDB does not require a schema does not mean that one cannot be **declared**. A **validator** is attached to the collection and the server checks it on every write, just like the constraints of UD05. {{< sgbd "MongoDB 8.0" >}}

```javascript
db.createCollection("student_records", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      title: "Student academic record",
      required: ["studentNumber", "name", "surnames", "birthDate", "enrolments"],
      properties: {
        studentNumber: { bsonType: "string", pattern: "^[0-9]{8}$",
                         description: "8 digits, like Oracle's CHAR(8)" },
        name:          { bsonType: "string", maxLength: 40 },
        surnames:      { bsonType: "string", maxLength: 80 },
        birthDate:     { bsonType: "date" },
        enrolments: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["academicYear", "module", "attempt"],
            properties: {
              academicYear: { bsonType: "string", pattern: "^[0-9]{4}-[0-9]{2}$" },
              attempt:      { bsonType: "int", minimum: 1, maximum: 4 },
              mark:         { bsonType: ["double", "int"], minimum: 0, maximum: 10 }
            }
          }
        }
      },
      additionalProperties: true
    }
  },
  validationLevel: "moderate",
  validationAction: "error"
})
```

Comparison with the DDL you already know:

| Oracle constraint | Equivalent in `$jsonSchema` |
|---|---|
| `NOT NULL` | The field in the `required` list |
| `CHAR(8)` + `REGEXP_LIKE` | `bsonType: "string"` + `pattern` |
| `VARCHAR2(40)` | `maxLength: 40` |
| `CHECK (attempt BETWEEN 1 AND 4)` | `minimum: 1, maximum: 4` |
| `NUMBER(4,2) CHECK (final_mark BETWEEN 0 AND 10)` | `bsonType`, `minimum`, `maximum` |
| `FOREIGN KEY` | **Has no equivalent** |

If a write does not meet the validator:

```text
MongoServerError: Document failed validation
Additional information: { failingDocumentId: 40,
  details: { operatorName: '$jsonSchema',
             schemaRulesNotSatisfied: [ { operatorName: 'properties',
               propertiesNotSatisfied: [ { propertyName: 'studentNumber', description: '8 digits…' } ] } ] } }
```

Two parameters control how strict it is:

| Parameter | Values | Effect |
|---|---|---|
| `validationLevel` | `off` | Validates nothing |
| | `strict` *(default)* | Validates **all** inserts and updates |
| | `moderate` | Validates inserts and updates of documents **that were already valid**: allows coexistence with incorrect historical data |
| `validationAction` | `error` *(default)* | Rejects the operation |
| | `warn` | Accepts it and writes it to the server log |

> [!TIP]
> `validationLevel: "moderate"` with `validationAction: "warn"` is the configuration for **introducing** a schema into a collection that already has data: what breaks the rules is detected without breaking the application, it is fixed and then tightened to `strict` and `error`. It is the same strategy as `ENABLE NOVALIDATE` on an Oracle constraint (UD05).

### 9.2 Indexes

MongoDB indexes are the same idea as in UD05 and UD06: an auxiliary structure (B-tree) that avoids scanning all the documents, at the cost of taking up space and making writes more expensive.

```javascript
db.student_records.createIndex({ studentNumber: 1 }, { unique: true, name: "ux_student_number" })  // unique, like UNIQUE
db.student_records.createIndex({ "group.code": 1 })                          // single-field
db.student_records.createIndex({ town: 1, surnames: 1 })                     // compound
db.student_records.createIndex({ "enrolments.module.code": 1 })              // multikey (array)
db.student_records.createIndex({ name: "text", surnames: "text" })           // text
db.student_records.getIndexes()
db.student_records.dropIndex("ux_student_number")
```

| Type | Oracle equivalent | What for |
|---|---|---|
| Single-field | `CREATE INDEX` | Equality and range filters on one field |
| Compound | Index on several columns | Filters on several fields; **the order matters** and it also serves the prefixes |
| Unique | `UNIQUE` / `CREATE UNIQUE INDEX` | Guarantees uniqueness (student number, ID card) |
| **Multikey** | No direct equivalent | Created automatically when indexing an array field: one entry per element |
| Text | Oracle Text `CONTEXT` | Word search with `$text` |
| TTL (`expireAfterSeconds`) | Scheduled job that deletes old rows | Automatic expiry of documents (sessions, logs) |
| Partial / sparse | Function-based index with `CASE`, index on a nullable column | Index only the documents that meet a condition |

The `_id_` index always exists and cannot be dropped, like the index Oracle creates when a primary key is declared.

### 9.3 Checking that it is used: `explain`

```javascript
db.student_records.find({ "group.code": "1DAM" }).explain("executionStats")
```

Three pieces of data in the output are of interest, and they are read just like an Oracle execution plan (UD06):

| Output field | What it means | Oracle equivalent |
|---|---|---|
| `stage: "COLLSCAN"` | It has scanned the **whole** collection | `TABLE ACCESS FULL` |
| `stage: "IXSCAN"` | It has used an index | `INDEX RANGE SCAN` |
| `totalDocsExamined` | Documents read | Rows accessed |
| `nReturned` | Documents returned | Rows returned |
| `executionTimeMillis` | Time | Execution time |

> [!IMPORTANT]
> The professional criterion is the same as in Oracle: the warning sign is not that `COLLSCAN` appears, but that **`totalDocsExamined` is much greater than `nReturned`**. If it examined 32 documents to return 7, with 32 documents nothing happens; with 32 million, it is a serious problem. Measure, do not assume.

---

## 10. Security and users

### 10.1 Authentication: the real problem

By default, a freshly installed `mongod` **does not require authentication**: anyone who can reach port 27017 can read, modify and delete everything. Between 2015 and 2017 tens of thousands of MongoDB servers were left exposed on the internet for this reason, with massive leaks of personal data and extortion. Since version 3.6, `mongod` listens only on `127.0.0.1` (the `bindIp` parameter), which reduces the risk, but many installation guides still recommend `bindIp: 0.0.0.0` "so that it works".

> [!CAUTION]
> **Never** set `bindIp: 0.0.0.0` without first enabling authentication (`--auth` or `security.authorization: enabled` in `mongod.conf`) and without a firewall in front. A MongoDB without authentication reachable from the internet is a security breach, and if it contains students' personal data it is also a breach of the GDPR (RGPD in Spain) with a duty to notify (UD01).

```javascript
// 1) With the server still without --auth, create the user administrator
use admin
db.createUser({
  user: "adminEdu",
  pwd: passwordPrompt(),                         // never put the password in the script
  roles: [ { role: "userAdminAnyDatabase", db: "admin" } ]
})

// 2) Restart mongod with authentication and connect
//    mongosh -u adminEdu -p --authenticationDatabase admin

// 3) Create the application users with the least privilege needed
use edugest
db.createUser({ user: "appEdugest", pwd: passwordPrompt(),
                roles: [ { role: "readWrite", db: "edugest" } ] })
db.createUser({ user: "reports",    pwd: passwordPrompt(),
                roles: [ { role: "read",      db: "edugest" } ] })
db.getUsers()
```

### 10.2 Built-in roles

| Role | Allows | Approximate Oracle equivalent (UD05) |
|---|---|---|
| `read` | Reading all the collections in the database | `GRANT SELECT` on the tables |
| `readWrite` | Reading and writing, creating and dropping collections | `SELECT, INSERT, UPDATE, DELETE` + `CREATE TABLE` |
| `dbAdmin` | Indexes, statistics and validators; does **not** read the data | Schema administration privileges |
| `userAdmin` | Creating users and assigning roles in that database | `CREATE USER`, `GRANT ANY ROLE` (limited) |
| `dbOwner` | `readWrite` + `dbAdmin` + `userAdmin` | Schema owner |
| `clusterAdmin`, `root` | Cluster administration; everything | `SYSDBA` |

The **principle of least privilege** is identical to that of UD05: the web application connects with `readWrite` on `edugest` and nothing else; the reporting dashboard, with `read`; nobody works day to day with `root`. And, as there, custom roles (`db.createRole`) allow permissions to be fine-tuned per collection and per action.

### 10.3 Encryption, backups and personal data

| Measure | In MongoDB | Comment |
|---|---|---|
| **Encryption in transit** | TLS (`net.tls.mode: requireTLS`) | Without TLS, credentials and data travel across the network in clear text |
| **Encryption at rest** | Storage encryption (Enterprise edition) or file-system encryption | In Community, the volume or disk is encrypted |
| **Field-level encryption** | *Client-Side Field Level Encryption* | The server never sees the value in clear text: useful for health data |
| **Backups** | `mongodump` / `mongorestore` | Equivalent to Data Pump; **always** test the restore, not just the backup |
| **Auditing** | Operation log (Enterprise) | In Community, the server log and the application logic |

```bash
# Full backup of the database and restore on another server
mongodump   --uri="mongodb://appEdugest@localhost:27017/edugest" --out=/backup/2026-06-08
mongorestore --uri="mongodb://appEdugest@localhost:27017" /backup/2026-06-08
```

> [!IMPORTANT]
> The GDPR and the Spanish LOPDGDD (UD01) apply **in the same way** whether the store is relational or document-based: data minimisation, purpose limitation, right to erasure and security by design (the Spanish supervisory authority is the AEPD). The document model adds two practical difficulties: by **duplicating** personal data in several documents, erasure (Article 17) must go through all the copies; and since there is no mandatory schema, it is easier for someone to add a field with personal data that nobody has listed in the record of processing activities.

---

## 11. SQL versus NoSQL: how to choose

### 11.1 The decision table, with nuances

| Need | Usual solution | Essential nuance |
|---|---|---|
| Highly structured and stable data | **Relational** | If there is not much of it either, there is no debate |
| Complex relationships between entities | **Relational** | Unless what matters is **traversing** the relationships in depth: then, **graph** |
| Guaranteed referential integrity | **Relational** | It is the most decisive criterion of all: no NoSQL product offers declarative foreign keys |
| Flexible or changing schema | **Document NoSQL** | But declare a validator: flexible does not mean non-existent |
| Documents with a variable structure | **Document** | A real alternative: a `JSON` column in Oracle, PostgreSQL or MySQL |
| Large distributed volumes | **It depends on the case** | Really large? Oracle handles terabytes on one server. Measure before distributing |
| Relationships between nodes, paths | **Graph** | It can also be solved with recursive SQL (`CONNECT BY`, `WITH RECURSIVE`), worse but enough if it is occasional |
| Cache, sessions, counters | **Key-value** | Almost always **alongside** a main database, never instead of it |
| Time series, telemetry | **Column-family** or a time-series database | MongoDB has had time-series collections since 5.0; Oracle, partitioning by date range |
| Reports, dashboards, BI | **Relational** or an analytical warehouse | Reporting tools speak SQL |

> [!WARNING]
> This table is a **starting point for analysis**, not an algorithm. Two projects on the same row of the table may end up with different solutions depending on the team, the budget, the applicable regulations and the existing infrastructure.

### 11.2 Three worked scenarios

**Scenario 1 · Academic management of a school (EduGest).**

- *Data:* structure set by regulations, stable for years, with M:N relationships and legal constraints (attempts, marks, official grade reports).
- *Volume:* 32 students in our example; 2,000 in a large school; a million or so if it were the whole Valencian Community. Nothing that does not fit on one server.
- *Queries:* unpredictable reports (head of studies, inspectorate, annual report), almost always aggregated over several entities.
- *Consistency:* a mark in an official grade report does not allow eventual consistency.
- **Decision: relational.** Declarative integrity and *ad hoc* queries are exactly what the problem asks for. *What we would lose with MongoDB:* foreign keys, uniqueness of combinations, convenient `JOIN`s and the ability to answer a question nobody had foreseen. *What we would gain:* reading the complete record in a single access, which is useful but not decisive.

**Scenario 2 · Product catalogue with variable attributes (practical 9.5).**

- *Data:* each product family has different features, and the list changes with each supplier.
- *Queries:* product page, listing by category with filters, average rating.
- *Consistency:* it is acceptable for the stock shown to be two seconds old; the **real** stock is checked when the order is confirmed.
- **Decision: document.** The relational model would force a table per product type, dozens of null columns or the *entity-attribute-value* pattern, which is awkward and slow. *What we would lose:* declarative integrity between product and category. *Honest nuance:* the **order and payment** of that same shop should be relational and transactional. Two models in the same application.

**Scenario 3 · Telemetry from the classroom sensors (practical 9.7).**

- *Data:* 40 classrooms × 3 measurements × 2 readings per minute ≈ 126 million rows a year, immutable and always with the same shape.
- *Queries:* "average CO₂ in classroom I-12 between 9:00 and 14:00 on Thursday": time ranges per device.
- *Consistency:* losing an isolated reading is not serious.
- **Decision: column-family, a time-series database or a MongoDB time-series collection.** The access pattern (partition key = sensor, clustering key = instant) fits the model. *Reasonable alternative:* Oracle with **date-range partitioning** and compression, which for a single school is probably more than enough and avoids adding one more technology to the system.

### 11.3 The cost that does not show up in *benchmarks*

When comparing two technologies, besides performance you have to weigh up:

- **Team learning.** Everyone knows SQL; far fewer people know the aggregation *pipeline*. A system that nobody knows how to maintain is a risk.
- **Tools.** Reports, dashboards, migrations, auditing and backups are much more standardised in the relational world.
- **Operations.** A replica set with sharding has more parts that can fail than a single server.
- **Reversibility.** Moving from relational to document is relatively easy (Oracle itself has JSON). Going back after two years of schema-less documents is much more expensive.
- **Regulations.** If there are personal data or official grade reports, traceability and retention weigh as much as latency.

### 11.4 Polyglot persistence

The normal situation in a real system is not to choose **one** database, but to use each one for what it is good at:

```mermaid
flowchart LR
    APP[School office application] --> O[(Oracle<br/>enrolment, grade reports, marks)]
    APP --> M[(MongoDB<br/>documents, content, history)]
    APP --> V[(Valkey<br/>sessions and cache)]
    O -. synchronisation process .-> M
```

This is **polyglot persistence**. It has one condition and one danger: the condition is that there must be **a single source of truth** for each piece of data (in the diagram, Oracle for enrolment); the danger is that each store adds backups, monitoring, permissions and knowledge to maintain.

### 11.5 An honest conclusion about EduGest

After the whole unit, the answer for our project is clear: **EduGest's academic management should stay in Oracle**. The data is structured and stable, the integrity rules are many and legally required, the queries are unpredictable and the volume is small. Choosing MongoDB here would mean trading guarantees we need for advantages we do not need.

At the same time, there are parts of a school where the document model fits very well: the repository of teaching materials and syllabuses, the archive of closed student records (immutable and queried as a whole), the website content, the platform's activity logs. Knowing **where** to put each thing —and being able to justify it— is what this unit teaches and the goal of RA7.

> [!IMPORTANT]
> The professional question is never "SQL or NoSQL?". It is: **"what is my data like, how will I query it, what guarantees do I need, how much will it grow and with what team will I maintain it?"**. The five answers together determine the technology. Any recommendation that is not preceded by those five answers is a fashion, not a technical decision.

---

## 12. Common errors

| Symptom | Cause | Solution |
|---|---|---|
| `MongoInvalidArgumentError: Update document requires atomic operators` | `updateOne`/`updateMany` without an operator: `{ name: "X" }` instead of `{ $set: { name: "X" } }` | Add `$set`. If you really want to replace the document, use `replaceOne` deliberately |
| `MongoServerError: E11000 duplicate key error … index: _id_` | You are inserting an `_id` that already exists | Use another `_id`, an `upsert` or let the server generate the `ObjectId`. Equivalent to `ORA-00001` |
| `matchedCount: 0` and "it does nothing" | The filter does not match: case (`Name` ≠ `name`), types (`"1"` ≠ `1`) or badly written dot notation | Test the same filter with `countDocuments()` before updating |
| A query on an array returns more documents than expected | Two conditions on the same array without `$elemMatch`: each one is met by a different element | Wrap the conditions in `$elemMatch` (§6.3) |
| `{ group: { code: "1DAM" } }` returns 0 documents | It compares the **whole** subdocument, with all its fields and in order | Use dot notation: `{ "group.code": "1DAM" }` |
| An aggregation gives inflated totals or filters wrongly | `$match` placed before `$unwind` when the condition is on the array element | Filter after the `$unwind`, or both before and after (§7.3) |
| `The positional operator did not find the match needed from the query` | `$` in the update with no condition on the array in the filter | Include the condition in the filter, or use `arrayFilters` / `$[]` |
| Dates do not sort or filter properly | They were stored as text (`"20/05/2026"`) instead of `ISODate(...)` | Convert to `Date`. It is the same mistake as using `VARCHAR2` for dates in Oracle (UD01) |
| The data appears in a database called `test` | You forgot `use edugest`; MongoDB created the database on the first `insert` | Check with `db`, and move the data with `mongodump`/`mongorestore` |
| A document that was valid yesterday is rejected today | A `$jsonSchema` validator has been added with `validationLevel: "strict"` | Fix the document, or temporarily switch to `moderate` / `warn` (§9.1) |
| The query works but is very slow with real data | The index is missing: `explain` shows `COLLSCAN` and a huge `totalDocsExamined` | `createIndex` on the filter field and check for `IXSCAN` (§9.3) |

## 13. Good practices

- **Design from the queries**, not from the entities: in the document model, the access pattern is the main requirement.
- **Declare the schema even if it is not mandatory**: a `$jsonSchema` validator from day one and unique indexes wherever the relational model would have `UNIQUE`.
- **Use the current methods** (`insertOne`, `updateMany`, `deleteOne`…) and avoid the deprecated ones: the command itself must state how many documents it affects.
- **Choose the right BSON type**: `ISODate` for dates and `NumberDecimal` for marks and amounts; never text for either.
- **Before an `updateMany` or a `deleteMany`, run the filter with `countDocuments()`**. There is no `ROLLBACK` to save you.
- **Duplicate only stable data** and document in the repository which fields are duplicated and which process keeps them consistent.
- **Do not embed arrays that grow without limit**: apply the subset pattern before getting close to 16 MB per document.
- **Measure with `explain("executionStats")`** and compare `nReturned` with `totalDocsExamined`, just as you read an execution plan in Oracle.
- **Enable authentication and apply least privilege** before exposing the service, and never write passwords in scripts (`passwordPrompt()`).
- **Test the restore** of `mongodump` backups, not just their creation.
- **Justify the choice of technology in writing** with the five criteria of §11.5: it is what you will be asked in a job interview and in practical 9.7.

---

{{< tarjetas titulo="Review the UD09 terms" >}}
- t: "Document"
  d: "A JSON/BSON record with fields and values, which can nest other documents."
- t: "Collection"
  d: "A set of documents; equivalent to a table, but without a fixed schema."
- t: "_id"
  d: "Mandatory, unique field that identifies each document in a collection."
- t: "BSON"
  d: "The binary JSON format used by MongoDB."
- t: "Embed"
  d: "Store related data inside the same document."
- t: "Aggregation pipeline"
  d: "A sequence of stages ($match, $group…) that transforms documents."
- t: "CAP"
  d: "Theorem: during a network failure you must choose between consistency and availability."
- t: "BASE"
  d: "Basically available, soft state and eventual consistency."
{{< /tarjetas >}}

## 14. Summary

| Key idea | Detail |
|---|---|
| NoSQL does not replace the relational model | It solves other problems: variable schema, horizontal scaling, self-contained aggregates. Coexistence is the norm |
| Flexible schema ≠ no schema | The schema moves from the DBMS to the application or to a `$jsonSchema` validator |
| Denormalisation is a decision | Stable data is duplicated so that what is used together is read together; volatile data is referenced |
| ACID versus BASE | BASE trades immediate consistency for availability; the CAP theorem forces a choice between C and A when the network splits |
| "NoSQL = no ACID" is false | MongoDB has always been atomic per document and has supported multi-document transactions since 4.0 |
| Four families | Key-value (cache, sessions), document (aggregates, catalogues), column-family (time series), graph (deep relationships) |
| MongoDB elements | Database → collection → document → field, with a mandatory, unique and immutable `_id`, and BSON types |
| CRUD | `insertOne`/`insertMany`, `find`/`findOne`, `updateOne`/`updateMany` with `$set`, `deleteOne`/`deleteMany`. Never the deprecated methods |
| Arrays and subdocuments | Dot notation; the filter is applied to **each** element; two conditions on the same array require `$elemMatch` |
| Aggregation | A pipeline of stages: `$match`≈`WHERE`, `$group`≈`GROUP BY`, `$unwind`≈`JOIN` with the child table, `$lookup`≈`LEFT JOIN` |
| Modelling | Embedded or referenced depending on cardinality, size (16 MB), joint reading and volatility |
| Integrity moves | Foreign keys, uniqueness of combinations and cascading deletes become application code |
| Security | Authentication disabled by default: `--auth`, built-in roles, least privilege, TLS and `mongodump` |
| Selection criteria | Data structure, expected queries, required guarantees, growth and team. For EduGest: Oracle |

---

## 15. Self-assessment

{{< quiz >}}
- q: "Which of these statements best describes what a NoSQL database is?"
  options: ["A database with no schema or guarantees of any kind", "A family of systems that give up some guarantees or conveniences of the relational model to obtain schema flexibility, horizontal scaling or very low latency", "The modern evolution that replaces relational databases", "A database that supports no query language at all"]
  answer: 1
  explain: "NoSQL is read as \"not only SQL\": these are systems with other design trade-offs, not an improved version or a replacement. They have their own query languages and, many of them, declarable schemas and transactional guarantees."
- q: "In a distributed system with a network partition, what does the CAP theorem say must be chosen?"
  options: ["Between consistency and partition tolerance", "Between availability and partition tolerance", "Between consistency and availability, because partition tolerance is not optional", "Nothing: with enough replicas all three can be guaranteed"]
  answer: 2
  explain: "Network partitions happen and cannot be avoided, so P is a given. The real decision is whether, during the partition, the system keeps responding with possibly out-of-date data (A) or rejects operations so as not to lose consistency (C)."
- q: "You want to store the reviews of a product that has thousands of them, and the product page only shows the 5 most recent. Which model is correct?"
  options: ["Embed all the reviews in the product document: that way they are read in one access", "Store them in a separate collection and, in addition, embed the 5 most recent in the product", "Store them only in a separate collection and always use `$lookup`", "Create a new database for the reviews"]
  answer: 1
  explain: "It is the subset pattern: an array that grows without limit would end up hitting the 16 MB per document, and a `$lookup` on every visit to the page is unnecessary if only five are shown. The third option works, but performs worse on the most frequent query."
- q: "`db.student_records.find({ \"enrolments.mark\": { $gte: 5, $lt: 6 } })` returns 26 of the 32 records, when only 18 students have a mark between 5 and 6. What is happening?"
  options: ["It is a known bug in MongoDB 8.0", "Each condition can be met by a different element of the array; `$elemMatch` is needed", "There is no index on `enrolments.mark`", "The two conditions must be written with `$and`"]
  answer: 1
  explain: "On an array, each operator is evaluated against all the elements independently, so it is enough for one mark to be >= 5 and another < 6. `$elemMatch` forces it to be the same element. The index affects speed, not the result, and `$and` would give the same."
- q: "What is the difference between `$unset: { phone: \"\" }` in MongoDB and `UPDATE … SET phone = NULL` in Oracle?"
  options: ["None: both leave the value empty", "`$unset` removes the field from the document, whereas in Oracle the column still exists with the value NULL", "`$unset` deletes the whole document", "In Oracle a column cannot be set to NULL"]
  answer: 1
  explain: "After the `$unset` the field is not there, and that document matches `{ phone: { $exists: false } }`. In the relational model the column is part of the table and the unknown value is represented with NULL, which can be queried with `IS NULL`."
- q: "In the aggregation pipeline, where should `$match` be placed and why?"
  options: ["At the end, to filter the already calculated result", "As early as possible, because it reduces the documents in the following stages and can use indexes; after `$group` it acts as HAVING", "Always immediately after `$group`", "It does not matter: the optimiser reorders the stages as it likes"]
  answer: 1
  explain: "The order is written by the programmer, and filtering first is the efficient approach. The exception is when the condition is on an array field and you have to wait for the `$unwind`, or when filtering by an aggregated value, in which case the later `$match` acts as HAVING."
- q: "You are going to migrate EduGest's `ENROLMENT` table to documents embedded in the student record. Which constraint is no longer guaranteed by the DBMS?"
  options: ["That the mark is between 0 and 10", "That the student number is unique", "That `module_id` points to a module that exists", "None: MongoDB checks them all"]
  answer: 2
  explain: "Declarative referential integrity does not exist in MongoDB: it has to be checked from the application. The range of the mark can be enforced with a `$jsonSchema` validator and the uniqueness of the student number with a unique index."
- q: "What does `db.student_records.replaceOne({ _id: 1 }, { name: \"Adrián\" })` do?"
  options: ["It changes only the `name` field and keeps the rest", "It gives an error because `$set` is missing", "It leaves the document with `_id: 1` and `name`, and removes all the other fields", "It inserts a new document"]
  answer: 2
  explain: "`replaceOne` replaces the whole document keeping only `_id`: studentNumber, group, contact and the enrolments disappear. The missing-operator error would be raised by `updateOne`, which is precisely the protection that prevents this kind of accidental destruction."
- q: "A freshly installed `mongod`, with the default configuration, …"
  options: ["Requires a username and password from the first start", "Does not require authentication, and since version 3.6 only listens on 127.0.0.1", "Does not require authentication and listens on all network interfaces", "Only accepts TLS-encrypted connections"]
  answer: 1
  explain: "Authorisation is disabled: you have to create the administrator and restart with `--auth`. Listening only on localhost since 3.6 mitigates the risk, but many guides recommend opening it with `bindIp: 0.0.0.0` before enabling authentication, and that is where the big leaks of 2015-2017 came from."
- q: "For the academic management of a school (enrolment, marks and grade reports), the reasoned technical choice is…"
  options: ["MongoDB, because the record is read in a single operation", "Oracle or another relational DBMS, because the data is stable, the integrity rules are many and legally required, and the reports are unpredictable", "Cassandra, because of the volume of data", "Any of them: at this scale it makes no difference"]
  answer: 1
  explain: "The decisive criterion is not the convenience of one read, but the guarantees needed and the variety of queries. Reading the record in one access is a real advantage of the document model, but a minor one compared with the declarative integrity and ad hoc queries that academic management requires."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · NoSQL concepts

{{< quiz >}}
- q: "What does the **CAP theorem** state?"
  options: ["A distributed system can only guarantee two of three at the same time: consistency, availability and partition tolerance", "Every system can guarantee all three at the same time", "It only applies to relational databases", "It is about the cost of licences"]
  answer: 0
  explain: "Since network partitions happen, in practice you choose between consistency and availability when there is a partition."
- q: "BASE (as opposed to ACID) means…"
  options: ["Basically available, soft state and eventual consistency", "Based on SQL and Extensions", "Blocking, Atomicity, Sequence and Writing", "Nothing"]
  answer: 0
  explain: "It prioritises availability and scalability, accepting that replicas converge over time."
- q: "A **key-value** store such as Redis is ideal for…"
  options: ["Caches and sessions: very fast access by key", "Queries with many JOINs", "Complex statistical analysis", "Modelling complex relationships"]
  answer: 0
  explain: "Its model is simple: a key and a value, with no queries by content."
- q: "**Graph** databases (e.g. Neo4j) stand out when…"
  options: ["The relationships between the data are what matters most (social networks, recommendations)", "Only numbers are stored", "There are no relationships", "Banking transactions are needed"]
  answer: 0
  explain: "Traversing relationships is their natural, fast operation."
- q: "MongoDB stores data as…"
  options: ["BSON documents grouped in collections", "Rows in tables", "Flat key-value pairs", "Nodes and edges"]
  answer: 0
  explain: "BSON is a binary representation of JSON with more data types."
- q: "What is roughly equivalent to a **table** in MongoDB?"
  options: ["A collection", "A document", "A field", "A database"]
  answer: 0
  explain: "Document ≈ row, field ≈ column, collection ≈ table."
{{< /quiz >}}

#### Test B · CRUD, modelling and decisions

{{< quiz >}}
- q: "What does `db.students.insertOne({ name: 'Ana', mark: 8 })` do?"
  options: ["It inserts a document into the `students` collection (which is created if it does not exist)", "It creates a table", "It deletes a document", "It gives an error if the collection does not exist"]
  answer: 0
  explain: "MongoDB creates the collection when the first document is inserted and automatically adds an `_id`."
- q: "How do you find the students with a mark greater than 7?"
  options: ["`db.students.find({ mark: { $gt: 7 } })`", "`db.students.find(mark > 7)`", "`SELECT * FROM students WHERE mark > 7`", "`db.students.get(7)`"]
  answer: 0
  explain: "Query operators start with `$`: `$gt`, `$lt`, `$in`, `$and`…"
- q: "What does `db.students.updateOne({ name: 'Ana' }, { $set: { mark: 9 } })` do?"
  options: ["It modifies only the `mark` field of the first matching document", "It replaces the whole document with `{ mark: 9 }`", "It updates all the documents", "It inserts a new document"]
  answer: 0
  explain: "Without `$set`, a replacement document would replace the whole document. `updateMany` updates all the matching ones."
- q: "In document modelling, **embedding** orders inside the customer document is appropriate when…"
  options: ["They are always queried together and their number is bounded", "There are millions of orders per customer", "Orders are queried independently of customers, unrelated to them", "It is never appropriate"]
  answer: 0
  explain: "If the subdocument grows without limit or is used separately, it is better to **reference** it with the `_id`."
- q: "What does the `$group` operator do in an aggregation?"
  options: ["It groups documents and calculates aggregates (sums, averages…)", "It sorts documents", "It deletes documents", "It creates users"]
  answer: 0
  explain: "It is equivalent to SQL's `GROUP BY` within a pipeline (`$match`, `$group`, `$sort`…)."
- q: "A banking transfer system with strict integrity rules usually fits better in…"
  options: ["A relational database with ACID transactions", "Always in MongoDB", "A key-value store without transactions", "A text file"]
  answer: 0
  explain: "It is not an absolute rule (MongoDB also supports transactions), but the relational model is the natural option."
{{< /quiz >}}

## References

- [MongoDB Manual (8.0)](https://www.mongodb.com/docs/manual/): official server documentation.
- [MongoDB: release notes for 8.0](https://www.mongodb.com/docs/manual/release-notes/8.0/).
- [MongoDB: CRUD operations](https://www.mongodb.com/docs/manual/crud/) and [query operators](https://www.mongodb.com/docs/manual/reference/operator/query/).
- [MongoDB: aggregation pipeline](https://www.mongodb.com/docs/manual/core/aggregation-pipeline/) and [available stages](https://www.mongodb.com/docs/manual/reference/operator/aggregation-pipeline/).
- [MongoDB: BSON types](https://www.mongodb.com/docs/manual/reference/bson-types/).
- [MongoDB: data modelling](https://www.mongodb.com/docs/manual/data-modeling/) and [schema validation](https://www.mongodb.com/docs/manual/core/schema-validation/).
- [MongoDB: indexes](https://www.mongodb.com/docs/manual/indexes/) and [transactions](https://www.mongodb.com/docs/manual/core/transactions/).
- [MongoDB: security checklist](https://www.mongodb.com/docs/manual/administration/security-checklist/), [authorisation](https://www.mongodb.com/docs/manual/core/authorization/) and [built-in roles](https://www.mongodb.com/docs/manual/reference/built-in-roles/).
- [MongoDB Shell (`mongosh`)](https://www.mongodb.com/docs/mongodb-shell/) and [Database Tools (`mongodump`)](https://www.mongodb.com/docs/database-tools/mongodump/).
- [Oracle AI Database 26ai: *JSON Developer's Guide*](https://docs.oracle.com/en/database/oracle/oracle-database/26/adjsn/index.html): `JSON` type, SQL/JSON and JSON-relational duality views.
- [Oracle AI Database 26ai: SQL Language Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/index.html).
- [Royal Decree 405/2023, of 29 May](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221) (in Spanish): RA7 and its assessment criteria for module 0484.
