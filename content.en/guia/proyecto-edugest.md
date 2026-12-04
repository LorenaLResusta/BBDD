---
title: "EduGest project"
weight: 2
---

# Cross-unit project: EduGest

**EduGest** is the academic management database of a fictitious vocational school, *IES Serra Gelada*. It is the thread that runs through the course: it starts as an interview with the client and ends as a complete relational database, programmed and with a document version in MongoDB.

> [!IMPORTANT]
> Designing and running a database is not a set of separate topics. It is a continuous process. Each unit adds a layer to EduGest and **uses what was done in the previous one**. Keep your work in a Git repository from day one.

> [!NOTE]
> In this English version the tables and columns have English names (`STUDENT`, `ENROLMENT`, `final_mark`…). The data values (names of people, modules and towns) are the original Spanish ones. See the [identifier glossary](/guia/glosario) for every equivalence.

## 1. Requirements: interview with the head of studies

> "At the school we teach several **vocational programmes** (DAM, DAW, ASIR and, next year, SMR). For each programme we store a code, the name, the level (basic, intermediate or higher) and its total length in hours.
>
> Each programme consists of **modules**. A module has a four-digit official code, a name, the year in which it is taught (first or second) and its hours. **Careful:** some modules with the same code are in several programmes, like *0484 Databases*, which is in DAM and in DAW. For us they are different modules, because they have different groups and teachers.
>
> Students are organised into **groups** (1DAM, 2DAW...). Each group belongs to a programme and a year, has a morning or afternoon shift and may have a **tutor**, who is a teacher. A teacher can tutor only one group.
>
> For each **student** we need the student number (NIA, mandatory and unique), their ID card or NIE if they have one, first name, surnames, date of birth, email, phone, town and their main group. Some students have just arrived and do not have a group yet.
>
> Students **enrol** in modules each academic year (2025-26, 2026-27...). We store the enrolment date, the attempt (from 1 to 4) and the final mark, which may not exist yet. A student cannot enrol twice in the same module in the same year.
>
> For **teachers** we store the ID card, first name, surnames, email, the date they joined the school, their specialism and the **department** they belong to. Each department has a unique name and a head of department, who is one of its teachers.
>
> We need to know **which teacher teaches each module to each group** in each academic year and for how many hours a week.
>
> Finally, teachers record **absences**: day, number of hours and whether it is justified. An absence refers to a student's enrolment in a specific module."

## 2. How the project grows during the course

| Unit | What is added to EduGest | Deliverable |
|---|---|---|
| UD01 | Analysis of the current system (spreadsheets) and justification of a DBMS. Personal data and GDPR. | Analysis report |
| UD02 | Conceptual model: E/R diagram from the requirements. | E/R diagram + data dictionary |
| UD03 | Logical model: mapping to the relational model. | Relational schema with PK, FK and constraints |
| UD04 | Normalisation of the schema and of the inherited enrolment spreadsheet. | Normalisation report up to 3NF |
| UD05 | Implementation in Oracle: tables, constraints, indexes, views, users and roles. | Scripts `01_schema.sql` and `03_security.sql` |
| UD06 | Single-table queries for day-to-day office work. | Commented query script |
| UD06 | Reports: mark sheets, statistics per group, queries with JOIN and subqueries. Optimisation. | Report script + execution plans |
| UD07 | New students, withdrawals and changes. Year promotion inside a transaction. | Tested transaction script |
| UD08 | Server-side logic: functions, procedures, audit triggers and a scheduled job. | PL/SQL package + tests |
| UD09 | Document version of the student record in MongoDB and comparison with the relational model. | Collection + queries + comparison report |

## 3. Reference model

The following diagram is the **reference solution**, published when UD04 ends. Until then, each student works with their own design.

{{% details title="See the reference solution diagram (do not open it until you finish UD03)" %}}

{{< diagrama src="en/edugest-reference.svg" caption="EduGest: reference E/R model in the notation of these notes" >}}

**Relational schema** in the class notation (PK = primary key, FK = foreign key, NN = not null, UQ = unique):

- DEPARTMENT(department_id, name, head_id) PK(department_id) UQ(name) FK(head_id) → TEACHER UQ(head_id)
- TEACHER(teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) PK(teacher_id) UQ(id_card) UQ(email) FK(department_id) → DEPARTMENT NN(department_id)
- PROGRAMME(programme_code, name, programme_level, total_hours) PK(programme_code)
- MODULE(module_id, code, name, course_year, hours, programme_code) PK(module_id) UQ(code, programme_code) FK(programme_code) → PROGRAMME NN(programme_code)
- STUDENT_GROUP(group_code, programme_code, course_year, shift, tutor_id) PK(group_code) FK(programme_code) → PROGRAMME NN(programme_code) FK(tutor_id) → TEACHER UQ(tutor_id)
- STUDENT(student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) PK(student_id) UQ(student_number) NN(student_number) UQ(id_card) FK(group_code) → STUDENT_GROUP
- ENROLMENT(enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) PK(enrolment_id) UQ(student_id, module_id, academic_year) FK(student_id) → STUDENT FK(module_id) → MODULE NN(student_id, module_id, academic_year)
- TEACHES(module_id, group_code, academic_year, teacher_id, weekly_hours) PK(module_id, group_code, academic_year) FK(module_id) → MODULE FK(group_code) → STUDENT_GROUP FK(teacher_id) → TEACHER NN(teacher_id)
- ABSENCE(absence_id, enrolment_id, absence_date, hours, justified) PK(absence_id) UQ(enrolment_id, absence_date) FK(enrolment_id) → ENROLMENT NN(enrolment_id)

{{% /details %}}

### Constraints the diagram does not capture

Some business rules cannot be expressed with keys or with a single-row `CHECK`. They are documented in UD04 (RA6.h) and implemented in UD08 with PL/SQL:

1. The head of a department must **belong** to that department.
2. A student can only enrol in modules of **their group's programme**, unless authorised.
3. An absence cannot be recorded on a date **before the enrolment**.
4. A teacher should not exceed **20 teaching hours** a week in an academic year.
5. The final mark can only be changed if the module is **in an open academic year**.

## 4. Downloadable scripts

The scripts are written for **Oracle AI Database 26ai Free**. They also work on 23ai and, except where their comments say otherwise, on 19c and 21c. These are the **English-identifier** versions used in this version of the notes.

| Script | Content | Run as |
|---|---|---|
| {{< recurso "sql/en/edugest_00_user.sql" >}} | Creates the `EDUGEST` user/schema | `SYSTEM` in `FREEPDB1` |
| {{< recurso "sql/en/edugest_01_schema.sql" >}} | Tables, constraints, indexes and comments | `EDUGEST` |
| {{< recurso "sql/en/edugest_02_data.sql" >}} | Sample data for 2025-26 | `EDUGEST` |

```bash
# From the folder where you downloaded the scripts (SQLcl)
sql system/<password>@//localhost:1521/FREEPDB1 @edugest_00_user.sql
sql edugest/Edugest_2026@//localhost:1521/FREEPDB1 @edugest_01_schema.sql
sql edugest/Edugest_2026@//localhost:1521/FREEPDB1 @edugest_02_data.sql
```

At the end of script 02 a row count is shown. If everything went well you should get:

| table_name | row_count |
|---|---:|
| department | 5 |
| teacher | 12 |
| programme | 4 |
| module | 24 |
| student_group | 6 |
| student | 32 |
| enrolment | 143 |
| teaches | 24 |
| absence | 46 |

> [!TIP]
> The data is prepared so that queries give interesting results. There is a department without teachers (Matemáticas), a programme without modules or groups (SMR), a group without students or tutor (2ASIR), a teacher who teaches nothing, students without a group, without ID card, without email or without phone, and unmarked final marks (`NULL`). This lets you practise outer joins and the handling of null values.

> [!WARNING]
> All EduGest personal data is **fictitious**. In a real project, student data is personal data protected by the GDPR and Spain's data protection law, LOPDGDD (UD01). Never use real data in test environments.
