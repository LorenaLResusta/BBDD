---
title: "Entity/Relationship Model - Practicals"
weight: 2
bookToc: true
math: true
---

# UD02 · Practicals

{{< ra "RA6:a,d,e,h" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [2.1 Municipal library: from the brief to the diagram](#practical-21--municipal-library-from-the-brief-to-the-diagram) | Guided | ●○○ | RA6.a, RA6.d, RA6.e |
| [2.2 Reading and writing cardinalities](#practical-22--reading-and-writing-cardinalities) | Guided | ●○○ | RA6.d |
| [2.3 Streaming platform](#practical-23--streaming-platform) | Independent | ●●○ | RA6.a, RA6.d, RA6.e |
| [2.4 Veterinary clinic with hierarchies](#practical-24--veterinary-clinic-with-hierarchies) | Independent | ●●○ | RA6.d, RA6.e, RA6.h |
| [2.5 Reviewing a flawed design](#practical-25--reviewing-a-flawed-design) | Challenge | ●●● | RA6.d, RA6.h |
| [2.6 Driving school: ternary or aggregation](#practical-26--driving-school-ternary-or-aggregation) | Challenge | ●●● | RA6.d |
| [2.7 Olive oil mill: the interview that does not tell you everything](#practical-27--olive-oil-mill-the-interview-that-does-not-tell-you-everything) | Challenge | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |
| [2.8 Car hire: the model that remembers](#practical-28--car-hire-the-model-that-remembers) | Challenge | ●●● | RA6.d, RA6.e, RA6.h |
| [2.9 Reverse engineering: from the delivery note to the entities](#practical-29--reverse-engineering-from-the-delivery-note-to-the-entities) | Challenge | ●●● | RA6.a, RA6.d, RA6.h |
| [2.10 Two designs, one winner](#practical-210--two-designs-one-winner) | Challenge | ●●● | RA6.d, RA6.h |
| [2.11 Music festival: editions, stages and performances](#practical-211--music-festival-editions-stages-and-performances) | Challenge | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |
| [2.12 Publishing house: works, translations and copyright](#practical-212--publishing-house-works-translations-and-copyright) | Challenge | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |
| [2.13 Aircraft maintenance workshop: aircraft, work orders and certifications](#practical-213--aircraft-maintenance-workshop-aircraft-work-orders-and-certifications) | Challenge | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |
| [2.14 Homeowners' association: properties, meetings and votes](#practical-214--homeowners-association-properties-meetings-and-votes) | Challenge | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |
| [EduGest project · UD02](#edugest-project--ud02-conceptual-model) | Project | ●●○ | RA6.a, RA6.d, RA6.e, RA6.h |
| [Bank · Fundamentals (exercises 1-5)](#block-1--fundamentals) | Independent | ●○○ | RA6.a, RA6.d, RA6.e, RA6.h |
| [Bank · Intermediate (exercises 6-15)](#block-2--intermediate) | Independent | ●●○ | RA6.a, RA6.d, RA6.e, RA6.h |
| [Bank · Intermediate: integration (exercises 16-23)](#block-3--intermediate-integration) | Independent | ●●○ | RA6.a, RA6.d, RA6.e, RA6.h |
| [Bank · Intermediate: EER (exercises 24-30)](#block-4--intermediate-eer) | Independent | ●●○ |
| [Bank · Consolidation (exercises 31-35)](#block-5--consolidation) | Independent | ●●● | RA6.a, RA6.d, RA6.e, RA6.h |

> [!NOTE]
> **How these pages are organised.** Each brief is written the way a person from the business would tell it, not as a list of entities: **deciding what is an entity, an attribute or a relationship is part of the work**. The tasks, the check and the common mistakes are collapsed: open them when you need them, not before you have thought.

> [!IMPORTANT]
> **Requirements challenges (2.11 to 2.14).** The briefs of these four practicals are written as a **requirements document**: several paragraphs, scattered rules, data that does not belong to the system and sentences that can be read in more than one way. Nobody tells you which entities there are or what a ternary relationship is. Spend the first session reading, underlining and **writing down your questions and assumptions** before you draw anything.

> [!TIP]
> **Method for every exercise.** (1) Underline nouns and verbs; (2) decide the entities and identifiers; (3) relationships and cardinalities in **both directions**; (4) attributes, including those of the relationships; (5) check for redundancy and write down the **assumptions** you have had to make.

---

## Practical 2.1 · Municipal library: from the brief to the diagram

{{< practica num="2.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA6: a, d, e" sgbd="draw.io (diagrams.net) or paper" entrega="Diagram (.drawio + .png) and table of assumptions" >}}

#### Objective

Apply the five-step method to build a complete E/R diagram from the account of a person from the business.

#### Context

Montepinar, the neighbourhood in *La que se avecina*, is opening a library, and the residents' association president wants everything recorded in a database. The neighbourhood library wants to stop using a notebook and move to a database. The person in charge tells you how they work.

#### Task

> "When a new book arrives I write down its ISBN, title, publisher and year. Some books are written by several people, and some authors have many books in our catalogue; for each author I note their name and where they are from, and I give the ones who come up again and again a code so I don't mix them up.
>
> I usually buy several copies of each book. I tell them apart with a number that I stick on the spine (1, 2, 3...), and that number starts again for each book. I also note whether the copy is new, used or damaged.
>
> Residents become members with their ID card number (DNI), their name and a phone number, and I give them a membership card number. When someone takes a copy home, I write down the day they take it, the date they can keep it until and the day they actually bring it back. Some books have been on loan for months and others have never gone out. Some members I have to phone many times."

#### Procedure

Follow the five steps and answer the questions before you open the answers.

{{% steps %}}

1. **Entities.** Underline nouns and verbs. Which ones have properties of their own? Is there any "event" that looks like an entity but actually links two other things?

2. **Identifiers.** For each entity, what piece of data distinguishes it from the others? Is any of them identified by a number that repeats from one to another? Which candidate data item is left as an alternative?

3. **Relationships and cardinalities.** For each pair, ask the two questions, one in each direction, and decide the minimum and the maximum. What does the account say about books that "have never gone out"?

4. **Attributes of the relationships.** What do the dates belong to? Can the same member take the same copy on two occasions? What does that imply for identifying each loan?

5. **Draw** the diagram in draw.io with Chen notation (*More shapes* → *Entity Relation*) and compare it with the solution.

{{% /steps %}}

{{< solucion id="ud02-001" title="Guided answers to the five steps" />}}

{{< solucion id="ud02-002" title="Solution in Chen notation" />}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There are 4 entities and `COPY` is marked as weak (double rectangle in Chen).
- [ ] The two N:M relationships have maximum cardinality N on both sides.
- [ ] The loan dates are in the relationship, not in `MEMBER` or in `COPY`.
- [ ] You have discarded the information that does not produce data.
- [ ] You have written at least three semantic assumptions.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}

> [!WARNING]
> - Linking `MEMBER` to `BOOK` instead of to `COPY`. What is lent is a physical copy, not the work.
> - Putting `loan_date` as an attribute of `MEMBER`. A member has many loans, so that attribute could only store one.

{{% /details %}}

#### Extension

The library wants to manage **reservations**: a member can reserve a **book** (not a specific copy) and the reservation date is stored. Add this relationship and justify why it is linked to `BOOK` and not to `COPY`.

---

## Practical 2.2 · Reading and writing cardinalities

{{< practica num="2.2" tipo="Guiada" duracion="1 session" nivel="1" ra="RA6: d" sgbd="Paper" entrega="Answer sheet" >}}

#### Objective

Work out the minimum and maximum cardinalities of a relationship from natural-language sentences, and the other way round.

#### Procedure

For each sentence, write the relationship in (min, max) notation in **both directions** and the type of correspondence (1:1, 1:N or N:M). Open the solution to check it.

| # | Sentence |
|---|---|
| a | Every employee works in exactly one department; a department may not have any employees yet. |
| b | Each country has one capital; each capital is the capital of only one country. |
| c | An order contains at least one product; a product may never have been ordered or may appear in many orders. |
| d | An employee can supervise several employees; every employee except the director has a supervisor. |
| e | A company vehicle can be assigned to at most one employee; an employee may have no vehicle and never has more than one. |

{{< solucion id="ud02-003" title="Solutions" />}}

#### Second part: from the diagram to the sentence

Write in natural language what each diagram expresses:

```mermaid
erDiagram
    CUSTOMER ||--o{ INVOICE : "receives"
    INVOICE ||--|{ LINE : "contains"
    DOCTOR }o--|| SPECIALTY : "has"
```

{{< solucion id="ud02-004" title="Solution" />}}

---

## Practical 2.3 · Streaming platform

{{< practica num="2.3" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: a, d, e" sgbd="draw.io or Oracle SQL Developer Data Modeler" entrega="Diagram + data dictionary + assumptions" >}}

#### Context

After the success of *Élite* and *La casa de papel*, everybody wants their own streaming platform. Three friends are getting ready to launch a video-on-demand service and ask you for the conceptual model. This is the email they send you.

#### Task

> "Hi. Here's how we want *Cinefilia* to work.
>
> People sign up with their tax ID (NIF), first name and surname, an email address (we don't want two accounts with the same one) and a billing address: street, postcode and city. There will be three plans —basic, standard and premium— which differ in their monthly price and in how many screens can be used at the same time. Each customer is subscribed to one.
>
> In the catalogue, each film has its title, year and running time. We classify films by genre because people search for "romantic comedy" or "science fiction", and we also want people to be able to search by actor and to see on the film's page who plays whom.
>
> We need to know what each customer watches and when —what time they started and which minute they got to— so we can offer "continue watching". Yes, some people watch the same film three times. And customers will be able to rate films from 1 to 5 stars, but only once per film, otherwise the averages get manipulated."

{{% details title="Tasks (open them after reading the brief)" %}}

1. Complete E/R diagram in the notation you prefer (say which one).
2. **Data dictionary**: a table with entity or relationship, attribute, description, conceptual data type (text, number, date...) and whether it is mandatory.
3. List of **semantic assumptions**.
4. Two **constraints** that the diagram cannot express.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `genre` is modelled as an **entity** or as a **multivalued attribute**, and you justify the choice.
- [ ] `character` is an attribute of the actor–film relationship.
- [ ] *Viewing* and *rating* are **different** relationships: one repeats and the other does not.
- [ ] The address appears as a **composite** attribute.
- [ ] The plan is an entity with its own data, not a text field in the customer.
- [ ] Among the textual constraints there is "the score is between 1 and 5" or something similar.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Hint: viewing versus rating" %}}

Both link `CUSTOMER` and `FILM`, but a viewing can be repeated (it is also identified by the date and time), whereas a rating is unique for each customer–film pair. They are two different facts: two different relationships.

{{% /details %}}

#### Extension

Add **series**, made up of seasons (1, 2, 3...) and episodes numbered within each season. How many weak entities appear? What does each one depend on?

---

## Practical 2.4 · Veterinary clinic with hierarchies

{{< practica num="2.4" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: d, e, h" sgbd="draw.io" entrega="EER diagram + justification of the hierarchies" >}}

#### Context

Even the dog from *Los Serrano* has a record at this clinic. A medium-sized veterinary clinic is launching a new management system. The manager describes her working day.

#### Task

> "Eleven of us work here, and for everyone I keep their ID number (DNI), name, phone number and the day they started. The ones who see patients are vets, with their professional registration number and their specialty; the assistants have a qualification; and at the front desk there are the administrative staff, for whom I note the languages they speak, because foreign clients appreciate it. Nobody does two jobs: they are one thing or the other.
>
> We know our clients through their pets: microchip, name, date of birth and species. Each pet belongs to one client, although a client may bring several. For dogs I note the breed and whether the law considers them potentially dangerous; for cats, whether they are neutered. For the rest (rabbits, tortoises...) nothing special is needed.
>
> Each consultation is carried out by one vet on one pet on a specific day. I write down the reason, the diagnosis and what is prescribed, with the dose of each medicine (brand name and an internal code). Sometimes an assistant lends a hand."

{{% details title="Tasks (open them after reading the brief)" %}}

1. EER diagram with all the hierarchies.
2. Classify each hierarchy as total/partial and disjoint/overlapping and **justify it with a sentence from the text**.
3. Decide whether `CONSULTATION` is an entity or a relationship. Give reasons for both options.
4. Write down the constraints that the diagram cannot capture (for example, about the dose or about who can prescribe).
5. Identify which information in the text does **not** lead to any data that has to be stored.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The employee hierarchy is **total and disjoint**.
- [ ] The pet hierarchy is **partial and disjoint**.
- [ ] The common attributes are in the superclass and only the specific ones are in the subclasses.
- [ ] The client appears as an entity even though the text says "we know them through their pets".
- [ ] The dose is an attribute of the consultation–medicine relationship.
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-005" title="Solution and criteria" />}}

#### Extension

How would the model change if an employee could be both an assistant and an administrative worker at the same time? And if you wanted to store each employee's **job history** with dates?

---

## Practical 2.5 · Reviewing a flawed design

{{< practica num="2.5" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: d, h" sgbd="Paper" entrega="Review report with the corrected diagram" >}}

#### Context

A classmate has designed the model for a **gym** and asks you to review it before turning it into tables. The brief is: *"Members sign up for activities (spinning, yoga...) that take place in rooms. Each session of an activity has a day, time, room and instructor. A member books a place in specific sessions. Each member has a monthly fee"*.

{{< figura src="en/ud02/p2_5.svg" alt="EER diagram in Chen notation: flawed gym design (to be reviewed)" caption="EER diagram in Chen notation: flawed gym design (to be reviewed)" >}}

#### Task

Carry out the review the way a senior colleague would: you do not know how many problems there are. For each one you find, state the affected element, the type of error, its consequence and the correction. Then draw the corrected diagram and decide whether there is anything you **cannot** correct without asking the client.

{{% details title="Hint: types of error to look for (only if you get stuck)" %}}
Unstable identifiers, derived attributes, multivalued attributes hidden in a text field, attributes placed in the wrong entity, entities with no identifier, concepts that should be entities (instructor, session), redundant relationships.
{{% /details %}}

{{< solucion id="ud02-006" title="Solution" />}}

---

## Practical 2.6 · Driving school: ternary or aggregation

{{< practica num="2.6" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: d" sgbd="Paper or draw.io" entrega="Two diagrams + cardinality analysis" >}}

#### Task

> "At our driving school each student has their practical lessons with the instructor we assign them, always in one of our cars (each with its registration number, make and model). We note the day and time of each lesson and the kilometres driven. Over the course a student may have lessons with several instructors, and an instructor may teach in several cars.
>
> When a student has finished with an instructor and the instructor considers them ready, we request a test with the DGT (the Spanish traffic authority): we note the date and whether they pass or fail. Some students never take the test, and those who do may take it more than once."

{{% details title="Tasks (open them after reading the brief)" %}}

1. Model the practical lessons as a **ternary** student–instructor–vehicle relationship. Work out the cardinality of each entity by fixing the other two.
2. Model the test. Explain why an **aggregation** of the student–instructor relationship is better than a ternary with `TEST`, and what changes because it can be repeated.
3. Explain what information would be lost if you replaced the ternary from point 1 with three binary relationships.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The ternary includes the date and time as attributes and you justify its cardinality (with several students, instructors and vehicles it is usually N:M:P).
- [ ] The aggregation allows student–instructor pairs **without** a test.
- [ ] You have identified each test with something more than the student–instructor pair (the date).
- [ ] The loss of information with the binaries is explained with a specific example.
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-007" title="Solution" />}}


---

## Practical 2.7 · Olive oil mill: the interview that does not tell you everything

{{< practica num="2.7" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io" entrega="List of questions for the client + diagram + assumptions + constraints" >}}

#### Context

There is olive oil in *El pueblo* too, and the village cooperative wants to know which bottle comes from which olive tree. An olive oil cooperative wants to record the traceability of its production. This is the transcript of the meeting with the manager. As happens in real life, **the client does not tell you everything, contradicts themselves and mixes in things that are not part of your system**.

#### Task

> **Manager:** There are about a hundred and twenty of us members. Each one has their own plots of land, although some plots belong to two brothers, and then each of them owns a share. A plot is identified by its cadastral polygon and parcel number, and it is in a municipality.
>
> **You:** What do the members deliver?
>
> **Manager:** During the harvest season, which runs from October to January, they bring the olives in a trailer. It is weighed on arrival and they are given a delivery note with its number. Normally it is from a single plot, but sometimes a member mixes two plots in the same trip. What we don't want is olives of different varieties being mixed; that gets rejected.
>
> **You:** And then?
>
> **Manager:** They are milled in batches. Each batch takes olives from several members, sometimes from several days. For each batch we want to know how much oil came out, because we get asked a lot about the yield. The oil goes into a tank, and from there it is bottled in bottles of different sizes. I record each bottling run with its date and the number of bottles.
>
> **You:** Do sales go in the system too?
>
> **Manager:** No, we handle that with the invoicing software. But it does matter to me that, if a customer complains about a bottle, I can say which plots the oil in it comes from. The inspectors require it.
>
> **You:** And can the oil from one batch end up in several tanks?
>
> **Manager:** Well… it depends. Almost always one, but if the tank fills up, it goes into the next one.

{{% details title="Tasks (open them after reading the brief)" %}}

1. Write a list of **at least five questions** you would ask the manager because the interview leaves loose ends. For each one, state which design decision depends on the answer.
2. Define the **scope**: which part of the conversation does **not** belong to your model, and why.
3. Produce the E/R diagram, choosing the most reasonable option for each ambiguity and recording it as an **assumption**.
4. Demonstrate **traceability**: write, as a sequence of relationships, the path you follow in your diagram from a bottle to the plots of origin. Which part of the path loses precision?
5. Write three constraints that your diagram cannot express (for example, about the variety or about who delivers from which plot).

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There is a relationship between `MEMBER` and `PLOT` that allows the ownership percentage to be split.
- [ ] Delivery and milling are **N:M relationships with attributes**: one delivery can feed several batches and one batch collects several deliveries.
- [ ] The relationship between batch and tank has been justified with a question to the client.
- [ ] Sales and invoicing do not appear in the diagram.
- [ ] You have identified the stretch of the bottle → plot path that loses precision, and why.
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-008" title="Questions for the client and related decisions" />}}

{{< solucion id="ud02-009" title="Reference solution" />}}


---

## Practical 2.8 · Car hire: the model that remembers

{{< practica num="2.8" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA6: d, e, h" sgbd="draw.io or paper" entrega="Diagram that handles time + decision table" >}}

#### Context

When the Alcántara family from *Cuéntame cómo pasó* hire a car to go to the village, they never know who had it before. A design that only stores "what is true now" forgets what has already happened. A car hire company needs to be able to explain an invoice from three years ago.

#### Task

> "We have several branches and a fleet of cars. Each car is assigned to a branch, although we move them between branches depending on the season; for audits we need to know where each car was at any given time.
>
> Cars are grouped by category (economy, family, luxury) and each category has a daily rate that we review every year. When a customer signs a contract, they keep the price that applied on that day, even if it goes up later. If someone complains, we have to prove which rate was in force.
>
> For customers we store their name, identity document and the address their invoices are sent to. Invoices must show the address the customer had when they were issued, not the current one.
>
> Employees have a job grade (agent, supervisor, manager) that can change over the years; their salary depends on it. We are asked for reports such as 'how many supervisors were there in March 2024'.
>
> A contract belongs to one customer, is for one car, runs between two dates, and is handled by an employee of the branch the car is handed over from."

{{% details title="Tasks (open them after reading the brief)" %}}

1. Find **all the sentences** in the brief that require the past to be kept, and classify them: a relationship that changes, an attribute that changes, or a value that must be "frozen" in a document.
2. For each one, decide how it is modelled (date attributes in the relationship, a history entity, a copy of the value in the document) and how the **cardinality** changes when time is included (for example, a relationship that is 1:N now: what is it over time?).
3. Write the constraint that you **cannot express** with the diagram and that guarantees that the periods of the same entity do not overlap.
4. Produce the final E/R diagram.
5. Explain in which case **repeating** a piece of data (the price in the contract) is acceptable, and why it is not considered harmful redundancy.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The car–branch assignment is an **N:M relationship with a start date and an end date** (or a history entity), not an attribute of the car.
- [ ] The rate is an entity linked to the category with a validity date, and the contract stores its own copy of the price.
- [ ] The billing address is versioned, or copied into the invoice.
- [ ] The employee's job grade has a history.
- [ ] You have written the constraint that periods must not overlap.
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-010" title="Solution and criteria" />}}


---

## Practical 2.9 · Reverse engineering: from the delivery note to the entities

{{< practica num="2.9" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA6: a, d, h" sgbd="Paper or draw.io" entrega="Diagram + data dictionary with derived data marked" >}}

#### Context

Distribuciones Marina supplies goods to the bar in *Los Serrano*, and everything is written down on a delivery note. In many companies there are no written requirements: there are **documents** (delivery notes, invoices, spreadsheets) and the people who use them. A good analyst knows how to read a document and work out the model behind it.

#### Task

A drinks distributor for the hospitality trade gives you two real documents with the sensitive data replaced.

**Document A: delivery note**

| | |
|---|---|
| **Distribuciones Marina S. L.** · Tax ID (CIF) B-12345678 | **Delivery note no. 2026/004871** |
| Date: 14/09/2026 | Route: R-03 (Costa Norte) · Driver: M. Soler · Van 4512-KLM |
| **Customer:** 00418 · Bar La Gamba · CIF B-98765432 | **Deliver to:** C/ del Puerto, 12 · 03700 Dénia |

| Ref. | Description | Format | Units | Price | Disc. | Amount |
|---|---|---|---:|---:|---:|---:|
| 1021 | Lager 33 cl | Case of 24 | 10 | 17.40 | 0 % | 174.00 |
| 1045 | Mineral water 50 cl | Pack of 12 | 6 | 3.90 | 0 % | 23.40 |
| 2310 | Premium gin 70 cl | Bottle | 4 | 19.50 | 10 % | 70.20 |
| 2310 | Premium gin 70 cl (3-for-2 offer) | Bottle | 2 | 0.00 | 0 % | 0.00 |

Taxable base: €267.60 · VAT 10 % on €23.40: €2.34 · VAT 21 % on €244.20: €51.28 · **Total: €321.22** · Payment: bank transfer at 30 days · Received by the customer: signature and ID number (DNI)

**Document B: driver's route sheet (spreadsheet extract)**

| Date | Driver | Van | Customer | Arrival time | Departure time | Incidents |
|---|---|---|---|---|---|---|
| 14/09 | M. Soler | 4512-KLM | 00418 | 09:42 | 09:58 | – |
| 14/09 | M. Soler | 4512-KLM | 00533 | 10:15 | 10:31 | Customer closed, left with neighbour |
| 15/09 | M. Soler | 7781-HTB | 00418 | 09:30 | 09:41 | 2 cases missing |

{{% details title="Tasks (open them after reading the brief)" %}}

1. Work out the **entities** behind the two documents and their identifiers. Which entities appear in both?
2. In the delivery note, distinguish the **basic attributes** from the **derived** ones (calculated from others) and from those that are a **copy** of a piece of data that could change (for example, the price).
3. Identify the **repeating group** in the delivery note and decide whether it is a multivalued attribute or an entity/relationship.
4. Find at least **two inconsistencies or questions** that the document leaves open (for example, the VAT).
5. Draw the E/R diagram and write the data dictionary with a "derived / copy / basic" column.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The delivery note is an entity and its lines form an N:M relationship with attributes between delivery note and product (or a weak line entity).
- [ ] `amount`, `taxable base`, `VAT` and `total` are marked as derived.
- [ ] The line price is treated as a copy of the catalogue price at the time of delivery.
- [ ] Driver, van and route form a set that is repeated in both documents and is not repeated as text.
- [ ] You have pointed out what makes the two documents describe two different facts (delivery and visit).
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-011" title="Solution and criteria" />}}


---

## Practical 2.10 · Two designs, one winner

{{< practica num="2.10" tipo="Reto" duracion="1 session" nivel="3" ra="RA6: d, h" sgbd="Paper" entrega="Table of test cases + improved design" >}}

#### Context

The padel club where the guys from *Machos Alfa* meet on Thursdays has two design proposals. A good design is not judged by how it looks, but by whether it **supports the real situations** of the business. A useful technique is to write test cases and check whether the design can represent them.

#### Task

A padel club has received two model proposals and does not know which one to choose. The club describes how it operates like this:

> "Members book a court for a specific hour. Four people play in each booking, but sometimes only two. Those who are not members are guests, and for them we only write down their name. Each player pays their share, although sometimes one person pays for everyone. Over time, some guests end up becoming members. We want to be able to answer: how many times has each person played? Who usually plays with whom? And how much does each person owe?"

**Proposal A**

{{< figura src="en/ud02/p2_10a.svg" alt="EER diagram in Chen notation: Proposal A" caption="EER diagram in Chen notation: Proposal A" >}}

**Proposal B**

{{< figura src="en/ud02/p2_10b.svg" alt="EER diagram in Chen notation: Proposal B" caption="EER diagram in Chen notation: Proposal B" >}}

{{% details title="Tasks (open them after reading the brief)" %}}

1. Write a table with **at least eight test cases** taken from the brief (for example: a two-player match, a guest who becomes a member, cross payments…) and mark, for each proposal, whether it can represent it, represents it with difficulty, or cannot.
2. For each of the club's questions, say which design answers it effortlessly and which does not.
3. Write the **three corrections** that would need to be added to the winning proposal so that it supports all the cases.
4. Draw the final design.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] You have detected that A contains a repeating group (`player1..4`) and that it does not allow matches with two or five players.
- [ ] You have seen that B answers "how many times has each person played?", but does not distinguish who paid for whom.
- [ ] Your final design treats members and guests as a **specialisation** of person (or with a status attribute).
- [ ] You have proposed how to record that a guest becomes a member without losing their history.
{{% /comprobacion %}}

{{% /details %}}

{{< solucion id="ud02-012" title="Solution and criteria" />}}


---

## Practical 2.11 · Music festival: editions, stages and performances

{{< practica num="2.11" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io" entrega="EER diagram + data dictionary + constraints + questions for the client" >}}

#### Context

If a party in *Élite* already ends in drama, imagine a whole festival. A cultural association organises several festivals a year and keeps its programme in spreadsheets that nobody understands any more. They have sent you the **requirements** section of the call for tenders. As in a real document, **there is repeated data, ambiguous sentences and parts that do not belong to the system**. Your job is to separate what has to be modelled from what does not, and to write down every decision you make.

#### Task

> **1. Festivals and editions.** The association currently organises three festivals (*Sonora Rock*, *Sonora Jazz* and *Sonora Folk*), but plans to open more. Each festival has a name and a short description. Each year an **edition** of each festival is held, with its start and end dates, the host city and the approved budget. Editions are always identified by the festival and the year: the association talks about "the 2026 Sonora Jazz", never about "edition 17". Future editions without an approved budget are not stored.
>
> **2. Venues and stages.** Each edition is held at a venue, which may change from one year to the next. For each stage the name, maximum capacity and **access point** are stored; the security staff need the access point described in three parts: the area of the venue (north, south, central…), the gate and directions for getting there. Stages are numbered within each edition (stage 1, stage 2…); "stage 1" in 2025 has nothing to do with the one in 2026, even if it is in the same place. Every edition has at least one stage.
>
> **3. Artists.** An artist can be a **solo artist** or a **group**; no other types are allowed and nobody is both at the same time (if a solo artist forms a band, it is registered as a separate group). For all of them the stage name, country of origin, the **genres** they play (there may be more than one) and the details of their **manager** are stored: name, phone and email, which are always handled together. For solo artists, their real name and date of birth are of interest; for groups, the year they were formed and the number of members. The members of a group are musicians, for whom the name, main instrument and, for each group they belong to, the date they joined and the instrument they play in it are stored. The same musician can be in several groups.
>
> **4. Programme.** The day is divided into thirty-minute **slots** that start on the hour or at half past. Each performance consists of an artist playing on a stage during one or more consecutive slots; the start slot, the duration in minutes and the agreed fee are recorded. An artist can perform several times in the same edition, even on different stages and on different days, but **cannot be on two stages at the same time**, and a stage **cannot host two performances at the same time**. The association wants to see the programme of a stage or of an artist at a glance.
>
> **5. Staff.** All the staff of an edition are identified by their ID number (DNI) and have a name, phone number and T-shirt size. A distinction is made between technicians (with their specialty: sound, lighting or stage), security staff (with their licence number) and volunteers (with the days of the week on which they are available). There are production staff who do not fit into any of the three categories, and it is common for a volunteer with technical training to also work as a technician, so the same person may appear in two categories. Each person is assigned to a stage on a specific shift (morning, afternoon or night) of an edition; they can cover several shifts and several stages, but only in editions for which they are hired.
>
> **6. Out of scope.** Ticket sales are managed by an external platform and are not part of this system; only the total number of attendees per stage will be received at the end of each day. Payments to suppliers and the association's accounts are not managed either.

{{% details title="Tasks (open them after reading the brief)" %}}

1. Extract the **candidate entities** from the text and discard those that do not belong to the system, justifying it with a sentence from section 6. State which are weak and what the **full identifier** of each one is.
2. Classify the two hierarchies (artists and staff) as total or partial and disjoint or overlapping, quoting the sentence in the text that justifies it. Decide which attributes go in the superclass.
3. Model the performance as a **ternary** relationship (artist, stage, slot). Work out the cardinality of each entity by fixing the other two and explain how the two prohibitions in section 4 reduce one of them.
4. Mark all the **composite**, **multivalued** and **derived** attributes and explain how you would represent them. Is `duration` an attribute of the relationship or is it deduced from something else?
5. Write **at least six constraints** that the diagram cannot express (overlaps, consistency between editions, capacity…).
6. Write five **questions for the client** about the ambiguous parts of the text and how your model would change depending on the answer.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `EDITION` is weak with respect to `FESTIVAL` (festival + year) and `STAGE` is weak with respect to `EDITION` (festival + year + number).
- [ ] The slot belongs to the edition or is general data; you have justified which of the two options you choose.
- [ ] The artist hierarchy is **total and disjoint**; the staff hierarchy is **partial and overlapping**.
- [ ] `access point` and `manager` are composite attributes; `genres` and `available days` are multivalued.
- [ ] The relationship between group and musician is N:M and carries `join_date` and `instrument`.
- [ ] The staff assignment has the shift as part of its identification.
- [ ] Ticket sales do not appear in the diagram.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}

> [!WARNING]
> - Identifying the edition with a global sequential number: the text says it is identified by festival and year.
> - Putting `stage` as text inside the performance: it has a capacity, an access point and assigned staff, so it is an entity.
> - Turning the ternary into three binaries and losing which artist plays on which stage in which slot.
> - Using `age` instead of `date_of_birth`, or `number_of_members` as data entered by hand instead of derived from the relationship with the musicians.
> - Forgetting that staff can be in two categories at the same time and declaring the hierarchy disjoint.

{{% /details %}}

#### Extension

The association wants a **volunteer waiting list** for each edition, and wants a volunteer to be able to recommend another. Is this a recursive relationship? What cardinality does it have, and what constraint do you need to prevent someone from recommending themselves?

{{< solucion id="ud02-013" title="Reference solution" />}}


---

## Practical 2.12 · Publishing house: works, translations and copyright

{{< practica num="2.12" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io" entrega="EER diagram + justification of hierarchies, recursive relationships and aggregation + constraints" >}}

#### Context

Valeria, the writer from the series *Valeria*, has founded her own independent publishing house. An independent publisher publishes novels, poetry and comics, translates works from other languages and compiles anthologies. At the moment it keeps its catalogue and contracts in loose text documents and has had problems because **nobody knew what percentage of the rights belonged to each person involved in a work**. They give you this summary of requirements.

#### Task

> **1. Works.** A **work** is the text itself, regardless of how it is published. Each work has an internal code, the title, the year of first publication and the original language. There are three kinds of works with their own data: **novels** (number of chapters and whether they belong to a saga, in which case the name of the saga and the volume are recorded), **poetry collections** (number of poems and predominant metre) and **comics** (number of pages and whether they are in colour or in black and white). There are popular-science and essay works that do not fit into any of the three kinds and only keep the common data. A work cannot be both a novel and a comic, even if it has an adaptation: the adaptation is a different work.
>
> **2. Relationships between works.** A work can be a **translation** of another work published by the house (the original). For the translation, its language, which is not the same as that of the original, and who translated it are of interest. An original work can have many translations, but a translation is a translation of only one original. In addition, the house publishes **anthologies**: works that bring together extracts or complete pieces from other works. In an anthology, the order in which each piece appears and the pages it takes up matter. A work can appear in several anthologies, and an anthology cannot include itself.
>
> **3. People and roles.** Those who take part in a work are people: authors, translators, illustrators and writers of prefaces. For each person the legal name, nationality, date of birth and, if they have died, the date of death are stored; also one or more **pen names** under which they have published. The **tax address** is kept broken down into street, number, postcode, town and country, because it is used to issue tax withholdings. A person can have different roles in different works (author of one, translator of another) and even more than one role in the same work. For each role, the **percentage of rights** they are entitled to on the work is recorded.
>
> **4. Contracts and representation.** Before a work is published, a rights assignment **contract** is signed for each person who takes part in it with a specific role: the signing date, the advance and the duration in years are stored. Some people have a **literary agent** who negotiates on their behalf; the agent has a name, agency and phone number, and can represent many people. The contract shows whether it was negotiated by an agent and who that was; contracts for people without an agent are signed directly.
>
> **5. Editions and print runs.** A work is published in one or more **editions**: each with its ISBN (which identifies it worldwide), format (hardback, paperback or e-book), number of pages and price. Each edition is printed in **print runs** numbered within the edition (first, second…), with the printing date, number of copies and printer. A print run makes no sense without its edition, and if an edition is withdrawn its print runs are withdrawn. E-books have no print runs.
>
> **6. Bookshops.** The publisher sends copies from each print run to bookshops (tax ID (CIF), name, address and phone number), recording the shipping date and the quantity. A bookshop can receive copies from the same print run several times. **Sales** to the public are handled by the distributor and are out of scope.

{{% details title="Tasks (open them after reading the brief)" %}}

1. Draw the EER diagram in Chen notation. Justify why the **work** and the **edition** are different entities.
2. Classify the hierarchy of works. What would change if the text said that "every work is a novel, a poetry collection or a comic"?
3. Represent the *translates* and *includes* relationships as **recursive** relationships on work: write their roles, cardinalities and attributes, and the integrity constraints they need.
4. Model people's participation in works as a **ternary** relationship (person, work, role) or as a binary one with the role as an entity. Compare the two options and choose one.
5. Represent the contract by means of an **aggregation** of the participation, and explain why a simple relationship between person and work is not enough.
6. Identify the weak entities and their identifiers. Why does the ISBN not make the edition a weak entity, whereas the print run is one?
7. Write at least five textual constraints and point out two pieces of data that are **derived**.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The hierarchy of works is **partial and disjoint**, with its own attributes in each subclass.
- [ ] *Translates* is a 1:N recursive relationship with the roles *original* and *translation*; *includes* is an N:M recursive relationship with `position` and `pages`.
- [ ] People's participation carries the percentage of rights and allows several roles for the same person in the same work.
- [ ] The contract is modelled as an aggregation of the participation, with the agent as an optional relationship.
- [ ] `PRINT_RUN` is a weak entity of `EDITION`; `EDITION` has its own identifier (ISBN).
- [ ] `pen_names` is multivalued, `tax address` is composite and "public domain" or "living" is derived from the dates.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}

> [!WARNING]
> - Merging work and edition into a single entity: the title, the author and the rights are repeated in every edition.
> - Putting `translator` as a text attribute in the work: it is a person with data and with a percentage of rights.
> - Modelling the anthology as a separate entity with a relationship to work: it is just another work, and its relationship with other works is recursive.
> - Putting the percentage of rights in the person or in the work: it belongs to the **participation** (person, work, role).
> - Making the agent an attribute of the contract: the agent is an entity with its own data and many representations.

{{% /details %}}

#### Extension

Some works are **co-authored**. Does anything change in the model? Now add that a person's rights to a work pass to their heirs when they die: what relationship do you need, and what problem arises with the dates?

{{< solucion id="ud02-014" title="Reference solution" />}}


---

## Practical 2.13 · Aircraft maintenance workshop: aircraft, work orders and certifications

{{< practica num="2.13" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io" entrega="EER diagram + data dictionary + regulatory constraints" >}}

#### Context

The workshop maintains the aircraft of the airline in *Berlín* (see exercise 31). An aircraft maintenance workshop works under strict regulations: **for every task it must be possible to prove who did it, with which certification and on which specific part**. The quality manager gives you the description of what the system must record. Some of the rules are written as "must" and others are mentioned in passing: **both are requirements**.

#### Task

> **1. Aircraft and models.** The workshop services aircraft from many companies. Each aircraft is identified by its registration and is of a **model** (for example, ATR 72-600), for which the manufacturer, the designation, the maintenance category and the flight hours between major overhauls are known. For the aircraft, the manufacturing date and the accumulated flight hours are stored; the hours are updated every time it comes into the workshop. There are three types: **aeroplanes** (number of engines and wingspan), **helicopters** (number of main rotor blades and whether they have a tail rotor) and other light aircraft that do not need specific data. An aircraft is always of a single type.
>
> **2. Owners.** At any given time each aircraft belongs to a natural or legal person, for whom a name or company name, a tax ID (NIF) and a **contact address** broken down into street, number, postcode, town and country are stored. Through sales and leasing an aircraft changes owner during its life, and the regulations require **the whole history** to be kept: who the owner was and from which date to which date. An owner can have many aircraft and an aircraft cannot have two owners at the same time.
>
> **3. Work orders.** Every time an aircraft comes into the workshop a **work order** is opened, numbered sequentially within each year (order 17 of 2026). The arrival date, the planned and actual departure dates, the type of check (A, B, C or D) and the customer's comments are stored. An order is broken down into **tasks** numbered within the order: each task has a description, the estimated hours and its status (pending, in progress or finished). Some tasks cannot start until others in the same order have finished, and those dependencies must be recorded. A task is not reused in another order: if the work is repeated, a new task is created.
>
> **4. Technical staff and certifications.** Technicians have an employee code, a name and a hiring date. To work on a specific model they need a **certification**, which is granted by **licence category** (B1 mechanical, B2 avionics or C certification) and has an expiry date. A technician can have several certifications: they can be B1 on the ATR 72 and B2 on the Airbus A320, or B1 and B2 at the same time on the same model. For the same model and the same category there is only one certification per technician. Each task is carried out by one or more technicians; the actual hours each one spends and the date on which they sign off their part are recorded. Only technicians with category C can **certify** that a whole order is compliant.
>
> **5. Store and parts.** The store manages parts identified by their part number, with the description, the unit of measure and the minimum stock. There are two kinds of parts: **consumables** (screws, gaskets, oils), for which only the quantity in stock is tracked, and **rotables** (engines, landing gear), which have their own serial number, accumulated hours and a maximum service life. Parts are of one of the two kinds, never both. Each part is bought from one or more suppliers, with a price per supplier and a delivery time; a supplier can supply many parts.
>
> **6. Use of parts.** A task consumes parts (a quantity for consumables) or installs and removes specific rotables on an aircraft. For each installation the fitting date is stored and, when it is removed, the removal date; a rotable cannot be installed on two aircraft at the same time, but over its life it goes through several. The workshop needs to be able to answer "which rotables did aircraft EC-XYZ have on 3 March?" and "which aircraft has this engine been installed on?".
>
> **7. Out of scope.** Customer invoicing and the technicians' payroll are handled in other programs.

{{% details title="Tasks (open them after reading the brief)" %}}

1. Identify the entities, indicate the **weak** ones with their full identifier and draw the order → task chain. Why does the registration identify the aircraft, but the order number does not identify the order?
2. Classify the two hierarchies (aircraft and parts) and justify each classification with a sentence from the text.
3. Model the certification as a **ternary** technician–model–category relationship and work out the cardinalities. Why is a technician–model binary not enough?
4. Model the ownership history, the rotable installation history and the dependency between tasks. In each case, state which attribute allows the same pair of entities to be repeated.
5. Decide how to represent the **certification** of an order and which constraint requires the technician to be category C.
6. Write at least seven integrity constraints that the diagram cannot capture.
7. List three workshop queries that your diagram must be able to answer, and trace the path of relationships each one would use.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `WORK_ORDER` is identified by (year, number) and `TASK` by (year, order number, task number).
- [ ] The aircraft hierarchy is **partial and disjoint**; the parts hierarchy is **total and disjoint**.
- [ ] The certification is a ternary with the expiry date as an attribute.
- [ ] The ownership history and the installation history have a start date as part of their identification.
- [ ] The dependency between tasks is an N:M recursive relationship without attributes.
- [ ] The task–technician relationship is N:M with `actual_hours` and `sign_off_date`.
- [ ] `contact address` appears as a composite attribute.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}

> [!WARNING]
> - Storing the owner as an attribute of the aircraft: the history required by the regulations is lost.
> - Identifying the task only by its number within the order, without inheriting the identification of the order.
> - Confusing `rotable` (with a serial number and history) with `consumable` (quantity only) and putting the accumulated hours on all parts.
> - Solving the certification with two binaries (technician–model and technician–category): you cannot tell which category they hold on which model.
> - Giving the dependent tasks a 1:N relationship: a task can wait for several tasks and be a prerequisite for several.

{{% /details %}}

#### Extension

The aviation authority requires every **order certification** to be signed by a category C technician, with the date and a unique certificate number. Model the certification and decide whether it is an entity, a relationship with attributes or an aggregation. Then add the possibility of a certification being **cancelled** and replaced by another.

{{< solucion id="ud02-015" title="Reference solution" />}}


---

## Practical 2.14 · Homeowners' association: properties, meetings and votes

{{< practica num="2.14" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io" entrega="EER diagram + justification of the chain of weak entities and of the ternary + legal constraints" >}}

#### Context

Residents' meetings? Ask *La que se avecina*: the Montepinar community lives on votes. A property manager runs dozens of homeowners' associations with spreadsheets and paper. He wants a system that tells him **who owns what at any given time, what was voted on at each meeting and who owes money**. This is the client's description. As usual, it mixes legal rules with the firm's own habits, and not all of them carry the same weight.

#### Task

> **1. Associations and properties.** The manager runs several associations. Each association has a tax ID (CIF), a name, an address (street, number, postcode and town) and a bank account into which the fees are paid. An association is made up of one or more **entrances** (portales), numbered within the association (entrance 1, entrance 2…), and each entrance contains **properties** identified by their floor and letter within the entrance (3rd B). "3rd B in entrance 1" of one association has nothing to do with "3rd B in entrance 1" of another.
>
> **2. Types of property.** Every property has its floor area in square metres and an **ownership share coefficient** (the percentage it bears of the expenses and of the votes); the coefficients of an association always add up to 100 %. Properties are homes (number of bedrooms and whether they have a terrace), commercial premises (business carried out and licence number) or garage spaces (space number and basement level). A property is always of a single type. Some garage spaces are **linked** to a specific home and are transferred with it; a garage space can only be linked to a home in the same association, and a home can have several linked garage spaces.
>
> **3. Owners.** Owners can be natural persons (ID number (DNI), first name and surname) or legal persons (tax ID (CIF), company name and a contact person, with their name and phone number). Both types share a phone number and a notification email. A property can belong to several people at the same time, each with their **ownership percentage** (50 % each if two siblings buy it). Ownership changes through sales and inheritances, and the **history** must be kept: who owned which property, with what percentage and between which dates. If the end date is not known, the owner is still the owner.
>
> **4. Meetings.** Each association holds meetings, ordinary or extraordinary, numbered by year within the association (meeting 2 of 2026). For each meeting the date, the place, whether it was held at the first or second call and the minutes (a long text) are stored. Each meeting has an **agenda** made up of items numbered within the meeting; each item has a title, a description and the result of the vote (approved, rejected or no vote). Items do not exist outside their meeting.
>
> **5. Attendance, proxies and voting.** Owners attend each meeting either in person or **represented** by another owner of the same association to whom they have given their proxy; for each attendee it is recorded whether they were present or represented. An owner can give their proxy for a specific meeting to another owner, who in turn can collect several proxies, but nobody can give a proxy to themselves or pass on a vote they have already received by proxy. When an item is put to the vote, each owner who is present or represented votes **for, against or abstains**, and the vote counts with the property's coefficient. The aim is to know how each owner voted on each item.
>
> **6. Fees, special levies and receipts.** Each property pays a monthly service charge proportional to its coefficient. In addition, the meeting can approve **special levies** (for building work, for example) in an agenda item; the levy is shared out among the properties according to their coefficient and has a total amount, a description and payment dates. All charges are issued as **receipts** in the name of the current owner of the property, numbered within each property; a receipt records the description, the amount, the issue date and, when it is paid, the payment date. A receipt is in arrears if thirty days pass from issue without it being paid.
>
> **7. Out of scope.** The association's general accounts, maintenance incidents and contracts with suppliers will be dealt with in a later phase.

{{% details title="Tasks (open them after reading the brief)" %}}

1. Draw the **chain of weak entities** association → entrance → property and write the full identifier of each one. Explain why a global property code cannot be used without losing information.
2. Classify the property hierarchy and the owner hierarchy. Justify each classification with a sentence from the text and decide which attributes go at each level.
3. Model the link between garage spaces and homes. Is it a recursive relationship? What cardinality does it have from each side?
4. Model **ownership with history** (property, owner, percentage, dates) and justify which attribute is part of the identifier.
5. Model the **proxy vote** as a **ternary** relationship (owner giving the proxy, representative owner, meeting). Work out its cardinalities and write the three constraints from section 5.
6. Model the vote on each item and explain why the coefficient is **not** an attribute of the vote.
7. Identify the composite, derived and multivalued attributes (if there are any) and explain what you would need to ask the client in order to decide.
8. Write at least eight constraints, distinguishing **legal** ones from **business** ones.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `ENTRANCE` is weak with respect to `ASSOCIATION`; `PROPERTY` is weak with respect to `ENTRANCE`; `MEETING` is weak with respect to `ASSOCIATION`; `ITEM` is weak with respect to `MEETING`; `RECEIPT` is weak with respect to `PROPERTY`.
- [ ] The property hierarchy is **total and disjoint**; the owner hierarchy is **total and disjoint**, with different attributes in each subclass.
- [ ] The garage–home link is a 1:N relationship from the home and optional on the garage side.
- [ ] Ownership is an N:M between property and owner with `percentage` and `start_date` as part of the identifier.
- [ ] The proxy is a ternary with two different roles for the same entity `OWNER`.
- [ ] The vote is an N:M between owner and item, with the way they voted as an attribute.
- [ ] "In arrears" has been declared as a derived attribute.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}

> [!WARNING]
> - Using a global property code and losing the entrance–floor–letter structure that the manager uses.
> - Putting `owner` as an attribute of the property: the split of percentages and the history are lost.
> - Modelling the proxy as a binary relationship between owners, without the meeting: the same owner can give their proxy to one owner or another depending on the meeting.
> - Storing the coefficient in the vote: it is property data, and the owner may have several properties.
> - Storing the result of the vote as free text, or counting it by hand, instead of deriving it from the votes (approved if the votes for outweigh the votes against).

{{% /details %}}

#### Extension

An association can have **sub-associations** (for example, a garage shared by several entrances with its own fees). Decide whether to model it as a recursive relationship on `ASSOCIATION` or as a new entity, and explain what happens to the coefficients.

{{< solucion id="ud02-016" title="Reference solution" />}}


---

## EduGest project · UD02: conceptual model

{{< practica num="EduGest-2" tipo="Proyecto" duracion="Cross-unit work (2 weeks)" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or Oracle SQL Developer Data Modeler" entrega="edugest/docs/02-modelo-er.md + diagram" >}}

#### Objective

Build the complete conceptual model of the cross-unit project.

#### Task

Read the [interview with the head of studies](/guia/proyecto-edugest#1-requirements-interview-with-the-head-of-studies) the way an analyst would: the entities are not listed there, and some details are only mentioned in passing. The [guided case in the theory](/ud02-modelo-er/ud02-teoria) solves part of it.


{{% details title="Tasks (open them after reading the brief)" %}}

1. The **E/R diagram** with all the entities, relationships, cardinalities, attributes and identifiers. Complete it until it covers everything the interview describes.
2. The **data dictionary** (entity, attribute, description, domain, mandatory, identifier).
3. The **semantic assumptions**.
4. The **textual constraints**: at least five rules that the diagram cannot represent.
5. A list of **questions you would ask the head of studies** because the interview does not answer them.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] The *is head of* relationship between `TEACHER` and `DEPARTMENT` is different from *belongs to*.
- [ ] *Teaches* links teacher, module and group, and includes the academic year. You justify whether it is ternary.
- [ ] Absences depend on the enrolment, not just on the student.
- [ ] All the doubtful decisions are in the list of assumptions.
{{% /comprobacion %}}

{{% /details %}}


> [!IMPORTANT]
> Do not look at the project's reference solution yet. Your design will be reviewed in class and you will use it in UD03. The differences from the reference will be discussed in UD04.

---

## Exercise bank

35 exercises to practise conceptual design, **ordered from easiest to hardest** in five blocks. Each exercise has the same format as the practicals: context and brief visible, and **objective, tasks, check, common mistakes and solution collapsed** (drawn with the EER notation we use in class). The briefs are written without highlighting the entities: recognising them is part of the exercise.

| Block | Exercises | What it introduces | Required in addition to the diagram |
|---|---|---|---|
| Fundamentals ●○○ | 1-5 | Entities, attributes, identifiers, 1:N and N:M relationships, relationship attributes and a first recursive relationship. | Diagram and assumptions |
| Intermediate ●●○ | 6-15 | 1:1 relationships, N:M recursive relationships, weak entities, composite, multivalued and derived attributes, and several relationships between the same entities. | Justify decisions and write textual constraints |
| Intermediate: integration ●●○ | 16-23 | Ternary relationships, aggregation, two relationships between the same entities, bills of materials, specific maximum cardinalities and a first generalisation. | Classify hierarchies, compare ternary and aggregation, partial data dictionary |
| Intermediate: EER ●●○ | 24-30 | Several specialisations in the same model, chains of weak entities, ternaries with attributes and complete integration cases. | Data dictionary, constraints and planned tables |
| Consolidation ●●● | 31-35 | Long cases that combine chains of weak entities, ternaries, aggregation, recursive relationships and specialisations. | Diagram, data dictionary, constraints and planned tables |

{{< figura src="en/ud02/chen-eer-leyenda.svg" alt="Key to the E/R notation used in these notes: diamond split into two halves (black if the maximum is N, white if it is 1), (min, max) pairs next to each entity, ternary as a split triangle, dependent entity with a double rectangle and an E or ID label, types of attributes, specialisation with a triangle and an arc, and aggregation with a box" caption="Key to the E/R notation used in the solutions" >}}

> [!IMPORTANT]
> **Chen notation in these notes.** Entities are rectangles and relationships are diamonds split into two halves: the half facing an entity is **black** if its maximum cardinality is N and **white** if it is 1 (white diamond, 1:1; black, N:M; half and half, 1:N). The (min, max) pair is written next to each entity. A ternary relationship is a **triangle split into four**, with each corner shaded in the same way. An entity that depends on another has a **double rectangle** and, next to the relationship, the label **E** (existence dependency) or **ID** (identification dependency). Specialisations are drawn with a **triangle**: an **arc** across the lines of the subclasses shows that it is disjoint, and the label (T/P, D/O) gives the coverage and the overlap. Aggregation is a **box** around the aggregated relationship.

> [!IMPORTANT]
> **Cardinality convention.** The (min, max) pair written **next to an entity** shows how many instances of **that** entity one instance of the other entity is related to. It is the same convention as in the [theory](/ud02-modelo-er/ud02-teoria). In a ternary relationship, the pair next to an entity counts how many instances of it correspond to each pair of the other two.

> [!TIP]
> **How to work on an exercise.** Apply the method above, draw on paper or in draw.io, go through the checklist and only then open the solution. If your diagram is different, that does not mean it is wrong: compare the **assumptions**. Two different designs are valid if they respond in the same way to the rules in the brief.

> [!NOTE]
> Attributes are written in `snake_case` so that they can be used as column names in [UD03](/ud03-modelo-relacional/ud03-teoria). A solid underline marks the identifier, a dashed underline the discriminator of a weak entity (or the attribute that allows the same combination of entities to be repeated in a relationship, such as the date of a fine) and a dotted underline an alternative key. Double ovals are multivalued, dashed ovals are derived and those hanging from another oval are composite. An entity that depends only in existence has an **E** and keeps its own identifier; one that is weak by identification has **ID**.


---

## Block 1 · Fundamentals

Entities, attributes, identifiers, 1:N and N:M relationships, relationship attributes and a first recursive relationship.

### Exercise 1 · *Élite* merchandising: customers, products and suppliers

{{< practica num="1" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA6: a, d, e" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Identify entities, attributes and identifiers and distinguish a 1:N relationship from an N:M one.

{{% /details %}}

#### Context

The official distributor of *Élite* merchandise wants to computerise its sales and its purchases from suppliers.

#### Task

> We are the official distributor of *Élite* merchandise (Las Encinas hoodies, wristbands, mugs…) and we sell to individuals. When someone buys from us we write down who they are: their ID number (DNI), their first name and surname, the address we send the order to and their date of birth, because we give them a discount on their birthday. The same person buys different things from us over the year and, naturally, each item ends up in the homes of many customers.
>
> In the catalogue each item has its code, its name and its unit price. We don't make anything: each item is always supplied by the same supplier and we don't switch it from one to another, although one supplier provides us with many items. For the supplier we need the tax ID (NIF), the name it trades under and its address, so we can send it restocking orders. The delivery van is not part of this; we manage it separately.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation: entities, attributes, keys and relationships with their (min, max) cardinality.
2. Explain in one sentence why *buys* is N:M and *supplies* is 1:N.
3. Write down your assumptions about the **minimum** cardinalities, which the brief does not state.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There are three entities and two relationships, each with its own diamond.
- [ ] The maximum is 1 next to `SUPPLIER` (each product has only one supplier) and N next to `PRODUCT`.
- [ ] Each entity has its identifier underlined.
- [ ] You have written at least two assumptions.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Drawing *buys* as 1:N because "a customer buys products". Always ask the question in **both directions**.
> - Putting the supplier's NIF as an attribute of `PRODUCT`. You would repeat the supplier's data in every product.

{{% /details %}}

#### Extension

The company wants to store the **date** and the **quantity** of each purchase. Where do you put those attributes? What problem arises if a customer buys the same product on two different days?

{{< solucion id="ud02-017" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 2 · Films on streaming: from the TV set to the cinema

{{< practica num="2" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA6: a, d, e" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Turn the data that people search by (actor, genre) into entities and discover that a fact ("having watched") is a relationship, not a Boolean attribute.

{{% /details %}}

#### Context

An on-demand film platform wants to recommend films and tell customers what they have already watched.

#### Task

> The actors from *Élite* and *La casa de papel* are making the jump to cinema, and a streaming platform wants to organise its films so it can recommend them to its audience.
>
> Some friends are setting up an online film platform and want the database before they write the application. To sign up, the customer gives us their tax ID (NIF), first name and surname, an email address and their address; in addition, each customer has a balance in their account that they use to pay for rentals.
>
> The important thing is the catalogue. Each film has its title, the year it was released and its running time, and we identify it internally with a code. People find it by its title, but also by genre (each film has one: comedy, drama, horror…) and by the actors in it; for actors we store a code, their full name and where they are from.
>
> When someone opens a film, we want the application to warn them that they have already watched it. To do that we have to remember what each person has watched, on which day they watched it and the score they gave it, from 1 to 5.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Explain why `ACTOR` and `GENRE` are entities and not attributes of `FILM`.
3. Is a `watched (yes/no)` attribute needed? Explain your answer.
4. Write down the assumptions.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There are four entities: `CUSTOMER`, `FILM`, `ACTOR` and `GENRE`.
- [ ] *Watches* is N:M and carries `watch_date` and `rating`.
- [ ] *Acts in* is N:M and *belongs to* is 1:N.
- [ ] There is no Boolean "watched" attribute.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Adding `watched (yes/no)` to the relationship: if the customer–film pair exists, they have watched it; if it does not exist, they have not. The Boolean is redundant.
> - Storing `actor` and `genre` as attributes of `FILM`: a film has several actors, and searching by them would mean going through free text.
> - Putting the `balance` in a separate entity: it is data about each customer.

{{% /details %}}

#### Extension

A film can belong to **several genres** (romantic comedy, psychological horror…). What changes in the *belongs to* relationship? And in the colour of the diamond?

{{< solucion id="ud02-018" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 3 · Traffic fines in Montepinar

{{< practica num="3" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA6: a, d, e" sgbd="draw.io or paper" entrega="EER diagram + justification" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Decide whether a repeatable event (the fine) is modelled as a relationship with attributes or as an entity.

{{% /details %}}

#### Context

Montepinar town council (the one in *La que se avecina*) wants to manage traffic offences and the fines that go with them.

#### Task

> Montepinar town council, the one in *La que se avecina*, wants to keep track of the neighbourhood's traffic fines, starting with the ones from Coque's garage. The first thing is to know which cars we are talking about: for each one the registration number, whether it is a car, a motorbike or a van, the make and the model are recorded. Each vehicle has an owner registered in the municipality, who must be reachable by post at home and who is identified by their ID number (DNI) and full name; a resident can have several cars.
>
> The local police do not make up the offences: there is an official list in which each one has its code, a text that describes it and the amount that has to be paid for it. Every time a car commits one of them a fine is issued, recording the day it was issued and the day it was paid (if it ever is). A car can build up fines over years, even for the same thing, and an offence on the list is committed by many people.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Is the fine a **relationship** or an **entity**? Reason through both options and choose one.
3. A vehicle can commit **the same offence** twice. Which attribute has to be part of the identification of the fine?
4. Write down the assumptions.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There are three entities: `OWNER`, `VEHICLE` and `OFFENCE`.
- [ ] `amount` is in `OFFENCE`, not in the fine (it belongs to the catalogue).
- [ ] You have dealt with the same offence being repeated on the same vehicle.
- [ ] `payment_date` can be empty and you have noted it.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Storing the amount in the fine **and** in the offence: if the catalogue changes, which amount is the right one?
> - Modelling the fine as an attribute of `VEHICLE`. A vehicle has many fines.

{{% /details %}}

#### Extension

A fine can be **appealed** several times (date of the appeal and decision). Is a relationship with attributes still appropriate? Explain why the fine would become an entity.

{{< solucion id="ud02-019" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 4 · *Alta mar*: captains, containers, ports and ships

{{< practica num="4" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA6: a, d, e" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Chain several 1:N relationships and model a history by means of an N:M relationship with its own attributes.

{{% /details %}}

#### Context

The shipping company in *Alta mar* needs to manage its fleet and the goods it carries.

#### Task

> The shipping company that owns the ocean liner Bonanza, the one in *Alta mar*, asks us to sort out its paperwork, because on the last voyage two containers were lost and nobody knows whose they were. They work with captains, for whom they need to know the ID number (DNI), their name, a phone number, where they live (address and town) and how much they are paid. Each captain is in charge of carrying many containers, but each container is always carried by a single captain.
>
> Containers have a code painted on the side and a description of what travels inside; the addresses of the sender and the recipient are also recorded. Every container has a single destination port, and containers of all kinds can arrive at a port (with its code and its name).
>
> Ships have a registration number, a name, their engine power and the shipyard where they were built. It is not unusual for the same captain to command different ships at different times, or for a ship to pass through the hands of several captains: what they want is to be able to know from which day to which day each captain commanded each ship.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. State which relationships are 1:N and which one is N:M, and justify it with the questions in both directions.
3. Decide where `start_date` and `end_date` go, and explain why they cannot be attributes of `CAPTAIN` or of `SHIP`.
4. Write down the assumptions.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There are four entities and three relationships.
- [ ] The dates are in the *commands* relationship, not in the entities.
- [ ] You have thought about what happens if the **same** captain commands the **same** ship in two different periods.
- [ ] `sender_address` and `recipient_address` are in `CONTAINER`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Putting `start_date` in `SHIP`: a ship has many captains and could only store one date.
> - Linking `CAPTAIN` directly to `PORT`. The port is deduced from the container.

{{% /details %}}

{{% details title="Hint: history of an N:M relationship" %}}
If the same captain can command the same ship again, the (captain, ship) pair is **not enough** to distinguish each period. The `start_date` must be part of the identification. In the diagram it is marked with a dashed underline.
{{% /details %}}

#### Extension

The shipping company wants to know which **ship** each container travels on. How does the model change? Is the relationship between captain and container still needed?

{{< solucion id="ud02-020" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 5 · Kinship and parentage: the Alcántara family

{{< practica num="5" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA6: d, h" sgbd="draw.io or paper" entrega="EER diagram + analysis of the brief" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a **recursive** relationship with roles, detect an impossible minimum cardinality and set a specific maximum (2).

{{% /details %}}

#### Context

Fans of *Cuéntame cómo pasó* want to record who is whose parent in the Alcántara family and the people around them.

#### Task

> We want to record the family relationships between the characters in *Cuéntame cómo pasó*, from grandfather Herminio to the Alcántara grandchildren. For each person we store the ID number (DNI), name, home address and a contact phone number. What really matters is whose child each person is: some people have had several children and others none, but nobody can appear in the register unless we know who their father or mother is.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram with a **recursive relationship** and the **roles** (parent, child).
2. Write the (min, max) cardinalities of each role. What is the maximum number of parents a person can have?
3. Consider whether the minimum required by the brief ("compulsorily") can be kept in a real database, and propose a workable one.
4. Shade each half of the diamond according to the maximum on its side (black if it is N, white if it is 1) and explain what it means that both are greater than 1.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] There is only one entity and the relationship leaves it and comes back to it.
- [ ] Both ends of the relationship have a **role**.
- [ ] The maximum of the *parent* role is **2** (father and mother), not 1 or N.
- [ ] You have detected the problem of people with no recorded ancestors, and the minimum of the *parent* role is 0.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Creating two entities `PARENT` and `CHILD`. Both are `PERSON`, and a person can be a parent and a child at the same time.
> - Putting (1,1) on the parent role: it would only allow one of the two parents to be recorded and, in addition, it would force every person to have one recorded.
> - Leaving one half of the diamond white: both maximums (2 and N) are greater than 1, so there is no "1" side (it is an N:M relationship).

{{% /details %}}

{{% details title="Hint: who is the first ancestor?" %}}
If every person must have a recorded parent and the database is finite, the chain of ancestors would have to close in a cycle. That is impossible. The minimum of the *parent* role has to be 0.
{{% /details %}}

#### Extension

You want to distinguish **biological** parentage from **adoptive** parentage and record the adoption date. Where do you put those attributes? Is 2 still the maximum of the *parent* role?

{{< solucion id="ud02-021" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---


---

## Block 2 · Intermediate

1:1 relationships, N:M recursive relationships, weak entities, composite, multivalued and derived attributes, and several relationships between the same entities.

### Exercise 6 · Zurbarán secondary school: modules, enrolments, class representatives and lockers

{{< practica num="6" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + textual constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Distinguish an optional 1:1 relationship, an N:M recursive relationship and a 1:N recursive relationship in the same model.

{{% /details %}}

#### Context

Zurbarán secondary school (the one in *Física o Química*) is designing its teaching database.

#### Task

> Zurbarán secondary school, the one in *Física o Química*, needs to sort out its academic structure before the inspectors arrive. The teachers are registered with their ID number (DNI), name, address and phone number. Each teacher can teach several modules, but each module (which has a code and a name) is taught by only one person.
>
> There are dependencies between modules: to take some of them you have to have passed others first, and some modules are required for several others. For students, the student record number, first name and surname, date of birth and the year they are in are recorded. A student can enrol in just one module or in several, and the day they enrolled is always recorded.
>
> Students in the same year form a group and, within the group, classmates choose one person to speak on their behalf. In addition, anyone who asks for one is given a locker (with its number and its size in metres); a locker belongs to only one person and nobody can have more than one.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Model the class representative **without creating a new entity**. What type of relationship do you need? Write its roles.
3. Work out the cardinalities of the relationship with the locker and explain why the minimum is 0 on both sides.
4. Write at least **two constraints** that the diagram cannot express.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] *Is a prerequisite of* is an N:M **recursive** relationship on `MODULE` with two roles.
- [ ] *Is the representative of* is a 1:N **recursive** relationship on `STUDENT`.
- [ ] The student–locker relationship is 1:1 with (0,1) on both sides: both maximums are 1 (1:1 relationship).
- [ ] `enrolment_date` is in the *enrols in* relationship, not in `STUDENT`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Using an `is_representative` attribute in `STUDENT`: it does not say whom they represent, nor does it guarantee a single representative per group.
> - Drawing *is a prerequisite of* as 1:N. A module can have several prerequisites and be a prerequisite of several.
> - Putting the enrolment date in `STUDENT`: a student enrols in several modules, perhaps on different dates.

{{% /details %}}

{{% details title="Hint: the class representative is also a student" %}}
When an entity is related to itself, a **recursive relationship** is used. A student (role *representative*) represents many students (role *represented*), and each student has at most one representative.
{{% /details %}}

#### Extension

The school decides to store **groups** as an entity (code, year, classroom). Redesign the class representative part: which relationships appear between `STUDENT` and `STUDENT_GROUP`? Why can they not be merged into one?

{{< solucion id="ud02-022" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 7 · A&E for *Los hombres de Paco*: patients, admissions and doctors

{{< practica num="7" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Recognise a **weak entity** and its identification dependency, together with a composite attribute.

{{% /details %}}

#### Context

The hospital that treats the police officers from *Los hombres de Paco* wants to keep track of its patients' admissions and the doctors who look after them.

#### Task

> The officers from *Los hombres de Paco* end up in A&E so often that the hospital wants to computerise how admissions are managed. Patients are identified by a code, and their first name, surname, phone number, date of birth and home address are recorded, with the street, town, province and postcode stored separately because letters are later sent out by district. For doctors, the code, first name, surname, a phone number and the specialty are collected.
>
> Every time a patient is admitted they are assigned a room and a bed, and the admission day is recorded. Each patient has their own medical history, so their admissions are numbered 1, 2, 3… and, naturally, an admission makes no sense if you do not know whose it is. Every admission is the responsibility of a single doctor, who can handle many at the same time.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram with the weak entity, the identifying relationship and the composite attribute.
2. Write the **full identifier** of `ADMISSION` and explain why the admission number is not enough.
3. Write down the assumptions.
4. Write a constraint that the diagram cannot express.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `ADMISSION` is a weak entity (double rectangle) and depends on `PATIENT` for identification (double rectangle and ID label on the identifying relationship).
- [ ] The admission number is a discriminator (dashed underline).
- [ ] `address` is a composite attribute.
- [ ] *Treats* is 1:N between `DOCTOR` and `ADMISSION`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Using the admission number as the key: every patient has an admission 1.
> - Linking `DOCTOR` to `PATIENT`. Who treats each admission may change from one to the next.

{{% /details %}}

#### Extension

An admission can be handled by **several doctors** who take turns. How does *treats* change? Which attribute would have to be stored in the relationship?

{{< solucion id="ud02-023" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 8 · The vet at Desengaño 21: vaccination schedule

{{< practica num="8" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Separate the data that is **calculated** (age, next vaccination) from the data that is stored, and avoid redundant relationships.

{{% /details %}}

#### Context

The veterinary clinic in *Aquí no hay quien viva* wants to remind residents about their animals' pending vaccinations.

#### Task

> The veterinary clinic used by the residents of *Aquí no hay quien viva* (the one at number 21, Desengaño Street) is tired of people missing their vaccination dates and wants to remind owners itself. Owners are clients for whom the ID number (DNI), full name, address, phone number and email are stored; a client usually brings more than one animal.
>
> For each animal there is a record with a code, its name, whether it is a dog, a cat or something else, the breed and its date of birth. Its age must also appear on screen. Animals are vaccinated with products from the clinic's catalogue, which have a code, a name and how many days apart they have to be repeated. When one is given, the day is written down; from that, and from the last time, you know when the next one is due.
>
> The reminders sent to clients are numbered and show the date they were sent, which vaccination is pending and when the animal was expected. Finally, the vet records each visit by the animal with its date, what type it was (vaccination, consultation…) and any comments.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Mark the **derived** attributes and explain which data they are obtained from.
3. Should `REMINDER` be linked directly to `CLIENT`? Explain your answer.
4. Decide whether `VISIT` is a weak entity and write its full identifier.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `age` and `next_date` are derived (dashed oval).
- [ ] *Is vaccinated with* is N:M between `ANIMAL` and `VACCINE`, and the date allows the same vaccine to be repeated.
- [ ] `REMINDER` is linked to `ANIMAL` and to `VACCINE`, not to `CLIENT`.
- [ ] `VISIT` is weak with respect to `ANIMAL` (double rectangle and ID label on the identifying relationship).
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Storing the age: it changes every day. It is calculated from the date of birth.
> - Storing "type of pending vaccine" as text in the reminder: it must be a relationship with `VACCINE`.
> - Linking the reminder to the client **and** to the animal: the owner is obtained from the animal, and the two relationships could contradict each other.

{{% /details %}}

#### Extension

Some vaccines are given **during a visit**. How would you link giving the vaccine to the visit? What problem arises if a visit includes two vaccines?

{{< solucion id="ud02-024" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 9 · *Velvet* online: orders, lines and categories

{{< practica num="9" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + derived attributes" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine a weak entity, a recursive relationship and multivalued, composite and derived attributes in an e-commerce case.

{{% /details %}}

#### Context

Galerías Velvet (the store in *Velvet*) wants to replace its spreadsheet for online clothing sales with a database.

#### Task

> Galerías Velvet, the store in the series *Velvet*, is finally opening its online shop. When someone registers they give us an email address (two accounts with the same one are not allowed), their first name and surname, their billing address (street, postcode and city) and all the phone numbers they want to leave us.
>
> The catalogue has a code for each item, a name, a description, the price and how many units are left. Each item is shown in one category, and categories are nested: inside "Clothing" there is "T-shirts", and inside "T-shirts" there could be others.
>
> A customer places orders, and each order has its number, the date, a status and a total amount obtained by adding up its parts. An order is made up of several lines numbered within it (1, 2…); each line has an item, how many are ordered and the price they were selling at that day, even if the catalogue price changes tomorrow.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify each attribute: simple, composite, multivalued or derived.
3. Explain why `unit_price` is in the line and not only in `PRODUCT`.
4. Write two constraints that the diagram does not capture (for example, about stock).

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `ORDER_LINE` is a weak entity of `ORDERS`.
- [ ] `phone` is multivalued and `address` is composite.
- [ ] `total_amount` is a derived attribute.
- [ ] The relationship between categories is recursive, with the roles *category* and *subcategory*.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Storing `total_amount` as a normal attribute: it gets out of sync if a line changes.
> - Always getting the line price from `PRODUCT`: old orders would change their amount when the price goes up.

{{% /details %}}

#### Extension

A product can belong to **several categories** at the same time. Does the cardinality change? Which table will appear when moving to the relational model?

{{< solucion id="ud02-025" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 10 · Recio Motors: sales, services and mechanics

{{< practica num="10" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine a weak entity with a recursive supervision relationship and decide how to store the work done in a service.

{{% /details %}}

#### Context

Recio Motors (the car dealership in *La que se avecina*) manages car sales and the services carried out in its workshop.

#### Task

> Antonio Recio, from *La que se avecina*, has opened a car dealership ("Recio Motors, quality cars!") and wants to keep track of his sales and his workshop. For each car, the registration number, make, model, colour and selling price are recorded. Buyers are people identified internally by a code, who are asked for their tax ID (NIF) and for whom the name, address, city and phone number are stored. A person can buy several cars, but each car is sold to only one person.
>
> After the sale, the cars go through the workshop. A car's services are numbered in the order in which they were done (the first, the second…), and each one records whether the filter, the oil or the brakes were changed, and any other work. It is always done by a single mechanic, for whom we have the employee code, ID number (DNI), name, phone number and address; a mechanic does a great many services. In the workshop there is a supervisor among the mechanics who hands out the work to the others.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram with the weak entity and the recursive relationship.
2. Decide how to store the work done in the service (Booleans or a multivalued attribute) and justify your choice.
3. The customer has an **internal code** and a **NIF**. Which one do you choose as the identifier? What role does the other one play, and how is it marked in the diagram?
4. Write down the assumptions and a textual constraint.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `SERVICE` is weak with respect to `CAR` and its discriminator is the service number.
- [ ] The supervisor is modelled with a **recursive** relationship on `MECHANIC`.
- [ ] You have indicated which key is the candidate key and which is the alternative key in `CUSTOMER`.
- [ ] A newly manufactured car that has not yet been sold is possible in your model.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Creating a separate `SUPERVISOR` entity. A supervisor is a mechanic.
> - Giving the car an artificial identifier and forgetting that the registration number already identifies it.

{{% /details %}}

#### Extension

The workshop wants to store **which parts** were changed in each service and how many. Which entity and which relationship do you add? Which attribute does the relationship carry?

{{< solucion id="ud02-026" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 11 · *El pueblo*: provinces, towns and rooms

{{< practica num="11" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + full identifiers" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Chain two entities that are weak by identification and model a repeatable stay with dates.

{{% /details %}}

#### Context

A rural tourism booking centre, inspired by the series *El pueblo*, wants to manage the accommodation it offers.

#### Task

> After the success of the series *El pueblo*, a rural tourism association wants to launch a website for fans who dream of spending the weekend in a village straight out of a TV series. To organise the information they start with the territory: for each province they have the name, the area and the total population; within provinces there are towns, with their name and their number of inhabitants. Be careful: in Spain there are many towns called "Villanueva", so a town's name only distinguishes it within its province.
>
> In each town there are holiday cottages, and each cottage belongs to only one town. A cottage is advertised with a name that is never repeated, says where it is and states whether it serves breakfast. Inside, each cottage has rooms numbered within the cottage itself (1, 2…), with a description and the price of one night.
>
> Guests give their ID number (DNI), their name, their address and a phone number. Each stay is recorded with the day they check in and the day they leave, and the same guest can come back and sleep in the same room another year.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the **full identifier** of `TOWN` and of `ROOM`.
3. Which attribute allows a customer to stay in the same room again? Mark it on the diagram.
4. Write down the assumptions.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `TOWN` is weak with respect to `PROVINCE` and `ROOM` is weak with respect to `COTTAGE` (double rectangle and ID label on the identifying relationship).
- [ ] *Is in* (cottage–town) is 1:N and is **not** identifying: the cottage name is already unique.
- [ ] *Stays in* is N:M and `check_in_date` is part of the identification.
- [ ] `breakfast` is an attribute of `COTTAGE`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Giving `TOWN` its name as the key: two provinces can have a town with the same name.
> - Linking the customer to the cottage instead of to the room: you lose which room they stayed in.
> - Identifying the stay only by (customer, room): it prevents anyone from staying twice in the same room.

{{% /details %}}

#### Extension

Variant: as well as renting, we want to know which **people live** in each house (each person lives in only one) and which people **own** it (a house can have several owners, and the purchase date is stored). Houses now have their own identifier and **cannot exist without their town** (existence dependency, label E). Draw the diagram for this variant.

{{< solucion id="ud02-027" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 12 · *El Ministerio del Tiempo*: projects, tasks and developers

{{< practica num="12" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a dependency hierarchy (client → project → task) with an N:M relationship with attributes and a recursive relationship.

{{% /details %}}

#### Context

The technology consultancy of *El Ministerio del Tiempo* wants to keep track of its projects and of its team's hours.

#### Task

> The software consultancy that develops the applications for *El Ministerio del Tiempo* manages its projects from a spreadsheet that can no longer cope (and which, of course, never matches its own calendar). Its clients are companies: the tax ID (CIF), company name, website and a phone number are recorded. A client commissions several projects, but each project belongs to a single client.
>
> Each project has a code, a name, the day it starts and a budget. It is split into tasks numbered within the project (1, 2…), and for each one the work to be done, how many hours it is estimated to take and its current status are recorded: pending, in progress or finished.
>
> The people who write the code are the developers, for whom the employee number, ID number (DNI), name, specialty and level are stored. A task is never done by just one person: several developers are assigned and, when it is finished, the actual hours each of them spent are counted. And it is customary for one of the more experienced developers to act as a mentor to those who have just joined.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Why is `TASK` a weak entity and `PROJECT` not? Write the identifier of each one.
3. Explain why `actual_hours` is in the relationship and `estimated_hours` is in the entity.
4. Write two constraints: one about the status of the task and another about the mentors.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `TASK` depends on `PROJECT`; `PROJECT` depends on `CLIENT` (only through a relationship).
- [ ] *Works on* has the attribute `actual_hours`.
- [ ] *Mentors* is recursive on `DEVELOPER`.
- [ ] The task status has a closed domain of three values and you have noted it.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Making `PROJECT` weak with respect to `CLIENT`. The project code already identifies it.
> - Putting `actual_hours` in `TASK`: which developer would they belong to?

{{% /details %}}

#### Extension

Each developer is to have **a single role** per project (project manager, analyst, programmer…). Where is this data stored? Is it an attribute of the relationship or do you need to add an entity?

{{< solucion id="ud02-028" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 13 · *Gran Hotel*: hotels, rooms and bookings

{{< practica num="13" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a booking case with a weak entity, a repeatable N:M relationship between the same entities and recursive supervision.

{{% /details %}}

#### Context

The hotel chain from *Gran Hotel* is structuring the central booking system for its hotels.

#### Task

> The Alarcón family, from *Gran Hotel*, has turned their hotel into a chain and wants to unify its booking system. Each hotel has an internal code, a name, the number of stars it holds, its address and the city where it is located.
>
> Inside the hotel, rooms are numbered as in any hotel (101, 102, 201…), so room 101 in one hotel is not room 101 in another; each one is single, double or a suite and has a price per night. The person who books is a customer, for whom we keep the ID number (DNI), name, email and a phone number; they book specific rooms for certain dates (when they check in and when they check out are recorded), and the total cost of the stay is noted. Customers often come back and ask for the same room.
>
> The staff are another matter: for each employee the code, name and job are stored, and they all work in a specific hotel. The floor housekeepers supervise the cleaning staff in their own hotel.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Fully identify the weak entity `ROOM` and explain why the room number is not enough.
3. A customer books the same room twice. Which attribute makes it possible to tell the bookings apart?
4. Write three constraints that the diagram does not capture (overlapping dates, check-out after check-in, supervision within the same hotel…).

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `ROOM` is weak with respect to `HOTEL`.
- [ ] *Books* is an N:M between `CUSTOMER` and `ROOM` with `check_in_date` as the discriminator.
- [ ] Supervision is a recursive relationship with roles.
- [ ] You have written down the constraint about overlapping dates.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Linking `CUSTOMER` to `HOTEL` and not to `ROOM`: you would not know which room was booked.
> - Using the room number as a global key: room 101 exists in every hotel.

{{% /details %}}

#### Extension

A booking can include **several rooms** (a family books two). Which intermediate entity is introduced, and what changes in the relationship with the rooms?

{{< solucion id="ud02-029" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 14 · *Merlí. Sapere Aude*: faculties, departments and research chairs

{{< practica num="14" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine a chain of hierarchical dependencies, a 1:1 relationship with conditions and a recursive relationship.

{{% /details %}}

#### Context

The university in *Merlí. Sapere Aude* is organising its academic and research structure.

#### Task

> The university in *Merlí. Sapere Aude* wants to reflect how it is organised, so that students stop getting lost between offices. There are faculties, with a code and a name, and each one groups several departments, which have a code and are devoted to a field of knowledge.
>
> Research chairs are set up in the departments. A chair is numbered within its department (the first, the second…) and is known by its name and by the budget it receives. Teaching staff have a registration number, an ID number (DNI), a name, an academic rank and the day they joined; each one is attached to a single department. A lecturer can be put in charge of a chair, but only if they are a full professor. In addition, the university has the custom of experienced lecturers mentoring new ones.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Identify the weak entity, its owner and the full identifier.
3. Work out the cardinalities of *directs* and explain why a chair always has a director but a lecturer may not direct any.
4. Write the textual constraints: who can direct a chair and from which department.

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `CHAIR` is weak with respect to `DEPARTMENT`.
- [ ] *Directs* is 1:1: the chair has (1,1) director and the lecturer (0,1) chair.
- [ ] *Mentors* is recursive with the roles *experienced* and *new*.
- [ ] You have stated that the director must be a full professor and from the same department.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Turning `FULL_PROFESSOR` into an entity without considering that it is a lecturer with a specific rank.
> - Not requiring the director to belong to the chair's department.

{{% /details %}}

#### Extension

**Full professors** have their own data (year of the competitive examination, six-year research periods). Turn this situation into a **specialisation** of `LECTURER` and explain which constraint disappears from the text.

{{< solucion id="ud02-030" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 15 · *El Internado*: residents, social educators and reports

{{< practica num="15" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + data protection note" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a weak entity with cascading deletion and assess the protection of minors' data.

{{% /details %}}

#### Context

The former boarding school from *El Internado: Las Cumbres*, converted into a residential care centre for minors, needs a computerised register of residents and their case files.

#### Task

> The former boarding school from *El Internado: Las Cumbres*, now converted into a residential care centre for minors, finally wants to keep orderly track of each boy and girl. For each resident minor they have a case file number, first name and surname, date of birth and how to contact their legal guardians: the father's name, the mother's name and a phone number.
>
> The professional team is made up of social educators, with their professional registration number, ID number (DNI), first name and surname and a specialty (psychology, social work or social education). Each educator is the key worker for several minors, but each minor has only one key educator. Above them there is a coordinator, also an educator, who supervises the rest of the team.
>
> Each minor generates follow-up reports during their stay: the first, the second… (the numbers start again for each young person). They record the date, how the minor is progressing and any incidents. When a case file is closed because the minor has completed the measure, their reports are destroyed with it.

{{% details title="Tasks (open them after reading the brief)" %}}


1. Draw the EER diagram in Chen notation.
2. Explain what "all their reports are deleted" means in the model and where it is documented.
3. Classify `guardian_details`: composite attribute or entity? Explain your decision.
4. Write a note on which data would be **especially sensitive** and which measures you would ask for (GDPR and the Spanish LOPDGDD).

{{% /details %}}

{{% details title="Check (use it when you have finished your diagram)" %}}

{{% comprobacion %}}
- [ ] `REPORT` is weak with respect to `MINOR`.
- [ ] *Coordinates* is recursive: one educator supervises several.
- [ ] The main key educator is mandatory: (1,1) next to `EDUCATOR`.
- [ ] The data protection note mentions at least the data minimisation principle.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Storing the list of reports as a multivalued attribute of `MINOR`: each report has its own attributes.
> - Losing sight of the fact that deleting a minor deletes their reports. It is an integrity rule, not an implementation detail.

{{% /details %}}

#### Extension

A minor can be **transferred** to another centre and come back years later. How would the minor's identifier change, and which new entity would you introduce to keep the history?

{{< solucion id="ud02-031" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---


---

## Block 3 · Intermediate: integration

Ternary relationships, aggregation, two relationships between the same entities, bills of materials, specific maximum cardinalities and a first generalisation.

### Exercise 16 · *Skam España* buses: lines, stops and shifts

{{< practica num="16" etiqueta="Exercise" tipo="Autónoma" duracion="1-2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + analysis of the ternary" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Introduce a **ternary** relationship together with a weak entity and a recursive N:M relationship with attributes.

{{% /details %}}

#### Context

The bus company from *Skam España* manages its network, its fleet and its driving shifts.

#### Task

> The bus company that makes the kids from *Skam España* late for class needs to organise its network. Lines have a code (L1, L5…), the name of the route and how many minutes there are between buses.
>
> Each line stops in a fixed order: the first stop, the second, and so on. For each stop we record the name of the street or shelter and whether there is a screen showing arrival information. At some places you can change from one line to another, and then we store how long it takes to walk between them.
>
> The fleet is made up of buses with their registration number, their model and how many standing passengers they can carry. Drivers have an ID card number, a name and a licence type. On a specific shift, a driver drives a bus that is assigned to a line; we need to know who drove what and for which line on each shift.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Model *drives* as a **ternary** relationship (driver, bus, line) with the attribute `shift`. State its cardinality (N:M:P) and explain what would happen with three binary relationships.
3. Explain why `STOP` is weak and why *transfer* is recursive with an attribute.
4. Write two constraints: one on the minimum number of stops and another on the shifts.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] *Drives* is a single triangle connected to three entities.
- [ ] `STOP` is weak on `LINE`; its discriminator is the order number.
- [ ] *Transfer* has the attribute `walking_time`.
- [ ] You have explained what information is lost with three binary relationships.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Drawing three binary relationships (driver–bus, bus–line, driver–line): you would not know who drove which bus on which line.
> - Putting `shift` in `DRIVER`. The shift depends on the combination of all three.

{{% /details %}}

{{% details title="Hint: ternary or binary?" %}}
If the fact "driver D drives bus B on line L on shift S" cannot be rebuilt from three partial facts, you need the ternary. Try it with two drivers, two buses and two lines.
{{% /details %}}

#### Extension

In reality the transfer happens **between stops**, not between lines. Redraw the relationship between `STOP` and `STOP` and explain how it is identified now.

{{< solucion id="ud02-032" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 17 · *Machos Alfa* league: teams, matches and incidents

{{< practica num="17" etiqueta="Exercise" tipo="Autónoma" duracion="1-2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model **two relationships between the same entities** (home and away), a circular relationship (captain) and a weak entity with a composite discriminator.

{{% /details %}}

#### Context

The *Machos Alfa* futsal league computerises the control of its official competitions.

#### Task

> Pedro, Santi, Luis and Raúl, from *Machos Alfa*, have set up the futsal federation in their province and want to keep track of the competitions (and make sure nobody argues about the results). Each club registers with a code, its name and its city. Its players have a federation licence, an ID card number, a name and a shirt number; they can only play for one team, and each team chooses one of its own players as captain.
>
> A match has its code, is played on a date and at a time, and belongs to a matchday of the league. Two different teams play each other: one is the home team and the other is the away team. The referee writes a match report in which everything that happens is recorded: goals, yellow cards, sendings-off and substitutions. Each entry is fixed by the minute in which it happens and an order within the match (two things can happen in the same minute), and it always states which player was involved. If a match is cancelled, its report disappears with everything in it.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Explain why there are **two** relationships between `TEAM` and `MATCH` and not one with a `role` attribute.
3. Write the identifier of `INCIDENT` and explain why the discriminator has two attributes.
4. Write at least three constraints that the diagram does not capture (captain from the team itself, home team different from away team, player from one of the two teams).

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] There are two relationships with different roles between `TEAM` and `MATCH`.
- [ ] *Captains* is 1:1 and different from *belongs to*.
- [ ] `INCIDENT` is weak on `MATCH` with the discriminator (minute, sequence number).
- [ ] You have written the constraint "the player belongs to one of the teams in the match".
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Linking `MATCH` with `TEAM` through a single N:M relationship: you cannot tell who plays at home.
> - Using only the minute as the discriminator: there can be two incidents in the same minute.

{{% /details %}}

#### Extension

The federation wants to store the **players called up** for each match and the minutes each one plays. Which relationship do you add and with which attributes? How is it related to the incident?

{{< solucion id="ud02-033" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 18 · *Cuerpo de Élite* Gym: rooms, bookings and trainers

{{< practica num="18" etiqueta="Exercise" tipo="Autónoma" duracion="1-2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Handle several N:M relationships with repeatable attributes together with a weak entity and a recursive supervision relationship.

{{% /details %}}

#### Context

The gym chain run by the agents from *Cuerpo de Élite* manages its centres, its members and personal training.

#### Task

> After leaving the academy, the agents from *Cuerpo de Élite* open a chain of gyms and want a single system. Each gym has a code, the trade name it advertises under, an address, the city and its floor area in square metres.
>
> Each centre has rooms, which are recognised by a number or letter specific to that centre (room 101 in one centre is not room 101 in another, or "Room A"), with an activity (weights, cardio, Pilates or spinning) and a maximum capacity. The people who sign up are members: they are given a number, and we store their ID card number, first name and surnames, a phone number and the day they joined. Each member belongs to a main gym, but can use any centre in the chain, so they book a place in a room by giving the date, the time and the place.
>
> Trainers have an employee code, a name, a specialism and a qualification, and they work in a single gym. They are in charge of preparing routines for members, with the day they are assigned and the goal being pursued. In each gym one of the trainers acts as technical director of the others.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Distinguish the two relationships between `MEMBER` and `GYM`/`ROOM`: membership and booking. Justify their cardinalities.
3. Identify which attributes of the two N:M relationships allow them to be repeated between the same entities.
4. Write three textual constraints (capacity, a single director per gym, overlapping bookings).

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `ROOM` is weak on `GYM`.
- [ ] *Books* connects `MEMBER` with `ROOM`, and the date and time are part of its identification.
- [ ] *Designs* is N:M with `assignment_date` and `goal`.
- [ ] *Directs* is a recursive relationship on `TRAINER`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Linking `MEMBER` with `GYM` for bookings. A booking is made for a specific room.
> - Forgetting that a member can book the same room many times.

{{% /details %}}

#### Extension

Class bookings **have a trainer** in charge. Does the booking become a ternary, or can it be solved with an extra binary relationship? Reason it out using the capacity and the session.

{{< solucion id="ud02-034" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 19 · Paquita Sweet (PAVA S.A.): recipes, formats, orders and competitors

{{< practica num="19" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + data dictionary" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Solve a case with seven entities, a composition with percentages and a format that depends on the product.

{{% /details %}}

#### Context

A large confectionery company needs a centralised database for its production, sales and promotions.

#### Task

> Paquita Salas, the legendary agent from the series *Paquita Salas*, gives up castings and opens a sweet factory: PAVA S.A.
>
> PAVA S.A. is an industrial confectionery company. It buys ingredients. For each one it knows its name, which is never repeated, how much vitamin A, B and C it contains per 100 g, its calories and the price per kilo.
>
> With them it makes products such as "Filipondios" or "Barridulces", which are known by their trade name. We want to know which ingredients they contain and in what proportion within the recipe. Each product goes on sale in formats of different weights (40 g, 150 g, 250 g…), and each format is sold at a price.
>
> Customers are shops: we store their tax ID (CIF), name, address, town, province and phone number. They place orders such as "200 units of Barridulces in the 250 g format".
>
> Once a year the company launches each type of promotion ("2 for 1", "Discount voucher"…), which runs between two dates and limits how many units of each format can be included. Finally, the sales department keeps an eye on the competition: for each rival product we want its trade name (unique), the brand and the year of launch, and which of the company's products it is compared with because they are similar.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Decide whether the format is a weak entity of `PRODUCT` or an independent entity. Justify it with an example (40 g of Barridulces versus 40 g of Filipondios).
3. Write the **data dictionary** for `INGREDIENT` and for the composition relationship.
4. Write three constraints: sum of percentages, maximum promotion quantity and dates.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] The composition is an N:M relationship with the attribute `percentage`.
- [ ] The format depends on the product: `FORMAT` is a weak entity.
- [ ] The order is related to the **format**, not just to the product.
- [ ] *Resembles* is 1:N from the product to the competitors.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Linking `ORDERS` with `PRODUCT` without stating the format. You would not know what was ordered.
> - Putting the price in `PRODUCT`: each format has its own.

{{% /details %}}

#### Extension

The **price** of each format changes over time and the history must be kept. Which entity or attribute would you add? Where would the price at which each order was sold be stored?

{{< solucion id="ud02-035" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 20 · Perfumerías de la Reina: bill of materials and inspections

{{< practica num="20" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a **bill of materials (BOM)** structure with a recursive N:M relationship and detect integrity constraints that the diagram does not capture (cycles and deletion).

{{% /details %}}

#### Context

The company from *Sueños de libertad* manages its production process and its quality controls.

#### Task

> Perfumerías de la Reina, the company in *Sueños de libertad*, wants to organise its production. It has factories, for which we know a code, where they are and a phone number. Each factory has assembly lines whose numbering starts at 1 within each factory (line 1 in Valencia and line 1 in Sevilla are not the same) and which have their own name.
>
> Parts have a code, a name, their weight in grams and a standard cost. Many are assembled from other parts, and we need to know how many units go into them; in turn, a part can be used to make many other higher-level parts. Each part always comes from one assembly line.
>
> Quality inspects every part. The inspections of a part are numbered (1, 2…) and for each one we store when it was done, whether it passed or failed, and the comments. When a part is withdrawn from the catalogue, its inspections also disappear automatically.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Explain the recursive relationship *is part of* with its two roles and its attribute.
3. Identify the **two** weak entities and write their full identifiers.
4. Write the constraints: no cycles in the bill of materials, cascade deletion and the domain of the result.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] *Is part of* is a recursive N:M relationship with the attribute `quantity`.
- [ ] `LINE` and `INSPECTION` are weak entities.
- [ ] The part is related to the assembly line (which in turn depends on the factory).
- [ ] The constraints include "a part cannot contain itself, directly or indirectly".
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Giving `LINE` a global code: the problem says it is numbered consecutively within each factory.
> - Modelling the bill of materials with a 1:N relationship: a component part takes part in many assemblies.

{{% /details %}}

#### Extension

Some parts are **bought from suppliers** instead of being manufactured. How would you model this distinction? Propose a specialisation of `PART` and decide whether it is total or partial, disjoint or overlapping.

{{< solucion id="ud02-036" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 21 · *Starship Troopers* command

{{< practica num="21" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine seven relationships with specific maximum cardinalities, attributes on N:M relationships and a recursive hierarchy.

{{% /details %}}

#### Context

The defence force command wants to record its internal operations.

#### Task

> The defence force command wants to organise its day-to-day work. Soldiers (troopers) have a badge number, an ID card number, a name, a rank and a role (pilot, agent…). They all take orders from a single direct commander, and a commander can have several subordinates.
>
> In the armoury each weapon has a unique code, a class and a name. A trooper can handle several, and for each combination we record how well they can use it, on a scale from 1 to 10.
>
> The bugs that are captured have an identifier, a species, the place they come from and a weight. One or more troopers take part in capturing the same bug, and the day is recorded. If the same soldier captures the same bug again on another day, that is also recorded. While they are at the command, bugs are locked up in dungeons, which have a code and a location and do not hold more than four at a time.
>
> In addition, bugs are involved in crimes, which have an assault number and an examining court; for each bug in each crime the main charge is recorded. One or more troopers investigate the same crime.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the (min, max) cardinalities of the seven relationships and justify the one for the dungeon.
3. State which attributes belong to N:M relationships and why (skill, capture date, main charge).
4. Write the constraints: skill between 1 and 10, and a maximum of four bugs per dungeon.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] The commander hierarchy is a recursive 1:N relationship.
- [ ] `main_charge` is in the relationship *is involved in*.
- [ ] The dungeon has a maximum of 4 bugs in the cardinality.
- [ ] `capture_date` is part of the identification of *captures*.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Putting `main_charge` in `BUG`: a bug can be involved in several crimes with different charges.
> - Expressing "maximum four" only in the text and not in the cardinality.

{{% /details %}}

#### Extension

Each trooper has a **specialism** (pilot, agent, medic…) with its own data. Propose a **specialisation** of `TROOPER`, decide whether it is total or partial, disjoint or overlapping, and redraw the affected part.

{{< solucion id="ud02-037" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 22 · *Game of Thrones* houses: castles, architects and patronages

{{< practica num="22" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + justification of the aggregation" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Use an **aggregation** to relate an entity to an N:M relationship, together with a weak entity and a recursive relationship.

{{% /details %}}

#### Context

George R. R. Martin wants to document the castles of the great houses of Westeros.

#### Task

> George RR Martin wants to keep a database of the castles that belong to each house. The houses are House Stark, Tully, etc.
>
> Each House is given an order number based on the year it was founded. For each one we also want to know its name (which is unique), the year it was founded, its location, its direction (valley, mountain and stream) and its area in square metres.
>
> Each House has a number of Castles. For each castle we want to store its code (set by each House), name, dimensions, the date and style (Gothic, Romanesque, etc.) in which it was built, and a description of the technique used to build it.
>
> Each castle is created by a particular architect (for whom we want to know the name, nationality, date of birth and date of death). In addition, an architect can have another of the architects in the DB as their master; in turn, a master can be the master of several architects or of none.
>
> Architects may or may not belong to a school, for which we want to know its name, the country and date it appeared, and which style it belongs to.
>
> Architects can also have one or more patrons who protect them. For patrons we want to know their name (which can be repeated), country and city of birth, date of birth and date of death. In turn, the same patron can be the patron of several architects. We want to record the relationship between an architect and their patron. In addition, for each patronage we want to know the date it starts, the date it ends and the town where it took place, and we want to know which castles resulted from each patronage.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `CASTLE`.
3. Castles are related to the **patronage**, which is a relationship. Compare two solutions: a ternary (architect, patron, castle) and an **aggregation**. Which one represents the problem better?
4. What identifier do you give `PATRON` if its name can be repeated?

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `CASTLE` is weak on `HOUSE` (double rectangle and ID label on the identifying relationship).
- [ ] *Is master of* is a recursive 1:N relationship on `ARCHITECT`.
- [ ] *Patronage* is N:M and is inside an **aggregation** box.
- [ ] The relationship *results from* joins `CASTLE` with the aggregation, not with `ARCHITECT` or `PATRON` separately.
- [ ] `PATRON` has an artificial code as its identifier.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Using a ternary: it would force every patronage to have a castle, and the problem allows patronages without castles.
> - Relating `CASTLE` only to `PATRON`: you lose which architect worked for that patron in that patronage.
> - Using the patron's name as the key: it is repeated.

{{% /details %}}

{{% details title="Hint: relating something to a relationship" %}}
In the E/R model a relationship only joins entities. When you need to relate an entity to the **fact** that two entities are related (the patronage), put that relationship inside an **aggregation** and treat it as if it were an entity.
{{% /details %}}

#### Extension

A castle can be the result of **several patronages** (for example, started with one patron and finished with another). How does the cardinality of *results from* change? And the colour of the diamond?

{{< solucion id="ud02-038" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 23 · Quidditch championship

{{< practica num="23" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + classification of the hierarchy + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Integrate a **generalisation** with its own attributes, two weak entities, a recursive relationship, a multivalued attribute and a specific maximum cardinality (2).

{{% /details %}}

#### Context

A *quidditch* championship is going to be held between national teams from different countries.

#### Task

> A *quidditch* tournament is going to be held.
>
> Players and referees take part in the championship. For both we want to know their wizard number, name, address, position and the championships they have taken part in (as a player or as a referee). For players we also need their playing level as a number, and for referees their category (national, international). Remember that the 1994 final was played between the teams of Ireland and Bulgaria.
>
> No referee can take part as a player.
>
> Countries send a set of players and referees to the championship, although not every country sends a national side (team and referees). Every team and referee is sent by a single country. A country can be represented by another country.
>
> Each country is identified by a consecutive number according to its alphabetical order, and besides its name we want to know the number of quidditch clubs in it.
>
> Each game is identified by a consecutive number (Cod-Q), is played by two teams and is refereed by one referee. We want to record the games each team plays. Bear in mind that a referee cannot referee teams sent by the same country that sent them.
>
> Every team takes part in at least one game.
>
> Both teams and referees stay in one of the castles where the games are held; we want to know in which castle and on which dates each participant stayed. Teams may not stay at Hogwarts for the whole championship; instead they come when they have a game to play, staying in the same castle or a different one. For each castle we want to know the name, the address and the phone number.
>
> The championship takes place over a series of matchdays (year, month, day), and each game takes place on one of the matchdays, although there are not games on every matchday (there can be rest days).
>
> Each game is held in one of the stadiums that the castles may have; we want to know the number of tickets sold for each game. For each stadium we want to know its capacity and the media it has (radio, television, video…) to make it easier to broadcast the matches. A stadium can have several different media.
>
> For each game we want to record all the moves that make it up. A move is identified by an order number within each game: for each move we store the play and a short comment made by an expert.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify the generalisation of `PARTICIPANT` (total/partial, disjoint/overlapping) and justify it with sentences from the problem.
3. What cardinality does `TEAM` have in the relationship *plays*? What colour is the half of the diamond facing `TEAM`?
4. Write the constraints that the diagram cannot express.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `PARTICIPANT` is generalised into `PLAYER` and `REFEREE` with a **triangle with an arc and the label (T,D): total and disjoint**.
- [ ] *Plays* has (2,2) next to `TEAM`.
- [ ] `STADIUM` is weak on `CASTLE` and `MOVE` is weak on `GAME` (double rectangle and ID label on the identifying relationship).
- [ ] `championship` (of the participants) and `media` (of the stadiums) are multivalued.
- [ ] *Stays at* is N:M and the arrival date is part of the identification.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Repeating wizard number, name and address in `PLAYER` and in `REFEREE`: they go in the superclass.
> - Storing tickets sold in `STADIUM`: they depend on each game.
> - Making the date an attribute of `GAME` and forgetting that the problem asks for matchdays without games (rest days).
> - Relating `PLAYER` directly to `COUNTRY`: the country is obtained through the team.

{{% /details %}}

{{% details title="Hint: two teams per game" %}}
When the number of participants is fixed, you write that number in the cardinality: (2,2) next to `TEAM`. The half of the diamond facing `TEAM` is black, because the maximum (2) is greater than 1.
{{% /details %}}

#### Extension

We want to distinguish the **home** team from the **away** team. Propose two alternatives (two 1:N relationships, or one relationship with a `role` attribute) and explain which textual constraint each one needs.

{{< solucion id="ud02-039" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---


---

## Block 4 · Intermediate: EER

Several specialisations in the same model, chains of weak entities, ternaries with attributes and complete integration cases.

### Exercise 24 · *La casa de papel*: security guards, gangs and robberies

{{< practica num="24" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Integrate a specialisation with its own attributes, a ternary with attributes, a recursive relationship and a derived attribute.

{{% /details %}}

#### Context

The Police and the banking association, having learnt their lesson from *La casa de papel*, want a database on security and crime.

#### Task

> After what happened at the Royal Mint, the banks have hired a security company (ours), which asks us for the data model of its work with the banks. Each bank has a code and a head office; for each of its branches we know the address and how many people work there. Branches do not have a number of their own in the world: the bank numbers them, and two different banks can each have their own branch 1.
>
> Security guards are hired by the branches. For each guard we store a code, their ID card number, their name and when they were born (we are interested in their age, but we do not want to have to update it). A guard is always one of two types: those who carry a weapon, for whom we record their score in the shooting test and the calibre of their weapon, and those who do not, for whom it is enough to know whether they have a martial arts qualification. Over time, the same guard works at several branches; each contract has its date, and we record whether it was made with or without a weapon.
>
> In addition, the police give us data on people arrested for robberies: code, first name and surnames. Some of them acted in a gang (gang number and size), and some gangs depend on a larger one. Each robbery they are charged with involves one arrested person, the branch that was robbed and the judge in charge of the case (court code, name and years of service). For the robbery we store when it happened, the years of the sentence and the compensation.

> [!TIP]
> **What is a derived attribute?** It is an attribute whose value is **calculated from other data** you already store, so there is no need to store it. Here `age` comes from the date of birth (today minus `birth_date`) and changes by itself every year: if you stored it, it would have to be updated by hand and would become out of date. The same happens with the size of the gang, which is obtained by counting how many arrested people belong to it. In Chen notation it is drawn as an ellipse with a **dashed line**.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify the hierarchy of security guards and explain where each attribute goes.
3. Model the robbery as a **ternary** and reason out its cardinalities. Which attribute allows the same triple to be repeated?
4. Write the data dictionary for `GUARD` and three constraints: a contract with a weapon only for armed guards, a consistent `num_members`, and a non-negative sentence.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] The specialisation is **total and disjoint**.
- [ ] `age` and `num_members` are derived attributes.
- [ ] *Robbery* is a ternary with `robbery_date`, `sentence` and `compensation`.
- [ ] `BRANCH` is weak on `BANK`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Storing `age` as a normal attribute: it changes every year.
> - Not linking the contract to the specialisation: a contract "with a weapon" can only be signed by an armed guard.

{{% /details %}}

#### Extension

An arrested person can belong to **several gangs** over time. Which attribute does the relationship need now, and how does the recursive subordination relationship change?

{{< solucion id="ud02-040" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 25 · *La Promesa* riding school: students, instructors and horses

{{< practica num="25" etiqueta="Exercise" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + cardinalities + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a total and disjoint specialisation, decide whether a relationship comes from the superclass or from a subclass, and distinguish two different relationships between the same entities (riding a horse and owning it).

{{% /details %}}

#### Context

The palace in *La Promesa* opens a riding school in its stables and wants to organise students, instructors and horses without depending on the butler's notebook.

#### Task

> The palace in *La Promesa* has opened a riding school in its stables and wants to stop writing everything down in the butler's notebook. For each student we store their ID card number, name, a contact phone number and the date they enrolled. Instructors are identified by an internal code, and we are interested in their name and their specialism (dressage, jumping or hacking).
>
> Each student has lessons with one or more instructors, and an instructor can be in charge of many students. A newly hired instructor may not have any yet.
>
> For each horse we know the microchip number, the name, the breed and the date of birth. All the horses in the stables are one of these two types, and never both at the same time: academy horses, owned by the palace, for which we store the purchase date and the monthly maintenance cost; and private horses, which belong to a student, who pays a monthly livery fee for them.
>
> For lessons, each student is assigned a single horse, which can be an academy horse or a private one. The same horse can be assigned to several students, and there may be horses that nobody rides, for example while they recover from an injury.
>
> Finally, each private horse belongs to a single student, who is responsible for its care, and no student can have more than one private horse in the stables. Many students, such as the servants, do not have a horse.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify the hierarchy of `HORSE` (total or partial, disjoint or overlapping) and justify it with a sentence from the problem.
3. Explain why the ownership relationship comes from the subclass of private horses and not from `HORSE`, and why the riding assignment does come from the superclass.
4. Write the cardinalities of the three relationships and two semantic assumptions.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] The hierarchy of `HORSE` is **total and disjoint**, with two subclasses.
- [ ] The riding assignment joins `STUDENT` with `HORSE` (superclass) and is **1:N**.
- [ ] Ownership joins `STUDENT` with the subclass of private horses and is **1:1**.
- [ ] The relationship between `STUDENT` and `INSTRUCTOR` is **N:M**.
- [ ] `purchase_date` and `maintenance_cost` are in the academy subclass, and `livery_fee` is in the private horses subclass.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Joining ownership to `HORSE`: an academy horse has no owner among the students.
> - Confusing riding and owning: they are two different relationships between the same entities; a student can ride a horse that is not theirs.
> - Putting a minimum of 1 next to `STUDENT` in the assignment: there are horses that nobody rides.

{{% /details %}}

#### Extension

The school wants to record each specific **lesson**: on which day and at what time a student, an instructor and a horse come together. What type of relationship do you need? Are the two binary relationships for riding and teaching still needed?

{{< solucion id="ud02-041" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 26 · *Los Serrano* spa hotel: guests, rooms, activities and cards

{{< practica num="26" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + identifiers + assumptions" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine a specialised weak entity, three hierarchies, N:M relationships with attributes and a ternary with maximum cardinalities of 1.

{{% /details %}}

#### Context

*Los Serrano* go on holiday to a spa hotel that wants to computerise its floors, rooms, activities and access cards.

#### Task

> The Serranos go on holiday to a hotel with a spa that wants to computerise its records, because last time Santi and Guille sneaked into the spa without paying. For each guest we store their ID card number, first name, surnames and date of birth.
>
> The hotel is organised in floors. Each floor has a name that identifies it (Coral, Neptuno, Brisa…), the floor number and how many rooms it contains. Rooms are numbered within their floor, so room 1 on the Coral floor and room 1 on the Neptuno floor are different rooms; a room does not exist without its floor, and each floor has at least one. For each room we want to know how many people it holds.
>
> Every room is one of these two types, and only one: suites, for which we store the number of jacuzzis, the square metres and the activities they include free of charge; and standard rooms, for which we want to know whether they allow an extra bed and the type of bathroom.
>
> A guest can book one or more rooms (for example, one for the parents and another for the children), and each room is booked in the name of a single guest. The date the room was assigned is recorded in the room.
>
> When occupying a room, the guest can receive an access card, at most one per guest and room. Each card has a number that identifies it, the number of the associated parking space and the storage room it allows them to use, and it is given to a single guest for a single room. Cards are premium or normal, never both.
>
> The guest can call reception as many times as they like. For each call we record the need raised and the time the staff take to respond; each call is made by a single guest.
>
> The spa offers activities (thermal circuit, massages, yoga…) with a code, a description and a price. A guest does one or more activities, and each time they do one the date and time are recorded; each activity is done by at least one guest. Activities are run by one or more employees, and an employee runs one or more activities. For each employee we store the code, first name, surnames and job. Every employee is internal (on the staff), external (from a subcontracted company) or special (physiotherapists and support doctors), and only one of the three.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Identify the weak entity, its identifying relationship and its full identifier.
3. Classify the three hierarchies (card, room and employee) and justify each classification with a sentence from the problem.
4. Model the issuing of cards as a ternary and reason out its cardinalities.
5. Which entity has no identifier in the problem? Propose one.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `ROOM` is **weak** on `FLOOR` and is identified by (`floor_name`, `room_num`).
- [ ] The three hierarchies are **total and disjoint**.
- [ ] The relationships of `GUEST` with `ROOM` (booking) and with `CALL` are **1:N**.
- [ ] The relationship between `GUEST` and `ACTIVITY` is **N:M** with the attribute `date_time`; the one between `ACTIVITY` and `EMPLOYEE` is also N:M.
- [ ] The card is issued through a **ternary** `GUEST`–`ROOM`–`CARD`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Taking the floor number as the identifier: the problem says that the floor is identified by its name.
> - Putting the jacuzzis or the extra bed in `ROOM`: they only make sense in one of the subclasses.
> - Breaking the ternary down into binaries: you lose which card belongs to which guest and which room.
> - Hanging `date_time` from `GUEST` or from `ACTIVITY`: it depends on the guest-activity pair.

{{% /details %}}

#### Extension

The hotel wants to keep the **booking history**: the same room is booked in the name of many guests throughout the year. What cardinality does the booking have now, and where does the assignment date go?

{{< solucion id="ud02-042" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 27 · *Apagón*: controlling electrical energy

{{< practica num="27" etiqueta="Exercise" tipo="Autónoma" duracion="3 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + identifiers + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Integrate, in a long case, a total specialisation with four subclasses, a ternary that comes from a subclass, a chain of weak entities, a recursive N:M relationship with attributes and a specific minimum cardinality (2).

{{% /details %}}

#### Context

After the *Apagón* (blackout), the Ministry wants to control the electrical energy that is produced, transported and consumed in the country.

#### Task

> The aim is to control the electrical energy that is produced and consumed in a given country. We start from the following assumptions.
>
> There are basic electricity producers, identified by a name (unique). For them we want to know their average production, their maximum production and the date they started operating. These basic producers belong to one of the following categories:
>
> - **Hydroelectric:** for a hydroelectric power station or dam we want to know its location, its maximum capacity and its number of turbines.
> - **Solar:** for a solar power station we want to know the total area of solar panels, the annual average hours of sunshine and its type (photovoltaic or thermodynamic).
> - **Nuclear:** for a nuclear power station we want to know the number of reactors it has, the volume of plutonium consumed and the volume of nuclear waste it produces.
> - **Thermal:** for a thermal power station we want to know the number of furnaces it has, the volume of coal consumed and the volume of its gas emissions.
>
> For reasons of national security we want to control the plutonium a nuclear power station buys. This control refers to the quantity of plutonium it buys from each of its possible suppliers (name and country) and which is carried by a particular carrier (first name, surnames, licence and registration number). Bear in mind that the same supplier can sell plutonium to different nuclear power stations, that a station does not work exclusively with any supplier, and that each purchase can be transported by a different carrier.
>
> Every day, producers deliver the energy produced to one or more primary stations, which can receive a different amount of energy from each of these producers every day. Primary stations are identified by their name and have a number of low-to-high voltage transformers. In addition, they are the head of one or more distribution networks.
>
> A distribution network can only have a single primary station as its head, and each distribution network is identified by a sequential number among those that have the same primary station as their head.
>
> Ownership of a distribution network can be shared by several electricity companies. Each electricity company is identified by an international code; we also want to know its name, the address of its head office, its phone number and the name of its director.
>
> Surplus energy from one network can be sent to another network. The date and the total volume of energy exchanged between two networks are recorded.
>
> A network is made up of a series of lines. Each line is identified by a sequential number within its network and has a given length. Even the smallest possible line supplies at least two substations (that is, a line supplies a minimum of two substations).
>
> A substation is supplied by only one line and distributes to one or more service areas. In addition, every service area is served by at least one substation, and it can be served by more than one.
>
> For each service area we want to record the amount of energy supplied by each substation, the overall average consumption and the number of end consumers in each of the following categories: private individuals, companies and institutions.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify the producers hierarchy (total or partial, disjoint or overlapping) and justify it with sentences from the problem. Would you model the type of solar power station as an attribute or as a sub-hierarchy? Why?
3. Identify the two weak entities and write the full identifier of each one. Why does the line's identifier have three components?
4. Model the purchase of plutonium as a ternary and reason out in which element the quantity and the date go.
5. In which relationship should the "amount of energy supplied by each substation" go? Justify it.
6. Write two constraints that the diagram cannot express (for example, on the exchange of energy between networks).

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] The `PRODUCER` hierarchy is **total and disjoint** with four subclasses: `HYDROELECTRIC`, `SOLAR`, `NUCLEAR` and `THERMAL`.
- [ ] The type of `SOLAR` is an attribute with the domain {photovoltaic, thermodynamic}.
- [ ] The purchase of plutonium is an **N:M:P ternary** between `NUCLEAR`, `SUPPLIER` and `CARRIER`.
- [ ] The daily delivery of energy is **N:M** between `PRODUCER` and `PRIMARY_STATION`.
- [ ] `NETWORK` is weak on `PRIMARY_STATION` and `LINE` is weak on `NETWORK` (**chain of weak entities**).
- [ ] Sending energy is a **recursive N:M** relationship on `NETWORK` with date and volume.
- [ ] Between `LINE` and `SUBSTATION` there is a 1:N relationship with **(2,N)** next to `SUBSTATION`.
- [ ] The relationship between `SUBSTATION` and `SERVICE_AREA` is **N:M** and carries the energy supplied.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Relating the purchase of plutonium to `PRODUCER`: only nuclear power stations buy plutonium.
> - Hanging attributes specific to a category (turbines, reactors, furnaces, coal…) from `PRODUCER`: they go in their subclass.
> - Replacing the ternary with three binaries: you lose which carrier took each purchase to each station.
> - Identifying a network only by its sequential number: network 1 exists in every primary station.
> - Putting the energy supplied as an attribute of `SERVICE_AREA`: it depends on the substation-area pair.
> - Creating entities for private individuals, companies and institutions: we only want to know how many consumers there are of each type.

{{% /details %}}

#### Extension

The Ministry registers **wind farms**, for which, for now, only the data common to any producer is of interest. How does the classification of the producers hierarchy change? And what if later we want to store their number of wind turbines?

{{< solucion id="ud02-043" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 28 · Las Encinas festival: editions, stages and performances

{{< practica num="28" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a **chain of weak entities** (festival → edition → stage), a specialisation and a repeatable performance.

{{% /details %}}

#### Context

Las Encinas (the school from *Élite*) organises a festival that is held every year and wants to keep its whole history.

#### Task

> Las Encinas, the school in *Élite*, organises a music festival every year (with the after-party you can already imagine) and wants to keep its history. Each festival has a code, a name and a city, and is held every year. We call each celebration an edition; it is recognised by the year within its festival (there can be a 2024 edition of several different festivals), and we store when it starts, when it ends and its capacity.
>
> Each edition puts up its own stages, recognisable by their name within the edition (the Main stage, the Electronic stage…), and whose capacity is known. Artists play on them, with a code, a stage name and a country. Some perform solo, and then we want their instrument; others are bands, and then we want to know how many members they have. For each performance we record the day, the start time, how long it lasts and the fee; an artist can come back to the same stage more than once.
>
> The audience are attendees (ID card number, name and email). Tickets are numbered within each edition, are of one type (general, VIP or season pass) and have a price. A ticket is bought by a single attendee, but some may remain unsold.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `STAGE` and explain why it needs three components.
3. Explain why the *performance* is a relationship with attributes and which attributes are part of its identification.
4. Write three constraints: overlapping performances on the same stage, dates within the edition, and tickets sold compared with capacity.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `EDITION` is weak on `FESTIVAL` and `STAGE` is weak on `EDITION`.
- [ ] `TICKET` is weak on `EDITION`.
- [ ] The specialisation of artists is **total and disjoint**.
- [ ] *Performs* has the date and start time as its discriminator.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Identifying the stage only by its name: "Main" exists in every edition.
> - Relating the artist to the edition and not to the stage: you lose where and when they perform.

{{% /details %}}

#### Extension

The festivals have **sponsors** who contribute an amount per edition. Add this relationship and decide which entity it is established with. Which attributes does it have?

{{< solucion id="ud02-044" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 29 · Zombie apocalypse survivor groups

{{< practica num="29" etiqueta="Exercise" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + classification of the hierarchy + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Combine a specialisation with its own attributes, a derived attribute, a weak entity and a recursive relationship on the weak entity.

{{% /details %}}

#### Context

The year 2050: after a zombie invasion, the survivors organise themselves into groups, and the surviving IT person wants a database of them.

#### Task

> After the collapse, several groups of survivors want to organise their data to share out the work. For each group there is an identifier, a name, the address of its shelter, the province and the type of activity it carries out (gathering, making ammunition, attack…).
>
> The groups are supported by the contributions of their members: ID card number, name, address and province, the day they joined and the monthly fee they give. We also want to know how much they contribute per year, but that figure is deduced from the fee and must not be stored.
>
> Besides the members, there are people who work for the group. Each worker has a number, a name and a start date, and is one of two types: supported workers, who are paid in kind, hold a post, and for whom we keep track of everything they have been given; and volunteers, for whom we store their age, profession and the hours they put in. Someone who contributes a fee cannot also be a worker in the same group.
>
> The group undertakes tasks. They are numbered within the group, and for each one we record in which zombie-free zone it is carried out and in which part of it, the goal and how many people benefit from it. A large task can be broken down into smaller ones, which are also tasks.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Classify the specialisation of `WORKER` and justify it.
3. State which attribute is derived and how it is calculated.
4. Model the subtasks and write the full identifier of `TASK`.
5. Write the constraints that the diagram cannot express.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `WORKER` is specialised into `SUPPORTED` and `VOLUNTEER` with a **triangle with an arc and the label (T,D): total and disjoint**.
- [ ] `annual_contribution` is derived (dashed oval).
- [ ] `TASK` is weak on `SURVIVOR_GROUP` (double rectangle and ID label on the identifying relationship).
- [ ] *Is made up of* is a recursive 1:N relationship on `TASK`.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Creating a `SUBTASK` entity: a subtask is a task, and it is modelled with a recursive relationship.
> - Storing the annual contribution: it is calculated as `monthly_fee × 12`.
> - Putting `age` and `profession` in `WORKER`: only volunteers have them.

{{% /details %}}

#### Extension

A member can belong to **several groups** with a different fee in each one. What changes in the relationship *is part of*? Where do `join_date`, `monthly_fee` and `annual_contribution` go now?

{{< solucion id="ud02-045" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 30 · *Acacias 38* food fair: provinces, dishes, restaurants and wines

{{< practica num="30" etiqueta="Exercise" tipo="Autónoma" duracion="2-3 sessions" nivel="2" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Solve an integration case with three weak entities that depend on the same owner entity, a specialisation and three N:M relationships, and justify each decision.

{{% /details %}}

#### Context

The neighbourhood of *Acacias 38* organises a fair of typical Spanish dishes, with information on the towns, the restaurants, the visits and the wines that go with them.

#### Task

> The neighbourhood of *Acacias 38* organises a food fair of typical dishes from all over Spain and needs to unify the participants' data. Provinces have a name, an area and a capital. Towns have a name, a size and a population, and the name is not enough to recognise them: there are towns with the same name in different provinces.
>
> Each typical dish has its name, several basic ingredients and the way it is prepared. The same dish is eaten in many towns, and many dishes are preserved in a town; each time they coincide, the local variations of the recipe are recorded.
>
> Restaurants belong to a town and have a name, address, phone number, price of the set menu and capacity. Two towns can have restaurants with the same name, but there cannot be two such restaurants in the same town. No restaurant is generic: they must all specialise in at least one of the typical dishes.
>
> Each town offers guided visits, and the name of the place visited is not repeated within the town. Some are cultural and have a timetable; others are industrial (cured meat factories, cider cellars) and are arranged with a contact person and their phone number.
>
> The sponsors are wineries: tax ID (CIF), name of the director, address of the head office and phone number. They offer wines, with their code, vintage, alcohol content, colour and texture. A committee of experts recommends which wines go with each dish.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Identify the three weak entities and write their full identifiers. Explain why `TOWN` is weak on `PROVINCE`.
3. Classify the hierarchy of visits and justify the classification with a sentence from the problem.
4. Write the **data dictionary** for `TOWN`, `RESTAURANT` and the dish-town relationship.
5. Write four constraints and propose the list of tables that would result from moving to the relational model (a preview of UD03).

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `TOWN`, `RESTAURANT` and `VISIT` are weak entities.
- [ ] *Is typical of* is an N:M relationship with the attribute `local_variation`.
- [ ] The hierarchy of visits is **total and disjoint**.
- [ ] `basic_ingredients` is multivalued.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Identifying the town only by its name: Villanueva exists in many provinces.
> - Relating the restaurant to the dish without requiring a minimum of 1: "it must specialise in at least one".

{{% /details %}}

#### Extension

The experts recommend a **different wine depending on the season** (winter or summer). How does the relationship between `DISH` and `WINE` change? Does it become a ternary?

{{< solucion id="ud02-046" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}

---

## Block 5 · Consolidation

Five very difficult exercises that combine **everything explained in the unit**: chained weak entities, recursive relationships, ternaries, aggregation, specialisations, composite, multivalued and derived attributes, and constraints that the diagram does not capture. They are designed to close the unit: no guides or instructions, with the data dictionary, the constraints and the expected tables.

### Exercise 31 · *Berlín* airline: routes, flights and crew

{{< practica num="31" etiqueta="Exercise" tipo="Autónoma" duracion="3-4 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints + expected tables" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a case with chained weak entities with two discriminators, two relationships between the same entities, a recursive relationship with roles, two ternaries with different cardinalities and a partial, overlapping specialisation.

{{% /details %}}

#### Context

The *Berlín* airline wants to replace its operations spreadsheets with a single database.

#### Task

> Berlín, from the series *Berlín*, has set up his own airline for his heists around Europe and needs a database that is not a paper napkin.
>
> The database stores several airlines, because Berlín also sells seats on flights from other airlines. For each airline we know an internal code, a name and a country.
>
> Each airline has its fleet of aircraft. For each aircraft we store the registration, which identifies it, and the date it entered service; an aircraft belongs to a single airline. In addition, each aircraft is of a specific model, for which we know the manufacturer, the passenger capacity and the range in kilometres; there can be many aircraft of the same model.
>
> Airports are identified by their IATA code (VLC, MAD, LIM…) and have a name, city, country and coordinates made up of latitude and longitude, which are always looked up together.
>
> A route is an ordered pair of airports (origin and destination) between which it is possible to fly; for each route we only store the distance in kilometres. Routes are a common catalogue: we are not interested in which airline operates them, only that they exist. Valencia-Madrid and Madrid-Valencia are two different routes. Careful: a route is not a flight; the route is permanent data and the flight happens on a specific day.
>
> A flight does not have a unique code in the world: flight "IB6250" is operated by the same airline every day. That is why a flight is identified by three pieces of data at once: the airline that operates it, the flight number and the date. A flight cannot exist without its airline. When the flight ends, its actual duration is calculated.
>
> Each flight is divided into one or more legs, numbered within the flight (1, 2, 3…). A direct flight has a single leg; one with a stopover has several: for example, leg 1 is Valencia-Madrid and leg 2 is Madrid-Lima. For each leg we store the departure and arrival times, the airport it departs from and the airport it arrives at. Each leg is flown by a single aircraft, and an aircraft flies many legs during the day.
>
> For each employee we store their ID card number, name and start date; their length of service is calculated from that date. Some employees are pilots (licence number and flight hours), others are cabin crew (they speak one or more languages) and others are instructors (specialism). An employee can belong to more than one group: a veteran pilot can also be an instructor. And there are employees who belong to none, such as ground staff.
>
> The roles that can be performed on board form a catalogue (captain, first officer, cabin manager, purser…) with a code and a description. Several employees work on each leg, and each one performs one or more roles on it: on short flights, for example, the cabin manager also acts as purser. For each assignment (employee, leg and role) the reporting time is recorded. The same employee works on many legs and can perform different roles on each one. For safety reasons, there can only be one captain on a leg; this rule cannot be expressed in the diagram and you will have to record it as a constraint.
>
> For each passenger we store the passport number, which identifies them, the name and one or more phone numbers. Fares have a code, a name (Basic, Classic, Plus…) and the kilos of luggage included.
>
> A passenger books a seat on a flight (not on a leg) with a fare; for each booking we store the seat and the price paid. On the same flight, a passenger travels with only one fare. On the other hand, they can fly many times, with different fares on different flights, and many passengers travel on a flight with the same fare.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `FLIGHT` and of `LEG` and explain what would change if the flight number were enough to identify a flight.
3. Work out the cardinalities of the two ternaries, *booking* (passenger, flight, fare) and *crew* (employee, leg, role), by fixing two of their entities in turn.
4. Classify the specialisation of staff and justify each of the two properties with a sentence from the text.
5. Write five constraints that the diagram does not capture (single captain per leg, consistency of airports, aircraft overlaps…) and propose how to check each one.
6. Write the data dictionary for `LEG` and for the `crew` relationship.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `FLIGHT` is weak on `AIRLINE` with **two** discriminators (number and date) and `LEG` is weak on `FLIGHT`.
- [ ] *Route* is a recursive N:M relationship on `AIRPORT` with the roles origin and destination and the attribute `distance`; it is not joined to `AIRLINE`.
- [ ] *Departs from* and *arrives at* are two different relationships between `LEG` and `AIRPORT`.
- [ ] *Booking* (`PASSENGER`, `FLIGHT`, `FARE`) has `FARE` with a maximum of 1, and *crew* (`EMPLOYEE`, `LEG`, `ROLE`) has all three entities with a maximum of N.
- [ ] The staff hierarchy is **partial and overlapping**.
- [ ] `coordinates` is composite, `languages` and `phones` are multivalued, and `length_of_service` and `actual_duration` are derived.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Giving `FLIGHT` the code "IB6250" as its identifier: the same number is repeated every day.
> - Turning *route* into *flight*: the route is permanent data and the flight is a fact of a specific day.
> - Putting the aircraft in `FLIGHT` instead of in `LEG`: on a flight with stopovers the aircraft can change.

{{% /details %}}

{{% details title="Hint (open it only if you get stuck)" %}}
Ask yourself "how many X are there for each pair of Y and Z?" for each leg of the ternaries, and remember that the problem says that on the same flight a passenger travels with only **one** fare.
{{% /details %}}

#### Extension

The airline offers codeshare flights: the same flight is sold with another airline's number. How does the identifier of `FLIGHT` change, and what new relationship do you need?

{{< solucion id="ud02-047" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 32 · *Hospital Central*: admissions, beds and care

{{< practica num="32" etiqueta="Exercise" tipo="Autónoma" duracion="3-4 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints + expected tables" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Solve a case with three weak entities in two chains (`WARD_FLOOR` → `ROOM` → `BED` and `PATIENT` → `ADMISSION`), a recursive 1:N relationship with roles, a partial, overlapping specialisation and an aggregation that is related to another entity.

{{% /details %}}

#### Context

The hospital in *Hospital Central* wants to computerise admissions, bed occupancy and prescriptions.

#### Task

> The hospital in *Hospital Central* is growing: it now has floors, rooms, beds and even prescriptions, and it needs a database to match.
>
> For each patient we store the medical record number, which identifies them, the name, the date of birth (their age is calculated from it), their allergies (they may have none or several) and their address. The admissions department needs the address in parts: street, number, postcode and town.
>
> A patient can be admitted many times. Admissions are numbered within each patient (admission 1, admission 2…), so the admission number on its own does not identify an admission: we need to know which patient it belongs to. For each admission we store the admission date, the discharge date (empty while the patient is still in hospital) and the reason.
>
> The hospital is organised in floors, identified by their number and with a name. Rooms are numbered from 1 within each floor (floor 2 and floor 3 both have a room 1) and have a type: single or double. In turn, beds are distinguished by a letter (A, B…) within each room. Every floor has at least one room and every room has at least one bed.
>
> During the stay, an admission occupies beds. For each occupancy we store the start date and the end date. The patient can change beds and even return later to a bed they already occupied during the same admission; that is why the same admission-bed pair can be repeated on different dates. Over time, a bed is occupied by many admissions.
>
> Each member of staff is identified by a code and has a name and an ID card number. There are three groups: doctors (specialism and medical licence number), nurses (qualification) and teaching staff (category); the teaching staff are the ones who supervise the residents. A person can be in more than one group (it is common for a doctor to also be a teacher), and there are staff, such as administrative staff, who are not in any.
>
> Each person has at most one supervisor, who is also a member of staff; a supervisor can have many people under them.
>
> A doctor cares for many admissions, and each admission is cared for by one or more doctors. For each instance of care (a specific doctor with a specific admission) the date of the first visit is recorded.
>
> During care, the doctor prescribes medicines. For each medicine we store the code, the name and its active ingredients (one or more). For each prescription we store the date, the dose and the frequency. Within the same instance of care, each medicine is prescribed only once: if the regimen changes, the existing prescription is modified. The prescription is not made "to a doctor" or "to an admission" separately, but within a specific instance of care.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `ADMISSION`, `ROOM` and `BED` and state which of the three weak relationships are identifying.
3. Justify why *prescribes* must be modelled with an aggregation and why a ternary (doctor, admission, medicine) would be less precise.
4. Classify the specialisation of staff with a sentence from the text for each property.
5. Write five constraints that the diagram does not capture and a natural-language query that the model can answer ("which beds has patient X occupied?").
6. Write the data dictionary for `ADMISSION` and for the relationship *occupies*.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `ADMISSION`, `ROOM` and `BED` are weak, and the three relationships that join them to their owner are identifying.
- [ ] *Occupies* is N:M between `ADMISSION` and `BED` with `start_date` as the discriminator of the relationship.
- [ ] *Prescribes* relates the aggregation *care* to `MEDICINE` (N:M) and does not need a discriminator: each medicine is prescribed only once per instance of care.
- [ ] *Supervises* is recursive with roles and a maximum of 1 on the supervisor's side.
- [ ] The specialisation is **partial and overlapping**; `allergies` and `active_ingredients` are multivalued, `address` is composite and `age` is derived.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Making the patient the owner of `BED`: the bed belongs to the room, and the admission occupies it through its own relationship.
> - Replacing the aggregation with a ternary: you would lose the fact that the prescription belongs to **a specific instance of care** of a doctor for an admission.
> - Forgetting that *occupies* allows the same bed to be repeated on different dates.

{{% /details %}}

{{% details title="Hint (open it only if you get stuck)" %}}
The prescription needs two things at once: *who cared for whom* and *which medicine*. A relationship between a relationship and an entity is solved with an aggregation.
{{% /details %}}

#### Extension

We need to record which diagnostic tests are requested in each instance of care, and their result. Do you reuse the aggregation? What cardinality does `TEST` have?

{{< solucion id="ud02-048" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 33 · Muebles Serrano: items, bill of materials and warehouses

{{< practica num="33" etiqueta="Exercise" tipo="Autónoma" duracion="3-4 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints + expected tables" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a recursive bill of materials, two weak entities with composite identifiers, a total and disjoint specialisation and a ternary without repeated entities.

{{% /details %}}

#### Context

The furniture factory in *Los Serrano* wants to manage its catalogue, its purchases and its warehouses in a single system.

#### Task

> The furniture business in *Los Serrano* has grown so much that it no longer fits in a notebook.
>
> Everything the factory buys, makes or sells is an item, with a reference code (SKU), a name, the unit of measure and a standard cost; the total cost is calculated from its components. Each item is one and only one of these types: raw material (with its shelf life in days), component (with the reference of its drawing) or finished product (with its sale price). An item can be made up of other items, for which we record how many units go into it, and in turn it can be a component of many others: a chair has four legs, and a leg uses a quantity of wood.
>
> The factory has warehouses with a code, a name and an address (street, postcode and town). A warehouse is divided into locations, which are recognised by the aisle and the shelf within the warehouse (aisle 3, shelf 2 exists in many warehouses) and have a maximum capacity in kilos. Batches of each item are produced or received, numbered within the item, with a manufacturing date and an expiry date. A batch can be spread over several locations, and a location contains batches of several items; the number of units is recorded.
>
> Suppliers are identified by their tax ID (CIF), and have a name and several phone numbers. A supplier supplies many items and an item is supplied by several suppliers, with a price and a delivery time that change over time: each price list is stored with its effective date. Purchase orders are issued by the factory to a single supplier; they have a number, a date and a status, and are made up of lines numbered within the order, with the item ordered, the quantity and the agreed unit price. Not all the items ordered have to be ones the supplier usually supplies.
>
> Warehouse operators (code and name) place batches in locations; for each placement the date and the quantity are recorded. The same operator can place the same batch in the same location on different dates.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `LOCATION`, `BATCH` and `ORDER_LINE` and explain why none of them can have a global code of its own.
3. Model the bill of materials and write the questions it allows you to answer ("what is product X made of?" and "which products is part Y used in?").
4. Compare *stores* and *places*: why is one a binary relationship with an attribute and the other a ternary? What distinguishes each one?
5. Write five constraints, including the one that prevents cycles in the bill of materials.
6. Write the data dictionary for `BATCH` and for the relationship *supplies*.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] *Is made up of* is a recursive N:M relationship with the roles *assembly* and *component* and the attribute `quantity`.
- [ ] `LOCATION` has **two** discriminators, and `BATCH` and `ORDER_LINE` are weak.
- [ ] The specialisation of `ITEM` is **total and disjoint**.
- [ ] *Supplies* has `price_date` as the discriminator of the relationship.
- [ ] *Places* is a ternary with `OPERATOR`, `BATCH` and `LOCATION` with a maximum of N on all three legs.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Giving the location a code of its own: in the text it is identified by aisle and shelf **within the warehouse**.
> - Storing the total cost as a normal attribute instead of a derived one.
> - Forgetting `price_date`: without it the price history cannot be stored.

{{% /details %}}

{{% details title="Hint (open it only if you get stuck)" %}}
In a bill of materials, the relationship links the item to itself; the roles *assembly* and *component* tell you which side is which.
{{% /details %}}

#### Extension

Some parts are made in several versions (v1, v2), and the bill of materials changes depending on the version. Does the version become a weak entity of `ITEM`? What does *is made up of* look like now?

{{< solucion id="ud02-049" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 34 · *Merlí* chess tournaments

{{< practica num="34" etiqueta="Exercise" tipo="Autónoma" duracion="3-4 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints + expected tables" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a four-level chain of weak entities, two relationships between the same entities, a ternary with one leg with a maximum of 1 and a total and disjoint specialisation.

{{% /details %}}

#### Context

The peripatetics club from *Merlí* wants to keep all its chess tournaments, rounds and games in a single database.

#### Task

> Merlí teaches people to think and his peripatetics play chess: the federation now wants to organise its tournaments.
>
> The federation organises tournaments with a code, a name and a venue made up of the city and the country. Each tournament is open (with an entry fee) or closed (with a minimum Elo rating to take part); there are no tournaments of any other type, nor of both types at once. Each tournament is held over several years, and for each edition we know the year, the start and end dates and the prize fund; the edition is always recognised by the tournament and the year.
>
> An edition is divided into numbered rounds, and each round has a date and several games, which are numbered by board. For each game we store the result and the duration in minutes, which is calculated and not stored. A game puts one player with white against another with black; the two relationships are different because the colour matters. It is run by a chief arbiter and helped by several assistant arbiters, who in turn can be chief arbiters of other games.
>
> Players have a licence, a name, a country, a date of birth and several titles (master, grandmaster…). A player registers for the editions they want to play in, with the Elo rating they had when they registered. Each season a player is signed by at most one club; the club has a code, a name and a city, and the player's shirt number for that season is recorded. A player can change club between seasons and a club signs many players.
>
> Each edition awards prizes numbered by position (1st, 2nd…) with an amount, which go to specific players; a prize can only be won by one player, and a player can win several prizes in different editions. Every edition awards at least one prize.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `EDITION`, `ROUND`, `GAME` and `PRIZE`.
3. Explain why *white* and *black* cannot be a single relationship with a `colour` attribute.
4. Work out the cardinalities of *signs* and justify the maximum of 1 for `CLUB`.
5. Write five constraints (a player does not play against themselves, an arbiter does not run a game they play in, the minimum Elo rating in closed tournaments…).
6. Write the data dictionary for `GAME`.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] There are four levels of weakness: `EDITION`, `ROUND`, `GAME` and `PRIZE` (the last one also weak on `EDITION`).
- [ ] `PLAYER` and `GAME` are joined by two relationships, *white* and *black*, both (1,1) for the player.
- [ ] *Signs* is a ternary with `CLUB` with a maximum of 1 and the attribute `shirt_number`.
- [ ] The specialisation of `TOURNAMENT` is **total and disjoint**.
- [ ] `venue` is composite, `titles` is multivalued and `duration_min` is derived.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Modelling a single player–game relationship with a `colour` attribute: it would prevent you from requiring exactly one player per colour.
> - Putting `club` as an attribute of `PLAYER`: a player changes club between seasons.
> - Identifying the game only by its board number: it is repeated in every round.

{{% /details %}}

{{% details title="Hint (open it only if you get stuck)" %}}
For each weak level, ask yourself what you need to point to **a single** element: from the tournament, the year; from the edition, the round; from the round, the board.
{{% /details %}}

#### Extension

The federation wants to store the moves of each game in order. Which new entity do you need, and which entity is it weak on? What is its full identifier?

{{< solucion id="ud02-050" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}


---

### Exercise 35 · Producing a series: from script to broadcast

{{< practica num="35" etiqueta="Exercise" tipo="Autónoma" duracion="3-4 sessions" nivel="3" ra="RA6: a, d, e, h" sgbd="draw.io or paper" entrega="EER diagram + dictionary + constraints + expected tables" >}}

{{% details title="Learning objective (read it when you finish)" %}}


Model a three-level chain of weak entities, a total and overlapping specialisation, a ternary with one leg with a maximum of 1 and a recursive 1:N relationship.

{{% /details %}}

#### Context

The production company behind *La casa de papel*, *Élite* and others wants to keep track of its series, from the script to the broadcast.

#### Task

> The production company behind *La casa de papel*, *Élite* and *Vis a vis* wants to keep track of its series.
>
> For each series we store a code, the title, the year it premiered and its genres (there can be more than one). A series is divided into seasons, numbered within the series, with their year of broadcast; each season has at least one episode, which is numbered within the season and has a title, a duration in minutes and a premiere date. Some series start as spin-offs of another: a series can have many spin-offs, but each spin-off comes from at most one original series.
>
> The people who work on the series have a code, a name, a nationality and a date of birth, and their age is calculated. Each person is an actor (with their height), a director (with their style) or a screenwriter (with their speciality), or several things at once: there are directors who also write and actors who direct. People who do not fit into any of the three groups are not stored. Each episode is directed by a single director, who directs many episodes; it is written by several screenwriters, each of whom is given a percentage of authorship, and each screenwriter writes for many episodes.
>
> Characters belong to a series and are recognised by their name within it (there is an "Alex" in many series), with a description. In a specific episode a character is played by an actor, for whom the minutes on screen are stored; the same character can be played by different actors in different episodes (as a child and as an adult), but never by more than one in the same episode.
>
> Episodes are broadcast on channels (tax ID (CIF) and name), and for each broadcast the date and the audience are recorded; an episode can be broadcast on several channels and several times on the same one. Episodes are also filmed at locations, with a code, a type and an address made up of street, city and country; for each episode and location the number of shooting days is recorded.

{{% details title="Tasks (open them after reading the problem)" %}}


1. Draw the EER diagram in Chen notation.
2. Write the full identifier of `SEASON`, `EPISODE` and `CHARACTER`.
3. Justify the two properties of the specialisation of people with a sentence from the text, and explain the effect of each one when moving to the relational model (UD03).
4. Work out the cardinalities of *plays* by fixing two entities at a time.
5. Write five constraints and decide which attributes of *is broadcast on* form the identification of each broadcast.
6. Write the data dictionary for `EPISODE` and for *plays*.

{{% /details %}}

{{% details title="Check (use it when you finish your diagram)" %}}

{{% comprobacion %}}
- [ ] `SEASON` and `EPISODE` are weak in a chain, and `CHARACTER` is weak on `SERIES`.
- [ ] The specialisation of `PERSON` is **total and overlapping**.
- [ ] *Plays* is a ternary with `ACTOR` with a maximum of 1 and the attribute `screen_minutes`.
- [ ] *Is a spin-off of* is recursive with a maximum of 1 on the original series' side.
- [ ] *Is broadcast on* has `broadcast_date` as its discriminator, because an episode is repeated on the same channel.
{{% /comprobacion %}}

{{% /details %}}

{{% details title="Common mistakes (read them after trying)" %}}


> [!WARNING]
> - Modelling the director of each episode with an N:M relationship: the problem says there is only one.
> - Making `CHARACTER` a strong entity with an invented code: it is identified by its name within the series.
> - Putting `ACTOR` as an attribute of `CHARACTER`: the actor depends on the episode.

{{% /details %}}

{{% details title="Hint (open it only if you get stuck)" %}}
Fix the character and the episode and ask yourself how many actors play it; the answer sets the maximum of the `ACTOR` leg.
{{% /details %}}

#### Extension

Actors can play several characters in the same episode (a double role). What changes in the cardinalities of *plays*?

{{< solucion id="ud02-051" title="Solution: EER diagram in Chen notation (try it before opening it)" />}}
