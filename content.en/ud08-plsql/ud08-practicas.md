---
title: "Programming with PL/SQL - Practicals"
weight: 2
bookToc: true
---

# UD08 · Practicals

{{< ra "RA5:a,b,c,d,e,f,g,h,i,j" "RA4:d,h" "RA6:h" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [8.1 First blocks: a student record](#practical-81--first-blocks-a-student-record) | Guided | ●○○ | RA5.b, RA5.c, RA5.e, RA5.g |
| [8.2 EduGest function library](#practical-82--edugest-function-library) | Guided | ●●○ | RA5.e, RA5.f |
| [8.3 Enrolment procedure with exceptions](#practical-83--enrolment-procedure-with-exceptions) | Guided | ●●○ | RA5.f, RA5.g, RA5.j |
| [8.4 Cursors: report cards and reports](#practical-84--cursors-report-cards-and-reports) | Independent | ●●○ | RA5.g, RA5.i |
| [8.5 Integrity and audit triggers](#practical-85--integrity-and-audit-triggers) | Guided | ●●● | RA5.h, RA6.h, RA4.h |
| [8.6 Challenge: the mutating table](#practical-86--challenge-the-mutating-table) | Challenge | ●●● | RA5.h, RA5.i |
| [8.7 Scheduled jobs](#practical-87--scheduled-jobs) | Guided | ●●○ | RA5.a, RA5.d, RA5.h |
| [8.8 Challenge: the admin office package](#practical-88--challenge-the-admin-office-package) | Challenge | ●●● | RA5.d, RA5.f, RA5.j, RA4.d |
| [EduGest project · UD08](#edugest-project--ud08-server-side-logic) | Project | ●●● | All of RA5, RA6.h |

> [!IMPORTANT]
> - Work as `EDUGEST` on the original data (scripts 01 and 02).
> - Turn on the output in every session: `SET SERVEROUTPUT ON` (in SQL Developer, also *View → Dbms Output* and the **+** button for the connection).
> - Save **each** subprogram in its own `.sql` file ending in `/`. That way you can recompile it and keep it under version control.

---

## Practical 8.1 · First blocks: a student record

{{< practica num="8.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA5: b, c, e, g" sgbd="Oracle 26ai · SQL Developer and SQLcl" entrega="p9_1.sql + output" >}}

#### Objective

Write and run anonymous blocks with variables, `SELECT INTO` queries, DBMS functions and control structures.

#### Walkthrough

{{% steps %}}

1. **Minimal block and system variables:**

    ```sql
    SET SERVEROUTPUT ON
    BEGIN
        DBMS_OUTPUT.PUT_LINE('User: ' || USER);
        DBMS_OUTPUT.PUT_LINE('Date: ' || TO_CHAR(SYSDATE, 'DD/MM/YYYY HH24:MI'));
        DBMS_OUTPUT.PUT_LINE('Client host: ' || SYS_CONTEXT('USERENV', 'HOST'));
    END;
    /
    ```

2. **A student's data** with `%ROWTYPE` and a substitution variable:

    ```sql
    DECLARE
        r_student  student%ROWTYPE;
        v_age      NUMBER;
    BEGIN
        SELECT * INTO r_student FROM student WHERE student_id = &student_id;
        v_age := TRUNC(MONTHS_BETWEEN(DATE '2026-10-06', r_student.birth_date) / 12);

        DBMS_OUTPUT.PUT_LINE('RECORD ' || r_student.student_number);
        DBMS_OUTPUT.PUT_LINE(RPAD('-', 40, '-'));
        DBMS_OUTPUT.PUT_LINE('Student:  ' || r_student.surnames || ', ' || r_student.name);
        DBMS_OUTPUT.PUT_LINE('Group:    ' || NVL(r_student.group_code, 'no group'));
        DBMS_OUTPUT.PUT_LINE('Age:      ' || v_age || ' years');
    END;
    /
    ```

    SQLcl will ask `Enter value for student_id:`. Type **20**.

3. **Add statistics** with `SELECT INTO` of aggregate functions and a condition:

    ```sql
        -- (inside the previous block; declare v_average NUMBER and v_hours NUMBER)
        SELECT ROUND(AVG(final_mark), 2) INTO v_average
        FROM   enrolment WHERE student_id = r_student.student_id;

        SELECT NVL(SUM(a.hours), 0) INTO v_hours
        FROM   absence a JOIN enrolment e ON e.enrolment_id = a.enrolment_id
        WHERE  e.student_id = r_student.student_id;

        DBMS_OUTPUT.PUT_LINE('Average:  ' || NVL(TO_CHAR(v_average), 'no marks'));
        DBMS_OUTPUT.PUT_LINE('Absences: ' || v_hours || ' hours');

        IF v_hours >= 10 THEN
            DBMS_OUTPUT.PUT_LINE('WARNING: risk of losing continuous assessment');
        ELSIF v_hours > 0 THEN
            DBMS_OUTPUT.PUT_LINE('Has recorded absences');
        ELSE
            DBMS_OUTPUT.PUT_LINE('No absences');
        END IF;
    ```

4. **Run the script from SQLcl** with `@p9_1.sql` and compare it with running it in SQL Developer.

{{% /steps %}}

#### Checks

For student 20 the output must be:

```text
RECORD 10450740
----------------------------------------
Student:  Sala Brotons, Mateo
Group:    2DAW
Age:      23 years
Average:  7.13
Absences: 5 hours
Has recorded absences
```

- [ ] With student 30 (no group and no enrolments) the block shows "no group", "no marks" and "No absences".
- [ ] With student 999 you get `ORA-01403: no data found`. Add an `EXCEPTION` section that shows "Student 999 does not exist".

#### Common mistakes

| Symptom | Cause |
|---|---|
| The block finishes without showing anything | `SET SERVEROUTPUT ON` is missing or the Dbms Output panel is not active |
| SQLcl keeps waiting and shows a line number | The final `/` is missing |
| `PLS-00103: Encountered the symbol ...` | Syntax error: usually a forgotten `;` or an `END IF` that is not closed |

---

## Practical 8.2 · EduGest function library

{{< practica num="8.2" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA5: e, f" sgbd="Oracle 26ai" entrega="functions/*.sql + tests" >}}

#### Objective

Create reusable user-defined functions and use them both in PL/SQL and in SQL queries.

#### Walkthrough

Create these functions (the first two are in the [theory](/ud08-plsql/ud08-teoria), section 8):

| Function | Parameters | Returns |
|---|---|---|
| `fn_grade` | mark | `'NC'`, `'Insuficiente'`... `'Sobresaliente'` (Spanish grade names) |
| `fn_age` | birth date, reference date (`SYSDATE` by default) | Age in completed years |
| `fn_student_average` | student id, academic year (`'2025-26'` by default) | Average mark with 2 decimals, or `NULL` if the student has no marks |
| `fn_absence_hours` | student id, only justified or not (`'S'`/`'N'`, `'N'` by default) | Total absence hours (0 if there are none) |
| `fn_full_name` | student id | `'Surnames, Name'`, or `NULL` if the student does not exist (without raising an error) |

{{< solucion id="ud09-001" title="Solution for fn_student_average and fn_full_name" />}}

#### Checks

Run this query. The result must match:

```sql
SELECT student_id, fn_full_name(student_id) AS student,
       fn_student_average(student_id) AS average,
       fn_grade(fn_student_average(student_id)) AS grade,
       fn_absence_hours(student_id, 'N') + fn_absence_hours(student_id, 'S') AS absence_hours
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY student_id;
```

| STUDENT_ID | STUDENT | AVERAGE | GRADE | ABSENCE_HOURS |
|---|---|---|---|---|
| 20 | Sala Brotons, Mateo | 7.13 | Notable | 5 |
| 21 | Carbonell Soriano, Elena | 5.44 | Suficiente | 1 |
| 22 | Planelles Marco, Sofía | 5.56 | Suficiente | 4 |
| 23 | Amorós Guillem, Sara | 5.42 | Suficiente | 3 |
| 24 | Verdú Castelló, Nicolás | 6 | Bien | 0 |

- [ ] `SELECT fn_full_name(999) FROM dual;` returns `NULL` without an error.
- [ ] `SELECT fn_student_average(30) FROM dual;` returns `NULL` (student with no enrolments).
- [ ] `SELECT object_name, status FROM user_objects WHERE object_type = 'FUNCTION';` shows the five functions as `VALID`.

#### Extension

What happens if you try to use, in a `SELECT`, a function that runs an `INSERT`? Try it and write down the error (`ORA-14551`). Why does Oracle prevent it?

---

## Practical 8.3 · Enrolment procedure with exceptions

{{< practica num="8.3" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA5: f, g, j" sgbd="Oracle 26ai" entrega="pr_enrol.sql + test suite" >}}

#### Objective

Implement a stored procedure that validates business rules and reports errors in a controlled way.

#### Walkthrough

{{% steps %}}

1. **Create `pr_enrol`** exactly as it appears in the [theory](/ud08-plsql/ud08-teoria) (section 10.5).

2. **Run the test suite.** Each test shows the expected result:

    | # | Call | Expected result |
    |---|---|---|
    | P1 | `pr_enrol(1, 2, '2026-27')` | Correct. Attempt 2 |
    | P2 | The same call again | `ORA-20013`: already enrolled |
    | P3 | `pr_enrol(1, 12, '2026-27')` | `ORA-20010`: the module belongs to DAW |
    | P4 | `pr_enrol(30, 2, '2026-27')` | `ORA-20012`: student without a group |
    | P5 | `pr_enrol(999, 2, '2026-27')` | `ORA-20012` |
    | P6 | `pr_enrol(1, 999, '2026-27')` | `ORA-20012` |
    | P7 | `pr_enrol(1, 3, '2026/27')` | `ORA-02290` (`CK_ENROLMENT_YEAR`): the constraint detects it, not the procedure |
    | P8 | Enrol student 1 in module 4 in the years `'2026-27'`, `'2027-28'`, `'2028-29'` and `'2029-30'` | The first three create attempts 2, 3 and 4; the fourth (attempt 5) gives `ORA-20011` |

3. **Check the state** after the tests:

    ```sql
    SELECT module_id, academic_year, attempt FROM enrolment
    WHERE  student_id = 1 AND academic_year <> '2025-26'
    ORDER  BY module_id, academic_year;
    ROLLBACK;
    ```

{{% /steps %}}

#### Checks

{{% comprobacion %}}
- [ ] The eight tests give the expected result.
- [ ] After the tests and before the `ROLLBACK` there are 4 new enrolments for student 1: module 2 (attempt 2) and module 4 (attempts 2, 3 and 4).
- [ ] You can explain why the procedure does not run `COMMIT`.

{{% details title="Why does P8 fail on the fourth call?" %}}
Student 1 already had an enrolment in module 4 in 2025-26 (attempt 1). The procedure calculates the attempt as `MAX(attempt) + 1`, so the calls for 2026-27, 2027-28 and 2028-29 create attempts 2, 3 and 4. A fifth attempt is not allowed.
{{% /details %}}
{{% /comprobacion %}}

#### Extension

Add a parameter `p_force BOOLEAN DEFAULT FALSE` that allows skipping the programme rule (enrolment authorised by the head of studies). Can this procedure be called from SQL\*Plus with a `BOOLEAN`? And from Oracle 23ai?

---

## Practical 8.4 · Cursors: report cards and reports

{{< practica num="8.4" tipo="Autónoma" duracion="2 sessions" nivel="2" ra="RA5: g, i" sgbd="Oracle 26ai" entrega="pr_report_card.sql + pr_absence_alert.sql + outputs" >}}

#### Task

**1. Report card.** Create `pr_report_card(p_student_id)` that shows a student's report card using an **explicit cursor** over their enrolments. For student 20 the output must be:

```text
REPORT CARD · Academic year 2025-26
Student: Sala Brotons, Mateo (2DAW)
-------------------------------------------------------------
0612 Desarrollo web en entorno cliente              6.50  Bien
0613 Desarrollo web en entorno servidor             5.25  Suficiente
0614 Despliegue de aplicaciones web                 7.50  Notable
0615 Diseño de interfaces web                       9.25  Sobresaliente
-------------------------------------------------------------
Modules: 4 · Passed: 4 · Average: 7.13
```

Hints: `RPAD(name, 45)` aligns columns; `TO_CHAR(mark, '90.00')` formats the mark; use `fn_grade` and `fn_student_average` from practical 8.2; count the passed modules inside the loop.

**2. Report cards for a group.** Create `pr_group_report_cards(p_group_code)` that goes through the students in the group with a **cursor `FOR` loop** and calls `pr_report_card` for each one.

**3. Absence alert.** Create `pr_absence_alert(p_threshold NUMBER DEFAULT 4)` that, with a **cursor with parameters**, shows the students whose **unjustified** absence hours are equal to or greater than the threshold, and that ends by saying how many students it has found.

#### Checks

{{% comprobacion %}}
- [ ] `EXEC pr_absence_alert(5);` finds 2 students: Martina Alemany Vidal (6) and Valeria Quiles Marco (5).
- [ ] `EXEC pr_absence_alert;` (default threshold, 4) finds 5 students.
- [ ] `EXEC pr_group_report_cards('2ASIR');` gives no error and shows that the group has no students.
- [ ] The explicit cursor is also closed if an error occurs (an `EXCEPTION` section that checks `%ISOPEN`).
{{% /comprobacion %}}

---

## Practical 8.5 · Integrity and audit triggers

{{< practica num="8.5" tipo="Guiada" duracion="3 sessions" nivel="3" ra="RA5: h · RA6: h · RA4: h" sgbd="Oracle 26ai" entrega="triggers/*.sql + test matrix" >}}

#### Objective

Use triggers to implement change auditing and the EduGest constraints that could not be declared in the logical model (UD03 catalogue).

#### Walkthrough

{{% steps %}}

1. **Mark auditing.** Create the `MARK_AUDIT` table and the `trg_mark_audit` trigger from the [theory](/ud08-plsql/ud08-teoria) (section 11.2). Extend it so that it also records the session **IP address** (`SYS_CONTEXT('USERENV', 'IP_ADDRESS')`) and the **operation type** (`'U'` for mark changes; add the `DELETE` event and record `'D'`).

2. **R1 · The head belongs to the department** (both sides of the rule):

    - `trg_department_head` on `DEPARTMENT` (theory, section 11.3).
    - `trg_teacher_change_dept` on `TEACHER`: prevents moving a teacher who is head of their current department to another department.

    ```sql
    CREATE OR REPLACE TRIGGER trg_teacher_change_dept
    BEFORE UPDATE OF department_id ON teacher
    FOR EACH ROW
    WHEN (NEW.department_id <> OLD.department_id)
    DECLARE
        v_n NUMBER;
    BEGIN
        SELECT COUNT(*) INTO v_n FROM department
        WHERE  head_id = :OLD.teacher_id AND department_id = :OLD.department_id;
        IF v_n > 0 THEN
            RAISE_APPLICATION_ERROR(-20021,
                'Teacher ' || :OLD.teacher_id || ' is head of their department: assign another head first');
        END IF;
    END;
    /
    ```

3. **R3 · No absences before the enrolment date.** Write `trg_absence_date` (`BEFORE INSERT OR UPDATE OF absence_date ON absence`) that looks up the `enrolment_date` and rejects the absence with `-20022` if it is earlier.

4. **Data normalisation.** Create `trg_student_normalise` (theory, section 11.4).

5. **Run the test matrix** and write down the result:

    | # | Statement | Expected result |
    |---|---|---|
    | T1 | `UPDATE enrolment SET final_mark = 6 WHERE enrolment_id = 10002;` | 1 row; 1 record in `MARK_AUDIT` (4.75 → 6) |
    | T2 | `UPDATE enrolment SET final_mark = 6 WHERE enrolment_id = 10002;` (again) | 1 row; **no** new record (the value does not change) |
    | T3 | `UPDATE department SET head_id = 111 WHERE department_id = 1;` | `ORA-20020` |
    | T4 | `UPDATE department SET head_id = 102 WHERE department_id = 1;` | Correct |
    | T5 | `UPDATE teacher SET department_id = 2 WHERE teacher_id = 102;` | `ORA-20021` (after T4, 102 is head) |
    | T6 | `UPDATE teacher SET department_id = 2 WHERE teacher_id = 108;` | Correct (108 is not head) |
    | T7 | `INSERT INTO absence (enrolment_id, absence_date, hours) VALUES (10001, DATE '2025-08-01', 2);` | `ORA-20022` |
    | T8 | `INSERT INTO student (student_number, name, surnames, birth_date, email) VALUES ('10459999', '  marina ', 'lópez ortega', DATE '2007-01-01', ' Marina@Mail.COM ');` | It is stored as "Marina", "López Ortega", "marina@mail.com" |
    | T9 | `UPDATE enrolment SET final_mark = final_mark WHERE student_id = 2;` | 5 rows; no audit record |

6. Finish with `ROLLBACK` and check that the audit has also been undone. Why? How would you keep the audit record even if the transaction is rolled back? (Hint: `PRAGMA AUTONOMOUS_TRANSACTION`.)

{{% /steps %}}

#### Checks

{{% comprobacion %}}
- [ ] The whole matrix matches the expected results.
- [ ] `SELECT trigger_name, status FROM user_triggers;` shows all the triggers as `ENABLED`.
- [ ] Each trigger has a comment that cites the catalogue constraint (R1, R3...) it implements.

> [!WARNING]
> If you get `ORA-200xx` errors when you reload the data with script 02, your triggers are rejecting some sample data or the loading order. Disable them before a bulk load (`ALTER TABLE ... DISABLE ALL TRIGGERS`) and enable them afterwards… and then **check** the data with a query.
{{% /comprobacion %}}

---

## Practical 8.6 · Challenge: the mutating table

{{< practica num="8.6" tipo="Reto" duracion="2 sessions" nivel="3" ra="RA5: h, i" sgbd="Oracle 26ai" entrega="trg_teaches_max_hours.sql + tests + explanation" >}}

#### Task

You have to implement constraint R4: "a teacher cannot exceed 20 teaching hours per week in an academic year".

1. First write a **row** trigger `AFTER INSERT OR UPDATE ON teaches FOR EACH ROW` that adds up the teacher's hours in `TEACHES`. Run `UPDATE teaches SET weekly_hours = weekly_hours + 1 WHERE teacher_id = 102;` and write down the error.
2. Explain why `ORA-04091` occurs.
3. Replace it with a **compound trigger** that works for **any** academic year: store the modified (teacher, academic year) pairs in a collection and check them in `AFTER STATEMENT`.
4. Tests:
    - `UPDATE teaches SET weekly_hours = weekly_hours + 1 WHERE teacher_id = 102;` → correct (Javier goes from 16 to 20 hours).
    - Repeat the statement → `ORA-20030` (24 hours: the statement adds 1 hour to each of his 4 assignments).
    - `INSERT` of a 6-hour assignment for Marta (101, 15 hours) in the 2026-27 academic year → correct (it is a different year).
5. What would happen with two sessions that, at the same time, add hours to the same teacher without committing? Does the trigger guarantee the rule in that case? Relate it to UD07 and propose a solution.

{{% details title="Hint for question 5" %}}
Each session only sees its own uncommitted changes (read consistency). Both can add up to 19 hours and commit, leaving 22. One solution is to serialise the changes for each teacher by locking their row in `TEACHER` with `SELECT ... FOR UPDATE` inside the trigger, before adding up the hours.
{{% /details %}}

---

## Practical 8.7 · Scheduled jobs

{{< practica num="8.7" tipo="Guiada" duracion="1 session" nivel="2" ra="RA5: a, d, h" sgbd="Oracle 26ai · DBMS_SCHEDULER" entrega="jobs.sql + screenshot of the run history" >}}

#### Objective

Automate periodic tasks in the server and check that they run.

#### Walkthrough

{{% steps %}}

1. Create the `GROUP_SUMMARY` table and the `pr_recalculate_summary` procedure from the [theory](/ud08-plsql/ud08-teoria) (section 12).
2. Create a table `JOB_LOG(logged_at TIMESTAMP, job_name VARCHAR2(50), message VARCHAR2(200))` and change the procedure so that it writes a row when it finishes, with the number of groups processed.
3. Create the job `JOB_SUMMARY_TEST` so that it runs **every minute** (`FREQ=MINUTELY; INTERVAL=1`).
4. Wait three minutes and check:

    ```sql
    SELECT * FROM job_log ORDER BY logged_at;
    SELECT log_date, status FROM user_scheduler_job_run_details
    WHERE  job_name = 'JOB_SUMMARY_TEST' ORDER BY log_date;
    ```

5. Cause an error (for example, rename the `GROUP_SUMMARY` table) and look at the `FAILED` status and the error code in the history. Restore the table.
6. Change the schedule to "Monday to Friday at 7:30" with `DBMS_SCHEDULER.SET_ATTRIBUTE` and disable the job.

{{% /steps %}}

#### Checks

{{% comprobacion %}}
- [ ] `JOB_LOG` has one row per minute while the job is active.
- [ ] The history shows at least one `SUCCEEDED` run and one `FAILED` run.
- [ ] The final schedule is `FREQ=WEEKLY; BYDAY=MON,TUE,WED,THU,FRI; BYHOUR=7; BYMINUTE=30`.

> [!TIP]
> Jobs that you do not drop keep running in your container. When you finish: `EXEC DBMS_SCHEDULER.DROP_JOB('JOB_SUMMARY_TEST');`
{{% /comprobacion %}}

---

## Practical 8.8 · Challenge: the admin office package

{{< practica num="8.8" tipo="Reto" duracion="3 sessions" nivel="3" ra="RA5: d, f, j · RA4: d" sgbd="Oracle 26ai" entrega="pkg_admin_office.sql (specification and body) + tests + defence" >}}

#### Task

Group the admin office logic in a **package** `pkg_admin_office`:

```sql
CREATE OR REPLACE PACKAGE pkg_admin_office AS
    c_current_year CONSTANT enrolment.academic_year%TYPE := '2026-27';

    PROCEDURE enrol (p_student_id NUMBER, p_module_id NUMBER);
    PROCEDURE enrol_full_year (p_student_id NUMBER);
    PROCEDURE promote (p_source_year VARCHAR2, p_target_year VARCHAR2,
                       p_promoted OUT NUMBER, p_pending OUT NUMBER);
    FUNCTION  average (p_student_id NUMBER, p_academic_year VARCHAR2 DEFAULT NULL) RETURN NUMBER;
END pkg_admin_office;
/
```

1. `enrol` reuses the logic from practical 8.3.
2. `enrol_full_year` enrols the student in all the modules of their group's year by calling `enrol`. If any enrolment fails, **none** must remain (use a `SAVEPOINT`).
3. `promote` implements the promotion script from practical 7.7 as a procedure, returns the counts in `OUT` parameters and raises its own error if there are already enrolments for the target year.
4. Write a test block that runs `promote('2025-26', '2026-27', ...)`, shows the counts and runs `ROLLBACK`.

#### Checks

{{% comprobacion %}}
- [ ] The promotion returns 12 promoted students and 18 enrolments for pending modules, the same as the UD07 script.
- [ ] A second call raises your own error.
- [ ] The package body contains no `COMMIT`.
{{% /comprobacion %}}

---

## EduGest project · UD08: server-side logic

{{< practica num="EduGest-8" tipo="Proyecto" duracion="Cross-unit work (2 weeks)" nivel="3" ra="RA5: a-j · RA6: h · RA4: h" sgbd="Oracle 26ai" entrega="edugest/09_plsql/ + docs/09-programacion.md" >}}

#### Task

1. **Constraint catalogue closed.** Use triggers or procedures to implement **all** the constraints in your catalogue (UD03-UD05) that are still pending. For each one, write a test that shows it works.
2. **Auditing.** Audit mark changes and student withdrawals. The audit must be kept even if the transaction is rolled back.
3. **Admin office API.** The `pkg_admin_office` package (practical 8.8) and a grant of `EXECUTE` on it to the admin office role. Revoke the direct `INSERT` privileges on `ENROLMENT` from that role: from now on it can only enrol students **through the procedure**. Explain the security advantage of this.
4. **Nightly job** that recalculates the summary per group and logs each run.
5. **Documentation**: a table with each PL/SQL object, its purpose, its parameters and the custom errors it can raise (code and message).

#### Checks

{{% comprobacion %}}
- [ ] All the objects are `VALID` in `USER_OBJECTS`.
- [ ] The admin office user can enrol with `EXEC edugest.pkg_admin_office.enrol(...)` but not with a direct `INSERT`.
- [ ] Each constraint in the catalogue has its test.
{{% /comprobacion %}}
