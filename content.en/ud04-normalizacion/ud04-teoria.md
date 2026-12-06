---
title: "Normalisation"
weight: 1
bookToc: true
math: true
---

# UD04 · Normalisation

## Unit summary

A relational schema can be **correct** (it stores all the information) and still be **badly designed**: it repeats data, allows contradictions and forces you to invent values just to insert a row. **Normalisation** is a formal technique, based on **functional dependencies**, that detects these problems and fixes them by decomposing tables without losing information.

In this unit you will learn to recognise the anomalies of a bad design, to identify functional dependencies and candidate keys, and to take a schema up to **third normal form (3NF)** and **Boyce-Codd normal form (BCNF)**. You will also see when it makes sense to **denormalise** and how to document the rules that normalisation does not solve.

{{< ra "RA6:b,c,e,g,h" >}}
### Schedule

The unit takes **2 classroom hours** (1 of theory and 1 of practice). It is a **minimal** unit: in class we only cover the essential ideas (anomalies, dependencies and the first three normal forms). The rest of the theory and the practicals are study and extension material.

{{< sesiones unidad="UD04" horas="2" >}}
items:
  - {h: 1, tipo: T, t: "Anomalies, functional dependencies and normal forms (1NF to 3NF)", ref: "§1 to §3"}
  - {h: 1, tipo: P, t: "Normalising the invoices of a car workshop", ref: "Practical 4.1"}
autonomo:
  - "Practicals 4.2 to 4.6 (dependencies, normal forms, rural hotel bookings, BCNF and denormalisation)"
  - "Theory §4 to §9 (lossless decomposition, denormalisation and the complete procedure)"
  - "EduGest project · UD04 (normalisation report)"
  - "Worked exercises and self-assessment"
{{< /sesiones >}}


### Learning objectives

By the end of this unit you will be able to:

- Detect insertion, update and deletion anomalies in a table.
- Identify full, partial and transitive functional dependencies.
- Compute the closure of a set of attributes and deduce the candidate keys.
- Determine which normal form a relation is in and normalise it up to 3NF and BCNF.
- Check that a decomposition does not lose information.
- Justify a denormalisation and document the constraints that cannot be expressed in the design.

> [!NOTE]
> A well-made E/R design (UD02) and its correct transformation (UD03) usually produce tables that are already normalised. Normalisation is used to **verify** that result and to **fix** legacy designs: spreadsheets, CSV files or old databases.

---

{{< sesion n="1" h="2" tipo="t" >}}Anomalies and functional dependencies{{< /sesion >}}

## 1. Why normalise: anomalies

The school office gives us the spreadsheet it used to manage enrolments before EduGest. Each row is one student's enrolment in one module:

**ENROLMENT_SHEET**

| student_number | student_name | phones | group_code | tutor | programme_code | programme_name | module_code | module_name | hours | academic_year | mark |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10450037 | Adrián Ferri | 611111111, 622222222 | 1DAM | Lucía Ferrándiz | DAM | Desarrollo de Aplicaciones Multiplataforma | 0484 | Bases de datos | 160 | 2025-26 | 7,5 |
| 10450037 | Adrián Ferri | 611111111, 622222222 | 1DAM | Lucía Ferrándiz | DAM | Desarrollo de Aplicaciones Multiplataforma | 0485 | Programación | 256 | 2025-26 | 6 |
| 10450074 | Rubén Iborra | 633333333 | 1DAM | Lucía Ferrándiz | DAM | Desarrollo de Aplicaciones Multiplataforma | 0484 | Bases de datos | 160 | 2025-26 | 4,25 |
| 10450518 | Carla Valero | 644444444 | 1DAW | Raúl Cano | DAW | Desarrollo de Aplicaciones Web | 0484 | Bases de datos | 160 | 2025-26 | 8 |

This table has three types of problem, called **anomalies**:

| Anomaly | Example in the sheet | Consequence |
|---|---|---|
| **Update** | The tutor of 1DAM changes. **All** the rows of the 1DAM students must be modified | If one row is forgotten, the group will have two tutors: **inconsistency** |
| **Insertion** | The SMR programme is created and has no students yet | It cannot be recorded without inventing a student and an enrolment |
| **Deletion** | Carla Valero cancels her only enrolment | We lose the fact that the tutor of 1DAW is Raúl Cano |

They all have the same cause: the table mixes facts about **several different things** (students, groups, programmes, modules and enrolments). Normalisation separates each fact into its own table.

> [!IMPORTANT]
> Redundancy is **not** only a disk space problem. The serious problem is **inconsistency**: when the same data is in several places, sooner or later the copies stop matching.

---

## 2. Functional dependencies

### 2.1 Definition

Given two sets of attributes $X$ and $Y$ of a relation, **$Y$ is functionally dependent on $X$**, written $X \rightarrow Y$, if each value of $X$ is **always** associated with **the same** value of $Y$.

It is read "$X$ determines $Y$". $X$ is the **determinant** and $Y$ the **dependent**.

In the enrolment sheet:

- `student_number → student_name`: a student number always corresponds to the same student.
- `group_code → tutor`: each group has a single tutor.
- `module_code → module_name, hours` *(in this sheet, where each code belongs to a single programme)*.
- `student_number, module_code, academic_year → mark`: the mark depends on all three things at once.
- `student_name → student_number` does **not** hold: two students can have the same name.

> [!WARNING]
> Functional dependencies are deduced from the **business rules**, not from the sample data. The fact that the sheet has no two students with the same name does not mean that `student_name → student_number`. Always ask: "could it happen that...?".

### 2.2 Types of dependency

| Type | Definition | Example |
|---|---|---|
| **Trivial** | $Y$ is contained in $X$ | `student_number, student_name → student_name` |
| **Full** | $Y$ depends on $X$ but on no proper subset of $X$ | `student_number, module_code, academic_year → mark` |
| **Partial** | $Y$ depends on a **part** of a composite key | `student_number, module_code, academic_year → student_name`, because `student_number → student_name` is enough |
| **Transitive** | $X \rightarrow Y$, $Y \rightarrow Z$ and $Y$ does not determine $X$; then $Z$ depends transitively on $X$ | `student_number → group_code` and `group_code → tutor`, so `student_number → tutor` is transitive |

### 2.3 Dependency diagram

It is useful to draw the dependencies with arrows coming out of each determinant:

```mermaid
flowchart LR
    K["student_number + module_code + academic_year"] --> mark
    student_number --> student_name & phones & group_code
    group_code --> tutor & programme_code
    programme_code --> programme_name
    module_code --> module_name & hours
```

### 2.4 Closure of a set of attributes and candidate keys

The **closure** of $X$, written $X^+$, is the set of **all** the attributes that $X$ determines, directly or indirectly. It is computed like this:

{{% steps %}}

1. Start with $X^+ = X$.
2. Go through the dependencies. If the determinant of a dependency is **inside** $X^+$, add its dependent to $X^+$.
3. Repeat step 2 until nothing new is added.

{{% /steps %}}

**Example.** Let us compute $\{student\_number\}^+$:

| Iteration | Dependency used | $\{student\_number\}^+$ |
|---|---|---|
| 0 | — | student_number |
| 1 | student_number → student_name, phones, group_code | student_number, student_name, phones, group_code |
| 2 | group_code → tutor, programme_code | … , tutor, programme_code |
| 3 | programme_code → programme_name | … , programme_name |

`student_number` does not determine `module_code`, `module_name`, `hours`, `academic_year` or `mark`, so it is **not a key**. On the other hand:

$$\{student\_number,\ module\_code,\ academic\_year\}^+ = \text{all the attributes}$$

and no subset of it achieves this. Therefore **(student_number, module_code, academic_year) is a candidate key**.

> [!TIP]
> **Shortcut for finding keys.** An attribute that **never** appears on the right-hand side of a dependency must be part of **every** key. Here they are `student_number`, `module_code` and `academic_year`. Always start with them.

{{% details title="Find out more: Armstrong's axioms" %}}
Functional dependencies obey three rules, from which all the others can be derived:

1. **Reflexivity:** if $Y \subseteq X$, then $X \rightarrow Y$.
2. **Augmentation:** if $X \rightarrow Y$, then $XZ \rightarrow YZ$.
3. **Transitivity:** if $X \rightarrow Y$ and $Y \rightarrow Z$, then $X \rightarrow Z$.

From them we derive **union** (if $X \rightarrow Y$ and $X \rightarrow Z$, then $X \rightarrow YZ$) and **decomposition** (if $X \rightarrow YZ$, then $X \rightarrow Y$ and $X \rightarrow Z$).
{{% /details %}}

---

{{< sesion n="3" h="2" tipo="t" >}}Normal forms{{< /sesion >}}

{{% curiosidad titulo="\"The key, the whole key and nothing but the key\"" %}}
This is the phrase used to remember 3NF: every attribute depends on **the key** (1NF), **the whole key** (2NF) and **nothing but the key** (3NF). It is often completed with "…, so help me Codd".
{{% /curiosidad %}}

## 3. The normal forms

**Normal forms** are quality levels of a schema. Each one includes the previous one: a relation in 3NF is also in 2NF and in 1NF.

```mermaid
flowchart LR
    A[Unnormalised] -->|atomic values| B[1NF]
    B -->|no partial dependencies| C[2NF]
    C -->|no transitive dependencies| D[3NF]
    D -->|every determinant is a key| E[BCNF]
```

### 3.1 First normal form (1NF)

> A relation is in **1NF** if all its attributes contain **atomic** (indivisible) **values** and there are no repeating groups.

The `phones` column contains a **list** ("611111111, 622222222"). With it you cannot reliably search for a phone number or restrict its format. Also, if the sheet had columns `module1`, `module2`, `module3`..., that would be a **repeating group**.

**Solution:** move the multivalued attribute to its own table together with the key of the original table.

- STUDENT_PHONE(<u>student_number, phone</u>)
- ENROLMENT_SHEET_1NF(<u>student_number, module_code, academic_year</u>, student_name, group_code, tutor, programme_code, programme_name, module_name, hours, mark)

> [!NOTE]
> Atomic depends on how the data is used. A date `2025-09-15` is atomic even though it has a day, month and year, because the DBMS treats it as a single value. A full name "Adrián Ferri Baeza" may or may not be considered atomic depending on whether you need to sort by surname.

### 3.2 Second normal form (2NF)

> A relation is in **2NF** if it is in 1NF and every **non-prime** attribute is **fully** dependent on each candidate key (there are no partial dependencies).

A **prime attribute** is one that is part of some candidate key. Here the key is (student_number, module_code, academic_year), and there are partial dependencies:

- `student_number → student_name, group_code, tutor, programme_code, programme_name` (only one part of the key).
- `module_code → module_name, hours` (another part of the key).

**Solution:** create a table for each partial determinant with the attributes that depend on it.

- STUDENT_2(<u>student_number</u>, student_name, group_code, tutor, programme_code, programme_name)
- MODULE_2(<u>module_code</u>, module_name, hours)
- ENROLMENT_2(<u>*student_number*, *module_code*, academic_year</u>, mark)
- STUDENT_PHONE(<u>*student_number*, phone</u>)

> [!TIP]
> A relation in 1NF whose key has **a single attribute** is automatically in 2NF: there cannot be dependencies on a "part" of the key.

### 3.3 Third normal form (3NF)

> A relation is in **3NF** if it is in 2NF and no non-prime attribute depends **transitively** on a candidate key. In other words: non-prime attributes depend only on the key, not on other non-prime attributes.

In STUDENT_2 there are still transitive dependencies:

- `student_number → group_code → tutor, programme_code`
- `group_code → programme_code → programme_name`

**Solution:** move each transitive dependency to its own table.

- STUDENT(<u>student_number</u>, student_name, *group_code*)
- STUDENT_GROUP(<u>group_code</u>, tutor, *programme_code*)
- PROGRAMME(<u>programme_code</u>, programme_name)
- MODULE(<u>module_code</u>, module_name, hours)
- ENROLMENT(<u>*student_number*, *module_code*, academic_year</u>, mark)
- STUDENT_PHONE(<u>*student_number*, phone</u>)

Now changing the tutor of 1DAM means modifying **one** row, SMR can be added without students, and cancelling an enrolment deletes nothing else. The three anomalies have disappeared.

> [!IMPORTANT]
> **Mnemonic (William Kent):** in 3NF every non-key attribute depends on "**the key, the whole key and nothing but the key**". *The key* → 1NF; *the whole key* → 2NF; *nothing but the key* → 3NF.

{{% curiosidad titulo="Boyce and Codd" %}}
Boyce-Codd normal form was proposed by Raymond F. Boyce and Edgar F. Codd in 1974, both at IBM, to cover cases that 3NF let through.
{{% /curiosidad %}}

### 3.4 Boyce-Codd normal form (BCNF)

> A relation is in **BCNF** if, for every non-trivial dependency $X \rightarrow Y$, $X$ is a **superkey** (it contains a candidate key).

3NF allows one exception: a dependency whose dependent is a **prime** attribute. BCNF removes it. It only appears when there are **several overlapping composite candidate keys**.

**Example.** In a school, each teacher teaches **only one** module, and each student has **a single** teacher for each module:

**MODULE_TUTORING**(student, module, teacher)

| student | module | teacher |
|---|---|---|
| Adrián | 0484 | Marta |
| Rubén | 0484 | Marta |
| Carla | 0484 | Javier |
| Carla | 0485 | Raúl |

Dependencies: `student, module → teacher` and `teacher → module`.
Candidate keys: (student, module) and (student, teacher).

- It is in **3NF**: all the attributes are prime.
- It is **not** in BCNF: `teacher → module` and `teacher` is not a superkey. If Marta starts teaching another module, several rows must be changed.

**BCNF decomposition:**

- TEACHER_MODULE(<u>teacher</u>, module)
- STUDENT_TEACHER(<u>student, teacher</u>)

> [!WARNING]
> This decomposition **loses a dependency**: the rule `student, module → teacher` ("a student does not have two teachers for the same module") is no longer inside a single table and cannot be guaranteed with a key. That is why, in practice, it is sometimes preferable to stay in 3NF and **document** the constraint (RA6.h).

### 3.5 Higher normal forms

There is also **fourth normal form** (4NF), which deals with *multivalued dependencies* (for example, storing a person's independent languages and hobbies in the same table), and **fifth normal form** (5NF), which deals with *join dependencies*. In everyday professional design the goal is **3NF or BCNF**; the higher forms are applied in specific cases.

---

{{< sesion n="5" h="1" tipo="t" >}}Decomposition and denormalisation{{< /sesion >}}

{{% paso-a-paso titulo="Normalising an order up to 3NF" %}}
{{% etapa titulo="0. Starting point" %}}
`ORDERS(order_id, product_id, product_name, quantity, customer_id, customer_name)` with key `(order_id, product_id)`. Each row repeats the product name and the customer name: there are anomalies.
{{% /etapa %}}
{{% etapa titulo="1. 1NF" %}}
All the attributes are atomic and there are no repeating groups: **it is already in 1NF**.
{{% /etapa %}}
{{% etapa titulo="2. 2NF" %}}
`product_name` depends only on `product_id` (part of the key), and `customer_id`, `customer_name` depend only on `order_id`. They are separated: `PRODUCT(product_id, product_name)`, `ORDERS(order_id, customer_id, customer_name)` and `ORDER_LINE(order_id, product_id, quantity)`.
{{% /etapa %}}
{{% etapa titulo="3. 3NF" %}}
In `ORDERS`, `customer_name` depends on `customer_id`, which is not a key (transitive dependency). It is separated: `CUSTOMER(customer_id, customer_name)` and `ORDERS(order_id, customer_id)`.
{{% /etapa %}}
{{% etapa titulo="4. Result" %}}
`CUSTOMER`, `PRODUCT`, `ORDERS(customer_id FK)` and `ORDER_LINE(order_id FK, product_id FK)`. Each fact is stored **only once**.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 4. Lossless decomposition

Normalising means **decomposing** one table into several. A correct decomposition has two properties:

1. **No loss of information (*lossless join*):** when the tables are combined again with `JOIN`, you get **exactly** the original rows, no more and no fewer.
2. **Dependency preservation:** each functional dependency can be checked inside a single table.

**How to check the first property** when splitting R into R1 and R2: the attributes common to R1 and R2 must be a **key** of R1 or of R2.

| Decomposition of STUDENT_2 | Common attribute | Is it a key of either? | Lossless? |
|---|---|---|---|
| STUDENT(student_number, student_name, group_code) + STUDENT_GROUP(group_code, tutor, programme_code...) | group_code | Yes, of STUDENT_GROUP | ✅ |
| A(student_number, student_name, tutor) + B(student_name, group_code) | student_name | No | ❌ If two students have the same name, the `JOIN` mixes their groups and generates false rows |

When we reach UD06 you will be able to check it in Oracle: the query that rebuilds the original sheet is a `JOIN` of all the normalised tables.

---

## 5. Controlled denormalisation

**Denormalising** means introducing redundancy **on purpose** to improve query performance. It is a **physical design** decision that must be justified, measured and controlled.

| Situation | Example | How the redundancy is controlled |
|---|---|---|
| Analytical systems (OLAP) | Enrolment fact table with the programme name repeated | It is loaded by ETL processes; nobody modifies it |
| Frequently queried aggregate values | Storing `num_students` in STUDENT_GROUP | A trigger that updates it (UD08) |
| Historical values that **must** be frozen | Storing the `price` in each invoice line | It is not redundancy: the product price changes, the invoice price does not |
| Document databases | Embedding the programme data in the student document (UD09) | The model is designed around the queries |

> [!CAUTION]
> Denormalising "because JOINs are slow" without having measured it is a common mistake. With suitable indexes (UD05 and UD06), a normalised schema responds quickly in most transactional systems.

---

{{< sesion n="6" h="1" tipo="t" >}}Constraints and procedure{{< /sesion >}}

## 6. Normalisation and constraints that cannot be represented

Normalisation removes redundancy, but it does **not** solve every business rule. When you finish, review the catalogue of textual constraints from [UD03](/ud03-modelo-relacional/ud03-teoria) and add any new ones that have appeared:

- The dependencies lost when moving to BCNF (section 3.4).
- The rules between tables that used to be in the same row. For example, in the original sheet you could see that the student was in a DAM group and enrolled in DAM modules; after normalising, no key guarantees that consistency between `STUDENT.group_code` and the programme of `MODULE` any more.

---

## 7. Complete normalisation procedure

{{% steps %}}

1. **List the attributes** of the original table and remove the derived ones (such as age).
2. **Write the functional dependencies** from the business rules. Ask the client if you are not sure.
3. **Find the candidate keys** with attribute closure.
4. **1NF:** separate multivalued attributes and repeating groups.
5. **2NF:** separate the partial dependencies on each candidate key.
6. **3NF:** separate the transitive dependencies.
7. **BCNF:** check that every determinant is a superkey. If not, decide whether to decompose or to document.
8. **Verify** the decomposition: lossless, dependencies preserved and anomalies solved.
9. **Name** the resulting tables and define their foreign keys.

{{% /steps %}}

---

{{< tarjetas titulo="Review the UD04 terms" >}}
- t: "Anomaly"
  d: "An insertion, deletion or update problem caused by repeated data."
- t: "Functional dependency"
  d: "X → Y: the value of X determines the value of Y."
- t: "Partial dependency"
  d: "An attribute that depends only on part of a composite key (breaks 2NF)."
- t: "Transitive dependency"
  d: "A → B and B → C with B not a key (breaks 3NF)."
- t: "Lossless decomposition"
  d: "Splitting a relation so that the join of the parts recovers the original."
{{< /tarjetas >}}

## 8. Common mistakes

| Mistake | Correction |
|---|---|
| Deducing dependencies from the sample data | Deduce them from the business rules |
| Forgetting that a candidate key may not be the primary key | Partial and transitive dependencies are checked against **all** the candidate keys |
| Creating one table per attribute ("over-normalising") | Group in the same table everything that depends on the same determinant |
| Decomposing using a common attribute that is not a key | Check the lossless decomposition condition |
| Thinking that 3NF means "no redundancy of any kind" | Foreign keys are repeated by definition: that is not unwanted redundancy |

---

## 9. Summary

- Insertion, update and deletion **anomalies** appear when a table stores facts about several different things.
- A **functional dependency** $X \rightarrow Y$ means that each value of $X$ determines a single value of $Y$. It is deduced from the business rules.
- **Attribute closure** lets you check whether a set of attributes is a key.
- **1NF:** atomic values. **2NF:** no partial dependencies. **3NF:** no transitive dependencies. **BCNF:** every determinant is a superkey.
- The decomposition must be **lossless** and, if possible, **preserve dependencies**.
- **Denormalisation** is a physical decision, justified and controlled.

---

## 10. Worked exercises

### Exercise 1. Normal form of a relation

ORDERS(<u>order_no</u>, order_date, customer_id, customer_name, customer_city) with `order_no → order_date, customer_id` and `customer_id → customer_name, customer_city`. Which normal form is it in?

{{% details title="Solution" %}}
The key is `order_no` (simple), so it is in **2NF**. It is not in 3NF because `customer_name` and `customer_city` depend transitively on `order_no` through `customer_id`.

3NF decomposition: ORDERS(<u>order_no</u>, order_date, *customer_id*) and CUSTOMER(<u>customer_id</u>, customer_name, customer_city).
{{% /details %}}

### Exercise 2. Candidate keys

R(A, B, C, D, E) with F = { A → B, BC → D, D → E, E → A }. Compute the candidate keys.

{{% details title="Solution" %}}
`C` does not appear on the right-hand side of any dependency, so it is in every key. $\{C\}^+ = \{C\}$: not enough.

- $\{A, C\}^+$: A → B; with B and C, BC → D; D → E. Result: {A, B, C, D, E}. **Key.**
- $\{B, C\}^+$: BC → D; D → E; E → A. Result: all. **Key.**
- $\{C, D\}^+$: D → E; E → A; A → B. Result: all. **Key.**
- $\{C, E\}^+$: E → A; A → B; BC → D. Result: all. **Key.**

Candidate keys: **AC, BC, CD and CE**. All the attributes are prime, so the relation is in 3NF; it is not in BCNF because, for example, the determinant of A → B is not a superkey.
{{% /details %}}

---

## 11. Self-assessment

{{< quiz >}}
- q: "When a customer's phone number changes, 40 rows of an orders table must be modified. Which anomaly is this?"
  options: ["Insertion", "Update", "Deletion", "Referential integrity"]
  answer: 1
  explain: "The same data is repeated in many rows and modifying it requires changing them all: it is an **update** anomaly."
- q: "What does the functional dependency `id_card → name` mean?"
  options: ["Each name corresponds to a single ID card number", "Each ID card number is always associated with the same name", "The ID card number is calculated from the name", "ID card number and name are candidate keys"]
  answer: 1
  explain: "The determinant is `id_card`: if you know the ID card number you know a single name. The opposite does not have to hold."
- q: "A relation has the key (student_id, module_id) and the attribute `student_name`. Which normal form does it definitely break?"
  options: ["1NF", "2NF", "Only BCNF", "None"]
  answer: 1
  explain: "`student_name` depends only on `student_id`, a **part** of the key: it is a partial dependency, which breaks 2NF."
- q: "In EMPLOYEE(emp_id, dept_id, dept_name), with `dept_id → dept_name`, what is the problem?"
  options: ["A repeating group", "A partial dependency", "A transitive dependency", "None, it is in BCNF"]
  answer: 2
  explain: "`emp_id → dept_id → dept_name`: `dept_name` depends on the key through another non-key attribute. It breaks 3NF."
- q: "A relation whose primary key has a single attribute and which is in 1NF..."
  options: ["Is always in 3NF", "Is always in 2NF", "Can never be in BCNF", "Cannot have transitive dependencies"]
  answer: 1
  explain: "Without a composite key there can be no partial dependencies on that key. Careful: if there are **other** composite candidate keys, they must also be checked."
- q: "R(student_number, name, student_group, tutor) is split into R1(student_number, name, student_group) and R2(student_group, tutor). Is the decomposition lossless?"
  options: ["Yes, because student_group is a key of R2", "No, because student_group is repeated", "No, because the tutor is lost", "Only if student_group is a key of R1"]
  answer: 0
  explain: "The common attribute (`student_group`) is a key of one of the two tables, R2. Combining them with a JOIN recovers exactly the original rows."
- q: "When can a relation be in 3NF but not in BCNF?"
  options: ["When it has multivalued attributes", "When a non-key attribute determines part of a candidate key", "When it has no primary key", "Never: they are equivalent"]
  answer: 1
  explain: "It happens when there is a dependency whose determinant is not a superkey and whose dependent is a **prime** attribute. It requires overlapping composite candidate keys."
- q: "An invoice line stores the price of the product at the time of sale. Is this redundancy that should be removed?"
  options: ["Yes, the price is already in PRODUCT", "No, it is a historical value different from the current price", "Yes, it breaks 1NF", "It depends on the DBMS"]
  answer: 1
  explain: "The price in PRODUCT changes over time; the invoice price must not change. They are **different facts**, so there is no redundancy."
{{< /quiz >}}

### Extended self-assessment

Two more tests to consolidate the unit. Mark them when you finish: each question explains why the answer is correct, and you can reset and repeat them as many times as you like.

#### Test A · Anomalies and dependencies

{{< quiz >}}
- q: "A table `ORDERS(order_no, customer, customer_address, product)` repeats the address in each order. Which anomaly can it cause?"
  options: ["Update: changing the address in some rows and not in others", "None", "Only query anomalies", "Connection anomalies"]
  answer: 0
  explain: "Redundancy causes update anomalies, insertion anomalies (I cannot store a customer without an order) and deletion anomalies (deleting the last order loses the customer)."
- q: "If `id_card → name` is a functional dependency, it means that…"
  options: ["Two rows with the same `id_card` always have the same `name`", "Two rows with the same name have the same id_card", "The name is the primary key", "The id_card is calculated from the name"]
  answer: 0
  explain: "X → Y: the value of X determines the value of Y. It does not imply the opposite."
- q: "A table is in **1NF** when…"
  options: ["All its attributes are atomic and there are no repeating groups", "It has no foreign keys", "It has at least three columns", "It does not allow nulls"]
  answer: 0
  explain: "A cell cannot contain lists (\"666111222, 965000000\") and there cannot be columns phone1, phone2, phone3."
- q: "A **partial dependency** appears when…"
  options: ["A non-key attribute depends only on part of the composite key", "An attribute depends on another non-key attribute", "There are foreign keys", "The table is empty"]
  answer: 0
  explain: "It is removed when moving to 2NF, by moving those attributes to a table with the part of the key they depend on."
- q: "A **transitive dependency** (A → B → C, with B not a key) is removed to reach…"
  options: ["1NF", "2NF", "3NF", "None"]
  answer: 2
  explain: "In 3NF, non-key attributes depend on the key, the whole key and nothing but the key."
- q: "Which functional dependency is there in `ENROLMENT(id_card, module_code, student_name, mark)` with key (id_card, module_code)?"
  options: ["`id_card → student_name` (partial: it breaks 2NF)", "`mark → id_card`", "`student_name → module_code`", "None"]
  answer: 0
  explain: "The name depends only on part of the key. It must be moved to the STUDENT table."
{{< /quiz >}}

#### Test B · Normalisation in practice

{{< quiz >}}
- q: "A **lossless** decomposition guarantees that…"
  options: ["Joining the tables with JOIN recovers exactly the original table", "Disk space is always saved", "There are no foreign keys", "Old data can be deleted"]
  answer: 0
  explain: "If you decompose badly, the JOIN can produce spurious tuples (rows that did not exist)."
- q: "When can it be reasonable to **denormalise**?"
  options: ["Never", "To improve the performance of very frequent queries, accepting the cost of keeping data consistent", "To save design time", "When there are few rows"]
  answer: 1
  explain: "It is a conscious, documented decision taken after normalising, and balanced with controls (triggers, processes)."
- q: "A table `STUDENT(id_card, name, programme, programme_tutor)` where `programme → programme_tutor`. Which normal form does it fail?"
  options: ["1NF", "2NF", "3NF", "It meets them all"]
  answer: 2
  explain: "`programme_tutor` depends on `programme` (not a key): transitive dependency. A table PROGRAMME(programme, tutor) is created."
- q: "If the primary key is **simple** (a single column) and the table is in 1NF, can there be partial dependencies?"
  options: ["Yes, always", "No: a partial dependency requires a composite key, so it is already in 2NF", "Only if there are nulls", "It depends on the DBMS"]
  answer: 1
  explain: "With a simple key it is impossible to depend on a \"part\" of the key."
- q: "Normalisation **cannot** express on its own a rule such as \"a teacher cannot teach two modules at the same time\". What should you do?"
  options: ["Ignore it", "Document it and decide how to enforce it (UNIQUE, CHECK, trigger or application)", "Put it in one more table", "Create a view"]
  answer: 1
  explain: "Remaining business constraints are recorded in the constraints catalogue and implemented where it is most reliable."
- q: "A table with the attribute `phones = '666111222, 965000000'` breaks…"
  options: ["1NF, because it is not atomic", "3NF", "Referential integrity", "Nothing"]
  answer: 0
  explain: "It is solved with a table PHONE(person, phone_number), with one row per phone number."
{{< /quiz >}}

## References

- Codd, E. F. (1972). "Further Normalization of the Data Base Relational Model". *Data Base Systems*, Prentice-Hall.
- Kent, W. (1983). "A Simple Guide to Five Normal Forms in Relational Database Theory". *Communications of the ACM*, 26(2).
- Elmasri, R. and Navathe, S. B. *Fundamentals of Database Systems*. Pearson. Chapters on functional dependencies and normalisation.
