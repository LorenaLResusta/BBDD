---
title: "معالجة البيانات والمعاملات - التمارين"
weight: 2
bookToc: true
---

# UD07 · التمارين

{{< ra "RA4:a,b,c,d,e,f,g,h" "RA6:f" >}}

| التمرين | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 7.1 إضافة البيانات وتعديلها وحذفها في EduGest | موجَّه | ●○○ | RA4.a وRA4.b |
| 7.2 النسخ وجداول السجل التاريخي وINSERT … SELECT | موجَّه | ●●○ | RA4.c |
| 7.3 التعديلات بالاستعلامات الفرعية | مستقل | ●●○ | RA4.b وRA4.c وRA4.h |
| 7.4 مختبر المعاملات | موجَّه | ●●○ | RA4.e وRA4.f |
| 7.5 جلستان وبيانة واحدة: التزامن والأقفال | موجَّه | ●●● | RA4.g وRA4.h |
| 7.6 تحميل العلامات باستخدام MERGE | مستقل | ●●○ | RA4.b وRA4.c |
| 7.7 تحدٍّ: سكربت ترقية العام الدراسي | تحدٍّ | ●●● | RA4.d وRA4.e وRA4.f وRA4.h |
| مشروع EduGest · UD07 | مشروع | ●●● | جميع معايير RA4 |

> [!IMPORTANT]
> قبل **كل** تمرين، أعِد EduGest إلى حالته الأصلية بتنفيذ السكربتين 01 و02 من [المشروع](/guia/proyecto-edugest). أعداد الصفوف المتأثّرة الواردة هنا تفترض البيانات الأصلية.

---

## التمرين 7.1 · إضافة البيانات وتعديلها وحذفها في EduGest

{{< practica num="7.1" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA4: a, b" sgbd="Oracle 26ai · SQL Developer" entrega="p8_1.sql + لقطات شاشة للشبكة" >}}

#### الهدف

إدراج البيانات وتحديثها وحذفها باستخدام SQL وباستخدام الأداة الرسومية، مع التحقق في كل خطوة من أثر القيود ومن ضرورة تثبيت التغييرات.

#### الإجراء

{{% steps %}}

1. **أضف طالبة جديدة.** لاحظ أننا لا نعطي قيمة `student_id`:

    ```sql
    INSERT INTO student (student_number, id_card, name, surnames, birth_date, email, town, group_code)
    VALUES ('10452001', '48123456J', 'Marina', 'López Ortega', DATE '2007-03-14',
            'marinalopez@alu.edugest.es', 'Alicante', '1DAM');

    SELECT student_id, name, surnames FROM student WHERE student_number = '10452001';
    ```

    يجب أن يكون المعرّف المولَّد **1001**، لأن عمود الهوية (identity column) يبدأ من هذه القيمة.

2. **تحقّق من العزل (isolation).** افتح **اتصالًا ثانيًا** (ورقة عمل أخرى عبر *New session*، `Ctrl+Shift+N`، أو SQLcl) وابحث عن Marina. **لن تظهر**: فالتغيير لم يُثبَّت بعد. عُد إلى الجلسة الأولى ونفّذ `COMMIT;`. كرّر الاستعلام في الجلسة الثانية: ستظهر الآن.

3. **سجّلها** في وحدة قواعد البيانات في DAM للعام 2026-27:

    ```sql
    INSERT INTO enrolment (student_id, module_id, academic_year, enrolment_date)
    VALUES (1001, (SELECT module_id FROM module WHERE code = '0484' AND programme_code = 'DAM'),
            '2026-27', DATE '2026-09-10');
    ```

    ما القيمة التي أخذها `attempt`؟ و`final_mark`؟ ولماذا؟

4. **اختبر القيود** بهذه الجمل الخاطئة ودوّن خطأ كل منها:

    ```sql
    -- a) Duplicate enrolment (same student, module and academic year)
    INSERT INTO enrolment (student_id, module_id, academic_year) VALUES (1001, 2, '2026-27');
    -- b) Academic year with the wrong format
    INSERT INTO enrolment (student_id, module_id, academic_year) VALUES (1001, 3, '2026/27');
    -- c) Mark out of range
    UPDATE enrolment SET final_mark = 11 WHERE student_id = 1001;
    ```

5. **حدّث** هاتف Marina ومجموعة الطلاب الثلاثة الذين لا مجموعة لهم:

    ```sql
    UPDATE student SET phone = '612345678' WHERE student_id = 1001;     -- 1 row
    SELECT student_id, name FROM student WHERE group_code IS NULL;      -- check first: 3 rows
    UPDATE student SET group_code = '1DAW' WHERE group_code IS NULL;    -- 3 rows
    ```

6. **عدّل باستخدام الشبكة.** افتح الجدول `STUDENT` ← تبويب *Data*، وغيّر مدينة Marina إلى "Elche" وانقر *Commit* (`F11`). افتح *Statements log* (*View → Log*) وانظر إلى جملة `UPDATE` التي ولّدتها الأداة.

7. **احذف** Marina. ماذا يحدث لتسجيلها؟ تحقّق أولًا من المفاتيح الأجنبية في `USER_CONSTRAINTS`:

    ```sql
    DELETE FROM student WHERE student_id = 1001;
    SELECT COUNT(*) FROM enrolment WHERE student_id = 1001;   -- 0: deleted in cascade
    COMMIT;
    ```

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تُنتج الخطوة 4 الأخطاء ORA-00001 (`UQ_ENROLMENT`) وORA-02290 (`CK_ENROLMENT_YEAR`) وORA-02290 (`CK_ENROLMENT_MARK`).
- [ ] للتسجيل في الخطوة 3 القيمة `attempt = 1` (القيمة الافتراضية) و`final_mark` بقيمة `NULL`.
- [ ] بعد الخطوة 7، يُرجع `SELECT COUNT(*) FROM student;` القيمة 32.
{{% /comprobacion %}}

#### أخطاء شائعة

> [!WARNING]
> - إذا **علِقت** الجلسة الثانية في الخطوة 5 أو 6، فهي تحاول تعديل صف مقفل من الجلسة الأولى التي لم تنفّذ `COMMIT` بعد. ستدرس ذلك في التمرين 7.5.
> - إغلاق SQL Developer مع وجود تغييرات معلّقة يعرض تحذيرًا يطلب منك تثبيتها أو التراجع عنها. **اقرأ التحذير.**

---

## التمرين 7.2 · النسخ وجداول السجل التاريخي وINSERT … SELECT

{{< practica num="7.2" tipo="Guiada" duracion="حصة واحدة" nivel="2" ra="RA4: c" sgbd="Oracle 26ai · EDUGEST" entrega="p8_2.sql" >}}

#### الهدف

حفظ نتيجة الاستعلامات في جداول: نسخ احتياطية سريعة، وجداول سجل تاريخي، وجداول ملخّصة.

#### الإجراء

{{% steps %}}

1. **نسخة احتياطية باستخدام CTAS** قبل تعديل حسّاس:

    ```sql
    CREATE TABLE bak_enrolment AS SELECT * FROM enrolment;
    SELECT COUNT(*) FROM bak_enrolment;     -- 143
    ```

    قارن قيود `ENROLMENT` و`BAK_ENROLMENT` في `USER_CONSTRAINTS`. أيّها نُسخ؟

2. **جدول سجل تاريخي** بتصميم خاص به، يُملأ باستخدام `INSERT ... SELECT`:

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

3. **جدول ملخّص** للوحة المعلومات:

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

4. **الاستعادة من النسخة.** حاكِ كارثة واسترجع البيانات:

    ```sql
    UPDATE enrolment SET final_mark = NULL;   -- disaster: 143 rows
    COMMIT;                                   -- and committed too!

    UPDATE enrolment e
    SET    final_mark = (SELECT b.final_mark FROM bak_enrolment b WHERE b.enrolment_id = e.enrolment_id);
    COMMIT;

    SELECT COUNT(final_mark) FROM enrolment;  -- 137 again
    ```

5. **التنظيف:** `DROP TABLE bak_enrolment PURGE; DROP TABLE group_summary PURGE;`

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] لا يحتفظ `BAK_ENROLMENT` إلا بقيود `NOT NULL`.
- [ ] يحتوي `MARK_HISTORY` على 143 صفًا، ويمنع مفتاحه الأساسي أرشفة العام الدراسي نفسه مرتين: كرّر جملة `INSERT` وتحقّق من أنها تفشل بالخطأ ORA-00001.
- [ ] بعد الخطوة 4، تعود العلامات إلى قيمها الأصلية.
{{% /comprobacion %}}

#### توسيع

لماذا يتضمّن المفتاح الأساسي لـ `MARK_HISTORY` العمود `programme_code`؟ فكّر في الوحدة 0484 الموجودة في DAM وفي DAW معًا.

---

## التمرين 7.3 · التعديلات بالاستعلامات الفرعية

{{< practica num="7.3" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA4: b, c, h" sgbd="Oracle 26ai · EDUGEST" entrega="p8_3.sql (كل جملة مع SELECT التحقق الخاص بها)" >}}

#### الهدف

كتابة تعديلات تعتمد على بيانات من جداول أخرى، مع التحقق من الصفوف المتأثّرة قبل التعديل وبعده.

#### المهمة

نفّذ المهام **بالترتيب** على البيانات الأصلية. اكتب لكل منها: (1) جملة `SELECT` تعرض الصفوف التي ستُعدَّل، (2) جملة التعديل و(3) جملة `SELECT` للتحقق. يجب أن يطابق عدد الصفوف المتأثّرة العدد المذكور.

| # | المهمة | الصفوف |
|---|---|---|
| M1 | أضف الطالبة Marina López Ortega (رقم الطالب 10452001، المولودة في 14/03/2007، من Alicante، المجموعة 1DAM) | 1 |
| M2 | سجّل Marina في **جميع** وحدات السنة الأولى من DAM للعام 2026-27 بجملة واحدة | 5 |
| M3 | ارفع إلى 5 علامات قواعد البيانات في DAM (`0484`) الواقعة بين 4.5 و5 (من دون 5) | 2 |
| M4 | عيّن المجموعة 1DAW للطلاب الذين لا مجموعة لهم والمولودين في 2006 | 3 |
| M5 | اجعل الأستاذ الوحيد في قسم المعلوماتية (Informática) الذي لا يدرّس أي صف مرشدًا (tutor) لـ 2ASIR (من دون كتابة معرّفه) | 1 |
| M6 | برّر جميع غيابات الطالبة Martina Alemany Vidal | 3 |
| M7 | احذف الغيابات المبرَّرة السابقة لـ 1 نوفمبر 2025 | 5 |
| M8 | زِد ساعات وحدات السنة الثانية من DAW بنسبة 10 % (مع التقريب) | 4 |
| M9 | غيّر نطاق البريد الإلكتروني لـ**جميع** الأساتذة من `@edugest.es` إلى `@iesserragelada.es` | 12 |
| M10 | احذف Adrián Ferri Baeza (المعرّف 1). عُدّ أولًا كم صفًا سيختفي من **كل جدول** | 1 + 5 + 3 |

{{% details title="تلميحات" %}}
- **M2:** `INSERT INTO enrolment (...) SELECT 1001, module_id, '2026-27', ... FROM module WHERE ...`. إذا لم يكن لـ Marina المعرّف 1001 في قاعدة بياناتك، فاحصل على المعرّف باستعلام فرعي على رقم الطالب الخاص بها.
- **M6:** لا تخزّن الغيابات الطالب: عليك الوصول إليها عبر التسجيل. `WHERE enrolment_id IN (SELECT e.enrolment_id FROM enrolment e JOIN student s ... )`. لدى Martina ثلاث غيابات وأحدها مبرَّر من قبل: من دون شرط إضافي تتغيّر 3 صفوف؛ وإذا أضفت `AND justified = 'N'`، فصفّان فقط. والخياران يعطيان النتيجة نفسها.
- **M9:** `REPLACE(email, '@edugest.es', '@iesserragelada.es')`. هل يستوفي البريد الجديد قيد `CHECK` الخاص بالبريد؟
- **M10:** تختفي الغيابات لأن `fk_absence_enrolment` يحتوي أيضًا على `ON DELETE CASCADE`.
{{% /details %}}

{{< solucion id="ud08-001" title="الحل (M3 وM5 وM10)" />}}

#### التحقق

{{% comprobacion %}}
- [ ] تطابق الصفوف المتأثّرة ما في الجدول. وإن لم تطابقه، **فلا** تثبّت: نفّذ `ROLLBACK` وراجع الشرط.
- [ ] في النهاية، يُرجع `SELECT COUNT(*) FROM student;` القيمة 32 (33 مع Marina ناقص Adrián) ويُرجع `SELECT COUNT(*) FROM enrolment;` القيمة 143 (+5 −5).
- [ ] لا تستخدم أي جملة معرّفات مكتوبة يدويًا حين تطلب المهمة الحصول عليها.

> [!CAUTION]
> تحذف المهمة M10 سجلات أكاديمية بالتتالي (cascade). في نظام حقيقي لا يُحذف الطالب: بل يُعلَّم بأنه **منسحب** (مثلًا بعمود `leaving_date`) للحفاظ على سجله. اكتب تعليقًا في سكربتك تقترح فيه هذا البديل.
{{% /comprobacion %}}

---

## التمرين 7.4 · مختبر المعاملات

{{< practica num="7.4" tipo="Guiada" duracion="حصة واحدة" nivel="2" ra="RA4: e, f" sgbd="Oracle 26ai" entrega="p8_4.sql + جدول النتائج" >}}

#### الهدف

التحقق بالتجربة من طريقة عمل `COMMIT` و`ROLLBACK` و`SAVEPOINT` والتثبيت الضمني لجمل DDL والذرّية (atomicity) على مستوى الجملة.

#### التحضير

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

#### الإجراء

نفّذ كل تجربة و**توقّع** الأرصدة النهائية قبل الاستعلام بـ `SELECT * FROM account ORDER BY account_id;`.

| التجربة | الجمل | A | B | C |
|---|---|---|---|---|
| 1 | `UPDATE account SET balance = balance - 100 WHERE account_id = 'A';` `UPDATE account SET balance = balance + 100 WHERE account_id = 'B';` `ROLLBACK;` | | | |
| 2 | التحديثان نفسهما ثم `COMMIT;` | | | |
| 3 | `UPDATE account SET balance = balance + 10 WHERE account_id = 'C';` `SAVEPOINT s1;` `UPDATE account SET balance = 0;` `ROLLBACK TO SAVEPOINT s1;` `COMMIT;` | | | |
| 4 | `UPDATE account SET balance = balance - 50 WHERE account_id = 'B';` `UPDATE account SET balance = balance - 100 WHERE account_id = 'C';` (يفشل) `COMMIT;` | | | |
| 5 | `UPDATE account SET balance = balance + 1000 WHERE account_id = 'A';` `CREATE TABLE test_table (x NUMBER);` `ROLLBACK;` | | | |
| 6 | `UPDATE account SET balance = balance - 10;` ثم أنهِ الجلسة **بشكل غير طبيعي** (أغلق نافذة الطرفية أو اقتل العملية). اتصل مجددًا | | | |

{{< solucion id="ud08-002" title="النتائج المتوقَّعة" />}}

#### التحقق

{{% comprobacion %}}
- [ ] توقّعت بشكل صحيح 5 تجارب على الأقل من أصل 6. وإن لم يكن كذلك، فاشرح أين أخطأت.
- [ ] تستطيع أن تشرح بكلماتك **الذرّية على مستوى الجملة** (التجربة 4) ولماذا تكون خطيرة إذا ثبّت التطبيق التغييرات من دون التحقق من الأخطاء.
{{% /comprobacion %}}

#### توسيع: التحويل الآمن

اكتب تحويل 500 € من A إلى C كمعاملة **لا** تثبّت شيئًا إذا لم يؤثّر أيّ من التحديثين في صف واحد بالضبط. استخدم `SQL%ROWCOUNT` في كتلة مجهولة (anonymous block) (تمهيد لـ UD08):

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

## التمرين 7.5 · جلستان وبيانة واحدة: التزامن والأقفال

{{< practica num="7.5" tipo="Guiada" duracion="حصتان" nivel="3" ra="RA4: g, h" sgbd="Oracle 26ai · جلستان متزامنتان (ورقتا عمل لكل منهما جلستها أو طرفيتا SQLcl) + SYSTEM" entrega="الخطوط الزمنية مكتملة + لقطات شاشة" >}}

#### الهدف

مشاهدة آثار سياسات القفل ومستويات العزل المختلفة مباشرةً.

#### التحضير

استخدم الجدول `ACCOUNT` من التمرين 7.4، بعد إعادته إلى A = 1000 وB = 200 وC = 50. افتح **جلستين** باسم `EDUGEST`: **S1** و**S2**. في SQL Developer، افتح ورقة العمل الثانية عبر *Unshared SQL Worksheet* (`Ctrl+Shift+N`)؛ وإلا فستتشارك الورقتان الجلسة نفسها ولن ترى شيئًا.

#### التجربة 1 · القراءات لا تُحجَب

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = 0 WHERE account_id = 'A';` | |
| 2 | | `SELECT balance FROM account WHERE account_id = 'A';` → ? |
| 3 | `COMMIT;` | |
| 4 | | `SELECT balance FROM account WHERE account_id = 'A';` → ? |

{{% details title="النتيجة" %}}
عند t2، ترى S2 القيمة **1000** من دون انتظار: يعرض لها Oracle آخر نسخة مثبَّتة. وعند t4 ترى **0**. لا توجد قراءات قذرة (dirty reads) ولا قرّاء محجوبون.
{{% /details %}}

#### التجربة 2 · الكتابات على الصف نفسه تنتظر

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = balance + 100 WHERE account_id = 'B';` | |
| 2 | | `UPDATE account SET balance = balance + 200 WHERE account_id = 'B';` → ? |
| 3 | باسم `SYSTEM`، في جلسة ثالثة: `SELECT sid, username, blocking_session, event FROM v$session WHERE username = 'EDUGEST';` | |
| 4 | `COMMIT;` | ← ماذا يحدث في S2؟ |
| 5 | | `COMMIT;` ثم استعلم عن رصيد B |

{{% details title="النتيجة" %}}
عند t2، تبقى S2 **في الانتظار**. وعند t3 سترى أن لجلسة S2 قيمة `blocking_session` مساوية لـ SID الخاص بـ S1 والحدث `enq: TX - row lock contention`. وعند t4، تتابع S2. الرصيد النهائي لـ B هو 200 + 100 + 200 = **500**: لا يضيع أي تحديث لأن كل `UPDATE` يقرأ القيمة **الحالية** عند تنفيذه.
{{% /details %}}

#### التجربة 3 · التحديث المفقود (في التطبيق)

نحاكي تطبيقين **يقرآن** الرصيد، ويحسبان القيمة الجديدة **خارج** قاعدة البيانات ثم يكتبانها:

| t | S1 | S2 |
|---|---|---|
| 1 | `SELECT balance FROM account WHERE account_id = 'C';` → 50 | |
| 2 | | `SELECT balance FROM account WHERE account_id = 'C';` → 50 |
| 3 | `UPDATE account SET balance = 80 WHERE account_id = 'C';` (50 + 30) | |
| 4 | `COMMIT;` | |
| 5 | | `UPDATE account SET balance = 70 WHERE account_id = 'C';` (50 + 20) |
| 6 | | `COMMIT;` |

الرصيد النهائي هو **70**: لقد ضاع إيداع S1 البالغ 30. كرّر التجربة بالحلّين وتحقّق من أن الرصيد النهائي 100:

{{< tabs >}}
{{% tab "تشاؤمي: FOR UPDATE" %}}
عند t1 وt2، تقرأ الجلستان باستخدام `SELECT balance FROM account WHERE account_id = 'C' FOR UPDATE;`. **تنتظر** S2 عند t2 حتى تثبّت S1 عند t4، ثم تقرأ 80. وتكتب 80 + 20 = 100.
{{% /tab %}}
{{% tab "تفاؤلي: التحقق عند الكتابة" %}}
عند t5، تكتب S2 `UPDATE account SET balance = 70 WHERE account_id = 'C' AND balance = 50;` ← **0 صفوف**: لم يعد الرصيد هو الذي قرأته. فيعيد التطبيق القراءة (80) ويكتب `... SET balance = 100 WHERE account_id = 'C' AND balance = 80;` ← صف واحد.
{{% /tab %}}
{{< /tabs >}}

#### التجربة 4 · NOWAIT وWAIT

| t | S1 | S2 |
|---|---|---|
| 1 | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE;` | |
| 2 | | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE NOWAIT;` → ? |
| 3 | | `SELECT * FROM account WHERE account_id = 'A' FOR UPDATE WAIT 3;` → ? |
| 4 | `ROLLBACK;` | |

{{% details title="النتيجة" %}}
t2: خطأ فوري `ORA-00054: resource busy and acquire with NOWAIT specified or timeout expired`. t3: ينتظر 3 ثوانٍ ثم يعطي `ORA-30006: resource busy; acquire with WAIT timeout expired`. وهما مفيدان في التطبيقات التي يجب ألّا تتعلّق.
{{% /details %}}

#### التجربة 5 · الجمود (Deadlock)

| t | S1 | S2 |
|---|---|---|
| 1 | `UPDATE account SET balance = balance - 1 WHERE account_id = 'A';` | |
| 2 | | `UPDATE account SET balance = balance - 1 WHERE account_id = 'B';` |
| 3 | `UPDATE account SET balance = balance + 1 WHERE account_id = 'B';` (تنتظر) | |
| 4 | | `UPDATE account SET balance = balance + 1 WHERE account_id = 'A';` |
| 5 | → ? | |

{{% details title="النتيجة" %}}
بعد بضع ثوانٍ، يكتشف Oracle الدورة وتتلقّى إحدى الجلستين (عادةً تلك التي بدأت الانتظار أولًا، أي S1) الخطأ `ORA-00060: deadlock detected while waiting for resource`. يُتراجع عن **تلك الجملة** فقط: إذ تبقى الجلسة محتفظة بالقفل على الصف A ويجب أن تنفّذ `ROLLBACK`. كرّر التجربة بجعل **كلتا** الجلستين تحدّثان A أولًا ثم B: يختفي الجمود (تنتظر S2 فحسب).
{{% /details %}}

#### التجربة 6 · تقرير متّسق باستخدام READ ONLY

| t | S1 (رئاسة الدراسات، تقرير) | S2 (شؤون الطلاب) |
|---|---|---|
| 1 | `SET TRANSACTION READ ONLY;` `SELECT SUM(balance) FROM account;` | |
| 2 | | `UPDATE account SET balance = balance + 1000 WHERE account_id = 'A';` `COMMIT;` |
| 3 | `SELECT SUM(balance) FROM account;` ← القيمة نفسها كما في t1؟ | |
| 4 | `COMMIT;` ثم كرّر المجموع | |

#### التحقق

{{% comprobacion %}}
- [ ] أكملت الخطوط الزمنية الستة بالنتائج التي حصلت عليها.
- [ ] التقطت صورة شاشة لاستعلام `v$session` في التجربة 2 تُظهر الجلسة المحجوبة.
- [ ] لكل تجربة، تشرح أي مشكلة تزامن تظهر أو يُتجنَّب حدوثها.
{{% /comprobacion %}}

---

## التمرين 7.6 · تحميل العلامات باستخدام MERGE

{{< practica num="7.6" tipo="Autónoma" duracion="حصة واحدة" nivel="2" ra="RA4: b, c" sgbd="Oracle 26ai · معالج الاستيراد في SQL Developer" entrega="p8_6.sql + marks_0484_dam.csv" >}}

#### السياق

يسلّم أستاذ قواعد البيانات في DAM العلامات النهائية في ملف CSV. كانت لبعض التسجيلات علامة من قبل (ويجب تحديثها إذا تغيّرت)، وانضمّ طالب جديد لم يكن مسجّلًا.

#### المهمة

1. أنشئ الملف `marks_0484_dam.csv` بهذا المحتوى:

    ```text
    STUDENT_NUMBER,MARK
    10450037,5.25
    10450074,5
    10450111,8
    10450148,7
    10452001,6.5
    ```

2. أنشئ الجدول الوسيط (staging table) `mark_load_0484 (student_number CHAR(8), mark NUMBER(4,2))` و**استورد** الملف باستخدام معالج SQL Developer (نقرة يمنى ← *Import Data*).
3. اكتب جملة `MERGE` تحدّث، لكل صف من ملف CSV، علامة تسجيل 2025-26 في الوحدة 0484 من DAM **فقط إذا كانت مختلفة**.
4. بالنسبة إلى رقم الطالب 10452001، الذي ليس له تسجيل في 2025-26، يجب ألّا تفعل `MERGE` شيئًا: اكتب استعلامًا يكشفه بوصفه **حادثة** (incident).
5. نفّذ `MERGE` مرتين. كم صفًا يُدمج في كل مرة؟

#### التحقق

- [ ] يدمج التنفيذ الأول **3** صفوف (كان لدى 10450111 علامة 8 من قبل) والثاني **0**.
- [ ] يُرجع استعلام الحوادث رقم الطالب 10452001.

{{% details title="تلميح: جملة MERGE" %}}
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

## التمرين 7.7 · تحدٍّ: سكربت ترقية العام الدراسي

{{< practica num="7.7" tipo="Reto" duracion="3 حصص" nivel="3" ra="RA4: d, e, f, h" sgbd="Oracle 26ai · SQLcl" entrega="promotion_2026_27.sql + المخرجات (SPOOL) + دفاع شفهي" >}}

#### الهدف

تصميم سكربت معاملاتي ينفّذ مهمة معقّدة بطريقة آمنة وقابلة للتحقق والتكرار.

#### السياق

انتهى العام الدراسي 2025-26 وعلى رئاسة الدراسات تحضير 2026-27 لطلاب **السنة الأولى**. والقواعد هي:

1. طلاب السنة الأولى الذين لديهم وحدة معلّقة **واحدة على الأكثر** **ينتقلون** إلى السنة الثانية. تكون الوحدة معلّقة إذا كانت علامتها في 2025-26 أقل من 5 أو لم تُرصد.
2. يُنقل الطلاب المنتقلون إلى مجموعة السنة الثانية من برنامجهم (1DAM ← 2DAM...) ويُسجَّلون في **جميع** وحدات السنة الثانية من برنامجهم، في محاولتهم الأولى.
3. يُسجَّل **جميع** طلاب السنة الأولى (سواء انتقلوا أم لا) للعام 2026-27 في وحداتهم **المعلّقة**، بالمحاولة التالية لتلك التي كانت لهم.
4. تاريخ التسجيل: 10 سبتمبر 2026.

#### المهمة

اكتب `promotion_2026_27.sql` بهذه البنية:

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

#### التحقق

مع بيانات EduGest الأصلية، يجب أن يحصل سكربتك بالضبط على:

| التحقق | القيمة المتوقَّعة |
|---|---|
| طلاب السنة الأولى المنتقلون | 12 (4 من 1DAM، و4 من 1DAW، و4 من 1ASIR) |
| تسجيلات الوحدات المعلّقة المُدرجة | 18 |
| تسجيلات السنة الثانية المُدرجة | 36 (20 لـ DAM و16 لـ DAW) |
| صفوف `STUDENT` التي تغيّرت مجموعتها | 12 |
| إجمالي تسجيلات 2026-27 | 54 |
| الطلاب في كل مجموعة بعد السكربت | 1ASIR 1 · 1DAM 3 · 1DAW 2 · 2ASIR 4 · 2DAM 10 · 2DAW 9 · بلا مجموعة 3 |

- [ ] تنفيذ السكربت **مرة ثانية** لا يغيّر شيئًا (يتوقّف عند التحقّقات الأولية).
- [ ] إذا تسبّبت في خطأ في منتصف التنفيذ (مثلًا بتغيير اسم جدول)، **فلا** يبقى أي تغيير مطبَّقًا.
- [ ] تشرح لماذا لا يحصل طلاب 1ASIR المنتقلون على تسجيلات السنة الثانية (تلميح: تحقّق من وحدات ASIR الموجودة) وما الذي ينبغي أن تفعله المدرسة.

{{% details title="تلميح: الترتيب مهم" %}}
إذا غيّرت المجموعة **قبل** إدراج التسجيلات، فلن تعرف بعد ذلك من كان في السنة الأولى، ولن تتمكّن من تمييز الطلاب المنتقلين عن الذين كانوا في السنة الثانية من قبل. وثمة خيار احترافي آخر هو حساب قائمة الطلاب المنتقلين أولًا وتخزينها في **جدول مؤقّت عام** (global temporary table) (`CREATE GLOBAL TEMPORARY TABLE ... ON COMMIT PRESERVE ROWS`) يُنشأ **خارج** السكربت.
{{% /details %}}

{{% details title="تلميح: أوقف السكربت إذا كان قد نُفّذ من قبل" %}}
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
مع `WHENEVER SQLERROR EXIT`، ينهي الخطأ السكربت.
{{% /details %}}

---

## مشروع EduGest · UD07: سكربتات الصيانة

{{< practica num="EduGest-7" tipo="Proyecto" duracion="عمل مشترك (أسبوع واحد)" nivel="3" ra="RA4: a-h" sgbd="Oracle 26ai · SQLcl" entrega="edugest/08_maintenance/*.sql + docs/08-transactions.md" >}}

#### المهمة

1. **بيانات 2026-27.** نفّذ سكربت الترقية الخاص بك (التمرين 7.7) وأضف سكربتًا `enrol_new_students.sql` يضيف **عشرة** طلاب جدد في السنة الأولى مع تسجيلاتهم، في معاملة واحدة.
2. **الحذف المنطقي.** أضف عمودًا `leaving_date` إلى `STUDENT` واكتب السكربت الذي يُخرج طالبًا **من دون حذف** سجله. عدّل عروض (views) UD05 بحيث لا تُظهر الطلاب الذين غادروا.
3. **سياسة التزامن.** في `08-transactions.md`، قرّر استراتيجية القفل (تشاؤمية أو تفاؤلية) وعلّلها لثلاث عمليات في التطبيق: إدخال العلامات، والتسجيل، وتسجيل الغيابات.
4. **السلامة.** راجع فهرس قيودك (UD03-UD05): هل يمكن تنفيذ أيّ منها بقيد مؤجَّل (deferred constraint) أو بسكربت معاملاتي؟ وثّق ما يبقى لـ UD08.

#### التحقق

{{% comprobacion %}}
- [ ] جميع السكربتات معاملاتية: أي خطأ يترك قاعدة البيانات كما كانت.
- [ ] لا يحتوي أي سكربت على جمل DDL بين جمل DML في المعاملة نفسها.
- [ ] استراتيجية التزامن معلَّلة بحجج من التمرين 7.5.
{{% /comprobacion %}}
