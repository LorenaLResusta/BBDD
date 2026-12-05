---
title: "Relational model"
weight: 1
bookToc: true
math: true
---

# UD03 · The relational model


## Unit summary

**Overview:**
The **Relational Model**, devised by Edgar F. Codd at IBM in 1970, is the most widespread and commercially used logical data model in the world of databases. Unlike the Entity-Relationship model (EER), which is a conceptual abstraction tool for representing real-world information independently of the software, the Relational Model represents the logical structure of data through **relations (tables)** made up of **tuples (rows)** and **attributes (columns)**.

This unit studies in detail the mathematical and practical concepts that underpin the relational model: the formal structure of a table, the domain and typing of attributes, degree and cardinality, keys (candidate, primary, alternate and foreign), the semantics of null values (`NULL`) and the integrity rules (inherent and semantic). It also sets out a complete catalogue of **transformation rules for converting conceptual EER schemas into logical relational schemas**, illustrated with real examples, formal schemas and tables with real data.

{{< ra "RA6:a,b,c,d,e,f,h" "RA2:a,d,e" >}}

### Schedule

The unit takes **20 classroom hours** (9 of theory and 11 of practice).

{{< sesiones unidad="UD03" horas="20" >}}
items:
  - {h: 2, tipo: T, t: "Relation, attribute, domain, tuple, degree and cardinality. Keys", ref: "§1 and §2 · keys lab"}
  - {h: 2, tipo: T, t: "Constraints and referential integrity", ref: "§3 · integrity simulator"}
  - {h: 1, tipo: P, t: "Referential integrity simulator", ref: "Practical 3.2"}
  - {h: 2, tipo: T, t: "Transformation rules (I): entities, weak entities and attributes", ref: "§4.1 to §4.3 · transformer"}
  - {h: 2, tipo: T, t: "Transformation rules (II): relationships and hierarchies. Examples", ref: "§4.4 to §4.9 and §5"}
  - {h: 2, tipo: P, t: "Library: from E/R to tables", ref: "Practical 3.1"}
  - {h: 1, tipo: T, t: "Constraints that cannot be represented, and tools", ref: "§6 and §7"}
  - {h: 1, tipo: P, t: "Three ways of transforming a hierarchy", ref: "Practical 3.3"}
  - {h: 2, tipo: P, t: "EduGest logical model", ref: "§8 and EduGest-3 project"}
  - {h: 2, tipo: P, t: "Transformation tasks 1 and 2 (shipping company and school)", ref: "Tasks 1 and 2"}
  - {h: 1, tipo: P, t: "Reverse engineering a schema", ref: "Practical 3.4"}
  - {h: 1, tipo: P, t: "Constraint catalogue for a hotel", ref: "Practical 3.5"}
  - {h: 1, tipo: P, t: "Transformation exercise bank (block 1)", ref: "Exercises 1 to 5"}
autonomo:
  - "Transformation tasks 3 to 7 (E/R → relational)"
  - "Practical 3.6"
  - "Bank of 20 exercises (blocks 2 and 3)"
{{< /sesiones >}}

> [!IMPORTANT]
> This unit is the **bridge** between design and implementation: what you decide here (keys, nulls, delete policies) determines how the tables are created in UD05. A design error you do not detect now is paid for later with wrong data.

### Learning objectives

When you finish this unit you will be able to:

- Describe the elements of the relational model: relation, attribute, domain, tuple, degree and cardinality.
- Identify candidate, primary, alternate and foreign keys, and the semantics of the `NULL` value.
- Apply the entity, referential and domain integrity rules, and choose the right delete policy.
- Transform an extended E/R diagram into a relational schema by applying systematic rules.
- Document the constraints that the logical model cannot express.

{{< diagrama src="relational-table-anatomy.svg" caption="Anatomy of a relation in the relational model" >}}

---


{{< sesion n="1" h="2" tipo="t" >}}Elements of the model and keys{{< /sesion >}}

## 1. Fundamental Concepts of the Relational Model

### 1.1 Definition of Relation (Table)

In the Relational Model, the basic unit of storage is the **relation**, a mathematical term that in computing practice is called a **table**.

A relation is defined as a subset of the Cartesian product of a family of domains $D_1 \times D_2 \times \dots \times D_n$. Graphically, a relation is a two-dimensional structure made up of rows and columns:

- **A crucial difference in terms:** In the Entity-Relationship model (EER), the word *"Relationship"* refers to an association or link between two entities (e.g. the customer `BUYS` products). In the Relational Model, by contrast, the word *"Relation"* designates a **complete table of data**.

---

### 1.2 Attributes, Domains, Degree and Cardinality

The following concepts are used to characterise a table mathematically:

1. **Attribute (Field or Column):** Represents a property or characteristic of the entity or relationship the table describes. Each column has a unique name in the table and a specified data type.
2. **Domain:** The set of atomic values an attribute can take. It is defined by the data type and, optionally, an additional constraint (for example, "age between 0 and 120"). Several different attributes can share the same domain (for example, `contract_date` and `birth_date` share the `DATE` domain).
3. **Degree:** The total number of attributes (columns) that make up the table. A table with 5 columns has a **degree of 5**.
4. **Cardinality:** The total number of tuples (rows or records) stored in the table at a given moment. Unlike the degree (which is fixed once the schema is designed), cardinality is dynamic and changes constantly as rows are inserted or deleted.

---

{{% curiosidad titulo="Codd and the two kinds of \"missing data\"" %}}
Codd himself later proposed distinguishing between a value that is **missing but applicable** and one that is **not applicable**. Real DBMSs kept a single null value (`NULL`), and many surprises come from that: comparing two nulls with `=` does not give "true" but "unknown", because nobody knows whether they are equal.
{{% /curiosidad %}}

### 1.3 Tuples (Rows) and the Semantics of Null Values (NULL)

- **Tuple (Row, Record or Occurrence):** Each individual row of the table represents a specific instance of the real-world entity or relationship. Each tuple has a value for every attribute of the table; the order of the columns is not significant (see section 3.1).
- **Null values (`NULL`):** Represent the **absence of a value**, an unknown or not applicable value.
  - *Important semantic difference:* The `NULL` value is not the same as the number zero (`0`) or an empty text string (`""`). A zero in `balance` means the balance is 0 euros; a `NULL` in `balance` means the balance is unknown.
  - *Note on Oracle:* in Oracle, the DBMS we will use, the empty string `''` is stored as `NULL`. This is a peculiarity of Oracle, not of the relational model.

---

{{% curiosidad titulo="Codd's rules" %}}
In 1985 Codd published a list of 12 rules (numbered 1 to 12, plus a "rule 0") that a system had to meet to be truly called relational. Hardly any commercial DBMS meets them all, but they are still the reference benchmark.
{{% /curiosidad %}}

## 2. Keys in Depth

Keys are the fundamental pillar for guaranteeing that rows are unique and for establishing integrity links between tables.

{{< diagrama src="eer-to-relational-rules.svg" caption="EER to relational transformation rules" >}}

### 2.1 Candidate Key and Primary Key (PK)

- **Candidate key:** An attribute or minimal set of attributes whose values uniquely identify each tuple of a relation, with no proper subset of those attributes able to identify it.
- **Primary Key (PK):** The candidate key explicitly chosen by the database designer as the main identifier of the table's tuples. As an absolute rule of the relational model, **no primary key attribute can be null (`NOT NULL`) and no two rows can have the same primary key value**. In a composite key the whole combination is compared: each attribute on its own may be repeated (see section 2.4).

---

### 2.2 Alternate Keys

Any candidate key that has not been chosen as the primary key becomes an **alternate key**. In the relational schema, alternate keys are marked with the uniqueness constraint (UK, *unique key*): they prevent two rows from repeating the same value.

> [!NOTE]
> **Example:** In the `CUSTOMER` table, if we have the field `customer_id` (internal auto-increment) and the field `id_card`, both are candidate keys. We choose `customer_id` as the **Primary Key (PK)** and state that `id_card` is an **Alternate Key (UK)**.

---

### 2.3 Foreign Key (FK)

A **Foreign Key (FK)** is an attribute (or set of attributes) in a table whose values must match the values of the primary key (or of an alternate key) of another table (or of the same table in recursive relationships), or else be null if participation is optional.

Foreign keys represent the relationships of the EER model in the logical relational schema.

---

### 2.4 Composite Primary Keys

When a single column is not enough to identify a row uniquely, the primary key is made up of two or more attributes combined.

> [!NOTE]
> **Example of a composite key:**
> In a university enrolment table `ENROLMENT`, the primary key is made up of `(student_id, subject_id)`. A student can enrol in several subjects and a subject has several students, but the combination of a specific student in a specific subject is unique.

> [!CAUTION]
> **A key is not discovered by looking at today's data.** The fact that no value repeats in the sample does not prove it cannot repeat tomorrow. The key is decided by the **meaning** of the problem: can two students have the same name? Can the value change over time? Can it be missing?

#### Lab: is it a key?

With real data from the EduGest `STUDENT` table, test which sets of columns identify each row. Notice the `NULL` in `dni` and the repeated surnames.

{{< claves >}}

{{< quiz >}}
- q: "In the sample above, `(nombre, apellidos)` does not repeat. Is it a good primary key for `STUDENT`?"
  options: ["Yes, it identifies every row", "No: two different students can have the same name and names change", "Yes, as long as it is declared mandatory", "Only if `localidad` is added as well"]
  answer: 1
  explain: "Not repeating **today** does not make it a key. A primary key must be stable, not null and unique by meaning. That is why `id_alumno` (artificial) is used and the student number is protected with a uniqueness constraint (UK)."
- q: "`dni` contains some `NULL` values in the sample. What role can that column have?"
  options: ["Primary key", "Alternate key (UK), but not primary key", "None: it cannot be a key of any kind", "Foreign key"]
  answer: 1
  explain: "A primary key does not allow nulls (entity integrity). An alternate key (UK) does allow nulls, although in practice the ID card number should be mandatory if it is business data."
{{< /quiz >}}

---

{{< sesion n="2" h="2" tipo="t" >}}Constraints and referential integrity{{< /sesion >}}

## 3. Constraints of the Relational Model

### 3.1 Constraints Inherent to the Model

These are structural rules imposed automatically by the mathematical definition of the relational model itself:

1. **Uniqueness of tuples:** There cannot be two identical tuples in the same relation (they must differ at least in the primary key).
2. **Tuples are unordered:** The order in which rows are stored is not significant. A query returns the same data regardless of how it is laid out on disk.
3. **Attributes are unordered:** The order of the columns does not change the semantic meaning of the relation.
4. **Atomicity of attributes (scalar attributes):** Each cell of the table, at the intersection of a row and a column, can only hold a **single atomic value** belonging to the domain (lists or arrays are not allowed inside a cell).

---

### 3.2 Semantic or User Constraints (PK, UK, mandatory, row rules)

These are business rules explicitly defined by the database designer (later, in UD05, you will learn to declare them in a DBMS):

- **Primary key (PK):** identifies each row (guarantees uniqueness and non-nullity).
- **Alternate key (UK):** guarantees there are no duplicate values (allows nulls unless stated otherwise).
- **Mandatory attribute:** the attribute must always have a value.
- **Row rule:** a logical condition each row must meet on its own (for example, "the price is greater than 0" or "the age is at least 18").

---

### 3.3 Referential Integrity and Delete/Update Policies

**Referential integrity** requires that the values stored in a foreign key (`FK`) already exist in the primary key (`PK`) of the referenced table.

When you try to delete or update a row in the parent table (the table containing the `PK`), the DBMS can apply one of the following 4 **referential integrity policies**:

1. **Cascade:**
   When a tuple in the parent table is deleted or modified, the DBMS automatically deletes or updates all the tuples in the child table that contained that foreign key.

2. **Restrict:**
   The DBMS prevents and rejects the deletion or modification of the parent tuple while there are child tuples referencing it.

3. **Set null:**
   When the parent tuple is deleted or updated, the DBMS automatically sets the foreign key value to `NULL` in all the affected child tuples.

4. **Set default:**
   When the parent tuple is deleted or updated, the DBMS assigns a previously configured default value to the foreign key in the child tuples.

---

> [!WARNING]
> **Not every DBMS offers every policy.** Almost all allow cascade delete and set null, but many do not allow a change of primary key to be propagated. That is why primary keys should be **stable**. Oracle, for example, only offers `ON DELETE CASCADE` and `ON DELETE SET NULL` (or rejection): it has no `ON UPDATE` and no set default. In UD05 you will check what the DBMS we use offers.

> [!TIP]
> **Which policy do I choose?** Ask yourself this about the child row: *does it make sense for it to go on existing without the parent row?*
> - **No** (an enrolment without a student) → `CASCADE`.
> - **Yes, but it needs reviewing** (a student whose group disappears) → `SET NULL`, with the column optional.
> - **It must never happen by accident** (a department with employees) → reject (the most prudent option).

#### Lab: referential integrity simulator

Change the foreign key policy, try to delete, change and insert rows, and read the messages explaining why each operation is rejected. Then repeat the experiment making the attribute mandatory.

{{< integridad >}}

{{< quiz >}}
- q: "The FK `matricula.id_alumno` must delete the enrolment when the student is deleted. Which policy do you declare?"
  options: ["Restrict", "Cascade delete", "Set null", "Set default"]
  answer: 1
  explain: "The enrolment means nothing without its student: it is deleted in cascade. Set null would leave enrolments without a student and restrict would prevent the student from being deleted."
- q: "In the simulator, why does set null fail if `cod_grupo` is mandatory?"
  options: ["Because no DBMS supports set null", "Because the policy requires putting NULL in a column that does not allow it", "Because the group does not exist", "Because the changes have not been committed"]
  answer: 1
  explain: "Set null and mandatory contradict each other: the DBMS cannot meet both rules at once. You have to choose one or the other."
{{< /quiz >}}

---

{{< sesion n="3" h="1" tipo="p" practica="3.2" >}}Referential integrity simulator{{< /sesion >}}

Practical 3.2 is done on the [practicals page (Spanish)](https://lorenalresusta.github.io/BBDD/ud03-modelo-relacional/ud03-practicas/), with pencil and paper, and will be implemented in UD05.

---

{{< sesion n="4" h="2" tipo="t" >}}Transformation rules (I){{< /sesion >}}

## 4. Transformation Rules from the EER Model to the Relational Model

To transform a conceptual EER diagram into a logical relational schema methodically, the rules in this section are applied. Each rule comes with **a complete example**, with the same structure you will see in all of them:

1. the starting **Chen diagram**;
2. the resulting **relational schema**, written in the notation used in the practicals (PK, FK, UK, NN);
3. the **general pattern** with abstract entities `A`, `B`, `C` and attributes `a0`, `a1`, `b0`… (`a0` is always the identifier of `A`);
4. some **sample rows** to check that the constraints do what they should.

> [!NOTE]
> **Schema notation.** Each table is written with its columns and, below them, its constraints:
> **PK** = primary key · **FK** = foreign key (`column → TABLE`) · **UK** = alternate key (*unique*) · **NN** = not null (mandatory).
> It is the same notation as in the [transformation tasks (Spanish)](https://lorenalresusta.github.io/BBDD/ud03-modelo-relacional/ud03-practicas/#tareas-de-transformación-del-er-al-modelo-relacional).

---

### 4.1 Transforming Strong Entities

- **Rule:** Each strong entity in the EER diagram becomes an independent **table (relation)**.
  - The simple attributes of the entity become **columns** of the table.
  - The main identifying attribute of the entity becomes the **Primary Key (PK)** of the table.
  - Candidate identifiers (alternate keys) become **UK**. Since they identify, they also carry **NN**.

#### Example 4.1 · The STUDENT entity

At the school, each student has a student number assigned by the regional education authority. They also have an ID card number, which does not repeat, but the student number is chosen as the main identifier.

{{< figura src="ud03/teo-41-alumno.svg" alt="STUDENT entity with the attributes nia (identifier, underlined), dni (alternate key, dotted underline), nombre and fecha_nac" caption="Strong entity with an identifier (nia) and an alternate key (dni)" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
STUDENT (student_number, id_card, name, birth_date)
   PK:  student_number
   UK:  id_card
   NN:  id_card
```
- `student_number` is the **PK**: it does not repeat and cannot be null.
- `id_card` is **UK** because it also identifies, and **NN** because a candidate key with no value would identify nobody.
- `name` and `birth_date` are normal columns. If the requirements said they were mandatory, they would also carry NN.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0 identifier, a1, a2, a3 alternate key)

A (a0, a1, a2, a3)
   PK:  a0
   UK:  a3
   NN:  a3
```
{{% /tab %}}
{{% tab "With data" %}}
| student_number (PK) | id_card (UK) | name | birth_date |
|---|---|---|---|
| 10234567 | 48123456P | Paula Ortiz | 2006-03-14 |
| 10234568 | 21456789K | Izan Pastor | 2005-11-02 |
| 10234569 | 74222333B | Lucía Sempere | 2006-07-29 |

A fourth row with the ID card `48123456P` would be rejected by the **UK**, even if its student number were different.
{{% /tab %}}
{{< /tabs >}}

---

### 4.2 Transforming Weak Entities (by Identification and by Existence)

- **Rule:** A weak entity becomes an **independent table**.
  - **Weak by identification (ID):** The primary key of the resulting table is a **composite key** made up of the primary key of the owning strong entity (propagated as an `FK`) combined with the partial discriminator of the weak entity.
  - **Weak by existence (E):** If the weak entity has its own unique identifier, that is its PK. The primary key of the strong entity is propagated as a **mandatory FK (NN)**. This is the usual case of a 1:N relationship with mandatory participation, covered in more detail in section 4.4.

#### Example 4.2-a · Weak by identification: BUILDING and ROOM

Rooms are numbered **within each building**: building A has a room 1 and so does building B. The room number on its own does not identify: it is a **discriminator** (dashed underline).

{{< figura src="ud03/teo-42a-edificio-aula.svg" alt="BUILDING (cod_edificio, nombre) is related through the identifying relationship tiene (label ID) to the weak entity ROOM (num_aula discriminator, capacidad); BUILDING (1,1), ROOM (1,N)" caption="Weak entity by identification: double rectangle and ID label" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
BUILDING (building_code, name)
   PK:  building_code

ROOM (building_code, room_number, capacity)
   PK:  (building_code, room_number)
   FK:  building_code → BUILDING
```
- The `has` relationship **does not create a table**: it is absorbed into `ROOM`.
- `building_code` is both **part of the PK** and an **FK**. Since it is part of the PK, it is already mandatory: there is no need to write NN.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (weak, discriminator a0) ──ID── B (b0)
            Identity constraint

A (a0, a1, aB)
   PK:  (a0, aB)
   FK:  aB → B

B (b0, b1)
   PK:  b0
```
{{% /tab %}}
{{% tab "With data" %}}
**BUILDING**

| building_code (PK) | name |
|---|---|
| A | Main building |
| B | Workshops |

**ROOM**

| building_code (PK, FK) | room_number (PK) | capacity |
|---|---|---|
| A | 1 | 30 |
| A | 2 | 24 |
| B | 1 | 20 |

The value `1` of `room_number` repeats, but the pair `(A, 1)` does not. Inserting `(C, 3)` would fail: building `C` does not exist (**FK**).
{{% /tab %}}
{{< /tabs >}}

#### Example 4.2-b · Weak by existence: CUSTOMER and ORDER

An order has its own number, which never repeats, but it **cannot exist without the customer** who places it (mark **E**).

{{< figura src="ud03/teo-42b-cliente-pedido.svg" alt="CUSTOMER (cod_cliente, nombre) places ORDER (num_pedido, fecha); CUSTOMER (1,1), ORDER (0,N), with the existence dependency mark E next to ORDER" caption="Weak entity by existence: it has its own identifier" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
CUSTOMER (customer_code, name)
   PK:  customer_code

CUSTOMER_ORDER (order_number, order_date, customer_code)
   PK:  order_number
   FK:  customer_code → CUSTOMER
   NN:  customer_code
```
- The PK of `CUSTOMER_ORDER` is just `order_number`: it does not need the customer to be identified.
- The existence dependency becomes **NN** on the FK: there are no "orphan" orders.
- When a customer is deleted, the usual policy is **cascade** (their orders are deleted) or **restrict** (deletion is not allowed). It is decided in UD05.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──E── R ── B (b0, b1)     (A depends on B)

A (a0, a1, aB)
   PK:  a0
   FK:  aB → B
   NN:  aB
```
{{% /tab %}}
{{% tab "With data" %}}
| order_number (PK) | order_date | customer_code (FK, NN) |
|---|---|---|
| 5001 | 2026-10-04 | C01 |
| 5002 | 2026-10-04 | C02 |
| 5003 | 2026-10-05 | C01 |

Inserting `(5004, 2026-10-06, NULL)` would fail because of the **NN**.
{{% /tab %}}
{{< /tabs >}}

> [!TIP]
> **ID or E?** Ask yourself: *does the weak entity's identifier repeat between different owners?* If it repeats (room 1 in building A, room 1 in building B), it is by **identification** and the PK is composite. If it does not repeat (order 5001 is unique across the whole company), it is by **existence** and a mandatory FK is enough.

---

### 4.3 Transforming Composite and Multivalued Attributes

These are the **preparatory rules**: they are applied before the others and are based on first normal form (UD04), which requires each column to store **a single atomic value**.

1. **Composite attributes:** They are removed by spreading each of their simple sub-attributes out as individual columns of the table itself. The "parent" composite attribute disappears.
2. **Multivalued attributes ($N$):** A **new independent table** is created to hold the multivalued attribute. The primary key of this new table is the combination of the primary key of the original entity and the multivalued attribute itself.

#### Example 4.3 · PERSON with an address and several phone numbers

{{< figura src="ud03/teo-43-persona.svg" alt="PERSON entity with dni (identifier), nombre, the composite attribute direccion (calle, numero, ciudad) and the multivalued attribute telefono (double oval)" caption="Composite attribute (address) and multivalued attribute (phone, double oval)" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
PERSON (id_card, name, street, street_number, city)
   PK:  id_card

PHONE (id_card, phone)
   PK:  (id_card, phone)
   FK:  id_card → PERSON
```
- `address` does not appear as a column: it is replaced by `street`, `street_number` and `city`.
- `phone` is taken out of `PERSON`. If it were left inside, "600111222, 965000000" would have to be stored in a single cell, or columns `phone1`, `phone2`… would have to be created without knowing how many are needed.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1, a2 multivalued (n), a3)

A (a0, a1, a3)
   PK:  a0

A2 (a0, a2)
   PK:  (a0, a2)
   FK:  a0 → A
```
{{% /tab %}}
{{% tab "With data" %}}
**PERSON**

| id_card (PK) | name | street | street_number | city |
|---|---|---|---|---|
| 48123456P | Paula Ortiz | Lillo Juan | 128 | Sant Vicent del Raspeig |
| 21456789K | Izan Pastor | Alfonso X | 12 | Alicante |

**PHONE**

| id_card (PK, FK) | phone (PK) |
|---|---|
| 48123456P | 600111222 |
| 48123456P | 965000000 |
| 21456789K | 611222333 |

Paula has two phone numbers: two rows. Repeating `(48123456P, 600111222)` would violate the **PK**.
{{% /tab %}}
{{< /tabs >}}

> [!NOTE]
> **Exception:** if the multivalued value cannot repeat between different entities (for example, a corporate email that belongs to only one person), the value itself is enough as PK: `EMAIL (email, id_card)` with PK: `email`, FK: `id_card → PERSON`, NN: `id_card`.

> [!WARNING]
> **Semantic loss.** If the diagram requires a minimum of 1 ("every person has at least one phone number"), the tables cannot guarantee it: a person can be inserted with no row in `PHONE`. It has to be recorded (section 6).

#### Lab: from E/R to tables

This transformer applies the rules of section 4 and produces the formal relational schema. Start with the cases from this session (weak, multivalued) and come back to it in the next one.

{{< er-a-relacional >}}

---

{{< sesion n="5" h="2" tipo="t" >}}Transformation rules (II): relationships and hierarchies{{< /sesion >}}

### 4.4 Transforming 1:N Binary Relationships

- **Rule (key propagation):** No new table is created. The primary key of the entity on the "1" side is taken and **propagated as a foreign key (`FK`)** to the table resulting from the entity on the "N" side.
- If the relationship had descriptive attributes of its own, they are also moved as columns to the table on the "N" side.
- If participation on the "N" side is mandatory (minimum cardinality 1), the FK must be mandatory (**NN**).
- If the key on the "1" side is **composite**, the FK is composite too: **all** its columns travel together.

> [!TIP]
> **A trick to get it right:** the key travels **towards the N side**. Think of a row on the N side: an employee has **one** department, so it fits in a column. A department has **many** employees, who do not fit in a column.

#### Example 4.4-a · Optional participation: EMPLOYEE and DEPARTMENT (0,1)

Each employee works in **at most** one department (there may be newly hired employees not yet assigned). A department has many employees. The relationship stores the start date.

{{< figura src="ud03/teo-44a-emp-dep-opcional.svg" alt="EMPLOYEE (dni, nombre) works in DEPARTMENT (cod_dep, nombre); next to DEPARTMENT (0,1), next to EMPLOYEE (0,N); attribute fecha_alta on the relationship" caption="1:N relationship with optional participation of the employee" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
DEPARTMENT (dept_code, name)
   PK:  dept_code

EMPLOYEE (id_card, name, dept_code, start_date)
   PK:  id_card
   FK:  dept_code → DEPARTMENT
```
- `dept_code` travels to `EMPLOYEE` (N side) as an **FK**.
- `start_date`, an attribute of the relationship, travels with it.
- No NN: the minimum next to DEPARTMENT is 0, so `dept_code` allows nulls.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──N── R ──1── B (b0, b1)

A (a0, a1, aB)
   PK:  a0
   FK:  aB → B

B (b0, b1)
   PK:  b0
```
{{% /tab %}}
{{% tab "With data" %}}
**DEPARTMENT**

| dept_code (PK) | name |
|---|---|
| INF | IT |
| ADM | Administration |

**EMPLOYEE**

| id_card (PK) | name | dept_code (FK) | start_date |
|---|---|---|---|
| 11111111H | Marta Lloret | INF | 2020-09-01 |
| 22222222J | Andrés Gil | INF | 2023-09-01 |
| 33333333P | Sara Vidal | `NULL` | `NULL` |

Sara does not have a department yet: the FK is null and that is valid.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.4-b · Mandatory participation: (1,1)

If the requirements say that **every employee must belong to a department**, the minimum next to DEPARTMENT becomes 1.

{{< figura src="ud03/teo-44b-emp-dep-obligatoria.svg" alt="EMPLOYEE works in DEPARTMENT; next to DEPARTMENT (1,1), next to EMPLOYEE (1,N)" caption="1:N relationship with mandatory participation of the employee" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
DEPARTMENT (dept_code, name)
   PK:  dept_code

EMPLOYEE (id_card, name, dept_code, start_date)
   PK:  id_card
   FK:  dept_code → DEPARTMENT
   NN:  dept_code
```
The only difference from 4.4-a is the **NN**: now Sara's row with a null `dept_code` would be rejected.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──E── R ── B (b0, b1)     (minimum 1 next to B)

A (a0, a1, aB)
   PK:  a0
   FK:  aB → B
   NN:  aB
```
{{% /tab %}}
{{< /tabs >}}

> [!WARNING]
> **Semantic loss.** Next to EMPLOYEE it says **(1,N)**: every department has **at least one** employee. That **cannot** be guaranteed with keys: nothing prevents a department with no employees from being inserted. This is the case in the PDF figure where the **E** mark is on the 1 side. It is recorded as a constraint that cannot be represented and is controlled in the implementation (UD08).

#### Example 4.4-c · Composite foreign key: SESSION and ROOM

Now the 1 side is `ROOM`, whose key is **composite** `(building_code, room_number)` (example 4.2-a). Each class session takes place in a room.

{{< figura src="ud03/teo-44c-sesion-aula.svg" alt="SESSION (id_sesion, dia, hora) takes place in ROOM (cod_edificio and num_aula as composite identifier, capacidad); next to ROOM (1,1), next to SESSION (0,N)" caption="The key on the 1 side is composite: the foreign key will be too" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
CLASS_SESSION (session_id, weekday, start_time, building_code, room_number)
   PK:  session_id
   FK:  (building_code, room_number) → ROOM
   NN:  building_code, room_number
```
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──N── R ──1── B (b0, b1)      with PK of B = (b0, b1)

A (a0, a1, aB0, aB1)
   PK:  a0
   FK:  (aB0, aB1) → B
```
{{% /tab %}}
{{% tab "With data" %}}
| session_id (PK) | weekday | start_time | building_code (FK) | room_number (FK) |
|---|---|---|---|---|
| 1 | Mon | 08:00 | A | 1 |
| 2 | Mon | 09:00 | B | 1 |
| 3 | Tue | 08:00 | A | 2 |

`(B, 2)` does not exist in `ROOM` (see 4.2-a): a session in that room would be rejected.
{{% /tab %}}
{{< /tabs >}}

> [!CAUTION]
> **Common mistake:** writing two separate FKs, `building_code → BUILDING` and `room_number → ROOM`. With two separate FKs the pair `(B, 2)` would be accepted, because building B exists and *some* room 2 exists. A foreign key **always points to the complete PK** of the referenced table: if the PK is simple, the FK is simple; if it is composite, the FK is composite.

---

### 4.5 Transforming N:M Binary Relationships

- **Rule (intermediate table):** A **new relationship table** must be created.
  - The primary key of this new table is a **composite key** formed by joining the primary keys of both participating entities (double key propagation).
  - Each of these keys works separately as a foreign key (`FK`) to its corresponding table.
  - The attributes of the $N:M$ relationship itself are added as columns of this new table.

#### Example 4.5 · STUDENT takes MODULE

{{< figura src="ud03/teo-45-alumno-modulo.svg" alt="STUDENT (nia, nombre) takes MODULE (cod_modulo, nombre) with the attribute nota; next to STUDENT (0,N), next to MODULE (1,N)" caption="N:M relationship with its own attribute (mark)" >}}

{{% paso-a-paso titulo="From N:M to tables: STUDENT and MODULE" %}}
{{% etapa titulo="1. The diagram" %}}
A student takes many modules and a module has many students: an **N:M** relationship with the attribute `mark`.
{{% /etapa %}}
{{% etapa titulo="2. The entities become tables" %}}
`STUDENT(student_number PK, name)` and `MODULE(module_code PK, name)`. Each strong entity becomes a table with its key.
{{% /etapa %}}
{{% etapa titulo="3. The N:M relationship becomes a table" %}}
You cannot put an FK in either table without repeating rows (a student would have to store several modules in one cell), so an **intermediate table** `TAKES` is created.
{{% /etapa %}}
{{% etapa titulo="4. Its key" %}}
The two foreign keys together form the composite PK `(student_number, module_code)`. That way a student does not take the same module twice.
{{% /etapa %}}
{{% etapa titulo="5. The relationship attributes" %}}
`mark` goes in `TAKES`: it depends on the student-module pair, not on just one of them.
{{% /etapa %}}
{{% etapa titulo="6. Result" %}}
`TAKES(student_number PK,FK → STUDENT · module_code PK,FK → MODULE · mark)`
{{% /etapa %}}
{{% /paso-a-paso %}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
STUDENT (student_number, name)
   PK:  student_number

MODULE (module_code, name)
   PK:  module_code

TAKES (student_number, module_code, mark)
   PK:  (student_number, module_code)
   FK:  student_number → STUDENT
   FK:  module_code    → MODULE
```
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──N── R (r1) ──M── B (b0, b1)

A (a0, a1)          B (b0, b1)
   PK:  a0             PK:  b0

R (rA, rB, r1)
   PK:  (rA, rB)
   FK:  rA → A
   FK:  rB → B
```
{{% /tab %}}
{{% tab "With data" %}}
**STUDENT**

| student_number (PK) | name |
|---|---|
| 10234567 | Paula Ortiz |
| 10234568 | Izan Pastor |

**MODULE**

| module_code (PK) | name |
|---|---|
| 0484 | Databases |
| 0485 | Programming |

**TAKES**

| student_number (PK, FK) | module_code (PK, FK) | mark |
|---|---|---|
| 10234567 | 0484 | 8.5 |
| 10234567 | 0485 | 7 |
| 10234568 | 0484 | 6.25 |

Each value of `student_number` and of `module_code` repeats, but no **pair** repeats.
{{% /tab %}}
{{< /tabs >}}

> [!NOTE]
> **What if the pair can repeat?** If a student can take the same module in several exam sittings and each mark must be stored, the pair `(student_number, module_code)` is no longer enough: the attribute that distinguishes the repetitions is added to the PK, `TAKES (student_number, module_code, sitting, mark)` with PK: `(student_number, module_code, sitting)`.

> [!WARNING]
> **Semantic loss.** The (1,N) next to MODULE says that **every student takes at least one module**. The `TAKES` table cannot force each student to have a row: it is recorded.

---

### 4.6 Transforming 1:1 Binary Relationships

There are 3 alternatives depending on the minimum participation cardinalities:

1. **Optional participation on both sides (0,1)-(0,1):** there are two valid solutions. The simplest propagates the key of one entity to the table of the other as an FK with a uniqueness constraint (UK) that **allows nulls** (this is what EduGest uses for tutoring). If you want to avoid nulls, an intermediate table is created with the key of one entity as PK and the key of the other as a mandatory UK.
2. **Mandatory participation on one side and optional on the other (0,1)-(1,1):** the foreign key goes in the table of the entity whose participation is **mandatory**, referencing the other, as a mandatory and unique FK (UK + NN). That way it does not need to allow nulls.
3. **Mandatory participation on both sides (1,1)-(1,1):** both entities can be merged into a **single table** that groups all the attributes, as long as they really describe the same object.

> [!NOTE]
> In the interactive transformer, rule 2 shows up like this: if "each A must have a B" (minimum 1) and not the other way round, the foreign key is in A.

#### Example 4.6-a · (0,1)-(0,1): EMPLOYEE uses LOCKER

An employee may have a locker or none, and a locker may be free.

{{< figura src="ud03/teo-46a-empleado-taquilla.svg" alt="EMPLOYEE (dni, nombre) uses LOCKER (num_taquilla, planta) with the attribute fecha_entrega; (0,1) next to each entity" caption="1:1 relationship with optional participation on both sides" >}}

{{< tabs >}}
{{% tab "Option 1: intermediate table" %}}
```text
EMPLOYEE (id_card, name)          LOCKER (locker_number, floor)
   PK:  id_card                      PK:  locker_number

USES (locker_number, id_card, handover_date)
   PK:  locker_number
   UK:  id_card
   FK:  locker_number → LOCKER
   FK:  id_card       → EMPLOYEE
   NN:  id_card
```
- **PK** on `locker_number`: a locker appears at most once.
- **UK** on `id_card`: an employee appears at most once. This guarantees the "1" on both sides.
- There are no nulls: if a locker is free, it simply has no row in `USES`.
{{% /tab %}}
{{% tab "Option 2: unique FK with nulls" %}}
```text
EMPLOYEE (id_card, name)
   PK:  id_card

LOCKER (locker_number, floor, id_card, handover_date)
   PK:  locker_number
   UK:  id_card
   FK:  id_card → EMPLOYEE
```
Fewer tables, but `id_card` and `handover_date` are `NULL` for free lockers.

> **Note:** in Oracle, a single-column UK allows several rows with `NULL`, because `NULL` is not considered equal to `NULL`.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ─(0,1)─ R ─(0,1)─ B (b0, b1)

A (a0, a1)          B (b0, b1)
   PK:  a0             PK:  b0

R (rA, rB)
   PK:  rA
   UK:  rB
   FK:  rA → A
   FK:  rB → B
   NN:  rB
```
{{% /tab %}}
{{< /tabs >}}

#### Example 4.6-b · (0,1)-(1,1): PERSON holds PASSPORT

Every passport belongs to a person; not every person has a passport.

{{< figura src="ud03/teo-46b-persona-pasaporte.svg" alt="PERSON (dni, nombre) holds PASSPORT (num_pasaporte, caducidad); next to PERSON (1,1), next to PASSPORT (0,1)" caption="1:1 relationship with mandatory participation of the passport" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
PERSON (id_card, name)
   PK:  id_card

PASSPORT (passport_number, expiry_date, id_card)
   PK:  passport_number
   UK:  id_card
   FK:  id_card → PERSON
   NN:  id_card
```
- The FK goes in `PASSPORT`, the entity that participates **mandatorily**: that way it is never null.
- The **UK** makes the FK "1:1": without it, a person could have several passports (it would be a 1:N).
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──E── R ── B (b0, b1)     (A mandatory, B optional)

A (a0, a1, aB)
   PK:  a0
   UK:  aB
   FK:  aB → B
   NN:  aB

B (b0, b1)
   PK:  b0
```
{{% /tab %}}
{{% tab "With data" %}}
| passport_number (PK) | expiry_date | id_card (UK, FK, NN) |
|---|---|---|
| PAA123456 | 2031-05-10 | 48123456P |
| PAB654321 | 2029-01-22 | 21456789K |

A second passport for `48123456P` would be rejected by the **UK**. If the FK had been put in `PERSON`, people without a passport would have that column as `NULL`.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.6-c · (1,1)-(1,1): COUNTRY has CAPITAL

Every country has exactly one capital and every capital is the capital of exactly one country.

{{< figura src="ud03/teo-46c-pais-capital.svg" alt="COUNTRY (cod_pais, nombre) has CAPITAL (cod_ciudad, habitantes); (1,1) next to both entities" caption="1:1 relationship with mandatory participation on both sides" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
COUNTRY (country_code, name, city_code, population)
   PK:  country_code
   UK:  city_code
   NN:  city_code
```
The two entities are merged into a single table. The key of the other entity becomes a **UK**.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ──E── R ──E── B (b0, b1)

R (a0, a1, b0, b1)
   PK:  a0
   UK:  b0
   NN:  b0
```
{{% /tab %}}
{{< /tabs >}}

> [!IMPORTANT]
> Merging only makes sense if the two entities **do not take part in other relationships** that require them to be kept separate. If `CAPITAL` were also related to `MUSEUM`, it is better to keep two tables and apply rule 2 (FK with UK and NN).

---

### 4.7 Transforming Reflexive / Recursive Relationships

Recursive relationships are transformed **with the same patterns** as binary ones, but the entity appears at both ends. Since the key has to appear **twice**, each copy is renamed according to its **role** (`manager`, `subordinate`…). Both copies are FKs to the **same** table.

1. **Recursive 1:N:** A foreign key column (`FK`) is added to the table itself that **points to the primary key of the same table** (self-reference).
2. **Recursive 1:1:** Same as a binary 1:1: an FK with **UK** in the table itself, or a new table with the PK on one role and a UK on the other.
3. **Recursive N:M:** An **intermediate table** is created whose primary key is made up of two columns that are foreign keys to the primary key of the table itself (representing the source role and the target role).

#### Example 4.7-a · Recursive 1:N: EMPLOYEE manages EMPLOYEE

{{< figura src="ud03/teo-47a-reflexiva-1n.svg" alt="EMPLOYEE (dni, nombre) with the recursive relationship manages; manager role (0,1) and subordinate role (0,N)" caption="Recursive 1:N relationship with roles" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
EMPLOYEE (id_card, name, manager_id_card)
   PK:  id_card
   FK:  manager_id_card → EMPLOYEE
```
`manager_id_card` holds an ID card number that must exist **in the same table**. It allows nulls: the managing director has no manager.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
A (a0, a1, rA)
   PK:  a0
   FK:  rA → A
```
{{% /tab %}}
{{% tab "With data" %}}
| id_card (PK) | name | manager_id_card (FK → EMPLOYEE) |
|---|---|---|
| 11111111H | Marta Lloret | `NULL` |
| 22222222J | Andrés Gil | 11111111H |
| 33333333P | Sara Vidal | 11111111H |
| 44444444A | Nerea Soler | 22222222J |

Marta manages Andrés and Sara; Andrés manages Nerea. It is a **tree** stored in a single table.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.7-b · Recursive 1:1: STUDENT mentors STUDENT

In the mentoring programme, a second-year student mentors at most one first-year student, and each first-year student has at most one mentor.

{{< figura src="ud03/teo-47b-reflexiva-11.svg" alt="STUDENT (nia, nombre) with the recursive relationship mentors; mentor role (0,1) and mentee role (0,1)" caption="Recursive 1:1 relationship" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
STUDENT (student_number, name)
   PK:  student_number

MENTORING (mentee_number, mentor_number)
   PK:  mentee_number
   UK:  mentor_number
   FK:  mentee_number → STUDENT
   FK:  mentor_number → STUDENT
   NN:  mentor_number
```
It would also be valid to put `mentor_number` in `STUDENT` as an FK with a **UK** (allowing nulls), as in option 2 of example 4.6-a.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
A (a0)
   PK:  a0

R (rA1, rA2)
   PK:  rA1
   UK:  rA2
   FK:  rA1 → A
   FK:  rA2 → A
```
`rA2` represents the same kind of value as `rA1`: it has to be duplicated so the entity can be related to itself.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.7-c · Recursive N:M: MODULE requires MODULE

A module can have several recommended prior modules, and a module can be a prerequisite of several.

{{< figura src="ud03/teo-47c-reflexiva-nm.svg" alt="MODULE (cod_modulo, nombre) with the recursive relationship requires; prior role (0,N) and later role (0,N)" caption="Recursive N:M relationship" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
MODULE (module_code, name)
   PK:  module_code

REQUIRES (module_code, prior_module_code)
   PK:  (module_code, prior_module_code)
   FK:  module_code       → MODULE
   FK:  prior_module_code → MODULE
```
{{% /tab %}}
{{% tab "General pattern" %}}
```text
A (a0)
   PK:  a0

R (rA1, rA2)
   PK:  (rA1, rA2)
   FK:  rA1 → A
   FK:  rA2 → A
```
{{% /tab %}}
{{% tab "With data" %}}
| module_code (PK, FK) | prior_module_code (PK, FK) |
|---|---|
| 0486 Data access | 0484 Databases |
| 0486 Data access | 0485 Programming |
| 0489 Multimedia and mobile programming | 0485 Programming |

`0486` has two prior modules and `0485` is a prerequisite of two modules.
{{% /tab %}}
{{< /tabs >}}

> [!WARNING]
> The keys do not prevent the row `(0484, 0484)` (a module that is its own prerequisite). It is avoided with a **row rule** (`module_code <> prior_module_code`, UD05). **Cycles** (A requires B and B requires A) cannot be avoided with single-row constraints: it is a semantic loss.

---

### 4.8 Transforming Ternary Relationships

A ternary relationship **always** creates a new table with the three keys propagated (each one is an FK). What changes with the cardinalities is **which one is the PK**:

- **Ternary N:N:N:** the `PK` is the combination of the **three** keys.
- **Ternary 1:N:N:** the `PK` is the keys of the **two N sides**. The key of the 1 side carries NN.
- **Ternary 1:1:N:** the `PK` is the key of the N side plus **one** of the keys on a 1 side. The other combination (N side + the other 1 side) is a **UK**.
- **Ternary 1:1:1:** the `PK` is any two keys; the other two combinations are **UK**.

> [!TIP]
> Remember the UD02 convention: in a ternary relationship, the pair next to an entity counts **how many of its instances correspond to each pair of the other two**. If it says (1,1) next to TEACHER, each (module, group) pair has **a single** teacher: that is why the (module, group) pair is what identifies the row.

#### Example 4.8-a · N:N:N: TEACHER teaches MODULE to GROUP

The same module in the same group can be shared between several teachers (for example, with split groups), and each teacher's hours are stored.

{{< figura src="ud03/teo-48a-ternaria-nnn.svg" alt="Ternary relationship teaches between TEACHER (dni, nombre), MODULE (cod_modulo) and GROUP (cod_grupo), with the attribute horas; TEACHER (1,N), MODULE (0,N), GROUP (0,N)" caption="Ternary N:N:N" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
TEACHES (id_card, module_code, group_code, hours)
   PK:  (id_card, module_code, group_code)
   FK:  id_card     → TEACHER
   FK:  module_code → MODULE
   FK:  group_code  → STUDENT_GROUP
```
(Plus the tables `TEACHER`, `MODULE` and `STUDENT_GROUP`, which come from the entities.)
{{% /tab %}}
{{% tab "General pattern" %}}
```text
A (a0, a1)   PK: a0
B (b0, b1)   PK: b0
C (c0, c1)   PK: c0

R (a0, b0, c0)
   PK:  (a0, b0, c0)
   FK:  a0 → A
   FK:  b0 → B
   FK:  c0 → C
```
{{% /tab %}}
{{% tab "With data" %}}
| id_card (PK, FK) | module_code (PK, FK) | group_code (PK, FK) | hours |
|---|---|---|---|
| 11111111H | 0484 | 1DAW | 3 |
| 22222222J | 0484 | 1DAW | 2 |
| 11111111H | 0484 | 1DAM | 5 |

Two teachers share 0484 in 1DAW: this is valid because the PK includes the teacher.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.8-b · 1:N:N: a single teacher per module and group

If the school decides that each module of each group is taught by **a single** teacher, it says (1,1) next to TEACHER.

{{< figura src="ud03/teo-48b-ternaria-1nn.svg" alt="Ternary relationship teaches with TEACHER (1,1), MODULE (0,N) and GROUP (0,N)" caption="Ternary 1:N:N" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
TEACHES (module_code, group_code, id_card, hours)
   PK:  (module_code, group_code)
   FK:  id_card     → TEACHER
   FK:  module_code → MODULE
   FK:  group_code  → STUDENT_GROUP
   NN:  id_card
```
`id_card` is no longer part of the PK: the (module, group) pair is enough to know who teaches it.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A with cardinality 1; B and C with cardinality N

R (a0, b0, c0)
   PK:  (b0, c0)
   FK:  a0 → A
   FK:  b0 → B
   FK:  c0 → C
   NN:  a0
```
{{% /tab %}}
{{% tab "With data" %}}
| module_code (PK, FK) | group_code (PK, FK) | id_card (FK, NN) | hours |
|---|---|---|---|
| 0484 | 1DAW | 11111111H | 5 |
| 0484 | 1DAM | 11111111H | 5 |
| 0485 | 1DAW | 22222222J | 8 |

The row `(0484, 1DAW, 22222222J, 2)` would be rejected: there is already a teacher for that pair.
{{% /tab %}}
{{< /tabs >}}

#### Example 4.8-c · 1:1:N: TIME SLOT, ROOM and GROUP

In the timetable, in a given time slot, a group is in **one** room and a room holds **one** group. The same room-group pair repeats in many slots.

{{< figura src="ud03/teo-48c-ternaria-11n.svg" alt="Ternary relationship occupies between TIME SLOT (cod_franja, dia) (0,N), ROOM (cod_aula) (0,1) and GROUP (cod_grupo) (0,1)" caption="Ternary 1:1:N" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
OCCUPIES (slot_code, room_code, group_code)
   PK:  (slot_code, room_code)
   UK:  (slot_code, group_code)
   FK:  slot_code  → TIME_SLOT
   FK:  room_code  → ROOM
   FK:  group_code → STUDENT_GROUP
   NN:  group_code
```
- The **PK** `(slot_code, room_code)` prevents two groups being put in the same room at the same time.
- The **UK** `(slot_code, group_code)` prevents a group being in two rooms at the same time.
- It could have been chosen the other way round (PK with the group and UK with the room): both combinations are candidate keys.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A and B with cardinality 1; C with cardinality N

R (a0, b0, c0)
   PK:  (a0, c0)
   UK:  (b0, c0)
   FK:  a0 → A
   FK:  b0 → B
   FK:  c0 → C
   NN:  b0
```
{{% /tab %}}
{{% tab "With data" %}}
| slot_code (PK, FK) | room_code (PK, FK) | group_code (UK, FK) |
|---|---|---|
| M1 | A-1 | 1DAW |
| M1 | A-2 | 1DAM |
| M2 | A-1 | 1DAW |

- `(M1, A-1, 2ASIR)` → rejected by the **PK**: room A-1 is already occupied in M1.
- `(M1, B-1, 1DAW)` → rejected by the **UK**: 1DAW is already in another room in M1.
{{% /tab %}}
{{< /tabs >}}

#### Ternary 1:1:1 (general pattern)

It is uncommon. Each pair of entities determines the third, so **any pair** works as a key:

```text
R (a0, b0, c0)
   PK:  (a0, b0)
   UK:  (a0, c0)
   UK:  (b0, c0)
   FK:  a0 → A
   FK:  b0 → B
   FK:  c0 → C
```

---

### 4.9 Transforming Generalisation / Specialisation Hierarchies

There are 3 relational strategies for transforming EER hierarchies:

1. **Option A (single table for the whole hierarchy):** A single table is created with all the attributes of the supertype and the subtypes, adding a type discriminator column (`subtype`). Valid for disjoint specialisations; an overlapping one needs one flag per subtype.
2. **Option B (tables for the supertype and each subtype):** A table is created for the supertype (with the main `PK`) and one table per subtype (whose `PK` and `FK` is the supertype's key). It is the cleanest and most flexible solution, and the default.
3. **Option C (tables only for the subtypes):** Tables are created only for the specialised entities, duplicating the supertype's attributes in each one. Only valid if the hierarchy is Total and Disjoint $(T,D)$.

#### Example 4.9 · Specialisation of EMPLOYEE (partial and overlapping)

The school has teachers and administrative staff. Some employees are neither (caretakers: **partial**) and some teachers also do administrative work (**overlapping**, mark `o`).

{{< figura src="ud03/teo-49-generalizacion.svg" alt="Superclass EMPLOYEE (dni, nombre, sueldo) with overlapping specialisation (triangle without arc and label (P,S): partial and overlapping) into TEACHER (especialidad) and ADMIN_STAFF (puesto)" caption="Partial and overlapping specialisation (P,O)" >}}

{{< tabs >}}
{{% tab "Option B (recommended)" %}}
```text
EMPLOYEE (id_card, name, salary)
   PK:  id_card

TEACHER (id_card, speciality)
   PK:  id_card
   FK:  id_card → EMPLOYEE

ADMIN_STAFF (id_card, job_title)
   PK:  id_card
   FK:  id_card → EMPLOYEE
```
The same column `id_card` is **PK and FK** in each subtype: each row of `TEACHER` "is" an employee.
{{% /tab %}}
{{% tab "Option A" %}}
```text
EMPLOYEE (id_card, name, salary, is_teacher, speciality,
          is_admin_staff, job_title)
   PK:  id_card
   NN:  is_teacher, is_admin_staff
```
Since it is **overlapping**, a single `type` column is not enough: two flags (Y/N) are needed. `speciality` and `job_title` are `NULL` in many rows.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    A (a0, a1) ── specialisation (P,O) ──> B (b0), C (c0)

A (a0, a1)
   PK:  a0

B (b0, bA)
   PK:  bA
   FK:  bA → A

C (c0, cA)
   PK:  cA
   FK:  cA → A
```
{{% /tab %}}
{{% tab "With data" %}}
**EMPLOYEE**

| id_card (PK) | name | salary |
|---|---|---|
| 11111111H | Marta Lloret | 2,700 |
| 22222222J | Andrés Gil | 2,650 |
| 55555555K | Pepe Ruiz | 1,600 |

**TEACHER**

| id_card (PK, FK) | speciality |
|---|---|
| 11111111H | IT |
| 22222222J | IT |

**ADMIN_STAFF**

| id_card (PK, FK) | job_title |
|---|---|
| 22222222J | School office |

Andrés is in both subtables (**overlapping**). Pepe, the caretaker, is only in `EMPLOYEE` (**partial**).
{{% /tab %}}
{{< /tabs >}}

> [!WARNING]
> **Semantic loss.** With option B, the relational model naturally represents a **partial and overlapping** specialisation. If it were **total** ("every employee is a teacher or administrative staff") or **disjoint** ("nobody is both"), the keys cannot prevent it: it is recorded and controlled with triggers (UD08).

{{< quiz >}}
- q: "Every `PASSPORT` belongs to a person, but not every `PERSON` has a passport. Where does the foreign key go?"
  options: ["In `PERSON`, mandatory and unique", "In `PASSPORT`, mandatory and unique", "In both tables", "Necessarily in a new table"]
  answer: 1
  explain: "The foreign key goes in the table of the entity with mandatory participation (`PASSPORT`): it is never null and uniqueness guarantees the \"1\" on the other side."
- q: "`ROOM` is weak by identification with respect to `BUILDING`. What is its primary key?"
  options: ["`room_number`", "`building_id`", "`(building_id, room_number)`", "It has no primary key"]
  answer: 2
  explain: "The room number is only unique within each building: the primary key includes the owner's key (which is also a foreign key)."
- q: "`CLASS_SESSION` has a 1:N relationship with `ROOM`, whose PK is `(building_code, room_number)`. What is the foreign key in `CLASS_SESSION` like?"
  options: ["Two FKs: `building_code → BUILDING` and `room_number → ROOM`", "One composite FK: `(building_code, room_number) → ROOM`", "Only `room_number → ROOM`", "No FK is needed"]
  answer: 1
  explain: "An FK always points to the complete PK. With two separate FKs, a room that does not exist in that building would be accepted."
- q: "In a ternary `TEACHES` with TEACHER (1,1), MODULE (0,N) and GROUP (0,N), what is the PK?"
  options: ["`(id_card, module_code, group_code)`", "`(module_code, group_code)`", "`(id_card, group_code)`", "`id_card`"]
  answer: 1
  explain: "It is a 1:N:N: the keys of the N sides form the PK; the key of the 1 side (`id_card`) carries NN."
- q: "In the 1:1:N ternary `OCCUPIES(slot_code, room_code, group_code)`, what does the UK `(slot_code, group_code)` prevent?"
  options: ["A room having two groups at the same time", "A group being in two rooms at the same time", "A slot having no room", "Nothing: it is unnecessary"]
  answer: 1
  explain: "The PK (slot, room) controls the room; the UK (slot, group) controls the group. Both are needed."
- q: "How many tables does a recursive 1:N relationship `EMPLOYEE manages EMPLOYEE` create?"
  options: ["No new one: an FK `manager_id_card → EMPLOYEE` in the table itself", "A new table `MANAGES`", "Two tables `MANAGER` and `SUBORDINATE`", "A new table with a composite PK"]
  answer: 0
  explain: "It is like any 1:N, but both ends are the same table: the key is duplicated under another name."
{{< /quiz >}}

---

### 4.10 Transforming Aggregations

- **Rule:** The aggregated relationship is first transformed according to its type (usually N:M, with its intermediate table). Then that table **acts as one more entity**: its PK is what is propagated to the relationship with the third entity.

#### Example 4.10 · The enrolment, assessed by a teacher

A student takes modules (N:M, with the enrolment date). Each specific **enrolment** (student-module) can be assigned an assessing teacher. It is not the student or the module that is assessed separately, but the pair: that is why `takes` is aggregated as `ENROLMENT`.

{{< figura src="ud03/teo-410-agregacion.svg" alt="Aggregation ENROLMENT containing STUDENT (nia, nombre), the relationship cursa (fecha_mat) and MODULE (cod_modulo, nombre); the aggregation is related through evalua to TEACHER (dni, nombre): (0,N) next to ENROLMENT, (0,1) next to TEACHER" caption="Aggregation: the takes relationship acts as an entity" >}}

{{< tabs >}}
{{% tab "Relational schema" %}}
```text
STUDENT (student_number, name)  PK: student_number
MODULE (module_code, name)      PK: module_code
TEACHER (id_card, name)         PK: id_card

TAKES (student_number, module_code, enrolment_date, assessor_id_card)
   PK:  (student_number, module_code)
   FK:  student_number   → STUDENT
   FK:  module_code      → MODULE
   FK:  assessor_id_card → TEACHER
```
`assesses` is 1:N from the aggregation: the teacher's key travels to the aggregation's table (`TAKES`), as in any 1:N.
{{% /tab %}}
{{% tab "If assesses were N:M" %}}
```text
TAKES (student_number, module_code, enrolment_date)
   PK:  (student_number, module_code)
   FK:  student_number → STUDENT
   FK:  module_code    → MODULE

ASSESSES (student_number, module_code, id_card)
   PK:  (student_number, module_code, id_card)
   FK:  (student_number, module_code) → TAKES
   FK:  id_card                       → TEACHER
```
The FK points to `TAKES` and is **composite**: that way only an enrolment that exists can be assessed. If `student_number → STUDENT` and `module_code → MODULE` were put separately, a student could be assessed in a module they do not take.
{{% /tab %}}
{{% tab "General pattern" %}}
```text
Diagram:    [ A (a0) ──N── R (r1) ──M── B (b0) ]  ──N── S ──1── C (c0)
            The aggregation contains A, R and B; S joins it to C.

A (a0, a1)   PK: a0
B (b0, b1)   PK: b0
C (c0, c1)   PK: c0

If S is 1:N (the aggregation on the N side):
R (rA, rB, r1, rC)
   PK:  (rA, rB)
   FK:  rA → A
   FK:  rB → B
   FK:  rC → C

If S is N:M:
R (rA, rB, r1)
   PK:  (rA, rB)
   FK:  rA → A
   FK:  rB → B

S (sA, sB, sC)
   PK:  (sA, sB, sC)
   FK:  (sA, sB) → R
   FK:  sC → C
```
{{% /tab %}}
{{% tab "With data" %}}
**TAKES** (the aggregation's table, 1:N case)

| student_number (PK, FK) | module_code (PK, FK) | enrolment_date | assessor_id_card (FK) |
|---|---|---|---|
| 10234567 | 0484 | 2026-09-10 | 11111111H |
| 10234567 | 0485 | 2026-09-10 | 22222222J |
| 10234568 | 0484 | 2026-09-12 | `NULL` |

- Izan's enrolment in 0484 has no assessor yet: the FK allows nulls because it says (0,1) next to TEACHER.
- If it said (1,1), `assessor_id_card` would carry **NN**.
- An assessor cannot be assigned to `(10234568, 0485)`: that enrolment does not exist, so there is no row to put it in.
{{% /tab %}}
{{< /tabs >}}

> [!WARNING]
> **Semantic losses in aggregations.** As in binary relationships, minimums of 1 **on the aggregation side** cannot be guaranteed: "every teacher assesses at least one enrolment" requires every teacher to appear in `TAKES`, and nothing forces it. If `assesses` were N:M, it could not be forced either that every enrolment has at least one row in `ASSESSES`.

> [!TIP]
> **Aggregation or ternary?** If the student-module pair **exists on its own** (there are enrolments without an assessor), it is an aggregation. If the three entities only make sense together (there is no "teacher teaches module" without a group), it is a ternary (4.8).

---

### 4.11 Semantic losses in the transformation

Some information in the E/R diagram **cannot be represented** with PK, FK, UK and NN. This is called **semantic loss**. It is not solved in logical design: it is recorded and implemented later with row rules, triggers or stored procedures (UD08). Section 6 explains how to document them.

| Situation in the diagram | Example | Why is it lost? |
|---|---|---|
| Minimum 1 on the 1 side of a 1:N | Every department has at least one employee (4.4-b) | The FK is in `EMPLOYEE`; nothing forces every department to appear in it |
| Minimum 1 in an N:M | Every student takes at least one module (4.5) | Nothing forces every student to have rows in `TAKES` |
| Existence of an entity with respect to a relationship stored in **another** table | Every person has a passport, if the FK is in `PASSPORT` | It can only be forced with NN in the table holding the FK |
| Multivalued attribute with minimum 1 | Every person has at least one phone number (4.3) | The `PHONE` table may have no rows for that person |
| Total or disjoint generalisation | Nobody is both a teacher and administrative staff (4.9) | The keys of two different tables are not compared with each other |
| Minimum 1 on the aggregation side | Every teacher assesses at least one enrolment (4.10) | As in binary relationships: nothing forces every teacher to appear in `TAKES` |
| Minimums in ternaries | Every teacher teaches at least one module to some group (4.8-a) | Nothing forces every teacher to have rows in `TEACHES` |
| Cycles in recursive relationships | A module cannot be its own prerequisite through others (4.7-c) | It involves going through several rows |

---

### 4.12 Summary table: transformation patterns

This table brings together the **general patterns** from the examples above. It is the cheat sheet for solving the transformation tasks.

| E/R case | Tables | Resulting schema |
|---|---|---|
| Strong entity | 1 | `A (a0, a1)` · PK: a0 |
| Weak by identification | 1 per entity | `A (a0, a1, aB)` · PK: (a0, aB) · FK: aB → B |
| Weak by existence / mandatory 1:N | 1 per entity | `A (a0, a1, aB)` · PK: a0 · FK: aB → B · NN: aB |
| Optional 1:N | 1 per entity | `A (a0, a1, aB)` · PK: a0 · FK: aB → B |
| 1:N with composite PK on the 1 side | 1 per entity | `A (a0, aB0, aB1)` · PK: a0 · FK: (aB0, aB1) → B |
| N:M | 3 | `R (rA, rB, r1)` · PK: (rA, rB) · FK: rA → A · FK: rB → B |
| 1:1 (0,1)-(0,1) | 3 | `R (rA, rB)` · PK: rA · UK: rB · FK: rA → A · FK: rB → B · NN: rB |
| 1:1 (1,1)-(0,1) | 2 | `A (a0, a1, aB)` · PK: a0 · UK: aB · FK: aB → B · NN: aB |
| 1:1 (1,1)-(1,1) | 1 | `R (a0, a1, b0, b1)` · PK: a0 · UK: b0 · NN: b0 |
| Recursive 1:N | 1 | `A (a0, rA)` · PK: a0 · FK: rA → A |
| Recursive 1:1 | 2 | `R (rA1, rA2)` · PK: rA1 · UK: rA2 · FK: rA1 → A · FK: rA2 → A |
| Recursive N:M | 2 | `R (rA1, rA2)` · PK: (rA1, rA2) · FK: rA1 → A · FK: rA2 → A |
| Ternary N:N:N | 4 | `R (a0, b0, c0)` · PK: (a0, b0, c0) · 3 FK |
| Ternary 1:N:N (A is the 1 side) | 4 | `R (a0, b0, c0)` · PK: (b0, c0) · NN: a0 · 3 FK |
| Ternary 1:1:N (C is the N side) | 4 | `R (a0, b0, c0)` · PK: (a0, c0) · UK: (b0, c0) · NN: b0 · 3 FK |
| Ternary 1:1:1 | 4 | `R (a0, b0, c0)` · PK: (a0, b0) · UK: (a0, c0) · UK: (b0, c0) · 3 FK |
| Generalisation (option B) | 1 + 1 per subtype | `B (b0, bA)` · PK: bA · FK: bA → A |
| Aggregation joined to C by 1:N | 1 per entity + the aggregation's | `R (rA, rB, r1, rC)` · PK: (rA, rB) · FK: rA → A · FK: rB → B · FK: rC → C |
| Aggregation joined to C by N:M | 1 per entity + 2 | `S (sA, sB, sC)` · PK: (sA, sB, sC) · FK: (sA, sB) → R · FK: sC → C |
| Multivalued attribute | 2 | `A2 (a0, a2)` · PK: (a0, a2) · FK: a0 → A |

> [!TIP]
> **Quick check for any transformation:** take each FK and ask yourself *can it repeat?* (if not, it is missing a UK or is part of the PK) and *can it be missing?* (if not, it is missing NN). It is the same reasoning, in reverse, as [practical 3.6 (Spanish)](https://lorenalresusta.github.io/BBDD/ud03-modelo-relacional/ud03-practicas/#práctica-36--entender-un-esquema-relacional).

---

## 5. Collection of Complete Transformation Examples

Below are 5 complete practical examples that illustrate each of the transformation rules in detail.

---

### 5.1 Complete Example 1: Department and Employee Management

#### Requirements (5.1)

A `DEPARTMENT` (identified by `dept_id`, with `dept_name`) employs many `EMPLOYEE`s (identified by `emp_id`, with `name`, `salary` and `start_date`). An employee works in a single department ($1:N$ relationship).

#### Formal Relational Schema (5.1)

- $\text{DEPARTMENT}(\underline{\text{dept\_id}}, \text{dept\_name})$
- $\text{EMPLOYEE}(\underline{\text{emp\_id}}, \text{name}, \text{salary}, \text{start\_date}, \text{dept\_id*})$
  - $\text{FK: dept\_id } \rightarrow \text{DEPARTMENT}(\text{dept\_id}) \text{ (restricted delete)}$

#### Real Data in Tables (5.1)

**Table: `department`**

| `dept_id` (PK) | `dept_name` |
| :--- | :--- |
| `10` | `'Technology and Innovation'` |
| `20` | `'Human Resources'` |
| `30` | `'Finance and Accounting'` |

**Table: `employee`**

| `emp_id` (PK) | `name` | `salary` | `start_date` | `dept_id` (FK) |
| :--- | :--- | :--- | :--- | :--- |
| `101` | `'Ana Torres'` | `2400.00` | `'2024-01-15'` | `10` |
| `102` | `'Carlos Ruiz'` | `1950.00` | `'2024-03-01'` | `20` |
| `103` | `'Lucía Vega'` | `3100.00` | `'2022-06-10'` | `10` |

---

### 5.2 Complete Example 2: Academic System (Students, Subjects and Enrolment)

#### Requirements (5.2)

A `STUDENT` (`student_id`, `name`, `email`) enrols in many `SUBJECT`s (`subject_id`, `subject_name`, `credits`). A subject has many students ($N:M$ relationship). For each enrolment the `final_mark` obtained is stored.

#### Formal Relational Schema (5.2)

- $\text{STUDENT}(\underline{\text{student\_id}}, \text{name}, \text{email})$
- $\text{SUBJECT}(\underline{\text{subject\_id}}, \text{subject\_name}, \text{credits})$
- $\text{ENROLMENT}(\underline{\text{student\_id*}}, \underline{\text{subject\_id*}}, \text{final\_mark})$
  - $\text{FK1: student\_id } \rightarrow \text{STUDENT}(\text{student\_id}) \text{ (cascade delete)}$
  - $\text{FK2: subject\_id } \rightarrow \text{SUBJECT}(\text{subject\_id}) \text{ (cascade delete)}$

#### Real Data in Tables (5.2)

**Table: `student`**

| `student_id` (PK) | `name` | `email` |
| :--- | :--- | :--- |
| `1` | `'Juan Pérez'` | `'juan@universidad.edu'` |
| `2` | `'María López'` | `'maria@universidad.edu'` |

**Table: `subject`**

| `subject_id` (PK) | `subject_name` | `credits` |
| :--- | :--- | :--- |
| `501` | `'Databases'` | `6` |
| `502` | `'Operating Systems'` | `6` |

**Table: `enrolment` (N:M intermediate table)**

| `student_id` (PK,FK) | `subject_id` (PK,FK) | `final_mark` |
| :--- | :--- | :--- |
| `1` | `501` | `8.50` |
| `1` | `502` | `7.00` |
| `2` | `501` | `9.25` |

---

### 5.3 Complete Example 3: Buildings and Rooms (Weak Entity by Identification)

#### Requirements (5.3)

A `BUILDING` (`building_id`, `building_name`, `address`) contains many `ROOM`s (`room_number`, `capacity`). The room is a **weak entity by identification** with respect to the building: the room number `room_number` (101, 102...) repeats in different buildings, so its relational primary key is made up together with the building code.

#### Formal Relational Schema (5.3)

- $\text{BUILDING}(\underline{\text{building\_id}}, \text{building\_name}, \text{address})$
- $\text{ROOM}(\underline{\text{building\_id*}}, \underline{\text{room\_number}}, \text{capacity})$
  - $\text{FK: building\_id } \rightarrow \text{BUILDING}(\text{building\_id}) \text{ (cascade delete)}$

#### Real Data in Tables (5.3)

**Table: `building`**

| `building_id` (PK) | `building_name` | `address` |
| :--- | :--- | :--- |
| `1` | `'Multipurpose Building A'` | `'South Campus, Av. Universidad 1'` |
| `2` | `'Laboratory Building'` | `'North Campus, C/ Ciencia 4'` |

**Table: `room` (weak entity)**

| `building_id` (PK,FK) | `room_number` (PK) | `capacity` |
| :--- | :--- | :--- |
| `1` | `101` | `45` |
| `1` | `102` | `30` |
| `2` | `101` | `60` |

---

### 5.4 Complete Example 4: Employee and Manager Hierarchy (Recursive Relationship)

#### Requirements (5.4)

In a company, each `EMPLOYEE`'s (`emp_id`, `name`, `job_title`) direct manager is known. An employee has at most one direct manager (who is in turn another employee of the same company) and a manager can supervise several employees (**recursive $1:N$ relationship**).

#### Formal Relational Schema (5.4)

- $\text{EMPLOYEE}(\underline{\text{emp\_id}}, \text{name}, \text{job\_title}, \text{manager\_id*})$
  - $\text{FK: manager\_id } \rightarrow \text{EMPLOYEE}(\text{emp\_id}) \text{ (set null)}$

#### Real Data in Tables (5.4)

**Table: `employee` (with recursive self-reference)**

| `emp_id` (PK) | `name` | `job_title` | `manager_id` (FK -> `employee.emp_id`) |
| :--- | :--- | :--- | :--- |
| `1` | `'Elena Blanco'` | `'Managing Director'` | `NULL` |
| `2` | `'Roberto Gómez'` | `'Head of Development'` | `1` |
| `3` | `'Marta Vidal'` | `'Senior Developer'` | `2` |
| `4` | `'Santi Castro'` | `'Junior Developer'` | `2` |

---

### 5.5 Complete Example 5: Car Sales and Workshop Services

#### Requirements (5.5)

A dealership sells `CAR`s (`plate`, `model`, `price`) to `CUSTOMER`s (`customer_id`, `name`, `phone`). A customer can buy several cars ($1:N$). Each car has periodic `SERVICE`s at the workshop. The service is identified weakly by a `service_number` relative to the car's plate (`plate`, `service_number`), recording `service_date` and `cost`.

#### Formal Relational Schema (5.5)

- $\text{CUSTOMER}(\underline{\text{customer\_id}}, \text{name}, \text{phone})$
- $\text{CAR}(\underline{\text{plate}}, \text{model}, \text{price}, \text{customer\_id*})$
  - $\text{FK: customer\_id } \rightarrow \text{CUSTOMER}(\text{customer\_id}) \text{ (restricted delete)}$
- $\text{SERVICE}(\underline{\text{plate*}}, \underline{\text{service\_number}}, \text{service\_date}, \text{cost})$
  - $\text{FK: plate } \rightarrow \text{CAR}(\text{plate}) \text{ (cascade delete)}$

#### Real Data in Tables (5.5)

**Table: `customer`**

| `customer_id` (PK) | `name` | `phone` |
| :--- | :--- | :--- |
| `10` | `'Gonzalo Navarro'` | `'600112233'` |

**Table: `car`**

| `plate` (PK) | `model` | `price` | `customer_id` (FK) |
| :--- | :--- | :--- | :--- |
| `'1234-BBB'` | `'Family Saloon'` | `22500.00` | `10` |

**Table: `service` (weak entity by identification)**

| `plate` (PK,FK) | `service_number` (PK) | `service_date` | `cost` |
| :--- | :--- | :--- | :--- |
| `'1234-BBB'` | `1` | `'2025-02-10'` | `120.00` |
| `'1234-BBB'` | `2` | `'2026-02-15'` | `250.00` |

---

{{< sesion n="6" h="2" tipo="p" practica="3.1" >}}Library: from E/R to tables{{< /sesion >}}

{{< sesion n="7" h="1" tipo="t" >}}Constraints that cannot be represented, and tools{{< /sesion >}}

## 6. Constraints the Logical Model Cannot Express

The relational model expresses **single-row** constraints (mandatory attribute, row rule) and **key** constraints (primary key, alternate key, foreign key) very well. But many business rules affect **several rows or several tables** and cannot be declared like that. Criterion RA6.h requires them to be **analysed and documented** so they are not lost between design and implementation.

| Business rule (EduGest) | Why is a declarative constraint not enough? | Where it will be implemented |
|---|---|---|
| The head of a department must belong to that department | It compares a row of `DEPARTMENT` with a row of `TEACHER` | Trigger (UD08) |
| A student only enrols in modules of their group's programme | It involves `STUDENT`, `STUDENT_GROUP` and `MODULE` | Trigger or enrolment procedure (UD08) |
| A teacher does not exceed 20 teaching hours a week | It is a **sum** over several rows of `TEACHES` | Compound trigger or procedure (UD08) |
| There are no absences before the enrolment date | It compares two tables | Trigger (UD08) |
| The final mark is given in multiples of 0.25 | It is a **single-row** rule | Row rule: `final_mark` a multiple of 0.25 (declared in UD05) |
| A group does not exceed 30 students | It is a **count** over several rows | Enrolment procedure or trigger (UD08) |

Each constraint is documented with a fixed format:

```text
R1. Head of department
    Description: the teacher who heads a department must belong to it.
    Tables: DEPARTMENT(head_id), TEACHER(teacher_id, department_id)
    When checked: when the head is assigned or changed and when a teacher
                  changes department.
    Planned implementation: trigger (UD08).
```

> [!IMPORTANT]
> A rule that is only checked in the application (in Java, Kotlin or PHP code) can be bypassed by inserting data directly into the database or from another application. Whenever possible, integrity rules should live **in the database**.

---

## 7. Graphical Tools for Logical Design

Logical design is represented with a **relational diagram**: a rectangle per table with its columns, the primary key marked and arrows from each foreign key to the primary key it references (RA6.a).

| Tool | What it offers |
|---|---|
| **Oracle SQL Developer Data Modeler** | Designs the logical (Barker) and relational models. Later it will also allow reverse engineering of an existing schema |
| **draw.io** | Table templates (*Entity Relation* → *Table*) |
| **dbdiagram.io / DBML** | Diagram from a text description |
| **Mermaid** | `erDiagram` diagrams in Markdown, ideal for documenting in the repository |

> [!TIP]
> When you finish the project in UD05, draw the diagram of the tables you have created and compare it with your logical design. If they do not match, there is an error in one of them.

{{% details title="Hint: where is a business rule checked?" %}}
Ask yourself three questions, in this order: is it decided by looking at **a single row**? → row rule (declared in the schema itself). Does it compare a column with the **key of another table**? → foreign key. Does it need to **add up, count or compare several rows** or tables? → trigger or procedure on the server (UD08). Only if none of the three works should it live in the application.
{{% /details %}}

---

{{< sesion n="8" h="2" tipo="p" practica="3.3" >}}Three ways of transforming a hierarchy{{< /sesion >}}

{{< sesion n="9" h="1" tipo="p" practica="3.5" >}}Constraint catalogue for a hotel{{< /sesion >}}

## 8. Guided Case: EduGest from the E/R Model to the Relational Model

We apply the rules of section 4 to the UD02 diagram. Each step cites the rule applied.

| E/R model element | Rule | Result in the relational model |
|---|---|---|
| Entity `PROGRAMME` | 4.1 Strong entity | PROGRAMME(<u>programme_code</u>, name, programme_level, total_hours) |
| Entity `MODULE` with unique (code, programme) | 4.1 + alternate key | MODULE(<u>module_id</u>, code, name, course_year, hours, *programme_code*) · UK(code, programme_code) |
| PROGRAMME 1:N MODULE | 4.4 The FK goes to the N side | `programme_code` in MODULE, mandatory because participation is (1, 1) |
| PROGRAMME 1:N STUDENT_GROUP | 4.4 | STUDENT_GROUP(<u>group_code</u>, *programme_code*, course_year, shift, ...) |
| STUDENT_GROUP 1:N STUDENT, participation (0, 1) | 4.4 with optional FK | STUDENT(..., *group_code*) **allows NULL** |
| TEACHER 1:1 STUDENT_GROUP (tutoring), optional on both sides | 4.6 | `tutor_id` in STUDENT_GROUP, allows nulls and is a **UK** |
| STUDENT N:M MODULE with attributes and academic year | 4.5 | ENROLMENT(<u>enrolment_id</u>, *student_id*, *module_id*, academic_year, ...) · UK(student_id, module_id, academic_year) |
| TEACHER–MODULE–STUDENT_GROUP (teaches) | 4.8 Ternary | TEACHES(<u>*module_id*, *group_code*, academic_year</u>, *teacher_id*, weekly_hours) |

> [!NOTE]
> `ENROLMENT` uses an **artificial key** (`enrolment_id`) instead of the composite key (student_id, module_id, academic_year). Both options are correct. The artificial key simplifies the foreign keys that point to the enrolment (such as absences), but it **forces** you to declare the natural key as an alternate key (UK); otherwise enrolments could be duplicated.

{{% details title="See the complete EduGest relational diagram" %}}
```mermaid
erDiagram
    DEPARTMENT ||--|{ TEACHER : "department_id"
    TEACHER |o--o| DEPARTMENT : "head_id"
    PROGRAMME ||--o{ MODULE : "programme_code"
    PROGRAMME ||--o{ STUDENT_GROUP : "programme_code"
    TEACHER |o--o| STUDENT_GROUP : "tutor_id"
    STUDENT_GROUP |o--o{ STUDENT : "group_code"
    STUDENT ||--o{ ENROLMENT : "student_id"
    MODULE ||--o{ ENROLMENT : "module_id"
    ENROLMENT ||--o{ ABSENCE : "enrolment_id"
    MODULE ||--o{ TEACHES : "module_id"
    STUDENT_GROUP ||--o{ TEACHES : "group_code"
    TEACHER ||--o{ TEACHES : "teacher_id"
```
{{% /details %}}

---

{{< sesion n="10" h="2" tipo="p" practica="EduGest-3" >}}EduGest logical model{{< /sesion >}}

{{< tarjetas titulo="Review the UD03 terms" >}}
- t: "Relation"
  d: "Table in the relational model: a set of tuples with the same attributes."
- t: "Tuple"
  d: "Row of a relation."
- t: "Degree"
  d: "Number of attributes (columns) of a relation."
- t: "Cardinality"
  d: "Number of tuples (rows) of a relation."
- t: "Candidate key"
  d: "Minimal set of attributes that identifies each tuple."
- t: "Foreign key"
  d: "Attribute(s) referencing the primary key of another relation."
{{< /tarjetas >}}

## 9. Summary and Conclusions

- The **Relational Model** structures information logically through relations (tables), tuples (rows) and attributes (columns), based on mathematical set theory.
- **Primary keys (PK)** and **alternate keys (UK)** guarantee that tuples are unique, while **foreign keys (FK)** represent the links and enforce referential integrity.
- Referential integrity policies (`CASCADE`, `RESTRICT`, `SET NULL`) determine how the DBMS responds to deletions or changes of primary keys.
- Moving from EER to relational follows a strict catalogue of transformation rules that maps entities to tables, $1:N$ relationships to key propagation, $N:M$ relationships to intermediate link tables and weak entities to composite keys.

---

## 10. Worked Exercises

### 1. Theory Question: Keys in the Relational Model

**Question:** What is the difference between a candidate key, a primary key and a foreign key?
{{% details title="Explained Solution" %}}
- *Candidate key:* Any minimal set of attributes that uniquely identifies each tuple of a table.
- *Primary key (PK):* The candidate key chosen by the designer as the main identifier. It does not allow null or repeated values.
- *Foreign key (FK):* An attribute in a table whose values refer to the primary key of another table to represent a link.
{{% /details %}}

---

### 2. Analysing Referential Integrity Policies

**Question:** If we delete the row of a `DEPARTMENT` with `dept_id = 10` and the foreign key in the `EMPLOYEE` table is configured with the cascade delete policy, what happens to the employees in that department?
{{% details title="Explained Solution" %}}
The DBMS will automatically delete from the `EMPLOYEE` table all the tuples with `dept_id = 10`.
{{% /details %}}

---

### 3. Relational Transformation Exercise

**Problem:** An `AUTHOR` (`author_id`, `name`) writes many `BOOK`s (`isbn`, `title`, `price`). A book can be written by several authors. Give the resulting formal relational schema and justify where the foreign keys go and which delete policy suits this $N:M$ relationship.

**Step-by-step solution:**

1. **Formal relational schema:**
   - $\text{AUTHOR}(\underline{\text{author\_id}}, \text{name})$
   - $\text{BOOK}(\underline{\text{isbn}}, \text{title}, \text{price})$
   - $\text{WRITES}(\underline{\text{author\_id*}}, \underline{\text{isbn*}})$

2. **Foreign keys and delete policies:** `author_id` and `isbn` are foreign keys in `WRITES` and form its composite primary key. If an author or a book is deleted, it makes sense to delete their rows in `WRITES` too (cascade delete). In addition, `price` must meet a row rule: be greater than 0.

---

## 11. Self-Assessment

Answer the questions and press **Check**. Each answer includes an explanation.

{{< quiz >}}
- q: "A table has 6 columns and 250 rows. What are its degree and cardinality?"
  options: ["Degree 250 and cardinality 6", "Degree 6 and cardinality 250", "Degree 6 and cardinality 6", "It depends on the primary key"]
  answer: 1
  explain: "The **degree** is the number of attributes (columns) and the **cardinality** the number of tuples (rows)."
- q: "In the CUSTOMER table, both `customer_id` and `id_card` identify each customer. `customer_id` is chosen as the primary key. What is `id_card`?"
  options: ["A foreign key", "An alternate key", "A non-minimal superkey", "A derived attribute"]
  answer: 1
  explain: "It is a **candidate** key that has not been chosen as primary: an alternate key. It is marked as UK."
- q: "Which integrity rule prevents a primary key from taking the value NULL?"
  options: ["Referential integrity", "Entity integrity", "Domain integrity", "Business rule"]
  answer: 1
  explain: "**Entity integrity** requires the primary key to be unique and not null, because it identifies each row."
- q: "When transforming a 1:N relationship between DEPARTMENT (1) and EMPLOYEE (N), where does the foreign key go?"
  options: ["In DEPARTMENT", "In EMPLOYEE", "In a new table", "In both tables"]
  answer: 1
  explain: "The foreign key goes on the **N** side: each employee stores the identifier of their single department."
- q: "An N:M relationship between STUDENT and SUBJECT with the attribute mark is transformed into..."
  options: ["A foreign key in STUDENT", "A foreign key in SUBJECT", "A new table with both foreign keys and the mark", "A multivalued attribute"]
  answer: 2
  explain: "Every N:M relationship creates **its own table** with the keys of both entities (usually as a composite primary key) and the attributes of the relationship."
- q: "A department that has employees is deleted. The FK in EMPLOYEE has the set null policy. What happens?"
  options: ["The deletion is rejected", "The employees are deleted too", "The employees are left with dept_id set to NULL", "The employees move to another department"]
  answer: 2
  explain: "Set null keeps the child rows and empties their foreign key. It is only possible if the column allows nulls."
- q: "Why should primary keys be **stable** (never change)?"
  options: ["Because they cannot be written twice", "Because changing a referenced key forces every foreign key pointing to it to be updated, and many DBMSs do not propagate it", "Because primary keys do not allow text", "Because that avoids nulls"]
  answer: 1
  explain: "Changing a referenced primary key breaks referential integrity if the DBMS does not propagate the change. That is why **stable** keys, which never change, are preferred."
- q: "The rule \"a teacher cannot teach more than 20 hours a week\" should be..."
  options: ["Expressed with a row rule on the TEACHES table", "Documented as a constraint that cannot be represented and implemented with server-side programming (UD08)", "Ignored, since it is not part of the model", "Solved with a foreign key"]
  answer: 1
  explain: "It affects the **sum** of several rows. A row rule only sees the current row. It is documented (RA6.h) and implemented with a trigger or a procedure (UD08)."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as often as you like.

#### Test A · Relational model concepts

{{< quiz >}}
- q: "In the relational model, a **tuple** is…"
  options: ["A column of the table", "A row of the relation", "The name of the table", "A foreign key"]
  answer: 1
  explain: "Relation = table, tuple = row, attribute = column, domain = set of allowed values."
- q: "A **candidate key** is…"
  options: ["Any column that does not allow nulls", "A minimal set of attributes that uniquely identifies each tuple", "The key chosen for the foreign key", "A key that has not been created yet"]
  answer: 1
  explain: "One of the candidates is chosen as the primary key; the rest are alternate keys (UNIQUE)."
- q: "What does **entity integrity** guarantee?"
  options: ["That the primary key is neither null nor repeated", "That foreign keys point to existing rows", "That the data is encrypted", "That there are no duplicates in any column"]
  answer: 0
  explain: "It is referential integrity that requires foreign keys to point to existing rows."
- q: "**Referential integrity** prevents…"
  options: ["A foreign key from containing a value that does not exist as a key in the referenced table", "A table from having more than 10 columns", "Null values in any column", "The database from being deleted"]
  answer: 0
  explain: "A foreign key can be null (if participation is optional), but if it has a value it must exist in the parent table."
- q: "If a row of the parent table that has child rows is deleted and the policy is **CASCADE**…"
  options: ["The deletion is rejected", "The child rows are deleted too", "The children are set to NULL", "Nothing happens"]
  answer: 1
  explain: "RESTRICT rejects; CASCADE propagates the deletion; SET NULL sets the foreign key to null."
- q: "A **composite** primary key is one that…"
  options: ["Is made up of several columns", "Contains letters and numbers", "Is auto-numbered", "Is calculated with a function"]
  answer: 0
  explain: "It is common in the intermediate tables of N:M relationships: the key is the pair of foreign keys."
{{< /quiz >}}

#### Test B · E/R → relational transformation

{{< quiz >}}
- q: "In a **1:N** relationship between `STUDENT_GROUP` (1) and `STUDENT` (N), where does the foreign key go?"
  options: ["In `STUDENT_GROUP`", "In `STUDENT`", "In a new table", "Nowhere"]
  answer: 1
  explain: "The foreign key goes on the N side, pointing to the primary key of the 1 side."
- q: "An **N:M** relationship with its own attribute (`mark` in the enrolment) is transformed into…"
  options: ["An attribute of STUDENT", "A table with both foreign keys as primary key and the `mark` column", "Two independent tables with no relationship", "A view"]
  answer: 1
  explain: "The mark depends on the student-module pair, so it can only live in the relationship's table."
- q: "In a **1:1 relationship with optional participation on one side**, the foreign key usually goes…"
  options: ["On the mandatory participation side, avoiding nulls", "Always on the optional side", "In both tables", "Always in a third table"]
  answer: 0
  explain: "That way the foreign key is never null. Merging the two tables is a valid alternative if both always participate."
- q: "A **weak entity** by identification creates a table whose primary key is…"
  options: ["Just its discriminator attribute", "The key of the strong entity plus its discriminator", "A random number", "It has no key"]
  answer: 1
  explain: "For example, the order line has the key (order_number, line_number)."
- q: "For a hierarchy with few specific attributes that is rarely queried by subtype, which strategy is reasonable?"
  options: ["Single table with a discriminator attribute", "One table per subtype without a supertype, always", "Do not transform it", "One table per attribute"]
  answer: 0
  explain: "The single table is simple and fast, at the cost of allowing nulls in the specific attributes; a CHECK must ensure they are consistent with the type."
- q: "A constraint such as \"an employee cannot be their own manager\" in the logical model…"
  options: ["Can sometimes be expressed with CHECK; otherwise it remains a documented rule to be controlled in the application or with a trigger", "Does not matter", "Is always expressed with a primary key", "Is removed from the design"]
  answer: 0
  explain: "Constraints the model cannot express must be documented and a decision made about where they are controlled."
{{< /quiz >}}

## References

- Codd, E. F. (1970). "A Relational Model of Data for Large Shared Data Banks". *Communications of the ACM*, 13(6).
