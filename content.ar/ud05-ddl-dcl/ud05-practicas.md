---
title: "DDL: تعريف البيانات - التطبيقات العملية"
weight: 2
bookToc: true
---

# UD05 · التطبيقات العملية

{{< ra "RA2:a,b,c,d,e,f,g,h" "RA6:a,b,c,d,e,f,h" "RA3:h" >}}

| التطبيق | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 5.1 الجداول والقيود الأولى في Oracle | موجَّه | ●○○ | RA2.b وRA2.c وRA2.d وRA2.e |
| 5.2 من مخطط Chen إلى DDL في Oracle | موجَّه | ●●○ | RA2.b وRA2.d وRA2.e وRA6.f |
| 5.3 المكتبة: سكربت كامل ومجموعة اختبارات | موجَّه | ●●○ | RA2.b-e وRA2.h |
| 5.4 ست حالات للتنفيذ | مستقل | ●●○ | RA2.b-e |
| 5.5 تطوّر المخطط باستخدام ALTER | موجَّه | ●●○ | RA2.b وRA2.e وRA2.h |
| 5.6 الفهارس والعروض والمتتاليات في EduGest | موجَّه | ●●○ | RA2.f وRA2.h |
| 5.7 المستخدمون والأدوار والصلاحيات في EduGest | موجَّه | ●●● | RA2.g وRA2.h |
| 5.8 تصحيح سكربت معيب | تحدٍّ | ●●● | RA2.b-e |
| مشروع EduGest · UD05 | مشروع | ●●● | RA2 كاملًا |

> [!IMPORTANT]
> **قبل أن تبدأ.** تحتاج إلى أن تكون بيئة [الدليل](/guia/entorno) جاهزة وتعمل. في التطبيقات من 5.1 إلى 5.5، أنشئ مستخدم اختبار خاصًا بك حتى لا تخلط التمارين بالمشروع. اتصل بصفتك `SYSTEM` بـ `FREEPDB1` ونفّذ:
>
> ```sql
> CREATE USER practice IDENTIFIED BY "Practice_2026" DEFAULT TABLESPACE users QUOTA UNLIMITED ON users;
> GRANT DB_DEVELOPER_ROLE TO practice;
> ```

---

## التطبيق 5.1 · الجداول والقيود الأولى في Oracle

{{< practica num="5.1" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA2: b, c, d, e" sgbd="Oracle AI Database 26ai Free · SQL Developer أو SQLcl" entrega="p5_1.sql + p5_1_output.txt" >}}

#### الهدف

إنشاء جداول مترابطة في Oracle، والتحقق من أن القيود (constraints) تحمي البيانات، وتعلّم تفسير رسائل الخطأ التي يصدرها نظام إدارة قواعد البيانات.

#### السياق

يحتاج متجر إلكتروني إلى تخزين **زبائنه** و**طلباتهم**. يمكن للزبون أن يقدّم طلبات كثيرة، وكل طلب ينتمي إلى زبون واحد فقط.

{{< diagrama src="en/chen-cliente-pedido.svg" caption="مخطط Chen للعلاقة 1:N بين CUSTOMER وORDER" >}}

#### الإجراء

{{% steps %}}

1. **اتصل بصفتك `PRACTICE`** وافتح ملفًا باسم `p5_1.sql`. ابدأ بالترويسة وبـ `SPOOL`:

    ```sql
    -- Practical 5.1 · Shop · Name Surnames
    SPOOL p5_1_output.txt
    ```

2. **أنشئ الجدول الأب.** يجب أن يوجد الجدول المُشار إليه قبل الجدول الذي يشير إليه.

    ```sql
    CREATE TABLE customer (
        customer_id  NUMBER(6)      CONSTRAINT pk_customer PRIMARY KEY,
        name         VARCHAR2(100)  CONSTRAINT nn_customer_name NOT NULL,
        email        VARCHAR2(254)  CONSTRAINT nn_customer_email NOT NULL,
        signup_date  DATE           DEFAULT SYSDATE NOT NULL,
        CONSTRAINT uq_customer_email UNIQUE (email)
    );
    ```

3. **أنشئ الجدول الابن** مع المفتاح الأجنبي (foreign key) في جهة N:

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

4. **تحقّق من البنية** باستخدام `DESC` وقاموس البيانات (data dictionary):

    ```sql
    DESC orders

    SELECT constraint_name, constraint_type, search_condition_vc, r_constraint_name
    FROM   user_constraints
    WHERE  table_name IN ('CUSTOMER', 'ORDERS')
    ORDER  BY table_name, constraint_type;
    ```

5. **أدخل بيانات صالحة** (ستدرس `INSERT` بالتفصيل في UD07):

    ```sql
    INSERT INTO customer (customer_id, name, email) VALUES (1, 'Ana Ruiz', 'ana@mail.com');
    INSERT INTO customer (customer_id, name, email) VALUES (2, 'Luis Gil', 'luis@mail.com');
    INSERT INTO orders (order_no, amount, customer_id) VALUES (1001, 59.90, 1);
    COMMIT;
    ```

6. **تسبّب في كل خطأ عمدًا.** نفّذ هذه التعليمات واحدة تلو الأخرى، ودوّن رمز الخطأ والقيد الذي يسبّبه وسببه:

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

7. **أغلق السجل** باستخدام `SPOOL OFF` وألغِ أي تغييرات معلّقة باستخدام `ROLLBACK`.

{{% /steps %}}

#### التحقق

أكمل هذا الجدول. يجب أن تطابق نتيجتك ما يلي:

| التعليمة | الخطأ المتوقع | القيد |
|---|---|---|
| a | ORA-00001 | `PK_CUSTOMER` |
| b | ORA-00001 | `UQ_CUSTOMER_EMAIL` |
| c | ORA-01400 | `NN_CUSTOMER_NAME` |
| d | ORA-02290 | `CK_ORDERS_AMOUNT` |
| e | ORA-02290 | `CK_ORDERS_STATUS` |
| f | ORA-02291 | `FK_ORDERS_CUSTOMER` (*parent key not found*) |
| g | ORA-02292 | `FK_ORDERS_CUSTOMER` (*child record found*) |
| h | ORA-02449 | للجدول مفاتيح أجنبية تشير إليه |

> [!TIP]
> لاحظ أن رسالة الخطأ تتضمن **اسم القيد**: `ORA-02290: check constraint (PRACTICE.CK_ORDERS_AMOUNT) violated`. أما مع الأسماء التي يولّدها النظام (`SYS_C008345`) فسيتعيّن عليك البحث في قاموس البيانات عن معناها.

#### أخطاء شائعة

| العَرَض | السبب |
|---|---|
| `ORA-00955: name is already used by an existing object` | الجدول موجود مسبقًا. أضف `DROP TABLE ... CASCADE CONSTRAINTS PURGE;` في بداية السكربت |
| `ORA-00907: missing right parenthesis` | تنقص فاصلة بين الأعمدة، أو توجد فاصلة زائدة قبل القوس الأخير |
| `ORA-00904: invalid identifier` | عمود مكتوب خطأً، أو كلمة محجوزة مستخدمة اسمًا (`date` و`number` و`user`...) |

#### توسعة

عدّل `fk_orders_customer` بحيث يؤدي حذف زبون إلى حذف طلباته. سيتعيّن عليك حذف القيد وإنشاؤه من جديد باستخدام `ALTER TABLE`. هل هذا قرار جيد لمتجر؟ علّل إجابتك.

---

## التطبيق 5.2 · من مخطط Chen إلى DDL في Oracle

{{< practica num="5.2" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA2: b, d, e · RA6: f" sgbd="Oracle AI Database 26ai Free" entrega="p5_2.sql بالحالات الخمس" >}}

#### الهدف

تنفيذ أنماط التحويل من UD03 في Oracle (1:N وN:M والكيان الضعيف و1:1 والتسلسل الهرمي)، والتعرّف على الفروق عن أنظمة إدارة قواعد البيانات الأخرى.

#### السياق

كتب زميل لك هذه الأمثلة لـ **MySQL 8**. ويجب نقلها إلى **Oracle**. لكل حالة لديك النسختان في تبويبات: قارن بينهما قبل أن تنظر إلى نسخة Oracle.

### الحالة A · علاقة N:M ذات سمات

{{< diagrama src="en/chen-alumno-asignatura.svg" caption="مخطط Chen للعلاقة N:M بين STUDENT وSUBJECT مع السمات" >}}

{{< tabs >}}
{{% tab "MySQL 8 (الأصلية)" %}}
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

{{% details title="ما الذي تغيّر ولماذا؟" %}}
1. يصبح `INT` و`DECIMAL` ‏`NUMBER`؛ ويصبح `VARCHAR` ‏`VARCHAR2`. ولا حاجة إلى `ENGINE = InnoDB`.
2. **لا يوجد** `ON UPDATE CASCADE` في Oracle. ولا ينبغي أن تتغيّر المفاتيح الأساسية أبدًا.
3. `mark IS NULL OR ...` غير ضروري: فالقيد `CHECK` يقبل أصلًا الصفوف التي يكون فيها الشرط مجهولًا.
4. حُذف `ON DELETE CASCADE` من المادة: فحذف مادة لا ينبغي أن يحذف علامات الطلاب بصمت. وهذا قرار تصميمي يجب أن تعلّله.
5. أُضيف فهرس على `subject_id`. أما العمود `student_id` فلا يحتاج إلى فهرس لأنه العمود الأول في المفتاح الأساسي، الذي له فهرس أصلًا.
{{% /details %}}

### الحالة B · كيان ضعيف بمفتاح مركّب

{{< diagrama src="en/chen-edificio-aula.svg" caption="مخطط Chen للكيان الضعيف CLASSROOM التابع لـ BUILDING" >}}

{{< tabs >}}
{{% tab "MySQL 8 (الأصلية)" %}}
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

هنا **يكون** لـ `ON DELETE CASCADE` معنى: فالقاعة لا توجد من دون مبناها (تبعية وجود).

### الحالة C · علاقة 1:1 اختيارية

{{< diagrama src="en/chen-empleado-vehiculo.svg" caption="مخطط Chen للعلاقة 1:1 الاختيارية بين EMPLOYEE وVEHICLE" >}}

اكتب نسخة Oracle بنفسك انطلاقًا من نسخة MySQL، ثم قارنها بالحل.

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

{{< solucion id="ud05-001" title="الحل في Oracle" />}}

### الحالة D · التسلسل الهرمي (جدول للصنف الأعلى وجدول لكل صنف فرعي)

{{< diagrama src="en/chen-jerarquia-empleados.svg" caption="مخطط EER لتخصيص EMPLOYEE" >}}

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
> **حيلة احترافية لضمان تسلسل هرمي منفصل (disjoint) باستخدام القيود فقط.** يتكرّر المميِّز `staff_type` في كل صنف فرعي مع `CHECK` ذي قيمة ثابتة، ويكون المفتاح الأجنبي مركّبًا (id, type). وبهذه الطريقة لا يمكن لموظف من النوع `'ADM'` أن يظهر في `PROGRAMMER`: إذ لن يجد المفتاح الأجنبي (id, 'PRO') صفّه. أما ما **لا** تضمنه فهو أن يكون التسلسل الهرمي **كليًّا** (أن يكون كل موظف في صنف فرعي ما).

#### التحقق

اختبر التسلسل الهرمي:

```sql
INSERT INTO staff VALUES (1, 'Marta', 'PRO');
INSERT INTO programmer (staff_id, main_language) VALUES (1, 'Java');            -- correct
INSERT INTO clerk (staff_id, office_skill_level) VALUES (1, 'Advanced');        -- must fail
ROLLBACK;
```

- [ ] تُنشأ الحالات الخمس من دون أخطاء عند تنفيذ السكربت من بدايته إلى نهايته مرتين متتاليتين (ضمِّن تعليمات `DROP` الأولية).
- [ ] يفشل الإدخال الأخير بالخطأ ORA-02291.
- [ ] تشرح في `p5_2.sql` كل فرق بين MySQL وOracle بتعليقات.

---

## التطبيق 5.3 · المكتبة: سكربت كامل ومجموعة اختبارات

{{< practica num="5.3" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA2: b, c, d, e, h" sgbd="Oracle 26ai · SQL Developer Data Modeler (اختياري)" entrega="library.sql + library_tests.sql" >}}

#### الهدف

بناء سكربت إنشاء احترافي (قابل لإعادة التنفيذ ومرتّب ومعلَّق عليه) و**مجموعة اختبارات** تثبت أن كل قيد يعمل.

#### السياق

ننفّذ المخطط العلائقي للمكتبة من [التطبيق 3.1](/ud03-modelo-relacional/ud03-practicas).

{{< diagrama src="en/chen-biblioteca.svg" caption="مخطط Chen للمكتبة" >}}

#### الإجراء

{{% steps %}}

1. **كتلة التنظيف** بترتيب عكسي للتبعيات:

    ```sql
    DROP TABLE loan       CASCADE CONSTRAINTS PURGE;
    DROP TABLE book_copy  CASCADE CONSTRAINTS PURGE;
    DROP TABLE writes     CASCADE CONSTRAINTS PURGE;
    DROP TABLE member     CASCADE CONSTRAINTS PURGE;
    DROP TABLE book       CASCADE CONSTRAINTS PURGE;
    DROP TABLE author     CASCADE CONSTRAINTS PURGE;
    ```

2. **الجداول التي لا تبعيات لها** (`AUTHOR` و`BOOK` و`MEMBER`):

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

3. **الجداول التابعة** (`WRITES` و`BOOK_COPY` و`LOAN`):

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

4. **وثّق** التصميم باستخدام `COMMENT ON` على الجداول وعلى الأعمدة الأقل وضوحًا.

5. **اكتب مجموعة الاختبارات** في ملف منفصل. كل اختبار يذكر النتيجة المتوقعة:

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

#### التحقق

{{% comprobacion %}}
- [ ] يمكن تنفيذ سكربت الإنشاء **مرتين متتاليتين** من دون أخطاء غير `ORA-00942` الناتج عن تعليمات `DROP` الأولية في المرة الأولى.
- [ ] تضم المجموعة **12 اختبارًا** على الأقل: اختبار واحد على الأقل لكل قيد `CHECK` و`UNIQUE` و`FOREIGN KEY`.
- [ ] كل اختبار يذكر النتيجة المتوقعة، والنتيجة الفعلية تطابقها.
- [ ] اختياري: تستورد المخطط في SQL Developer Data Modeler ‏(*File → Import → Data Dictionary*) وترفق المخطط العلائقي المولَّد.
{{% /comprobacion %}}

#### توسعة

لا يمكن التعبير بقيد `CHECK` عن القاعدة «لا يمكن أن يكون لنسخة إعارتان مفتوحتان في الوقت نفسه». تلميح: يسمح Oracle بـ **الفهارس الفريدة القائمة على دوال** (function-based unique indexes) التي لا تفهرس إلا الصفوف التي تحقق شرطًا ما:

```sql
CREATE UNIQUE INDEX ux_loan_open ON loan (
    CASE WHEN return_date IS NULL THEN isbn END,
    CASE WHEN return_date IS NULL THEN copy_no END
);
```

اشرح لماذا تعمل (فكّر في كيفية تعامل Oracle مع الصفوف التي تكون كل مفاتيح فهرسها `NULL`)، وأضف اختبارين يثبتان ذلك.

---

## التطبيق 5.4 · ست حالات للتنفيذ

{{< practica num="5.4" tipo="Autónoma" duracion="3 حصص" nivel="2" ra="RA2: b, c, d, e" sgbd="Oracle 26ai" entrega="سكربت لكل حالة + مجموعة اختبارات" >}}

#### الهدف

تنفيذ مخططات صغيرة بكل قيودها واختبارها بشكل مستقل.

#### المهمة

لكل حالة: حدّد الجداول وأنواع البيانات والمفاتيح الأساسية والأجنبية والقيود وسياسة الحذف؛ واكتب DDL بالترتيب الصحيح؛ واكتب **ثلاثة اختبارات على الأقل** (واحد صالح واثنان يجب أن يفشلا).

**1. العيادة: المواعيد والمرضى.** ينتمي الموعد إلى مريض واحد؛ ويمكن أن يكون للمريض عدة مواعيد. لكل موعد، خزّن التاريخ والسبب والأجرة. ولا يمكن أن تكون الأجرة سالبة. ويجب ألا يُحذف المرضى الذين لهم مواعيد مسجّلة.

{{< diagrama src="en/chen-paciente-consulta.svg" caption="مخطط Chen لـ PATIENT وAPPOINTMENT" >}}

**2. السينما: الأفلام والممثلون.** للفيلم عدة ممثلين، ويمكن للممثل أن يظهر في أفلام كثيرة. وتخزّن العلاقة الشخصية وترتيب الظهور. ولا يمكن للممثل نفسه أن يظهر مرتين في فيلم واحد، ولا يمكن لممثلَين أن يكون لهما الترتيب نفسه في فيلم واحد.

{{< diagrama src="en/chen-actor-pelicula.svg" caption="مخطط Chen لـ ACTOR وFILM" >}}

**3. الفندق: الغرف الضعيفة.** تُعرَّف كل غرفة برقمها داخل الفندق. خزّن السعة وسعر الليلة، وكلاهما أكبر من الصفر. وإذا حُذف فندق، تُحذف غرفه أيضًا.

{{< diagrama src="en/chen-hotel-habitacion.svg" caption="مخطط Chen لـ HOTEL وROOM" >}}

**4. الشركة: الموظفون والأقسام.** يعمل كل موظف في قسم واحد، ويمكن أن يوجد القسم قبل تعيين أي موظف. ولكل قسم رئيس، وهو أحد الموظفين (تبعية دائرية!). خزّن اسم القسم وتاريخ تعيين الموظف، الذي لا يمكن أن يكون قبل 1990.

**5. المتجر: الطلبات والمنتجات.** يتضمن الطلب عدة منتجات؛ ويظهر المنتج في طلبات كثيرة. لكل سطر، خزّن الكمية (موجبة) وسعر الوحدة المطبَّق. ولا يكرّر الطلب منتجًا. أضف عمودًا **افتراضيًّا** (virtual) باسم `line_amount`.

**6. موظفو المدرسة.** كل موظف إما أستاذ وإما تقني، ولا يكون الاثنين معًا أبدًا. للأستاذ تخصص؛ وللتقني مجال دعم. استخدم تقنية الحالة D من التطبيق 5.2.

#### التحقق

{{% comprobacion %}}
- [ ] لكل قيد اسم بالبادئة الصحيحة.
- [ ] تنشئ الحالة 4 المفتاح الأجنبي للرئيس باستخدام `ALTER TABLE` بعد إنشاء الجدولين.
- [ ] تستخدم الحالة 5 ‏`GENERATED ALWAYS AS (quantity * unit_price) VIRTUAL`.
- [ ] لا يستخدم أي سكربت `ON UPDATE` أو `ENGINE`.

{{% details title="تلميح: الحالة 4 (التبعية الدائرية)" %}}
أنشئ `DEPARTMENT` من دون عمود الرئيس، أو مع العمود ولكن من دون المفتاح الأجنبي. أنشئ `EMPLOYEE` مع مفتاحه الأجنبي إلى `DEPARTMENT`. وأخيرًا: `ALTER TABLE department ADD CONSTRAINT fk_department_head FOREIGN KEY (head_id) REFERENCES employee (employee_id);`. وستواجه المشكلة نفسها عند **إدخال** البيانات: أدخل القسم من دون رئيس، ثم الموظف، وأخيرًا حدّث الرئيس.
{{% /details %}}
{{% /comprobacion %}}

---

## التطبيق 5.5 · تطوّر المخطط باستخدام ALTER

{{< practica num="5.5" tipo="Guiada" duracion="حصة واحدة" nivel="2" ra="RA2: b, e, h" sgbd="Oracle 26ai" entrega="p5_5_changes.sql" >}}

#### الهدف

تعديل مخطط قيد الاستخدام من دون فقدان البيانات، كما يحدث عندما تتغيّر متطلبات تطبيق في بيئة الإنتاج.

#### السياق

يعمل متجر التطبيق 5.1 منذ شهر وفيه بيانات. وتصل تغييرات المتطلبات التالية:

#### المهمة والإجراء

لكل تغيير، اكتب التعليمة وتحقّق من النتيجة باستخدام `DESC` أو قاموس البيانات.

| # | المتطلب | تلميح |
|---|---|---|
| 1 | تخزين رقم هاتف الزبون (اختياري) | `ADD` |
| 2 | يمكن أن يصل طول الأسماء إلى 150 حرفًا | `MODIFY` |
| 3 | تخزين عنوان التسليم لكل طلب، وهو **إلزامي** | ماذا يحدث للطلبات الموجودة مسبقًا؟ استخدم `DEFAULT` أو حدّثها أولًا |
| 4 | يُعاد تسمية عمود الهاتف إلى `contact_phone` | `RENAME COLUMN` |
| 5 | إضافة الحالة `'RETURNED'` إلى القيم المسموح بها | احذف `CHECK` وأنشئه من جديد |
| 6 | لم يعد البريد الإلكتروني فريدًا (عدة حسابات لشركة واحدة) | `DROP CONSTRAINT` |
| 7 | حذف الجدول `orders` خطأً واستعادته | `DROP` من دون `PURGE` + `FLASHBACK TABLE` |

{{< solucion id="ud05-002" title="الحل" />}}

#### أخطاء شائعة

> [!WARNING]
> - `ORA-01758: table must be empty to add mandatory (NOT NULL) column` إذا أضفت عمودًا `NOT NULL` من دون `DEFAULT` إلى جدول فيه صفوف.
> - `ORA-01441: cannot decrease column length because some value is too big` إذا قصّرت `VARCHAR2` إلى أقل من أطول قيمة مخزّنة.

---

## التطبيق 5.6 · الفهارس والعروض والمتتاليات في EduGest

{{< practica num="5.6" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA2: f, h" sgbd="Oracle 26ai · المخطط EDUGEST مع السكربتين 01 و02" entrega="edugest/04_views_indexes.sql" >}}

#### الهدف

إنشاء الكائنات التي تسهّل الوصول إلى البيانات وتحميها، على المخطط المرجعي لـ EduGest.

#### المتطلبات

حمّل المخطط المرجعي: نفّذ [سكربتات المشروع](/guia/proyecto-edugest) 00 و01 و02.

#### الإجراء

{{% steps %}}

1. **راجع الفهارس الموجودة** واشرح سبب وجود كل منها:

    ```sql
    SELECT i.table_name, i.index_name, i.uniqueness, c.column_name, c.column_position
    FROM   user_indexes i JOIN user_ind_columns c ON c.index_name = i.index_name
    ORDER  BY i.table_name, i.index_name, c.column_position;
    ```

2. **فهرس للبحث بالكنية** (تبحث سكرتارية المدرسة عن الطلاب بهذه الطريقة طوال الوقت):

    ```sql
    CREATE INDEX ix_student_surnames ON student (surnames, name);
    ```

3. **عرض (view) قائمة للأساتذة**، من دون بيانات الاتصال الشخصية (تقليل البيانات وفق GDPR):

    ```sql
    CREATE OR REPLACE VIEW v_student_list AS
        SELECT student_id, student_number, surnames, name, group_code
        FROM   student
        WITH READ ONLY;
    ```

4. **عرض مقروء للتسجيلات**، يُخفي المعرّفات الداخلية (لمحة مسبقة عن UD06):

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

5. **عرض `WITH CHECK OPTION`** حتى لا يتمكّن المرشدون من تسجيل الغيابات غير المبرَّرة إلا عبر عرض محدد:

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

6. **متتالية (sequence)** لترقيم الشهادات التي تصدرها سكرتارية المدرسة:

    ```sql
    CREATE SEQUENCE seq_certificate START WITH 1 INCREMENT BY 1 NOCACHE;
    SELECT 'CERT-2026-' || LPAD(seq_certificate.NEXTVAL, 5, '0') AS certificate_no FROM dual;
    ```

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تُرجع `SELECT COUNT(*) FROM v_student_list;` القيمة **32**.
- [ ] تُرجع `SELECT COUNT(*) FROM v_enrolment_detail;` القيمة **143**.
- [ ] تفشل `UPDATE v_student_list SET name = 'X' WHERE student_id = 1;` بالخطأ ORA-42399 ‏(*cannot perform a DML operation on a read-only view*).
- [ ] يفشل الإدخال في الخطوة 5 بالخطأ ORA-01402.
- [ ] تُظهر `SELECT view_name FROM user_views;` العروض الثلاثة.
{{% /comprobacion %}}

#### توسعة

أنشئ عرضًا `v_group_summary` يضم رمز المجموعة والبرنامج والفترة والاسم الكامل للمرشد (يجب أن تظهر المجموعات التي ليس لها مرشد أيضًا). ستحتاج إلى `LEFT JOIN`، الذي ستراه في UD06.

---

## التطبيق 5.7 · المستخدمون والأدوار والصلاحيات في EduGest

{{< practica num="5.7" tipo="Guiada" duracion="حصتان" nivel="3" ra="RA2: g, h" sgbd="Oracle 26ai (اتصالات بصفة SYSTEM وEDUGEST والمستخدمين الذين تنشئهم)" entrega="edugest/03_security.sql + مصفوفة الاختبارات" >}}

#### الهدف

تصميم نموذج الأمان في EduGest وتنفيذه بتطبيق مبدأ الحد الأدنى من الصلاحيات (least privilege)، وإثبات عمله بالاختبارات.

#### السياق

سيكون لـ EduGest ملفات الوصول التالية:

| الملف | الاحتياجات |
|---|---|
| **سكرتارية المدرسة** | الاستعلام عن كل شيء؛ وتسجيل الطلاب والتسجيلات وتعديلها. لا يمكنها حذف التسجيلات ولا تغيير العلامات |
| **الأساتذة** | رؤية قائمة الطلاب (من دون بيانات الاتصال)، وإدخال العلامات وتسجيل الغيابات |
| **رئيس الدراسات** | الاستعلام عن كل شيء من دون تعديل أي شيء |
| **تطبيق الويب** | مثل سكرتارية المدرسة، بحساب تقني |

#### الإجراء

{{% steps %}}

1. **بصفتك `SYSTEM`**، أنشئ الأدوار ومستخدمي الاختبار:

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

2. **بصفتك `EDUGEST`** (مالك الكائنات)، امنح صلاحيات الكائنات للأدوار:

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

3. **بصفتك `SYSTEM`**، امنح رئيس الدراسات صلاحية القراءة على المخطط كله بصلاحية مخطط (Oracle 23ai وما بعده):

    ```sql
    GRANT SELECT ANY TABLE ON SCHEMA edugest TO role_management;
    ```

4. **اختبر كل ملف.** اتصل بصفة كل مستخدم ونفّذ مصفوفة الاختبارات. تذكّر استخدام بادئة المخطط:

    ```sql
    -- Connected as prof_marta
    SELECT COUNT(*) FROM edugest.v_student_list;                          -- 32
    SELECT phone FROM edugest.student;                                    -- ORA-00942
    UPDATE edugest.enrolment SET final_mark = 8 WHERE enrolment_id = 10001; -- 1 row
    UPDATE edugest.enrolment SET attempt = 2 WHERE enrolment_id = 10001;    -- ORA-01031
    ROLLBACK;
    ```

5. **تحقّق من الصلاحيات في قاموس البيانات**:

    ```sql
    -- As SYSTEM
    SELECT grantee, table_name, privilege FROM dba_tab_privs WHERE owner = 'EDUGEST' ORDER BY grantee;
    SELECT grantee, table_name, column_name, privilege FROM dba_col_privs WHERE owner = 'EDUGEST';
    SELECT grantee, granted_role FROM dba_role_privs WHERE granted_role LIKE 'ROLE\_%' ESCAPE '\';
    ```

{{% /steps %}}

#### التحقق: مصفوفة الاختبارات

املأ المصفوفة بـ ✅ (مسموح) أو ❌ (خطأ ورمزه). يجب أن تطابق نتائجك النتائج المتوقعة:

| العملية | sec_ana | prof_marta | jef_carmen |
|---|---|---|---|
| `SELECT` من `edugest.student` | ✅ | ❌ ORA-00942 | ✅ |
| `SELECT` من `edugest.v_student_list` | ❌ | ✅ | ✅ |
| `INSERT` في `edugest.student` | ✅ | ❌ | ❌ ORA-01031 |
| `UPDATE` لـ `final_mark` في `edugest.enrolment` | ❌ ORA-01031 | ✅ | ❌ |
| `DELETE` من `edugest.enrolment` | ❌ | ❌ | ❌ |
| `INSERT` في `edugest.absence` | ❌ | ✅ | ❌ |
| `CREATE TABLE test (x NUMBER)` | ❌ | ❌ | ❌ |

> [!NOTE]
> عندما **لا** يملك المستخدم أي صلاحية على كائن ما، يردّ Oracle بـ `ORA-00942: table or view does not exist` بدلًا من «تم رفض الإذن». وهذا إجراء أمني: فهو لا يكشف عن الكائنات الموجودة. أما إذا كان للمستخدم صلاحية ما ولكن ليست الصلاحية التي يحاول استخدامها، فالخطأ هو `ORA-01031: insufficient privileges`.

#### أخطاء شائعة

| المشكلة | السبب |
|---|---|
| مُنح المستخدم دورًا لكنه ما زال لا يستطيع فعل أي شيء | تُفعَّل الأدوار عند **تسجيل دخول** المستخدم: اقطع الاتصال واتصل من جديد |
| `ORA-01045: user lacks CREATE SESSION privilege` | ينقص `CREATE SESSION` في الدور أو لدى المستخدم |
| لا يرى إجراء PL/SQL جدولًا رغم أن للدور الصلاحية (UD08) | في الإجراءات ذات حقوق المُعرِّف (definer's rights)، لا تُحتسب الصلاحيات الممنوحة **عبر الأدوار**: يجب منحها للمستخدم مباشرة |

#### توسعة

1. أنشئ **ملف تعريف** (profile) لكلمات مرور الموظفين (5 محاولات فاشلة، وانتهاء الصلاحية بعد 180 يومًا) وأسنده إلى المستخدمين الشخصيين الثلاثة. لماذا **ليس** من الجيد إسناده إلى `app_edugest`؟
2. اسحب `role_office` من `app_edugest` وأنشئ دورًا خاصًا بالتطبيق. علّل لماذا لا ينبغي لحساب تقني أن يتشارك دورًا مع الأشخاص.

---

## التطبيق 5.8 · تصحيح سكربت معيب

{{< practica num="5.8" tipo="Reto" duracion="حصة واحدة" nivel="3" ra="RA2: b, c, d, e" sgbd="Oracle 26ai" entrega="السكربت المصحَّح + تقرير الأخطاء" >}}

#### الهدف

تشخيص أخطاء الصياغة والتصميم انطلاقًا من رسائل نظام إدارة قواعد البيانات.

#### المهمة

يحتوي هذا السكربت الخاص بنادٍ رياضي على **عشرة أخطاء على الأقل**، بعضها في صياغة Oracle وبعضها الآخر في التصميم. نفّذه، وصحّح الأخطاء واحدًا تلو الآخر، ووثّقها في جدول: السطر، ورسالة Oracle (إن وُجدت)، والسبب، والتصحيح.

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

{{% details title="تلميح: فئات الأخطاء التي يجب أن تجدها" %}}
صياغة من نظام إدارة آخر (2)، وترتيب الإنشاء (1)، وفاصلة ناقصة (1)، و`CHECK` غير مسموح به في Oracle ‏(1)، ودقة عددية غير كافية (1)، ونوع بيانات غير مناسب لمعرّف شخص (1)، وسمة مشتقة (1)، ومفتاح أساسي غير صحيح (1)، وقيود بلا أسماء (كلها).
{{% /details %}}

---

## مشروع EduGest · UD05: التنفيذ

{{< practica num="EduGest-5" tipo="Proyecto" duracion="عمل مستعرض (أسبوعان)" nivel="3" ra="RA2: a-h · RA6: a, f" sgbd="Oracle 26ai" entrega="edugest/01_schema.sql و03_security.sql و04_views_indexes.sql وdocs/05-implementation.md" >}}

#### المهمة

1. **سكربت مخططك.** نفّذ نموذجك العلائقي **أنت** المُطبَّع (EduGest-4) في Oracle في سكربت قابل لإعادة التنفيذ، مع تسمية كل القيود، وفهارس على المفاتيح الأجنبية، وتعليقات على الجداول.
2. **المقارنة.** نفّذ سكربتك في مستخدم `EDUGEST_MINE` والسكربت المرجعي في `EDUGEST`. استخدم قاموس البيانات (`USER_TAB_COLUMNS` و`USER_CONSTRAINTS`) لسرد الفروق وعلّل اختياراتك في `05-implementation.md`.
3. **القيود القابلة للتنفيذ بـ DDL.** من فهرس قيودك (UD03-UD04)، نفّذ كل القيود التي يمكن التعبير عنها بـ `CHECK` أو بفهارس فريدة قائمة على دوال. وأشِر إلى ما يُترك لـ UD08.
4. **الأمان.** سلّم `03_security.sql` (التطبيق 5.7 كاملًا، مع ملفات التعريف) ومصفوفة الاختبارات.
5. **العروض والفهارس.** سلّم `04_views_indexes.sql` (التطبيق 5.6 وتوسعته).
6. **المخطط.** استخدم SQL Developer Data Modeler لتوليد المخطط العلائقي لمخطط `EDUGEST` بالهندسة العكسية وضمّنه في التوثيق.

#### التحقق

{{% comprobacion %}}
- [ ] تُنفَّذ السكربتات من بدايتها إلى نهايتها على مخطط فارغ.
- [ ] تُرجع `SELECT COUNT(*) FROM user_constraints WHERE constraint_name LIKE 'SYS%';` القيمة 0 في مخططك (كل القيود مسمّاة).
- [ ] مصفوفة الأمان كاملة وتطابق النتائج المتوقعة.

> [!TIP]
> من UD06 فصاعدًا، يعمل **القسم كله** على المخطط المرجعي `EDUGEST` المحمَّل بالسكربتين 01 و02، حتى تتطابق نتائج الاستعلامات مع ما في الملاحظات.
{{% /comprobacion %}}
