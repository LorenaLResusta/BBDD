---
title: "معالجة البيانات والمعاملات"
weight: 1
bookToc: true
---

# UD07 · معالجة البيانات والمعاملات والتزامن

## ملخّص الوحدة

حتى الآن **صمّمنا** (من UD02 إلى UD04)، و**نفّذنا** البنية (UD05)، و**استعلمنا** عن البيانات (UD06). في هذه الوحدة نتعلّم **تعديل** محتوى قاعدة البيانات: إضافة الصفوف وتغييرها وحذفها، وتحميل نتيجة استعلام في جدول، ودمج بيانات تصل من ملف خارجي.

الاستعلام المكتوب بشكل خاطئ يُعيد نتيجة خاطئة: تصحّحه وتشغّله من جديد. أمّا التعديل المكتوب بشكل خاطئ فـ**يُتلف معلومات حقيقية**، ونظام إدارة قواعد البيانات لا يطلب تأكيدًا. لهذا فإن النصف الثاني من الوحدة لا يتناول جملًا جديدة، بل شبكة الأمان المحيطة بها: **المعاملة** (transaction). تسمح لك المعاملة بتجميع عدّة تعديلات بحيث تُطبَّق **كلّها أو لا شيء منها**، وبالتراجع عنها إذا حدث خطأ، وبعزل عملك عن عمل الأشخاص الآخرين الذين يستخدمون قاعدة البيانات في اللحظة نفسها.

تستفيد الوحدة كثيرًا ممّا تعلّمته في UD06: داخل `UPDATE` أو `DELETE` سنكتب الربطات (joins) والاستعلامات الفرعية نفسها التي استخدمناها في `SELECT`. كما أنها تمهّد لـ UD08: عندما يتكرّر سكربت صيانة كل عام، يتوقف عن كونه ملف `.sql` ويصبح **إجراءً مخزّنًا** (stored procedure) مع معالجة للأخطاء.

تعمل جميع الأمثلة على المخطّط المرجعي **EDUGEST** المحمَّل باستخدام [سكربتات المشروع](/guia/proyecto-edugest) وعلى بياناته للعام الدراسي 2025-26 (32 طالبًا، و143 تسجيلًا، و46 غيابًا). ويذكر كل مثال عدد الصفوف المتأثرة الذي يجب أن تحصل عليه.

{{< ra "RA4:a,b,c,d,e,f,g,h" "RA6:f" >}}

### أهداف التعلم

في نهاية هذه الوحدة ستكون قادرًا على:

- تحديد الأدوات والجمل التي تعدّل محتوى قاعدة البيانات.
- إدراج الصفوف وتحديثها وحذفها باستخدام SQL، مع التحقق دائمًا من عدد الصفوف المتأثرة.
- كتابة تعديلات تأتي شروطها وقيمها من جداول أخرى عبر الاستعلامات الفرعية.
- تخزين نتيجة استعلام في جدول ودمج بيانات خارجية باستخدام `MERGE`.
- شرح ما هي المعاملة وخصائص ACID الأربع باستخدام حالة حقيقية.
- تثبيت تغييرات معاملة أو التراجع عنها، كليًا أو جزئيًا، باستخدام `COMMIT` و`ROLLBACK` و`SAVEPOINT`.
- التعرّف على مشكلات الوصول المتزامن وآثار سياسات القفل في Oracle.
- تشخيص حالات انتظار الأقفال والجمود (deadlocks) والوقاية منها.
- تصميم سكربتات صيانة معامَلاتية وقابلة للتحقق وقابلة للتكرار.

### الجدول الزمني

تشغل الوحدة **3 ساعات حضورية** (ساعتان نظريتان وساعة تطبيقية). وهي وحدة **مختصرة**: تغطّي أساسيات `INSERT` و`UPDATE` و`DELETE` والمعاملات. أمّا التمارين التطبيقية، التي تحتاج إلى **جلستَي Oracle مفتوحتين في الوقت نفسه**، فتُنجز أساسًا كعمل مستقل.

{{< sesiones unidad="UD07" horas="3" >}}
items:
  - {h: 1, tipo: T, t: "DML: ‏INSERT وUPDATE وDELETE وTRUNCATE. ‏INSERT … SELECT وMERGE", ref: "§1 إلى §5"}
  - {h: 1, tipo: T, t: "المعاملات، ACID، ‏COMMIT، ‏ROLLBACK، التزامن والأقفال", ref: "§6 إلى §10"}
  - {h: 1, tipo: P, t: "مختبر المعاملات", ref: "التمرين 7.4"}
autonomo:
  - "التمرين 7.1 (الإضافات والتغييرات والحذف في EduGest)"
  - "التمرينان 7.2 و7.6 (النسخ، جداول السجلّ التاريخي وتحميل الدرجات باستخدام MERGE)"
  - "التمرين 7.3 (تعديلات باستخدام الاستعلامات الفرعية)"
  - "التمرين 7.5 (جلستان، معلومة واحدة: التزامن والأقفال)"
  - "التمرين 7.7 (تحدٍّ: سكربت ترفيع العام الدراسي)"
{{< /sesiones >}}

> [!IMPORTANT]
> ادرس هذه الوحدة مع **جلستَي Oracle مفتوحتين**. فنصف المفاهيم (الأقفال، والانتظار، والجمود، واتساق القراءة) لا يمكن فهمها إلا بمشاهدة كيف تؤثر جلسة في الأخرى. واكتسب عادة مهنية من اليوم: **قبل كل `UPDATE` أو `DELETE`، شغّل `SELECT` بنفس `WHERE`**. إذا لم يُعِد `SELECT` ما تتوقعه بالضبط، فلن يفعل التعديل ذلك أيضًا.

---

{{< sesion n="1" h="1" tipo="t" >}}DML: ‏INSERT وUPDATE وDELETE وTRUNCATE{{< /sesion >}}

## 1. تعديل البيانات: الأدوات والمسؤولية

### 1.1 لغة معالجة البيانات

**DML** (*Data Manipulation Language*، لغة معالجة البيانات) هي جزء SQL الذي يعمل على **محتوى** الجداول، لا على بنيتها:

| الجملة | ماذا تفعل | الوحدة |
|---|---|---|
| `SELECT` | تستعلم عن الصفوف (لا تعدّلها) | UD06 |
| `INSERT` | تضيف صفوفًا جديدة | §2، §5 |
| `UPDATE` | تغيّر قيم صفوف موجودة | §3 |
| `DELETE` | تحذف صفوفًا | §4 |
| `MERGE` | تُدرج أو تحدّث أو تحذف بحسب وجود الصف | §5 |

وإلى جانبها توجد **TCL** (*Transaction Control Language*، لغة التحكم في المعاملات): `COMMIT` و`ROLLBACK` و`SAVEPOINT` و`SET TRANSACTION`، التي تحدّد **متى** تصبح التغييرات دائمة (§6 و§7).

### 1.2 لماذا يكون التعديل أخطر من الاستعلام

قارن بين هاتين الجملتين اللتين تختلفان في كلمة واحدة:

```sql
SELECT * FROM enrolment WHERE student_id = 7;   -- 5 rows: information
DELETE FROM enrolment WHERE student_id = 7;     -- 5 rows: less information
```

جملة `SELECT` الخاطئة **لا تترك أثرًا**. أمّا جملة `DELETE` الخاطئة:

- فلا تطلب تأكيدًا: Oracle ينفّذ بالضبط ما تطلبه منه؛
- ويمكن أن تجرّ معها صفوفًا من جداول أخرى عبر المفاتيح الأجنبية ذات `ON DELETE CASCADE` (§4.5)؛
- وتصبح **غير قابلة للتراجع** إذا نفّذ أحدهم `COMMIT` من أداته الرسومية؛
- وعلى جدول كبير قد تستغرق وقتًا كافيًا لحجب التطبيق بأكمله (§8).

والخطأ الأكثر كلفة على الإطلاق هو أيضًا الأسهل ارتكابًا: **نسيان `WHERE`**.

```sql
UPDATE enrolment SET final_mark = 5;   -- 143 rows: every mark in the school set to 5
```

> [!CAUTION]
> جملتا `UPDATE` و`DELETE` **بدون `WHERE`** تؤثّران في **جميع** صفوف الجدول. وهذا ليس خطأً نحويًا، لذا لا يحذّرك Oracle: إنها SQL صحيحة تمامًا. وعلى خادم إنتاج، تُعدّ هذه الزلّة حادثة تُرفع إلى الإدارة.

### 1.3 القاعدة المهنية: SELECT أولًا

قبل كتابة تعديل، اكتب الاستعلام الذي **يختار الصفوف نفسها** وتحقّق من أنها الصفوف التي تظنّها:

```sql
-- 1. Which rows am I going to delete? (prior check)
SELECT absence_id, enrolment_id, absence_date, hours, justified
FROM   absence
WHERE  justified = 'S'
AND    absence_date < DATE '2025-11-01'
ORDER  BY absence_id;
```

{{< sgbd "Oracle 26ai" >}}

| ABSENCE_ID | ENROLMENT_ID | ABSENCE_DATE | HOURS | JUSTIFIED |
|---|---|---|---|---|
| 1 | 10060 | 31/10/2025 | 2 | S |
| 17 | 10136 | 10/10/2025 | 1 | S |
| 31 | 10143 | 29/10/2025 | 1 | S |
| 36 | 10129 | 29/09/2025 | 1 | S |
| 39 | 10099 | 18/09/2025 | 1 | S |

*5 صفوف*

```sql
-- 2. The modification, with the SAME WHERE
DELETE FROM absence
WHERE  justified = 'S'
AND    absence_date < DATE '2025-11-01';
-- 5 rows deleted

-- 3. Check afterwards
SELECT COUNT(*) FROM absence;   -- 41 (there were 46)
```

إذا كان عدد الصفوف المتأثرة **لا يطابق** التحقق المسبق، فلا تثبّت: نفّذ `ROLLBACK` وراجع الشرط.

> [!TIP]
> حوّل `SELECT` إلى `DELETE` دون إعادة كتابة أي شيء: اكتب أولًا `SELECT ... FROM ... WHERE ...`، واختبره، ثم استبدل فقط `SELECT list FROM` بـ `DELETE FROM`. ومع `UPDATE`، اترك `WHERE` كما هو وأضف `SET`. إنها الطريقة الأكثر موثوقية لعدم الخطأ في الشرط.

### 1.4 الأدوات

يطلب المعيار RA4.a منك تحديد **الأدوات والجمل** لتعديل البيانات. وفي Oracle، الأدوات المعتادة هي:

| الأداة | كيف تُعدَّل البيانات | ما يجب أن تنتبه إليه |
|---|---|---|
| **ورقة عمل SQL** (SQL Developer، أو VS Code مع *Oracle SQL Developer Extension*) | كتابة DML وتشغيلها بـ `Ctrl+Enter` | إعداد *autocommit* (التثبيت التلقائي) وعدّاد الصفوف المتأثرة |
| **تبويب *Data*** لجدول (التحرير في الشبكة) | الكتابة مباشرة في الخلايا كما في جدول بيانات؛ `F11` يثبّت و`F12` يتراجع | الأداة تولّد DML نيابةً عنك: راجعه في *Statement Log* |
| **معالج الاستيراد** (*Import Data* من CSV أو Excel) | يولّد جمل `INSERT` أو تحميلًا دفعيًا | نوع كل عمود والصفوف المرفوضة |
| **SQLcl / SQL\*Plus** | سكربتات `.sql` تُشغَّل بـ `@file` | `WHENEVER SQLERROR` و`SPOOL` و`COMMIT` الصريح |
| **Data Pump** (`expdp`، `impdp`) | تصدير واستيراد جماعي لمخططات كاملة | إنها مهمة إدارة، لا مهمة يومية |

التحرير في الشبكة مريح لتصحيح قيمة واحدة، لكنه **لا يمكن تتبّعه**: لا أحد يستطيع مراجعته، أو تكراره على خادم آخر، أو وضعه تحت التحكم في الإصدارات. وأي تغيير يشكّل جزءًا من إجراء في المعهد يجب أن يكون في سكربت `.sql` (§11).

> [!WARNING]
> **أوقف التثبيت التلقائي (autocommit).** في SQL Developer: *Tools → Preferences → Database → Worksheet → Autocommit*. عندما يكون التثبيت التلقائي مفعّلًا، تُثبَّت كل جملة بمفردها و**يصبح `ROLLBACK` عديم الفائدة**: تفقد شبكة الأمان بالضبط عندما تحتاج إليها أكثر. وفي SQLcl تتحقق منه بـ `SHOW AUTOCOMMIT` وتوقفه بـ `SET AUTOCOMMIT OFF`.

### 1.5 بيئة الاختبار والنسخة المسبقة

| قبل التعديل… | اسأل نفسك |
|---|---|
| بأي قاعدة بيانات أنا متصل؟ | `SELECT sys_context('USERENV','DB_NAME'), user FROM dual;` |
| هل لديّ نسخة من الصفوف التي سأعدّلها؟ | `CREATE TABLE bak_enrolment AS SELECT * FROM enrolment;` (§5.2) |
| هل اختبرت السكربت في بيئة اختبار؟ | لا تشغّل سكربتًا للمرة الأولى أبدًا في بيئة الإنتاج |
| هل أستطيع التراجع عنه؟ | نعم، ما دام لم يحدث `COMMIT`؛ وبعده، فقط بالنسخة أو بـ *Flashback* |
| هل راجعه شخص آخر؟ | في التغييرات الجماعية، تمنع مراجعة الأقران وقوع الحوادث |

{{% details title="ماذا لو كنت قد ثبّتُّ بالخطأ؟" %}}
يقدّم Oracle ميزة **Flashback Query**، التي تستعلم عن الحالة السابقة لجدول ما دامت معلومات *undo* (التراجع) لا تزال متاحة:

```sql
SELECT * FROM enrolment AS OF TIMESTAMP SYSTIMESTAMP - INTERVAL '10' MINUTE
WHERE  student_id = 7;
```

باستخدام هذا الاستعلام يمكنك إعادة إدراج الصفوف المفقودة. وتوجد أيضًا `FLASHBACK TABLE enrolment TO TIMESTAMP ...`، التي تحتاج إلى تفعيل `ROW MOVEMENT` وإلى صلاحيات. **إنها ليست نسخة احتياطية**: فهي تعتمد على حجم *tablespace* الخاص بـ *undo* ومدة الاحتفاظ به، وبمجرد انقضاء ذلك الوقت لا يعود بالإمكان استرداد البيانات (§7.5).
{{% /details %}}

---

## 2. إدراج الصفوف: `INSERT`

### 2.1 الغرض والصياغة

تضيف `INSERT` صفوفًا إلى جدول. ولها شكلان: صف واحد بقيم حرفية (`VALUES`) أو عدد من الصفوف بقدر ما يُعيده استعلام (`SELECT`، §5.1).

```text
INSERT INTO table [(column1, column2, ...)]
VALUES (value1, value2, ...);
```

| المكوّن | المعنى |
|---|---|
| `INSERT INTO table` | الجدول (أو العرض القابل للتحديث) الذي يستقبل الصف |
| `(column1, ...)` | **قائمة الأعمدة** المراد ملؤها، بأي ترتيب تريده |
| `VALUES (...)` | قيمة واحدة لكل عمود في القائمة، بالترتيب نفسه وبالنوع الصحيح |
| الأعمدة المحذوفة | تأخذ قيمتها `DEFAULT` إن وُجدت، و`NULL` إن لم توجد |

### 2.2 مثال بسيط: مع قائمة أعمدة

{{< sgbd "Oracle 26ai" >}}

```sql
INSERT INTO student (student_number, id_card, name, surnames, birth_date,
                     email, town, group_code)
VALUES ('10452001', '48123456J', 'Marina', 'López Ortega', DATE '2007-03-14',
        'marinalopez@alu.edugest.es', 'Alicante', '1DAM');
-- 1 row created

SELECT student_id, student_number, name, surnames, phone, group_code
FROM   student
WHERE  student_number = '10452001';
```

| STUDENT_ID | STUDENT_NUMBER | NAME | SURNAMES | PHONE | GROUP_CODE |
|---|---|---|---|---|---|
| 1001 | 10452001 | Marina | López Ortega | *(null)* | 1DAM |

*صف واحد*

لاحظ أمرين:

1. **لم نُعطِ `student_id`** ومع ذلك فللصف القيمة `1001`. إنه **عمود الهوية** (identity column) في EduGest، المعرَّف في UD05 بالشكل `GENERATED BY DEFAULT ON NULL AS IDENTITY (START WITH 1001)`: يولّد Oracle المعرّف. تستخدم البيانات النموذجية الأرقام من 1 إلى 32 لأنها حُمّلت بمعرّفات صريحة، ويستمر التسلسل الداخلي من 1001.
2. **بقي `phone` بقيمة `NULL`**، لأنه لا يظهر في قائمة الأعمدة وليست له قيمة افتراضية.

> [!IMPORTANT]
> في الشيفرة المهنية تكون **قائمة الأعمدة إلزامية**، رغم أن SQL تسمح بحذفها. فبدونها تعتمد `INSERT` على الترتيب الفيزيائي للأعمدة: وفي اليوم الذي يضيف فيه أحدهم عمودًا بـ `ALTER TABLE`، ستتوقف كل عمليات الإدراج في التطبيق عن العمل أو، وهو الأسوأ، ستخزّن القيم في الأعمدة الخاطئة.

### 2.3 بدون قائمة أعمدة

```sql
-- Valid but fragile: you must give a value for ALL the columns, in their exact order
INSERT INTO programme VALUES ('COME', 'Comercio Internacional', 'SUPERIOR', 2000);
-- 1 row created
```

ولا يُقبل ذلك إلا في سكربتات التحميل الأولي المولَّدة تلقائيًا، حيث يكون الترتيب مضمونًا.

### 2.4 القيم الافتراضية و`DEFAULT` و`NULL`

يحتوي جدول `ENROLMENT` في EduGest على ثلاثة أعمدة لها سلوك خاص: `enrolment_id` (هوية تبدأ من 20001)، و`enrolment_date` (`DEFAULT SYSDATE`)، و`attempt` (`DEFAULT 1`).

```sql
INSERT INTO enrolment (student_id, module_id, academic_year)
VALUES (1001, 2, '2026-27');
-- 1 row created: enrolment_id = 20001, enrolment_date = today,
--                attempt = 1, final_mark = NULL
```

| كيف تكتبها | النتيجة |
|---|---|
| حذف العمود | تُطبَّق `DEFAULT`؛ وإن لم توجد، `NULL` |
| `DEFAULT` كقيمة | تُطبَّق `DEFAULT` صراحةً: `VALUES (..., DEFAULT, ...)` |
| `NULL` كقيمة | تُخزَّن `NULL` **حتى لو كان للعمود `DEFAULT`**… |
| …إلا مع `DEFAULT ON NULL` | عندها تُفعِّل `NULL` الصريحة أيضًا القيمة الافتراضية |

```sql
-- attempt explicitly null: ORA-01400, because the column is NOT NULL
INSERT INTO enrolment (student_id, module_id, academic_year, attempt)
VALUES (1001, 3, '2026-27', NULL);
-- ORA-01400: cannot insert NULL into ("EDUGEST"."ENROLMENT"."ATTEMPT")

-- Correct way to ask for the default value
INSERT INTO enrolment (student_id, module_id, academic_year, attempt)
VALUES (1001, 3, '2026-27', DEFAULT);
-- 1 row created: attempt = 1
```

> [!WARNING]
> `DEFAULT` و`NULL` ليستا متكافئتين. لا تُطبَّق `DEFAULT SYSDATE` إلا إذا **لم يظهر** العمود في `INSERT`. فإذا كتبت `NULL`، يخزّن Oracle القيمة الفارغة، وإذا كان العمود `NOT NULL` تفشل الجملة بالخطأ **ORA-01400**. وتذكّر أيضًا أن السلسلة الفارغة `''` في Oracle **هي** `NULL` (UD05): فـ `VALUES (..., '')` في عمود إلزامي تُنتج الخطأ ORA-01400 نفسه.

### 2.5 جلب المفتاح الأجنبي باستعلام فرعي

كتابة `module_id = 2` تعمل، لكنها تُجبرك على حفظ المعرّفات الاصطناعية عن ظهر قلب. والأكثر متانة هو الحصول عليها من البيانات:

```sql
INSERT INTO enrolment (student_id, module_id, academic_year, enrolment_date)
VALUES ((SELECT student_id FROM student WHERE student_number = '10452001'),
        (SELECT module_id FROM module WHERE code = '0484' AND programme_code = 'DAM'),
        '2026-27', DATE '2026-09-10');
-- 1 row created
```

كلا الاستعلامين الفرعيين **قياسيّان** (scalar): يجب أن يُعيدا صفًا واحدًا وعمودًا واحدًا بالضبط. ولو أعادا عدة صفوف، لأعطى Oracle الخطأ `ORA-01427: single-row subquery returns more than one row`. ولهذا من المهم أن يكون `(code, programme_code)` مفتاحًا بديلًا `UNIQUE` في التصميم (UD05).

### 2.6 إدراج عدة صفوف دفعة واحدة: `INSERT ALL`

تسمح SQL القياسية بـ `INSERT INTO t (...) VALUES (...), (...), (...)`، لكن **Oracle لا يدعم هذه الصياغة**. والمكافئ لديه هو `INSERT ALL`:

{{< sgbd "Oracle 26ai" >}}

```sql
-- Three absences in a single statement
INSERT ALL
    INTO absence (enrolment_id, absence_date, hours)
         VALUES (10110, DATE '2026-03-02', 2)
    INTO absence (enrolment_id, absence_date, hours)
         VALUES (10110, DATE '2026-03-09', 1)
    INTO absence (enrolment_id, absence_date, hours)
         VALUES (10109, DATE '2026-03-10', 3)
SELECT * FROM dual;
-- 3 rows created
```

العبارة `SELECT * FROM dual` إلزامية: فـ `INSERT ALL` هي في الحقيقة **إدراج متعدّد الجداول** (multitable insert) يُغذّى من استعلام، و`DUAL` توفّر الصف الوحيد الذي يحتاجه. وبما أنها **جملة واحدة**، فإذا خالف أحد الصفوف الثلاثة قيدًا، **لا يُدرج أيٌّ منها** (§6.3).

> [!NOTE]
> في MySQL وPostgreSQL يكون المكافئ `INSERT INTO t (c1, c2) VALUES (1, 'a'), (2, 'b');`. وهو أحد فروق اللهجات التي يجب مراعاتها عند نقل سكربت.

### 2.7 استرجاع المفتاح المولَّد: `RETURNING … INTO`

عندما يولّد Oracle المفتاح الأساسي، يحتاج التطبيق إلى معرفته لإدراج الصفوف الأبناء. تُعيد العبارة `RETURNING` قيمًا من الصف المُدرج للتو؛ وهي تحتاج إلى سياق PL/SQL (متغيّر لتخزينها فيه)، لذا تُستخدم من كتلة أو مع متغيّر ربط (bind variable) في العميل:

{{< sgbd "Oracle 26ai" >}}

```sql
VARIABLE v_id NUMBER

BEGIN
    INSERT INTO student (student_number, name, surnames, birth_date, group_code)
    VALUES ('10452002', 'Hugo', 'Server Lledó', DATE '2007-01-09', '1DAW')
    RETURNING student_id INTO :v_id;
END;
/

PRINT v_id
-- V_ID
-- ----
-- 1002

-- Now the student can be enrolled without querying the table again
INSERT INTO enrolment (student_id, module_id, academic_year)
VALUES (:v_id, 12, '2026-27');
```

البديل المصنوع يدويًا (`SELECT MAX(student_id) FROM student`) **خاطئ** بمجرد أن تُدرج جلستان في الوقت نفسه: فقد تكون الجلسة الأخرى قد أدرجت صفّها بين `INSERT` و`SELECT` الخاصّين بك. وفي UD08 سترى الفكرة نفسها داخل إجراء مخزّن.

### 2.8 أخطاء `INSERT` الشائعة

| خطأ Oracle | المعنى | السبب النموذجي في EduGest |
|---|---|---|
| `ORA-00001: unique constraint (EDUGEST.UQ_ENROLMENT) violated` | مفتاح أساسي أو فريد مكرّر | تسجيل الطالب نفسه مرتين في الوحدة والعام نفسيهما |
| `ORA-01400: cannot insert NULL into (...)` | قيمة إلزامية مفقودة | نسيان `student_number` أو `birth_date`، أو كتابة `''` |
| `ORA-02291: integrity constraint (EDUGEST.FK_ENROLMENT_MODULE) violated - parent key not found` | الصف الأب غير موجود | `module_id = 99`، أو إدراج التسجيل قبل الطالب |
| `ORA-02290: check constraint (EDUGEST.CK_ENROLMENT_YEAR) violated` | يخالف `CHECK` | `academic_year = '2026/27'` بدلًا من `'2026-27'` |
| `ORA-12899: value too large for column "EDUGEST"."STUDENT"."STUDENT_NUMBER" (actual: 9, maximum: 8)` | نص أطول من العمود | رقم طالب من 9 أرقام في عمود `CHAR(8)` |
| `ORA-01438: value larger than specified precision allowed for this column` | عدد بأرقام صحيحة أكثر من اللازم | `final_mark = 100` في `NUMBER(4,2)` |
| `ORA-00947: not enough values` / `ORA-00913: too many values` | قائمة الأعمدة وقائمة القيم غير متطابقتين | إضافة عمود ونسيان قيمته |
| `ORA-01858: a non-numeric character was found where a numeric was expected` | فشل التحويل الضمني للتاريخ | `'14/03/2007'` مع `NLS_DATE_FORMAT` مختلف؛ استخدم `DATE '2007-03-14'` |

{{< quiz >}}
- q: "ما القيمة التي سيأخذها `attempt` بعد `INSERT INTO enrolment (student_id, module_id, academic_year) VALUES (1001, 2, '2026-27')`؟"
  options: ["`NULL`، لأنه لم يُعطَ", "1، بسبب `DEFAULT 1` للعمود", "0، لأنه رقمي", "الخطأ ORA-01400"]
  answer: 1
  explain: "عند حذف العمود تُطبَّق قيمته `DEFAULT`. أمّا لو كتبنا `NULL` صراحةً بدلًا من حذفه، لحصلنا على ORA-01400، لأن العمود `NOT NULL` وقيمته `DEFAULT` ليست `ON NULL`."
- q: "لماذا تُعدّ `INSERT INTO student VALUES ('10452003', ...)` ممارسة سيئة رغم أنها تعمل؟"
  options: ["لأن Oracle لا يسمح بها", "لأنها تعتمد على الترتيب الفيزيائي للأعمدة وتنكسر عندما يتغيّر الجدول", "لأنها لا تسمح بإدراج التواريخ", "لأنها تُطلق دائمًا ORA-00947"]
  answer: 1
  explain: "بدون قائمة أعمدة ترتبط `INSERT` بترتيب `CREATE TABLE`. وأي `ALTER TABLE ... ADD` لاحق يكسرها أو —وهو أسوأ بكثير— يخزّن البيانات في الأعمدة الخاطئة دون إطلاق أي خطأ."
{{< /quiz >}}

---

## 3. تعديل الصفوف: `UPDATE`

### 3.1 الغرض والصياغة

تغيّر `UPDATE` قيم عمود واحد أو أكثر في الصفوف التي تستوفي شرطًا ما.

```text
UPDATE table
SET    column1 = expression1,
       column2 = expression2, ...
[WHERE condition];
```

| المكوّن | المعنى |
|---|---|
| `SET column = expression` | القيمة الجديدة. يمكن أن يستخدم التعبير أعمدة **الصف نفسه** والدوال والاستعلامات الفرعية |
| `WHERE condition` | الصفوف التي تُعدَّل. **إذا غاب، تُعدَّل جميعها** |
| الصفوف المتأثرة | يُبلغ العميل: *"n rows updated"*. تحقّق منه دائمًا |

### 3.2 مثال بسيط وعدة أعمدة دفعة واحدة

{{< sgbd "Oracle 26ai" >}}

```sql
-- One column of one row
UPDATE student
SET    phone = '612345678'
WHERE  student_id = 1001;
-- 1 row updated

-- Several columns in a single statement (better than two UPDATEs in a row)
UPDATE student
SET    town       = 'Elche',
       email      = 'marinalopez@alu.edugest.es',
       group_code = '1DAW'
WHERE  student_number = '10452001';
-- 1 row updated
```

تُقيَّم جميع الإسنادات في `SET` **على أساس القيم السابقة** للصف: لا يهمّ الترتيب الذي تكتبها به، ولا "يرى" بعضها بعضًا.

### 3.3 تعبيرات تستخدم القيمة السابقة

هذا هو الفرق الجوهري بين تقرير القيمة **داخل** قاعدة البيانات أو **خارجها** (سنعود إليه في §8.4):

```sql
-- Prior check
SELECT module_id, code, name, hours
FROM   module
WHERE  programme_code = 'DAW' AND course_year = 2
ORDER  BY module_id;
```

| MODULE_ID | CODE | NAME | HOURS |
|---|---|---|---|
| 16 | 0612 | Desarrollo web en entorno cliente | 140 |
| 17 | 0613 | Desarrollo web en entorno servidor | 160 |
| 18 | 0614 | Despliegue de aplicaciones web | 80 |
| 19 | 0615 | Diseño de interfaces web | 120 |

*4 صفوف*

```sql
-- 10% increase in hours, rounded to the nearest integer
UPDATE module
SET    hours = ROUND(hours * 1.1)
WHERE  programme_code = 'DAW' AND course_year = 2;
-- 4 rows updated
```

| MODULE_ID | CODE | HOURS |
|---|---|---|
| 16 | 0612 | 154 |
| 17 | 0613 | 176 |
| 18 | 0614 | 88 |
| 19 | 0615 | 132 |

*4 صفوف*

```sql
-- Another example: add 0.25 to the marks of module 0615 in DAW
UPDATE enrolment
SET    final_mark = final_mark + 0.25
WHERE  module_id = 19;
-- 5 rows updated
```

| ENROLMENT_ID | قبل | بعد |
|---|---|---|
| 10102 | 9.25 | 9.5 |
| 10106 | 4.25 | 4.5 |
| 10110 | 7 | 7.25 |
| 10114 | 7.25 | 7.5 |
| 10118 | 6 | 6.25 |

*5 صفوف*

> [!WARNING]
> لو كان لأي صف `final_mark` بقيمة `NULL`، فإن `NULL + 0.25` ستكون `NULL` (UD06): سيُ"حدَّث" الصف إلى قيمة فارغة دون خطأ. احمِ نفسك بـ `WHERE final_mark IS NOT NULL` أو بـ `NVL`. وتذكّر أن `final_mark + 0.25` لا يمكن أن تتجاوز 10: فالقيد `CK_ENROLMENT_MARK` سيرفضها بالخطأ ORA-02290.

### 3.4 `UPDATE` مع استعلام فرعي في `SET`

يمكن أن يكون التعبير في `SET` **استعلامًا فرعيًا قياسيًا** (scalar subquery). وهكذا تجلب قيمًا من جداول أخرى دون كتابة المعرّفات يدويًا:

```sql
-- Make the only IT teacher who does not teach any class the tutor of 2ASIR
UPDATE student_group
SET    tutor_id = (SELECT t.teacher_id
                   FROM   teacher t
                   WHERE  t.department_id = 1
                   AND    NOT EXISTS (SELECT 1 FROM teaches i
                                      WHERE  i.teacher_id = t.teacher_id))
WHERE  group_code = '2ASIR';
-- 1 row updated

SELECT g.group_code, t.name || ' ' || t.surnames AS tutor
FROM   student_group g JOIN teacher t ON t.teacher_id = g.tutor_id
WHERE  g.group_code = '2ASIR';
```

| GROUP_CODE | TUTOR |
|---|---|
| 2ASIR | Pablo Lillo Martí |

*صف واحد*

> [!CAUTION]
> إذا **لم يُعِد** الاستعلام الفرعي في `SET` أي صفوف، فلا يحدث خطأ: يُعيد `NULL` ويُضبط العمود على قيمة فارغة. إنها طريقة صامتة لحذف البيانات. أضف دائمًا شرطًا إلى `WHERE` يضمن أن يجد الاستعلام الفرعي شيئًا، مثل `WHERE EXISTS (…)`.

أمّا الشكل **المترابط** (correlated) فينسخ قيمة من جدول آخر، صفًا بصف. وهو النمط المستخدم للاستعادة من نسخة:

```sql
UPDATE enrolment m
SET    final_mark = (SELECT b.final_mark FROM bak_enrolment b
                     WHERE  b.enrolment_id = m.enrolment_id)
WHERE  EXISTS        (SELECT 1 FROM bak_enrolment b
                      WHERE  b.enrolment_id = m.enrolment_id);
-- 143 rows updated
```

ويسمح Oracle أيضًا بتحديث **عدة أعمدة باستعلام فرعي واحد**:

```sql
UPDATE enrolment m
SET   (final_mark, attempt) = (SELECT b.final_mark, b.attempt
                               FROM   bak_enrolment b
                               WHERE  b.enrolment_id = m.enrolment_id)
WHERE  m.academic_year = '2025-26';
```

### 3.5 `UPDATE` مع استعلام فرعي في `WHERE`

يمكن أن يعتمد الشرط أيضًا على جداول أخرى. والصياغة هنا هي نفسها التي تعرفها من UD06:

```sql
-- Raise to 5 the DAM Bases de datos marks in the range [4.5, 5)
SELECT enrolment_id, student_id, final_mark          -- prior check
FROM   enrolment
WHERE  final_mark >= 4.5 AND final_mark < 5
AND    module_id = (SELECT module_id FROM module
                    WHERE  code = '0484' AND programme_code = 'DAM');
```

| ENROLMENT_ID | STUDENT_ID | FINAL_MARK |
|---|---|---|
| 10002 | 1 | 4.75 |
| 10007 | 2 | 4.75 |

*صفّان*

```sql
UPDATE enrolment
SET    final_mark = 5
WHERE  final_mark >= 4.5 AND final_mark < 5
AND    module_id = (SELECT module_id FROM module
                    WHERE  code = '0484' AND programme_code = 'DAM');
-- 2 rows updated
```

باستخدام `IN` أو `EXISTS` يمكنك الوصول إلى جداول أبعد. فالغيابات لا تخزّن الطالب: يجب المرور عبر التسجيل.

```sql
-- Justify all of Martina Alemany Vidal's absences
UPDATE absence
SET    justified = 'S'
WHERE  enrolment_id IN (SELECT m.enrolment_id
                        FROM   enrolment m JOIN student a ON a.student_id = m.student_id
                        WHERE  a.surnames = 'Alemany Vidal' AND a.name = 'Martina');
-- 3 rows updated
```

| ABSENCE_ID | ENROLMENT_ID | ABSENCE_DATE | JUSTIFIED (قبل) | JUSTIFIED (بعد) |
|---|---|---|---|---|
| 2 | 10045 | 25/02/2026 | N | S |
| 12 | 10044 | 29/04/2026 | N | S |
| 33 | 10044 | 11/03/2026 | S | S |

*3 صفوف*

{{% details title="لماذا 3 صفوف وليس 2، إذا كان أحدها مبرَّرًا مسبقًا؟" %}}
لأن `WHERE` لا يستبعد الصفوف المبرَّرة مسبقًا: يحدّث Oracle الصفوف الثلاثة ويحسب ثلاثة صفوف متأثرة، رغم أن القيمة الجديدة في أحدها مطابقة للقديمة. وإذا أضفت `AND justified = 'N'`، يُحدَّث **صفّان** وتكون النتيجة النهائية مطابقة.

والنسخة التي تحتوي على `AND justified = 'N'` أفضل لثلاثة أسباب: يعكس العدد العمل الحقيقي المُنجز، وتُكتب معلومات أقل في سجل *redo*، وتُقفل صفوف أقل (§8.3). وهو المعيار نفسه الذي سنطبّقه على `MERGE` في §5.4.
{{% /details %}}

### 3.6 أخطاء `UPDATE` الشائعة

```sql
-- Setting a mandatory column to NULL
UPDATE student SET student_number = NULL WHERE student_id = 1001;
-- ORA-01407: cannot update ("EDUGEST"."STUDENT"."STUDENT_NUMBER") to NULL

-- Changing a primary key that has child rows
UPDATE student_group SET group_code = '1DAM-A' WHERE group_code = '1DAM';
-- ORA-02292: integrity constraint (EDUGEST.FK_STUDENT_GROUP) violated
--            - child record found
```

| الخطأ | المعنى |
|---|---|
| `ORA-01407` | جملة `UPDATE` تضبط عمودًا `NOT NULL` على `NULL` |
| `ORA-02290` | القيمة الجديدة تخالف `CHECK` (`final_mark = 11`) |
| `ORA-02291` | القيمة الجديدة لمفتاح أجنبي غير موجودة في الجدول الأب |
| `ORA-02292` | تعديل مفتاح مُشار إليه وله صفوف أبناء |
| `ORA-01438` / `ORA-12899` | القيمة الجديدة لا تتسع في نوع العمود |
| `ORA-01722: invalid number` | مقارنة أو إسناد بين نص وعدد |

> [!IMPORTANT]
> **لا يطبّق Oracle الخيار `ON UPDATE CASCADE`.** ففي تعريف المفتاح الأجنبي لا يقبل إلا `ON DELETE CASCADE` و`ON DELETE SET NULL`. وإذا احتجت إلى تغيير قيمة مفتاح أساسي مُشار إليه فلديك ثلاثة خيارات:
>
> 1. **ألّا تحتاج إلى ذلك**: استخدم مفاتيح أساسية اصطناعية وثابتة (وهذا ما تفعله EduGest مع `student_id` أو `module_id` أو `enrolment_id`). فالمعرّف الذي لا يتغيّر أبدًا لا يحتاج أبدًا إلى نشر تغييره.
> 2. نفّذ ذلك **ضمن معاملة** مع تعريف القيد بـ `DEFERRABLE INITIALLY DEFERRED` (§10): يُحدَّث الأب، وتُحدَّث الأبناء، ويُؤجَّل التحقق حتى `COMMIT`.
> 3. عطّل القيد (`ALTER TABLE ... DISABLE CONSTRAINT`)، ثم حدّث، ثم فعّله من جديد. وهو الخيار الأقل استحسانًا: فخلال تلك الفترة تقبل قاعدة البيانات بيانات غير متسقة، وسيفشل `ENABLE` إذا بقي أي صف يتيم.

---

## 4. حذف الصفوف: `DELETE` و`TRUNCATE`

### 4.1 `DELETE`

```text
DELETE FROM table [WHERE condition];
```

تحذف `DELETE` صفوفًا **كاملة**: لا يمكنك "حذف عمود" من صف (فذلك `UPDATE` يضبطه على `NULL`).

```sql
-- Removing a teacher who does not teach, is not a tutor and is not a head of department
SELECT teacher_id, name, surnames FROM teacher WHERE teacher_id = 108;
DELETE FROM teacher WHERE teacher_id = 108;
-- 1 row deleted
```

### 4.2 `DELETE` مشروط باستعلام فرعي

```sql
-- Delete the absences of a specific student
DELETE FROM absence
WHERE  enrolment_id IN (SELECT m.enrolment_id
                        FROM   enrolment m JOIN student a ON a.student_id = m.student_id
                        WHERE  a.student_number = '10450333');
-- 3 rows deleted
```

```sql
-- Delete enrolments in modules that are no longer offered in the programme
DELETE FROM enrolment m
WHERE  NOT EXISTS (SELECT 1 FROM teaches i
                   WHERE  i.module_id = m.module_id
                   AND    i.academic_year = m.academic_year);
```

> [!TIP]
> `NOT EXISTS` أكثر أمانًا من `NOT IN` عندما يمكن أن يُعيد الاستعلام الفرعي `NULL`: فـ `x NOT IN (1, NULL)` لا تكون صحيحة أبدًا، و**لا تحذف الجملة شيئًا** دون أن تحذّرك (UD06، المنطق ثلاثي القيم). وإذا أثّرت جملة حذف في 0 صفوف بينما كنت تتوقع عدة صفوف، فهذا هو المشتبه به الأول.

### 4.3 `DELETE` مقابل `TRUNCATE`

| | `DELETE FROM table` | `TRUNCATE TABLE table` |
|---|---|---|
| اللغة الفرعية | **DML** | **DDL** |
| الصفوف المحذوفة | تلك التي في `WHERE`، أو جميعها | **جميعها دائمًا** |
| معامَلاتية | نعم: `ROLLBACK` يتراجع عنها | **لا**: تحمل `COMMIT` ضمنيًا |
| المشغّلات (UD08) | تُطلق مشغّلات `BEFORE/AFTER DELETE` | **لا** تُطلقها |
| المساحة المحرَّرة | تحتفظ بالمساحة المخصصة للجدول | تحرّر الامتدادات (extents) وتخفض *high-water mark* |
| السرعة على الجداول الكبيرة | بطيئة: تكتب *undo* و*redo* صفًا بصف | سريعة جدًا: لا تسجّل صفًا بصف |
| المفاتيح الأجنبية | تحترم `ON DELETE CASCADE` | **تفشل** إذا كانت هناك مفاتيح أجنبية مفعّلة تشير إلى الجدول |
| تُعيد عمود الهوية إلى الصفر | لا | فقط مع `TRUNCATE TABLE t ... ` و`ALTER TABLE t MODIFY (id GENERATED ... START WITH 1)` |

```sql
TRUNCATE TABLE enrolment;
-- ORA-02266: unique/primary keys in table referenced by enabled foreign keys
```

يظهر الخطأ لأن لـ `ABSENCE` مفتاحًا أجنبيًا مفعّلًا يشير إلى `ENROLMENT`. ولإفراغه يجب أن تقتطع (truncate) الجدول الابن أولًا، أو تعطّل القيد:

```sql
TRUNCATE TABLE absence;     -- the child first
TRUNCATE TABLE enrolment;   -- now it works
```

> [!CAUTION]
> **لا يمكن التراجع** عن `TRUNCATE`: إنها DDL وتثبّت المعاملة الحالية. لا تستخدمها إلا لإفراغ جداول العمل أو التحميل أو الاختبار، وليس أبدًا "لأنها أسرع" على جدول يحتوي بيانات حقيقية. وتذكّر أنها، لكونها DDL، تثبّت أيضًا أي `INSERT` أو `UPDATE` كان معلّقًا لديك (§6.4).

### 4.4 الفروق عن `DROP`

| الجملة | الصفوف | البنية | قابلة للتراجع؟ |
|---|---|---|---|
| `DELETE FROM t WHERE ...` | بعضها | تبقى | نعم، بـ `ROLLBACK` |
| `DELETE FROM t` | جميعها | تبقى | نعم، بـ `ROLLBACK` |
| `TRUNCATE TABLE t` | جميعها | تبقى | لا |
| `DROP TABLE t` | جميعها | تختفي | فقط من سلة المحذوفات (`FLASHBACK TABLE ... TO BEFORE DROP`) |
| `DROP TABLE t PURGE` | جميعها | تختفي | لا |

### 4.5 الحذف المتتالي في EduGest

في UD05 عرّفنا مفتاحين أجنبيين بـ `ON DELETE CASCADE` ومفتاحًا واحدًا بـ `ON DELETE SET NULL`:

```sql
-- enrolment
CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id)
    REFERENCES student (student_id) ON DELETE CASCADE
-- absence
CONSTRAINT fk_absence_enrolment FOREIGN KEY (enrolment_id)
    REFERENCES enrolment (enrolment_id) ON DELETE CASCADE
-- student_group
CONSTRAINT fk_group_tutor FOREIGN KEY (tutor_id)
    REFERENCES teacher (teacher_id) ON DELETE SET NULL
```

وهذا يحوّل جملة `DELETE` لصف واحد إلى حذف على **مستويين**:

```mermaid
flowchart LR
    A["DELETE FROM student<br/>WHERE student_id = 1"] --> B["صف واحد من STUDENT"]
    B -->|ON DELETE CASCADE| C["5 صفوف من ENROLMENT"]
    C -->|ON DELETE CASCADE| D["3 صفوف من ABSENCE"]
```

```sql
-- Prior check: how many rows will disappear from each table?
SELECT 'enrolment' AS table_name, COUNT(*) AS row_count FROM enrolment WHERE student_id = 1
UNION ALL
SELECT 'absence', COUNT(*)
FROM   absence f JOIN enrolment m ON m.enrolment_id = f.enrolment_id
WHERE  m.student_id = 1;
```

| TABLE_NAME | ROW_COUNT |
|---|---|
| enrolment | 5 |
| absence | 3 |

*صفّان*

```sql
DELETE FROM student WHERE student_id = 1;
-- 1 row deleted   (but 1 + 5 + 3 = 9 rows have disappeared)

SELECT COUNT(*) FROM enrolment;   -- 138 (there were 143)
SELECT COUNT(*) FROM absence;     --  43 (there were 46)
```

> [!CAUTION]
> يقول عدّاد العميل **"1 row deleted"** لأنه لا يحسب إلا صفوف الجدول الذي استهدفته. أمّا الصفوف الثمانية المحذوفة بالتتالي **فلا تُحسب ولا تُحذَّر منها**. قبل حذف صف أب، استعلم دائمًا من `USER_CONSTRAINTS` لمعرفة أي عمليات تتالٍ موجودة:
>
> ```sql
> SELECT table_name, constraint_name, delete_rule
> FROM   user_constraints
> WHERE  r_constraint_name = 'PK_STUDENT';
> ```

حالة `ON DELETE SET NULL` مختلفة: لا تُفقد صفوف، بل يُفقد مرجع.

```sql
DELETE FROM teacher WHERE teacher_id = 105;
-- ORA-02292: integrity constraint (EDUGEST.FK_TEACHES_TEACHER) violated
--            - child record found
```

المفتاح الأجنبي في `TEACHES` **ليست** له قاعدة حذف، لذا فهو يحمي الأستاذ: يجب أولًا إعادة إسناد مهامه التدريسية الثلاث. ولو فعلنا ذلك ثم حذفنا الأستاذ، فإن صف المجموعة `1ASIR` التي يشرف عليها **لن يُحذف**: بل سيصبح `tutor_id` فيه `NULL`.

> [!IMPORTANT]
> **معيار مهني:** في نظام إدارة أكاديمية لا يُحذف الطلاب. فسجلّ الطالب وثيقة ذات قيمة إدارية وله فترات احتفاظ قانونية. والنهج الصحيح هو **الحذف المنطقي** (logical removal): أضف عمودًا `withdrawal_date` وصفِّ به في العروض. ويُحتفظ بـ `DELETE` لتصحيح أخطاء إدخال البيانات الحديثة.

{{< quiz >}}
- q: "تنفّذ `DELETE FROM student WHERE student_id = 1;` ويُبلغ العميل \"1 row deleted\". كم صفًا اختفى فعلًا من قاعدة البيانات؟"
  options: ["1", "6", "9، بسبب التتالي على ENROLMENT وABSENCE", "لا شيء حتى COMMIT"]
  answer: 2
  explain: "تنشر `ON DELETE CASCADE` الحذف على مستويين: طالب واحد + 5 تسجيلات + 3 غيابات. والعدّاد لا يحسب إلا الجدول المذكور في `DELETE`. والتغييرات موجودة منذ لحظة `DELETE`، رغم إمكانية التراجع عنها حتى `COMMIT`."
- q: "أيّ هذه العبارات عن `TRUNCATE` صحيحة في Oracle؟"
  options: ["يمكن التراجع عنها بـ `ROLLBACK` لأنها تحذف صفوفًا", "تقبل عبارة `WHERE`", "إنها DDL: تثبّت المعاملة الحالية ولا يمكن التراجع عنها", "تُطلق مشغّلات `AFTER DELETE`"]
  answer: 2
  explain: "`TRUNCATE` هي DDL: تحمل `COMMIT` ضمنيًا، ولا تقبل `WHERE`، ولا تُطلق *مشغّلات* الصفوف. ولهذا بالضبط هي سريعة وخطيرة."
{{< /quiz >}}

---

{{< sesion n="3" h="1" tipo="t" >}}INSERT … SELECT وMERGE والمعاملات{{< /sesion >}}

## 5. الإدراج من الاستعلامات و`MERGE`

يطلب المعيار RA4.c منك **تخزين المعلومات الناتجة عن تنفيذ استعلام في جدول**. وهي عملية يومية: النسخ الاحتياطية، وجداول السجلّ التاريخي، وجداول الملخّص للتقارير، وتحميل البيانات الواردة من نظام آخر.

### 5.1 `INSERT … SELECT`

```text
INSERT INTO target_table (columns)
SELECT  expressions
FROM    ...;
```

يمكن أن يكون الاستعلام معقّدًا بقدر ما تشاء (ربطات، وتجميع، واستعلامات فرعية)، لكن يجب أن يُعيد **عددًا من الأعمدة يساوي عددها في القائمة، بالترتيب نفسه وبأنواع متوافقة**. ويجب أن **يكون الجدول الهدف موجودًا**.

{{< sgbd "Oracle 26ai" >}}

```sql
-- History table, with its own denormalised design for fast querying
CREATE TABLE mark_history (
    academic_year    CHAR(7),
    student_number   CHAR(8),
    student_name     VARCHAR2(130),
    programme_code   VARCHAR2(5),
    module_code      CHAR(4),
    final_mark       NUMBER(4,2),
    archive_date     DATE DEFAULT SYSDATE,
    CONSTRAINT pk_mark_history PRIMARY KEY (academic_year, student_number, programme_code, module_code)
);

INSERT INTO mark_history (academic_year, student_number, student_name, programme_code, module_code, final_mark)
SELECT m.academic_year,
       a.student_number,
       a.surnames || ', ' || a.name,
       mo.programme_code,
       mo.code,
       m.final_mark
FROM   enrolment m
       JOIN student a ON a.student_id = m.student_id
       JOIN module mo ON mo.module_id = m.module_id
WHERE  m.academic_year = '2025-26';
-- 143 rows created

COMMIT;
```

يجعل المفتاح الأساسي لجدول السجلّ التاريخي العملية **آمنة من التكرار**: فإذا شغّل أحدهم الأرشفة مرتين، تفشل المرة الثانية بالخطأ `ORA-00001` بدلًا من تكرار العام بأكمله. ويتضمن المفتاح `programme_code` لأن الوحدة `0484` موجودة في DAM وDAW معًا: وبدونه سيكون لصفّين مختلفين المفتاح نفسه.

### 5.2 `CREATE TABLE … AS SELECT` (CTAS)

عندما **لا يكون الجدول الهدف موجودًا بعد**، يستطيع Oracle إنشاءه وملأه بجملة واحدة:

```sql
-- Quick backup before a delicate change
CREATE TABLE bak_enrolment AS SELECT * FROM enrolment;
SELECT COUNT(*) FROM bak_enrolment;   -- 143
```

| ما ينسخه CTAS | ما **لا** ينسخه |
|---|---|
| أسماء الأعمدة وأنواعها وأحجامها | المفتاح الأساسي و`UNIQUE` والمفاتيح الأجنبية و`CHECK` |
| قيود `NOT NULL` | قيم `DEFAULT` |
| البيانات التي يُعيدها `SELECT` | الفهارس والمشغّلات والتعليقات والصلاحيات |

```sql
CREATE TABLE bak_enrolment_empty AS SELECT * FROM enrolment WHERE 1 = 0;  -- structure only
```

> [!WARNING]
> `CREATE TABLE ... AS SELECT` هي **DDL**: تثبّت المعاملة الحالية ضمنيًا. ولهذا يجب **ألّا** تظهر أبدًا في منتصف سكربت معامَلاتي: أنشئ النسخ **قبل** فتح المعاملة (§11). كما أن نسخة CTAS ليست نسخة احتياطية للنظام: فهي تعيش في قاعدة البيانات نفسها وتختفي معها. ولهذا الغرض يوجد Data Pump وRMAN (UD05).

### 5.3 جداول الملخّص

```sql
CREATE TABLE module_summary (
    module_id    NUMBER(5)  CONSTRAINT pk_module_summary PRIMARY KEY,
    enrolments   NUMBER(5)  CONSTRAINT nn_summary_enrolments NOT NULL,
    passed       NUMBER(5),
    average      NUMBER(4,2),
    calculated   DATE DEFAULT SYSDATE,
    CONSTRAINT fk_summary_module FOREIGN KEY (module_id) REFERENCES module (module_id)
);

INSERT INTO module_summary (module_id, enrolments, passed, average)
SELECT module_id,
       COUNT(*),
       COUNT(CASE WHEN final_mark >= 5 THEN 1 END),
       ROUND(AVG(final_mark), 2)
FROM   enrolment
GROUP  BY module_id;
-- 24 rows created

SELECT * FROM module_summary WHERE module_id BETWEEN 16 AND 19 ORDER BY module_id;
```

| MODULE_ID | ENROLMENTS | PASSED | AVERAGE |
|---|---|---|---|
| 16 | 5 | 4 | 6.38 |
| 17 | 5 | 5 | 5.8 |
| 18 | 5 | 2 | 4.9 |
| 19 | 5 | 4 | 6.75 |

*4 صفوف*

> [!NOTE]
> للوحدة 16 خمسة تسجيلات، لكن متوسطها يُحسب من **4 درجات**: فـ `AVG` تتجاهل القيم الفارغة، بينما `COUNT(*)` تحسبها (UD06). المتوسط الدقيق هو 6.375، وتحوّله `ROUND(..., 2)` إلى **6.38**، لأن Oracle يقرّب الرقم 5 إلى الأعلى بالقيمة المطلقة. وثّق دائمًا في قاموس البيانات معنى كل عمود في الملخّص:
> `COMMENT ON COLUMN module_summary.average IS 'Average of the non-null marks';`
>
> **العرض المادّي** (materialised view) (`CREATE MATERIALIZED VIEW ... REFRESH ON DEMAND`) يفعل الشيء نفسه ويمكنه أيضًا تحديث نفسه. وتبقى جداول الملخّص المصنوعة يدويًا مفيدة عندما يكون الحساب معقّدًا أو يجب أن يبقى "مجمَّدًا".

### 5.4 `MERGE`: الإدراج أو التحديث أو الحذف في جملة واحدة

تحلّ `MERGE` (من SQL القياسية منذ SQL:2003) مشكلة **"أدرِج إذا لم يكن موجودًا، وحدّث إذا كان موجودًا"**، المعروفة باسم *upsert*. وهي الجملة الطبيعية لـ**تحميل البيانات القادمة من الخارج**: ملف CSV للدرجات، أو ملف تسجيلات من السلطة التعليمية الإقليمية (*conselleria*)، أو تصدير من تطبيق آخر.

```text
MERGE INTO target_table alias
USING  source source_alias            -- table, view or subquery
ON    (matching condition)
WHEN MATCHED THEN
     UPDATE SET column = value, ...
     [DELETE WHERE condition]
WHEN NOT MATCHED THEN
     INSERT (columns) VALUES (values);
```

| العبارة | ماذا تفعل |
|---|---|
| `USING` | مصدر البيانات الجديدة. وعادةً ما يكون استعلامًا فرعيًا |
| `ON (...)` | كيف تقرّر ما إذا كان صف المصدر **موجودًا مسبقًا** في الهدف. **لا يمكن تعديل** أعمدته |
| `WHEN MATCHED` | ماذا تفعل بالصفوف الموجودة: `UPDATE` (اختياريًا مع `WHERE` خاص به) |
| `DELETE WHERE` | تحذف، **بعد** تطبيق `UPDATE`، الصفوف التي تستوفي الشرط |
| `WHEN NOT MATCHED` | ماذا تفعل بالصفوف غير الموجودة: `INSERT` |

كلتا عبارتَي `WHEN` اختياريتان، لكن يجب أن تظهر إحداهما على الأقل.

#### حالة حقيقية: تحميل الدرجات من ملف

يسلّم أساتذة Bases de datos في DAW الدرجات في ملف CSV. نستورده إلى **جدول تحميل** (load table) (جدول عمل مؤقت، بلا قيود، غرضه الوحيد استقبال الملف) ثم ندمجه.

```sql
CREATE TABLE mark_load (
    student_number  CHAR(8),
    mark            NUMBER(4,2)
);
-- Filled with SQL Developer's "Import Data" wizard or with SQL*Loader
```

| STUDENT_NUMBER | MARK (من الملف) | الدرجة الحالية في EduGest | أثر `MERGE` |
|---|---|---|---|
| 10450518 | 5.5 | 5 | حُدِّثت |
| 10450555 | 6 | 6 | بلا تغيير |
| 10450592 | 7.25 | 5.5 | حُدِّثت |
| 10450629 | 6 | 6 | بلا تغيير |
| 10450666 | 8 | 7.25 | حُدِّثت |
| 10450777 | 5 | *(غير مسجَّلة)* | مشكلة |

*6 صفوف في الملف*

```sql
MERGE INTO enrolment m
USING (SELECT mt.enrolment_id, c.mark
       FROM   mark_load c
              JOIN student a    ON a.student_number = c.student_number
              JOIN enrolment mt ON mt.student_id    = a.student_id
              JOIN module mo    ON mo.module_id     = mt.module_id
       WHERE  mo.code = '0484'
       AND    mo.programme_code = 'DAW'
       AND    mt.academic_year = '2025-26') o
ON (m.enrolment_id = o.enrolment_id)
WHEN MATCHED THEN
     UPDATE SET m.final_mark = o.mark
     WHERE  m.final_mark IS NULL OR m.final_mark <> o.mark;
-- 3 rows merged
```

النتائج:

- **3 صفوف مدموجة**، لا 5: فـ `WHERE` في عبارة `UPDATE` يستبعد الدرجتين اللتين لم تتغيّرا. وبدون ذلك `WHERE` لكانت 5 صفوف، بالنتيجة النهائية نفسها لكن بعمل أكثر و*redo* أكثر وصفوف مقفلة أكثر.
- **تشغيل `MERGE` مرة ثانية يدمج 0 صفوف.** تُسمّى هذه الخاصية **عدم التأثّر بالتكرار** (idempotence)، وهي ما يسمح لك بإعادة تشغيل تحميل متقطّع دون خوف (§11.3).
- رقم الطالب `10450777` (Elena Carbonell، من 2DAW) **لا يظهر في المصدر**: فالربط مع `ENROLMENT` يستبعده لأنها غير مسجَّلة في تلك الوحدة. لا تُدرجه `MERGE` ولا تحذّرك، لذا يجب البحث عن المشكلة بشكل منفصل:

```sql
-- Marks in the file that could not be applied
SELECT c.student_number, c.mark
FROM   mark_load c
WHERE  NOT EXISTS (SELECT 1
                   FROM   student a
                          JOIN enrolment mt ON mt.student_id = a.student_id
                          JOIN module mo    ON mo.module_id  = mt.module_id
                   WHERE  a.student_number = c.student_number
                   AND    mo.code = '0484' AND mo.programme_code = 'DAW'
                   AND    mt.academic_year = '2025-26');
```

| STUDENT_NUMBER | MARK |
|---|---|
| 10450777 | 5 |

*صف واحد*

> [!IMPORTANT]
> تحميل البيانات الخارجية **لا ينتهي عندما تنتهي `MERGE` دون خطأ**. بل ينتهي عندما تتحقق من ثلاثة أرقام: الصفوف في الملف، والصفوف المدموجة، والصفوف المرفوضة. وإذا لم تتطابق، فقد فُقدت معلومات بصمت. اترك هذا التحقق مكتوبًا في السكربت نفسه.

#### `MERGE` كاملة مع `INSERT` و`DELETE`

على هدف يمكن أن ينمو، تُستخدم عبارتا `WHEN` معًا. وهكذا يُحدَّث جدول الملخّص السابق دون إعادة إنشائه:

```sql
MERGE INTO module_summary r
USING (SELECT module_id,
              COUNT(*)                                    AS enrolments,
              COUNT(CASE WHEN final_mark >= 5 THEN 1 END) AS passed,
              ROUND(AVG(final_mark), 2)                   AS average
       FROM   enrolment
       GROUP  BY module_id) o
ON (r.module_id = o.module_id)
WHEN MATCHED THEN
     UPDATE SET r.enrolments = o.enrolments,
                r.passed     = o.passed,
                r.average    = o.average,
                r.calculated = SYSDATE
     DELETE WHERE o.enrolments = 0
WHEN NOT MATCHED THEN
     INSERT (r.module_id, r.enrolments, r.passed, r.average)
     VALUES (o.module_id, o.enrolments, o.passed, o.average);
-- 24 rows merged
```

تعمل `DELETE WHERE` **على الصفوف المتطابقة مسبقًا وبعد `UPDATE`**: وهنا ستزيل من الملخّص أي وحدات بقيت بلا تسجيلات. ولا يمكنها حذف صفوف لم تطابقها عبارة `ON`.

#### متى تكون `MERGE` أفضل من جملتين

| الحالة | الحل الموصى به |
|---|---|
| عليك أن تقرّر صفًا بصف ما إذا كان موجودًا أم لا | `MERGE`: مرور واحد، ومعاملة واحدة، وقراءة واحدة للمصدر |
| تحتاج فقط إلى تحديث الموجود | `UPDATE` مع استعلام فرعي: أكثر وضوحًا |
| تحتاج فقط إلى إضافة الناقص | `INSERT … SELECT … WHERE NOT EXISTS` |
| قد يحتوي المصدر على **مفاتيح مكرّرة** | لا هذا ولا ذاك: يجب أولًا إزالة التكرار من المصدر |

```sql
-- If the CSV contains two different marks for the same student number:
-- ORA-30926: unable to get a stable set of rows in the source tables
```

> [!WARNING]
> `ORA-30926` هو الخطأ الأكثر شيوعًا في `MERGE` ويعني أن المصدر يحتوي على **أكثر من صف لصف الهدف نفسه**. لا يستطيع Oracle تقرير أيّها يفوز، فلا يطبّق أيًّا منها. والحل يكمن في المصدر: جمّعه (`GROUP BY` مع `MAX`)، أو صفِّه حسب تاريخ التعديل، أو ارفض الملف واطلب ملفًا صحيحًا. وإذا حاولت بدلًا من ذلك تعديل عمود يظهر في `ON`، فسيكون الخطأ `ORA-38104: Columns referenced in the ON Clause cannot be updated`.

{{< quiz >}}
- q: "تُشغَّل `MERGE` الخاصة بتحميل الدرجات مرة ثانية دون تغيير أي شيء. كم صفًا يُدمج؟"
  options: ["الصفوف الثلاثة نفسها", "0، لأنه لا توجد درجة تختلف عن تلك الموجودة في الملف", "6، صف لكل صف في الملف", "الخطأ ORA-00001"]
  answer: 1
  explain: "يشترط `WHERE` في عبارة `UPDATE` أن تكون الدرجة مختلفة. وبعد التشغيل الأول تتطابق الدرجات، فلا يُعدَّل شيء: فـ `MERGE` **غير متأثرة بالتكرار** (idempotent). وهذه الخاصية هي ما يسمح بإعادة تشغيل تحميل متقطّع."
- q: "أيّ قيود الجدول الأصلي تحتفظ بها `CREATE TABLE bak AS SELECT * FROM enrolment`؟"
  options: ["جميعها", "لا شيء", "قيود `NOT NULL` فقط", "المفتاح الأساسي فقط"]
  answer: 2
  explain: "ينسخ CTAS الأنواع وقيود `NOT NULL`، لكنه لا ينسخ المفتاح الأساسي ولا `UNIQUE` ولا المفاتيح الأجنبية ولا قيود `CHECK` ولا قيم `DEFAULT`. ونسخة CTAS تقبل بيانات كان الجدول الأصلي سيرفضها."
{{< /quiz >}}

---


## 6. المعاملات وخصائص ACID

### 6.1 ما المشكلة التي تحلّها المعاملة

تخيّل أن تسجيل طالب يتطلب تعديلين: إدراج التسجيل وإنقاص مقعد واحد من المجموعة. لنفترض أننا ننشئ الجدول الذي يتتبّع المقاعد:

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE TABLE group_places (
    group_code     VARCHAR2(10) CONSTRAINT pk_group_places PRIMARY KEY,
    total_places   NUMBER(3)    CONSTRAINT nn_places_total NOT NULL,
    free_places    NUMBER(3)    CONSTRAINT nn_places_free NOT NULL,
    CONSTRAINT ck_places_free  CHECK (free_places BETWEEN 0 AND total_places),
    CONSTRAINT fk_places_group FOREIGN KEY (group_code) REFERENCES student_group (group_code)
);

INSERT INTO group_places (group_code, total_places, free_places)
SELECT g.group_code, 30, 30 - COUNT(a.student_id)
FROM   student_group g LEFT JOIN student a ON a.group_code = g.group_code
GROUP  BY g.group_code;
-- 6 rows created
COMMIT;

SELECT * FROM group_places ORDER BY group_code;
```

| GROUP_CODE | TOTAL_PLACES | FREE_PLACES |
|---|---|---|
| 1ASIR | 30 | 25 |
| 1DAM | 30 | 23 |
| 1DAW | 30 | 24 |
| 2ASIR | 30 | 30 |
| 2DAM | 30 | 24 |
| 2DAW | 30 | 25 |

*6 صفوف*

أصبح التسجيل الآن عملية **مركّبة**:

```sql
INSERT INTO student (student_number, name, surnames, birth_date, group_code)
VALUES ('10452010', 'Lucía', 'Server Mas', DATE '2007-05-02', '1DAM');

UPDATE group_places SET free_places = free_places - 1 WHERE group_code = '1DAM';
```

ماذا يحدث إذا انقطعت الشبكة بين الجملتين، أو تعطّل الخادم، أو فشلت الجملة الثانية لعدم وجود مقاعد متبقية؟ تبقى قاعدة البيانات **غير متسقة**: يوجد طالب في المجموعة لم يُنقصه أحد من العدّاد. وبعد ذلك لن يستطيع أحد معرفة أي المعلومتين هي الصحيحة.

**المعاملة** هي **وحدة عمل منطقية**: مجموعة من الجمل تُطبَّق **كلّها أو لا شيء منها**. وحتى تُثبَّت تكون التغييرات مؤقتة؛ وبمجرد تثبيتها تصبح جزءًا دائمًا من قاعدة البيانات.

{{% curiosidad titulo="من أين جاء الاختصار ACID" %}}
صاغ الاختصار **ACID** كلٌّ من Theo Härder وAndreas Reuter عام 1983. وتعود نظرية المعاملات إلى حدّ كبير إلى Jim Gray، الذي نال جائزة تورنغ عام 1998 عن هذا العمل.
{{% /curiosidad %}}

### 6.2 خصائص ACID الأربع

| الخاصية | ما تضمنه | في حالة التسجيل |
|---|---|---|
| **A** · الذرّية (Atomicity) | المعاملة غير قابلة للتجزئة: تُطبَّق كاملة أو تُهمل كاملة | لا يمكن أن يبقى الطالب مسجَّلًا دون إنقاص المقعد |
| **C** · الاتساق (Consistency) | عند انتهائها، تستوفي قاعدة البيانات **جميع** قيودها | لا تكون `free_places` سالبة أبدًا، ولا توجد تسجيلات بلا طالب |
| **I** · العزل (Isolation) | المعاملات المتزامنة لا تتداخل؛ والنتيجة كما لو نُفّذت واحدة تلو الأخرى | لا ترى جلسة أخرى تسجيلًا نصف منجز |
| **D** · الديمومة (Durability) | بمجرد التثبيت، يصمد التغيير أمام انقطاع الكهرباء | بعد `COMMIT`، يكون التسجيل مضمونًا حتى لو توقف الخادم |

والحالة الكلاسيكية، **التحويل المصرفي**، هي نفسها تمامًا:

```sql
UPDATE account SET balance = balance - 500 WHERE account_id = 'A';   -- debit
UPDATE account SET balance = balance + 500 WHERE account_id = 'B';   -- credit
COMMIT;                                                              -- or ROLLBACK
```

بدون الذرّية، قد يخرج المال من A ولا يصل أبدًا إلى B. وبدون الديمومة، قد يختفي عند إعادة تشغيل الخادم. وبدون العزل، قد يُخطئ تقرير أرصدة يُشغَّل في المنتصف في الجمع.

> [!NOTE]
> في Oracle، تتحقق **الديمومة** بواسطة *redo log* (سجل الإعادة). فعند التثبيت، يكتب Oracle معلومات الاسترداد في ملفات *redo* **قبل** أن يجيب بـ"تم التثبيت"، ولا يحفظ كتل البيانات على القرص إلا بعد ذلك (في لحظة أخرى). وإذا تعطّل الخادم، فإنه عند الإقلاع يعيد تطبيق *redo* للمعاملات المثبَّتة ويتراجع عن غير المثبَّتة باستخدام معلومات *undo*. ولهذا يستغرق `COMMIT` وقتًا يعادل وصولًا إلى القرص: إنه يشتري ضمانًا.

### 6.3 ذرّية الجملة

يضمن Oracle الذرّية على **مستويين**، ويجب ألّا تخلط بينهما:

- **ذرّية المعاملة**: يتراجع `ROLLBACK` عن كل ما نُفّذ منذ بداية المعاملة.
- **ذرّية الجملة**: إذا فشلت جملة في منتصفها، يُتراجع عن **تلك الجملة فقط**؛ ويبقى باقي المعاملة.

```sql
UPDATE enrolment SET final_mark = final_mark + 1;
-- ORA-02290: check constraint (EDUGEST.CK_ENROLMENT_MARK) violated
SELECT COUNT(*) FROM enrolment WHERE final_mark > 10;   -- 0: nothing has been applied
```

رغم أن الجملة كانت قد بدأت تعديل الصفوف، فإنها تفشل عند وصولها إلى درجة 10، و**يتراجع Oracle عن تغييراتها هي**. لكن المعاملة لا تزال مفتوحة: فإذا كنت قد نفّذت قبل ذلك `UPDATE` آخر صحيحًا، **فهو لا يزال ينتظر التثبيت**.

> [!WARNING]
> ذرّية الجملة هي الفخ وراء نصف حالات عدم الاتساق في التطبيقات المكتوبة بشكل سيئ: تنفّذ ثلاث جمل، تفشل إحداها، **لا تتحقق من الخطأ** وتُصدر `COMMIT`. والنتيجة معاملة نصف منجزة وقد ثُبّتت. يجب على كل تطبيق أن يتحقق من نتيجة كل جملة ويقرّر `COMMIT` أو `ROLLBACK` تبعًا لذلك (التمرين 7.4).

### 6.4 متى تبدأ المعاملة وتنتهي في Oracle

**ليس** لدى Oracle جملة `BEGIN TRANSACTION`: فالمعاملة ضمنية.

```mermaid
flowchart LR
    I([جلسة متصلة<br/>بلا معاملة]) -->|أول جملة DML| T[معاملة مفتوحة]
    T -->|COMMIT| OK([تغييرات دائمة])
    T -->|ROLLBACK| KO([تغييرات مُهملة])
    T -->|DDL: CREATE, ALTER, DROP, TRUNCATE| OK
    T -->|إغلاق منظّم للجلسة| OK
    T -->|تعطّل الجلسة أو الخادم| KO
    OK --> I
    KO --> I
```

| المعاملة… | …تبدأ بـ | …تنتهي بـ |
|---|---|---|
| ضمنيًا | أول جملة `INSERT` أو `UPDATE` أو `DELETE` أو `MERGE` أو `SELECT … FOR UPDATE` | — |
| صراحةً | `SET TRANSACTION` (لتحديد مستوى العزل) | `COMMIT` أو `ROLLBACK` |
| على حين غرّة | — | **أي جملة DDL**، التي تحمل `COMMIT` ضمنيًا |
| بالانفصال المنظّم | — | `COMMIT` (في SQL\*Plus وSQLcl مع `EXIT`) |
| بالتعطّل | — | `ROLLBACK` تلقائي أثناء الاسترداد |

> [!CAUTION]
> **كل جملة DDL تنفّذ `COMMIT` ضمنيًا** (UD05). لذلك:
>
> ```sql
> UPDATE enrolment SET final_mark = 10;      -- 143 rows, pending
> CREATE TABLE test_table (x NUMBER);        -- implicit COMMIT: it is already committed!
> ROLLBACK;                                  -- undoes nothing
> ```
>
> إن `CREATE TABLE` أو `TRUNCATE` أو حتى `COMMENT ON` في منتصف سكربت بيانات يجعل دائمًا ما كنت تظنّه مؤقتًا. **لا تخلط أبدًا DDL وDML في المعاملة نفسها.**

وآلية أخيرة يجب أن تعرفها: **التثبيت التلقائي للأداة**. إنها ليست ميزة في Oracle بل في العميل: إذا كانت مفعّلة، يُصدر العميل `COMMIT` بعد كل جملة. أوقفها (§1.4).

---

{{% paso-a-paso titulo="التحويل المصرفي: ماذا يحدث خطوة بخطوة" %}}
{{% etapa titulo="0. الحالة الابتدائية" %}}
الحساب A: **1,000 يورو**. الحساب B: **500 يورو**. نريد نقل 100 يورو من A إلى B.
{{% /etapa %}}
{{% etapa titulo="1. `UPDATE` للحساب A" %}}
`UPDATE account SET balance = balance - 100 WHERE id = 'A';` داخل المعاملة تصبح قيمة A ‏900 يورو، لكن **الجلسات الأخرى لا تزال ترى 1,000 يورو** (العزل).
{{% /etapa %}}
{{% etapa titulo="2. العطل" %}}
قبل `UPDATE` الثانية ينقطع الاتصال أو يُطلق خطأ. وبدون المعاملات، لكانت 100 يورو قد ضاعت.
{{% /etapa %}}
{{% etapa titulo="3. `ROLLBACK`" %}}
يتراجع نظام الإدارة عن `UPDATE` الأولى. يعود A إلى **1,000 يورو** ويبقى B عند **500 يورو**: المجموع لا يتغيّر (الذرّية والاتساق).
{{% /etapa %}}
{{% etapa titulo="4. المسار السعيد" %}}
إذا نجحت `UPDATE` الثانية (B = 600 يورو)، يُنفَّذ `COMMIT`: يُثبَّت التغييران في الوقت نفسه ويصبحان **دائمين** (الديمومة).
{{% /etapa %}}
{{% /paso-a-paso %}}

## 7. التحكم في المعاملات: `COMMIT` و`ROLLBACK` و`SAVEPOINT`

### 7.1 `COMMIT` و`ROLLBACK`

| الجملة | الأثر |
|---|---|
| `COMMIT;` | تجعل جميع تغييرات المعاملة **دائمة**، وتجعلها مرئية للجلسات الأخرى، و**تحرّر الأقفال** |
| `ROLLBACK;` | **تُهمل** جميع تغييرات المعاملة وتحرّر الأقفال |
| `SAVEPOINT name;` | تضع علامة على نقطة وسيطة يمكنك العودة إليها |
| `ROLLBACK TO SAVEPOINT name;` | تتراجع **فقط** عمّا جاء بعد تلك النقطة؛ وتبقى المعاملة **مفتوحة** |

```sql
UPDATE group_places SET free_places = free_places - 1 WHERE group_code = '1DAM';
SELECT free_places FROM group_places WHERE group_code = '1DAM';   -- 22 (only I can see it)
ROLLBACK;
SELECT free_places FROM group_places WHERE group_code = '1DAM';   -- 23 again
```

### 7.2 `SAVEPOINT` و`ROLLBACK TO SAVEPOINT`

تسمح لك نقطة الحفظ (savepoint) بالعودة **جزئيًا**، دون فقدان العمل السابق. وهذا ما يحتاجه سكربت طويل عندما يجب أن يتمكّن من التخلّي عن خطوة اختيارية:

```sql
-- Step 1: enrolment (essential)
INSERT INTO enrolment (student_id, module_id, academic_year)
VALUES (1001, 2, '2026-27');

SAVEPOINT after_enrolment;

-- Step 2: adjusting places (optional, may fail if none are left)
UPDATE group_places SET free_places = free_places - 1 WHERE group_code = '1DAM';

-- We picked the wrong group: undo ONLY step 2
ROLLBACK TO SAVEPOINT after_enrolment;

-- The enrolment is still pending and is committed
COMMIT;
```

قواعد نقاط الحفظ:

- إنها **محلية للجلسة** وتختفي عند انتهاء المعاملة.
- العودة إلى نقطة حفظ **لا تُتلفها**: يمكنك العودة إليها عدة مرات. أمّا نقاط الحفظ المنشأة **بعدها** فتُهمل.
- إذا أعدت استخدام اسم، تحلّ نقطة الحفظ الجديدة محلّ القديمة.
- `ROLLBACK TO SAVEPOINT s1` باسم غير موجود تُعطي `ORA-01086: savepoint 's1' never established in this session or is invalid`.
- يحرّر Oracle **الأقفال المكتسبة بعد** نقطة الحفظ و**يحتفظ بالسابقة**. لكن الجلسة التي كانت تنتظر أحد تلك الأقفال **تستمر في الانتظار** حتى تنتهي المعاملة بـ `COMMIT` أو `ROLLBACK`.

#### مختبر المعاملات والتزامن

يحاكي هذا المحاكي **جلستَي Oracle** (A وB) تعملان على تسجيلين حقيقيين في EduGest: `10110` (الدرجة 7) و`10109` (الدرجة 4.5). نفّذ الجمل بالتناوب وراقب في كل لحظة ثلاثة أمور مختلفة: **القيمة المثبَّتة** في قاعدة البيانات، وما **تراه كل جلسة**، و**من أقفل** كل صف.

ابدأ بسيناريو **"SAVEPOINT and partial ROLLBACK"** وتابع بـ **"Consistent read"**. أمّا سيناريوهات القفل والجمود فتُشرح في §8 و§9.

{{< tx-lab >}}

{{% details title="لماذا لا تزال الجلسة B ترى 7 بينما كتبت A القيمة 9؟" %}}
لأن `UPDATE` الخاصة بـ A **لم تُثبَّت**. لا يُظهر Oracle لأحد البيانات غير المثبَّتة لمعاملة أخرى: فهو يعيد بناء آخر نسخة مثبَّتة لـ B من معلومات *undo*. هذا هو **اتساق القراءة متعدّد النسخ** (multiversion read consistency) (§8.2). والنتيجة العملية مزدوجة: تحصل B على نتيجة متّسقة **دون انتظار**، ولا يمكنها أبدًا اتخاذ قرارات بناءً على تغيير يُتراجع عنه لاحقًا.
{{% /details %}}

### 7.3 `SET TRANSACTION`

قبل الجملة الأولى في معاملة يمكنك تحديد سلوكها:

```sql
SET TRANSACTION READ ONLY;                 -- consistent report, without modifying anything
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
SET TRANSACTION READ WRITE;                -- the default
SET TRANSACTION NAME 'promotion_2026_27';  -- name visible in V$TRANSACTION
```

ترى المعاملة `READ ONLY` قاعدة البيانات **مجمَّدة في لحظة بدئها**: تُعيد جميع استعلاماتها الحالة نفسها، حتى لو كانت جلسات أخرى تثبّت تغييرات. وهي الطريقة الصحيحة لإنتاج تقرير يجب أن تتوافق مجاميعه بعضها مع بعض.

```sql
SET TRANSACTION READ ONLY;
SELECT COUNT(*) FROM enrolment;                            -- 143
SELECT COUNT(*) FROM enrolment WHERE final_mark >= 5;      -- 110
SELECT COUNT(*) FROM enrolment WHERE final_mark <  5;      --  27
SELECT COUNT(*) FROM enrolment WHERE final_mark IS NULL;   --   6
COMMIT;   -- closes the read-only transaction
```

تتوافق الأعداد الأربعة (110 + 27 + 6 = 143) **حتى لو كانت أمانة المعهد تسجّل طلابًا في الوقت نفسه**. وبدون `READ ONLY`، سيرى كل استعلام حالة مختلفة وقد لا تتطابق أرقام التقرير.

### 7.4 المعاملات الطويلة: لماذا تمثّل مشكلة

يجب أن تكون المعاملة **أقصر ما يمكن**. فإبقاؤها مفتوحة لوقت طويل —مثلًا، لأن التطبيق ينتظر شخصًا ليملأ نموذجًا— يسبّب:

| النتيجة | لماذا |
|---|---|
| أقفال مطوَّلة | تبقى الصفوف المعدَّلة مقفلة حتى `COMMIT` وتنتظر الجلسات الأخرى (§8.3) |
| نموّ *undo* | يجب على Oracle الاحتفاظ بالنسخ القديمة من البيانات ما دامت المعاملة حيّة |
| `ORA-01555` في جلسات أخرى | قد لا تجد الاستعلامات الطويلة النسخة القديمة التي تحتاجها |
| احتمال أكبر للجمود | وقت أطول في حيازة الأقفال = فرص أكثر للتقاطع مع جلسة أخرى (§9) |
| ضياع العمل بعد التعطّل | الجلسة التي تنتهي بشكل غير طبيعي تتراجع عن كل شيء |

> [!IMPORTANT]
> **قاعدة مهنية:** تبدأ المعاملة عندما تمتلك **كل** البيانات التي تحتاجها وتنتهي فورًا بعد ذلك. لا تفتح أبدًا معاملة وتنتظر تفاعل شخص. وإذا احتاج التطبيق ألّا يلمس أحد معلومة ما بينما يحرّرها المستخدم، فلا تستخدم قفل قاعدة البيانات: بل استخدم **القفل المتفائل** (optimistic locking) مع عمود إصدار (§8.5).

### 7.5 `ORA-01555: snapshot too old`

إنها النتيجة الأكثر وضوحًا لخلط المعاملات الطويلة مع نشاط كتابة كثيف:

```text
ORA-01555: snapshot too old: rollback segment number 7 with name "_SYSSMU7_..." too small
```

يحتاج استعلام يعمل منذ دقائق إلى رؤية البيانات **كما كانت عند بدئه**. ولذلك يعيد Oracle بناء النسخ القديمة من معلومات *undo*. فإذا كتبت جلسات أخرى في الأثناء ما يكفي لإعادة استخدام تلك المعلومات، فلن تعود النسخة القديمة موجودة و**لا يستطيع الاستعلام إعادة نتيجة متّسقة**: وبدلًا من إعادة بيانات مختلطة، يفضّل Oracle الفشل.

| السبب | الإجراء |
|---|---|
| استعلام أو تقرير طويل جدًا | قلّل مدّته؛ شغّله في أوقات النشاط المنخفض |
| احتفاظ غير كافٍ بـ *undo* | زِد `UNDO_RETENTION` وحجم *tablespace* الخاص بـ *undo* (إدارة) |
| حلقة تقرأ وتكتب في الجدول نفسه | أعد تصميمها: جملة واحدة على مستوى المجموعة بدلًا من صف بصف (UD08) |
| `COMMIT` داخل حلقة تمرّ على مؤشّر (cursor) | لا تثبّت أبدًا داخل الحلقة التي تُقرأ |

{{< quiz >}}
- q: "تنفّذ جلسةٌ `UPDATE`، ثم `SAVEPOINT s1`، ثم `UPDATE` أخرى وأخيرًا `ROLLBACK TO SAVEPOINT s1`. ما الذي يبقى معلّقًا بانتظار التثبيت؟"
  options: ["لا شيء: أُغلقت المعاملة", "`UPDATE` الأولى، والمعاملة لا تزال مفتوحة", "جملتا `UPDATE` كلتاهما", "`UPDATE` الثانية فقط"]
  answer: 1
  explain: "لا تتراجع `ROLLBACK TO SAVEPOINT` إلا عمّا جاء بعد نقطة الحفظ و**لا تُغلق المعاملة**: تبقى `UPDATE` الأولى معلّقة وعليك أن تقرّر `COMMIT` أو `ROLLBACK`."
- q: "بعد `UPDATE enrolment SET final_mark = 10;` تنفّذ `CREATE INDEX ix_tmp ON student (town);` ثم `ROLLBACK;`. ما الدرجات المتبقية في قاعدة البيانات؟"
  options: ["الأصلية: يتراجع `ROLLBACK` عن `UPDATE`", "جميعها 10: ثبّتت جملة DDL المعاملة", "خطأ: لا يمكن إنشاء فهرس مع تغييرات معلّقة", "يعتمد ذلك على إعداد التثبيت التلقائي في العميل"]
  answer: 1
  explain: "`CREATE INDEX` هي DDL وتحمل `COMMIT` ضمنيًا. ثُبّتت `UPDATE` قبل إنشاء الفهرس ويأتي `ROLLBACK` متأخرًا جدًا. ولهذا لا تخلط أبدًا DDL وDML في المعاملة نفسها."
{{< /quiz >}}

---

{{< sesion n="5" h="1" tipo="t" >}}التزامن، والأقفال، والجمود، والقيود المؤجَّلة{{< /sesion >}}

## 8. التزامن والأقفال

في EduGest، تعمل في الوقت نفسه أمانة المعهد، والأساتذة الذين يُدخلون الدرجات، والمشرفون الذين يسجّلون الغيابات، ورئيس الدراسات الذي يشغّل التقارير. يطلب المعيار RA4.g منك **تحديد آثار سياسات القفل المختلفة**؛ ويطلب RA4.h **اتخاذ إجراءات للحفاظ على السلامة والاتساق**. ويُتعلَّم كلاهما بإحداث المشكلات عمدًا.

### 8.1 المشكلات الأربع للوصول المتزامن

| المشكلة | مما تتكوّن | مثال في EduGest |
|---|---|---|
| **القراءة القذرة** (dirty read) | تقرأ معاملةٌ تغييرًا **غير مثبَّت** من أخرى، يُتراجع عنه لاحقًا | تطبع بطاقة الدرجات 9 تعود لاحقًا إلى 7 |
| **القراءة غير القابلة للتكرار** (non-repeatable read) | يُعيد الاستعلام نفسه، داخل المعاملة نفسها، قيمًا مختلفة لأن معاملة أخرى ثبّتت تغييرًا | يحسب تقرير المتوسط مرتين ويحصل على نتيجتين |
| **القراءة الشبحية** (phantom read) | يُعيد استعلام مكرّر **صفوفًا جديدة** أدرجتها معاملة أخرى | يزداد عدد الطلاب المسجَّلين في منتصف تقرير |
| **التحديث المفقود** (lost update) | تقرأ جلستان القيمة نفسها، وتحسبان قيمة جديدة وتكتبانها: تكتب الثانية فوق الأولى | يرفع أستاذان درجة التسجيل نفسه ولا يبقى إلا تغيير واحد |

{{% curiosidad titulo="في Oracle، القراءة لا تُقفل" %}}
بفضل اتساق القراءة متعدّد النسخ، لا تحجب القراءات الكتابات ولا تحجب الكتابات القراءات في Oracle: يرى الاستعلام "لقطة" متّسقة للبيانات كما كانت لحظة بدئه.
{{% /curiosidad %}}

### 8.2 ما يتيحه Oracle: اتساق القراءة متعدّد النسخ

يحلّ Oracle هذه المشكلات بطريقة مختلفة عن أنظمة الإدارة الأخرى: بدلًا من حجب القارئ، **يعيد بناء النسخة التي تخصّه**. فلكل كتلة معدَّلة يحتفظ، في *tablespace* الخاص بـ *undo*، بالمعلومات اللازمة لإعادة إنتاج حالتها السابقة.

والنتيجتان هما أساس كل ما يلي:

> [!IMPORTANT]
> 1. **القرّاء لا يحجبون الكتّاب والكتّاب لا يحجبون القرّاء.** لا ينتظر `SELECT` أبدًا، ولا يُقفل أبدًا، ولا يرى أبدًا بيانات غير مثبَّتة.
> 2. **الكتّاب يحجب بعضهم بعضًا** على الصف نفسه: لا يمكن إلا لمعاملة واحدة أن تعدّل صفًا دون تثبيت.

بالإضافة إلى ذلك، يُضمن الاتساق على مستويين:

| المستوى | ما يراه الاستعلام | متى يُستخدم |
|---|---|---|
| **الجملة** | البيانات المثبَّتة لحظة بدء **الجملة** | دائمًا، افتراضيًا (`READ COMMITTED`) |
| **المعاملة** | البيانات المثبَّتة لحظة بدء **المعاملة** | مع `SET TRANSACTION READ ONLY` أو `ISOLATION LEVEL SERIALIZABLE` |

ولهذا يُعيد الاستعلام الذي يستغرق خمس دقائق نتيجة **متّسقة**، لا خليطًا من بيانات لحظات مختلفة.

### 8.3 مستويات العزل

يعرّف معيار SQL أربعة مستويات. ويطبّق Oracle اثنين منها، إضافة إلى وضع القراءة فقط:

| المستوى | القراءة القذرة | القراءة غير القابلة للتكرار | القراءة الشبحية | في Oracle؟ |
|---|---|---|---|---|
| `READ UNCOMMITTED` | ممكنة | ممكنة | ممكنة | **غير موجود**: لا يسمح Oracle أبدًا بالقراءات القذرة |
| `READ COMMITTED` | مستحيلة | ممكنة | ممكنة | **نعم، افتراضيًا** |
| `REPEATABLE READ` | مستحيلة | مستحيلة | ممكنة | غير موجود بهذا الشكل |
| `SERIALIZABLE` | مستحيلة | مستحيلة | مستحيلة | نعم |
| `READ ONLY` (Oracle) | مستحيلة | مستحيلة | مستحيلة | نعم، لكنه لا يسمح بالتعديلات |

```sql
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
-- ... statements ...
-- If another session committed a change to a row this transaction wants to modify:
-- ORA-08177: can't serialize access for this transaction
```

مع `SERIALIZABLE`، لا يجعلك Oracle تنتظر: بل **يفشل** ويجب على التطبيق إعادة محاولة المعاملة بأكملها. إنه ثمن العزل الأقصى، ولهذا لا يُستخدم إلا عندما يحتاج الحساب إلى لقطة مستقرة تمامًا.

> [!NOTE]
> لا يمنع أيّ مستوى عزل **التحديث المفقود** إذا كان التطبيق يقرأ، ويحسب خارج قاعدة البيانات، ويكتب قيمة مطلقة. يكتشفه `SERIALIZABLE` (`ORA-08177`)، لكن في `READ COMMITTED` —الوضع العادي— يجب أن تمنعه صراحةً (§8.5).

### 8.4 القفل التلقائي للصفوف

تكتسب كل جملة `INSERT` أو `UPDATE` أو `DELETE` أو `MERGE` تلقائيًا:

- **قفل صف حصريًا** (*TX row lock*) على كل صف تعدّله، يُحتفظ به **حتى `COMMIT` أو `ROLLBACK`**؛
- **قفل جدول مشتركًا** (وضع *row exclusive*)، لا يعيق جمل DML الأخرى لكنه **يمنع DDL** على ذلك الجدول ما دامت المعاملة حيّة.

**لا** يصعّد Oracle أقفال الصفوف إلى أقفال جداول، وليس لعدد الصفوف المقفلة حدّ عملي: فمعلومات القفل تُخزَّن في كتلة البيانات نفسها.

ما يحدث عندما تكتب جلستان في الصف نفسه:

| t | الجلسة A (أمانة المعهد) | الجلسة B (المشرف) |
|---|---|---|
| 1 | `UPDATE enrolment SET final_mark = final_mark + 1 WHERE enrolment_id = 10110;` | |
| 2 | | `SELECT final_mark FROM enrolment WHERE enrolment_id = 10110;` ← **7**، دون انتظار |
| 3 | | `UPDATE enrolment SET final_mark = final_mark + 2 WHERE enrolment_id = 10110;` ← **تبقى منتظرة** |
| 4 | `COMMIT;` | ← تُحرَّر، و**تعيد قراءة 8** وتكتب 8 + 2 = **10** |
| 5 | | `COMMIT;` |

لاحظ النقطة الجوهرية في الخطوة 4: عندما تُحرَّر B، **لا** تطبّق تغييرها على القيمة 7 التي رأتها سابقًا، بل **تقرأ القيمة الحالية من جديد**. ولهذا **لا تُضيّع** `SET final_mark = final_mark + 2` زيادة A: النتيجة 10، لا 9. تحقّق من ذلك في مختبر §7.2 باستخدام سيناريو **"Blocked session"**.

لمعرفة من يحجب من تحتاج إلى جلسة ثالثة بصلاحيات إدارية:

```sql
-- Blocked sessions and who is blocking them
SELECT sid, username, blocking_session, event, seconds_in_wait
FROM   v$session
WHERE  blocking_session IS NOT NULL;
```

| العرض | فيمَ يُستخدم |
|---|---|
| `V$SESSION` | العمود `blocking_session` والحدث `enq: TX - row lock contention` |
| `V$LOCK` | الأقفال الممنوحة (`LMODE`) والمطلوبة (`REQUEST`)؛ النوع `TX` للمعاملات و`TM` للجداول |
| `DBA_BLOCKERS` / `DBA_WAITERS` | قائمة مباشرة بالجلسات الحاجبة والمحجوبة |
| `V$TRANSACTION` | المعاملات النشطة ومساحة *undo* التي تستخدمها |

### 8.5 القفل المتشائم: `SELECT … FOR UPDATE`

إذا احتاج التطبيق إلى قراءة قيمة **بنيّة تعديلها**، يمكنه إقفالها لحظة القراءة. هذا هو **القفل المتشائم** (pessimistic locking): تفترض أنه سيحدث تعارض وتمنعه.

```sql
-- Locks the rows it returns, as if it had modified them
SELECT final_mark FROM enrolment WHERE enrolment_id = 10110 FOR UPDATE;
-- ... the application calculates ...
UPDATE enrolment SET final_mark = 8 WHERE enrolment_id = 10110;
COMMIT;                                   -- the lock is released here
```

| الصيغة | السلوك إذا كان الصف مقفلًا مسبقًا |
|---|---|
| `FOR UPDATE` | **تنتظر** إلى أجل غير محدّد |
| `FOR UPDATE NOWAIT` | تفشل فورًا: `ORA-00054: resource busy and acquire with NOWAIT specified or timeout expired` |
| `FOR UPDATE WAIT 5` | تنتظر 5 ثوانٍ ثم تفشل: `ORA-30006: resource busy; acquire with WAIT timeout expired` |
| `FOR UPDATE SKIP LOCKED` | **تتخطّى** الصفوف المقفلة وتُعيد الباقي: نمط طابور العمل |
| `FOR UPDATE OF m.final_mark` | في استعلام بعدة جداول، تُقفل فقط صفوف جدول ذلك العمود |

> [!TIP]
> في تطبيق تفاعلي، يكون `FOR UPDATE` المجرّد خطأً في أغلب الأحيان: فهو يترك نافذة معلّقة تُقفل الصفوف. استخدم `NOWAIT` أو `WAIT n` واعرض على الشخص رسالة مفهومة ("مستخدم آخر يحرّر هذه الدرجة، حاول مجددًا بعد بضع ثوانٍ") بدلًا من شاشة متجمّدة.

### 8.6 القفل المتفائل: عمود الإصدار

لا يُقفل **القفل المتفائل** (optimistic locking) شيئًا: يفترض أن التعارضات نادرة ويكتفي بـ**اكتشافها** عند الكتابة. وهي الاستراتيجية التي تستخدمها جميع تطبيقات الويب تقريبًا، لأنها لا تُبقي المعاملات مفتوحة بين الطلبات.

```sql
-- A version column is added to the table
ALTER TABLE enrolment ADD (version NUMBER(10) DEFAULT 0 NOT NULL);
```

1. **يقرأ** التطبيق القيمة وإصدارها: `final_mark = 7`، `version = 3`.
2. يحرّر الشخص النموذج ويرسله (قد تمرّ دقائق؛ ولا توجد معاملة مفتوحة).
3. **يكتب** التطبيق **مع التحقق من الإصدار**:

```sql
UPDATE enrolment
SET    final_mark = 8,
       version    = version + 1
WHERE  enrolment_id = 10110
AND    version = 3;
```

- إذا أعادت **صفًا واحدًا**، فلم يلمس أحد آخر القيمة: `COMMIT`.
- إذا أعادت **0 صفوف**، فقد عدّلها شخص آخر بين القراءة والكتابة. لا يكتب التطبيق فوق شيء: يحذّر المستخدم، ويقرأ من جديد، ويعرض إعادة المحاولة.

```sql
-- Variant without a new column: check the value that was read
UPDATE enrolment SET final_mark = 8
WHERE  enrolment_id = 10110 AND final_mark = 7;   -- 0 rows = conflict
```

| الاستراتيجية | متى تكون مناسبة | العيب |
|---|---|---|
| **المتشائمة** (`FOR UPDATE`) | تعارض محتمل، وتحرير قصير، وعمليات حرجة (حجز آخر مقعد) | تحجب الجلسات الأخرى؛ ولا تعمل عبر طلبات الويب |
| **المتفائلة** (الإصدار) | تعارض غير محتمل، وتحرير طويل، وتطبيقات الويب والجوّال | يضيع عمل المستخدم الثاني ويجب تكراره |
| **الحساب داخل نظام الإدارة** (`SET x = x + 1`) | كلما أمكن التعبير عن القيمة الجديدة بدلالة السابقة | غير صالحة إذا احتاج الحساب إلى منطق خارجي |

> [!IMPORTANT]
> الخيار الثالث هو الأرخص والأكثر نسيانًا. فـ `UPDATE group_places SET free_places = free_places - 1 WHERE group_code = '1DAM' AND free_places > 0` تحلّ القفل والحساب والتحقق دفعة واحدة: إذا أعادت 0 صفوف، فلم تتبقَّ مقاعد. وكلما استطعت، **دع قاعدة البيانات تقرأ القيمة التي ستعدّلها**.

{{< quiz >}}
- q: "تنفّذ الجلسة A جملة `UPDATE` على التسجيل 10110 ولا تثبّت. ماذا يحدث إذا نفّذت الجلسة B `SELECT final_mark FROM enrolment WHERE enrolment_id = 10110;`؟"
  options: ["تنتظر حتى تثبّت A", "تُعيد القيمة الجديدة لـ A", "تُعيد آخر قيمة مثبَّتة، دون انتظار", "الخطأ ORA-00054"]
  answer: 2
  explain: "يعيد اتساق القراءة متعدّد النسخ بناء آخر نسخة مثبَّتة لـ B باستخدام معلومات *undo*. القرّاء لا ينتظرون ولا يرون أبدًا بيانات غير مثبَّتة؛ والانتظار أو قراءة القيمة الجديدة هو سلوك نظام إدارة يستخدم أقفال القراءة."
- q: "يقرأ أستاذان `final_mark = 7` ويكتبان، أحدهما `SET final_mark = 8` والآخر `SET final_mark = 9`، ويثبّت كلاهما. ما المشكلة التي حدثت؟"
  options: ["القراءة القذرة", "القراءة الشبحية", "التحديث المفقود", "الجمود"]
  answer: 2
  explain: "إنه **تحديث مفقود**: تكتب `UPDATE` الثانية فوق الأولى لأنها حسبت القيمة الجديدة من قراءة أصبحت قديمة. ولا يمنعه أيّ مستوى عزل في Oracle في `READ COMMITTED`: يجب استخدام `FOR UPDATE`، أو عمود إصدار، أو التعبير عن الحساب داخل `UPDATE`."
{{< /quiz >}}

---

## 9. الجمود (Deadlocks)

### 9.1 ما هو الجمود

يحدث **الجمود** (deadlock) عندما تنتظر معاملتان إحداهما الأخرى ولا تستطيع أيّ منهما التقدّم. كل منهما تحوز ما تحتاجه الأخرى.

| t | الجلسة A | الجلسة B |
|---|---|---|
| 1 | `UPDATE enrolment SET final_mark = final_mark + 1 WHERE enrolment_id = 10110;` | |
| 2 | | `UPDATE enrolment SET final_mark = final_mark + 1 WHERE enrolment_id = 10109;` |
| 3 | `UPDATE ... WHERE enrolment_id = 10109;` ← **تنتظر B** | |
| 4 | | `UPDATE ... WHERE enrolment_id = 10110;` ← تنتظر A: **دورة** |
| 5 | `ORA-00060: deadlock detected while waiting for resource` | تستمر في الانتظار |

```mermaid
flowchart LR
    A[الجلسة A<br/>تحوز 10110] -->|تنتظر 10109| B[الجلسة B<br/>تحوز 10109]
    B -->|تنتظر 10110| A
```

على عكس الانتظار العادي، **لا يُحلّ الجمود من تلقاء نفسه مع مرور الوقت**. ولهذا يكتشفه Oracle تلقائيًا (خلال بضع ثوانٍ) ويكسره.

### 9.2 ماذا يفعل Oracle بالضبط

> [!IMPORTANT]
> يتراجع Oracle عن **الجملة** لإحدى الجلستين، **لا عن معاملتها بأكملها**. تتلقى الجلسة المختارة `ORA-00060`، وتبقى معاملتها مفتوحة و**تحتفظ بالأقفال التي اكتسبتها مسبقًا**. أمّا الجلسة الأخرى **فتستمر في الانتظار** حتى تنفّذ الأولى `COMMIT` أو `ROLLBACK`.

ولهذا نتيجة عملية مهمة جدًا: **تلقّي `ORA-00060` لا يتركك في حالة نظيفة**. إذا تجاهل التطبيق الخطأ وتابع، فقد يثبّت نصف عملية. والطريقة الصحيحة لمعالجته هي:

1. التقاط الخطأ.
2. `ROLLBACK` للمعاملة بأكملها (وهذا يحرّر الجلسة الأخرى).
3. إعادة محاولة العملية من البداية، مرة أو مرتين، بعد انتظار قصير.
4. إذا فشلت مجددًا، الإبلاغ عنها وتسجيل الحادثة.

يكتب Oracle أيضًا **ملف تتبّع** (trace file) في دليل التشخيص يحتوي على مخطط الانتظار والجمل المعنية والصفوف المتعارضة. وهو المصدر الأول الذي يجب فحصه عندما يتكرّر الجمود في بيئة الإنتاج.

### 9.3 كيف تمنعه

| الإجراء | لماذا ينجح |
|---|---|
| **الوصول إلى الموارد بالترتيب نفسه** في كل التطبيق | إذا أقفلت جميع المعاملات 10109 أولًا ثم 10110، فلا يمكن أن تتشكّل دورة |
| **معاملات قصيرة** | وقت أقل في حيازة الأقفال يعني فرصة أقل للتقاطع |
| تجميع التعديلات في **جملة واحدة** | الجملة التي يغطي `WHERE` فيها جميع الصفوف تكتسب الأقفال دفعة واحدة |
| **فهرسة المفاتيح الأجنبية** (UD05) | بدون فهرس، يُقفل حذف صف أب الجدول الابن بأكمله ويضاعف التعارضات |
| تجنّب التفاعل البشري داخل المعاملة | النموذج المفتوح قفل مفتوح |
| استخدام `NOWAIT` أو `WAIT n` حيث لا يكون الانتظار مقبولًا | تفشل بسرعة وبطريقة مضبوطة بدلًا من تراكم الانتظارات |

> [!TIP]
> للتحقق من الإجراء الأول، أعد سيناريو المختبر جاعلًا **كلتا الجلستين تعدّلان 10110 أولًا ثم 10109**. يختفي الجمود: تنتظر الجلسة الثانية ببساطة. وهذا يبيّن أن الجمود ليس في الغالب مشكلة في نظام الإدارة، بل مشكلة في **الترتيب** الذي يلمس به التطبيق البيانات.

> [!WARNING]
> **لا تخلط بين الانتظار والجمود.** الجلسة "المعلّقة" منذ دقيقة تنتظر في الغالب قفلًا تركه أحدهم مفتوحًا دون تثبيت (زميل ذهب لتناول الغداء مع `COMMIT` معلّق، أو أداة رسومية فيها خلية نصف محرَّرة). هذا ليس `ORA-00060`: تشخّصه بـ `V$SESSION.blocking_session` وتحلّه بتثبيت المعاملة الأخرى أو التراجع عنها.

أعد سيناريو **"Deadlock (ORA-00060)"** في [مختبر المعاملات](/ud07-dml-transacciones/ud07-teoria) (§7.2) واقرأ السجلّ الزمني خطوة بخطوة: لاحظ أنه بعد الخطأ **لا تزال الجلسة B تنتظر** ولا تتقدّم إلا عندما تنفّذ A ‏`ROLLBACK`.

---

## 10. السلامة المرجعية والقيود المؤجَّلة

يلتقي المعيار RA6.f (*طُبّقت قواعد السلامة*) والمعيار RA4.h (*الحفاظ على السلامة والاتساق*) في هذا القسم: فالقيود التي عرّفناها في UD05 تعمل **أثناء** تعديلات هذه الوحدة.

### 10.1 متى يتحقق Oracle من قيد

افتراضيًا، تكون القيود **`NOT DEFERRABLE`**: يتحقق منها Oracle **في نهاية كل جملة**. وإذا خالفتها الجملة، يتراجع عن الجملة بأكملها (ذرّية الجملة) وتستمر المعاملة.

| متى يُتحقَّق منه | التعريف | إذا فشل |
|---|---|---|
| في نهاية كل جملة | `NOT DEFERRABLE` (افتراضي) | تفشل **الجملة**؛ وتبقى المعاملة مفتوحة |
| عند `COMMIT` | `DEFERRABLE INITIALLY DEFERRED` | يفشل `COMMIT` ويُتراجع عن **المعاملة بأكملها** |
| قابل للضبط لكل معاملة | `DEFERRABLE INITIALLY IMMEDIATE` | بحسب ما ضُبط بـ `SET CONSTRAINTS` |

### 10.2 متى تكون القيود المؤجَّلة ضرورية

**الحالة 1 · المراجع الدائرية.** في EduGest، يشير `DEPARTMENT.HEAD_ID` إلى `TEACHER` ويشير `TEACHER.DEPARTMENT_ID` إلى `DEPARTMENT`. ولإضافة قسم جديد مع رئيسه باستخدام قيود فورية، عليك القيام بذلك على ثلاث خطوات:

```sql
-- With immediate constraints: the department has to be inserted without a head
INSERT INTO department (department_id, name) VALUES (6, 'Comercio y Marketing');
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, department_id)
VALUES (113, '48777111K', 'Irene', 'Mas Gomis', 'imas@edugest.es', 6);
UPDATE department SET head_id = 113 WHERE department_id = 6;
COMMIT;
```

ينجح ذلك لأن `HEAD_ID` يسمح بالقيم الفارغة. ولو كان إلزاميًا، **لما وُجد ترتيب صالح** ولكانت القيود المؤجَّلة هي الحل الوحيد:

```sql
ALTER TABLE department DROP CONSTRAINT fk_department_head;
ALTER TABLE department ADD CONSTRAINT fk_department_head
    FOREIGN KEY (head_id) REFERENCES teacher (teacher_id)
    DEFERRABLE INITIALLY DEFERRED;

-- Now the order does not matter: the check is done at COMMIT
INSERT INTO department (department_id, name, head_id)
VALUES (7, 'Imagen y Sonido', 114);                       -- teacher 114 does not exist yet
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, department_id)
VALUES (114, '48777222L', 'Óscar', 'Prats Bou', 'oprats@edugest.es', 7);
COMMIT;                                                   -- all correct
```

**الحالة 2 · التحميل الجماعي.** عند تحميل ملف يحتوي على آباء وأبناء مختلطين، يُغني تأجيل المفاتيح الأجنبية عن ترتيبه أولًا ويسرّع التحميل.

**الحالة 3 · إعادة إسناد المفاتيح.** عند إعادة ترقيم المعرّفات (`UPDATE` على أب وعلى أبنائه)، يسمح التأجيل بأن تكون قاعدة البيانات غير متسقة مؤقتًا **داخل** المعاملة، وليس خارجها أبدًا.

### 10.3 `SET CONSTRAINTS`

يتصرّف القيد `DEFERRABLE INITIALLY IMMEDIATE` كقيد عادي، لكن يمكن تأجيله عند الحاجة:

```sql
SET CONSTRAINTS fk_enrolment_module DEFERRED;
SET CONSTRAINTS ALL DEFERRED;                       -- all the deferrable ones in the transaction
SET CONSTRAINTS fk_enrolment_module IMMEDIATE;      -- checks what has been done so far
ALTER SESSION SET CONSTRAINTS = DEFERRED;           -- for the whole session
```

تُعدّ `SET CONSTRAINTS ... IMMEDIATE` مفيدة جدًا في منتصف سكربت: فهي تتحقق عند تلك النقطة، وإذا كان هناك خطأ تعرفه قبل المتابعة، بدلًا من اكتشافه في النهاية.

### 10.4 ماذا يحدث إذا فشل التحقق المؤجَّل

```sql
INSERT INTO enrolment (student_id, module_id, academic_year)
VALUES (1001, 999, '2026-27');      -- module 999 does not exist, but the FK is deferred
-- 1 row created  (no error!)
COMMIT;
-- ORA-02091: transaction rolled back
-- ORA-02291: integrity constraint (EDUGEST.FK_ENROLMENT_MODULE) violated - parent key not found
```

> [!CAUTION]
> لاحظ الفرق: القيد الفوري يتراجع عن **الجملة** ويسمح لك بالمتابعة؛ أمّا القيد المؤجَّل الذي يفشل عند `COMMIT` فيتراجع عن **المعاملة بأكملها** (`ORA-02091`). فإذا كان سكربتك يحمّل منذ أربع ساعات، يضيع كل شيء. ولهذا، عندما تؤجّل القيود، يجب أن تنفّذ `SET CONSTRAINTS ALL IMMEDIATE` في نقاط وسيطة لاكتشاف المشكلة في أبكر وقت ممكن.

### 10.5 إجراءات أخرى للحفاظ على السلامة

| الإجراء | أين يُطبَّق | مثال في EduGest |
|---|---|---|
| القيود التصريحية | في المخطط (UD05) | `UQ_ENROLMENT`، `CK_ENROLMENT_MARK`، المفاتيح الأجنبية |
| المعاملات | في السكربت أو التطبيق | التسجيل + تعديل المقاعد |
| قواعد لا يستطيع `CHECK` التعبير عنها | المشغّلات (UD08) | "لا يمكن أن يكون للأستاذ أكثر من 20 ساعة أسبوعية" |
| التحقق من المدخلات | في التطبيق | صيغة رقم الطالب قبل وصوله إلى قاعدة البيانات |
| أقل امتياز | DCL (UD05) | لا يستطيع الأساتذة إلا تحديث `final_mark` |
| فحوص دورية | سكربتات التدقيق (§11) | البحث عن غيابات بلا تسجيل، ودرجات خارج النطاق |

> [!NOTE]
> يستخدم قيد `PRIMARY KEY` أو `UNIQUE` من نوع `DEFERRABLE` فهرسًا **غير فريد** (إذ يجب أن يسمح بالتكرارات المؤقتة داخل المعاملة). وقد يغيّر هذا خطط تنفيذ بعض الاستعلامات، لذا ليس من الجيد تعريف كل القيود قابلة للتأجيل "احتياطًا": افعل ذلك فقط حيث يتطلبه التصميم.

---

## 11. سكربتات الصيانة

يطلب المعيار RA4.d منك **تصميم سكربتات من الجمل لتنفيذ مهام معقّدة**. وسكربت الصيانة هو ملف `.sql` يشغّله شخص على خادم حقيقي: يجب أن يكون من الممكن **قراءته ومراجعته وتكراره وتدقيقه**.

### 11.1 بنية سكربت مهني

```sql
-- =====================================================================
-- Script   : justify_strike_absences.sql
-- Author   : Lorena L. Resusta
-- Date     : 2027-05-10
-- Env.     : FREEPDB1 · EDUGEST schema
-- Purpose  : Justify the absences of 12/03/2026 (transport strike)
-- Reversal : ROLLBACK before the final COMMIT; afterwards, restore from
--            BAK_ABSENCE_20270510 with the script undo_strike_absences.sql
-- Expected rows: 1 (according to the prior check of 09/05/2027)
-- =====================================================================

WHENEVER SQLERROR EXIT SQL.SQLCODE ROLLBACK   -- any error aborts and rolls back
SET ECHO ON FEEDBACK ON TIMING ON
SPOOL justify_strike_absences.log

-- 0. Where am I? (recorded in the log)
SELECT sys_context('USERENV','DB_NAME') AS db, user AS schema_name, SYSDATE FROM dual;

-- 1. Backup of the affected rows  (DDL: BEFORE the transaction)
CREATE TABLE bak_absence_20270510 AS
SELECT * FROM absence WHERE absence_date = DATE '2026-03-12';

-- 2. Prior check: the rows that are going to be modified
SELECT absence_id, enrolment_id, absence_date, hours, justified
FROM   absence
WHERE  absence_date = DATE '2026-03-12' AND justified = 'N';

-- 3. Transaction
SAVEPOINT before_justifying;

UPDATE absence
SET    justified = 'S'
WHERE  absence_date = DATE '2026-03-12'
AND    justified = 'N';

-- 4. Check afterwards: none should be left unjustified
SELECT COUNT(*) AS pending
FROM   absence
WHERE  absence_date = DATE '2026-03-12' AND justified = 'N';   -- must be 0

-- 5. Record of what was done
INSERT INTO maintenance_log (script_name, row_count, notes)
VALUES ('justify_strike_absences.sql', SQL%ROWCOUNT,
        'Transport strike of 12/03/2026');

-- 6. Commit
COMMIT;

SPOOL OFF
```

| العنصر | فيمَ يُستخدم |
|---|---|
| ترويسة بالمؤلف والتاريخ والبيئة والغرض | لكي يعرف من يقرؤه في 2029 ماذا يفعل ومن المسؤول عنه |
| `WHENEVER SQLERROR EXIT ... ROLLBACK` | لكي **يوقف** الخطأ السكربت ولا يترك شيئًا نصف منجز |
| `SPOOL` | للاحتفاظ بسجلّ لكل ما نُفّذ ونتائجه: إنه الدليل على التدخّل |
| نسخة مسبقة بـ CTAS | للتمكّن من العودة بعد `COMMIT` |
| `SELECT` للتحقق المسبق | للتأكد من الصفوف قبل لمسها |
| `SAVEPOINT` | للتمكّن من العودة خطوة واحدة دون فقدان الباقي |
| `SELECT` للتحقق اللاحق | لتأكيد أن النتيجة هي المتوقعة |
| تسجيل في جدول تدقيق | لمعرفة ما نُفّذ، ومتى، وبأي نتيجة |
| `COMMIT` **في النهاية ومرة واحدة فقط** | لكي يكون السكربت بأكمله وحدة عمل واحدة |

```sql
-- Audit table for maintenance scripts
CREATE TABLE maintenance_log (
    log_id         NUMBER(8) GENERATED BY DEFAULT ON NULL AS IDENTITY
                   CONSTRAINT pk_maintenance_log PRIMARY KEY,
    script_name    VARCHAR2(80) CONSTRAINT nn_log_script NOT NULL,
    executed_at    TIMESTAMP DEFAULT SYSTIMESTAMP CONSTRAINT nn_log_date NOT NULL,
    username       VARCHAR2(30)  DEFAULT USER CONSTRAINT nn_log_user NOT NULL,
    row_count      NUMBER(8),
    notes          VARCHAR2(400)
);
```

> [!WARNING]
> جملة `CREATE TABLE` في الخطوة 1 هي **DDL**: تحمل `COMMIT` ضمنيًا. ولهذا تأتي **قبل** المعاملة وليس في منتصفها أبدًا. ولو وضعتها بين `UPDATE` و`COMMIT`، لثبّتّ `UPDATE` دون قصد ولما استطاعت `WHENEVER SQLERROR ... ROLLBACK` التراجع عنها.

### 11.2 عدم التأثّر بالتكرار (Idempotence)

يكون السكربت **غير متأثر بالتكرار** (idempotent) إذا أنتج تشغيله مرتين النتيجة نفسها لتشغيله مرة واحدة. وهي خاصية قيّمة للغاية: تسمح لك بإعادة تشغيل عملية متقطّعة دون خوف.

| كيف تحقّقها | مثال |
|---|---|
| شرط لا يعود متحقّقًا بعد المرور الأول | `WHERE justified = 'N'`: في المرة الثانية يؤثر في 0 صفوف |
| `MERGE` بدلًا من `INSERT` | تحدّث الموجود وتضيف الناقص (§5.4) |
| `INSERT … WHERE NOT EXISTS` | لا تكرّر الصفوف المُدرجة مسبقًا |
| مفتاح أساسي يمنع التكرار | يفشل `MARK_HISTORY` بـ `ORA-00001` في الأرشفة الثانية |
| فحص حارس في البداية | إذا كانت تسجيلات 2026-27 موجودة مسبقًا، يتوقف السكربت |

```sql
-- Guard: stop the script if it has already been run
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

### 11.3 كيف تختبر سكربتًا قبل تشغيله في بيئة الإنتاج

- [ ] شغّله في **بيئة اختبار** مع نسخة حديثة من البيانات الحقيقية.
- [ ] سجّل عدد الصفوف المتأثرة لـ**كل** جملة وقارنه بما توقعته.
- [ ] شغّله **مرتين** للتحقق من عدم التأثّر بالتكرار.
- [ ] تسبّب في خطأ في المنتصف (بإعادة تسمية جدول، مثلًا) وتحقّق من أنه **لا يبقى أي تغيير** مطبَّقًا.
- [ ] تحقّق من وجود سكربت التراجع ومن أنه يعمل.
- [ ] تحقّق من عدم وجود DDL داخل المعاملة.
- [ ] شغّله في بيئة الإنتاج مع تفعيل `SPOOL`، وأرشِف ملف `.log` مع السكربت.

> [!TIP]
> في UD08 ستصبح هذه السكربتات **إجراءات مخزّنة** مع `EXCEPTION ... WHEN OTHERS THEN ROLLBACK` ومعاملات (parameters) ومعالجة للأخطاء. والفرق العملي كبير: السكربت يشغّله شخص من حاسوبه؛ أمّا الإجراء فيمكن أن يستدعيه التطبيق، أو مهمة مجدولة، أو مشغّل، دائمًا بالسلوك نفسه.

---

{{< tarjetas titulo="راجع مصطلحات UD07" >}}
- t: "المعاملة (Transaction)"
  d: "سلسلة من العمليات تُنفَّذ كوحدة واحدة: كلّها أو لا شيء."
- t: "COMMIT"
  d: "تثبّت تغييرات المعاملة وتجعلها دائمة."
- t: "ROLLBACK"
  d: "تتراجع عن جميع التغييرات غير المثبَّتة في المعاملة."
- t: "SAVEPOINT"
  d: "نقطة وسيطة يمكنك العودة إليها دون التراجع عن المعاملة بأكملها."
- t: "القفل (Lock)"
  d: "حجز صف بحيث لا تستطيع جلسة أخرى تعديله في الوقت نفسه."
- t: "الجمود (Deadlock)"
  d: "جلستان تنتظر كلٌّ منهما الأخرى: يُلغي نظام الإدارة إحداهما."
{{< /tarjetas >}}

## 12. الأخطاء الشائعة

| العَرَض | السبب | الحل |
|---|---|---|
| "عدّلت صفوفًا أكثر ممّا أردت" | `UPDATE` أو `DELETE` بدون `WHERE` أو مع `WHERE` واسع جدًا | `ROLLBACK` فوري. ومن الآن فصاعدًا، `SELECT` بنفس `WHERE` أولًا (§1.3) |
| جلسة أخرى لا ترى تغييراتي | `COMMIT` مفقود | `COMMIT` بعد التحقق من النتيجة |
| "`ROLLBACK` لا يتراجع عن شيء" | التثبيت التلقائي مفعّل، أو توجد جملة DDL بينهما | أوقف التثبيت التلقائي (§1.4) وأخرج DDL من المعاملة |
| الجملة معلّقة دون خطأ | تنتظر قفل صف تحوزه جلسة أخرى غير مثبَّتة | `SELECT sid, blocking_session, event FROM v$session WHERE blocking_session IS NOT NULL` واطلب من الجلسة الأخرى التثبيت |
| `ORA-00060: deadlock detected while waiting for resource` | جلستان تنتظر كلٌّ منهما الأخرى بترتيب متقاطع | `ROLLBACK`، وأعد المحاولة وراجع **ترتيب** الوصول إلى البيانات (§9.3) |
| `ORA-00054` / `ORA-30006` | `NOWAIT` أو `WAIT n` على صف مقفل | أعد المحاولة لاحقًا؛ إنه السلوك المقصود |
| `ORA-02291: parent key not found` | مفتاح أجنبي يشير إلى صف غير موجود | أدرج الصف الأب أولًا، أو صحّح القيمة |
| `ORA-02292: child record found` | حذف أو تعديل أب له صفوف أبناء | احذف الأبناء أو أعد إسنادهم أولًا، أو عرّف `ON DELETE CASCADE` إن كان ذلك منطقيًا |
| `ORA-02266` عند الاقتطاع | توجد مفاتيح أجنبية مفعّلة تشير إلى الجدول | اقتطع الجداول الأبناء أولًا |
| `ORA-30926: unable to get a stable set of rows in the source tables` | لمصدر `MERGE` عدة صفوف لكل صف هدف | أزل التكرار من المصدر بـ `GROUP BY` أو ارفض الملف |
| `ORA-01555: snapshot too old` | استعلام طويل بينما توجد كتابة كثيفة | قصّر الاستعلام؛ لا تنفّذ `COMMIT` داخل حلقة تقرأ (§7.5) |
| `ORA-02091` + `ORA-02291` عند `COMMIT` | خُولف قيد مؤجَّل | تُرُوجع عن المعاملة بأكملها: صحّح البيانات واستخدم `SET CONSTRAINTS ... IMMEDIATE` في نقاط وسيطة |
| "ضاع تغيير أجراه زميل" | تحديث مفقود | قفل متشائم، أو عمود إصدار، أو الحساب داخل `UPDATE` (§8.6) |

---

## 13. الممارسات الجيدة

- **اكتب دائمًا `SELECT` قبل `UPDATE` أو `DELETE`**، بالشرط نفسه، وقارن عدد الصفوف.
- **لا تكتب أبدًا `UPDATE` أو `DELETE` بدون `WHERE`** إلا إذا أردت التأثير في الجدول بأكمله؛ وإذا أردت ذلك فعلًا، فاتركه معلَّقًا عليه ومبرَّرًا.
- **اذكر الأعمدة دائمًا** في جمل `INSERT`، رغم أن SQL تسمح بحذفها.
- **أوقف التثبيت التلقائي** وثبّت صراحةً، بعد التحقق من النتيجة.
- **معاملة واحدة = وحدة عمل منطقية واحدة.** لا جملة واحدة لكل معاملة، ولا سكربت كامل بلا نقاط تحقق.
- **معاملات قصيرة بلا تفاعل بشري.** إذا كان عليك انتظار شخص، فاستخدم القفل المتفائل.
- **لا تخلط أبدًا DDL وDML** في المعاملة نفسها: فـ DDL تثبّت دون تحذير.
- **ادخل دائمًا إلى الجداول والصفوف بالترتيب نفسه** في كل التطبيق: إنها أفضل وقاية من الجمود.
- **دع قاعدة البيانات تقرأ القيمة التي ستعدّلها** (`SET x = x - 1`) بدلًا من حسابها في الخارج.
- **انسخ قبل التعديل** (`CREATE TABLE bak_... AS SELECT ...`) واحتفظ بالنسخة حتى تتحقق من النتيجة.
- **سكربتات ذات إصدارات، مع ترويسة و`SPOOL` وتحققات وعدم تأثّر بالتكرار.** لا تغييرات يدوية في الشبكة للمهام المتكرّرة.
- **لا تحذف معلومات ذات قيمة إدارية**: استخدم الحذف المنطقي واحتفظ بالسجلّ.
- **سجّل ما تفعله** في جدول تدقيق: التاريخ، والمستخدم، والسكربت، والصفوف المتأثرة.

---

## 14. الملخّص

| الفكرة الأساسية | التفاصيل |
|---|---|
| DML تعدّل المحتوى | `INSERT` و`UPDATE` و`DELETE` و`MERGE`. وTCL تقرّر متى يصبح دائمًا |
| الشرط هو ما يهمّ | `SELECT` بنفس `WHERE` أولًا؛ وبدون `WHERE` يتأثر الجدول بأكمله |
| `INSERT` | قائمة الأعمدة إلزامية في الشيفرة المهنية؛ `DEFAULT` ≠ `NULL`؛ `INSERT ALL` لعدة صفوف؛ `RETURNING … INTO` للمفتاح المولَّد |
| `UPDATE` | عدة أعمدة دفعة واحدة؛ تعبيرات على القيمة السابقة؛ استعلامات فرعية في `SET` وفي `WHERE`. **ليس** لدى Oracle ‏`ON UPDATE CASCADE` |
| `DELETE` مقابل `TRUNCATE` | `DELETE` هي DML، وتقبل `WHERE` ويمكن التراجع عنها؛ `TRUNCATE` هي DDL، تُفرغ كل شيء و**لا يمكن** التراجع عنها |
| التتالي | `ON DELETE CASCADE` تحذف صفوفًا لا يُظهرها العدّاد؛ استعلم من `USER_CONSTRAINTS` قبل حذف أب |
| الاستعلامات إلى الجداول | `INSERT … SELECT` تحمّل جدولًا موجودًا؛ وCTAS تنشئه (لكنها لا تنسخ القيود) |
| `MERGE` | *Upsert* في جملة واحدة؛ مع `WHERE` في `UPDATE` تصبح غير متأثرة بالتكرار؛ و`ORA-30926` يحذّر من المصادر المكرّرة |
| المعاملة | وحدة عمل منطقية بخصائص **ACID**. في Oracle تبدأ بأول DML وتنتهي بـ `COMMIT` أو `ROLLBACK` أو **أي DDL** |
| ذرّية الجملة | الجملة التي تفشل يُتراجع عنها وحدها؛ وتبقى المعاملة مفتوحة. تحقّق من الأخطاء قبل التثبيت |
| `SAVEPOINT` | تراجع جزئي؛ يحتفظ بالأقفال السابقة ولا يُغلق المعاملة |
| اتساق القراءة | متعدّد النسخ: القرّاء لا يحجبون الكتّاب ولا يرون بيانات غير مثبَّتة. `READ COMMITTED` افتراضيًا؛ و`SERIALIZABLE` و`READ ONLY` متاحان |
| الأقفال | أقفال صفوف حصرية، حتى `COMMIT`. ‏`FOR UPDATE [NOWAIT \| WAIT n \| SKIP LOCKED]` للقفل المتشائم؛ وعمود إصدار للقفل المتفائل |
| الجمود | `ORA-00060`: يتراجع Oracle عن **جملة واحدة**، لا عن المعاملة. ويُمنع بترتيب الوصول وتقصير المعاملات |
| القيود المؤجَّلة | `DEFERRABLE INITIALLY DEFERRED` تتحقق عند `COMMIT`؛ وإذا فشلت يُتراجع عن المعاملة **بأكملها** (`ORA-02091`) |
| السكربتات | ترويسة، ونسخة مسبقة، وتحققات، و`SAVEPOINT`، و`COMMIT` واحد، و`SPOOL`، وعدم تأثّر بالتكرار |

---

## 15. التقييم الذاتي

{{< quiz >}}
- q: "ما الفحص الذي يجب أن يسبق **دائمًا** جملة `DELETE` على قاعدة بيانات حقيقية؟"
  options: ["عدّ الصفوف في الجدول", "تشغيل `SELECT` بنفس `WHERE` والتحقق من الصفوف", "تشغيل `COMMIT` لتثبيت الحالة", "إنشاء فهرس على عمود `WHERE`"]
  answer: 1
  explain: "يُظهر `SELECT` بالشرط نفسه بالضبط الصفوف التي ستُحذف. أمّا تشغيل `COMMIT` مسبقًا فهو عكس ما تريده تمامًا: إذ يغلق الباب أمام `ROLLBACK`."
- q: "`INSERT INTO enrolment (student_id, module_id, academic_year, enrolment_date) VALUES (1001, 2, '2026-27', NULL);` على مخطط EduGest…"
  options: ["تخزّن تاريخ اليوم بسبب `DEFAULT SYSDATE`", "تفشل بـ ORA-01400 لأن العمود `NOT NULL`", "تخزّن `NULL` في التاريخ", "تفشل بـ ORA-00947"]
  answer: 1
  explain: "لا تُطبَّق `DEFAULT` إلا إذا **حُذف العمود**. وعندما تكتب `NULL` صراحةً، يحاول Oracle تخزين القيمة الفارغة ويرفضها القيد `NN_ENROLMENT_DATE`. ولطلب القيمة الافتراضية تكتب الكلمة `DEFAULT` أو تحذف العمود."
- q: "تريد زيادة ساعات أربع وحدات بنسبة 5%. أي جملة صحيحة وآمنة؟"
  options: ["`UPDATE module SET hours = hours * 1.05;`", "`UPDATE module SET hours = ROUND(hours * 1.05) WHERE programme_code = 'DAW' AND course_year = 2;`", "`UPDATE module SET hours = hours + 5;`", "`MERGE INTO module USING module ...`"]
  answer: 1
  explain: "يستخدم التعبير القيمة السابقة لكل صف، ويقرّبها (فالعمود `NUMBER(3)`) و**له `WHERE`**. أمّا الخيار الأول فسيعدّل الوحدات الـ24 كلها، والثالث سيضيف 5 ساعات، لا 5%."
- q: "ما الفرق بين `DELETE FROM absence;` و`TRUNCATE TABLE absence;`؟"
  options: ["لا فرق: كلتاهما تُفرغان الجدول", "`DELETE` هي DML ويمكن التراجع عنها بـ `ROLLBACK`؛ و`TRUNCATE` هي DDL، تثبّت ولا يمكن التراجع عنها", "`TRUNCATE` تقبل `WHERE` و`DELETE` لا تقبلها", "`DELETE` تزيل أيضًا بنية الجدول"]
  answer: 1
  explain: "`TRUNCATE` هي DDL: تحمل `COMMIT` ضمنيًا، ولا تقبل `WHERE`، ولا تُطلق المشغّلات، وتحرّر المساحة. أمّا `DELETE` فتكتب *undo* صفًا بصف، ولهذا يمكن التراجع عنها."
- q: "تنفّذ `DELETE FROM teacher WHERE teacher_id = 105;` فيجيب Oracle بـ ORA-02292. ماذا يعني ذلك؟"
  options: ["الأستاذ غير موجود", "توجد صفوف أبناء تشير إليه (في `TEACHES`) ومفتاحها الأجنبي لا يسمح بالحذف", "`COMMIT` مفقود", "الجدول مقفل من جلسة أخرى"]
  answer: 1
  explain: "ORA-02292 تعني *child record found*: يوجد صف ابن واحد على الأقل. ليس لـ `FK_TEACHES_TEACHER` قاعدة حذف، لذا فهو يحمي الصف الأب. أمّا المجموعة التي يشرف عليها فكانت ستُعالَج، لأن `FK_GROUP_TUTOR` هو `ON DELETE SET NULL`."
- q: "جملة `MERGE` تحتوي على `WHEN MATCHED THEN UPDATE SET final_mark = o.mark WHERE final_mark <> o.mark`. ماذا يضيف ذلك `WHERE`؟"
  options: ["يمنع الخطأ ORA-30926", "يجعل الجملة غير متأثرة بالتكرار ويقلّل الصفوف المعدَّلة والمقفلة", "يسمح بإدراج الصفوف غير الموجودة", "إنه إلزامي في Oracle"]
  answer: 1
  explain: "لا يُحدَّث إلا ما يتغيّر فعلًا: يدمج التشغيل الثاني 0 صفوف، ويُكتب *redo* أقل، وتُقفل صفوف أقل. أمّا `ORA-30926` فسببه المصادر المكرّرة ويُصلَح في `USING`."
- q: "تنفّذ الجلسة A جملة `UPDATE` على صف دون تثبيت. وتنفّذ الجلسة B جملة `UPDATE` على **الصف نفسه**. ماذا يحدث؟"
  options: ["تتلقى B خطأً فوريًا", "تكتب B فوق قيمة A", "تبقى B منتظرة حتى تنفّذ A ‏`COMMIT` أو `ROLLBACK`", "تقرأ B قيمة A غير المثبَّتة"]
  answer: 2
  explain: "الكتّاب يحجب بعضهم بعضًا على الصف نفسه. تنتظر B (الحدث `enq: TX - row lock contention`) وعندما تُحرَّر **تعيد قراءة** القيمة الحالية قبل تطبيق تغييرها. ومع `NOWAIT` لحصلت على خطأ فوري (ORA-00054)."
- q: "يكتشف Oracle جمودًا ويُعيد ORA-00060 إلى الجلسة A. ما الحالة المتبقية؟"
  options: ["تُرُوجع عن معاملة A بالكامل وحُرّرت أقفالها", "تُرُوجع عن آخر جملة لـ A فقط؛ ولا تزال معاملتها مفتوحة وتحتفظ بأقفالها", "تُرُوجع عن المعاملتين كلتيهما", "تتابع A وتتلقى الجلسة الأخرى الخطأ"]
  answer: 1
  explain: "يكسر Oracle الدورة بالتراجع عن **جملة واحدة**، لا عن المعاملة. ولهذا يجب على التطبيق التقاط ORA-00060 وتنفيذ `ROLLBACK` صريح: وحتى ذلك الحين، تستمر الجلسة الأخرى في الانتظار."
- q: "أيّ هذه الاستراتيجيات تمنع التحديث المفقود **دون** حيازة أقفال بين طلبات الويب؟"
  options: ["`SELECT ... FOR UPDATE` عند تحميل النموذج", "`SET TRANSACTION ISOLATION LEVEL READ COMMITTED`", "القفل المتفائل: `UPDATE ... WHERE id = :id AND version = :v` والتحقق من أنه يؤثر في صف واحد", "زيادة `UNDO_RETENTION`"]
  answer: 2
  explain: "يكتشف القفل المتفائل التعارض عند الكتابة (0 صفوف متأثرة) دون إبقاء أي شيء مقفلًا بينما يملأ الشخص النموذج. أمّا `FOR UPDATE` فسيكون قفلًا متشائمًا وسيترك صفوفًا مقفلة لدقائق."
- q: "عُرّف مفتاح أجنبي بـ `DEFERRABLE INITIALLY DEFERRED` وأُدرج صف يتيم. متى يفشل وبأي نطاق؟"
  options: ["عند `INSERT`، بالتراجع عن تلك الجملة فقط", "عند `COMMIT`، بالتراجع عن المعاملة **بأكملها** (ORA-02091)", "أبدًا: القيد معطّل", "عند `SELECT` التالية على الجدول"]
  answer: 1
  explain: "يُؤجَّل التحقق حتى `COMMIT`. وإذا فشل، لا يستطيع Oracle التراجع عن جملة واحدة فقط: بل يتراجع عن المعاملة بأكملها (`ORA-02091: transaction rolled back`، مع الخطأ المحدّد ORA-02291)."
{{< /quiz >}}

### تقييم ذاتي موسَّع

اختباران إضافيان لتعزيز الوحدة. تحقّق من إجاباتك عند الانتهاء: كل سؤال يشرح سبب صحّة الإجابة، ويمكنك إعادة الضبط والتكرار بقدر ما تشاء.

#### الاختبار A · ‏INSERT وUPDATE وDELETE

{{< quiz >}}
- q: "ماذا يحدث مع `UPDATE student SET mark = 0;` (بدون `WHERE`)؟"
  options: ["يُطلق خطأً", "يحدّث درجة **جميع** الصفوف", "لا يفعل شيئًا", "يحدّث الصف الأول فقط"]
  answer: 1
  explain: "من الجيد دائمًا كتابة `SELECT` بنفس `WHERE` أولًا لمعرفة الصفوف التي ستتأثر."
- q: "ما الفرق بين `DELETE FROM t` و`TRUNCATE TABLE t` في Oracle؟"
  options: ["`DELETE` هي DDL و`TRUNCATE` هي DML", "`DELETE` هي DML ويمكن التراجع عنها بـ `ROLLBACK`؛ و`TRUNCATE` هي DDL، سريعة ولا يمكن التراجع عنها", "إنهما متطابقتان", "`TRUNCATE` تحذف صفًا واحدًا فقط"]
  answer: 1
  explain: "`TRUNCATE` تثبّت ضمنيًا ولا تُطلق مشغّلات الصفوف."
- q: "أيّ شكل من أشكال `INSERT` أكثر أمانًا وقابلية للصيانة؟"
  options: ["`INSERT INTO student VALUES (...)` بالاعتماد على الترتيب", "`INSERT INTO student (id_card, name) VALUES (...)`، مع ذكر الأعمدة", "الإدراج بـ `SELECT *`", "لا فرق"]
  answer: 1
  explain: "إذا تغيّر الجدول (أُضيف عمود)، ينكسر الشكل الذي لا يحتوي على قائمة أعمدة."
- q: "`INSERT INTO enrolment_history SELECT * FROM enrolment WHERE enrol_year = 2024;` تقوم بـ…"
  options: ["نسخ صفوف من استعلام إلى جدول آخر", "نقل الصفوف (حذفها من المصدر)", "إطلاق خطأ دائمًا", "إنشاء الجدول `enrolment_history`"]
  answer: 0
  explain: "إنها تنسخ؛ ولنقلها يجب بعد ذلك حذفها من المصدر. ويجب أن يكون الجدول الهدف موجودًا."
- q: "في Oracle، تُستخدم `MERGE` لـ…"
  options: ["دمج قاعدتَي بيانات", "الإدراج أو التحديث بحسب وجود الصف (upsert)", "ضمّ الأعمدة", "حذف التكرارات"]
  answer: 1
  explain: "`MERGE INTO ... USING ... ON (...) WHEN MATCHED THEN UPDATE ... WHEN NOT MATCHED THEN INSERT ...`."
- q: "تحاول حذف مجموعة فيها طلاب، وليس للمفتاح الأجنبي `ON DELETE`. يجيب Oracle بـ…"
  options: ["يحذف الطلاب أيضًا", "ORA-02292: integrity constraint violated - child record found", "يضبط الطلاب على NULL", "يحذف المجموعة فقط"]
  answer: 1
  explain: "افتراضيًا، تحمي السلامة المرجعية الصفوف الأبناء."
{{< /quiz >}}

#### الاختبار B · المعاملات والتزامن والأقفال

{{< quiz >}}
- q: "يرمز ACID إلى…"
  options: ["الذرّية، والاتساق، والعزل، والديمومة", "الوصول، والتحكم، والسلامة، والبيانات", "الأرشفة، والتخزين المؤقت، والفهرسة، والقرص", "التلقائي، والمتزامن، والمتكامل، والموزّع"]
  answer: 0
  explain: "الذرّية: كلّ شيء أو لا شيء. الاتساق: من حالة صالحة إلى أخرى. العزل: المعاملات المتزامنة لا تتداخل. الديمومة: ما يُثبَّت يبقى."
- q: "تحويل: تطرح 100 يورو من الحساب A ويتعطّل الخادم قبل إضافتها إلى B. الخاصية التي تحلّ ذلك هي…"
  options: ["الديمومة", "الذرّية: يُتراجع عن المعاملة بأكملها", "العزل", "لا شيء"]
  answer: 1
  explain: "بدون `COMMIT`، يُتراجع عن المعاملة غير المكتملة تلقائيًا."
- q: "ماذا تفعل `SAVEPOINT p1;`؟"
  options: ["تثبّت المعاملة", "تضع علامة على نقطة يمكنك العودة إليها بـ `ROLLBACK TO p1`", "تحفظ نسخة احتياطية", "تُغلق الجلسة"]
  answer: 1
  explain: "تسمح لك بالتراجع عن جزء من المعاملة دون فقدان كل العمل."
- q: "في Oracle، جملة DDL مثل `CREATE TABLE` في منتصف معاملة…"
  options: ["لا تؤثر في المعاملة", "تسبّب `COMMIT` ضمنيًا", "تتراجع عنها", "تُطلق خطأً"]
  answer: 1
  explain: "ولهذا من الأفضل إبقاء DDL وDML منفصلتين."
- q: "ينفّذ مستخدمان `UPDATE` على الصف نفسه. الثاني…"
  options: ["يكتب فوقه دون انتظار", "ينتظر حتى ينفّذ الأول `COMMIT` أو `ROLLBACK`", "يتلقى خطأً دائمًا", "يكرّر الصف"]
  answer: 1
  explain: "إنه قفل صف. وإذا انتظرت جلستان إحداهما الأخرى، يحدث جمود ويُلغي Oracle إحداهما (ORA-00060)."
- q: "افتراضيًا، في Oracle القارئ…"
  options: ["يحجب الكتّاب", "لا يحجب الكتّاب ويرى صورة متّسقة للبيانات (consistent read)", "يرى دائمًا بيانات غير مثبَّتة", "يحتاج إلى `LOCK TABLE`"]
  answer: 1
  explain: "يستخدم Oracle تعدّد النسخ (MVCC) مع بيانات undo: لا توجد قراءات قذرة."
{{< /quiz >}}

## المراجع

- [Oracle AI Database 26ai: SQL Language Reference, *INSERT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html).
- [Oracle AI Database 26ai: SQL Language Reference, *UPDATE*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/UPDATE.html).
- [Oracle AI Database 26ai: SQL Language Reference, *DELETE*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DELETE.html).
- [Oracle AI Database 26ai: SQL Language Reference, *MERGE*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MERGE.html).
- [Oracle AI Database 26ai: SQL Language Reference, *COMMIT*, *ROLLBACK*, *SAVEPOINT* and *SET TRANSACTION*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/).
- [Oracle AI Database 26ai: Database Concepts, *Transactions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/transactions.html).
- [Oracle AI Database 26ai: Database Concepts, *Data Concurrency and Consistency*](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/data-concurrency-and-consistency.html).
- [Oracle AI Database 26ai: Database Development Guide, *Maintaining Data Integrity in Database Applications*](https://docs.oracle.com/en/database/oracle/oracle-database/26/adfns/maintaining-data-integrity.html).
- [المرسوم الملكي 405/2023، الصادر في 29 مايو (الوحدة المهنية 0484 Bases de datos)](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221) (بالإسبانية).
