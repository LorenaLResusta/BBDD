---
title: "Normalisation - Practicals"
weight: 2
bookToc: true
math: true
---

# UD04 · Practicals

{{< ra "RA6:b,c,e,g,h" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [4.1 Normalising the invoices of a car workshop](#practical-41--normalising-the-invoices-of-a-car-workshop) | Guided | ●○○ | RA6.b, RA6.c, RA6.g |
| [4.2 Dependencies, closures and keys](#practical-42--dependencies-closures-and-keys) | Guided | ●●○ | RA6.e, RA6.g |
| [4.3 Which normal form is it in?](#practical-43--which-normal-form-is-it-in) | Independent | ●●○ | RA6.g |
| [4.4 Bookings at a rural hotel](#practical-44--bookings-at-a-rural-hotel) | Independent | ●●○ | RA6.b, RA6.c, RA6.e, RA6.g |
| [4.5 BCNF and lost dependencies](#practical-45--bcnf-and-lost-dependencies) | Challenge | ●●● | RA6.g, RA6.h |
| [4.6 Normalise or denormalise?](#practical-46--normalise-or-denormalise) | Challenge | ●●● | RA6.g |
| [EduGest project · UD04](#edugest-project--ud04-normalisation-report) | Project | ●●○ | RA6.b, RA6.c, RA6.e, RA6.g, RA6.h |

---

## Practical 4.1 · Normalising the invoices of a car workshop

{{< practica num="4.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA6: b, c, g" sgbd="Spreadsheet or paper" entrega="Document with each step of the normalisation" >}}

#### Objective

Follow the complete normalisation procedure on a real document (an invoice) until you obtain a schema in 3NF.

#### Context

A car repair workshop keeps its invoices in a spreadsheet. Each row is one invoice line:

| invoice_no | invoice_date | reg_plate | model | customer_id_card | customer_name | customer_phones | service_code | service | current_price | charged_price | quantity | mechanic | mechanic_speciality |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F-101 | 03/10/2026 | 1234-LMN | Seat Ibiza | 11111111H | Pedro Ruiz | 600100200 | S01 | Oil change | 45 | 40 | 1 | Ana | Engine |
| F-101 | 03/10/2026 | 1234-LMN | Seat Ibiza | 11111111H | Pedro Ruiz | 600100200 | S07 | Air filter | 18 | 18 | 1 | Ana | Engine |
| F-102 | 04/10/2026 | 5678-PQR | Kia Ceed | 22222222J | Laura Gil | 611200300, 966123456 | S01 | Oil change | 45 | 45 | 1 | Luis | Engine |
| F-102 | 04/10/2026 | 5678-PQR | Kia Ceed | 22222222J | Laura Gil | 611200300, 966123456 | S12 | Tyre | 80 | 75 | 4 | Marta | Wheels |

Business rules (confirmed with the workshop):

- Each invoice corresponds to **one** vehicle and **one** customer, on one date.
- Each vehicle belongs to a single customer; a customer can have several vehicles.
- `current_price` is the catalogue price of the service; `charged_price` is the price charged on that invoice (there may be a discount).
- On an invoice, each service appears on a single line and is carried out by one mechanic. Each mechanic has one speciality.

#### Procedure

{{% steps %}}

1. **Functional dependencies.** From the rules, write:
    - `invoice_no → invoice_date, reg_plate`
    - `reg_plate → model, customer_id_card`
    - `customer_id_card → customer_name` (and the phone numbers, which are multivalued)
    - `service_code → service, current_price`
    - `invoice_no, service_code → charged_price, quantity, mechanic`
    - `mechanic → mechanic_speciality`

2. **Candidate key.** `invoice_no` and `service_code` do not appear on the right-hand side of any dependency. Compute $\{invoice\_no, service\_code\}^+$ and check that it contains all the attributes (except the phone numbers, which are dealt with in 1NF).

3. **1NF.** Move `customer_phones` to CUSTOMER_PHONE(<u>*customer_id_card*, phone</u>).

4. **2NF.** Remove the partial dependencies on the key (invoice_no, service_code):
    - INVOICE_2(<u>invoice_no</u>, invoice_date, reg_plate, model, customer_id_card, customer_name)
    - SERVICE(<u>service_code</u>, service, current_price)
    - INVOICE_LINE(<u>*invoice_no*, *service_code*</u>, charged_price, quantity, mechanic, mechanic_speciality)

5. **3NF.** Remove the transitive dependencies:
    - In INVOICE_2: `invoice_no → reg_plate → model, customer_id_card → customer_name`.
    - In INVOICE_LINE: `(invoice_no, service_code) → mechanic → mechanic_speciality`.

6. **Verify** that the anomalies from the beginning disappear with the final tables.

{{% /steps %}}

{{< solucion id="ud04-001" title="Solution: schema in 3NF" />}}

#### Checks

{{% comprobacion %}}
- [ ] You get 7 tables and all of them have a primary key.
- [ ] No table contains both `customer_name` and `invoice_no`.
- [ ] The customer of an invoice is obtained through the vehicle (invoice → vehicle → customer).
- [ ] You explain why `current_price` and `charged_price` are in different tables.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Also storing `customer_id_card` in INVOICE "so we don't have to go through the vehicle". That would be a transitive dependency: if the vehicle changes owner, old invoices would show contradictory data. Careful: if the business requires keeping who paid each invoice even when the car changes owner, then it **is** data that belongs to the invoice. Ask the client.
> - Deleting `charged_price` because you think it is redundant with `current_price`.

#### Extension

Check in your solution that the decomposition is **lossless**: for each pair of tables that are combined, give the common attribute and which table it is a key of. When you finish UD06, write the `JOIN` that rebuilds the original sheet.

---

## Practical 4.2 · Dependencies, closures and keys

{{< practica num="4.2" tipo="Guiada" duracion="1 session" nivel="2" ra="RA6: e, g" sgbd="Paper" entrega="Exercise sheet" >}}

#### Objective

Master computing attribute closure to find all the candidate keys of a relation.

#### Task

For each relation, compute the candidate keys, showing the closures you have computed. Then give the highest normal form it satisfies.

| # | Relation | Dependencies |
|---|---|---|
| a | R(A, B, C, D) | A → B, B → C, C → D |
| b | R(A, B, C, D) | AB → C, C → D, D → A |
| c | R(A, B, C, D, E) | A → BC, CD → E, B → D, E → A |
| d | COURSE(course_code, room, time_slot, teacher) | course_code → teacher; room, time_slot → course_code; teacher, time_slot → room |

{{< solucion id="ud04-002" title="Solutions" />}}

---

## Practical 4.3 · Which normal form is it in?

{{< practica num="4.3" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: g" sgbd="Paper" entrega="Table of justified answers" >}}

#### Task

Give the highest normal form of each relation (the primary key is underlined) and, if it is not in 3NF, normalise it.

1. STUDENT(<u>student_number</u>, name, languages) where `languages` = "English, French".
2. LOAN(<u>isbn, member_no, loan_date</u>, title, member_name, return_date).
3. EMPLOYEE(<u>emp_id</u>, name, postcode, town), with `postcode → town`.
4. FLIGHT(<u>flight_no, flight_date</u>, aircraft, aircraft_seats, pilot), with `aircraft → aircraft_seats`.
5. PRODUCT(<u>product_id</u>, name, price, vat), where all of them depend only on `product_id`.
6. MARK(<u>student_id, module_id, assessment</u>, mark, module_name).

#### Checks

{{% comprobacion %}}
- [ ] Relation 1 is not in 1NF.
- [ ] Relations 2 and 6 are in 1NF (partial dependencies).
- [ ] Relations 3 and 4 are in 2NF (transitive dependencies).
- [ ] Relation 5 is in BCNF.

{{% details title="Hint for relation 4" %}}
The key is composite (flight_no, flight_date). `aircraft` depends on the whole key (the same flight number can use different aircraft on different days), but `aircraft_seats` depends on `aircraft`, which is not a key: a transitive dependency.
{{% /details %}}
{{% /comprobacion %}}

---

## Practical 4.4 · Bookings at a rural hotel

{{< practica num="4.4" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: b, c, e, g" sgbd="Paper or Data Modeler" entrega="Complete normalisation report" >}}

#### Context

A rural hotel manages its bookings with this paper form, which has been copied into a spreadsheet:

| booking_code | booking_date | guest_id_card | guest_name | email | room_no | room_type | type_night_price | check_in | check_out | extras | extras_amount |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 | 01/09 | 33333333P | Elena Sanz | elena@mail.es | 3 | Double | 85 | 10/10 | 12/10 | Breakfast, Parking | 30 |
| R1 | 01/09 | 33333333P | Elena Sanz | elena@mail.es | 4 | Double | 85 | 10/10 | 12/10 | Breakfast | 20 |
| R2 | 05/09 | 44444444A | Iván Mora | ivan@mail.es | 1 | Suite | 140 | 15/10 | 16/10 | | 0 |

A booking can include several rooms, each with its own extras. The price per night depends on the room type. Each extra has a fixed price per night.

#### Task

1. List the anomalies you observe.
2. Write the functional dependencies and justify the ones that are not obvious.
3. Determine the candidate key.
4. Normalise up to 3NF, showing the result of each normal form.
5. Decide what to do with `extras_amount`: is it a derived attribute? Should it be stored?
6. Write at least two constraints that are not captured (for example, that a room cannot have two overlapping bookings).

#### Checks

{{% comprobacion %}}
- [ ] `extras` is treated as multivalued in 1NF and ends up in a table with its own key.
- [ ] The price per night is associated with the room **type**, not with the booking.
- [ ] The final schema has between 6 and 8 tables, and they are all in 3NF.
{{% /comprobacion %}}

---

## Practical 4.5 · BCNF and lost dependencies

{{< practica num="4.5" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: g, h" sgbd="Paper" entrega="Reasoned analysis" >}}

#### Context

In a driving school, each **instructor** teaches at **only one** branch. A student, at each branch they attend, is assigned **a single** instructor.

LESSON(student, branch, instructor) with `student, branch → instructor` and `instructor → branch`.

#### Task

1. Compute the candidate keys.
2. Show that the relation is in 3NF but not in BCNF.
3. Decompose it into BCNF and check that the decomposition is lossless.
4. Which dependency is lost? Write an example of data that breaks it and that the new tables would accept.
5. Recommend a solution for the driving school and explain how you would guarantee the lost rule (anticipate what you would do in UD08).

{{% details title="Hint" %}}
The keys are (student, branch) and (student, instructor). The BCNF decomposition is INSTRUCTOR_BRANCH(<u>instructor</u>, branch) and STUDENT_INSTRUCTOR(<u>student, instructor</u>). Try assigning the same student two instructors from the same branch.
{{% /details %}}

---

## Practical 4.6 · Normalise or denormalise?

{{< practica num="4.6" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: g" sgbd="Document" entrega="Decision report (1 page per case)" >}}

#### Task

For each proposal from a classmate, decide whether you accept it, reject it or accept it with conditions. Justify the decision with arguments about integrity, performance and maintenance.

1. "Let's store `programme_name` in every row of ENROLMENT so that the school office reports don't need three JOINs."
2. "Let's add `num_students` to the STUDENT_GROUP table, because the head of studies' dashboard queries it every time it is opened."
3. "In the online shop's orders table, let's store the full delivery address, even though it is already in CUSTOMER."
4. "For the management dashboard, let's create a table with one row per programme, course year and academic year with the average mark and the number of passes, recalculated every night."

#### Checks

{{% comprobacion %}}
- [ ] Case 3 is identified as **historical** data (the address may change after the order).
- [ ] Case 4 is related to the OLAP systems from UD01.
- [ ] When you accept a redundancy, you explain **how** it is kept synchronised.
{{% /comprobacion %}}

---

## EduGest project · UD04: normalisation report

{{< practica num="EduGest-4" tipo="Proyecto" duracion="Cross-unit work (1 week)" nivel="2" ra="RA6: b, c, e, g, h" sgbd="Markdown document" entrega="edugest/docs/04-normalisation.md" >}}

#### Task

1. **Migrating the legacy sheet.** Normalise the ENROLMENT_SHEET sheet from the [theory](/ud04-normalizacion/ud04-teoria#1-why-normalise-anomalies) after adding these columns: `tutor_email`, `tutor_department`, `total_absences`. Explain how the result fits into your EduGest model.
2. **Verifying your schema.** For each table in your relational model (EduGest-3), write its functional dependencies and justify that it is in 3NF (or in BCNF).
3. **Comparison with the reference solution.** You can now look at the [reference model](/guia/proyecto-edugest#3-reference-model). Write a table with the differences and, for each one, say whether your decision was also valid or whether you correct it.
4. **Updated constraints catalogue** with the constraints that appeared while normalising.

#### Checks

{{% comprobacion %}}
- [ ] `total_absences` is identified as a **derived** attribute, and you justify whether it is stored or calculated.
- [ ] No table in the final schema has partial or transitive dependencies.
- [ ] The differences with the reference are argued, not just listed.

> [!TIP]
> From UD05 onwards the whole class will work with the reference schema so that query results match. If your design was different but correct, mention it in your documentation: that ability to justify alternatives is exactly what RA6 assesses.
{{% /comprobacion %}}
