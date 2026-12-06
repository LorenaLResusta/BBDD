---
title: "Data manipulation and transactions - Practicals"
weight: 2
bookToc: true
---

# UD07 · Practicals

{{< ra "RA4:a,b,c,d,e,f,g,h" "RA6:f" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [7.1 Adding, changing and removing data in EduGest](#practical-71--adding-changing-and-removing-data-in-edugest) | Guided | ●○○ | RA4.a, RA4.b |
| [7.2 Copies, history tables and INSERT … SELECT](#practical-72--copies-history-tables-and-insert--select) | Guided | ●●○ | RA4.c |
| [7.3 Changes with subqueries](#practical-73--changes-with-subqueries) | Independent | ●●○ | RA4.b, RA4.c, RA4.h |
| [7.4 Transaction lab](#practical-74--transaction-lab) | Guided | ●●○ | RA4.e, RA4.f |
| [7.5 Two sessions, one piece of data: concurrency and locks](#practical-75--two-sessions-one-piece-of-data-concurrency-and-locks) | Guided | ●●● | RA4.g, RA4.h |
| [7.6 Loading marks with MERGE](#practical-76--loading-marks-with-merge) | Independent | ●●○ | RA4.b, RA4.c |
| [7.7 Challenge: course promotion script](#practical-77--challenge-course-promotion-script) | Challenge | ●●● | RA4.d, RA4.e, RA4.f, RA4.h |
| [EduGest project · UD07](#edugest-project--ud07-maintenance-scripts) | Project | ●●● | All of RA4 |

> [!IMPORTANT]
> Before **each** practical, restore EduGest by running scripts 01 and 02 of the [project](/guia/proyecto-edugest#4-downloadable-scripts). The numbers of affected rows given here assume the original data.

---

## Practical 7.1 · Adding, changing and removing data in EduGest

{{< practica num="7.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA4: a, b" sgbd="Oracle 26ai · SQL Developer" entrega="p8_1.sql + screenshots of the grid" >}}

#### Objective

Insert, update and delete data with SQL and with the graphical tool, checking at each step the effect of the constraints and the need to commit the changes.

#### Procedure

{{% steps %}}

1. **Add a new student.** Notice that we do not give `student_id`:

    ```sql
    INSERT INTO student (student_number, id_card, name, surnames, birth_date, email, town, group_code)
    VALUES ('10452001', '48123456J', 'Marina', 'López Ortega', DATE '2007-03-14',
            'marinalopez@alu.edugest.es', 'Alicante', '1DAM');

    SELECT student_id, name, surnames FROM student WHERE student_number = '10452001';
    ```

    The generated identifier must be **1001**, because the identity column starts at that value.

2. **Check isolation.** Open a **second connection** (another worksheet with *New session*, `Ctrl+Shift+N`, or SQLcl) and look for Marina. **She does not appear**: the change has not been committed. Go back to the first session and run `COMMIT;`. Repeat the query in the second one: now she appears.

3. **Enrol her** in DAM Databases for 2026-27:

    ```sql
    INSERT INTO enrolment (student_id, module_id, academic_year, enrolment_date)
    VALUES (1001, (SELECT module_id FROM module WHERE code = '0484' AND programme_code = 'DAM'),
            '2026-27', DATE '2026-09-10');
    ```

    What value has `attempt` taken? And `final_mark`? Why?

4. **Test the constraints** with these incorrect statements and write down the error of each one:

    ```sql
    -- a) Duplicate enrolment (same student, module and academic year)
    INSERT INTO enrolment (student_id, module_id, academic_year) VALUES (1001, 2, '2026-27');
    -- b) Academic year with the wrong format
    INSERT INTO enrolment (student_id, module_id, academic_year) VALUES (1001, 3, '2026/27');
    -- c) Mark out of range
    UPDATE enrolment SET final_mark = 11 WHERE student_id = 1001;
    ```

5. **Update** Marina's phone and the group of the three students without a group:

    ```sql
    UPDATE student SET phone = '612345678' WHERE student_id = 1001;     -- 1 row
    SELECT student_id, name FROM student WHERE group_code IS NULL;      -- check first: 3 rows
    UPDATE student SET group_code = '1DAW' WHERE group_code IS NULL;    -- 3 rows
    ```

6. **Edit with the grid.** Open the `STUDENT` table → *Data* tab, change Marina's town to "Elche" and click *Commit* (`F11`). Open the *Statements log* (*View → Log*) and look at the `UPDATE` the tool has generated.

7. **Delete** Marina. What happens to her enrolment? Check the foreign keys in `USER_CONSTRAINTS` first:

    ```sql
    DELETE FROM student WHERE student_id = 1001;
    SELECT COUNT(*) FROM enrolment WHERE student_id = 1001;   -- 0: deleted in cascade
    COMMIT;
    ```

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] Step 4 produces ORA-00001 (`UQ_ENROLMENT`), ORA-02290 (`CK_ENROLMENT_YEAR`) and ORA-02290 (`CK_ENROLMENT_MARK`).
- [ ] The enrolment from step 3 has `attempt = 1` (default value) and `final_mark` set to `NULL`.
- [ ] After step 7, `SELECT COUNT(*) FROM student;` returns 32.
{{% /comprobacion %}}

#### Common mistakes

> [!WARNING]
> - If the second session **hangs** in step 5 or 6, it is trying to change a row locked by the first session, which has not yet run `COMMIT`. You will study this in practical 7.5.
> - Closing SQL Developer with pending changes shows a warning asking you to commit or roll them back. **Read the warning.**

---

## Practical 7.2 · Copies, history tables and INSERT … SELECT

{{< practica num="7.2" tipo="Guiada" duracion="1 session" nivel="2" ra="RA4: c" sgbd="Oracle 26ai · EDUGEST" entrega="p8_2.sql" >}}

#### Objective

Store the result of queries in tables: quick backups, history tables and summary tables.

#### Procedure

{{% steps %}}

1. **Backup with CTAS** before a delicate change:

    ```sql
    CREATE TABLE bak_enrolment AS SELECT * FROM enrolment;
    SELECT COUNT(*) FROM bak_enrolment;     -- 143
    ```

    Compare the constraints of `ENROLMENT` and `BAK_ENROLMENT` in `USER_CONSTRAINTS`. Which ones have been copied?

2. **History table** with its own design, loaded with `INSERT ... SELECT`:

    ```sql
    CREATE TABLE mark_history (
        academic_year    CHAR(7),
        student_number   CHAR(8),
        student_name     VARCHAR2(130),
        programme_code   VARCHAR2(5),
        module_code      CHAR(4),
        final_mark       NUMBER(4,2),
        archived_on      DATE DEFAULT SYSDATE,
        CONSTRAINT pk_mark_history PRIMARY KEY (academic_year, student_number, programme_code, module_code)
    );

    INSERT INTO mark_history (academic_year, student_number, student_name, programme_code, module_code, final_mark)
    SELECT e.academic_year, s.student_number, s.surnames || ', ' || s.name, mo.programme_code, mo.code, e.final_mark
    FROM   enrolment e
           JOIN student s ON s.student_id = e.student_id
           JOIN module mo ON mo.module_id = e.module_id
    WHERE  e.academic_year = '2025-26';
    -- 143 rows created
    COMMIT;
    ```

3. **Summary table** for the dashboard:

    ```sql
    CREATE TABLE group_summary AS
    SELECT s.group_code,
           COUNT(*)                                          AS enrolments,
           SUM(CASE WHEN e.final_mark >= 5 THEN 1 ELSE 0 END) AS passed,
           ROUND(AVG(e.final_mark), 2)                       AS average,
           SYSDATE                                           AS calculated_on
    FROM   enrolment e JOIN student s ON s.student_id = e.student_id
    GROUP  BY s.group_code;

    SELECT group_code, enrolments, passed, average FROM group_summary ORDER BY group_code;
    ```

    | GROUP_CODE | ENROLMENTS | PASSED | AVERAGE |
    |---|---|---|---|
    | 1ASIR | 25 | 21 | 7.07 |
    | 1DAM | 35 | 27 | 6.4 |
    | 1DAW | 30 | 24 | 6.19 |
    | 2DAM | 33 | 23 | 6.17 |
    | 2DAW | 20 | 15 | 5.93 |

4. **Restore from the copy.** Simulate a disaster and recover the data:

    ```sql
    UPDATE enrolment SET final_mark = NULL;   -- disaster: 143 rows
    COMMIT;                                   -- and committed too!

    UPDATE enrolment e
    SET    final_mark = (SELECT b.final_mark FROM bak_enrolment b WHERE b.enrolment_id = e.enrolment_id);
    COMMIT;

    SELECT COUNT(final_mark) FROM enrolment;  -- 137 again
    ```

5. **Clean up:** `DROP TABLE bak_enrolment PURGE; DROP TABLE group_summary PURGE;`

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] `BAK_ENROLMENT` only keeps the `NOT NULL` constraints.
- [ ] `MARK_HISTORY` has 143 rows and its primary key prevents archiving the same academic year twice: repeat the `INSERT` and check that it fails with ORA-00001.
- [ ] After step 4, the marks are back to the original ones.
{{% /comprobacion %}}

#### Extension

Why does the primary key of `MARK_HISTORY` include `programme_code`? Think about module 0484, which exists in both DAM and DAW.

---

## Practical 7.3 · Changes with subqueries

{{< practica num="7.3" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA4: b, c, h" sgbd="Oracle 26ai · EDUGEST" entrega="p8_3.sql (each statement with its checking SELECT)" >}}

#### Objective

Write changes that depend on data from other tables, checking the affected rows before and after.

#### Task

Carry out the tasks **in order** on the original data. For each one write: (1) a `SELECT` that shows the rows that are going to be changed, (2) the modifying statement and (3) a checking `SELECT`. The number of affected rows must match the one given.

| # | Task | Rows |
|---|---|---|
| M1 | Add the student Marina López Ortega (student number 10452001, born on 14/03/2007, from Alicante, group 1DAM) | 1 |
| M2 | Enrol Marina in **all** the 1st-year DAM modules for 2026-27 with a single statement | 5 |
| M3 | Raise to 5 the DAM Databases (`0484`) marks between 4.5 and 5 (5 not included) | 2 |
| M4 | Assign group 1DAW to the students without a group who were born in 2006 | 3 |
| M5 | Make the only teacher in the IT department (Informática) who does not teach any class the tutor of 2ASIR (without writing their identifier) | 1 |
| M6 | Justify all the absences of the student Martina Alemany Vidal | 3 |
| M7 | Delete the justified absences before 1 November 2025 | 5 |
| M8 | Increase the hours of the 2nd-year DAW modules by 10 % (rounded) | 4 |
| M9 | Change the email domain of **all** the teachers from `@edugest.es` to `@iesserragelada.es` | 12 |
| M10 | Remove Adrián Ferri Baeza (id 1). First, count how many rows of **each table** will disappear | 1 + 5 + 3 |

{{% details title="Hints" %}}
- **M2:** `INSERT INTO enrolment (...) SELECT 1001, module_id, '2026-27', ... FROM module WHERE ...`. If Marina does not have id 1001 in your database, get the id with a subquery on her student number.
- **M6:** absences do not store the student: you have to reach them through the enrolment. `WHERE enrolment_id IN (SELECT e.enrolment_id FROM enrolment e JOIN student s ... )`. Martina has 3 absences and one is already justified: with no extra condition 3 rows change; if you add `AND justified = 'N'`, only 2. Both options give the same result.
- **M9:** `REPLACE(email, '@edugest.es', '@iesserragelada.es')`. Does the new email meet the email `CHECK`?
- **M10:** the absences disappear because `fk_absence_enrolment` also has `ON DELETE CASCADE`.
{{% /details %}}

{{< solucion id="ud08-001" title="Solution (M3, M5 and M10)" />}}

#### Check

{{% comprobacion %}}
- [ ] The affected rows match the table. If they do not, do **not** commit: run `ROLLBACK` and review the condition.
- [ ] At the end, `SELECT COUNT(*) FROM student;` returns 32 (33 with Marina minus Adrián) and `SELECT COUNT(*) FROM enrolment;` returns 143 (+5 −5).
- [ ] No statement uses hand-written identifiers when the task asks you to obtain them.

> [!CAUTION]
> M10 deletes academic records in cascade. In a real system the student would not be deleted: they would be marked as **withdrawn** (for example, with a `leaving_date` column) to keep their record. Write a comment in your script proposing this alternative.
{{% /comprobacion %}}

---

## Practical 7.4 · Transaction lab

{{< practica num="7.4" tipo="Guiada" duracion="1 session" nivel="2" ra="RA4: e, f" sgbd="Oracle 26ai" entrega="p8_4.sql + results table" >}}

#### Objective

Check by experiment how `COMMIT`, `ROLLBACK`, `SAVEPOINT`, the implicit commit of DDL and statement-level atomicity work.

#### Preparation

```sql
CREATE TABLE account (
    account_id  CHAR(1)       CONSTRAINT pk_account PRIMARY KEY,
    holder      VARCHAR2(50)  NOT NULL,
    balance     NUMBER(12,2)  NOT NULL CONSTRAINT ck_account_balance CHECK (balance >= 0)
);
INSERT INTO account VALUES ('A', 'Student association', 1000);
INSERT INTO account VALUES ('B', 'End-of-year trip',     200);
INSERT INTO account VALUES ('C', 'Canteen',               50);
COMMIT;
```

#### Procedure

Run each experiment and **predict** the final balances before querying `SELECT * FROM account ORDER BY account_id;`.

| Exp. | Statements | A | B | C |
|---|---|---|---|---|
| 1 | `UPDATE account SET balance = balance - 100 WHERE account_id = 'A';` `UPDATE account SET balance = balance + 100 WHERE account_id = 'B';` `ROLLBACK;` | | | |
| 2 | The same two updates and `COMMIT;` | | | |
| 3 | `UPDATE account SET balance = balance + 10 WHERE account_id = 'C';` `SAVEPOINT s1;` `UPDATE account SET balance = 0;` `ROLLBACK TO SAVEPOINT s1;` `COMMIT;` | | | |
| 4 | `UPDATE account SET balance = balance - 50 WHERE account_id = 'B';` `UPDATE account SET balance = balance - 100 WHERE account_id = 'C';` (fails) `COMMIT;` | | | |
| 5 | `UPDATE account SET balance = balance + 1000 WHERE account_id = 'A';` `CREATE TABLE test_table (x NUMBER);` `ROLLBACK;` | | | |
| 6 | `UPDATE account SET balance = balance - 10;` and end the session **abnormally** (close the terminal window or kill the process). Connect again | | | |

{{< solucion id="ud08-002" title="Expected results" />}}

#### Check

{{% comprobacion %}}
- [ ] You have correctly predicted at least 5 of the 6 experiments. If not, explain where you went wrong.
- [ ] You can explain in your own words **statement-level atomicity** (experiment 4) and why it is dangerous if the application commits without checking for errors.
{{% /comprobacion %}}

#### Extension: the safe transfer

Write the transfer of €500 from A to C as a transaction that does **not** commit anything if either of the two updates does not affect exactly one row. Use `SQL%ROWCOUNT` in an anonymous block (a preview of UD08):

```sql
BEGIN
    UPDATE account SET balance = balance - 500 WHERE account_id = 'A';
    IF SQL%ROWCOUNT <> 1 THEN ROLLBACK; RAISE_APPLICATION_ERROR(-20001, 'Source account does not exist'); END IF;
    UPDATE account SET balance = balance + 500 WHERE account_id = 'Z';     -- account that does not exist
    IF SQL%ROWCOUNT <> 1 THEN ROLLBACK; RAISE_APPLICATION_ERROR(-20002, 'Target account does not exist'); END IF;
    COMMIT;
END;
/
```

---

## Practical 7.5 · Two sessions, one piece of data: concurrency and locks

{{< practica num="7.5" tipo="Guiada" duracion="2 sessions" nivel="3" ra="RA4: g, h" sgbd="Oracle 26ai · two simultaneous sessions (two worksheets with their own session or two SQLcl terminals) + SYSTEM" entrega="Completed timelines + screenshots" >}}

#### Objective

Watch live the effects of the different locking policies and isolation levels.

#### Preparation

Use the `ACCOUNT` table from practical 7.4, restored to A = 1000, B = 200, C = 50. Open **two sessions** as `EDUGEST`: **S1** and **S2**. In SQL Developer, open the second worksheet with *Unshared SQL Worksheet* (`Ctrl+Shift+N`); otherwise both worksheets share the same session and you will see nothing.

#### Experiment 1 · Reads are not blocked

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = 0 WHERE account_id = 'A';` | |
| 2 | | `SELECT balance FROM account WHERE account_id = 'A';` → ? |
| 3 | `COMMIT;` | |
| 4 | | `SELECT balance FROM account WHERE account_id = 'A';` → ? |

{{% details title="Result" %}}
At t2, S2 sees **1000** without waiting: Oracle shows it the last committed version. At t4 it sees **0**. There are no dirty reads and no blocked readers.
{{% /details %}}

#### Experiment 2 · Writes on the same row wait

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = balance + 100 WHERE account_id = 'B';` | |
| 2 | | `UPDATE account SET balance = balance + 200 WHERE account_id = 'B';` → ? |
| 3 | As `SYSTEM`, in a third session: `SELECT sid, username, blocking_session, event FROM v$session WHERE username = 'EDUGEST';` | |
| 4 | `COMMIT;` | → what happens in S2? |
| 5 | | `COMMIT;` and query B's balance |

{{% details title="Result" %}}
At t2, S2 is left **waiting**. At t3 you will see that S2's session has `blocking_session` equal to S1's SID and the event `enq: TX - row lock contention`. At t4, S2 carries on. B's final balance is 200 + 100 + 200 = **500**: no update is lost because each `UPDATE` reads the **current** value when it runs.
{{% /details %}}

#### Experiment 3 · The lost update (in the application)

We simulate two applications that **read** the balance, calculate the new value **outside** the database and write it:

| t | S1 | S2 |
|---|---|---|
| 1 | `SELECT balance FROM account WHERE account_id = 'C';` → 50 | |
| 2 | | `SELECT balance FROM account WHERE account_id = 'C';` → 50 |
| 3 | `UPDATE account SET balance = 80 WHERE account_id = 'C';` (50 + 30) | |
| 4 | `COMMIT;` | |
| 5 | | `UPDATE account SET balance = 70 WHERE account_id = 'C';` (50 + 20) |
| 6 | | `COMMIT;` |

The final balance is **70**: S1's deposit of 30 has been lost. Repeat the experiment with the two solutions and check that the final balance is 100:

{{< tabs >}}
{{% tab "Pessimistic: FOR UPDATE" %}}
At t1 and t2, both sessions read with `SELECT balance FROM account WHERE account_id = 'C' FOR UPDATE;`. S2 **waits** at t2 until S1 commits at t4, and then reads 80. It writes 80 + 20 = 100.
{{% /tab %}}
{{% tab "Optimistic: check when writing" %}}
At t5, S2 writes `UPDATE account SET balance = 70 WHERE account_id = 'C' AND balance = 50;` → **0 rows**: the balance is no longer the one it read. The application reads again (80) and writes `... SET balance = 100 WHERE account_id = 'C' AND balance = 80;` → 1 row.
{{% /tab %}}
{{< /tabs >}}

#### Experiment 4 · NOWAIT and WAIT

| t | S1 | S2 |
|---|---|---|
| 1 | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE;` | |
| 2 | | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE NOWAIT;` → ? |
| 3 | | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE WAIT 3;` → ? |
| 4 | `ROLLBACK;` | |

{{% details title="Result" %}}
t2: immediate error `ORA-00054: resource busy and acquire with NOWAIT specified or timeout expired`. t3: it waits 3 seconds and gives `ORA-30006: resource busy; acquire with WAIT timeout expired`. They are useful in applications that must not hang.
{{% /details %}}

#### Experiment 5 · Deadlock

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = balance - 1 WHERE account_id = 'A';` | |
| 2 | | `UPDATE account SET balance = balance - 1 WHERE account_id = 'B';` |
| 3 | `UPDATE account SET balance = balance + 1 WHERE account_id = 'B';` (waits) | |
| 4 | | `UPDATE account SET balance = balance + 1 WHERE account_id = 'A';` |
| 5 | → ? | |

{{% details title="Result" %}}
After a few seconds, Oracle detects the cycle and one of the sessions (usually the one that started waiting first, S1) receives `ORA-00060: deadlock detected while waiting for resource`. Only **that statement** is rolled back: the session still holds the lock on row A and must run `ROLLBACK`. Repeat the experiment making **both** sessions update A first and then B: the deadlock disappears (S2 simply waits).
{{% /details %}}

#### Experiment 6 · Consistent report with READ ONLY

| t | S1 (head of studies, report) | S2 (school office) |
|---|---|---|
| 1 | `SET TRANSACTION READ ONLY;` `SELECT SUM(balance) FROM account;` | |
| 2 | | `UPDATE account SET balance = balance + 1000 WHERE account_id = 'A';` `COMMIT;` |
| 3 | `SELECT SUM(balance) FROM account;` → same value as at t1? | |
| 4 | `COMMIT;` and repeat the sum | |

#### Check

{{% comprobacion %}}
- [ ] You have completed the six timelines with the results obtained.
- [ ] You have taken a screenshot of the `v$session` query from experiment 2 showing the blocked session.
- [ ] For each experiment, you explain which concurrency problem appears or is avoided.
{{% /comprobacion %}}

---

## Practical 7.6 · Loading marks with MERGE

{{< practica num="7.6" tipo="Autónoma" duracion="1 session" nivel="2" ra="RA4: b, c" sgbd="Oracle 26ai · SQL Developer import wizard" entrega="p8_6.sql + marks_0484_dam.csv" >}}

#### Context

The DAM Databases teacher hands in the final marks in a CSV file. Some enrolments already had a mark (it must be updated if it has changed) and a new student has joined who was not enrolled.

#### Task

1. Create the file `marks_0484_dam.csv` with this content:

    ```text
    STUDENT_NUMBER,MARK
    10450037,5.25
    10450074,5
    10450111,8
    10450148,7
    10452001,6.5
    ```

2. Create the staging table `mark_load_0484 (student_number CHAR(8), mark NUMBER(4,2))` and **import** the file with the SQL Developer wizard (right-click → *Import Data*).
3. Write a `MERGE` that, for each row of the CSV, updates the mark of the 2025-26 enrolment in DAM module 0484 **only if it is different**.
4. For student number 10452001, who has no 2025-26 enrolment, the `MERGE` must do nothing: write a query that detects it as an **incident**.
5. Run the `MERGE` twice. How many rows are merged each time?

#### Check

- [ ] The first run merges **3** rows (10450111 already had an 8) and the second, **0**.
- [ ] The incidents query returns student number 10452001.

{{% details title="Hint: the MERGE" %}}
```sql
MERGE INTO enrolment e
USING (SELECT c.mark, en.enrolment_id
       FROM   mark_load_0484 c
              JOIN student s    ON s.student_number = c.student_number
              JOIN enrolment en ON en.student_id = s.student_id
              JOIN module mo    ON mo.module_id = en.module_id
       WHERE  mo.code = '0484' AND mo.programme_code = 'DAM' AND en.academic_year = '2025-26') o
ON (e.enrolment_id = o.enrolment_id)
WHEN MATCHED THEN UPDATE SET e.final_mark = o.mark
                  WHERE e.final_mark IS NULL OR e.final_mark <> o.mark;
```
{{% /details %}}

---

## Practical 7.7 · Challenge: course promotion script

{{< practica num="7.7" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA4: d, e, f, h" sgbd="Oracle 26ai · SQLcl" entrega="promotion_2026_27.sql + output (SPOOL) + oral defence" >}}

#### Objective

Design a transactional script that carries out a complex task in a safe, verifiable and repeatable way.

#### Context

The 2025-26 academic year has ended and the head of studies must prepare 2026-27 for the **first-year** students. The rules are:

1. First-year students with **at most one** pending module **move up** to second year. A module is pending if its 2025-26 mark is lower than 5 or has not been given.
2. Students who move up are moved to the second-year group of their programme (1DAM → 2DAM...) and enrolled in **all** the second-year modules of their programme, in their first attempt.
3. **All** first-year students (whether they move up or not) are enrolled for 2026-27 in their **pending** modules, with the attempt after the one they had.
4. Enrolment date: 10 September 2026.

#### Task

Write `promotion_2026_27.sql` with this structure:

```sql
WHENEVER SQLERROR EXIT SQL.SQLCODE ROLLBACK
SPOOL promotion_2026_27.log

-- 0. Preliminary checks (they change nothing)
--    · Are there already 2026-27 enrolments? If so, the script must not run.
--    · List of the students who move up and of those who do not.

-- 1. Enrolments in pending modules (rule 3)
-- 2. Second-year enrolments (rule 2) — before changing the group!
-- 3. Group change (rule 2)

-- 4. Verifications: expected counts
-- 5. COMMIT
SPOOL OFF
```

#### Check

With the original EduGest data, your script must obtain exactly:

| Check | Expected value |
|---|---|
| First-year students who move up | 12 (4 from 1DAM, 4 from 1DAW, 4 from 1ASIR) |
| Pending-module enrolments inserted | 18 |
| Second-year enrolments inserted | 36 (20 for DAM and 16 for DAW) |
| `STUDENT` rows with their group changed | 12 |
| Total 2026-27 enrolments | 54 |
| Students per group after the script | 1ASIR 1 · 1DAM 3 · 1DAW 2 · 2ASIR 4 · 2DAM 10 · 2DAW 9 · no group 3 |

- [ ] Running the script **a second time** changes nothing (it stops at the preliminary checks).
- [ ] If you cause an error halfway through (for example, by changing the name of a table), **no** change is left applied.
- [ ] You explain why the 1ASIR students who move up do not get second-year enrolments (hint: check which ASIR modules exist) and what the school should do.

{{% details title="Hint: order matters" %}}
If you change the group **before** inserting the enrolments, you will no longer know who was in first year, and you will not be able to tell the students who move up from those who were already in second year. Another professional option is to calculate the list of students who move up first and store it in a **global temporary table** (`CREATE GLOBAL TEMPORARY TABLE ... ON COMMIT PRESERVE ROWS`) created **outside** the script.
{{% /details %}}

{{% details title="Hint: stop the script if it has already run" %}}
```sql
DECLARE
    v_n NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_n FROM enrolment WHERE academic_year = '2026-27';
    IF v_n > 0 THEN
        RAISE_APPLICATION_ERROR(-20100, 'There are already ' || v_n || ' enrolments for 2026-27');
    END IF;
END;
/
```
With `WHENEVER SQLERROR EXIT`, the error ends the script.
{{% /details %}}

---

## EduGest project · UD07: maintenance scripts

{{< practica num="EduGest-7" tipo="Proyecto" duracion="Cross-cutting work (1 week)" nivel="3" ra="RA4: a-h" sgbd="Oracle 26ai · SQLcl" entrega="edugest/08_maintenance/*.sql + docs/08-transactions.md" >}}

#### Task

1. **2026-27 data.** Run your promotion script (practical 7.7) and add a script `enrol_new_students.sql` that adds **ten** new first-year students with their enrolments, in a single transaction.
2. **Logical removal.** Add a `leaving_date` column to `STUDENT` and write the script that removes a student **without deleting** their record. Change the UD05 views so that they do not show students who have left.
3. **Concurrency policy.** In `08-transactions.md`, decide and justify the locking strategy (pessimistic or optimistic) for three operations of the application: entering marks, enrolling and recording absences.
4. **Integrity.** Review your catalogue of constraints (UD03-UD05): can any of them be implemented with a deferred constraint or with a transactional script? Document what is left for UD08.

#### Check

{{% comprobacion %}}
- [ ] All the scripts are transactional: an error leaves the database as it was.
- [ ] No script contains DDL between DML statements of the same transaction.
- [ ] The concurrency strategy is justified with arguments from practical 7.5.
{{% /comprobacion %}}
