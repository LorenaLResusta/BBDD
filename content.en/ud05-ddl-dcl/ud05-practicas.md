---
title: "DDL: data definition - Practicals"
weight: 2
bookToc: true
---

# UD05 · Practicals

{{< ra "RA2:a,b,c,d,e,f,g,h" "RA6:a,b,c,d,e,f,h" "RA3:h" >}}

| Practical | Type | Level | Main criteria |
|---|---|---|---|
| [5.1 First tables and constraints in Oracle](#practical-51--first-tables-and-constraints-in-oracle) | Guided | ●○○ | RA2.b, RA2.c, RA2.d, RA2.e |
| [5.2 From the Chen diagram to Oracle DDL](#practical-52--from-the-chen-diagram-to-oracle-ddl) | Guided | ●●○ | RA2.b, RA2.d, RA2.e, RA6.f |
| [5.3 Library: full script and test suite](#practical-53--library-full-script-and-test-suite) | Guided | ●●○ | RA2.b-e, RA2.h |
| [5.4 Six cases to implement](#practical-54--six-cases-to-implement) | Independent | ●●○ | RA2.b-e |
| [5.5 Schema evolution with ALTER](#practical-55--schema-evolution-with-alter) | Guided | ●●○ | RA2.b, RA2.e, RA2.h |
| [5.6 Indexes, views and sequences in EduGest](#practical-56--indexes-views-and-sequences-in-edugest) | Guided | ●●○ | RA2.f, RA2.h |
| [5.7 Users, roles and privileges in EduGest](#practical-57--users-roles-and-privileges-in-edugest) | Guided | ●●● | RA2.g, RA2.h |
| [5.8 Debugging a faulty script](#practical-58--debugging-a-faulty-script) | Challenge | ●●● | RA2.b-e |
| [EduGest project · UD05](#edugest-project--ud05-implementation) | Project | ●●● | All of RA2 |

> [!IMPORTANT]
> **Before you start.** You need the environment from the [guide](/guia/entorno) up and running. For practicals 5.1 to 5.5, create your own test user so that you do not mix the exercises with the project. Connect as `SYSTEM` to `FREEPDB1` and run:
>
> ```sql
> CREATE USER practice IDENTIFIED BY "Practice_2026" DEFAULT TABLESPACE users QUOTA UNLIMITED ON users;
> GRANT DB_DEVELOPER_ROLE TO practice;
> ```

---

## Practical 5.1 · First tables and constraints in Oracle

{{< practica num="5.1" tipo="Guiada" duracion="2 sessions" nivel="1" ra="RA2: b, c, d, e" sgbd="Oracle AI Database 26ai Free · SQL Developer or SQLcl" entrega="p5_1.sql + p5_1_output.txt" >}}

#### Objective

Create related tables in Oracle, check that the constraints protect the data and learn to interpret the DBMS error messages.

#### Context

An online shop needs to store its **customers** and their **orders**. A customer can place many orders and each order belongs to a single customer.

{{< diagrama src="en/chen-cliente-pedido.svg" caption="Chen diagram of the 1:N relationship between CUSTOMER and ORDER" >}}

#### Procedure

{{% steps %}}

1. **Connect as `PRACTICE`** and open a file called `p5_1.sql`. Start with the header and the `SPOOL`:

    ```sql
    -- Practical 5.1 · Shop · Name Surnames
    SPOOL p5_1_output.txt
    ```

2. **Create the parent table.** The referenced table must exist before the table that references it.

    ```sql
    CREATE TABLE customer (
        customer_id  NUMBER(6)      CONSTRAINT pk_customer PRIMARY KEY,
        name         VARCHAR2(100)  CONSTRAINT nn_customer_name NOT NULL,
        email        VARCHAR2(254)  CONSTRAINT nn_customer_email NOT NULL,
        signup_date  DATE           DEFAULT SYSDATE NOT NULL,
        CONSTRAINT uq_customer_email UNIQUE (email)
    );
    ```

3. **Create the child table** with the foreign key on the N side:

    ```sql
    CREATE TABLE orders (
        order_no    NUMBER(8)    CONSTRAINT pk_orders PRIMARY KEY,
        order_date  DATE         DEFAULT SYSDATE CONSTRAINT nn_orders_date NOT NULL,
        amount      NUMBER(10,2) CONSTRAINT nn_orders_amount NOT NULL,
        status      VARCHAR2(10) DEFAULT 'PENDING' NOT NULL,
        customer_id NUMBER(6)    CONSTRAINT nn_orders_customer NOT NULL,
        CONSTRAINT ck_orders_amount CHECK (amount >= 0),
        CONSTRAINT ck_orders_status CHECK (status IN ('PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
        CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customer (customer_id)
    );
    CREATE INDEX ix_orders_customer ON orders (customer_id);
    ```

4. **Check the structure** with `DESC` and with the data dictionary:

    ```sql
    DESC orders

    SELECT constraint_name, constraint_type, search_condition_vc, r_constraint_name
    FROM   user_constraints
    WHERE  table_name IN ('CUSTOMER', 'ORDERS')
    ORDER  BY table_name, constraint_type;
    ```

5. **Insert valid data** (you will study `INSERT` in detail in UD07):

    ```sql
    INSERT INTO customer (customer_id, name, email) VALUES (1, 'Ana Ruiz', 'ana@mail.com');
    INSERT INTO customer (customer_id, name, email) VALUES (2, 'Luis Gil', 'luis@mail.com');
    INSERT INTO orders (order_no, amount, customer_id) VALUES (1001, 59.90, 1);
    COMMIT;
    ```

6. **Cause each error on purpose.** Run these statements one by one and write down the error code, the constraint that causes it and why:

    ```sql
    -- a) Duplicate primary key
    INSERT INTO customer (customer_id, name, email) VALUES (1, 'Other', 'other@mail.com');
    -- b) Duplicate email
    INSERT INTO customer (customer_id, name, email) VALUES (3, 'Eva', 'ana@mail.com');
    -- c) Empty mandatory column (remember: in Oracle '' is NULL)
    INSERT INTO customer (customer_id, name, email) VALUES (4, '', 'eva@mail.com');
    -- d) Negative amount
    INSERT INTO orders (order_no, amount, customer_id) VALUES (1002, -5, 1);
    -- e) Status not allowed
    INSERT INTO orders (order_no, amount, status, customer_id) VALUES (1003, 10, 'LOST', 1);
    -- f) Customer that does not exist
    INSERT INTO orders (order_no, amount, customer_id) VALUES (1004, 10, 99);
    -- g) Delete a customer who has orders
    DELETE FROM customer WHERE customer_id = 1;
    -- h) Drop the parent table
    DROP TABLE customer;
    ```

7. **Close the log** with `SPOOL OFF` and undo any pending changes with `ROLLBACK`.

{{% /steps %}}

#### Check

Complete this table. Your result should match:

| Statement | Expected error | Constraint |
|---|---|---|
| a | ORA-00001 | `PK_CUSTOMER` |
| b | ORA-00001 | `UQ_CUSTOMER_EMAIL` |
| c | ORA-01400 | `NN_CUSTOMER_NAME` |
| d | ORA-02290 | `CK_ORDERS_AMOUNT` |
| e | ORA-02290 | `CK_ORDERS_STATUS` |
| f | ORA-02291 | `FK_ORDERS_CUSTOMER` (*parent key not found*) |
| g | ORA-02292 | `FK_ORDERS_CUSTOMER` (*child record found*) |
| h | ORA-02449 | The table has foreign keys that reference it |

> [!TIP]
> Notice that the error message includes the **constraint name**: `ORA-02290: check constraint (PRACTICE.CK_ORDERS_AMOUNT) violated`. With system-generated names (`SYS_C008345`) you would have to look up in the data dictionary what it means.

#### Common mistakes

| Symptom | Cause |
|---|---|
| `ORA-00955: name is already used by an existing object` | The table already exists. Add `DROP TABLE ... CASCADE CONSTRAINTS PURGE;` at the start of the script |
| `ORA-00907: missing right parenthesis` | A comma is missing between columns, or there is an extra one before the final parenthesis |
| `ORA-00904: invalid identifier` | Misspelt column, or a reserved word used as a name (`date`, `number`, `user`...) |

#### Extension

Change `fk_orders_customer` so that deleting a customer deletes their orders. You will have to drop the constraint and create it again with `ALTER TABLE`. Is this a good decision for a shop? Justify your answer.

---

## Practical 5.2 · From the Chen diagram to Oracle DDL

{{< practica num="5.2" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA2: b, d, e · RA6: f" sgbd="Oracle AI Database 26ai Free" entrega="p5_2.sql with the five cases" >}}

#### Objective

Implement in Oracle the transformation patterns from UD03 (1:N, N:M, weak entity, 1:1 and hierarchy) and recognise the differences from other DBMSs.

#### Context

A classmate has written these examples for **MySQL 8**. They have to be ported to **Oracle**. For each case you have both versions in tabs: compare them before looking at the Oracle one.

### Case A · N:M relationship with attributes

{{< diagrama src="en/chen-alumno-asignatura.svg" caption="Chen diagram of the N:M relationship between STUDENT and SUBJECT with attributes" >}}

{{< tabs >}}
{{% tab "MySQL 8 (original)" %}}
```sql
CREATE TABLE enrolment (
    student_id INT NOT NULL,
    subject_id INT NOT NULL,
    enrolment_date DATE NOT NULL,
    mark DECIMAL(4, 2),
    PRIMARY KEY (student_id, subject_id),
    CONSTRAINT chk_enrolment_mark CHECK (mark IS NULL OR mark BETWEEN 0 AND 10),
    CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id)
        REFERENCES student (student_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_enrolment_subject FOREIGN KEY (subject_id)
        REFERENCES subject (subject_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB;
```
{{% /tab %}}
{{% tab "Oracle 26ai" %}}
```sql
CREATE TABLE student (
    student_id  NUMBER(6)     CONSTRAINT pk_student PRIMARY KEY,
    name        VARCHAR2(100) CONSTRAINT nn_student_name NOT NULL
);

CREATE TABLE subject (
    subject_id  NUMBER(5)     CONSTRAINT pk_subject PRIMARY KEY,
    title       VARCHAR2(120) CONSTRAINT nn_subject_title NOT NULL,
    credits     NUMBER(2)     CONSTRAINT nn_subject_credits NOT NULL,
    CONSTRAINT ck_subject_credits CHECK (credits > 0)
);

CREATE TABLE enrolment (
    student_id      NUMBER(6),
    subject_id      NUMBER(5),
    enrolment_date  DATE         DEFAULT SYSDATE CONSTRAINT nn_enrolment_date NOT NULL,
    mark            NUMBER(4,2),
    CONSTRAINT pk_enrolment PRIMARY KEY (student_id, subject_id),
    CONSTRAINT ck_enrolment_mark CHECK (mark BETWEEN 0 AND 10),
    CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id)
        REFERENCES student (student_id) ON DELETE CASCADE,
    CONSTRAINT fk_enrolment_subject FOREIGN KEY (subject_id)
        REFERENCES subject (subject_id)
);
CREATE INDEX ix_enrolment_subject ON enrolment (subject_id);
```
{{% /tab %}}
{{< /tabs >}}

{{% details title="What has changed and why?" %}}
1. `INT` and `DECIMAL` become `NUMBER`; `VARCHAR` becomes `VARCHAR2`. `ENGINE = InnoDB` is not needed.
2. `ON UPDATE CASCADE` **does not exist** in Oracle. Primary keys should never change.
3. `mark IS NULL OR ...` is unnecessary: a `CHECK` already accepts rows in which the condition is unknown.
4. `ON DELETE CASCADE` has been removed from the subject: deleting a subject should not silently delete the students' marks. This is a design decision that you must justify.
5. An index is added on `subject_id`. The `student_id` column does not need one because it is the first column of the primary key, which already has an index.
{{% /details %}}

### Case B · Weak entity with a composite key

{{< diagrama src="en/chen-edificio-aula.svg" caption="Chen diagram of the weak entity CLASSROOM dependent on BUILDING" >}}

{{< tabs >}}
{{% tab "MySQL 8 (original)" %}}
```sql
CREATE TABLE classroom (
    building_code VARCHAR(10) NOT NULL,
    room_no SMALLINT NOT NULL,
    capacity SMALLINT NOT NULL,
    PRIMARY KEY (building_code, room_no),
    CONSTRAINT chk_classroom_capacity CHECK (capacity > 0),
    CONSTRAINT fk_classroom_building FOREIGN KEY (building_code)
        REFERENCES building (building_code) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE = InnoDB;
```
{{% /tab %}}
{{% tab "Oracle 26ai" %}}
```sql
CREATE TABLE building (
    building_code  VARCHAR2(10)  CONSTRAINT pk_building PRIMARY KEY,
    name           VARCHAR2(100) CONSTRAINT nn_building_name NOT NULL
);

CREATE TABLE classroom (
    building_code  VARCHAR2(10),
    room_no        NUMBER(4),
    capacity       NUMBER(3) CONSTRAINT nn_classroom_capacity NOT NULL,
    CONSTRAINT pk_classroom PRIMARY KEY (building_code, room_no),
    CONSTRAINT ck_classroom_capacity CHECK (capacity > 0),
    CONSTRAINT fk_classroom_building FOREIGN KEY (building_code)
        REFERENCES building (building_code) ON DELETE CASCADE
);
```
{{% /tab %}}
{{< /tabs >}}

Here `ON DELETE CASCADE` **does** make sense: a classroom does not exist without its building (existence dependency).

### Case C · Optional 1:1 relationship

{{< diagrama src="en/chen-empleado-vehiculo.svg" caption="Chen diagram of the optional 1:1 relationship between EMPLOYEE and VEHICLE" >}}

Write the Oracle version yourself from the MySQL one and then compare it with the solution.

```sql
-- MySQL 8 (original)
CREATE TABLE vehicle (
    registration_no VARCHAR(10) PRIMARY KEY,
    model VARCHAR(80) NOT NULL,
    employee_id INT UNIQUE,
    CONSTRAINT fk_vehicle_employee FOREIGN KEY (employee_id)
        REFERENCES employee (employee_id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE = InnoDB;
```

{{< solucion id="ud05-001" title="Solution in Oracle" />}}

### Case D · Hierarchy (one table for the superclass and one for each subclass)

{{< diagrama src="en/chen-jerarquia-empleados.svg" caption="EER diagram of the specialisation of EMPLOYEE" >}}

```sql
CREATE TABLE staff (
    staff_id    NUMBER(6)     CONSTRAINT pk_staff PRIMARY KEY,
    name        VARCHAR2(100) CONSTRAINT nn_staff_name NOT NULL,
    staff_type  CHAR(3)       CONSTRAINT nn_staff_type NOT NULL,
    CONSTRAINT ck_staff_type CHECK (staff_type IN ('PRO', 'ADM')),
    -- alternate key needed so that the subclasses can reference (id, type)
    CONSTRAINT uq_staff_id_type UNIQUE (staff_id, staff_type)
);

CREATE TABLE programmer (
    staff_id       NUMBER(6) CONSTRAINT pk_programmer PRIMARY KEY,
    staff_type     CHAR(3)   DEFAULT 'PRO' NOT NULL,
    main_language  VARCHAR2(60) NOT NULL,
    CONSTRAINT ck_programmer_type CHECK (staff_type = 'PRO'),
    CONSTRAINT fk_programmer_staff FOREIGN KEY (staff_id, staff_type)
        REFERENCES staff (staff_id, staff_type) ON DELETE CASCADE
);

CREATE TABLE clerk (
    staff_id           NUMBER(6) CONSTRAINT pk_clerk PRIMARY KEY,
    staff_type         CHAR(3)   DEFAULT 'ADM' NOT NULL,
    office_skill_level VARCHAR2(40) NOT NULL,
    CONSTRAINT ck_clerk_type CHECK (staff_type = 'ADM'),
    CONSTRAINT fk_clerk_staff FOREIGN KEY (staff_id, staff_type)
        REFERENCES staff (staff_id, staff_type) ON DELETE CASCADE
);
```

> [!TIP]
> **A professional trick to guarantee a disjoint hierarchy using constraints only.** The discriminator `staff_type` is repeated in each subclass with a fixed-value `CHECK`, and the foreign key is composite (id, type). This way, an employee of type `'ADM'` cannot appear in `PROGRAMMER`: the foreign key (id, 'PRO') would not find its row. What it does **not** guarantee is that the hierarchy is **total** (that every employee is in some subclass).

#### Check

Test the hierarchy:

```sql
INSERT INTO staff VALUES (1, 'Marta', 'PRO');
INSERT INTO programmer (staff_id, main_language) VALUES (1, 'Java');            -- correct
INSERT INTO clerk (staff_id, office_skill_level) VALUES (1, 'Advanced');        -- must fail
ROLLBACK;
```

- [ ] The five cases are created without errors when you run the script from start to finish twice in a row (include the initial `DROP`s).
- [ ] The last insertion fails with ORA-02291.
- [ ] In `p5_2.sql` you explain each difference between MySQL and Oracle with comments.

---

## Practical 5.3 · Library: full script and test suite

{{< practica num="5.3" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA2: b, c, d, e, h" sgbd="Oracle 26ai · SQL Developer Data Modeler (optional)" entrega="library.sql + library_tests.sql" >}}

#### Objective

Build a professional creation script (re-runnable, ordered and commented) and a **test suite** that proves that each constraint works.

#### Context

We implement the relational schema of the library from [practical 3.1](/ud03-modelo-relacional/ud03-practicas).

{{< diagrama src="en/chen-biblioteca.svg" caption="Chen diagram of the library" >}}

#### Procedure

{{% steps %}}

1. **Clean-up block** in reverse dependency order:

    ```sql
    DROP TABLE loan       CASCADE CONSTRAINTS PURGE;
    DROP TABLE book_copy  CASCADE CONSTRAINTS PURGE;
    DROP TABLE writes     CASCADE CONSTRAINTS PURGE;
    DROP TABLE member     CASCADE CONSTRAINTS PURGE;
    DROP TABLE book       CASCADE CONSTRAINTS PURGE;
    DROP TABLE author     CASCADE CONSTRAINTS PURGE;
    ```

2. **Tables with no dependencies** (`AUTHOR`, `BOOK`, `MEMBER`):

    ```sql
    CREATE TABLE author (
        author_id    NUMBER(6)     GENERATED BY DEFAULT ON NULL AS IDENTITY CONSTRAINT pk_author PRIMARY KEY,
        name         VARCHAR2(120) CONSTRAINT nn_author_name NOT NULL,
        nationality  VARCHAR2(60)
    );

    CREATE TABLE book (
        isbn              CHAR(13)      CONSTRAINT pk_book PRIMARY KEY,
        title             VARCHAR2(200) CONSTRAINT nn_book_title NOT NULL,
        publication_year  NUMBER(4),
        publisher         VARCHAR2(80),
        CONSTRAINT ck_book_isbn CHECK (REGEXP_LIKE(isbn, '^[0-9]{13}$')),
        CONSTRAINT ck_book_year CHECK (publication_year BETWEEN 1450 AND 2100)
    );

    CREATE TABLE member (
        member_no  NUMBER(6)     CONSTRAINT pk_member PRIMARY KEY,
        id_card    CHAR(9)       CONSTRAINT nn_member_id_card NOT NULL,
        name       VARCHAR2(100) CONSTRAINT nn_member_name NOT NULL,
        phone      VARCHAR2(15),
        CONSTRAINT uq_member_id_card UNIQUE (id_card),
        CONSTRAINT ck_member_id_card CHECK (REGEXP_LIKE(id_card, '^[0-9XYZ][0-9]{7}[A-Z]$'))
    );
    ```

3. **Dependent tables** (`WRITES`, `BOOK_COPY`, `LOAN`):

    ```sql
    CREATE TABLE writes (
        author_id     NUMBER(6),
        isbn          CHAR(13),
        author_order  NUMBER(2) CONSTRAINT nn_writes_order NOT NULL,
        CONSTRAINT pk_writes PRIMARY KEY (author_id, isbn),
        CONSTRAINT uq_writes_order UNIQUE (isbn, author_order),
        CONSTRAINT fk_writes_author FOREIGN KEY (author_id) REFERENCES author (author_id),
        CONSTRAINT fk_writes_book FOREIGN KEY (isbn) REFERENCES book (isbn) ON DELETE CASCADE
    );

    CREATE TABLE book_copy (
        isbn      CHAR(13),
        copy_no   NUMBER(3),
        status    VARCHAR2(12) DEFAULT 'AVAILABLE' CONSTRAINT nn_copy_status NOT NULL,
        CONSTRAINT pk_book_copy PRIMARY KEY (isbn, copy_no),
        CONSTRAINT ck_copy_status CHECK (status IN ('AVAILABLE', 'ON_LOAN', 'REPAIR', 'WITHDRAWN')),
        CONSTRAINT fk_copy_book FOREIGN KEY (isbn) REFERENCES book (isbn)
    );

    CREATE TABLE loan (
        member_no    NUMBER(6),
        isbn         CHAR(13),
        copy_no      NUMBER(3),
        loan_date    DATE,
        due_date     DATE CONSTRAINT nn_loan_due NOT NULL,
        return_date  DATE,
        CONSTRAINT pk_loan PRIMARY KEY (member_no, isbn, copy_no, loan_date),
        CONSTRAINT ck_loan_due    CHECK (due_date > loan_date),
        CONSTRAINT ck_loan_return CHECK (return_date >= loan_date),
        CONSTRAINT fk_loan_member FOREIGN KEY (member_no) REFERENCES member (member_no),
        CONSTRAINT fk_loan_copy   FOREIGN KEY (isbn, copy_no)
            REFERENCES book_copy (isbn, copy_no)
    );
    CREATE INDEX ix_writes_book ON writes (isbn);
    CREATE INDEX ix_loan_copy   ON loan (isbn, copy_no);
    ```

4. **Document** the design with `COMMENT ON` on the tables and on the less obvious columns.

5. **Write the test suite** in a separate file. Each test states the expected result:

    ```sql
    -- T01 · Complete valid insertion → OK
    INSERT INTO author (name, nationality) VALUES ('Carmen Martín Gaite', 'Spanish');
    INSERT INTO book VALUES ('9788423342112', 'Entre visillos', 1958, 'Destino');
    INSERT INTO writes VALUES (1, '9788423342112', 1);
    INSERT INTO book_copy (isbn, copy_no) VALUES ('9788423342112', 1);
    INSERT INTO member VALUES (1, '12345678Z', 'Pablo Mira', NULL);
    INSERT INTO loan VALUES (1, '9788423342112', 1, DATE '2026-10-01', DATE '2026-10-15', NULL);

    -- T02 · ISBN with letters → ORA-02290 CK_BOOK_ISBN
    INSERT INTO book VALUES ('97884ABC42112', 'Test', 2000, NULL);

    -- T03 · Loan of a copy that does not exist → ORA-02291 FK_LOAN_COPY
    INSERT INTO loan VALUES (1, '9788423342112', 9, DATE '2026-10-02', DATE '2026-10-16', NULL);

    -- T04 · Return date before the loan date → ORA-02290 CK_LOAN_RETURN
    -- T05 · Two authors with the same order in one book → ...
    -- T06 · Delete a book that has copies → ...
    ROLLBACK;
    ```

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] The creation script can be run **twice in a row** with no errors other than the `ORA-00942` from the initial `DROP`s the first time.
- [ ] The suite has at least **12 tests**: at least one for each `CHECK`, `UNIQUE` and `FOREIGN KEY` constraint.
- [ ] Each test states the expected result, and the actual result matches it.
- [ ] Optional: you import the schema into SQL Developer Data Modeler (*File → Import → Data Dictionary*) and attach the generated relational diagram.
{{% /comprobacion %}}

#### Extension

The rule "a copy cannot have two open loans at the same time" cannot be expressed with a `CHECK`. Hint: Oracle allows **function-based unique indexes** that only index the rows that meet a condition:

```sql
CREATE UNIQUE INDEX ux_loan_open ON loan (
    CASE WHEN return_date IS NULL THEN isbn END,
    CASE WHEN return_date IS NULL THEN copy_no END
);
```

Explain why it works (think about how Oracle treats rows whose index keys are all `NULL`) and add two tests that prove it.

---

## Practical 5.4 · Six cases to implement

{{< practica num="5.4" tipo="Autónoma" duracion="3 sessions" nivel="2" ra="RA2: b, c, d, e" sgbd="Oracle 26ai" entrega="One script per case + test suite" >}}

#### Objective

Independently implement small schemas with all their constraints and test them.

#### Task

For each case: decide the tables, data types, primary and foreign keys, constraints and delete policy; write the DDL in the correct order; and write **at least three tests** (one valid and two that must fail).

**1. Clinic: appointments and patients.** An appointment belongs to a single patient; a patient can have several appointments. For each appointment, store the date, the reason and the fee. The fee cannot be negative. Patients with recorded appointments must not be deleted.

{{< diagrama src="en/chen-paciente-consulta.svg" caption="Chen diagram of PATIENT and APPOINTMENT" >}}

**2. Cinema: films and actors.** A film has several actors and an actor can appear in many films. The relationship stores the character and the order of appearance. The same actor cannot appear twice in one film, and two actors cannot have the same order in one film.

{{< diagrama src="en/chen-actor-pelicula.svg" caption="Chen diagram of ACTOR and FILM" >}}

**3. Hotel: weak rooms.** Each room is identified by its number within a hotel. Store the capacity and the price per night, both greater than zero. If a hotel is deleted, its rooms are deleted too.

{{< diagrama src="en/chen-hotel-habitacion.svg" caption="Chen diagram of HOTEL and ROOM" >}}

**4. Company: employees and departments.** Each employee works in one department, which can exist before any employee is hired. Each department has a head, who is one of the employees (circular dependency!). Store the department name and the employee's hire date, which cannot be earlier than 1990.

**5. Shop: orders and products.** An order includes several products; a product appears in many orders. For each line, store the quantity (positive) and the unit price applied. An order does not repeat a product. Add a **virtual** column `line_amount`.

**6. School staff.** Every staff member is either a teacher or a technician, never both. A teacher has a specialism; a technician has a support area. Use the technique from case D of practical 5.2.

#### Check

{{% comprobacion %}}
- [ ] Every constraint has a name with the correct prefix.
- [ ] Case 4 creates the head's foreign key with `ALTER TABLE` after creating both tables.
- [ ] Case 5 uses `GENERATED ALWAYS AS (quantity * unit_price) VIRTUAL`.
- [ ] No script uses `ON UPDATE` or `ENGINE`.

{{% details title="Hint: case 4 (circular dependency)" %}}
Create `DEPARTMENT` without the head column, or with the column but without the foreign key. Create `EMPLOYEE` with its foreign key to `DEPARTMENT`. Finally: `ALTER TABLE department ADD CONSTRAINT fk_department_head FOREIGN KEY (head_id) REFERENCES employee (employee_id);`. You will have the same problem when you **insert** the data: insert the department without a head, then the employee, and finally update the head.
{{% /details %}}
{{% /comprobacion %}}

---

## Practical 5.5 · Schema evolution with ALTER

{{< practica num="5.5" tipo="Guiada" duracion="1 session" nivel="2" ra="RA2: b, e, h" sgbd="Oracle 26ai" entrega="p5_5_changes.sql" >}}

#### Objective

Modify a schema that is in use without losing data, as happens when the requirements of an application in production change.

#### Context

The shop from practical 5.1 has been running for a month and has data. These requirement changes arrive:

#### Task and procedure

For each change, write the statement and check the result with `DESC` or with the data dictionary.

| # | Requirement | Hint |
|---|---|---|
| 1 | Store the customer's phone number (optional) | `ADD` |
| 2 | Names can be up to 150 characters long | `MODIFY` |
| 3 | Store the delivery address of each order, **mandatory** | What happens to the orders that already exist? Use `DEFAULT` or update them first |
| 4 | The phone column is renamed `contact_phone` | `RENAME COLUMN` |
| 5 | Add the status `'RETURNED'` to the allowed values | Drop the `CHECK` and create it again |
| 6 | The email is no longer unique (several accounts from one company) | `DROP CONSTRAINT` |
| 7 | Drop the `orders` table by mistake and recover it | `DROP` without `PURGE` + `FLASHBACK TABLE` |

{{< solucion id="ud05-002" title="Solution" />}}

#### Common mistakes

> [!WARNING]
> - `ORA-01758: table must be empty to add mandatory (NOT NULL) column` if you add a `NOT NULL` column without a `DEFAULT` to a table that has rows.
> - `ORA-01441: cannot decrease column length because some value is too big` if you shorten a `VARCHAR2` below the longest stored value.

---

## Practical 5.6 · Indexes, views and sequences in EduGest

{{< practica num="5.6" tipo="Guiada" duracion="2 sessions" nivel="2" ra="RA2: f, h" sgbd="Oracle 26ai · EDUGEST schema with scripts 01 and 02" entrega="edugest/04_views_indexes.sql" >}}

#### Objective

Create, on the EduGest reference schema, the objects that make data access easier and protect it.

#### Requirements

Load the reference schema: run [the project scripts](/guia/proyecto-edugest#4-downloadable-scripts) 00, 01 and 02.

#### Procedure

{{% steps %}}

1. **Review the existing indexes** and explain why each one exists:

    ```sql
    SELECT i.table_name, i.index_name, i.uniqueness, c.column_name, c.column_position
    FROM   user_indexes i JOIN user_ind_columns c ON c.index_name = i.index_name
    ORDER  BY i.table_name, i.index_name, c.column_position;
    ```

2. **Index for searches by surname** (the school office searches for students this way all the time):

    ```sql
    CREATE INDEX ix_student_surnames ON student (surnames, name);
    ```

3. **List view for teachers**, without personal contact details (GDPR data minimisation):

    ```sql
    CREATE OR REPLACE VIEW v_student_list AS
        SELECT student_id, student_number, surnames, name, group_code
        FROM   student
        WITH READ ONLY;
    ```

4. **Readable enrolments view**, which hides the internal identifiers (a preview of UD06):

    ```sql
    CREATE OR REPLACE VIEW v_enrolment_detail AS
        SELECT e.enrolment_id, e.academic_year,
               s.student_number, s.surnames || ', ' || s.name AS student,
               mo.code AS module_code, mo.name AS module, mo.programme_code,
               e.attempt, e.final_mark
        FROM   enrolment e
               JOIN student s ON s.student_id = e.student_id
               JOIN module mo ON mo.module_id = e.module_id;

    SELECT * FROM v_enrolment_detail WHERE student_number = '10450037';
    ```

5. **View `WITH CHECK OPTION`** so that tutors can only record unjustified absences through a specific view:

    ```sql
    CREATE OR REPLACE VIEW v_pending_absence AS
        SELECT absence_id, enrolment_id, absence_date, hours, justified
        FROM   absence
        WHERE  justified = 'N'
        WITH CHECK OPTION;

    -- Test: must fail with ORA-01402 (view WITH CHECK OPTION where-clause violation)
    INSERT INTO v_pending_absence (enrolment_id, absence_date, hours, justified)
    VALUES (10001, DATE '2026-03-02', 2, 'S');
    ROLLBACK;
    ```

6. **Sequence** to number the certificates issued by the school office:

    ```sql
    CREATE SEQUENCE seq_certificate START WITH 1 INCREMENT BY 1 NOCACHE;
    SELECT 'CERT-2026-' || LPAD(seq_certificate.NEXTVAL, 5, '0') AS certificate_no FROM dual;
    ```

{{% /steps %}}

#### Check

{{% comprobacion %}}
- [ ] `SELECT COUNT(*) FROM v_student_list;` returns **32**.
- [ ] `SELECT COUNT(*) FROM v_enrolment_detail;` returns **143**.
- [ ] `UPDATE v_student_list SET name = 'X' WHERE student_id = 1;` fails with ORA-42399 (*cannot perform a DML operation on a read-only view*).
- [ ] The insertion in step 5 fails with ORA-01402.
- [ ] `SELECT view_name FROM user_views;` shows the three views.
{{% /comprobacion %}}

#### Extension

Create a view `v_group_summary` with the group code, the programme, the shift and the tutor's full name (groups without a tutor must also appear). You will need a `LEFT JOIN`, which you will see in UD06.

---

## Practical 5.7 · Users, roles and privileges in EduGest

{{< practica num="5.7" tipo="Guiada" duracion="2 sessions" nivel="3" ra="RA2: g, h" sgbd="Oracle 26ai (connections as SYSTEM, EDUGEST and the users you create)" entrega="edugest/03_security.sql + test matrix" >}}

#### Objective

Design and implement the EduGest security model applying the principle of least privilege, and prove with tests that it works.

#### Context

EduGest will have these access profiles:

| Profile | Needs |
|---|---|
| **School office** | Query everything; register and modify students and enrolments. Cannot delete enrolments or change marks |
| **Teachers** | See the student list (without contact details), enter marks and record absences |
| **Head of studies** | Query everything, without modifying anything |
| **Web application** | The same as the school office, with a technical account |

#### Procedure

{{% steps %}}

1. **As `SYSTEM`**, create the roles and the test users:

    ```sql
    CREATE ROLE role_office;
    CREATE ROLE role_teacher;
    CREATE ROLE role_management;

    GRANT CREATE SESSION TO role_office, role_teacher, role_management;

    CREATE USER sec_ana     IDENTIFIED BY "Sec_Ana_2026"     QUOTA 0 ON users;
    CREATE USER prof_marta  IDENTIFIED BY "Prof_Marta_2026"  QUOTA 0 ON users;
    CREATE USER jef_carmen  IDENTIFIED BY "Jef_Carmen_2026"  QUOTA 0 ON users;
    CREATE USER app_edugest IDENTIFIED BY "App_EduGest_2026" QUOTA 0 ON users;

    GRANT role_office     TO sec_ana, app_edugest;
    GRANT role_teacher    TO prof_marta;
    GRANT role_management TO jef_carmen;
    ```

2. **As `EDUGEST`** (owner of the objects), grant the object privileges to the roles:

    ```sql
    -- School office
    GRANT SELECT ON student       TO role_office;
    GRANT SELECT ON enrolment     TO role_office;
    GRANT SELECT ON student_group TO role_office;
    GRANT SELECT ON module        TO role_office;
    GRANT INSERT, UPDATE ON student TO role_office;
    GRANT INSERT, UPDATE (attempt, enrolment_date) ON enrolment TO role_office;

    -- Teachers
    GRANT SELECT ON v_student_list     TO role_teacher;
    GRANT SELECT ON v_enrolment_detail TO role_teacher;
    GRANT SELECT, UPDATE (final_mark) ON enrolment TO role_teacher;
    GRANT SELECT, INSERT, UPDATE ON absence TO role_teacher;
    ```

3. **As `SYSTEM`**, give the head of studies read access to the whole schema with a schema privilege (Oracle 23ai and later):

    ```sql
    GRANT SELECT ANY TABLE ON SCHEMA edugest TO role_management;
    ```

4. **Test each profile.** Connect as each user and run the test matrix. Remember to use the schema prefix:

    ```sql
    -- Connected as prof_marta
    SELECT COUNT(*) FROM edugest.v_student_list;                          -- 32
    SELECT phone FROM edugest.student;                                    -- ORA-00942
    UPDATE edugest.enrolment SET final_mark = 8 WHERE enrolment_id = 10001; -- 1 row
    UPDATE edugest.enrolment SET attempt = 2 WHERE enrolment_id = 10001;    -- ORA-01031
    ROLLBACK;
    ```

5. **Check the privileges in the data dictionary**:

    ```sql
    -- As SYSTEM
    SELECT grantee, table_name, privilege FROM dba_tab_privs WHERE owner = 'EDUGEST' ORDER BY grantee;
    SELECT grantee, table_name, column_name, privilege FROM dba_col_privs WHERE owner = 'EDUGEST';
    SELECT grantee, granted_role FROM dba_role_privs WHERE granted_role LIKE 'ROLE\_%' ESCAPE '\';
    ```

{{% /steps %}}

#### Check: test matrix

Fill in the matrix with ✅ (allowed) or ❌ (error and code). Your results must match the expected ones:

| Operation | sec_ana | prof_marta | jef_carmen |
|---|---|---|---|
| `SELECT` from `edugest.student` | ✅ | ❌ ORA-00942 | ✅ |
| `SELECT` from `edugest.v_student_list` | ❌ | ✅ | ✅ |
| `INSERT` into `edugest.student` | ✅ | ❌ | ❌ ORA-01031 |
| `UPDATE` of `final_mark` in `edugest.enrolment` | ❌ ORA-01031 | ✅ | ❌ |
| `DELETE` from `edugest.enrolment` | ❌ | ❌ | ❌ |
| `INSERT` into `edugest.absence` | ❌ | ✅ | ❌ |
| `CREATE TABLE test (x NUMBER)` | ❌ | ❌ | ❌ |

> [!NOTE]
> When a user has **no** privilege at all on an object, Oracle replies `ORA-00942: table or view does not exist` instead of "permission denied". This is a security measure: it does not reveal which objects exist. If the user has some privilege but not the one they are trying to use, the error is `ORA-01031: insufficient privileges`.

#### Common mistakes

| Problem | Cause |
|---|---|
| The user is granted a role but still cannot do anything | Roles are enabled when the user **logs in**: disconnect and connect again |
| `ORA-01045: user lacks CREATE SESSION privilege` | `CREATE SESSION` is missing from the role or the user |
| A PL/SQL procedure cannot see a table even though the role has the privilege (UD08) | In definer's rights procedures, privileges received **through roles** do not count: they must be granted directly to the user |

#### Extension

1. Create a password **profile** for the staff (5 failed attempts, expiry after 180 days) and assign it to the three personal users. Why is it **not** a good idea to assign it to `app_edugest`?
2. Revoke `role_office` from `app_edugest` and create a specific role for the application. Justify why a technical account should not share a role with people.

---

## Practical 5.8 · Debugging a faulty script

{{< practica num="5.8" tipo="Reto" duracion="1 session" nivel="3" ra="RA2: b, c, d, e" sgbd="Oracle 26ai" entrega="Corrected script + error report" >}}

#### Objective

Diagnose syntax and design errors from the DBMS messages.

#### Task

This script for a gym has **at least ten errors**, some of Oracle syntax and others of design. Run it, fix the errors one by one and document them in a table: line, Oracle message (if any), cause and fix.

```sql
CREATE TABLE gym_session (
    session_id INT AUTO_INCREMENT PRIMARY KEY,
    activity_id NUMBER(5) REFERENCES activity(activity_id),
    session_day DATE NOT NULL,
    room VARCHAR2(10)
    places NUMBER(3) CHECK (places > 0)
);

CREATE TABLE activity (
    activity_id NUMBER(5) PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    price NUMBER(3,2) CHECK (price >= 0)
);

CREATE TABLE member (
    member_no NUMBER(6) PRIMARY KEY,
    id_card NUMBER(8),
    name VARCHAR2(80) NOT NULL,
    start_date DATE DEFAULT SYSDATE CHECK (start_date <= SYSDATE),
    age NUMBER(3)
);

CREATE TABLE booking (
    member_no NUMBER(6) REFERENCES member,
    session_id NUMBER(6) REFERENCES gym_session,
    booking_date DATE,
    PRIMARY KEY (member_no)
) ENGINE = InnoDB;

ALTER TABLE member ADD COLUMN email VARCHAR2(100);
```

{{% details title="Hint: categories of errors you must find" %}}
Syntax from another DBMS (2), creation order (1), missing comma (1), `CHECK` not allowed in Oracle (1), insufficient numeric precision (1), unsuitable data type for a person identifier (1), derived attribute (1), incorrect primary key (1), unnamed constraints (all of them).
{{% /details %}}

---

## EduGest project · UD05: implementation

{{< practica num="EduGest-5" tipo="Proyecto" duracion="Cross-cutting work (2 weeks)" nivel="3" ra="RA2: a-h · RA6: a, f" sgbd="Oracle 26ai" entrega="edugest/01_schema.sql, 03_security.sql, 04_views_indexes.sql and docs/05-implementation.md" >}}

#### Task

1. **Your schema script.** Implement **your** normalised relational model (EduGest-4) in Oracle in a re-runnable script, with all constraints named, indexes on the foreign keys and comments on the tables.
2. **Comparison.** Run your script in a user `EDUGEST_MINE` and the reference script in `EDUGEST`. Use the data dictionary (`USER_TAB_COLUMNS`, `USER_CONSTRAINTS`) to list the differences and justify yours in `05-implementation.md`.
3. **Constraints that can be implemented with DDL.** From your constraint catalogue (UD03-UD04), implement all those that can be expressed with `CHECK` or function-based unique indexes. Mark the ones left for UD08.
4. **Security.** Hand in `03_security.sql` (practical 5.7 complete, with profiles) and the test matrix.
5. **Views and indexes.** Hand in `04_views_indexes.sql` (practical 5.6 and its extension).
6. **Diagram.** Use SQL Developer Data Modeler to generate the relational diagram of the `EDUGEST` schema by reverse engineering and include it in the documentation.

#### Check

{{% comprobacion %}}
- [ ] The scripts run from start to finish on an empty schema.
- [ ] `SELECT COUNT(*) FROM user_constraints WHERE constraint_name LIKE 'SYS%';` returns 0 in your schema (all constraints are named).
- [ ] The security matrix is complete and matches the expected results.

> [!TIP]
> From UD06 onwards, **the whole class** works on the `EDUGEST` reference schema loaded with scripts 01 and 02, so that the query results match those in the notes.
{{% /comprobacion %}}
