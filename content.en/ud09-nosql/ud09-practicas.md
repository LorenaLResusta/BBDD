---
title: "NoSQL databases - Practicals"
weight: 2
bookToc: true
---

# UD09 · Practicals

{{< ra "RA7:a,b,c,d,e" "RA1:b" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [9.1 Setting up MongoDB](#practical-91--setting-up-mongodb) | Guided | ●○○ | RA7.c, RA7.e |
| [9.2 CRUD on the student records](#practical-92--crud-on-the-student-records) | Guided | ●○○ | RA7.d, RA7.e |
| [9.3 Queries with operators, subdocuments and arrays](#practical-93--queries-with-operators-subdocuments-and-arrays) | Independent | ●●○ | RA7.d, RA7.e |
| [9.4 Aggregations: the same report in SQL and in MongoDB](#practical-94--aggregations-the-same-report-in-sql-and-in-mongodb) | Guided | ●●○ | RA7.d, RA7.e |
| [9.5 Document modelling of a catalogue](#practical-95--document-modelling-of-a-catalogue) | Independent | ●●● | RA7.c, RA7.d |
| [9.6 Other models: key-value and graphs](#practical-96--other-models-key-value-and-graphs) | Independent | ●●○ | RA7.a, RA7.b |
| [9.7 Challenge: relational or NoSQL?](#practical-97--challenge-relational-or-nosql) | Challenge | ●●● | RA7.a, RA7.b, RA1.b |
| [EduGest project · UD09](#edugest-project--ud09-the-document-student-record) | Project | ●●● | All of RA7 |

> [!IMPORTANT]
> We will use **MongoDB Community Server 8.0** in Docker, `mongosh` and **MongoDB Compass**. The results given assume that you have loaded {{< recurso "nosql/en/edugest_mongo_en.js" >}} and have not modified the data (load it again before each practical: the script drops and recreates the collections).

---

## Practical 9.1 · Setting up MongoDB

{{< practica num="9.1" tipo="Guiada" duracion="1 session" nivel="1" ra="RA7: c, e" sgbd="MongoDB 8.0 · Docker · mongosh · Compass" entrega="Screenshots + answers" >}}

#### Objective

Install the server, connect with the two client tools and recognise the elements of a document database.

#### Procedure

{{% steps %}}

1. **Start the server** (if you did not do it in the environment guide):

    ```bash
    docker run -d --name mongo8 -p 27017:27017 -v mongo-data:/data/db mongodb/mongodb-community-server:8.0-ubi9
    docker exec -it mongo8 mongosh --eval "db.version()"
    ```

2. **Load the EduGest data**:

    ```bash
    docker exec -i mongo8 mongosh < edugest_mongo_en.js
    # student_records: 32 · teachers: 12 · programmes: 4
    ```

3. **Explore with `mongosh`**:

    ```javascript
    show dbs
    use edugest
    show collections
    db.student_records.findOne({ _id: 1 })
    db.student_records.findOne({ _id: 30 })
    db.programmes.findOne({ _id: "SMR" })
    db.student_records.stats().size          // size in bytes
    db.student_records.getIndexes()
    ```

4. **Explore with Compass.** Connect to `mongodb://localhost:27017`. Open `edugest.student_records`, switch between the *List*, *JSON* and *Table* views and use the **Schema** tab (*Analyze*) to see which fields the collection has and in what percentage of documents each one appears.

{{% /steps %}}

#### Questions

1. Compare the documents with `_id` 1 and 30. Which fields does one have that the other does not? How would that difference be represented in Oracle?
2. Which indexes does the collection have? Who created them?
3. According to the Compass *Schema* tab, in what percentage of student records does the `idCard` field appear? And `group`?
4. What BSON type is `birthDate`? And `mark`?

#### Check

{{% comprobacion %}}
- [ ] `db.student_records.countDocuments()` returns 32.
- [ ] You identify that the only index is the one on `_id`, created automatically.
- [ ] `idCard` appears in 87.5 % of the documents (28 of 32) and `group` in 90.6 % (29 of 32).
{{% /comprobacion %}}

---

## Practical 9.2 · CRUD on the student records

{{< practica num="9.2" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA7: d, e" sgbd="MongoDB 8.0 · mongosh" entrega="p10_2.mongodb.js" >}}

#### Objective

Carry out the four basic operations on documents with subdocuments and arrays, and compare each one with its SQL equivalent.

#### Procedure

{{% steps %}}

1. **Create.** Insert Marina López (see the example in section 5.1 of the [theory](/ud09-nosql/ud09-teoria)) and two more students with `insertMany`. One of them **without** `_id`: what value does MongoDB assign to it?

2. **Read.** Write and run:

    ```javascript
    db.student_records.find({ "group.code": "1DAW" }, { _id: 0, name: 1, surnames: 1 }).sort({ surnames: 1 })
    db.student_records.countDocuments({ town: "Alicante" })          // 13 (not counting the new ones)
    db.student_records.find({}, { name: 1, birthDate: 1 }).sort({ birthDate: 1 }).limit(3)
    ```

3. **Update.**

    ```javascript
    // a) Add a phone number to the student who has none (Paula, _id 4)
    db.student_records.updateOne({ _id: 4 }, { $set: { "contact.phone": "612345678" } })

    // b) Mark all of 2DAW as "on work placement"
    db.student_records.updateMany({ "group.code": "2DAW" }, { $set: { onWorkPlacement: true } })   // 5

    // c) Correct Adrián's (_id 1) Bases de datos mark with the positional operator
    db.student_records.updateOne(
      { _id: 1, "enrolments.module.code": "0484" },
      { $set: { "enrolments.$.mark": 5 } })

    // d) Add an absence to that same enrolment
    db.student_records.updateOne(
      { _id: 1, "enrolments.module.code": "0484" },
      { $push: { "enrolments.$.absences": { date: ISODate("2026-05-20"), hours: 2, justified: false } } })

    // e) Remove the onWorkPlacement field from everyone
    db.student_records.updateMany({}, { $unset: { onWorkPlacement: "" } })
    ```

4. **Check** each change with `findOne` and a suitable projection, for example:

    ```javascript
    db.student_records.findOne({ _id: 1 }, { "enrolments.module.code": 1, "enrolments.mark": 1 })
    ```

5. **Delete.** Delete the students you inserted in step 1 with **a single** command. Hint: `{ _id: { $in: [...] } }` does not work for the one that had no `_id`. Use the student number (`studentNumber`).

6. **Equivalents.** For each command in steps 2, 3a, 3b and 5, write the equivalent SQL statement in EduGest-Oracle. Which of operations 3c and 3d needs **another table** in SQL?

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] The student inserted without `_id` gets an `ObjectId("...")`.
- [ ] 3b reports `matchedCount: 5, modifiedCount: 5` and 3e `modifiedCount: 5`.
- [ ] After step 3c, Adrián's 0484 enrolment has `mark: 5` and the rest of his enrolments have not changed.
- [ ] At the end, `countDocuments()` is 32 again.
{{% /comprobacion %}}

#### Common errors

| Error | Cause |
|---|---|
| `MongoServerError: E11000 duplicate key error` | You are inserting an `_id` that already exists |
| `Update document requires atomic operators` | You have forgotten `$set` in an `updateOne` |
| The update "does nothing" (`matchedCount: 0`) | The filter does not match: check capital letters, types (`"1"` is not `1`) and dot notation |

---

## Practical 9.3 · Queries with operators, subdocuments and arrays

{{< practica num="9.3" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA7: d, e" sgbd="MongoDB 8.0 · mongosh or Compass" entrega="p10_3.mongodb.js" >}}

#### Task

Solve each query. Check that you get the result given.

| # | Query | Expected result |
|---|---|---|
| N1 | How many students are in a group of the DAM programme? | 13 |
| N2 | Name, surnames and date of birth of the students born before 2005, from oldest to youngest | 10 documents; the first, Sara Amorós Guillem |
| N3 | Students from Elche or from El Campello (use `$in`) | 6 |
| N4 | `_id` of the students **without a phone** | 4, 10, 16, 22, 28 |
| N5 | Students with **some** enrolment without a mark | 3, 8, 11, 17, 23, 28 |
| N6 | Students with a 10 | Aitana (_id 29) |
| N7 | Students with **more than 5** enrolments (use `$expr` and `$size`) | Nerea, Hugo and Lucía |
| N8 | Students whose first surname starts with "Ib" (use `$regex`) | 4 documents |
| N9 | Teachers who teach some module in 2DAM (`teachers` collection) | Javier, Lucía, Andrés and Raúl |
| N10 | Teachers who do **not** teach any class | `_id` 108 to 112 |
| N11 | Programmes with some module of more than 200 hours | DAM, DAW and ASIR |
| N12 | The three youngest students | Manuel, Alba and Víctor |

{{% details title="Hint: the N5 trap" %}}
First try `db.student_records.find({ "enrolments.mark": { $exists: false } })`. It returns `_id` 30, 31 and 32: the documents in which **no** element of the array has a `mark` (because their array is empty!). For "**some** element without a mark" you need `$elemMatch`:

```javascript
db.student_records.find({ enrolments: { $elemMatch: { mark: { $exists: false } } } }, { name: 1 })
```
{{% /details %}}

{{< solucion id="ud10-001" title="Solution to N7 and N9" />}}

#### Check

{{% comprobacion %}}
- [ ] The twelve queries give the expected result.
- [ ] You explain in your own words the difference between N5 with and without `$elemMatch`.
- [ ] For N4 and N10 you explain what their SQL equivalent would be (`IS NULL`, `NOT EXISTS`/`LEFT JOIN`).
{{% /comprobacion %}}

---

## Practical 9.4 · Aggregations: the same report in SQL and in MongoDB

{{< practica num="9.4" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA7: d, e" sgbd="MongoDB 8.0 · Compass (Aggregations) · Oracle 26ai" entrega="p10_4.mongodb.js + p10_4.sql + comparison" >}}

#### Objective

Build aggregation pipelines stage by stage and compare their result and readability with the equivalent SQL query.

#### Procedure

{{% steps %}}

1. **Build the pipeline in Compass.** Open `student_records` → *Aggregations* tab. Add the stages one by one and look at the preview of each one:

    ```javascript
    [
      { $group: { _id: "$town", students: { $sum: 1 } } },
      { $sort: { students: -1, _id: 1 } }
    ]
    ```

    It must match practical 6.6 (Alicante 13, Mutxamel 6...). Export the pipeline to code with the *Export to language* button.

2. **Bases de datos average by programme** (`$unwind` + `$match` after the `$unwind`):

    ```javascript
    db.student_records.aggregate([
      { $unwind: "$enrolments" },
      { $match: { "enrolments.module.code": "0484" } },
      { $group: { _id: "$enrolments.module.programme",
                  graded: { $sum: { $cond: [ { $eq: [ { $type: "$enrolments.mark" }, "missing" ] }, 0, 1 ] } },
                  average: { $avg: "$enrolments.mark" } } },
      { $project: { graded: 1, average: { $round: ["$average", 2] } } },
      { $sort: { _id: 1 } }
    ])
    ```

    ```text
    [ { _id: 'DAM', graded: 7, average: 5.93 },
      { _id: 'DAW', graded: 6, average: 5.92 } ]
    ```

3. **The five people with the most hours of absence** (double `$unwind`):

    ```javascript
    db.student_records.aggregate([
      { $unwind: "$enrolments" },
      { $unwind: "$enrolments.absences" },
      { $group: { _id: "$_id",
                  student: { $first: { $concat: ["$name", " ", "$surnames"] } },
                  hours: { $sum: "$enrolments.absences.hours" } } },
      { $sort: { hours: -1, _id: 1 } },
      { $limit: 5 }
    ])
    ```

    | _id | student | hours |
    |---|---|---|
    | 1 | Adrián Ferri Baeza | 8 |
    | 10 | Nerea Cerdá Tomás | 8 |
    | 9 | Martina Alemany Vidal | 7 |
    | 14 | Carla Valero Cerdá | 6 |
    | 7 | Valeria Quiles Marco | 5 |

4. **Failed enrolments by group.** Write it yourself. Result: 1ASIR 3, 1DAM 7, 1DAW 5, 2DAM 8, 2DAW 4.

5. **Students by programme name with `$lookup`** on the `programmes` collection. Result: DAM 13, DAW 11, ASIR 5.

6. **Write in SQL (Oracle)** the queries of steps 2 to 5 and compare: number of lines, readability and what feels more natural to you in each case.

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] The five pipelines give the results shown, and the SQL queries give the same ones.
- [ ] You can explain why the `$match` in step 2 goes **after** the `$unwind`.
- [ ] In step 3 you explain why a `$sort` on `_id` is needed as well as on `hours` (there is a tie in fifth place).

> [!WARNING]
> MongoDB's `$round` rounds values that are **exactly** halfway to the **even** number (*round half to even*): `$round: [2.345, 2]` gives 2.34. Oracle's `ROUND` rounds up (2.35). There are no ties of this kind in the EduGest data, but bear it in mind when comparing reports.
{{% /comprobacion %}}

---

## Practical 9.5 · Document modelling of a catalogue

{{< practica num="9.5" tipo="Autónoma" duracion="2 sessions" nivel="3" ra="RA7: c, d" sgbd="MongoDB 8.0" entrega="Design document + script with validator, data and queries" >}}

#### Objective

Design a document database from the **query patterns**, justifying what is embedded and what is referenced.

#### Context

An online computer equipment shop wants to migrate its catalogue to MongoDB. The products are very different from one another:

- Laptops: processor, RAM, storage, screen, weight.
- Mice: connection (USB/Bluetooth), DPI, whether it is wireless.
- Monitors: inches, resolution, refresh rate, panels.
- All of them have: reference, name, brand, price, stock and one or more categories.
- Customers leave **reviews** (rating from 1 to 5, text, date). Some products have thousands.

Most frequent queries:

1. Product page with its features and the **5 most recent reviews**.
2. List by category with filters by price and brand.
3. Average rating of each product.

#### Task

1. Design the collections and the structure of the documents. Justify each decision to embed or reference according to the queries.
2. Explain how you would obtain the "average rating" without recalculating it in every query (hint: **computed field** pattern updated with each new review).
3. Create the `products` collection with a `$jsonSchema` **validator** that requires the common fields, `price >= 0` and `stock` as a non-negative integer.
4. Insert at least **10 products** of three different types and 20 reviews.
5. Write the three frequent queries and create the indexes that speed them up. Check with `explain("executionStats")` that they use `IXSCAN`.
6. Compare with a relational design: how many tables would be needed for the variable features? (Think of the *entity-attribute-value* pattern or of one table per product type.)

#### Check

{{% comprobacion %}}
- [ ] Reviews are **not** embedded without limit in the product (16 MB problem); at most, the last 5.
- [ ] The validator rejects a product with a negative price.
- [ ] The queries use indexes.

{{% details title="Hint: \"subset\" pattern" %}}
Store all the reviews in a `reviews` collection (with the product reference) and, in addition, embed in the product a `latestReviews` array with the 5 most recent ones. When adding a review: insert it into `reviews` and update the product with `$push` + `$each` + `$sort` + `$slice: 5`, and `$inc` the number of reviews and the sum of ratings.
{{% /details %}}
{{% /comprobacion %}}

---

## Practical 9.6 · Other models: key-value and graphs

{{< practica num="9.6" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA7: a, b" sgbd="Redis/Valkey (Docker) · Neo4j (Docker or Sandbox)" entrega="Report with screenshots" >}}

#### Objective

Experiment briefly with two other types of NoSQL databases to assess their strengths and their limitations.

#### Part A · Key-value with Valkey (Redis-compatible)

```bash
docker run -d --name valkey -p 6379:6379 valkey/valkey:8
docker exec -it valkey valkey-cli
```

```text
SET session:abc123 "student_id=1;role=ALUMNO"
EXPIRE session:abc123 1800        # expires in 30 minutes
TTL session:abc123
INCR visits:portal                # atomic counter
HSET student:1 name "Adrián" group "1DAM"
HGETALL student:1
KEYS student:*                    # only for testing! in production use SCAN
```

Answer: how would you find "all the students in 1DAM"? What would you need to have stored to be able to do it?

#### Part B · Graphs with Neo4j

Create a small EduGest graph (5 students, 3 modules, 2 teachers) and solve with Cypher:

```text
CREATE (a:Student {id:1, name:'Adrián'}), (b:Student {id:2, name:'Rubén'}),
       (db:Module {code:'0484'}), (pr:Module {code:'0485'}),
       (marta:Teacher {name:'Marta'}), (lucia:Teacher {name:'Lucía'}),
       (a)-[:ENROLLED_IN {mark:4.75}]->(db), (b)-[:ENROLLED_IN {mark:4.75}]->(db),
       (a)-[:ENROLLED_IN {mark:7.25}]->(pr),
       (marta)-[:TEACHES]->(db), (lucia)-[:TEACHES]->(pr);

MATCH (a:Student {name:'Adrián'})-[:ENROLLED_IN]->(m)<-[:TEACHES]-(t) RETURN m.code, t.name;
MATCH (a:Student)-[:ENROLLED_IN]->(m)<-[:ENROLLED_IN]-(c:Student) WHERE a.name = 'Adrián' RETURN DISTINCT c.name;
```

#### Conclusion

Complete a table with the four models (relational, document, key-value and graph) and, for each one, give: structure, language, a query where it excels and a query where it struggles.

---

## Practical 9.7 · Challenge: relational or NoSQL?

{{< practica num="9.7" tipo="Reto" duracion="1 session + defence" nivel="3" ra="RA7: a, b · RA1: b" sgbd="—" entrega="Decision report (1 page per case) + oral defence" >}}

#### Task

For each case, recommend the model (or combination of models) and justify it with arguments about **data structure**, **queries**, **consistency**, **scalability** and **cost**. Also state what you would **lose** with the rejected alternative.

1. **Conselleria's virtual registry office** (the regional education authority): enrolments from all the secondary schools in the Comunitat Valenciana, with official mark records and certificates.
2. **Collaborative notes app** for students: each note has text, images, variable tags, comments and versions.
3. **Air quality sensors** in every classroom of the school: CO₂, temperature and humidity every 30 seconds, queried by time intervals.
4. **Vocational programme recommender**: "students who studied the same as you and have your interests chose...".
5. **Shopping cart** of the shop in practical 9.5.

#### Check

{{% comprobacion %}}
- [ ] No recommendation is based on "it is more modern" or "it is faster" without explaining why.
- [ ] At least one case proposes **polyglot persistence** (two models at the same time) and explains how they are kept in sync.
- [ ] You use the decision table from the theory as a starting point, not as an automatic rule.
{{% /comprobacion %}}

---

## EduGest project · UD09: the document student record

{{< practica num="EduGest-9" tipo="Proyecto" duracion="Cross-cutting work (2 weeks)" nivel="3" ra="RA7: a-e" sgbd="Oracle 26ai · MongoDB 8.0" entrega="edugest/10_nosql/ + docs/10-nosql.md" >}}

#### Task

1. **Export.** Write an Oracle query that generates, for each student, their record in **JSON** using Oracle's SQL/JSON functions (`JSON_OBJECT`, `JSON_ARRAYAGG`). Export the result to a file and import it into MongoDB (Compass → *Add data* → *Import JSON*, or `mongoimport`).

    ```sql
    SELECT JSON_OBJECT(
             '_id'           VALUE s.student_id,
             'studentNumber' VALUE s.student_number,
             'name'          VALUE s.name,
             'enrolments'    VALUE (
                 SELECT JSON_ARRAYAGG(JSON_OBJECT('academicYear' VALUE e.academic_year,
                                                  'module' VALUE mo.code,
                                                  'mark' VALUE e.final_mark ABSENT ON NULL))
                 FROM enrolment e JOIN module mo ON mo.module_id = e.module_id
                 WHERE e.student_id = s.student_id)
             ABSENT ON NULL RETURNING CLOB) AS student_record
    FROM student s;
    ```

2. **Validation.** Add to the collection a `$jsonSchema` validator consistent with the Oracle constraints (8-digit student number, mark between 0 and 10, attempt from 1 to 4).
3. **Queries.** Rewrite five of your UD06 reports in MongoDB and compare the results.
4. **Indexes.** Create the necessary indexes and show the plans (`explain`).
5. **Final report** (`10-nosql.md`): advantages and disadvantages of the document model for EduGest, which parts of the system would make sense in MongoDB and which should stay in Oracle, and how they would be kept in sync.

#### Check

{{% comprobacion %}}
- [ ] The 32 imported student records match the Oracle data.
- [ ] The validator rejects a mark of 11.
- [ ] The five queries give the same results in both systems.
- [ ] The final report justifies the decisions with technical criteria.

> [!TIP]
> Oracle 23ai and 26ai include **JSON Relational Duality Views**, which let you query and modify relational data **as if it were JSON documents**, with all the integrity guarantees of the relational model. Research this feature: it is a good example of how the boundary between SQL and NoSQL is becoming increasingly blurred.
{{% /comprobacion %}}
