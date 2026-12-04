---
title: "Storage systems and DBMS - Practicals"
weight: 2
bookToc: true
---

# UD01 · Practicals

{{< ra "RA1:a,b,c,d,e,f,g,h,i,j" "RA2:a" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [1.1 From the spreadsheet to the DBMS](#practical-11--from-the-spreadsheet-to-the-dbms) | Guided | ●○○ | RA1.a, RA1.d |
| [1.2 First contact with Oracle](#practical-12--first-contact-with-oracle-inside-a-dbms) | Guided | ●●○ | RA1.e, RA2.a |
| [1.3 Choosing a DBMS for each case](#practical-13--choosing-a-dbms-for-each-case) | Independent | ●●○ | RA1.b, RA1.f |
| [1.4 Designing data distribution](#practical-14--designing-data-distribution) | Independent | ●●○ | RA1.c, RA1.g, RA1.h |
| [1.5 Data protection audit](#practical-15--data-protection-audit) | Challenge | ●●● | RA1.i |
| [1.6 From data to decisions](#practical-16--from-data-to-decisions) | Independent | ●○○ | RA1.j |
| [EduGest project · UD01](#edugest-project--ud01-analysis-report) | Project | ●●○ | RA1.d, RA1.i |

---

## Practical 1.1 · From the spreadsheet to the DBMS

{{< practica num="1.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA1: a, d" sgbd="Spreadsheet (LibreOffice Calc / Excel)" entrega="Document with the answers" >}}

#### Objective

Detect the problems caused by storing information in separate files and justify with technical arguments why an organisation needs a database management system.

#### Context

The **Lingua** language academy runs everything with a spreadsheet that the secretary and two teachers share by email. Each row is a student's registration on a course:

| row | student | phone | email | course | teacher | teacher_phone | price | paid |
|---|---|---|---|---|---|---|---|---|
| 1 | Ana Ruiz | 611222333 | ana@mail.com | English B1 | John Smith | 699111222 | €90 | Yes |
| 2 | Ana Ruiz | 611222333 | ana.ruiz@mail.com | French A2 | Marie Blanc | 699333444 | €80 | No |
| 3 | Luis Gil | 622333444 | luis@mail.com | English B1 | John Smith | 699111222 | €90 | Yes |
| 4 | Eva Mora | 633444555 | eva@mail.com | English B1 | Jhon Smith | 699111000 | €95 | Yes |
| 5 | Luis Gil | 622333444 | luis@mail.com | German A1 | | | 100 | Yes |

In addition, the English teacher keeps **his own copy** of the file on his laptop, where he adds his students' marks.

#### Requirements

- Having read sections 3 and 4 of the theory (traditional files and DBMS).
- A spreadsheet to reproduce the table (optional).

#### Task

Analyse the sheet and give reasoned answers:

1. Find at least **four inconsistencies** in the data. Give the row and column of each one.
2. Identify the **redundancy**: what data is repeated, and how many times would the sheet have to be changed if John Smith changed his phone number?
3. Describe an **insertion anomaly**, an **update anomaly** and a **deletion anomaly** with specific examples from this sheet.
4. What problems does the English teacher's **own copy** cause?
5. What happens if the secretary and a teacher open and save the file at the same time?
6. Write a paragraph for the academy's management that justifies using a DBMS. Use at least five of the DBMS functions described in the theory.

#### Procedure

{{% steps %}}

1. **Look for different values for the same fact.** Go through the sheet column by column. Ask yourself: "Can this item have only one correct value?". For example, a person's email or the price of a course.

2. **Count the repetitions.** For each entity (student, teacher, course), note how many rows repeat its data. That is redundancy.

3. **Think about operations, not data.** To find anomalies, imagine three situations: adding a new course that has no students yet, changing the price of English B1, and removing the only student on a course.

4. **Link each problem to a DBMS function.** For example: redundancy ↔ integrated data design; simultaneous access ↔ concurrency control.

{{% /steps %}}

{{% details title="Hint for question 3" %}}
- **Insertion:** can the *Italian A1* course be recorded with its price if no student has registered yet?
- **Update:** if English B1 goes up to €95, how many rows have to change? What happens if one is forgotten?
- **Deletion:** if Luis Gil drops German (row 5), what information about the German course disappears?
{{% /details %}}

#### Check

{{% comprobacion %}}
Your answer is complete if:

- [ ] You find the inconsistencies in Ana's email (rows 1 and 2), in the teacher's name and phone (row 4), in the price of English B1 (row 4) and in the price format (row 5, no "€").
- [ ] You state that John Smith's phone would have to be changed in **3 rows**.
- [ ] The three anomalies are explained with an example from the sheet, not with a generic definition.
- [ ] The final paragraph mentions concurrency, integrity, security, data independence and backups.

{{< solucion id="ud01-001" title="Suggested solution" />}}
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - Confusing **redundancy** with **inconsistency**. Redundancy is repeating a piece of data; inconsistency is when its copies do not match. The first causes the second.
> - Answering with copied definitions instead of examples from the sheet. Criterion RA1.d asks you to **assess** the usefulness of the DBMS in a specific case.

#### Extension

Propose how you would split the sheet into **several tables** so that each piece of data appears only once. You do not need formal notation: just say which columns would go in each table and how they are related. Keep the proposal: we will review it in UD04 (normalisation).

---

## Practical 1.2 · First contact with Oracle: inside a DBMS

{{< practica num="1.2" tipo="Guiada" duracion="3 sessions" nivel="2" ra="RA1: e · RA2: a, h" sgbd="Oracle AI Database 26ai Free · Docker · SQL Developer or SQLcl" entrega="Output file (SPOOL) + answers" >}}

#### Objective

Install a real DBMS and recognise in it the elements studied in the theory: instance and database, processes, memory, data files, data dictionary, users and sessions.

#### Context

You join the EduGest systems department. Before you start developing, your manager asks you to get the environment running and write a short **technical sheet** for the database server.

#### Requirements

- Docker Desktop (Windows/macOS) or Docker Engine (Linux) working.
- 8 GB of RAM and 15 GB of free disk space.
- The [environment setup](/guia/entorno) guide.

#### Procedure

{{% steps %}}

1. **Install and start Oracle AI Database 26ai Free** following the [environment guide](/guia/entorno#2-oracle-ai-database-26ai-free-in-a-container). Wait for the message `DATABASE IS READY TO USE!`.

2. **Connect as `SYSTEM` to the `FREEPDB1` service** and turn on session logging to keep the evidence:

    ```sql
    SPOOL p1_2_output.txt
    SHOW USER
    SHOW CON_NAME
    ```

3. **Identify the version and the instance.** An *instance* is the set of processes and memory that provides the service; the *database* is the files on disk.

    ```sql
    SELECT banner_full FROM v$version;

    SELECT instance_name, host_name, version_full, status, startup_time
    FROM   v$instance;

    -- Pluggable databases (multitenant)
    SELECT con_id, name, open_mode FROM v$pdbs;
    ```

4. **Look at the background processes.** Each one corresponds to a component in the theory:

    ```sql
    SELECT name, description
    FROM   v$bgprocess
    WHERE  paddr <> '00'
    AND    name IN ('PMON', 'SMON', 'DBW0', 'LGWR', 'CKPT', 'MMON', 'RECO')
    ORDER  BY name;
    ```

5. **Check the memory and the block size.** The block is the smallest unit of reading and writing on disk (internal level of ANSI/SPARC).

    ```sql
    SELECT name, value
    FROM   v$parameter
    WHERE  name IN ('db_block_size', 'sga_target', 'pga_aggregate_target', 'processes');
    ```

6. **Find the physical files** of the pluggable database:

    ```sql
    SELECT tablespace_name, file_name, ROUND(bytes / 1024 / 1024) AS mb
    FROM   dba_data_files
    ORDER  BY tablespace_name;

    SELECT tablespace_name, contents, status FROM dba_tablespaces;
    ```

    Check that they really exist from your computer's terminal:

    ```bash
    docker exec oracle26ai ls -lh /opt/oracle/oradata/FREE/FREEPDB1
    ```

7. **Query the data dictionary.** It is the database that describes the database (metadata).

    ```sql
    SELECT COUNT(*) AS dictionary_views FROM dictionary;

    SELECT table_name, comments
    FROM   dictionary
    WHERE  table_name IN ('USER_TABLES', 'USER_CONSTRAINTS', 'DBA_USERS', 'V$SESSION');
    ```

8. **Identify the users and the open sessions:**

    ```sql
    SELECT username, account_status, created
    FROM   dba_users
    WHERE  oracle_maintained = 'N'
    ORDER  BY created;

    SELECT sid, username, program, status
    FROM   v$session
    WHERE  username IS NOT NULL;
    ```

    Open **a second connection** (for example, SQL Developer and SQLcl at the same time) and repeat the last query. What changes?

9. **Close the log** with `SPOOL OFF`.

{{% /steps %}}

> [!TIP]
> Views whose names start with `V$` are **dynamic performance views**: they show the state of the instance in memory at that moment. Those starting with `DBA_`, `ALL_` and `USER_` make up the **data dictionary**: they describe the objects stored in the database.

#### Questions

1. What is the difference between the **instance** `FREE` and the **database** `FREEPDB1`?
2. Match each process from step 4 with a DBMS function (writing data, logging transactions, recovery after a failure...).
3. What is the block size? Why does a DBMS read blocks and not individual rows?
4. At which level of the ANSI/SPARC architecture would you place the `.dbf` files from step 6? And the `USER_TABLES` view?
5. How many users not maintained by Oracle are there? Which user would you use to work on the project, and why should you **not** use `SYSTEM`?

#### Check

{{% comprobacion %}}
- [ ] `v$version` shows *Oracle AI Database 26ai Free*.
- [ ] `v$pdbs` shows `FREEPDB1` in `READ WRITE` mode.
- [ ] At least the `PMON`, `SMON`, `DBW0`, `LGWR` and `CKPT` processes appear.
- [ ] The file `p1_2_output.txt` contains the output of every query.
- [ ] When you open the second connection, one more session appears in `v$session`.

{{< solucion id="ud01-002" title="Solution to the questions" />}}
{{% /comprobacion %}}

#### Common mistakes

| Error | Cause | Solution |
|---|---|---|
| `ORA-00942: table or view does not exist` when querying `v$...` | You are connected as a user without administration privileges | Connect as `SYSTEM` |
| `ORA-12514` | The database is still starting or you mistyped the service | Wait and use `FREEPDB1` |
| `docker: Error response from daemon: Conflict` | A container with that name already exists | `docker start oracle26ai` instead of `docker run` |

#### Extension

Run `docker stats oracle26ai` while you run several queries. Note how much memory the container uses and relate it to the `sga_target` parameter. Then run the `edugest_00_user.sql` script from the [EduGest project](/guia/proyecto-edugest) and check that the new user appears in `dba_users`.

---

## Practical 1.3 · Choosing a DBMS for each case

{{< practica num="1.3" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA1: b, d, f" sgbd="Web browser (official documentation, DB-Engines)" entrega="Comparison report (max. 4 pages)" >}}

#### Objective

Classify DBMSs with technical criteria and justify which one suits different professional situations.

#### Context

A software consultancy receives four jobs and asks you for a reasoned recommendation of the storage system for each one.

#### Task

| Case | Description |
|---|---|
| **A. Offline recipe app** | Android app that stores recipes and shopping lists on the phone. It must work without Internet. A single user. |
| **B. Online shop** | Catalogue of 5,000 products, orders, payments and invoices. Several employees work at the same time. Payments cannot be left half-done. |
| **C. Professional network** | Millions of users. The main feature is recommending "second- and third-degree" contacts (friends of friends). |
| **D. Greenhouse monitoring** | 3,000 sensors send temperature and humidity every 10 seconds. Charts are viewed by time range. |

For each case:

1. Classify the need by **data model**, **number of users**, **location** and **purpose** (OLTP, OLAP or other).
2. Propose **two** specific DBMSs and compare them in a table: model, licence, deployment (local, cloud), transaction support and latest stable version (check the official website).
3. Recommend one and justify the decision in a paragraph. Also say what you would **lose** with the other option.

Finish with a summary table and a conclusion: is there one DBMS that is best for everything?

#### Check

{{% comprobacion %}}
- [ ] Each case has a classification, a comparison, a recommendation and the drawback of the alternative.
- [ ] Versions and licences come from official sources and are cited with the date you checked them.
- [ ] At least one case uses a relational DBMS and at least another one a non-relational one.
- [ ] Case B justifies the need for **ACID transactions**.

{{% details title="Hint: where to start" %}}
- Look at the keywords in each description: "offline" and "a single user" → embedded; "payments cannot be left half-done" → transactions; "friends of friends" → relationships between nodes; "every 10 seconds" and "time range" → time series.
- [DB-Engines](https://db-engines.com/en/ranking) ranks hundreds of DBMSs by model and popularity. Use it as a starting point, but check the data on each product's official website.
{{% /details %}}
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> Choosing the "most popular" DBMS or "the one I know" is not a justification. Each recommendation must be based on a feature of the case.

#### Extension

Add a case E of your own, based on a real company near you (for example, the one where you do your work placement), and solve it with the same outline.

---

## Practical 1.4 · Designing data distribution

{{< practica num="1.4" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA1: c, g, h" sgbd="Paper or draw.io (conceptual SQL)" entrega="Document with the design" >}}

#### Objective

Decide when to distribute a database and design a fragmentation policy that follows the completeness, reconstruction and disjointness rules.

#### Context

**FarmaRed** is a chain of pharmacies with sites in Valencia, Alicante and Castellón. Each site has its own server. The central customer table is:

```text
CUSTOMER(customer_id, id_card, name, surnames, phone, province,
         dispensing_history, allergies, loyalty_points)
```

- Each pharmacy serves mainly customers from its own province.
- The marketing department (in Valencia) needs `customer_id`, `name`, `province` and `loyalty_points` for **all** customers.
- Only pharmacy staff may see `dispensing_history` and `allergies`.

#### Task

1. Justify whether a **distributed** database makes sense or a **centralised** one is enough. Consider availability if the connection between sites goes down.
2. Design a **horizontal fragmentation** of `CUSTOMER` by province. Write the condition of each fragment and the node where it is stored.
3. Design a **vertical fragmentation** that separates the health data. Which column must be repeated in every fragment? Why?
4. Combine them into a **mixed fragmentation** and draw the result (nodes and fragments).
5. Write in **conceptual** SQL how the complete table would be rebuilt (use `UNION ALL` and `JOIN`).
6. Check that your design follows the three fragmentation rules.
7. Would you replicate any fragment? Justify your answer.

#### Check

- [ ] Each horizontal fragment has a condition, and together they cover every province without overlapping.
- [ ] The vertical fragments share the primary key `customer_id`.
- [ ] The reconstruction uses `UNION ALL` for the horizontal fragments and `JOIN` for the vertical ones.
- [ ] The design takes into account that health data is a **special category** under the GDPR.

{{< solucion id="ud01-003" title="Partial solution: reconstruction" />}}

#### Extension

Find out what **sharding** is in MongoDB and what role the *shard key* plays. Which field would you choose as the key in FarmaRed? What would happen if you chose `id_card`?

---

## Practical 1.5 · Data protection audit

{{< practica num="1.5" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA1: i · RA6: h" sgbd="Documentation (GDPR, LOPDGDD, AEPD guides)" entrega="Audit report + oral defence (5 min)" >}}

#### Objective

Identify the data protection legislation that affects a database and turn its principles into specific technical measures.

#### Context

The school is going to replace its spreadsheets with EduGest. The management asks you for a **preliminary audit** to make sure the design complies with the GDPR from the start.

#### Task

Use the [EduGest requirements](/guia/proyecto-edugest#1-requirements-interview-with-the-head-of-studies) and these new requests from the school:

- The counselling department wants to record **diagnoses of special educational needs**.
- They want to store a **photograph** of each student for the ID card.
- A driving-school company has offered money for the emails and phone numbers of the adult students.
- Former students' data is kept "forever".

Write a report with:

1. A **personal data inventory** for EduGest: a table with the data item, the data subject, whether it is a special category and its purpose.
2. A **simplified record of processing activities** (art. 30 GDPR): controller, purposes, categories of data and data subjects, recipients, retention periods and security measures.
3. For each new request, state whether it is lawful, what conditions it would require and what changes it would involve in the database.
4. At least **six technical measures** you will apply in the following units, stating the unit (for example: "a view without contact data for teachers, UD05").
5. The procedure the school would follow in the event of a **personal data breach**.

#### Check

{{% comprobacion %}}
- [ ] Regulation (EU) 2016/679 and Organic Law 3/2018 are cited correctly.
- [ ] The diagnoses are identified as **health data** (special category).
- [ ] Handing data to the driving school is rejected, with the reason explained.
- [ ] A retention period is proposed, along with what to do when it ends (erasure or anonymisation).
- [ ] The technical measures are specific and verifiable.

{{% details title="Hint: where to find the information" %}}
The Spanish Data Protection Agency (AEPD) publishes practical guides for schools and templates for the record of processing activities. Look for the education section on [aepd.es](https://www.aepd.es/). Remember that the **legal basis** for processing academic data in a public school is the performance of a task carried out in the public interest, not consent.
{{% /details %}}
{{% /comprobacion %}}

#### Extension

Design how you would **anonymise** former students' data so that statistics (for example, pass rate per programme and year) can still be produced without keeping personal data.

---

## Practical 1.6 · From data to decisions

{{< practica num="1.6" tipo="Autónoma" duracion="1 session" nivel="1" ra="RA1: j" sgbd="Spreadsheet (pivot tables)" entrega="Spreadsheet + 3 conclusions" >}}

#### Objective

Recognise what a business intelligence process is and how an analytical use (OLAP) differs from a transactional one (OLTP).

#### Context

The head of studies wants to know whether the pass rate in *Databases* depends on the shift or the programme.

#### Task

1. Create a spreadsheet table with these columns and at least 40 made-up rows: `academic_year`, `programme`, `shift`, `module`, `mark`.
2. With a **pivot table**, compute the average mark and the number of passes per programme and shift.
3. Create a chart that shows it.
4. Write three conclusions the head of studies could use to make decisions.
5. Answer: why is it not a good idea to run these analyses directly on the database the office uses to enrol students every day? Relate it to OLTP/OLAP.

#### Check

{{% comprobacion %}}
- [ ] The pivot table groups by two dimensions (programme and shift).
- [ ] The conclusions are based on the data, not on opinions.
- [ ] The answer to question 5 mentions the impact on performance and historical data.

> [!TIP]
> What you have just done with the pivot table is a **summary query**. In UD06 you will write it in SQL with `GROUP BY` and `AVG`.
{{% /comprobacion %}}

---

## EduGest project · UD01: analysis report

{{< practica num="EduGest-1" tipo="Proyecto" duracion="Cross-unit work (1 week)" nivel="2" ra="RA1: c, d, f, i" sgbd="Markdown document in the repository" entrega="edugest/docs/01-analysis.md" >}}

#### Objective

Start the cross-unit project with an analysis of the current system and the technical justification of the solution.

#### Task

Read the [EduGest requirements](/guia/proyecto-edugest) and write `01-analysis.md` with these sections:

1. **Current situation.** The school uses one spreadsheet per programme and an absence spreadsheet for each teacher. Describe three specific problems this causes.
2. **System users.** Identify the profiles (office, teachers, tutors, head of studies, students, database administrator) and what each one needs to do. Relate them to the user profiles of a DBMS.
3. **Proposed solution.** Type of DBMS (model, location, licence) and justification. Explain why we will use Oracle for the relational part.
4. **Data protection.** A summary of the conclusions of practical 1.5 applied to EduGest.
5. **Glossary.** Ten terms from the unit with your own definition.

#### Check

{{% comprobacion %}}
- [ ] The document is in the repository, in Markdown, and reads well on GitHub or GitLab.
- [ ] Each user profile has at least two specific operations.
- [ ] The choice of DBMS is based on features of the case, not on preferences.
{{% /comprobacion %}}
