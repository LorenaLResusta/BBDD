---
title: "Relational model - Practicals"
weight: 2
bookToc: true
math: true
---

# UD03 · Practicals

{{< ra "RA6:a,b,c,d,e,f,h" "RA2:a,d,e" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [3.1 Library: from the E/R to tables](#practical-31--library-from-the-er-to-tables) | Guided | ●○○ | RA6.b, RA6.c, RA6.d, RA6.e |
| [3.2 Referential integrity simulator](#practical-32--referential-integrity-simulator) | Guided | ●●○ | RA6.f, RA2.e |
| [3.3 Three ways to transform a hierarchy](#practical-33--three-ways-to-transform-a-hierarchy) | Independent | ●●○ | RA6.b, RA6.d, RA6.e |
| [3.4 Reverse engineering a schema](#practical-34--reverse-engineering-a-schema) | Challenge | ●●● | RA6.a, RA6.d |
| [3.5 Constraint catalogue for a hotel](#practical-35--constraint-catalogue-for-a-hotel) | Independent | ●●○ | RA6.h |
| [EduGest project · UD03](#edugest-project--ud03-logical-model) | Project | ●●○ | RA6.a-f, RA6.h |
| [3.6 Understanding a relational schema](#practical-36--understanding-a-relational-schema) | Guided | ●○○ | RA6.b, RA6.c, RA6.d |
| [Task 1 · Shipping company](#task-1--shipping-company-captains-containers-ports-and-ships) | Guided | ●○○ | RA6.b-e |
| [Task 2 · Secondary school](#task-2--secondary-school-modules-enrolments-class-representatives-and-lockers) | Independent | ●●○ | RA6.b-e, RA6.h |
| [Task 3 · Car dealership](#task-3--car-dealership-sales-services-and-mechanics) | Independent | ●●○ | RA6.b-e |
| [Task 4 · Rural holiday homes](#task-4--rural-holiday-homes) | Independent | ●●○ | RA6.b-e |
| [Task 5 · Abstract schema 1](#task-5--abstract-schema-1-11n-ternary-and-aggregation) | Challenge | ●●● | RA6.b-e, RA6.h |
| [Task 6 · Abstract schema 2](#task-6--abstract-schema-2-aggregation-with-a-11-relationship-and-existence-dependency) | Challenge | ●●● | RA6.b-e, RA6.h |
| [Task 7 · Abstract schema 3](#task-7--abstract-schema-3-ternary-with-a-repeated-entity) | Challenge | ●●● | RA6.b-e, RA6.h |
| [Exercise bank](#exercise-bank) | Independent | ●○○ to ●●● | RA6, RA2 |

> [!TIP]
> To write relational schemas, always use the same notation: `TABLE(`<u>primary_key</u>`, attribute, `*foreign_key*`)`. Under each table, list the foreign keys with the table they point to, the alternative keys and the attributes that **allow nulls**.

---

## Practical 3.1 · Library: from the E/R to tables

{{< practica num="3.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA6: b, c, d, e" sgbd="Paper or modelling tool" entrega="Relational schema + relational diagram" >}}

#### Objective

Apply the transformation rules one by one to the conceptual model from practical 2.1 and obtain a complete, justified relational schema.

#### Context

The Montepinar library (*La que se avecina*) already has its diagram; now it has to become tables. We start from the municipal library diagram in [practical 2.1](/ud02-modelo-er/ud02-practicas):

{{< diagrama src="en/chen-biblioteca.svg" caption="Chen diagram of the library: authors, books and copies" >}}

#### Procedure

{{% steps %}}

1. **Strong entities → tables.** Each strong entity gives a table with its attributes; the identifier becomes the primary key.

    - AUTHOR(<u>author_code</u>, name, nationality)
    - BOOK(<u>isbn</u>, title, pub_year, publisher)
    - MEMBER(<u>member_no</u>, id_card, name, phone) · `id_card` UQ

2. **Weak entity → table with the owner's key.** The primary key of `COPY` combines the key of `BOOK` and its discriminator. That part of the key is also a foreign key.

    - COPY(<u>*isbn*, copy_no</u>, status) · FK isbn → BOOK

3. **N:M relationship → new table.** `WRITES` becomes a table with the keys of the two entities.

    - WRITES(<u>*author_code*, *isbn*</u>) · FK author_code → AUTHOR, FK isbn → BOOK

4. **Repeatable N:M relationship with attributes → new table with the date in the key.** Because a member can borrow the same copy on different occasions, the key includes the checkout date.

    - LOAN(<u>*member_no*, *isbn*, *copy_no*, checkout_date</u>, due_date, return_date)
    - FK member_no → MEMBER; FK (isbn, copy_no) → COPY · `return_date` allows NULL

5. **Check the composite foreign keys.** A foreign key points to the **whole** primary key of the referenced table: (isbn, copy_no) → COPY(isbn, copy_no), not each column separately.

6. **Draw the relational diagram** with a modelling tool (for example, draw.io) or on paper.

{{% /steps %}}

{{< solucion id="ud03-001" title="Resulting relational diagram" />}}

#### Check

{{% comprobacion %}}
- [ ] There are **6** tables: 4 for the entities and 2 for the N:M relationships.
- [ ] The primary key of `LOAN` has 4 columns, or you have justified an artificial key with an alternative key (UQ) on those 4 columns.
- [ ] The foreign key from `LOAN` to `COPY` is **composite**.
- [ ] You have stated which columns allow nulls.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Creating two separate foreign keys `isbn → BOOK` and `copy_no → COPY`. `copy_no` on its own identifies nothing.
> - Forgetting the constraint "a book has at least one author". The minimum participation of 1 of `BOOK` in `WRITES` **cannot** be guaranteed with a foreign key: it has to be documented (RA6.h).

#### Extension

Replace the composite key of `LOAN` with an artificial identifier `loan_id`. What alternative key constraint (UQ) do you need so that no information is lost? What are the advantages and disadvantages of each option?

---

## Practical 3.2 · Referential integrity simulator

{{< practica num="3.2" tipo="Guiada" duracion="1 session" nivel="2" ra="RA6: f · RA2: e" sgbd="Paper" entrega="Answer sheet" >}}

#### Objective

Predict the effect of delete and update operations according to the referential integrity policy of each foreign key.

#### Context

A fragment of EduGest with this data:

**STUDENT_GROUP**

| group_code | programme_code | tutor_id |
|---|---|---|
| 1DAM | DAM | 103 |
| 1DAW | DAW | 106 |
| 2ASIR | ASIR | NULL |

**STUDENT**

| student_id | name | group_code |
|---|---|---|
| 1 | Adrián | 1DAM |
| 2 | Rubén | 1DAM |
| 14 | Carla | 1DAW |
| 30 | Zoe | NULL |

**ENROLMENT**

| enrolment_id | student_id | module_id |
|---|---|---|
| 10001 | 1 | 2 |
| 10002 | 1 | 3 |
| 10050 | 14 | 12 |

Foreign keys: `STUDENT.group_code → STUDENT_GROUP` and `ENROLMENT.student_id → STUDENT`.

#### Task

For each scenario, state whether the operation **is executed or rejected** and, if it is executed, what the three tables look like afterwards.

| # | Policy of the foreign key student → group | Policy of the foreign key enrolment → student | Operation |
|---|---|---|---|
| A | Restrict | Cascade | Delete group 1DAM |
| B | Set null | Cascade | Delete group 1DAM |
| C | Cascade | Restrict | Delete group 1DAM |
| D | Cascade | Cascade | Delete group 1DAM |
| E | any | any | Delete group 2ASIR |
| F | any | any | Add student 40, Eva, to group 3DAM |

{{< solucion id="ud03-002" title="Solutions" />}}

#### Extension

Which policy would you choose for each foreign key in EduGest? Justify at least three decisions. Remember that in a school, enrolments and marks are **official documents**.

> [!CAUTION]
> Cascade delete is convenient, but it turns a human error (deleting the wrong group) into a massive loss of data. Use it only when the child rows make no sense without the parent row **and** have no value of their own.

---

## Practical 3.3 · Three ways to transform a hierarchy

{{< practica num="3.3" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: b, d, e" sgbd="Paper or Data Modeler" entrega="Three schemas + comparison table" >}}

#### Objective

Compare the alternatives for transforming a hierarchy and choose the most suitable one for each case.

#### Task

Use the employee hierarchy of the veterinary clinic from [practical 2.4](/ud02-modelo-er/ud02-practicas): `EMPLOYEE` (total and disjoint) with `VET`, `ASSISTANT` and `ADMIN_STAFF`.

{{< diagrama src="en/chen-jerarquia-empleados.svg" caption="Specialisation hierarchy in Chen notation" >}}

1. **Option 1. A single table** with all the attributes and an `emp_type` discriminator.
2. **Option 2. One table for the superclass and one per subclass**, each with the primary key of the superclass as a foreign key.
3. **Option 3. Tables for the subclasses only**, each with the common attributes repeated.

For each option, write the relational schema and answer:

| Question | Option 1 | Option 2 | Option 3 |
|---|---|---|---|
| How many nulls appear? | | | |
| How do you get a list of **all** the employees? | | | |
| How do you guarantee that the hierarchy is **disjoint**? | | | |
| How do you guarantee that it is **total**? | | | |
| What happens to the relationship "a vet carries out consultations"? | | | |

Finish by recommending one option for the clinic.

#### Check

- [ ] In option 1 you propose a row constraint that forces `licence_no` to be filled in when `emp_type = 'VET'`.
- [ ] In option 2 you identify that disjointness is **not** guaranteed by foreign keys alone.
- [ ] In option 3 you notice that the relationship with `CONSULTATION` only affects `VET` and that the ID card number could be repeated across subclasses.

{{% details title="Hint: the row rule for option 1" %}}
Ask yourself three questions for each option: which attributes are compulsory **only** for one type of employee? How does the DBMS know which type each row is? Which combinations of "type" and "filled-in attributes" are valid? The row rule for option 1 must accept only those combinations: a vet with a licence number, an assistant with a qualification, and an administrative employee with neither.
{{% /details %}}

---

## Practical 3.4 · Reverse engineering a schema

{{< practica num="3.4" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: a, d" sgbd="Paper or draw.io" entrega="Reconstructed E/R diagram + report" >}}

#### Objective

Interpret an existing relational schema, rebuild the conceptual model it comes from and detect questionable design decisions.

#### Context

The padel club in *Machos Alfa* has changed its IT person and nobody left any documentation. You inherit the database of a **padel club**. There is no documentation, only this schema:

```text
PLAYER(player_id, name, phone, skill_level, usual_partner_id*)
    FK usual_partner_id → PLAYER
COURT(court_no, court_type, covered)
BOOKING(court_no*, booking_date, start_time, player_id*, price)
    FK court_no → COURT, FK player_id → PLAYER
PLAYS(court_no*, booking_date*, start_time*, player_id*)
    FK (court_no, booking_date, start_time) → BOOKING, FK player_id → PLAYER
TOURNAMENT(tournament_id, name, start_date)
REGISTRATION(tournament_id*, player1_id*, player2_id*, category)
    FK tournament_id → TOURNAMENT, FK player1_id → PLAYER, FK player2_id → PLAYER
```

#### Task

1. Underline the primary keys you deduce and justify them.
2. Draw the E/R diagram it comes from: entities, relationships (including the recursive one), cardinalities and weak entities.
3. What does `BOOKING.player_id` mean and what does `PLAYS` mean? Are they redundant?
4. Detect at least **two problems**. For example, what prevents the same pair from registering twice by swapping the order of the players?
5. Propose the constraints (alternative key, row rule or written constraints) that solve them.

{{% details title="Hint for point 4" %}}
With `REGISTRATION(tournament_id, player1_id, player2_id)` as the key, the rows (T1, 5, 8) and (T1, 8, 5) are different for the DBMS but represent the same pair. A row rule ("`player1_id` less than `player2_id`") forces the pair to be stored always in the same order. What prevents a player from registering with themselves?
{{% /details %}}

---

## Practical 3.5 · Constraint catalogue for a hotel

{{< practica num="3.5" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: h · RA2: e" sgbd="Text document" entrega="Constraint catalogue" >}}

#### Objective

Classify business rules according to where they can be implemented, and document the ones the logical model does not capture.

#### Context

The Alarcóns' *Gran Hotel* is back: this is the schema you inherit. A simplified hotel schema:

```text
ROOM(room_no, room_type, capacity, nightly_price)
CUSTOMER(customer_id, id_card, name, birth_date)
BOOKING(booking_id, customer_id*, room_no*, check_in_date, check_out_date, num_guests, amount)
```

#### Task

Classify each rule into one of these categories: **PK / alternative key**, **FK**, **compulsory attribute**, **row rule** or **not representable** (document it and implement it in UD08). In the last case, use the documentation format from the theory.

1. Two customers cannot have the same ID card number.
2. The check-out date is later than the check-in date.
3. The number of guests does not exceed the capacity of the room.
4. A room cannot have two bookings whose dates overlap.
5. The room type is "single", "double" or "suite".
6. The customer who makes the booking must be an adult on the check-in date.
7. The amount is the price per night multiplied by the number of nights.
8. Every booking belongs to an existing customer.

#### Check

{{% comprobacion %}}
- [ ] Rules 3, 4, 6 and 7 are classified as not representable or justified as such.
- [ ] Rule 2 is a row rule: `check_out_date` later than `check_in_date`.
- [ ] For rule 7 you discuss whether it is better to **store** the amount or **calculate** it.
{{% /comprobacion %}}

---

## EduGest project · UD03: logical model

{{< practica num="EduGest-3" tipo="Proyecto" duracion="Cross-cutting work (2 weeks)" nivel="2" ra="RA6: a, b, c, d, e, f, h" sgbd="draw.io or another modelling tool" entrega="edugest/docs/03-modelo-relacional.md + diagram" >}}

#### Task

Transform **your** EduGest E/R model (practical EduGest-2) into a relational model:

1. Complete relational schema with primary, foreign and alternative keys, and the columns that allow nulls.
2. Traceability table: E/R element → rule applied → resulting table or column (like the one in the [guided case](/ud03-modelo-relacional/ud03-teoria)).
3. Delete policy for each foreign key, justified.
4. Relational diagram made with a graphical tool.
5. Catalogue of non-representable constraints (at least the five in the project brief).

#### Check

{{% comprobacion %}}
- [ ] All the N:M relationships in the E/R have been turned into tables.
- [ ] The "teaches" relationship keeps the information about teacher, module, group and academic year.
- [ ] No foreign key of enrolments or marks uses cascade delete without justification.
{{% /comprobacion %}}

---

## Transformation tasks: from the E/R to the relational model

The tasks in this section start from an **EER diagram that is already drawn**, using the same notation as the [UD02 exercise bank](/ud02-modelo-er/ud02-practicas). You have to obtain the **relational schema** and note the **semantic losses**: what the diagram says and the tables cannot guarantee on their own.

Unlike the E/R diagram, where several solutions are possible, the transformation of a given diagram is almost unique. The names of the foreign keys may vary (`emp_code`, `employee_code`…), but the **PK, FK, UQ and NN** must be the same.

### Schema notation

Each table is written with its columns and, below it, its constraints:

```text
CONTAINER (container_code, description, captain_id_card, port_code)
   PK:  container_code
   FK:  captain_id_card → CAPTAIN
   FK:  port_code       → PORT
   NN:  captain_id_card, port_code
```

| Mark | Name | Allows duplicates? | Allows nulls? |
|---|---|---|---|
| **PK** | Primary key | No | No |
| **UQ** | Alternative key (*unique*) | No | No, if it is a candidate key (NN is added) |
| **FK** | Foreign key | Yes\* | Yes\* |
| **NN** | Not null (*compulsory value*) | — | No |

\* Unless the column is also part of a PK or UQ, or has NN.

> [!TIP]
> It is the same information as the `TABLE(`<u>key</u>`, column, `*foreign_key*`)` notation of the previous practicals, but in list form. With it, it is easier to check that no constraint is missing and, in UD05, each line turns almost directly into a table in the database.

### Transformation rules (summary)

| E/R element | Result in the relational model |
|---|---|
| Strong entity | Table. The identifier becomes the PK; alternative keys become UQ. |
| Weak entity by identification (**ID**) | Table. PK = PK of the owner entity + discriminator. The inherited part is also an FK. |
| Weak entity by existence (**E**) | Table with its own PK. The FK to the owner has **NN**. |
| 1:N relationship | The PK of the 1 side travels as an **FK** to the table on the N side, together with the attributes of the relationship. If the N side cannot exist without the other (minimum 1), the FK has **NN**. |
| N:M relationship | **New table**. PK = the two keys (plus the attribute that allows the pair to repeat, if there is one). Each key is an FK. |
| 1:1 with (0,1) and (0,1) | **New table**: PK = key of one entity; UQ = key of the other. |
| 1:1 with (0,1) and (1,1) | The key is propagated to the table of the entity that participates compulsorily, with **UQ** and **NN**. |
| 1:1 with (1,1) and (1,1) | **A single table**: PK = key of one entity; UQ = key of the other. |
| Recursive | Same as the binary relationship of the same type, with the same table at both ends (columns renamed). |
| N:N:N ternary | Table with the three keys as the PK. |
| 1:N:N ternary | PK = keys of the two N sides; the key of the 1 side has **NN**. |
| 1:1:N ternary | PK = key of the N side + one of the keys of a 1 side; the other combination is **UQ**. |
| Generalisation | One table for the superclass and one per subclass, with the PK of the superclass as PK and FK. Total and disjoint **cannot** be expressed: they are losses. |
| Aggregation | The aggregated relationship is treated as just another table; its key is the one that identifies it. |
| Multivalued attribute | New table with the PK of the entity and the value. |

> [!IMPORTANT]
> **Common semantic losses.** Keys cannot guarantee: the minimum of 1 on the 1 side of a 1:N relationship ("every teacher teaches at least one module"), the existence of an entity with respect to a relationship when they are in different tables, total or disjoint generalisations, and constraints between relationships ("C is only related to D if it is related to B"). They are noted down and solved in the implementation with row rules, triggers (UD08) or procedures.

---

## Practical 3.6 · Understanding a relational schema

{{< practica num="3.6" tipo="Guiada" duracion="1 session" nivel="1" ra="RA6: b, c, d" sgbd="Paper" entrega="Answer sheet" >}}

#### Objective

Go the other way round: starting from some tables with their constraints, **deduce the cardinalities** of the relationship they represent.

#### Context

Before transforming diagrams, it helps to know how to "read" a schema. Each constraint (PK, UQ, FK, NN) answers a question about the relationship: can it be repeated? Can it be missing?

#### Procedure

The game consists of answering four questions using the notation table (duplicates and nulls). First, an abstract case:

```text
T1 (A, B, C)          T2 (E, F)
   PK: A                 PK: E
                         FK: F → T1
```

- How many rows of `T2` can a row of `T1` be related to? The value of `A` can appear in column `F` of **many** rows of `T2` (an FK allows duplicates), or of none: **(0,N)**.
- How many rows of `T1` is a row of `T2` related to? `F` stores **a single** value and can be null (the FK allows nulls): **(0,1)**.

Now, the relationship between students and subjects ("students enrol on subjects"). For each schema, answer:

1. How many subjects can a student enrol on?
2. Does the student have to enrol on any subject?
3. How many students can a subject have?
4. Do subjects need to have students?

| Case | Schema |
|---|---|
| A | `SUBJECT (code, name, course_year)` PK: code · `STUDENT (id_card, name, subject)` PK: id_card · FK: subject → SUBJECT |
| B | Same as A, adding **NN: subject** |
| C | `STUDENT (id_card, name)` PK: id_card · `SUBJECT (code, name, course_year, id_card)` PK: code · UQ: id_card · FK: id_card → STUDENT |
| D | `STUDENT (id_card, name)` PK: id_card · `SUBJECT (code, name, course_year)` PK: code · `ENROLMENT (id_card, subject)` PK: (id_card, subject) · FK: id_card → STUDENT · FK: subject → SUBJECT |
| E | Same as D, but with **PK: id_card** in `ENROLMENT` |
| F | `SUBJECT (code, name, course_year, id_card, student_name)` PK: code · UQ: id_card · NN: id_card (there is no `STUDENT` table) |

{{< solucion id="ud03-003" title="Solution (try it before opening it)" />}}

#### Check

{{% comprobacion %}}
- [ ] For each case you have written the four answers and the cardinality (min, max) of each side.
- [ ] You have linked each answer to a specific constraint (PK, UQ, FK or NN).
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Thinking that an FK does not allow duplicates. What is not repeated is the **PK** of the referenced table, not the column that references it.
> - Confusing case E with case D: an intermediate table does not always mean N:M; it depends on its primary key.

#### Extension

Write the schema that corresponds to "a student enrols on **one or more** subjects and a subject has **at most 30** students". Which part can you express with PK, UQ, FK and NN, and which part remains a semantic loss?

---

### Task 1 · Shipping company: captains, containers, ports and ships

{{< practica num="1" etiqueta="Task" tipo="Guiada" duracion="1 session" nivel="1" ra="RA6: b, c, d, e" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Transform 1:N relationships with compulsory participation and an N:M relationship that keeps a history.

#### Context

It is the diagram from [UD02 exercise 4](/ud02-modelo-er/ud02-practicas).

{{< figura src="en/ud02/ej04.svg" alt="CAPTAIN transports CONTAINER (1:N), CONTAINER arrives at PORT (N:1), CAPTAIN commands SHIP (N:M with start_date and end_date)" caption="Starting diagram: shipping company" >}}

#### Task

Obtain the relational schema of the diagram, stating for each table its PK, its FKs, its UQs and the columns with NN. Note the semantic losses.

#### Steps

1. Write one table per entity.
2. Decide where the keys of *transports* and *arrives at* go. Do they have NN?
3. Turn *commands* into a table. Which columns make up its PK? Why is (captain, ship) not enough?
4. List the semantic losses.

#### Check

{{% comprobacion %}}
- [ ] There are 5 tables.
- [ ] `CONTAINER` has two FKs, both with NN.
- [ ] The PK of `COMMANDS` includes `start_date`.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Creating a table for each 1:N relationship. Only N:M relationships (and some 1:1) generate a new table.
> - Leaving the PK of `COMMANDS` as (id_card, registration): it would prevent a captain from commanding the same ship again.

{{< solucion id="ud03-004" title="Solution" />}}

#### Extension

The shipping company wants to know which **ship** each container travels on. Add the relationship to the diagram and transform only the part that changes.

---

### Task 2 · Secondary school: modules, enrolments, class representatives and lockers

{{< practica num="2" etiqueta="Task" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: b, c, d, e, h" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Transform two recursive relationships (1:N and N:M) and a 1:1 relationship with minimum 0 on both sides.

#### Context

It is the diagram from [UD02 exercise 6](/ud02-modelo-er/ud02-practicas).

{{< figura src="en/ud02/ej06.svg" alt="TEACHER teaches MODULE; MODULE is a prerequisite of MODULE; STUDENT enrols on MODULE; STUDENT is class representative of STUDENT; STUDENT has LOCKER" caption="Starting diagram: secondary school" >}}

#### Task

Obtain the complete relational schema with PK, FK, UQ and NN, and note the semantic losses.

#### Steps

1. Transform the entities and the *teaches* relationship.
2. Transform the two recursive relationships. Which one needs its own table and which one does not?
3. Transform *has* by applying the rule for 1:1 with (0,1) and (0,1).
4. List the semantic losses.

#### Check

{{% comprobacion %}}
- [ ] There are 7 tables.
- [ ] The class representative is an FK from `STUDENT` to the `STUDENT` table itself.
- [ ] `HAS` has a PK and a UQ.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Putting `enrolment_date` in `STUDENT` (in the old solution it appeared in both tables). It only goes in `ENROLMENT`.
> - Using the same column name for the two modules in `IS_PREREQUISITE`.

{{< solucion id="ud03-005" title="Solution" />}}

#### Extension

A student can repeat a year and enrol **twice** on the same module in different academic years. What changes in `ENROLMENT`?

---

### Task 3 · Car dealership: sales, services and mechanics

{{< practica num="3" etiqueta="Task" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: b, c, d, e" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Transform a weak entity by identification, a 1:N recursive relationship and alternative keys.

#### Context

It is the diagram from [UD02 exercise 10](/ud02-modelo-er/ud02-practicas).

{{< figura src="en/ud02/ej10.svg" alt="CUSTOMER buys CAR (1:N), CAR undergoes SERVICE (weak, identifying), MECHANIC carries out SERVICE, MECHANIC supervises MECHANIC" caption="Starting diagram: car dealership" >}}

#### Task

Obtain the relational schema with PK, FK, UQ and NN. State which columns of `SERVICE` are both PK and FK.

#### Check

{{% comprobacion %}}
- [ ] The PK of `SERVICE` is composite and includes the registration number.
- [ ] `tax_id` and `id_card` are UQ.
- [ ] The customer FK in `CAR` allows nulls (unsold car).
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Writing `PK (code, registration)` without marking `registration` as FK.
> - Putting NN on `customer_code` in `CAR`: the diagram says (0,1), so a car may be unsold.

{{< solucion id="ud03-006" title="Solution" />}}

#### Extension

The workshop records **which parts** are replaced in each service and how many. Add the `PART` entity and transform the new relationship. How many columns does the PK of the new table have?

---

### Task 4 · Rural holiday homes

{{< practica num="4" etiqueta="Task" tipo="Autónoma" duracion="1-2 sessions" nivel="2" ra="RA6: b, c, d, e" sgbd="Paper" entrega="Two relational schemas + semantic losses" >}}

#### Objective

Transform a chain of weak entities with **composite foreign keys** and tell identification dependency (identifying) apart from existence dependency (E).

#### Context

The first diagram is the one from [UD02 exercise 11](/ud02-modelo-er/ud02-practicas). The second one is the variant from its extension.

{{< figura src="en/ud02/ej11.svg" alt="PROVINCE has CITY (weak). RURAL_HOUSE is in CITY. RURAL_HOUSE has ROOM (weak). CUSTOMER stays in ROOM." caption="Diagram 4.1: rural holiday homes" >}}

{{< figura src="en/ud03/tarea-rurales-b.svg" alt="PROVINCE has CITY (weak, identifying). HOUSE depends on CITY by existence (E). PERSON lives in HOUSE. PERSON owns HOUSE with purchase date." caption="Diagram 4.2: variant with residents and owners" >}}

#### Task

Obtain the relational schema of both diagrams.

#### Steps

1. Write the PK of `CITY`. How many columns does the FK that references it from `RURAL_HOUSE` have?
2. Transform `ROOM` and the *stays in* relationship.
3. In diagram 4.2, what is the difference in the schema between the **ID** dependency of `CITY` and the **E** dependency of `HOUSE`?

#### Check

{{% comprobacion %}}
- [ ] All the FKs that point to `CITY` have **two** columns.
- [ ] The PK of `STAYS_IN` includes the check-in date.
- [ ] In 4.2, `HOUSE` has its own PK and its FK to `CITY` has NN.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Writing `FK: city_name → CITY` with a single column. The FK must point to the **whole** PK (this was the mistake in the old solution).
> - Including the city in the PK of `HOUSE` in diagram 4.2: the dependency is by existence, not by identification.

{{< solucion id="ud03-007" title="Solution" />}}

#### Extension

A customer wants to book **several rooms** with a single booking (booking number, date and payment method). Redesign the affected part of the E/R and transform it.

---

### Task 5 · Abstract schema 1: 1:1:N ternary and aggregation

{{< practica num="5" etiqueta="Task" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: b, c, d, e, h" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Apply the rules to a schema with no meaning (letters), where only the structure and the cardinalities count.

#### Context

Abstract schemas force you to apply the rules without relying on the common sense of the problem statement. Underlined attributes are identifiers; `a0` is the discriminator of the weak entity `A`.

{{< figura src="en/ud03/tarea-abstracto-1.svg" alt="A weak of C through R1 (identifying), recursive R3 on A, F and G specialise A (partial, disjoint), ternary R2 between A, D and E (1:1:N), aggregation of C-R4-B related to D through R5" caption="Abstract schema 1" >}}

#### Task

Obtain the relational logical schema and state the **semantic losses**.

#### Steps

1. What is the PK of `A`? And those of `F` and `G`?
2. Which key identifies the aggregation? Transform *R5*.
3. Transform the ternary *R2* (1 next to `A`, 1 next to `D`, N next to `E`): PK and UQ.
4. State the losses.

#### Check

- [ ] All the FKs to `A` have two columns.
- [ ] `R2` has a PK and a different UQ.
- [ ] You have noted that the fact that the generalisation is disjoint is not captured.

{{< solucion id="ud03-008" title="Solution" />}}

---

### Task 6 · Abstract schema 2: aggregation with a 1:1 relationship and existence dependency

{{< practica num="6" etiqueta="Task" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: b, c, d, e, h" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Transform an aggregation of an N:M relationship, a 1:1 relationship with an attribute and existence dependency, a 1:N:N ternary and a recursive relationship on a subclass.

{{< figura src="en/ud03/tarea-abstracto-2.svg" alt="A weak of C (R1, identifying); F and E specialise A (partial, disjoint); R2 recursive 1:N on F; R3 N:M between F and E; aggregation of C-R4-D (N:M, D depends by existence on R4) related 1:1 with A through R5 (attribute m, E); ternary R6 between C, D and B (1:N:N)" caption="Abstract schema 2" >}}

#### Task

Obtain the relational logical schema and state the semantic losses.

#### Steps

1. Transform the aggregation: since *R4* is N:M, its table is the one that represents the aggregation.
2. Place *R5* (1:1, attribute `m`, the aggregation depends by existence on *R5*).
3. Transform *R6* (1 next to `C`).

#### Check

- [ ] The `R4` table carries the key of `A`, the attribute `m`, a UQ and NN.
- [ ] `R6` has a two-column PK and the third column with NN.

{{< solucion id="ud03-009" title="Solution" />}}

---

### Task 7 · Abstract schema 3: ternary with a repeated entity

{{< practica num="7" etiqueta="Task" tipo="Reto" duracion="1-2 sessions" nivel="3" ra="RA6: b, c, d, e, h" sgbd="Paper" entrega="Relational schema + semantic losses" >}}

#### Objective

Transform a ternary relationship in which one entity participates twice, a 1:1 relationship with (0,1) on both sides and a total, overlapping generalisation.

{{< figura src="en/ud03/tarea-abstracto-3.svg" alt="G weak of B (R5, identifying); R6 1:1 G-H; aggregation C-R4-D (C N, D 1) related to G through R3 (attribute m, E) and N:M with F through R2; F and E specialise A (T,O); R1 ternary F-F-E" caption="Abstract schema 3" >}}

#### Task

Obtain the relational logical schema and state the semantic losses. In *R1*, `F` appears twice: call the end with N **F1** and the end with 1 **F2**.

#### Steps

1. Which key identifies the aggregation if *R4* is 1:N?
2. Transform *R3* (G with 1, the aggregation with N and existence dependency).
3. Transform *R6* with the rule for 1:1 with minimum 0.
4. Transform *R1* (F1: N, F2: 1, E: 1).

#### Check

- [ ] The aggregation is represented by table `C`.
- [ ] `R6` has a one-column PK and a two-column UQ.
- [ ] `R1` has PK (F1, F2) and UQ (F1, E).

{{< solucion id="ud03-010" title="Solution" />}}

---


## Exercise bank

> [!NOTE]
> The exercises in the bank ask for the relational schema and, in some cases, the constraints and delete policies that go with it. Everything is solved on paper: you will implement it in a DBMS when you reach [UD05](/ud05-ddl-dcl).

### Block 1: Exercises on Transforming Binary Relationships and Keys

#### Exercise 1: Transforming a 1:N Binary Relationship (Customers and Orders)

**Problem statement:**
**Setting:** the online merchandising shop of *Élite*.

A customer places several orders in an online shop, but each order is placed by a single customer. For customers we know their `customer_id`, `name`, `email` and `phone`. For orders we know `order_no`, `order_date` and `total_amount`.

- a) Write the **Formal Relational Schema** derived from this $1:N$ relationship.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 2: Transforming an N:M Binary Relationship (Doctors and Patients)

**Problem statement:**
**Setting:** the hospital in *Hospital Central*.

A doctor treats many patients in a hospital and a patient can be treated by different specialist doctors. For doctors we know `licence_no`, `name` and `specialism`. For patients we record `patient_id`, `id_card`, `name` and `birth_date`. For each medical consultation carried out we store the `care_date` and the `diagnosis`.

- a) Write the resulting **Formal Relational Schema** for the $N:M$ relationship.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 3: Transforming an Optional 1:1 Relationship (Employees and Company Cars)

**Problem statement:**
**Setting:** the company cars of *Recio Motors* (*La que se avecina*).

A company assigns a company car to certain key employees. An employee can be assigned at most one car, and a car belongs to at most one employee. Some employees have no car assigned. For employees we know `employee_id` and `name`. For vehicles we know `registration`, `model` and `colour`.

- a) State which key propagation strategy is the most suitable to avoid unnecessary null values.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 4: Weak Entity by Identification (Buildings and Classrooms)

**Problem statement:**
**Setting:** the campus in *Merlí. Sapere Aude*.

A university campus organises its classrooms inside buildings. For each building we know `building_code` and `building_name`. For classrooms we know `room_no` (101, 102, 201...) and `seat_capacity`. The room number is not unique across the whole campus, only within each particular building.

- a) Write the **Formal Relational Schema**, specifying the composite primary key of the `CLASSROOM` table.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 5: Weak Entity by Existence and Identification (Patients and Admissions)

**Problem statement:**
**Setting:** the A&E department in *Los hombres de Paco*.

In a hospital, a patient can be admitted many times over time. For each patient we store `patient_id`, `id_card` and `name`. For each admission we record `admission_no` (1, 2, 3... sequential for each patient), `admission_date` and `room`. The admission cannot exist or be identified without the patient it belongs to.

- a) Write the formal relational schema for `PATIENT` and `ADMISSION`.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

### Block 2: Exercises on Recursive Relationships, Special Attributes and Hierarchies

#### Exercise 6: 1:N Recursive Relationship (Employee Organisation Chart)

**Problem statement:**
**Setting:** the organisation chart of the *Ministerio del Tiempo*.

In a company, each employee has a single direct manager, who is in turn another employee on the staff. For each employee we know `employee_id`, `name`, `job_title` and `salary`.

- a) Write the **Formal Relational Schema**, showing how the self-reference is implemented.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 7: N:M Recursive Relationship (Composite Part Structure / BOM)

**Problem statement:**
**Setting:** the Perfumerías de la Reina factory in *Sueños de libertad*.

A machinery factory records industrial parts. For each part we store `part_code`, `part_name` and `price`. A part can be made up of several component sub-parts, and in turn a sub-part is used to make many higher-level parts. Each assembly records the `unit_quantity`.

- a) Write the **Formal Relational Schema**, defining the intermediate assembly table.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 8: Multivalued Attribute (Customer Contact Phone Numbers)

**Problem statement:**
**Setting:** the bank that the gang in *La casa de papel* robs.

For each customer of a bank we know `customer_id`, `name` and `email`. A customer can have several contact phone numbers (`phone`).

- a) Explain why the phone numbers cannot be stored as a comma-separated list inside the same cell of the `CUSTOMER` table.
- b) Write the formal relational schema, transforming the multivalued attribute into a separate table.
- c) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 9: Composite Attribute (Structured Address)

**Problem statement:**
**Setting:** the suppliers of Galerías Velvet (*Velvet*).

For each supplier we know its `tax_id`, `company_name` and the composite attribute `address` (made up of `street`, `street_no`, `floor_no`, `postcode` and `city`).

- a) Show how the composite attribute is transformed into the logical relational model.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 10: Transforming an EER Hierarchy (Single Table with Discriminator Option)

**Problem statement:**
**Setting:** the agency in *Paquita Salas*.

A company classifies its employees into two exclusive types: `PROGRAMMER` (with the attribute `main_language`) and `ADMIN_ASSISTANT` (with the attribute `office_skill_level`). The attributes common to all employees are `employee_id`, `name` and `salary`.

- a) Show the relational schema applying the **Single Table** strategy with a discriminator column `employee_type`.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 11: Transforming an EER Hierarchy (Table per Category with Foreign Keys Option)

**Problem statement:**
**Setting:** the agency in *Paquita Salas* (the same staff as in the previous exercise).

Consider the same employee hierarchy as in Exercise 10, but apply the **Table for the Supertype and Tables for each Subtype** strategy.

- a) Write the **Formal Relational Schema** for the 3 resulting tables (`EMPLOYEE`, `PROGRAMMER`, `ADMIN_ASSISTANT`).
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

### Block 3: Complex Integrating Cases (3 to 5 Entities)

#### Exercise 12: Car Dealership Management System

**Problem statement:**
**Setting:** Recio Motors, the car dealership in *La que se avecina*.

Design the relational schema for a car dealership from the following requirements:

- **Customers:** `customer_id` (PK), `tax_id`, `name` and `phone`.
- **Cars:** `registration` (PK), `model`, `sale_price` and the buying customer (`customer_id`). A customer can buy several cars.
- **Services:** Each car is serviced in the workshop. A service is identified weakly by `service_no` (1, 2, 3...) within each car (`registration`), recording `service_date` and `cost`.
- **Mechanics:** Each service is carried out by a single mechanic (`mechanic_id` [PK], `name`, `specialism`). A mechanic supervises other mechanics (recursive $1:N$ relationship).

- a) Write the **Complete Formal Relational Schema** of all the tables with their PKs and FKs.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 13: Managing Hotels, Weak Rooms and Customer Bookings

**Problem statement:**
**Setting:** the Alarcóns' *Gran Hotel*.

A hotel chain manages establishments:

- **Hotels:** `hotel_id` (PK), `hotel_name`, `city`.
- **Rooms:** `room_no` (101, 102...) identified weakly with respect to `hotel_id`. We store the `capacity` and `nightly_price`.
- **Customers:** `customer_id` (PK), `id_card`, `name`, `email`.
- **Bookings:** A customer books a specific room in a hotel for a range of dates (`start_date`, `end_date`, `total_price`). A customer makes many bookings and a room receives different bookings on different dates.

- a) Write the **Complete Formal Relational Schema**.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 14: Video Rental Shop / Content Platform System

**Problem statement:**
**Setting:** the streaming platform of *Élite* and *La casa de papel*.

The database of a digital video rental shop needs to be structured:

- **Films:** `film_id` (PK), `title`, `duration`, `release_year`.
- **Actors:** `actor_id` (PK), `name`, `nationality`. A film has several actors and an actor takes part in several films (recording the `role_played`).
- **Members:** `member_no` (PK), `id_card`, `name`, `join_date`. A member sponsors or recommends the platform to other new members (recursive $1:N$ relationship `SPONSORS`).
- **Rentals:** A member rents films, recording `rental_date` and `rental_price`.

- a) Write the **Complete Formal Relational Schema**.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 15: Industrial Manufacturing and Quality Control

**Problem statement:**
**Setting:** the factory where Antonio Alcántara works in *Cuéntame cómo pasó*.

A high-precision machinery factory organises its catalogue:

- **Assembly Lines:** `line_id` (PK), `line_name`.
- **Parts:** `part_code` (PK), `part_name`, `weight`. A part is made up of other component sub-parts (recursive $N:M$ relationship `ASSEMBLED_WITH` with attribute `quantity`).
- **Quality Inspections:** Each part manufactured on a line undergoes inspections. An inspection is identified weakly by `inspection_no` relative to the part (`part_code`), recording `inspection_date`, `result` (Passed/Rejected) and the assembly line where it was carried out.

- a) Write the **Complete Formal Relational Schema**.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 16: Urban Transport Network (Lines, Weak Stops and Transfers)

**Problem statement:**
**Setting:** the buses in *Skam España*.

A municipal transport company manages buses:

- **Lines:** `line_code` (PK), `line_name`, `frequency`.
- **Weak Stops:** Each line makes stops in an ordered sequence `stop_order` (1, 2, 3...) relative to the line (`line_code`), recording `street_location`.
- **Recursive Transfers:** Two lines can be connected at transfer points (recursive $N:M$ relationship `TRANSFER` between lines with attribute `walking_minutes`).
- **Buses:** `registration` (PK), `model`, assigned to a line.

- a) Write the **Complete Formal Relational Schema**.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 17: Organising a Sports Tournament

**Problem statement:**
**Setting:** the league in *Machos Alfa*.

A basketball federation manages its league:

- **Teams:** `team_id` (PK), `club_name`, `city`.
- **Players:** `licence_no` (PK), `name`, `shirt_number`, belonging to a team. One player acts as team captain (1:1 captaincy relationship).
- **Matches:** `match_id` (PK), `match_date`, between two different teams (one home and one away).
- **Weak Incidents:** Each match generates incidents in the match report, identified by a sequential `incident_no` relative to the match (`match_id`), recording the `minute` and the `incident_type`.

- a) Write the **Complete Formal Relational Schema**.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.

---

#### Exercise 18: Analysing Inconsistencies in Relational Tables

**Problem statement:**
**Setting:** the warehouse of Galerías Velvet (*Velvet*).

Given the following `DENORMALISED_ORDER` table:

| `order_no` | `order_date` | `customer_id` | `customer_name` | `product_id` | `price` | `quantity` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `5001` | `'2026-10-01'` | `10` | `'Juan'` | `'P1'` | `15.00` | `2` |
| `5001` | `'2026-10-01'` | `10` | `'Juan'` | `'P2'` | `30.00` | `1` |
| `5002` | `'2026-10-02'` | `10` | `'Juan Perez'` | `'P1'` | `15.00` | `5` |

- a) Identify the redundancy and inconsistency problems in this flat table.
- b) Redesign the structure by decomposing it into a schema of 4 well-defined relational tables with their primary and foreign keys (`CUSTOMER`, `PRODUCT`, `ORDERS`, `ORDER_LINE`).

---

#### Exercise 19: Defining Referential Integrity Actions

**Problem statement:**
**Setting:** the Zurbarán secondary school in *Física o Química*.

Consider the tables `COURSE(course_id [PK], name)` and `STUDENT(student_id [PK], name, course_id [FK])`.

- Explain what happens in the `STUDENT` table when course 5 is deleted in each of the following foreign key configurations:
  1. Cascade delete
  2. Restricted delete
  3. Set null

---

#### Exercise 20: Integrating Case of a Hospital and Weak Visitor Cards

**Problem statement:**
**Setting:** the hospital in *Hospital Central*.

A healthcare centre manages its patients and admissions:

- **Patients:** `patient_id` (PK), `id_card`, `name`.
- **Hospital Wards:** `ward_no` (PK), `ward_name`.
- **Weak Beds:** Each ward has numbered beds `bed_no` (1, 2, 3...) relative to that ward (`ward_no`).
- **Assignments / Admissions:** A patient is admitted to a bed on a ward on an `admission_date`.
- **Weak Visitor Cards:** For each admitted patient, up to 4 authorised visitor cards are issued, identified by a `card_no` (1, 2, 3, 4) relative to the patient (`patient_id`), with `authorised_hours`.

- a) Write the **Complete Formal Relational Schema**, identifying all the weak entities and composite keys.
- b) State the **constraints** that go with the schema (alternative keys, compulsory attributes, domain rules) and the **delete policy** of each foreign key, with a justification.


---

## Understanding a schema: the four-questions game

{{< practica num="3.7" tipo="Guiada" duracion="1 session" nivel="1" ra="RA6: b, c, d" sgbd="Paper" entrega="Answer sheet" >}}

#### Objective

Read a relational schema that is already built and **deduce the cardinality** of the relationship it hides, reasoning with the constraints (PK, AK, FK and NN). It is the reverse of the E/R → relational transformation.

#### The rules of the game

Each constraint answers two questions: can values be **repeated** in that column? Can it be left **empty** (null)?

| Constraint | Duplicates? | Nulls? |
|---|---|---|
| PK (primary key) | NO | NO |
| AK (alternative key) | NO | NO |
| FK (foreign key) | YES\* | YES\* |
| NN (not null) | — | NO |

\* Unless another constraint on the same column prevents it (for example, an FK that is also an AK does not allow duplicates).

> [!TIP]
> **The trick.** If an FK allows **duplicates**, many rows can point to the same row of the other table (maximum N). If it allows **nulls**, a row may point to none (minimum 0).

#### Warm-up: an abstract schema

```text
T1 (A, B, C)    PK(A)
T2 (E, F)       PK(E)   FK(F) → T1
```

What are `Card(T1, R)` and `Card(T2, R)`? Remember the convention: the pair next to a table states how many rows of **that** table a row of the other table is related to.

{{% details title="Hint" %}}
Look only at column `F`. Can it be repeated? Can it be null? How many values of `T1` can it store at the same time?
{{% /details %}}

{{% details title="Warm-up solution" %}}
- `Card(T1, R) = (0, 1)`: a row of `T2` stores **a single** value of `T1` in `F`, and it can be empty because the FK allows nulls.
- `Card(T2, R) = (0, N)`: a value of `A` can appear in column `F` of **many** rows of `T2` (the FK allows duplicates) or of none.

> [!NOTE]
> In the original material the solution is written the other way round, `Card(T1, R) = (0, N)` and `Card(T2, R) = (0, 1)`, reading "a row of T1 is related to 0..N rows of T2". Both readings describe the same 1:N relationship; in these notes we use the UD02 convention (the pair next to the entity being counted).
{{% /details %}}

#### Step by step: students and subjects

There is a certain relationship between student and subject: *students enrol on subjects*.

```text
SUBJECT (code, name, course_year)   PK(code)
STUDENT (id_card, name)             PK(id_card)
```

How can it be represented? To decide, four questions must be answered:

1. How many subjects can a student enrol on?
2. Does the student have to enrol on any subject?
3. How many students can a subject have?
4. Do subjects need to have students?

A first proposal is to add a `subject` column to `STUDENT` that points to the subject:

```text
SUBJECT (code, name, course_year)    PK(code)
STUDENT (id_card, name, subject)     PK(id_card)   FK(subject) → SUBJECT
```

We fill the tables with data and answer the questions as we go.

**Question 4 · Do subjects need to have students? NO.** We can add a subject before any student exists:

| SUBJECT | | | | STUDENT | | |
|---|---|---|---|---|---|---|
| **code** | name | course_year | | **id_card** | name | subject |
| FBD | Fundamentos | 1 | | *(empty)* | | |

**Question 2 · Does the student have to enrol on any subject? NO.** The FK `subject` allows nulls:

| SUBJECT | | | | STUDENT | | |
|---|---|---|---|---|---|---|
| **code** | name | course_year | | **id_card** | name | subject |
| FBD | Fundamentos | 1 | | 21 | Ana | *(null)* |
| DBD | Diseño | 2 | | 52 | Pepe | FBD |

**Question 1 · How many subjects can a student enrol on? ONE.** The `subject` column only stores one value. To enrol Pepe on another subject, his `id_card` would have to be repeated, and the PK forbids that:

| STUDENT | | |
|---|---|---|
| **id_card** | name | subject |
| 21 | Ana | *(null)* |
| 52 | Pepe | FBD |
| ~~52~~ | ~~Pepe~~ | ~~DBD~~ ← rejected: duplicate PK |

**Question 3 · How many students can a subject have? MANY.** The FK allows duplicates: several students can have `subject = FBD`.

{{% details title="Result of the step by step" %}}
- `Card(SUBJECT, enrolment) = (0, 1)`: *each student can choose at most one subject*.
- `Card(STUDENT, enrolment) = (0, N)`: a subject can have many students or none.

It is a **1:N** relationship with optional participation on both sides.
{{% /details %}}

#### Your turn: five schemas

For each example, answer the four questions and write the cardinality of each side. Justify each answer with the constraint that causes it.

1. How many subjects can a student enrol on?
2. Does the student have to enrol on any subject?
3. How many students can a subject have?
4. Do subjects need to have students?

**Example 1**

```text
SUBJECT (code, name, course_year)    PK(code)
STUDENT (id_card, name, subject)     PK(id_card)
                                     FK(subject) → SUBJECT
                                     NN(subject)
```

**Example 2**

```text
SUBJECT (code, name, course_year, id_card)   PK(code)
                                             AK(id_card)
                                             FK(id_card) → STUDENT
STUDENT (id_card, name)                      PK(id_card)
```

**Example 3**

```text
SUBJECT   (code, name, course_year)   PK(code)
STUDENT   (id_card, name)             PK(id_card)
ENROLMENT (id_card, subject)          PK(id_card, subject)
                                      FK(id_card) → STUDENT
                                      FK(subject) → SUBJECT
```

**Example 4**

```text
ENROLMENT (code, name, course_year, id_card, student_name)   PK(code)
                                                             AK(id_card)
```

**Example 5**

```text
SUBJECT   (code, name, course_year)   PK(code)
STUDENT   (id_card, name)             PK(id_card)
ENROLMENT (id_card, subject)          PK(id_card)
                                      FK(id_card) → STUDENT
                                      FK(subject) → SUBJECT
```

{{% details title="Hints (open them only if you get stuck)" %}}
- **Example 1:** compare it with the step by step. Which question changes when `NN(subject)` is added?
- **Example 2:** now the FK is in `SUBJECT`. What does `AK(id_card)` prevent?
- **Example 3:** the `ENROLMENT` table allows the `id_card` to be repeated as long as the subject changes.
- **Example 4:** there is no `STUDENT` table. Can a student exist without a subject? Can a student be repeated?
- **Example 5:** it is the same as 3 except for the PK of `ENROLMENT`. How many rows can the same `id_card` have?
{{% /details %}}

#### Check

{{% comprobacion %}}
- [ ] You have answered the four questions for the five examples.
- [ ] Each answer cites the constraint (PK, AK, FK or NN) that justifies it.
- [ ] You have written the cardinality (min, max) of each side and the type of relationship (1:1, 1:N or N:M).
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Believing that an FK does not allow duplicates: what is not repeated is the **PK** of the referenced table, not the column that references it.
> - Thinking that an intermediate table always means N:M: it depends on its primary key (compare examples 3 and 5).
> - Forgetting that, without NN, the FK can be left empty and the minimum is 0.
