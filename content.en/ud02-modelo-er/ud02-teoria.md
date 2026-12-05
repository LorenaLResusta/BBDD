---
title: "Entity/Relationship model"
weight: 1
bookToc: true
math: true
---

# UD02 · Entity/Relationship model (E/R and EER)


## Unit summary

**Overview:**
The **Enhanced Entity-Relationship (EER) model**, originally introduced by Peter Chen in 1976 and later refined with powerful semantic data-abstraction mechanisms, is the undisputed industry standard for **conceptual database design**.

Its main goal is to model and structure the meaning of real-world information in a completely abstract way, independent of the software or Database Management System (DBMS) used in the implementation phase. This unit looks in depth at the data design workflow, the basic components of the model (**strong and weak entities, classified attributes and relationships**), the detailed rules of **cardinality and integrity**, **generalisation and specialisation** hierarchies with attribute inheritance, the concept of **aggregation**, the formal calculation of cardinalities in **ternary relationships** and a structured 5-step methodology backed by complete real case studies.

{{< ra "RA6:a,d,e,h" >}}

### Schedule

The unit takes **26 classroom hours** (12 of theory and 14 of practice). It is one of the **priority** units of the module: a good conceptual design shapes everything that comes after. Each session is marked on the page with a coloured band.

{{< sesiones unidad="UD02" horas="26" >}}
items:
  - {h: 2, tipo: T, t: "The design life cycle. Strong and weak entities", ref: "§1 and §2.1"}
  - {h: 2, tipo: T, t: "Attributes and relationships: degree and roles", ref: "§2.2 and §2.3"}
  - {h: 2, tipo: T, t: "Minimum and maximum cardinalities", ref: "§2.4 · interactive lab"}
  - {h: 1, tipo: P, t: "Reading and writing cardinalities", ref: "Practical 2.2"}
  - {h: 2, tipo: P, t: "Town library: from the requirements to the diagram", ref: "Practical 2.1"}
  - {h: 2, tipo: T, t: "Advanced constraints and EER hierarchies", ref: "§3, §4.1 and §4.2 · interactive classifier"}
  - {h: 2, tipo: T, t: "Aggregation and ternary relationships", ref: "§4.3 and §4.4"}
  - {h: 1, tipo: T, t: "Five-step methodology and worked examples", ref: "§5 and §6"}
  - {h: 1, tipo: T, t: "Notations and modelling tools", ref: "§7"}
  - {h: 2, tipo: P, t: "Streaming platform", ref: "Practical 2.3"}
  - {h: 2, tipo: P, t: "Driving school: ternary or aggregation", ref: "Practical 2.6"}
  - {h: 2, tipo: P, t: "Reverse engineering: from the delivery note to the entities", ref: "Practical 2.9"}
  - {h: 3, tipo: P, t: "Exercise bank: blocks 1 and 2, in class", ref: "Exercises 1 to 15"}
  - {h: 2, tipo: P, t: "EduGest conceptual model", ref: "§8 and EduGest project task 2"}
autonomo:
  - "Challenges 2.8 and 2.10 to 2.14 (rentals, comparing designs, festival, publisher, aircraft workshop and owners' association)"
  - "Exercise bank: blocks 3 to 5 (exercises 16 to 35)"
  - "Practical 2.5 (reviewing a faulty design)"
  - "Practicals 2.4 (veterinary clinic with hierarchies) and 2.7 (olive mill: the interview that does not tell you everything)"
{{< /sesiones >}}

> [!NOTE]
> **How to study this unit.** Each theory session ends with a short check or an interactive lab. Use them **before** moving on to the practicals: if you cannot explain why a result comes out, read the section again.

### Learning objectives

When you finish this unit you will be able to:

- Analyse a requirements statement and identify entities, attributes, identifiers and relationships.
- Determine the degree and the (minimum and maximum) cardinalities of a relationship and justify them.
- Tell strong and weak entities apart, and model recursive and ternary relationships.
- Apply the EER extensions: generalisation/specialisation and aggregation.
- Represent the model with graphical tools and in different notations.
- Document the assumptions and constraints that the diagram cannot express.

{{< diagrama src="er-components.svg" caption="Main components of the Entity-Relationship model" >}}

---


{{< sesion n="1" h="2" tipo="t" >}}The design life cycle and entities{{< /sesion >}}

## 1. Stages in data analysis and design

### 1.1 The database design life cycle

Designing a database is not an improvised activity but a structured software engineering process that turns a real-world problem into efficient information structures without redundancy.

Trying to build a database directly in the DBMS (writing SQL `CREATE TABLE` code) without first doing rigorous conceptual modelling inevitably leads to **serious architectural mistakes**: badly structured tables, duplicated keys, loss of essential relationships and uncontrolled redundancy.

---

### 1.2 The four levels of abstraction

The full design process is divided into four successive, interconnected phases:

```mermaid
graph TD
    MR[1. Real world / Business requirements] --> MC[2. Conceptual model / EER schema]
    MC --> ML[3. Logical model / Relational schema]
    ML --> MF[4. Physical model / Tables and indexes in the DBMS]
```

1. **Real-world environment (requirements phase):**
   It consists of collecting, analysing and interpreting the organisation's information needs through interviews with users, existing forms, delivery notes and business rules. The result of this phase is a natural-language document called the **Software Requirements Specification (SRS)**.

2. **Conceptual model (EER conceptual schema):**
   The real-world specifications are summarised in a standardised graphical diagram (Enhanced Entity-Relationship diagram). This schema represents the semantic structure of the data completely **independently of the DBMS** and of the technology that will be used.

3. **Logical model (logical / relational schema):**
   The EER conceptual schema is transformed into the structures of the chosen DBMS paradigm. In relational databases, this means applying formal rules for mapping E/R to tables, primary keys (`PK`), foreign keys (`FK`) and **normalisation** processes (1NF, 2NF, 3NF).

4. **Physical model (SQL physical schema):**
   The logical tables are translated into executable code in the target DBMS (SQL DDL statements), defining the specific physical data types (`VARCHAR`, `NUMERIC`), storage methods, packing factor, partitioning and B-Tree/Hash indexes.

---

## 2. The Entity-Relationship (E/R) conceptual model

{{% curiosidad titulo="A 1976 paper that is still cited" %}}
Peter Chen published "The Entity-Relationship Model: Toward a Unified View of Data" in 1976 in the journal *ACM Transactions on Database Systems*. Almost half a century later, his rectangles, diamonds and ellipses are still the common language of conceptual design.
{{% /curiosidad %}}

### 2.1 Entities: strong, weak and instances

An **entity** is any object, person, place, abstract concept or event in the real world that has a distinguishable existence and about which the organisation needs to store information in the database.

- **Entity type (class or entity set):** The generic abstraction that defines the common structure of a group of homogeneous objects. It is drawn as a **rectangle** with the name in capital letters, singular and without abbreviations (e.g. `STUDENT`, `EMPLOYEE`, `INVOICE`).
- **Instance or occurrence:** A specific individual element that belongs to that entity type (e.g. within the entity `STUDENT`, one specific instance is the student with ID card `12345678A` called *Juan Pérez*).

#### Classifying entities by existence dependency

- **Strong entity (regular or main):**
  It has its own independent existence in the system. Its instances are uniquely identified by their own identifying attributes (primary key) without needing other entities (e.g. `CUSTOMER`, `PRODUCT`, `BOOK`).

- **Weak entity:**
  It cannot exist on its own in the database. Its presence depends on the prior existence of a main strong entity (called the *owner* or *parent entity*). If an instance of the strong entity is deleted, all the instances of the weak entity linked to it no longer make sense and must be deleted in cascade. It is drawn with a **double rectangle**. Next to the relationship that links it to its strong entity you write **E** if it depends only in existence or **ID** if it also depends in identification.

> [!NOTE]
> **Example of a weak entity:**
> The entity `COPY` with respect to the strong entity `BOOK`. The library owns the intellectual work "Don Quixote" (`BOOK`, strong), but physically has 5 copies on the shelf (`COPY`, weak). If the work stops being lent and is deleted from the database, all its associated physical copies disappear automatically.

{{< quiz >}}
- q: "In EduGest, which of these options should be modelled as an **entity** and not as an attribute?"
  options: ["The shift (M/A)", "The vocational module", "The academic year (2025-26)", "The final mark"]
  answer: 1
  explain: "A module has its own properties (code, name, hours) and many instances. The shift and the academic year are **values**, and the mark depends on the student-module pair."
- q: "If a `BOOK` is deleted, its `COPY` instances disappear. What dependency does this describe?"
  options: ["Existence dependency", "Identification dependency", "Inheritance", "Aggregation"]
  answer: 0
  explain: "The dependent rows make no sense without the strong row: it is an **existence** dependency. Identification dependency also requires the weak entity's key to include the strong one's."
{{< /quiz >}}

---

{{< sesion n="2" h="2" tipo="t" >}}Attributes and relationships{{< /sesion >}}

### 2.2 Attributes: classification, structure and domain

An **attribute** is each of the qualitative or quantitative properties, characteristics or qualities that describe an entity type or a relationship.

The **domain** of an attribute is the set of all the valid atomic values that the attribute can legally take (e.g. the domain of `birth_date` is the set of valid dates that are not in the future).

#### Full classification of attributes

1. **Main identifying attribute (primary key - PK):**
   An attribute or minimal set of attributes whose values guarantee that each instance in the entity can be told apart uniquely. It is shown by **underlining the attribute name**. An identifier can never take null values (`NOT NULL`).

2. **Alternative identifying attribute (alternative key):**
   A candidate attribute that could also uniquely identify each instance but has not been chosen as the primary key. It is shown with a **dashed underline** (e.g. in `PERSON`, if `person_id` is the PK, the `id_card` or the `social_security_number` are alternative keys).

3. **Descriptive attribute (simple or scalar):**
   A conventional attribute that gives descriptive, non-identifying information and stores a single atomic value (e.g. `name`, `price`, `age`).

4. **Composite (structured) attribute:**
   An attribute that can be broken down hierarchically into several simple sub-attributes with their own meaning. It is drawn as a tree of ellipses (e.g. the attribute `address` is divided into `street`, `number`, `floor`, `postcode` and `city`).

5. **Multivalued attribute:**
   An attribute that can hold a list of several values for the same entity instance. It is shown with a label $N$ on the attribute line or with a double ellipse (e.g. a person who has several `phone` numbers or several `email` addresses).

6. **Derived (calculated) attribute:**
   An attribute whose value is not stored physically but calculated dynamically from other attributes stored in the database (e.g. the attribute `age` is calculated by subtracting the `birth_date` from the current date). It is drawn with a **dashed ellipse**.

{{% details title="Hint: multivalued attribute or entity?" %}}
If for each value you need to store **information of its own** (for a phone, its type or whether it is the main one; for an address, the date it was added), it is no longer a simple multivalued attribute: it is a **weak entity** related to the original one. A multivalued attribute only works when each value is an isolated piece of data.
{{% /details %}}

---

### 2.3 Relationships: degree, meaning and role names

A **relationship** is a semantic association that connects two or more entity types in the model. It is drawn as a **diamond** labelled with a descriptive verb in capitals (e.g. `BUYS`, `WORKS`, `BELONGS`). In these notes the diamond is split into two halves: the half facing each entity is painted **black** if its maximum cardinality is N and **white** if it is 1. So a white diamond is a 1:1 relationship, a black one an N:M and a half-and-half one a 1:N.

#### The degree of the relationship

The **degree** is the number of different entities that take part in the association:

- **Degree 1 — recursive (reflexive) relationship:** It links instances of an entity with the same entity. In these relationships you must give the **role name** that each participant plays in the association.
  - *Example:* The relationship `SUPERVISES` on the entity `EMPLOYEE`. One employee plays the role of *Boss* and other employees play the role of *Subordinates*.
- **Degree 2 — binary relationship:** It links two different entities (the most common form in modelling, e.g. `CUSTOMER` `PLACES` `ORDER`).
- **Degree 3 — ternary relationship:** It links three different entities at once (e.g. `TEACHER`, `SUBJECT` and `STUDENT_GROUP` in the relationship `TEACHES`).

---

{{< sesion n="3" h="2" tipo="t" >}}Minimum and maximum cardinalities{{< /sesion >}}

### 2.4 Cardinality constraints (minimum and maximum)

The **cardinality** of a relationship expresses the quantitative limits on how the entity instances take part in the association.

For each entity in a relationship, the cardinality is defined as a pair of values written in the format:
$$(Minimum\_cardinality, Maximum\_cardinality)$$

```text
ENTITY_A ──────(min_a, max_a)────── < RELATIONSHIP > ──────(min_b, max_b)────── ENTITY_B
```

#### 1. Minimum cardinality ($0$ or $1$)

- **$0$ (optional or partial participation):** An instance of the entity can exist in the database without being associated with any instance of the other entity.
- **$1$ (mandatory, total or existential participation):** Every instance of the entity must be associated with at least one instance of the other entity.

#### 2. Maximum cardinality ($1$ or $N$)

- **One-to-one relationship ($1:1$):** An instance of $A$ is related to at most one instance of $B$, and vice versa.
- **One-to-many relationship ($1:N$):** An instance of $A$ can be related to many instances of $B$, but an instance of $B$ can only be related to one of $A$.
- **Many-to-many relationship ($N:M$):** An instance of $A$ is related to many instances of $B$, and one of $B$ is related to many instances of $A$.

> [!TIP]
> **Mnemonic for reading cardinalities:**
> To determine the cardinality of `ENTITY_A` with respect to `ENTITY_B` in relationship `R`, ask yourself two questions while imagining you are an instance of `ENTITY_A`:
>
> 1. *With how many instances of `ENTITY_B` can an instance of `ENTITY_A` be associated at MINIMUM?* $\rightarrow$ **Minimum cardinality**.
> 2. *With how many instances of `ENTITY_B` can an instance of `ENTITY_A` be associated at MAXIMUM?* $\rightarrow$ **Maximum cardinality**.

> [!WARNING]
> **The most common mistake in the unit: reading the cardinality the wrong way round.** The same $(min, max)$ pair can go next to one entity or next to the opposite one depending on the book or the tool (see section 7.1). Before interpreting a diagram, **always turn it into a sentence**: "each ... is related to ... instances of ...".

#### How cardinality is drawn in these notes

{{< diagrama src="chen-cliente-pedido.svg" caption="CUSTOMER places ORDER: (1,1) next to CUSTOMER and (0,N) next to ORDER" >}}

> [!NOTE]
> **Two clues read together.** The (min, max) pair written next to an entity says with how many instances of **that** entity an instance of the other one is related. Also, the half of the diamond facing that entity is **black** if that maximum is N and **white** if it is 1. In the example, the half facing `ORDER` is black (a customer places many orders) and the half facing `CUSTOMER` is white (each order belongs to one customer). If a maximum is a fixed number greater than 1, such as (2,2), that half is black too.


#### Lab: read and build cardinalities

Change the values and watch how the diagram, the sentences, the type of relationship and the Mermaid syntax change.

{{< er-lectura >}}

{{< quiz >}}
- q: "In `WORKS_IN`, each employee is in exactly 1 department and each department has 0 or many employees. What type of relationship is it?"
  options: ["1:1", "1:N with DEPARTMENT on the \"1\" side", "1:N with EMPLOYEE on the \"1\" side", "N:M"]
  answer: 1
  explain: "Many employees share a single department: the \"1\" side is DEPARTMENT and the \"N\" side is EMPLOYEE. The foreign key will go in EMPLOYEE (UD03)."
- q: "In crow's foot notation, which symbol next to `STUDENT` expresses \"a group has zero or many students\"?"
  options: ["`||`", "`|o`", "`o{`", "`|{`"]
  answer: 2
  explain: "The circle means minimum zero and the crow's foot maximum many. The symbol next to an entity counts **how many instances of that entity** are associated with one of the other."
{{< /quiz >}}

{{< sesion n="4" h="1" tipo="p" practica="2.2" >}}Reading and writing cardinalities{{< /sesion >}}

{{< sesion n="5" h="2" tipo="p" practica="2.1" >}}Town library: from the requirements to the diagram{{< /sesion >}}

Sessions 4 and 5 are done with the [unit practicals](https://lorenalresusta.github.io/BBDD/ud02-modelo-er/ud02-practicas/) (in Spanish). Come prepared: you must have read up to here and tried the lab.

---

{{< sesion n="6" h="2" tipo="t" >}}Advanced constraints and EER hierarchies{{< /sesion >}}

## 3. Advanced constraints on relationships

In complex conceptual models with many crossing relationships between entities, advanced semantic constraints can be specified:

### 3.1 Exclusivity and exclusion

- **Exclusivity constraint:**
  It applies between two or more relationships ($R_1$ and $R_2$) that start from the same entity $A$. It says that an instance of $A$ can take part in relationship $R_1$ or in relationship $R_2$, but **never in both at the same time**.

  - *Real example:* A `TEACHER` can take part in the relationship `TEACHES` with a `COURSE` or in the relationship `ATTENDS` (as a student), but if they teach a course in a term, they cannot attend it as a student at the same time.
- **Exclusion constraint:**
  It says that if a specific pair of instances $(A_1, B_1)$ is linked through relationship $R_1$, that exact same pair is not allowed to be linked through relationship $R_2$.

---

### 3.2 Inclusiveness and inclusion

- **Inclusiveness constraint:**
  It says that for an instance of entity $A$ to take part in relationship $R_1$, it must also take part in relationship $R_2$.

- **Inclusion constraint:**
  It applies to the pairs of related instances. If the pair $(A_1, B_1)$ is associated through relationship $R_1$, that pair $(A_1, B_1)$ must already be related in $R_2$.

---

## 4. Model extensions (EER)

### 4.1 Generalisation and specialisation (inheritance)

The Enhanced Entity-Relationship (EER) model adds object-oriented concepts to manage hierarchies of entity classes:

{{< diagrama src="generalization-hierarchy.svg" caption="EER hierarchies: generalisation and specialisation" >}}

> [!NOTE]
> **How it is drawn.** The superclass is joined to the base of a **triangle**; lines to the subclasses come out of the opposite vertex. If the hierarchy is **disjoint**, an **arc** crosses those lines; if it is overlapping, there is no arc. Next to the triangle you write the label with the coverage and overlap: (T,D), (T,O), (P,D) or (P,O).


- **Supertype (generic entity):** The higher-level entity that holds the common attributes (including the primary key) and the general relationships shared by all the variants.
- **Subtype (specialised entity):** A lower-level entity that represents a specific subclass or variant of the supertype.
- **The inheritance principle:** Every subtype automatically inherits **all the attributes** (identifiers and descriptors) and **all the relationships** of the supertype. Subtypes only need to define their own attributes and relationships.
- **Specialisation (top-down approach):** A top-down design process that starts from a supertype entity and identifies specialised subgroups with their own properties.
- **Generalisation (bottom-up approach):** A bottom-up design process in which you notice several entities with repeated attributes and abstract a common supertype entity.

---

### 4.2 Classifying hierarchies (total/partial, disjoint/overlapping)

Depending on the rules for how supertype instances belong to the subtypes, there are two independent dimensions:

#### Dimension 1: coverage (total or partial)

- **Total ($T$):** Every instance of the supertype MUST belong to at least one of the subtypes.
- **Partial ($P$):** There can be instances of the supertype that do not belong to any specialised subtype.

#### Dimension 2: overlap (disjoint or overlapping)

- **Disjoint ($D$):** An instance of the supertype can belong to AT MOST one subtype (mutually exclusive subtypes).
- **Overlapping ($O$):** An instance of the supertype can belong to SEVERAL subtypes AT THE SAME TIME.

#### The four kinds of hierarchy

1. **Total and disjoint $(T, D)$:** Every instance of the supertype belongs to **one and only one** subtype.
   - *Example:* The entity `PERSON` divided into `MAN` and `WOMAN`.
2. **Partial and disjoint $(P, D)$:** An instance of the supertype may be in no subtype, but if it is, it can only belong to **one**.
   - *Example:* The entity `VEHICLE` specialised into `CAR` and `LORRY` (there may be vehicles in the database that are motorbikes with no specific subtype).
3. **Partial and overlapping $(P, O)$:** An instance may be in no subtype or belong to **several** at once.
   - *Example:* The entity `EMPLOYEE` specialised into `PROGRAMMER` and `MANAGER` (an employee can be just a programmer, or a programmer and a manager at the same time).
4. **Total and overlapping $(T, O)$:** Every instance must belong to at least one subtype and can be in **several** at the same time.

#### Lab: which hierarchy is it?

Set the rules (coverage and overlap) and tick which subtypes each employee belongs to: the table will tell you who breaks the hierarchy and which mapping strategies are valid.

{{< jerarquia >}}

{{< quiz >}}
- q: "Which mapping strategy is **not** valid for a partial, overlapping hierarchy?"
  options: ["A supertype table and one table per subtype", "A single table with a flag per subtype", "Only subtype tables", "All three are valid"]
  answer: 2
  explain: "With partial coverage there are supertype instances with no subtype, which would have no table to be stored in. \"Subtypes only\" is only allowed if the hierarchy is **total and disjoint**."
{{< /quiz >}}

---

{{< sesion n="7" h="2" tipo="t" >}}Aggregation and ternary relationships{{< /sesion >}}

### 4.3 Aggregation: modelling associations as entities

{{< diagrama src="agregacion-matrimonio.svg" caption="Aggregation MARRIAGE related to COURT" >}}

> [!NOTE]
> **How it is drawn.** Aggregation is a **box** that encloses the relationship and its entities. The new relationship is joined to the edge of the box, as if it were an entity.

**Aggregation** is an abstraction that lets you treat a relationship between two entities, together with those entities, as if it were a **higher-order entity (aggregate entity)**, so that this whole structure can in turn be related to a third entity.

#### Why is aggregation needed?

When you try to model a situation where a relationship only makes sense for certain combinations, without forcing a full ternary relationship.

> [!NOTE]
> **Classic example of aggregation:**
> Consider the relationship `MARRIED_TO` between the entities `MAN` and `WOMAN`. A civil marriage has to be registered at a `COURT`. Not every couple has a civil wedding (some marry in church). If we created a ternary relationship between `MAN`, `WOMAN` and `COURT`, we would wrongly force *every* marriage to record a court.
> **Solution with aggregation:** We wrap the relationship `MARRIED_TO` in an **aggregate entity** box called `MARRIAGE`. Then we relate the aggregate entity `MARRIAGE` to the entity `COURT` through the optional relationship `REGISTERED_AT`.

> [!TIP]
> **Aggregation or ternary?** Ask yourself: *can the relationship between the first two entities exist without the third one taking part?* If the answer is yes (not every marriage is registered at a court), you need **aggregation**. If the three participants are always inseparable in the fact you record (which teacher teaches which module to which group), it is a **ternary**.

---

### 4.4 Ternary relationships and formal cardinality analysis

{{< diagrama src="ternaria-imparte.svg" caption="1:N:N ternary relationship: TEACHER teaches SUBJECT to STUDENT_GROUP" >}}

> [!NOTE]
> **How it is drawn.** The ternary relationship is a **triangle divided into four**: each corner is joined to an entity and is painted **black** if its maximum is N and **white** if it is 1. The central triangle is always white. In the example, the (subject, group) pair has a single teacher, so the `TEACHER` corner is white.


A **ternary relationship** links three entities inseparably. To determine its cardinalities rigorously, you use the method of **fixing a pair of entities and analysing the range of the free end**:

#### Formal calculation method

We fix an instance of $A$ and an instance of $B$ at the same time, and ask:

- *With how many instances of $C$ can the pair $(A, B)$ be associated at minimum and at maximum?* $\rightarrow$ the $(min, max)$ pair on $C$.

#### Classification by maximum connectivity

1. **Connectivity $1:1:1$:**
   Any combination of two entities is associated with at most **one** instance of the third entity.

2. **Connectivity $1:1:N$:**
   The pair of entities $(A, B)$ is associated with **many** instances of $C$. However, the pairs $(A, C)$ and $(B, C)$ are associated with at most **one** instance of the remaining entity.

3. **Connectivity $1:N:M$:**
   The pair $(A, B)$ is associated with many instances of $C$, and the pair $(A, C)$ is associated with many instances of $B$. Only the pair $(B, C)$ is limited to a single instance of $A$.

4. **Connectivity $N:M:P$:**
   Any combination of pairs of two entities can be associated with **many** instances of the third, free entity.

---

{{< sesion n="8" h="1" tipo="t" >}}Five-step methodology and worked examples{{< /sesion >}}

## 5. Phases in building the conceptual schema

To produce a professional EER conceptual schema from a requirements text, apply a 5-step methodology:

1. **Step 1: Identify and select the entities:**
   Look for common nouns that represent objects with properties of interest. Discard nouns that represent simple values or instances.

2. **Step 2: Define primary keys and identifiers:**
   Give each entity unique identifying attributes (`PK`). Check whether there are weak entities that need composite keys with the strong entity.

3. **Step 3: Establish relationships and cardinalities:**
   Identify action verbs that connect the entities. For each relationship, carefully work out the $(min, max)$ cardinalities in both directions.

4. **Step 4: Assign attributes and domains:**
   Place the descriptive attributes in their entities. If an attribute depends on the combination of two entities (e.g. `rental_date` or `exam_mark`), it must be placed directly on the **relationship**.

5. **Step 5: Optimise and remove redundancy:**
   Review the diagram to detect redundant transitive relationships (relationships that can be deduced by combining other associations) and simplify the model.

---

{{% paso-a-paso titulo="From a requirements statement to an E/R diagram" %}}
{{% etapa titulo="1. Read the statement" %}}
"The library lends books to members. Several physical copies of each book are kept. A book can have several authors." Underline the **nouns** (candidate entities) and the **verbs** (candidate relationships).
{{% /etapa %}}
{{% etapa titulo="2. Entities" %}}
Candidates: library, book, member, copy, author. Is the library an entity? If there is only one, it is the context, not an entity: it is discarded. That leaves **BOOK, COPY, MEMBER, AUTHOR**.
{{% /etapa %}}
{{% etapa titulo="3. Identifiers" %}}
BOOK is identified by `isbn`; MEMBER by `member_number`; AUTHOR by `author_id`. COPY can only be told apart within its book: it is a **weak entity** with partial key `copy_number`.
{{% /etapa %}}
{{% etapa titulo="4. Relationships" %}}
AUTHOR–BOOK (*writes*), BOOK–COPY (*identifies*), MEMBER–COPY (*borrows*).
{{% /etapa %}}
{{% etapa titulo="5. Cardinalities" %}}
An author writes (0,N) books and a book is written by (1,N) authors → **N:M**. A book has (1,N) copies and each copy belongs to (1,1) book → **1:N**. A member borrows (0,N) copies and a copy is lent to (0,N) members over time → **N:M** with a `loan_date` attribute.
{{% /etapa %}}
{{% etapa titulo="6. Review" %}}
Does every entity have an identifier? Are there attributes that are really entities? Is any relationship missing? Compare it with the library diagram above.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 6. Complete worked examples

### 6.1 Example 1: Bookshop and publishers

**Requirements statement:**
Design the conceptual schema to manage a bookshop. For each `BOOK` we know its ISBN (primary key), title, number of pages and price. Each book is published by a single `PUBLISHER` (code, name, address and phone). A publisher can publish many books. A book can be written by several `AUTHOR`s (code, name, nationality) and an author can write several books.

{{< diagrama src="er-ej-libreria.svg" caption="Bookshop: E/R diagram in the notation of these notes" >}}

The same model in crow's foot notation:

```mermaid
erDiagram
    PUBLISHER ||--o{ BOOK : PUBLISHES
    AUTHOR }|--|{ BOOK : WRITES

    PUBLISHER {
        int publisher_code PK
        string name
        string address
        string phone
    }
    BOOK {
        string isbn PK
        string title
        int num_pages
        decimal price
    }
    AUTHOR {
        int author_code PK
        string name
        string nationality
    }
```

---

### 6.2 Example 2: A company and its departments

**Requirements statement:**
Design a company's database. It stores information on each `EMPLOYEE` (employee number, ID card, name, address and start date). Employees are assigned to a `DEPARTMENT` (department code, name). An employee belongs to a single department and several employees work in a department. An employee can be the head of a department. The employees' `CHILD` records (a weak entity with child number and name) are kept to manage social benefits.

{{< diagrama src="er-ej-empresa.svg" caption="Company: E/R diagram in the notation of these notes" >}}

The same model in crow's foot notation:

```mermaid
erDiagram
    DEPARTMENT ||--|{ EMPLOYEE : BELONGS_TO
    EMPLOYEE ||--o| DEPARTMENT : MANAGES
    EMPLOYEE ||--o{ CHILD : HAS

    DEPARTMENT {
        int dept_code PK
        string dept_name
    }
    EMPLOYEE {
        int emp_number PK
        string id_card
        string name
        date start_date
    }
    CHILD {
        int child_number PK
        string child_name
    }
```

---

### 6.3 Example 3: Organising a scientific conference

**Requirements statement:**
A scientific conference needs to organise its activities. Each `PARTICIPANT` is recorded (code, name, address, country). Participants can present a `PAPER` (identifying title, number of pages). A paper is written by one or more participants. Several participants are assigned to each paper as reviewers. Papers are presented in a `SESSION` (session number, date, time). A session hosts several papers but a paper is only presented in one session.

---

### 6.4 Example 4: The pastry company "PAVA S.A."

{{< diagrama src="eer-example-pava.svg" caption="EER diagram for PAVA S.A." >}}

#### PAVA S.A. model specification

1. **PRODUCT and INGREDIENT:** An $N:M$ relationship called `MADE_OF` with the descriptive attribute `percentage` to show how much of each ingredient goes into the recipe.
2. **FORMATS:** The entity `PRODUCT` is sold in different `PRODUCT_FORMAT`s (weight in grams and specific selling price).
3. **CUSTOMER and ORDER:** A `CUSTOMER` places many `ORDER`s. Each order includes several detail lines asking for specific units of a product in a given format.
4. **COMPETITORS:** A relationship tracking similar products launched by rival brands on the market.

---

{{< sesion n="9" h="1" tipo="t" >}}Notations and modelling tools{{< /sesion >}}

## 7. Notations and modelling tools

The E/R model is **one**, but there are several ways of drawing it. It is important to recognise them because each tool uses its own (RA6.a).

| Notation | How it represents relationships | Cardinality | Where you will find it |
|---|---|---|---|
| **Chen** (original, 1976) | A diamond between the entities, split into two halves (black if the maximum is N, white if it is 1); a ternary is a triangle. Attributes in ovals | (min, max) pairs next to each entity and the colour of each half of the diamond | Textbooks, exams, these notes |
| **Crow's foot** (Martin/IE) | A line between entities. Attributes inside the rectangle | Symbols at the ends: `\|` one, `o` zero, `<` many | draw.io, MySQL Workbench, Mermaid, Lucidchart |
| **Barker** | A solid (mandatory) or dashed (optional) line with a crow's foot | Line style and crow's foot | Oracle SQL Developer Data Modeler |
| **UML (class diagram)** | Associations between classes | Multiplicity `0..1`, `1`, `0..*`, `1..*` | Software engineering, CASE tools |

### 7.1 Equivalence between Chen and crow's foot notation

Always read the cardinality **from one entity towards the other**. In crow's foot notation, the symbol **next to an entity** shows how many instances of **that** entity are related to one instance of the entity at the other end.

| Chen (participation of the opposite entity) | Crow's foot | Reading |
|---|---|---|
| (0, 1) | `\|o` | zero or one |
| (1, 1) | `\|\|` | exactly one |
| (0, N) | `o{` | zero or many |
| (1, N) | `\|{` | one or many |

Example: "a **group** has **zero or many** students and a **student** belongs to **zero or one** group".

```mermaid
erDiagram
    STUDENT_GROUP |o--o{ STUDENT : "belongs to"
    STUDENT_GROUP {
        string group_code PK
        string shift
    }
    STUDENT {
        int student_id PK
        string student_number UK
        string name
    }
```

> [!WARNING]
> In Chen notation, some books place the (min, max) pair **next to the entity itself** and others **next to the opposite entity**. Before reading a diagram, check which convention it uses. In these notes, the (min, max) cardinality next to an entity indicates **how many instances of that entity** one instance of the other is related to. The half of the diamond facing that entity is black if that maximum is N and white if it is 1.

### 7.2 Tools

| Tool | Type | Recommended use |
|---|---|---|
| **draw.io / diagrams.net** | Free, web and desktop | E/R diagrams in Chen and crow's foot notation. Integrates with VS Code and Git |
| **Oracle SQL Developer Data Modeler** | Free | Logical and relational model; generates Oracle DDL automatically (UD03 and UD05) |
| **ERDPlus** | Free web tool | Chen diagrams and automatic conversion to the relational model |
| **Mermaid** | Text to diagram | Diagrams in Markdown inside the repository (like the ones in these notes) |
| **Pencil and paper** | — | First sketches and exams. Still the fastest way to think |

> [!TIP]
> A graphical tool **does not design for you**. First reason out entities, relationships and cardinalities from the requirements; then move it to the tool. Keep the source file (`.drawio`, `.dmd`, `.md`) in the repository as well as the exported image.

---

{{< sesion n="10" h="2" tipo="p" practica="2.3" >}}Streaming platform{{< /sesion >}}

{{< sesion n="11" h="2" tipo="p" practica="EduGest-2" >}}EduGest conceptual model{{< /sesion >}}

## 8. Guided Case: the EduGest E/R Model

We apply the methodology from section 5 to part of the [EduGest requirements](/guia/proyecto-edugest#1-requirements-interview-with-the-head-of-studies): programmes, modules, groups and students.

### Step 1. Candidate entities

We underline the nouns in the requirements and ask whether each one has **its own properties** and **distinct instances**:

| Noun | Entity? | Reason |
|---|---|---|
| vocational programme | Yes | Has a code, name, level and hours |
| professional module | Yes | Has a code, name, year and hours |
| group | Yes | Has a code, shift, tutor |
| student | Yes | Many attributes of its own |
| academic year (2025-26) | No | It is a **value** that describes an enrolment. It becomes an attribute |
| shift | No | It is a value (M/A) of a group attribute |
| tutor | No (role) | It is a **teacher** playing a role: modelled as a relationship |

### Step 2. Identifiers

- `PROGRAMME`: `programme_code` (DAM, DAW...).
- `MODULE`: the official code **is not enough**, because 0484 appears in DAM and in DAW with different groups and teachers. Options: an artificial identifier `module_id`, or treat `MODULE` as a **weak entity** of `PROGRAMME` (identifier `code` + `programme_code`). Both are correct; we choose the artificial identifier and note that (`code`, `programme_code`) must be **unique**.
- `STUDENT_GROUP`: `group_code`. `STUDENT`: `student_number` (or an internal identifier).

### Step 3. Relationships and cardinalities

| Relationship | Question | Cardinality |
|---|---|---|
| PROGRAMME — *is made up of* — MODULE | How many modules does a programme have? How many programmes does a module belong to? | A programme has (0, N) modules (SMR has none yet); a module belongs to (1, 1) programme |
| PROGRAMME — *organises* — STUDENT_GROUP | | A programme has (0, N) groups; a group belongs to (1, 1) programme |
| STUDENT_GROUP — *belongs to* — STUDENT | | A group has (0, N) students; a student is in (0, 1) group |
| STUDENT — *enrols in* — MODULE | Can a student enrol in several modules? Can a module have several students? | N:M. Relationship attributes: academic year, date, exam sitting, mark |

### Step 4. Relationship attributes

The **mark** does not belong to the student (who has many) or to the module (taken by many): it depends on the student-module **pair** **and** on the academic year. That is why it goes in the *enrols in* relationship. Also, since a student can repeat a module in another year, the academic year is part of what identifies each enrolment.

### Step 5. Review

- Are there cycles? If a student belongs to a group and the group to a programme, a direct STUDENT-PROGRAMME relationship is **not** needed: it would be **redundant** (it can be deduced).
- Are there constraints the diagram does not capture? Yes: a student should only enrol in modules of their group's programme. It is recorded as a **textual constraint** (RA6.h).

```mermaid
erDiagram
    PROGRAMME ||--o{ MODULE : "is made up of"
    PROGRAMME ||--o{ STUDENT_GROUP : "organises"
    STUDENT_GROUP |o--o{ STUDENT : "belongs to"
    STUDENT ||--o{ ENROLMENT : "makes"
    MODULE ||--o{ ENROLMENT : "is the subject of"
    ENROLMENT {
        string academic_year
        date enrolment_date
        int sitting
        decimal final_mark
    }
```

> [!NOTE]
> Crow's foot notation has no diamonds, so the N:M relationship *enrols in*, which has attributes, is drawn as an intermediate entity `ENROLMENT`. In Chen notation it would be a diamond with the four attributes. Both represent the same thing.

---

## 9. Common Mistakes and Good Practice

| Common mistake | Why it is a mistake | How to avoid it |
|---|---|---|
| Modelling a value as an entity (`SHIFT`, `COLOUR`) | An entity needs properties and instances of interest of its own | Ask yourself what attributes it would have. If none, it is an attribute |
| Putting a relationship attribute in an entity (`mark` in `STUDENT`) | The attribute depends on both entities at once | If the value changes with the pair, it goes in the relationship |
| Using the name as identifier | Names repeat and change | Use stable codes or artificial identifiers |
| Redundant relationships (cycles in the diagram) | They create duplicated and inconsistent data | Check whether the relationship can be deduced from others |
| Cardinalities "by eye" | They produce badly designed tables in UD03 | Always ask both questions (minimum and maximum) in both directions |
| Derived attributes (`age`) stored as normal attributes | They become out of date | Store `birth_date` and calculate the age |
| Inventing requirements | The design no longer answers the client | Record doubts as **assumptions** and validate them with the client |

**Good practice:** entity names in singular and capitals, relationships with verbs, a data dictionary with the meaning of each attribute and a list of **semantic assumptions** explaining the decisions the requirements leave unclear.

---

{{< tarjetas titulo="Review the UD02 terms" >}}
- t: "Entity"
  d: "Real-world object about which information is stored."
- t: "Weak entity"
  d: "Entity that cannot be identified on its own: it depends on another."
- t: "Multivalued attribute"
  d: "Attribute that can have several values for the same instance."
- t: "Cardinality (min,max)"
  d: "Minimum and maximum number of instances with which an entity takes part in a relationship."
- t: "Generalisation"
  d: "Grouping similar entities into a supertype with the common attributes."
- t: "Aggregation"
  d: "Treating a relationship as if it were an entity so it can be related to another."
{{< /tarjetas >}}

## 10. Summary and Conclusions

- The **EER model** is the standard conceptual graphical language for abstracting real-world requirements into a rigorous database schema.
- **Weak entities** depend on a strong entity and form composite keys to guarantee existential integrity.
- **Generalisation/specialisation hierarchies** avoid duplication through the principle of **attribute inheritance**.
- **Aggregation** and **ternary relationships** make it possible to resolve complex association semantics without distorting cardinalities.
- A rigorous 5-step methodology ensures that the later translation to the **relational model** produces well-structured, normalised tables.
- The same model can be drawn in **Chen**, **crow's foot**, Barker or UML notation. Graphical tools help to represent it, but design decisions are reasoned from the requirements.
- Rules the diagram cannot express are documented as **textual constraints** to be implemented later.

---

## 11. Worked Exercises

### 1. Theory Question: Weak Entities

**Question:** Explain the difference between existence dependency and identification dependency in a weak entity.
{{% details title="Explained Solution" %}}
- *Existence dependency:* Occurs when the instances of the weak entity cannot survive in the database if the related strong entity instance is deleted (e.g. if a `CONTRACT` is deleted, its associated `PAYMENTS` disappear).
- *Identification dependency:* Occurs when the weak entity does not have an identifying attribute of its own sufficient to be a primary key, so it must combine its partial identifier (discriminator) with the primary key of the owning strong entity.
{{% /details %}}

---

### 2. EER Hierarchy Analysis

**Question:** In a company, the entity `EMPLOYEE` is specialised into `IT_STAFF` and `ADMIN_STAFF`. Classify the hierarchy by its constraints if it is established that:

- a) Every employee must be either IT staff or administrative staff.
- b) An employee can do IT and administrative work at the same time.

{{% details title="Explained Solution" %}}
- a) Since every employee must be in at least one subclass, the coverage is **Total ($T$)**.
- b) Since they can belong to both subclasses at once, the overlap is **Overlapping ($O$)**.
- **Resulting classification:** **Total and Overlapping $(T, O)$** hierarchy.
{{% /details %}}

---

### 3. EER Design Exercise

**Problem:** Design the conceptual schema for a hospital. It records `PATIENT` (social security number, name) and `DOCTOR` (registration number, name, speciality). A doctor sees many patients and a patient can be seen by different doctors. For each consultation, the `consultation_date` and the `diagnosis` must be recorded.

{{% details title="Explained Solution" %}}
- **Entities:** `PATIENT` (PK: `ssn`) and `DOCTOR` (PK: `registration_number`).
- **Relationship:** `SEES` between `DOCTOR` and `PATIENT`.
- **Cardinalities:**
  - `DOCTOR` with respect to `SEES`: $(0, N)$ (a doctor may not have seen any patients yet or may see many).
  - `PATIENT` with respect to `SEES`: $(1, N)$ (a patient must have been seen at least once and can be seen by several doctors).
- **Relationship attributes:** Since the same doctor can see the same patient on different dates with different diagnoses, the attributes `consultation_date` and `diagnosis` are placed directly on the $N:M$ relationship `SEES`.
{{% /details %}}

---

## 12. Self-Assessment

Answer the questions and press **Check**. Each answer includes an explanation.

{{< quiz >}}
- q: "In the E/R model, which design phase are we in?"
  options: ["Physical design", "Logical design", "Conceptual design", "Implementation"]
  answer: 2
  explain: "The E/R model represents reality **independently of the DBMS**: it is conceptual design. Moving to tables (UD03) is logical design."
- q: "An employee's date of birth is stored and we want to know their age. How is age modelled?"
  options: ["Composite attribute", "Derived attribute", "Multivalued attribute", "Weak entity"]
  answer: 1
  explain: "Age is **calculated** from the date of birth. Storing it as a normal attribute would make it go out of date."
- q: "A `COPY` is identified by its number within each `BOOK` (copy 1, 2, 3 of each book). What is `COPY`?"
  options: ["A weak entity by identification", "A strong entity", "A specialisation of BOOK", "A multivalued attribute"]
  answer: 0
  explain: "Its number is only unique **within** a book: it needs the key of `BOOK` to be identified. It is a weak entity by identification (and also by existence)."
- q: "A student enrols in several modules and each module has several students. Where does the `mark` attribute go?"
  options: ["In STUDENT", "In MODULE", "In the enrolment relationship", "In an independent MARK entity with no relationships"]
  answer: 2
  explain: "The mark depends on the student-module **pair** (and on the academic year). That is why it is an attribute of the relationship."
- q: "Every vehicle in a fleet is a car or a van, never both. What kind of hierarchy is it?"
  options: ["Partial and overlapping", "Total and disjoint", "Partial and disjoint", "Total and overlapping"]
  answer: 1
  explain: "**Total** because every vehicle belongs to some subclass; **disjoint** because it cannot belong to both at once."
- q: "In crow's foot notation, what does the symbol `o{` next to an entity indicate?"
  options: ["Exactly one", "Zero or one", "One or many", "Zero or many"]
  answer: 3
  explain: "The circle indicates the minimum is **zero** (optional participation) and the crow's foot that the maximum is **many**."
- q: "A company records which doctor sees which patient in which consulting room and on which date. Each doctor-patient pair can repeat in different rooms. Which type of relationship fits best?"
  options: ["Three independent binary relationships", "A ternary relationship", "A hierarchy", "A recursive relationship"]
  answer: 1
  explain: "The fact we want to record links doctor, patient and room **at the same time**. Three binary relationships would lose which doctor saw which patient in which room."
- q: "A diagram includes STUDENT–GROUP, GROUP–PROGRAMME and also STUDENT–PROGRAMME. What problem might it have?"
  options: ["None, more relationships give more information", "A redundant relationship that can be deduced from the other two", "A badly identified weak entity", "A hierarchy is missing"]
  answer: 1
  explain: "If a student's programme can be deduced from their group, the direct relationship is **redundant** and can cause inconsistencies (the student being in a DAM group and in the DAW programme)."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Check your answers at the end: each question explains why the answer is correct, and you can reset and repeat them as often as you like.

#### Test A · Elements of the E/R model

{{< quiz >}}
- q: "In an E/R diagram, an **identifying attribute** (key) of an entity is…"
  options: ["Any mandatory attribute", "The attribute, or set of attributes, that uniquely distinguishes each occurrence of the entity", "The attribute with the most characters", "The one that appears first in the list"]
  answer: 1
  explain: "The key identifies each occurrence unambiguously: an ID card number for a person, the number plate for a car."
- q: "A **multivalued** attribute is one that…"
  options: ["Can take several values for the same occurrence (e.g. a customer's phone numbers)", "Has several data types", "Is calculated from others", "Is repeated in several entities"]
  answer: 0
  explain: "When moving to tables, a multivalued attribute becomes a separate table. Do not confuse it with a composite one (address = street + number + postcode)."
- q: "Age calculated from the date of birth is a … attribute"
  options: ["Composite", "Multivalued", "Derived", "Identifying"]
  answer: 2
  explain: "A derived attribute is obtained from others and, in general, is not stored: it is calculated when needed."
- q: "If each **EMPLOYEE** works in a single **DEPARTMENT** and a department has many employees, the cardinality between them is…"
  options: ["1:1", "1:N (department to employee)", "N:M", "0:0"]
  answer: 1
  explain: "A department (1) has many employees (N). The key on the 1 side ends up as a foreign key on the N side."
- q: "An **N:M** relationship between `STUDENT` and `MODULE` almost always ends up in the relational model as…"
  options: ["A foreign key in STUDENT", "A foreign key in MODULE", "An intermediate table with the keys of both", "A multivalued attribute"]
  answer: 2
  explain: "The intermediate table (enrolment) has the keys of both entities as its composite key and can carry its own attributes, such as the mark."
- q: "The cardinality **(0,N)** at one end of an entity means…"
  options: ["Mandatory participation, a single value", "Optional participation: it may be related to no occurrence and may be related to many", "Mandatory participation with many", "The relationship does not exist"]
  answer: 1
  explain: "The first number is the minimum (0 = optional, 1 = mandatory) and the second the maximum (1 or N)."
{{< /quiz >}}

#### Test B · Weak entities, hierarchies and cases

{{< quiz >}}
- q: "Which of these is a good example of a **weak entity**?"
  options: ["`CUSTOMER`", "`ORDER_LINE`, identified by the line number within its `ORDER`", "`PRODUCT`", "`SUPPLIER`"]
  answer: 1
  explain: "The line cannot be identified on its own: it needs the order it belongs to (order 7, line 1)."
- q: "In a **total and exclusive** hierarchy of `PERSON` into `STUDENT` and `TEACHER`…"
  options: ["Every person is a student or a teacher, and never both", "A person can be both and also neither", "There are only students", "It cannot be transformed into tables"]
  answer: 0
  explain: "Total: there are no people outside the subtypes. Exclusive (disjoint): no case belongs to both."
- q: "A **recursive** (or reflexive) relationship is one that…"
  options: ["Relates an entity to itself, such as `EMPLOYEE` supervises `EMPLOYEE`", "Relates three entities", "Has no attributes", "Is always 1:1"]
  answer: 0
  explain: "The roles (manager/subordinate) distinguish the two ends of the relationship."
- q: "What happens when a relationship needs **three entities at once** (teacher, module, group) and the information only makes sense together?"
  options: ["A ternary relationship is used (or it is reified into an entity)", "One of the entities is ignored", "It is drawn with colours", "It becomes an attribute"]
  answer: 0
  explain: "A ternary is not equivalent to three binaries: the specific combination (which teacher teaches which module to which group) would be lost."
- q: "During requirements analysis, the client says: \"we store each student's age\". What is most advisable?"
  options: ["Store the age as it is", "Store the date of birth and derive the age", "Store nothing", "Store the age and the date of birth"]
  answer: 1
  explain: "Age changes every year; the date of birth does not. Storing the primitive data avoids out-of-date information."
- q: "What is the correct sequence of database design?"
  options: ["Physical → logical → conceptual", "Conceptual → logical → physical", "Logical → conceptual → physical", "Implementation → requirements → model"]
  answer: 1
  explain: "First you understand the problem (E/R), then translate it into the DBMS model (relational) and finally make it concrete in the DBMS (types, indexes, storage)."
{{< /quiz >}}

## References

- Chen, P. P. (1976). "The Entity-Relationship Model: Toward a Unified View of Data". *ACM Transactions on Database Systems*, 1(1).
- Elmasri, R. and Navathe, S. B. *Fundamentals of Database Systems*. Pearson.
- [Mermaid: entity-relationship diagram syntax](https://mermaid.js.org/syntax/entityRelationshipDiagram.html).
