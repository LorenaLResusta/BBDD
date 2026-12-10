---
title: "DDL: تعريف البيانات"
weight: 1
bookToc: true
---

# UD05 · DDL: تعريف البيانات (والتحكّم بها عبر DCL)

## ملخّص الوحدة

حتى الآن كنّا **نصمّم**. أمّا في هذه الوحدة فإنّنا **ننفّذ**: نحوّل المخطّط العلائقي إلى جداول حقيقية داخل نظام إدارة قواعد البيانات. ولهذا نستخدم لغتين فرعيتين من SQL:

- **DDL** (*Data Definition Language*، لغة تعريف البيانات): تُنشئ البنية وتعدّلها وتحذفها (الجداول، القيود، الفهارس، العروض، المتسلسلات).
- **DCL** (*Data Control Language*، لغة التحكّم بالبيانات): تتحكّم في من يستطيع فعل ماذا (المستخدمون، الأدوار والصلاحيات).

تستخدم جميع الأمثلة **Oracle AI Database 26ai Free**. وحين تكون ميزةٌ ما خاصّة بـ Oracle أو بإصدار معيّن، يُذكَر ذلك صراحةً.

{{< ra "RA2:a,b,c,d,e,f,g,h" "RA6:a,b,c,d,e,f,h" "RA3:h" >}}

### الجدول الزمني

تشغل الوحدة **35 ساعة حضورية** (7 نظرية و28 تطبيقية).

{{< sesiones unidad="UD05" horas="35" >}}
items:
  - {h: 1, tipo: T, t: "SQL وOracle. تخزين المعلومات", ref: "§1 و§2"}
  - {h: 1, tipo: T, t: "أنواع البيانات في Oracle", ref: "§3 · حاسبة NUMBER(p, s)"}
  - {h: 1, tipo: T, t: "CREATE TABLE وقيود السلامة", ref: "§4 و§5 · مُنشئ CREATE TABLE"}
  - {h: 3, tipo: P, t: "أولى الجداول والقيود في Oracle", ref: "التمرين 5.1"}
  - {h: 3, tipo: P, t: "من مخطّط Chen إلى DDL", ref: "التمرين 5.2"}
  - {h: 1, tipo: T, t: "تعديل البنية وحذفها (ALTER، DROP)", ref: "§6"}
  - {h: 2, tipo: P, t: "تطوير المخطّط باستخدام ALTER", ref: "التمرين 5.5"}
  - {h: 1, tipo: T, t: "المتسلسلات، أعمدة الهوية، الفهارس والعروض", ref: "§7 و§8 و§9"}
  - {h: 2, tipo: P, t: "الفهارس والعروض والمتسلسلات في EduGest", ref: "التمرين 5.6"}
  - {h: 1, tipo: T, t: "المستخدمون والأدوار والصلاحيات. قاموس البيانات", ref: "§10 إلى §12 · ورشة الصلاحيات"}
  - {h: 2, tipo: P, t: "المستخدمون والأدوار والصلاحيات في EduGest", ref: "التمرين 5.7"}
  - {h: 3, tipo: P, t: "تنفيذ EduGest", ref: "مشروع EduGest-5"}
  - {h: 1, tipo: T, t: "مراجعة القيود والأخطاء الشائعة في DDL", ref: "§5 و§13"}
  - {h: 3, tipo: P, t: "المكتبة: سكربت كامل ومجموعة اختبارات", ref: "التمرين 5.3"}
  - {h: 4, tipo: P, t: "ست حالات للتنفيذ", ref: "التمرين 5.4"}
  - {h: 3, tipo: P, t: "تصحيح سكربت معيب", ref: "التمرين 5.8"}
  - {h: 3, tipo: E, t: "اختبار ومراجعة الفصل الدراسي الأول", ref: ""}
autonomo:
  - "توسيعات التمارين 5.1 إلى 5.8 والتقييم الذاتي"
{{< /sesiones >}}

> [!IMPORTANT]
> في هذه الوحدة تنتقل من الورق إلى نظام إدارة قواعد البيانات. **نفّذ كل تعليمة** أثناء القراءة: فتعليمة `CREATE TABLE` لم تختبرها ليست سوى فرضية. تحاكي الأدوات التفاعلية سلوك Oracle لأغراض تعليمية، لكنها **لا تغني** عن نظام إدارة حقيقي.

### أهداف التعلم

في نهاية هذه الوحدة ستكون قادرًا على:

- شرح كيف يخزّن Oracle المعلومات (الكتل، المقاطع، *مساحات الجداول*).
- اختيار نوع البيانات المناسب لكل عمود.
- إنشاء جداول بجميع قيود التصميم المنطقي: المفاتيح الأساسية والأجنبية والبديلة، و`NOT NULL` و`CHECK`.
- تعديل الكائنات وحذفها بأمان.
- إنشاء المتسلسلات وأعمدة الهوية والفهارس والعروض.
- إنشاء المستخدمين والأدوار، ومنح الصلاحيات بتطبيق مبدأ أدنى الصلاحيات.
- الاستعلام عن قاموس البيانات للتحقّق ممّا أنشأته.
- استخدام المعالجات والأدوات الرسومية دون الاعتماد عليها.

---

{{< sesion n="1" h="1" tipo="t" >}}SQL وOracle والتخزين{{< /sesion >}}

{{% curiosidad titulo="من أين جاء اسم «Oracle»؟" %}}
قبل أن يصبحوا شركة قواعد بيانات، عمل Larry Ellison وBob Miner وEd Oates على مشروع لوكالة المخابرات المركزية (CIA) اسمه الرمزي **Oracle**. وعندما أسّسوا شركتهم الخاصة عام 1977 (وكان اسمها آنذاك Software Development Laboratories) أعادوا استخدام الاسم للمنتج.
{{% /curiosidad %}}

## 1. SQL وOracle

### 1.1 اللغات الفرعية لـ SQL

| اللغة الفرعية | التعليمات | الغرض | الوحدة |
|---|---|---|---|
| **DDL** | `CREATE`، `ALTER`، `DROP`، `TRUNCATE`، `RENAME`، `COMMENT` | تعريف البنية | UD05 |
| **DCL** | `GRANT`، `REVOKE` | التحكّم في الوصول | UD05 |
| **DML** | `SELECT`، `INSERT`، `UPDATE`، `DELETE`، `MERGE` | الاستعلام عن البيانات وتعديلها | من UD06 إلى UD07 |
| **TCL** | `COMMIT`، `ROLLBACK`، `SAVEPOINT` | التحكّم في المعاملات | UD07 |

> [!WARNING]
> في Oracle، **كل تعليمة DDL تُجري `COMMIT` ضمنيًا** قبل تنفيذها وبعده. فإذا كانت لديك تغييرات معلّقة على البيانات ونفّذت `CREATE TABLE`، تُثبَّت تلك التغييرات ولن تستطيع التراجع عنها بـ `ROLLBACK`.

### 1.2 SQL القياسية مقابل اللهجات

SQL هي المعيار ISO/IEC 9075، لكن كل نظام إدارة ينفّذ جزءًا منها ويضيف **امتدادات**. ولهذا لا يعمل سكربت MySQL عادةً في Oracle دون تغييرات:

{{< tabs >}}
{{% tab "Oracle 26ai" %}}
```sql
CREATE TABLE product (
    product_id   NUMBER(6) GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR2(100) NOT NULL,
    price        NUMBER(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE      -- BOOLEAN since 23ai
);
```
{{% /tab %}}
{{% tab "MySQL 8" %}}
```sql
CREATE TABLE product (
    product_id   INT AUTO_INCREMENT PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    price        DECIMAL(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE
) ENGINE = InnoDB;
```
{{% /tab %}}
{{% tab "PostgreSQL 17" %}}
```sql
CREATE TABLE product (
    product_id   INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name         VARCHAR(100) NOT NULL,
    price        NUMERIC(8,2) CHECK (price >= 0),
    active       BOOLEAN DEFAULT TRUE
);
```
{{% /tab %}}
{{< /tabs >}}

### 1.3 قواعد الكتابة في Oracle

- الكلمات المحجوزة والمعرّفات **لا تميّز بين الأحرف الكبيرة والصغيرة**: `CREATE TABLE Student` تُنشئ الجدول `STUDENT`. ويخزّن Oracle الأسماء بأحرف كبيرة في القاموس.
- إذا كتبت معرّفًا بين **علامتي اقتباس مزدوجتين** (`"Student"`)، يحترم Oracle حالة الأحرف والمسافات، وسيتعيّن عليك استخدام علامتي الاقتباس دائمًا. **تجنّب ذلك.**
- يمكن أن يصل طول المعرّفات إلى **128 بايت** (منذ Oracle 12.2)، وأن تبدأ بحرف وتحتوي على حروف وأرقام و`_` و`$` و`#`.
- تنتهي كل تعليمة بـ `;`. وكتل PL/SQL (UD08) تنتهي أيضًا بـ `/` في سطر مستقل.
- التعليقات: `-- to the end of the line` و`/* across several lines */`.
- تُكتب السلاسل النصية بين **علامتي اقتباس مفردتين**: `'DAM'`. ولتضمين علامة اقتباس، ضاعفها: `'Sant Joan d''Alacant'`.

### 1.4 المستخدم والمخطّط

في Oracle، **المخطّط** (schema) هو مجموعة الكائنات (الجداول، العروض، الفهارس...) التي يملكها مستخدم، ويحمل اسم المستخدم نفسه. عندما تتّصل بوصفك `EDUGEST` وتُنشئ الجدول `STUDENT`، يكون اسمه الكامل `EDUGEST.STUDENT`. ويستعلم عنه مستخدم آخر لديه إذن على هذا النحو:

```sql
SELECT * FROM edugest.student;
```

---

## 2. صيغة تخزين المعلومات

يطلب المعيار RA2.a أن تحلّل **كيف** تُخزَّن المعلومات. ينظّم Oracle التخزين على مستويين:

```mermaid
flowchart LR
    subgraph LOG["منطقي"]
        TS[مساحة الجداول USERS] --> SEG[مقطع<br/>الجدول STUDENT]
        SEG --> EXT[امتدادات]
        EXT --> BLK[كتل البيانات<br/>8 KB]
    end
    subgraph PHY["فيزيائي"]
        DF[(ملفات البيانات .dbf)] --> OSB[كتل نظام<br/>التشغيل]
    end
    TS -.مخزّنة في.-> DF
    BLK -.تشغل.-> OSB
```

| البنية | ما هي |
|---|---|
| **كتلة البيانات** (data block) | أصغر وحدة للقراءة والكتابة (عادةً 8 KB). تحتوي على عدّة صفوف |
| **الامتداد** (extent) | مجموعة من الكتل المتجاورة تُخصَّص دفعة واحدة |
| **المقطع** (segment) | كامل مساحة كائن ما: جدول، فهرس... |
| **مساحة الجداول** (tablespace) | حاوية منطقية للمقاطع. `USERS` مخصّصة لبيانات المستخدمين؛ و`SYSTEM` و`SYSAUX` تحتويان على القاموس |
| **ملف البيانات** (data file) | ملف فيزيائي في نظام التشغيل تُخزَّن فيه مساحة الجداول |

لكل صف عنوان فيزيائي فريد هو **ROWID**، ويشير إلى الملف والكتلة والموضع داخل الكتلة. وهو أسرع طريقة لتحديد موقع صف، وهو ما تستخدمه الفهارس داخليًا.

```sql
SELECT ROWID, name FROM student FETCH FIRST 3 ROWS ONLY;
```

> [!NOTE]
> الجدول العادي في Oracle هو جدول **كومة** (heap): تُخزَّن الصفوف حيثما توجد مساحة فارغة، **دون أي ترتيب**. ولهذا يمكن لاستعلام دون `ORDER BY` أن يعيد الصفوف بأي ترتيب، وقد يتغيّر هذا الترتيب.

---

{{< sesion n="2" h="2" tipo="t" >}}أنواع البيانات في Oracle{{< /sesion >}}

{{% curiosidad titulo="في Oracle، السلسلة الفارغة هي NULL" %}}
خلافًا لمعيار SQL، يعامل Oracle `''` (سلسلة طولها صفر) على أنها `NULL`. ولهذا لا تعيد `WHERE name = ''` أي صفوف أبدًا، وعليك أن تكتب `WHERE name IS NULL`.
{{% /curiosidad %}}

## 3. أنواع البيانات

يُجنّبك اختيار النوع المناسب لكل عمود (RA2.c) الأخطاء، ويوفّر المساحة، ويسمح لنظام الإدارة بالتحقّق من صحّة البيانات.

### 3.1 الأنواع الرئيسية في Oracle

| الفئة | النوع | الوصف | مثال على الاستخدام |
|---|---|---|---|
| النص | `VARCHAR2(n)` | نص **متغيّر** الطول، حتى n بايت (الحدّ الأقصى 4000؛ و32767 مع `MAX_STRING_SIZE=EXTENDED`) | الاسم، البريد الإلكتروني |
| | `CHAR(n)` | نص **ثابت** الطول: يُكمَل بمسافات | رقم بطاقة الهوية، رموز ثابتة الطول |
| | `NVARCHAR2(n)` | نص Unicode بمجموعة المحارف الوطنية | نادرًا ما يُحتاج إليه مع AL32UTF8 |
| | `CLOB` | نص طويل جدًا (غيغابايتات) | الملاحظات، المستندات |
| رقمي | `NUMBER(p, s)` | عدد دقيق بـ `p` رقمًا إجمالًا و`s` منزلة عشرية | المبالغ، الدرجات، الكمّيات |
| | `NUMBER` | دون دقّة: أي عدد | تجنّبه في أعمدة الأعمال |
| | `INTEGER` | مرادف لـ `NUMBER(38)` | العدّادات |
| | `BINARY_DOUBLE` | فاصلة عائمة IEEE 754 | الحسابات العلمية |
| التاريخ والوقت | `DATE` | التاريخ **والوقت** (حتى الثانية) | تاريخ الميلاد، تاريخ التسجيل |
| | `TIMESTAMP(n)` | التاريخ والوقت مع أجزاء الثانية | سجلّات التدقيق |
| | `TIMESTAMP WITH TIME ZONE` | يتضمّن المنطقة الزمنية | التطبيقات الدولية |
| | `INTERVAL DAY TO SECOND` | مدّة | الوقت الذي استغرقته مهمّة |
| منطقي | `BOOLEAN` | `TRUE` أو `FALSE` أو `NULL` (**منذ 23ai**) | نشط، مبرَّر |
| ثنائي | `BLOB`، `RAW(n)` | بيانات ثنائية | الصور، *قيم التجزئة (hashes)* |
| أخرى | `JSON` | مستند JSON أصلي (منذ 21c) | بيانات شبه منظّمة |
| | `VECTOR` | متّجهات للبحث بالتشابه (منذ 23ai) | تطبيقات الذكاء الاصطناعي |

### 3.2 الدقّة والمقياس في NUMBER

`NUMBER(p, s)`: يمثّل `p` العدد **الإجمالي** للأرقام المعنوية، و`s` عدد ما يقع منها بعد الفاصلة العشرية.

| التصريح | النطاق المسموح | القيمة المُدرَجة | القيمة المخزّنة |
|---|---|---|---|
| `NUMBER(4,2)` | من ‎-99.99 إلى 99.99 | 7.256 | 7.26 (يقرّب) |
| `NUMBER(4,2)` | | 123.5 | **خطأ** ORA-01438 |
| `NUMBER(5)` | من ‎-99999 إلى 99999 | 12.7 | 13 |
| `NUMBER(8,2)` | حتى 999,999.99 | 1520.5 | 1520.50 |

### 3.3 معايير اختيار النوع

1. **هل تُجري عليه حسابات؟** إذا كان يُجمَع أو يُقارَن عدديًا، فهو `NUMBER`. وإن لم يكن كذلك (رقم بطاقة الهوية، الهاتف، الرمز البريدي)، فهو **نص**: فالقيمة `'03690'` ستفقد صفرها البادئ لو خُزّنت عددًا.
2. **هل له طول ثابت؟** استخدم `CHAR` فقط إذا كان يشغل **دائمًا** المساحة نفسها (بطاقة الهوية الإسبانية: `CHAR(9)`). وإلّا فاستخدم `VARCHAR2`.
3. **هل يحتاج إلى منازل عشرية دقيقة؟** تُخزَّن الأموال دائمًا في `NUMBER(p, s)`، ولا تُخزَّن أبدًا بالفاصلة العائمة.
4. **هل هو تاريخ؟** استخدم `DATE` أو `TIMESTAMP`، ولا تستخدم النص أبدًا: فبذلك يمكنك الترتيب والمقارنة والحساب.
5. **حدّد الحجم بهامش معقول**، دون مبالغة: `VARCHAR2(4000)` لاسمٍ يُصعّب التحقّق ويجعل التصميم أصعب قراءةً.

### 3.4 المكافئات في أنظمة الإدارة الأخرى

| المفهوم | Oracle | MySQL / MariaDB | PostgreSQL | SQL Server |
|---|---|---|---|---|
| نص متغيّر | `VARCHAR2(n)` | `VARCHAR(n)` | `VARCHAR(n)` | `VARCHAR(n)` |
| عدد صحيح | `NUMBER(10)` | `INT` | `INTEGER` | `INT` |
| عدد عشري دقيق | `NUMBER(p,s)` | `DECIMAL(p,s)` | `NUMERIC(p,s)` | `DECIMAL(p,s)` |
| تاريخ دون وقت | `DATE` (يتضمّن الوقت) | `DATE` | `DATE` | `DATE` |
| الزيادة التلقائية | `IDENTITY` أو متسلسلة | `AUTO_INCREMENT` | `IDENTITY` أو `SERIAL` | `IDENTITY` |
| منطقي | `BOOLEAN` (23ai) | `BOOLEAN` (= `TINYINT(1)`) | `BOOLEAN` | `BIT` |

> [!CAUTION]
> **في Oracle، السلسلة الفارغة `''` هي `NULL`.** فالتعليمة `INSERT INTO student (..., email) VALUES (..., '')` تخزّن `NULL`، والشرط `email = ''` لا يتحقّق أبدًا. أمّا في MySQL وPostgreSQL فالسلسلة الفارغة و`NULL` شيئان مختلفان. وهو من الفروق التي تسبّب أكثر الأخطاء عند الترحيل.

> [!WARNING]
> نوع `DATE` في Oracle **يخزّن الوقت دائمًا**. تعيد `SYSDATE` التاريخ والوقت الحاليين. فإذا قارنت `enrolment_date = DATE '2025-09-15'` وكان الصف قد أُدرِج بـ `SYSDATE`، فلن يتطابق لأن الوقت ليس 00:00:00. وسنعالج ذلك في UD06.

#### حاسبة `NUMBER(p, s)`

جرّب القيم التي يقبلها عمود ما وكيف يقرّبها Oracle. ولاحظ ما يحدث عندما يكون المقياس سالبًا أو عندما تتجاوز القيمة الدقّة.

{{< number-prec >}}

{{< quiz >}}
- q: "ماذا يحدث عند إدراج `123.456` في عمود من النوع `NUMBER(5,2)`؟"
  options: ["تُخزَّن 123.456", "تُخزَّن 123.46 (تُقرَّب إلى المقياس)", "الخطأ ORA-01438 (قيمة أكبر من الدقّة)", "تُخزَّن 123"]
  answer: 1
  explain: "يسمح `NUMBER(5,2)` بـ 3 أرقام صحيحة ومنزلتين عشريتين. **يقرّب** Oracle المنازل العشرية الزائدة. ويظهر الخطأ ORA-01438 مع `1234.5`، التي تحتاج إلى 4 أرقام صحيحة."
- q: "ما النوع الأنسب لتخزين مبلغ باليورو مع السنتات؟"
  options: ["`FLOAT`، لأنه سريع", "`NUMBER(10,2)`", "`VARCHAR2(10)`", "`NUMBER` دون دقّة ولا مقياس"]
  answer: 1
  explain: "تتطلّب المبالغ حسابًا عشريًا دقيقًا: `NUMBER(p,2)`. أمّا أنواع الفاصلة العائمة فتراكم أخطاء التمثيل، والنص يمنع إجراء الحسابات."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}CREATE TABLE والقيود{{< /sesion >}}

## 4. إنشاء الجداول: `CREATE TABLE`

### 4.1 الغرض والصياغة

تُنشئ `CREATE TABLE` جدولًا فارغًا بأعمدته وقيوده.

```text
CREATE TABLE [schema.]table_name (
    column type [DEFAULT value] [column_constraints],
    column type ...,
    [table_constraints]
);
```

### 4.2 مثال بسيط، عنصرًا بعنصر

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE TABLE programme (
    programme_code   VARCHAR2(5)    CONSTRAINT pk_programme PRIMARY KEY,
    name             VARCHAR2(100)  NOT NULL,
    programme_level  VARCHAR2(8)    DEFAULT 'SUPERIOR' NOT NULL,
    total_hours      NUMBER(4)
);
```

| العنصر | المعنى |
|---|---|
| `CREATE TABLE programme` | يُنشئ جدولًا اسمه `PROGRAMME` في مخطّط المستخدم المتّصل |
| `programme_code VARCHAR2(5)` | عمود نصّي متغيّر الطول حتى 5 بايت |
| `CONSTRAINT pk_programme PRIMARY KEY` | قيد **مُسمّى** `PK_PROGRAMME`: العمود `programme_code` هو المفتاح الأساسي (فريد وغير فارغ) |
| `NOT NULL` | العمود إلزامي |
| `DEFAULT 'SUPERIOR'` | القيمة المستخدمة إذا لم يُعطَ هذا العمود في `INSERT` |
| `NUMBER(4)` | عدد صحيح حتى 4 أرقام. ودون `NOT NULL` يقبل القيم الفارغة |

تحقّق من النتيجة بأمر العميل `DESC`:

```text
SQL> DESC programme
 Name             Null?    Type
 ---------------- -------- -------------
 PROGRAMME_CODE   NOT NULL VARCHAR2(5)
 NAME             NOT NULL VARCHAR2(100)
 PROGRAMME_LEVEL  NOT NULL VARCHAR2(8)
 TOTAL_HOURS               NUMBER(4)
```

### 4.3 قيود العمود وقيود الجدول

يمكن كتابة القيد **بجوار العمود** أو **في النهاية**، كعنصر إضافي من عناصر الجدول. أمّا القيود التي تخصّ **عدّة أعمدة** (مفتاح أساسي مركّب، أو `UNIQUE` على عمودين، أو `CHECK` يقارن بين عمودين) فلا يمكن كتابتها إلا **في النهاية**.

```sql
CREATE TABLE teaches (
    module_id      NUMBER(5),
    group_code     VARCHAR2(10),
    academic_year  CHAR(7),
    teacher_id     NUMBER(5)  NOT NULL,
    weekly_hours   NUMBER(2)  NOT NULL,
    -- table constraints
    CONSTRAINT pk_teaches PRIMARY KEY (module_id, group_code, academic_year),
    CONSTRAINT ck_teaches_hours CHECK (weekly_hours BETWEEN 1 AND 12)
);
```

### 4.4 القيم الافتراضية والأعمدة الخاصة

| البند | الأثر | مثال |
|---|---|---|
| `DEFAULT expr` | تُستخدَم إذا **لم يظهر** العمود في `INSERT` | `start_date DATE DEFAULT SYSDATE` |
| `DEFAULT ON NULL expr` | تُستخدَم أيضًا إذا أُدرِجت `NULL` **صراحةً** | `attempt NUMBER(1) DEFAULT ON NULL 1` |
| `GENERATED ALWAYS AS IDENTITY` | يولّد Oracle القيمة؛ ولا يمكنك إدراج قيمتك الخاصة | `id NUMBER GENERATED ALWAYS AS IDENTITY` |
| `GENERATED BY DEFAULT ON NULL AS IDENTITY` | يولّد Oracle القيمة إذا لم تُعطَ أو كانت `NULL` | مستخدَم في الجدول `STUDENT` في EduGest |
| `GENERATED ALWAYS AS (expr) VIRTUAL` | عمود **افتراضي**: يُحسَب ولا يُخزَّن | `total NUMBER GENERATED ALWAYS AS (quantity * price) VIRTUAL` |

---

## 5. قيود السلامة

تنفّذ القيود قواعدَ التصميم المنطقي داخل قاعدة البيانات (RA2.d، RA2.e، RA6.f). و**يرفض** نظام الإدارة أي عملية تخرقها، أيًّا كان التطبيق الذي صدرت عنه.

### 5.1 ملخّص القيود

| القيد | يضمن | بادئة الاسم | الخطأ عند خرقه |
|---|---|---|---|
| `NOT NULL` | أن للعمود قيمة | `nn_` | ORA-01400 *cannot insert NULL* |
| `PRIMARY KEY` | تعريفًا فريدًا وغير فارغ لكل صف | `pk_` | ORA-00001 *unique constraint violated* |
| `UNIQUE` | عدم تكرار القيم (يُسمَح بعدّة قيم `NULL`) | `uq_` | ORA-00001 |
| `FOREIGN KEY` | وجود القيمة في الجدول المُشار إليه | `fk_` | ORA-02291 *parent key not found* / ORA-02292 *child record found* |
| `CHECK` | تحقّق شرط على الصف | `ck_` | ORA-02290 *check constraint violated* |

> [!TIP]
> **سمِّ قيودك دائمًا.** إن لم تفعل، يخترع Oracle اسمًا مثل `SYS_C008123`. وعندما يتلقّى مستخدم الخطأ `ORA-02290: check constraint (EDUGEST.CK_ENROLMENT_MARK) violated`، سيعرف بالضبط أي قاعدة خرقها.

### 5.2 المفتاح الأساسي والمفاتيح البديلة

```sql
CREATE TABLE teacher (
    teacher_id   NUMBER(5)     CONSTRAINT pk_teacher PRIMARY KEY,
    id_card      CHAR(9)       CONSTRAINT nn_teacher_id_card NOT NULL,
    email        VARCHAR2(100) NOT NULL,
    ...
    CONSTRAINT uq_teacher_id_card UNIQUE (id_card),
    CONSTRAINT uq_teacher_email   UNIQUE (email)
);
```

يُنفَّذ المفتاح **المرشّح** (candidate key) الذي لم يُختَر أساسيًا بوصفه `UNIQUE` + `NOT NULL`. ويُنشئ Oracle تلقائيًا **فهرسًا** لكل `PRIMARY KEY` ولكل `UNIQUE`.

### 5.3 المفاتيح الأجنبية

```sql
CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id)
    REFERENCES student (student_id)
    ON DELETE CASCADE
```

| المكوّن | المعنى |
|---|---|
| `FOREIGN KEY (student_id)` | عمود (أو أعمدة) **هذا** الجدول |
| `REFERENCES student (student_id)` | الجدول والعمود المُشار إليهما: يجب أن يكونا `PRIMARY KEY` له أو `UNIQUE` |
| `ON DELETE CASCADE` | عند حذف الطالب، تُحذَف تسجيلاته |
| `ON DELETE SET NULL` | عند حذف الصف الأب، يُضبَط العمود على `NULL` |
| *(لا شيء)* | يُ**رفَض** حذف الأب إذا كان له أبناء |

> [!IMPORTANT]
> - يجب أن يكون الجدول المُشار إليه **موجودًا أولًا**. أنشئ الجداول "الأب" أولًا أو أضف المفتاح الأجنبي لاحقًا بـ `ALTER TABLE` (وهذا ما يفعله EduGest مع رئيس القسم، لأن `DEPARTMENT` و`TEACHER` يشير كلٌّ منهما إلى الآخر).
> - يقبل المفتاح الأجنبي **`NULL`** ما لم تُضِف `NOT NULL`. والصف الذي يكون مفتاحه الأجنبي `NULL` لا يُتحقَّق منه.
> - **لا** يُنشئ Oracle فهارس على المفاتيح الأجنبية. أنشئها بنفسك (القسم 8).

### 5.4 قيود CHECK

قيد `CHECK` هو شرط يجب أن يكون **صحيحًا أو مجهولًا** (`NULL`) لكل صف:

```sql
CONSTRAINT ck_enrolment_mark   CHECK (final_mark BETWEEN 0 AND 10),
CONSTRAINT ck_group_shift      CHECK (shift IN ('M', 'T')),
CONSTRAINT ck_absence_hours    CHECK (hours BETWEEN 1 AND 6),
CONSTRAINT ck_enrolment_year   CHECK (REGEXP_LIKE(academic_year, '^[0-9]{4}-[0-9]{2}$')),
CONSTRAINT ck_booking_dates    CHECK (check_out_date > check_in_date)
```

> [!WARNING]
> إذا كانت `final_mark` تساوي `NULL`، يكون الشرط `final_mark BETWEEN 0 AND 10` **مجهولًا** و**يقبله** قيد `CHECK`. وإذا كان يجب أن يحمل العمود قيمة، فأضف `NOT NULL`.
>
> **لا يمكن** لقيد `CHECK` أن يستخدم استعلامات فرعية، أو أن يستعلم عن جداول أخرى، أو أن يستدعي `SYSDATE`. والقواعد التي تحتاج إلى ذلك هي قيود غير قابلة للتمثيل (UD03، القسم 6) وتُنفَّذ بالمُشغِّلات (triggers) (UD08).

### 5.5 الاستعلام عن القيود في القاموس

```sql
SELECT constraint_name, constraint_type, search_condition, r_constraint_name, delete_rule
FROM   user_constraints
WHERE  table_name = 'ENROLMENT'
ORDER  BY constraint_type;

SELECT constraint_name, column_name, position
FROM   user_cons_columns
WHERE  table_name = 'ENROLMENT'
ORDER  BY constraint_name, position;
```

`constraint_type`: **P** = مفتاح أساسي، **U** = فريد، **R** = مرجعي (مفتاح أجنبي)، **C** = `CHECK` (وكذلك `NOT NULL`).

#### مُنشئ `CREATE TABLE`

عرِّف الأعمدة والأنواع والقيود وانظر إلى السكربت الذي يولّده. تُسمّى القيود **دائمًا** (`pk_`، `fk_`، `uq_`، `ck_`، `nn_`)، ممّا يسهّل تفسير أخطاء Oracle.

{{< ddl-builder >}}

> [!TIP]
> انتقل إلى مثال **ENROLMENT** (التسجيل) وابحث عن المفتاح الأساسي المركّب والمفتاحين الأجنبيين. ثم احذف أحدهما واستنتج أي سلامة تفقدها.

{{< quiz >}}
- q: "ماذا يفعل Oracle بسلسلة فارغة `''` في عمود `VARCHAR2` عليه `NOT NULL`؟"
  options: ["يقبلها سلسلةً فارغة", "يعاملها على أنها `NULL` ويرفض الصف (ORA-01400)", "يحوّلها إلى مسافة", "يعتمد ذلك على `NLS_LANG`"]
  answer: 1
  explain: "في Oracle السلسلة الفارغة **هي** `NULL`. وهذا فرق عن معيار SQL وعن أنظمة الإدارة الأخرى، ومصدر كلاسيكي للأخطاء."
- q: "كم مفتاحًا أساسيًا يمكن أن يكون للجدول، وكم قيد `UNIQUE`؟"
  options: ["مفتاح أساسي واحد و`UNIQUE` واحد", "مفتاح أساسي واحد (يمكن أن يكون مركّبًا) وما يلزم من قيود `UNIQUE`", "عدّة مفاتيح أساسية و`UNIQUE` واحد", "عدد غير محدود من كليهما"]
  answer: 1
  explain: "لا يوجد إلا مفتاح أساسي واحد لكل جدول، وإن كان يمكن أن يتكوّن من عدّة أعمدة. أمّا المفاتيح البديلة فتُعرَّف بـ `UNIQUE` ويمكن أن تكون متعدّدة."
{{< /quiz >}}

#### من قواعد التحويل في UD03 إلى DDL

في UD03 صمّمت المخطّط العلائقي دون كتابة SQL. ويترجم هذا الجدول كل قرار تصميمي إلى تعليمته في Oracle:

| قرار التصميم (UD03) | يُنفَّذ في Oracle بوصفه |
|---|---|
| المفتاح الأساسي (PK) | `PRIMARY KEY`؛ وإذا كان مركّبًا، فقيد جدول `PRIMARY KEY (col1, col2)` |
| المفتاح البديل (UK) | `UNIQUE`، و`NOT NULL` إذا كانت السمة إلزامية |
| سمة إلزامية | `NOT NULL` |
| قاعدة على الصف | `CHECK (condition on the row itself)` |
| مفتاح أجنبي إلزامي (مشاركة دنيا 1) | `FOREIGN KEY` + عمود `NOT NULL` |
| علاقة 1:1 بمفتاح أجنبي | `FOREIGN KEY` + `UNIQUE` على المفتاح الأجنبي |
| الحذف المتتالي | `ON DELETE CASCADE` |
| الضبط على قيمة فارغة | `ON DELETE SET NULL` (يجب أن يقبل العمود `NULL`) |
| الحذف المقيَّد | لا يُكتَب شيء: إنه السلوك الافتراضي لـ Oracle |
| التحديث المتتالي للمفتاح | `ON UPDATE` **غير موجود** في Oracle: ولهذا تُستخدَم مفاتيح أساسية مستقرّة |

> [!TIP]
> عندما تترجم مخطّطًا من UD03، اتّبع هذا الترتيب: أولًا الجداول التي لا مفاتيح أجنبية لها، ثم الجداول الأبناء، وأخيرًا المفاتيح الأجنبية الدائرية بـ `ALTER TABLE`.


---

{{< sesion n="6" h="1" tipo="t" >}}تعديل البنية وحذفها{{< /sesion >}}

{{% curiosidad titulo="DDL تُثبِّت من تلقاء نفسها" %}}
في Oracle، تُجري كل تعليمة DDL (`CREATE`، `ALTER`، `DROP`) عملية `COMMIT` ضمنية قبلها وبعدها. ولا يمكن التراجع عنها بـ `ROLLBACK`: ولهذا تُختبَر أولًا في مخطّط تجريبي.
{{% /curiosidad %}}

## 6. تعديل البنية وحذفها

### 6.1 `ALTER TABLE`

{{< sgbd "Oracle 26ai" >}}

```sql
-- Add columns (in Oracle the word COLUMN is not written)
ALTER TABLE student ADD (start_date DATE DEFAULT SYSDATE);

-- Change the type, the size or whether it is mandatory
ALTER TABLE student MODIFY (phone VARCHAR2(20));
ALTER TABLE student MODIFY (town NOT NULL);   -- fails if there are rows with NULL

-- Rename and drop columns
ALTER TABLE student RENAME COLUMN phone TO mobile_phone;
ALTER TABLE student DROP COLUMN start_date;

-- Add and drop constraints
ALTER TABLE student ADD CONSTRAINT ck_student_email CHECK (email LIKE '%@%');
ALTER TABLE student DROP CONSTRAINT ck_student_email;

-- Temporarily disable a constraint (for example, during a bulk load)
ALTER TABLE enrolment DISABLE CONSTRAINT fk_enrolment_module;
ALTER TABLE enrolment ENABLE CONSTRAINT fk_enrolment_module;

-- Rename a table
RENAME student_tmp TO student_history;
```

> [!TIP]
> عندما **تفعّل** قيدًا، يتحقّق Oracle من جميع الصفوف الموجودة. فإذا خرقه أيٌّ منها، تفشل `ENABLE`. ومع `ENABLE NOVALIDATE` لا يُتحقَّق إلا من الصفوف الجديدة، لكن الجدول قد يحتوي حينئذٍ على بيانات غير صحيحة.

### 6.2 `DROP TABLE` وسلّة المحذوفات و`TRUNCATE`

```sql
DROP TABLE enrolment;                       -- goes to the recycle bin
FLASHBACK TABLE enrolment TO BEFORE DROP;   -- recovers it

DROP TABLE enrolment PURGE;                 -- permanent deletion
DROP TABLE student CASCADE CONSTRAINTS;     -- also drops the FKs that point to STUDENT
DROP TABLE IF EXISTS student_tmp;           -- no error if it does not exist (23ai and later)

TRUNCATE TABLE absence;                     -- empties the table; cannot be undone
```

| التعليمة | تحذف | البنية | هل يمكن التراجع عنها؟ |
|---|---|---|---|
| `DELETE FROM t` (DML، UD07) | الصفوف (كلّها أو بعضها) | تبقى | نعم، بـ `ROLLBACK` |
| `TRUNCATE TABLE t` | جميع الصفوف | تبقى | **لا** (إنها DDL) |
| `DROP TABLE t` | الجدول والبيانات | تختفي | فقط من سلّة المحذوفات |
| `DROP TABLE t PURGE` | الجدول والبيانات | تختفي | **لا** |

> [!CAUTION]
> لا يمكن التراجع عن `TRUNCATE` و`DROP ... PURGE`. على خادم إنتاجي، وقبل تنفيذهما: تحقّق من **قاعدة البيانات** التي أنت متّصل بها، وخُذ **نسخة احتياطية**، واجعل شخصًا آخر يراجع الأمر إن أمكن.

### 6.3 توثيق التصميم بالتعليقات

```sql
COMMENT ON TABLE  enrolment IS 'Enrolment of a student in a module for an academic year';
COMMENT ON COLUMN enrolment.final_mark IS 'NULL = not yet marked';

SELECT column_name, comments FROM user_col_comments WHERE table_name = 'ENROLMENT';
```

---

{{< sesion n="8" h="1" tipo="t" >}}المتسلسلات، أعمدة الهوية، الفهارس والعروض{{< /sesion >}}

## 7. المتسلسلات وأعمدة الهوية

توجد آليتان لتوليد المعرّفات الاصطناعية (المفاتيح البديلة الاصطناعية، surrogate keys):

{{< tabs >}}
{{% tab "عمود الهوية (موصى به)" %}}
```sql
CREATE TABLE incident (
    incident_id   NUMBER(8) GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1)
                  CONSTRAINT pk_incident PRIMARY KEY,
    description   VARCHAR2(200) NOT NULL
);

INSERT INTO incident (description) VALUES ('Projector in classroom 12 broken');
```
يُنشئ Oracle داخليًا متسلسلة مرتبطة بالعمود. وهو الخيار الأبسط منذ Oracle 12c.
{{% /tab %}}
{{% tab "متسلسلة مستقلّة" %}}
```sql
CREATE SEQUENCE seq_incident START WITH 1 INCREMENT BY 1 NOCACHE;

CREATE TABLE incident (
    incident_id   NUMBER(8) DEFAULT seq_incident.NEXTVAL
                  CONSTRAINT pk_incident PRIMARY KEY,
    description   VARCHAR2(200) NOT NULL
);

SELECT seq_incident.NEXTVAL FROM dual;   -- next value
SELECT seq_incident.CURRVAL FROM dual;   -- last value obtained in this session
```
المتسلسلة كائن مستقلّ: يمكن أن تشترك فيها عدّة جداول.
{{% /tab %}}
{{< /tabs >}}

> [!NOTE]
> **لا تضمن** المتسلسلات قيمًا متتالية: فقد تترك `ROLLBACK` أو الذاكرة المؤقّتة (cache) أو إعادة التشغيل فجوات. يكفي أن يكون المعرّف الاصطناعي **فريدًا**، لا متتاليًا. وإذا تطلّب العمل أرقام فواتير دون فجوات، فيجب تنفيذ ذلك بطريقة أخرى.

---

## 8. الفهارس

**الفهرس** (index) بنية إضافية، تكون عادةً **شجرة B+**، تتيح تحديد موقع الصفوف دون مسح الجدول كلّه، تمامًا مثل الفهرس الأبجدي لكتاب.

```sql
-- Simple index on a foreign key
CREATE INDEX ix_student_group ON student (group_code);

-- Composite index: useful for searches by surnames and name
CREATE INDEX ix_student_surnames_name ON student (surnames, name);

-- Unique index (equivalent to the UNIQUE constraint, but the constraint is preferable)
CREATE UNIQUE INDEX ux_module_code_programme ON module (code, programme_code);

-- Function-based index: case-insensitive searches
CREATE INDEX ix_student_email_upper ON student (UPPER(email));

DROP INDEX ix_student_surnames_name;
```

| تستحقّ الفهرسة | لا تستحقّ الفهرسة |
|---|---|
| المفاتيح الأجنبية (تُستخدَم في `JOIN` وعند الحذف في الجدول الأب) | الجداول الصغيرة جدًا |
| الأعمدة المستخدمة كثيرًا في `WHERE` بقيم عالية الانتقائية | الأعمدة ذات القيم المتمايزة القليلة (`shift`: M/T) |
| الأعمدة المستخدمة لترتيب نتائج كبيرة | الأعمدة التي تُعدَّل باستمرار |

> [!IMPORTANT]
> الفهرس **يسرّع القراءة** لكنه **يبطّئ الكتابة**: فكل `INSERT` أو `UPDATE` أو `DELETE` يجب أن يحدّث أيضًا جميع فهارس الجدول، كما أنه يشغل مساحة. والفهرسة قرار من قرارات **التصميم الفيزيائي**: وتُريك UD06 كيف تتحقّق من خلال خطّة التنفيذ ممّا إذا كان الفهرس يُستخدَم.

---

### مختبر: إلى أي حدّ يساعد الفهرس؟

حرّك المنزلق لترى عدد الكتل التي يقرؤها البحث مع الفهرس ودونه.

{{< coste-busqueda >}}

## 9. العروض

**العرض** (view) استعلام مُسمّى ومخزَّن يُستخدَم كما لو كان جدولًا. ولا يخزّن بيانات: ففي كل مرة يُستعلَم عنه ينفّذ `SELECT` الخاصّ به (RA2.f).

### 9.1 فيمَ تُستخدَم

- **الأمان:** إظهار بعض الأعمدة أو الصفوف فقط لمستخدمين معيّنين.
- **البساطة:** إخفاء الاستعلامات المعقّدة (عدّة جداول، حسابات).
- **الاستقلالية المنطقية:** إذا تغيّرت بنية الجداول، يُكيَّف العرض وتستمرّ التطبيقات في العمل.

### 9.2 إنشاء العروض

```sql
-- Teachers need the list of students, but not their ID card number or phone
CREATE OR REPLACE VIEW v_student_list AS
    SELECT student_id, student_number, name, surnames, email, group_code
    FROM   student;

-- Read-only view for tutoring: students of a specific group
CREATE OR REPLACE VIEW v_student_1dam AS
    SELECT student_id, name, surnames, email
    FROM   student
    WHERE  group_code = '1DAM'
    WITH READ ONLY;

-- Updatable view that prevents rows from being "moved out" of its scope
CREATE OR REPLACE VIEW v_open_enrolment AS
    SELECT enrolment_id, student_id, module_id, academic_year, final_mark
    FROM   enrolment
    WHERE  academic_year = '2026-27'
    WITH CHECK OPTION CONSTRAINT ck_v_open_enrolment;

SELECT * FROM v_student_list WHERE group_code = '2DAW';
DROP VIEW v_student_1dam;
```

| البند | الأثر |
|---|---|
| `OR REPLACE` | إذا كان العرض موجودًا، يستبدله دون فقدان الصلاحيات الممنوحة |
| `WITH READ ONLY` | لا يسمح بـ `INSERT` أو `UPDATE` أو `DELETE` عبر العرض |
| `WITH CHECK OPTION` | لا يسمح بإدراج صفوف أو تعديلها إلا إذا كانت **لا تزال تستوفي** شرط `WHERE` في العرض |

> [!NOTE]
> العرض المبني على **جدول واحد**، دون تجميع أو `DISTINCT` أو أعمدة محسوبة، يكون عادةً **قابلًا للتحديث**: فتعليمة `UPDATE` على العرض تعدّل الجدول الأساسي. أمّا العروض التي تحتوي على `JOIN` فقابلة للتحديث جزئيًا فقط. و**العرض المادّي** (materialised view، `CREATE MATERIALIZED VIEW`) يخزّن النتيجة فعلًا ويُحدَّث دوريًا: إنه أداة أداء للتقارير.

---

{{< sesion n="10" h="2" tipo="t" >}}المستخدمون والأدوار والصلاحيات{{< /sesion >}}

## 10. التحكّم في البيانات: المستخدمون والصلاحيات والأدوار

### 10.1 مبدأ أدنى الصلاحيات

يجب أن يملك كل مستخدم **فقط** الأذونات الضرورية لعمله، و**فقط** طوال المدّة التي يحتاج إليها فيها. فإذا اتّصل تطبيق بوصفه مسؤولًا وتعرّض لحقن SQL (SQL injection)، يحصل المهاجم على تحكّم كامل في قاعدة البيانات.

```mermaid
flowchart TB
    subgraph EDUGEST[مخطّط EDUGEST: مالك الجداول]
      T[(الجداول)]
      V[(العروض)]
    end
    S[role_office] -->|SELECT, INSERT, UPDATE| T
    P[role_teacher] -->|SELECT على العروض · UPDATE final_mark| V
    C[role_readonly] -->|SELECT على العروض| V
    u1([sec_ana]) --> S
    u2([prof_marta]) --> P
    u3([head_studies]) --> C
    app([app_edugest]) --> S
```

### 10.2 المستخدمون

{{< sgbd "Oracle 26ai" >}} (متّصلًا بوصفك `SYSTEM` بـ `FREEPDB1`)

```sql
CREATE USER prof_marta IDENTIFIED BY "Cambiar_2026"
    DEFAULT TABLESPACE users
    QUOTA 0 ON users          -- will not be able to create objects that take up space
    PASSWORD EXPIRE;          -- must change the password on first login

ALTER USER prof_marta IDENTIFIED BY "Nueva_Clave_2026";
ALTER USER prof_marta ACCOUNT LOCK;     -- lock (temporary leave)
ALTER USER prof_marta ACCOUNT UNLOCK;
DROP USER prof_marta CASCADE;           -- CASCADE also drops their objects
```

### 10.3 صلاحيات النظام وصلاحيات الكائنات

| النوع | ما يسمح به | أمثلة |
|---|---|---|
| **النظام** | تنفيذ إجراء في قاعدة البيانات | `CREATE SESSION`، `CREATE TABLE`، `CREATE VIEW`، `CREATE ANY TABLE`، `SELECT ANY TABLE` |
| **الكائن** | تنفيذ إجراء على كائن محدّد | `SELECT`، `INSERT`، `UPDATE`، `DELETE` على جدول أو عرض؛ `EXECUTE` على إجراء؛ `REFERENCES` |

```sql
-- System privilege: being able to connect
GRANT CREATE SESSION TO prof_marta;

-- Object privileges (granted by the owner, EDUGEST, or an administrator)
GRANT SELECT ON edugest.v_student_list TO prof_marta;
GRANT SELECT, UPDATE (final_mark) ON edugest.enrolment TO prof_marta;   -- only that column

-- Revoke privileges
REVOKE UPDATE ON edugest.enrolment FROM prof_marta;
```

| الخيار | المعنى | الخطر |
|---|---|---|
| `WITH ADMIN OPTION` (صلاحيات النظام والأدوار) | يستطيع المستفيد منح الصلاحية لغيره | عند سحبها، **لا** تُسحَب بشكل متتالٍ ممّن تلقّوها |
| `WITH GRANT OPTION` (صلاحيات الكائنات) | يستطيع المستفيد منح الصلاحية على الكائن | عند سحبها، **تُسحَب** بشكل متتالٍ |

> [!WARNING]
> تجنّب صلاحيات `ANY` (`SELECT ANY TABLE`، `DROP ANY TABLE`...): فهي تنطبق على **جميع المخطّطات** في قاعدة البيانات، بما فيها مخطّطات التطبيقات الأخرى.
>
> منذ **Oracle 23ai** توجد **صلاحيات المخطّط** (schema privileges)، التي تقصر `ANY` على مخطّط محدّد: `GRANT SELECT ANY TABLE ON SCHEMA edugest TO head_studies;`. وتشمل أيضًا الجداول التي ستُنشأ في ذلك المخطّط مستقبلًا.

### 10.4 الأدوار

**الدور** (role) مجموعة مُسمّاة من الصلاحيات. تُمنَح الصلاحيات للدور، ويُمنَح الدور للمستخدمين: وهكذا، عند وصول مدرّس جديد، يكفي أمر واحد.

```sql
CREATE ROLE role_teacher;
GRANT CREATE SESSION TO role_teacher;
GRANT SELECT ON edugest.v_student_list TO role_teacher;
GRANT SELECT, UPDATE (final_mark) ON edugest.enrolment TO role_teacher;
GRANT SELECT, INSERT, UPDATE ON edugest.absence TO role_teacher;

GRANT role_teacher TO prof_marta;
REVOKE role_teacher FROM prof_marta;
DROP ROLE role_teacher;
```

| الدور المُعرَّف مسبقًا | المحتوى | الاستخدام |
|---|---|---|
| `CONNECT` | `CREATE SESSION` | المستخدمون الذين يتّصلون فقط |
| `RESOURCE` | إنشاء الجداول والمتسلسلات والإجراءات والمُشغِّلات والأنواع | موروث من الإصدارات القديمة |
| `DB_DEVELOPER_ROLE` (23ai) | الصلاحيات المعتادة للمطوّر | حسابات التطوير، مثل `EDUGEST` |
| `DBA` | جميع صلاحيات الإدارة | للمسؤولين فقط. ولا يُمنَح للتطبيقات أبدًا |

### 10.5 سياسات كلمات المرور: الملفّات التعريفية (profiles)

```sql
CREATE PROFILE staff_profile LIMIT
    FAILED_LOGIN_ATTEMPTS 5       -- lock after 5 failed attempts
    PASSWORD_LOCK_TIME    1/24    -- for 1 hour
    PASSWORD_LIFE_TIME    180     -- expiry in days
    PASSWORD_REUSE_MAX    5;      -- do not reuse the last 5

ALTER USER prof_marta PROFILE staff_profile;
```

### 10.6 الاستعلام عن المستخدمين والصلاحيات

| العرض | المعلومات |
|---|---|
| `USER_SYS_PRIVS`، `USER_ROLE_PRIVS` | صلاحيات النظام والأدوار للمستخدم المتّصل |
| `USER_TAB_PRIVS` | صلاحيات الكائنات التي منحها المستخدم أو تلقّاها |
| `ROLE_TAB_PRIVS`، `ROLE_SYS_PRIVS` | الصلاحيات المتضمَّنة في الأدوار |
| `SESSION_PRIVS`، `SESSION_ROLES` | الصلاحيات النشطة في الجلسة الحالية |
| `DBA_USERS`، `DBA_ROLE_PRIVS` | (الإدارة) جميع المستخدمين وأدوارهم |

### 10.7 تدابير حماية أخرى

- **مصادقة قوية:** كلمات مرور طويلة، وملفّات تعريفية بانتهاء صلاحية وقفل، وحسابات شخصية (لا مستخدمين مشتركين).
- **حماية بيانات الاعتماد:** لا تكتب كلمات المرور أبدًا في الشيفرة المصدرية ولا ترفعها إلى Git. استخدم متغيّرات البيئة أو مديري الأسرار.
- **اتّصالات آمنة:** شفّر حركة المرور بـ TLS (في Oracle، *Native Network Encryption* أو TCPS).
- **تعريض الخدمات:** يجب **ألّا** يكون المنفذ 1521 قابلًا للوصول من الإنترنت؛ بل من خوادم التطبيقات فقط.
- **النسخ الاحتياطية:** Oracle Data Pump (`expdp`/`impdp`) لتصدير المخطّطات وRMAN للنسخ الاحتياطية الفيزيائية. والنسخة الاحتياطية التي لم تجرّب استعادتها ليست نسخة احتياطية.
- **البيانات الشخصية:** العروض والصلاحيات على مستوى العمود للامتثال لمبدأ **تقليل البيانات** في اللائحة العامة لحماية البيانات (GDPR) (UD01).

#### ورشة الأدوار والصلاحيات

صمّم دورًا، وامنحه لمستخدم، وتحقّق من التعليمات التي يستطيع تنفيذها. والأخطاء (`ORA-01031`، `ORA-00942`، `ORA-01045`) هي التي يعيدها Oracle.

{{< privilegios >}}

> [!WARNING]
> `SELECT ANY TABLE` و`GRANT ... WITH ADMIN OPTION` صلاحيات واسعة جدًا. لا تمنحها إلا عند وجود سبب مبرَّر وموثَّق: فمبدأ **أدنى الصلاحيات** ممارسة أمنية جيّدة ومتطلّب من متطلّبات حماية البيانات.

{{< quiz >}}
- q: "لدى مستخدم صلاحية `SELECT` على `STUDENT` لكنه يتلقّى ORA-01045 عند الاتّصال. ما الذي ينقصه؟"
  options: ["الصلاحية `SELECT ANY TABLE`", "صلاحية النظام `CREATE SESSION`", "تعليمة `COMMIT`", "مرادف عام (public synonym)"]
  answer: 1
  explain: "يعني ORA-01045 أن المستخدم لا يملك `CREATE SESSION`: ودونها لا يستطيع الاتّصال، مهما كانت صلاحيات الكائنات التي يملكها."
- q: "ما الميزة الرئيسية لتجميع الصلاحيات في دور؟"
  options: ["تُنفَّذ الاستعلامات أسرع", "تُدار الأذونات حسب الوظيفة، لا مستخدمًا مستخدمًا", "يُغني عن كلمات المرور", "يتيح تجاوز مبدأ أدنى الصلاحيات"]
  answer: 1
  explain: "مع الأدوار تُمنَح مجموعة متّسقة من الأذونات أو تُسحَب دفعة واحدة، ممّا يقلّل الأخطاء ويسهّل التدقيق."
{{< /quiz >}}

---

## 11. قاموس البيانات

القاموس هو فهرس نظام الإدارة (catalogue): يصف جميع الكائنات. وهو الوسيلة **للتحقّق** ممّا أُنشئ.

| البادئة | تعرض | مثال |
|---|---|---|
| `USER_` | الكائنات **في مخطّطك** | `USER_TABLES` |
| `ALL_` | الكائنات **التي يمكنك الوصول إليها** | `ALL_TABLES` |
| `DBA_` | **جميع** الكائنات (يتطلّب صلاحيات) | `DBA_TABLES` |

```sql
SELECT table_name FROM user_tables ORDER BY 1;
SELECT column_name, data_type, data_length, data_precision, data_scale, nullable
FROM   user_tab_columns WHERE table_name = 'STUDENT' ORDER BY column_id;
SELECT index_name, index_type, uniqueness FROM user_indexes WHERE table_name = 'STUDENT';
SELECT view_name, text FROM user_views;
SELECT object_name, object_type, status FROM user_objects ORDER BY object_type;
```

---

## 12. المعالجات والأدوات الرسومية

يطلب المعيار RA2.h أن تستخدم **المعالجات والأدوات الرسومية ولغتَي DDL وDCL**.

| المهمّة | في SQL Developer | ما يجب أن تتحقّق منه |
|---|---|---|
| إنشاء جدول | انقر بالزر الأيمن على *Tables* ← *New Table* (الوضع المتقدّم للقيود) | تبويب **DDL**: الشيفرة التي ستُنفَّذ |
| عرض البنية | انقر نقرًا مزدوجًا على الجدول ← تبويبات *Columns* و*Constraints* و*Indexes* و*DDL* | أسماء القيود |
| إنشاء مستخدم | نافذة *DBA* ← *Security* ← *Users* ← *Create* | الحدّ الأدنى من الصلاحيات |
| توليد المخطّط الكامل | *Data Modeler* ← النموذج العلائقي ← *Generate DDL* | ترتيب الإنشاء والأسماء |

> [!TIP]
> استخدم المعالج **لتعلّم** الصياغة وللمهام العارضة، لكن احفظ دائمًا **سكربت SQL** الذي يولّده. فالسكربت يُدار إصداره في Git، ويُراجَع، ويمكن تكراره على خادم آخر، ويوثّق بالضبط ما أُنجز. أمّا النقرة فلا.

---

## 13. الأخطاء الشائعة

| الخطأ | الرسالة | السبب والحلّ |
|---|---|---|
| إنشاء مفتاح أجنبي إلى جدول غير موجود | ORA-00942 *table or view does not exist* | أنشئ الجدول الأب أولًا أو أضف المفتاح الأجنبي بـ `ALTER TABLE` |
| مفتاح أجنبي إلى عمود ليس PK/UNIQUE | ORA-02270 *no matching unique or primary key* | يجب أن يكون العمود المُشار إليه PK أو UNIQUE |
| أنواع مختلفة في FK وPK | يعمل، لكنه يسبّب تحويلات وأخطاء | صرّح بالمفتاح الأجنبي **بالنوع والحجم نفسيهما** للمفتاح الأساسي |
| حذف جدول مُشار إليه | ORA-02449 *unique/primary keys referenced by foreign keys* | `DROP TABLE ... CASCADE CONSTRAINTS` أو احذف الجداول الأبناء أولًا |
| استخدام `ADD COLUMN` | ORA-00904 *invalid identifier* | في Oracle تُكتب `ALTER TABLE t ADD (col type)` |
| اسم قيد مكرّر | ORA-02264 *name already used by an existing constraint* | أسماء القيود فريدة في المخطّط بأكمله |
| سلسلة فارغة في عمود `NOT NULL` | ORA-01400 | في Oracle `''` هي `NULL` |

---

{{< tarjetas titulo="راجع مصطلحات UD05" >}}
- t: "DDL"
  d: "لغة تعريف البيانات: CREATE وALTER وDROP."
- t: "DCL"
  d: "لغة التحكّم بالبيانات: GRANT وREVOKE."
- t: "المفتاح الأساسي"
  d: "قيد يعرّف كل صف: فريد وغير فارغ."
- t: "المفتاح الأجنبي"
  d: "قيد يشترط وجود القيمة في الجدول المُشار إليه."
- t: "CHECK"
  d: "قيد يتحقّق من شرط على قيم الصف."
- t: "العرض"
  d: "استعلام مُسمّى ومخزَّن يُستخدَم كما لو كان جدولًا."
- t: "أدنى الصلاحيات"
  d: "منح كل مستخدم الأذونات التي يحتاج إليها فقط."
{{< /tarjetas >}}

## 14. الملخّص

- تعرّف DDL البنية، وتتحكّم DCL في الوصول. وفي Oracle، كل تعليمة DDL تُثبِّت المعاملة الحالية.
- يخزّن Oracle الجداول في مقاطع داخل *مساحات الجداول*، في كتل بيانات؛ ولكل صف `ROWID`.
- اختر الأنواع بحسب استخدامها: `VARCHAR2` و`CHAR` و`NUMBER(p,s)` و`DATE`/`TIMESTAMP`، ومنذ 23ai `BOOLEAN`. وفي Oracle، `''` هي `NULL`.
- نفّذ جميع قيود التصميم **بأسماء**: `PRIMARY KEY` و`UNIQUE` و`FOREIGN KEY` و`NOT NULL` و`CHECK`.
- تعدّل `ALTER TABLE` البنية؛ أمّا `DROP` و`TRUNCATE` فمدمّرتان.
- تولّد أعمدة الهوية والمتسلسلات مفاتيح اصطناعية؛ وتسرّع الفهارس عمليات البحث على حساب إبطاء الكتابة.
- تبسّط العروض الوصول وتحميه. ويطبّق المستخدمون والصلاحيات والأدوار مبدأ أدنى الصلاحيات.
- يتيح لك قاموس البيانات التحقّق من كل ما أنشأته.

---

## 15. التقييم الذاتي

{{< quiz >}}
- q: "ما نوع البيانات الأنسب لرمز بريدي إسباني مثل 03690؟"
  options: ["NUMBER(5)", "CHAR(5)", "BINARY_DOUBLE", "DATE"]
  answer: 1
  explain: "لا تُجري عليه حسابات وطوله ثابت. ولو خُزِّن عددًا لفقد **صفره البادئ**."
- q: "أُدرِجت القيمة 123.456 في عمود من النوع NUMBER(5,2). ماذا يحدث؟"
  options: ["تُخزَّن 123.46", "تُخزَّن 123", "خطأ: القيمة كبيرة جدًا", "تُخزَّن 123.456"]
  answer: 0
  explain: "يقبل NUMBER(5,2) حتى 999.99. القيمة تتّسع و**تُقرَّب** إلى منزلتين عشريتين: 123.46."
- q: "بعد تنفيذ INSERT دون تثبيت، نُفِّذت CREATE TABLE ثم ROLLBACK. ماذا يحدث لـ INSERT؟"
  options: ["يُتراجَع عنه", "يُثبَّت بفعل COMMIT الضمني لتعليمة DDL", "يبقى معلّقًا", "يسبّب خطأ"]
  answer: 1
  explain: "في Oracle، كل تعليمة DDL تُجري **COMMIT ضمنيًا**. ولم يعد بالإمكان التراجع عن INSERT."
- q: "أي قيد يسمح بعدّة قيم NULL لكن لا يسمح بأي قيمة مكرّرة؟"
  options: ["PRIMARY KEY", "UNIQUE", "NOT NULL", "FOREIGN KEY"]
  answer: 1
  explain: "يمنع UNIQUE تكرار القيم غير الفارغة. ولهذا فإن `tutor_id` في STUDENT_GROUP هو UNIQUE: إذ يمكن أن توجد عدّة مجموعات دون مرشد."
- q: "يوجد CHECK (mark BETWEEN 0 AND 10) وأُدرِج صف قيمة mark فيه NULL. ماذا يحدث؟"
  options: ["الخطأ ORA-02290", "يُدرَج: الشرط مجهول وCHECK يقبله", "يُدرَج بالقيمة 0 في mark", "الخطأ ORA-01400"]
  answer: 1
  explain: "لا يرفض CHECK إلا الصفوف التي يكون فيها الشرط **خاطئًا**. وإذا كان يجب أن تكون القيمة إلزامية، فلا بدّ من NOT NULL."
- q: "ما الصياغة الصحيحة في Oracle لإضافة عمود؟"
  options: ["ALTER TABLE student ADD COLUMN nickname VARCHAR2(30);", "ALTER TABLE student ADD (nickname VARCHAR2(30));", "UPDATE TABLE student ADD nickname;", "ALTER student INSERT nickname VARCHAR2(30);"]
  answer: 1
  explain: "لا يستخدم Oracle الكلمة COLUMN في ADD. وتتيح لك الأقواس إضافة عدّة أعمدة دفعة واحدة."
- q: "ماذا يفعل WITH CHECK OPTION في العرض؟"
  options: ["يجعل العرض للقراءة فقط", "يمنع إدراج صفوف أو تعديلها إذا لم تستوفِ شرط WHERE في العرض", "يتحقّق من المفاتيح الأجنبية", "يُنشئ فهرسًا"]
  answer: 1
  explain: "يضمن أن تبقى الصفوف المعدَّلة عبر العرض مرئية فيه."
- q: "يحتاج تطبيق ويب فقط إلى الاستعلام عن التسجيلات وإدراجها. أي خيار يطبّق مبدأ أدنى الصلاحيات؟"
  options: ["اتّصاله بوصفه SYSTEM", "منحه الدور DBA", "إنشاء مستخدم لديه SELECT وINSERT على الجداول اللازمة", "منحه SELECT ANY TABLE وINSERT ANY TABLE"]
  answer: 2
  explain: "صلاحيات الكائنات الضرورية فقط، على الكائنات المحدّدة. أمّا صلاحيات ANY فتؤثّر في جميع المخطّطات."
- q: "ما الفرق بين WITH ADMIN OPTION وWITH GRANT OPTION عند السحب؟"
  options: ["لا فرق", "سحب صلاحية مُنحت WITH GRANT OPTION يكون متتاليًا؛ أمّا مع ADMIN OPTION فلا", "يُستخدَم ADMIN OPTION للجداول وGRANT OPTION للأدوار", "لا يمكن سحب GRANT OPTION"]
  answer: 1
  explain: "صلاحيات الكائنات الممنوحة WITH GRANT OPTION تُسحَب بشكل متتالٍ. أمّا صلاحيات النظام أو الأدوار الممنوحة WITH ADMIN OPTION فلا."
- q: "لماذا يُنصَح بإنشاء فهرس على مفتاح أجنبي في Oracle؟"
  options: ["لأن Oracle لا يسمح بمفاتيح أجنبية دون فهرس", "لأن Oracle لا يُنشئه تلقائيًا، وهو يسرّع عمليات JOIN والحذف في الجدول الأب", "لأنه يجعل المفتاح الأجنبي فريدًا", "لا يُنصَح به أبدًا"]
  answer: 1
  explain: "يفهرس Oracle تلقائيًا PK وUNIQUE، لكن لا يفهرس FK. ودون فهرس، يمسح كل حذف في الجدول الأب الجدول الابن بأكمله ويقفل أكثر من اللازم."
{{< /quiz >}}

### التقييم الذاتي الموسّع

اختباران إضافيان لترسيخ الوحدة. تحقّق من إجاباتك في النهاية: كل سؤال يشرح لماذا الإجابة صحيحة، ويمكنك إعادة ضبطها وتكرارها كلّما شئت.

#### الاختبار A · الأنواع والجداول والقيود (Oracle)

{{< quiz >}}
- q: "في Oracle، ما نوع البيانات الموصى به للسلاسل النصية متغيّرة الطول؟"
  options: ["`CHAR`", "`VARCHAR2`", "`TEXT`", "`STRING`"]
  answer: 1
  explain: "`VARCHAR2(n)` هو نوع النص المتغيّر في Oracle. أمّا `CHAR(n)` فيُكمِل بالفراغات حتى n؛ و`TEXT` و`STRING` غير موجودين في Oracle."
- q: "ماذا يفعل `NUMBER(7,2)`؟"
  options: ["يخزّن حتى 7 أرقام إجمالًا، منها منزلتان عشريتان (الحدّ الأقصى 99999.99)", "يخزّن 7 أرقام صحيحة ومنزلتين عشريتين (حتى 9999999.99)", "يخزّن سلسلة من 7 محارف", "يخزّن تاريخًا"]
  answer: 0
  explain: "العدد الأول هو الدقّة (إجمالي الأرقام)؛ والثاني هو المقياس (المنازل العشرية). فيبقى 5 أرقام للجزء الصحيح."
- q: "أي قيد يمنع أن يحتوي عمود على قيم مكرّرة لكنه **يسمح** بالقيم الفارغة؟"
  options: ["`PRIMARY KEY`", "`UNIQUE`", "`NOT NULL`", "`CHECK`"]
  answer: 1
  explain: "`PRIMARY KEY` يكافئ `UNIQUE` + `NOT NULL`. وفي Oracle، يقبل `UNIQUE` عدّة قيم فارغة."
- q: "ماذا تفعل `ALTER TABLE student ADD CONSTRAINT ck_mark CHECK (mark BETWEEN 0 AND 10)`؟"
  options: ["تضيف عمودًا", "تضيف قاعدة ترفض الدرجات خارج النطاق 0-10", "تحذف الدرجات غير الصالحة الموجودة", "تُنشئ فهرسًا"]
  answer: 1
  explain: "لو كانت هناك صفوف تخرق القاعدة مسبقًا، لفشلت التعليمة (ما لم يُنشأ القيد بـ `NOVALIDATE`)."
- q: "ما التعليمة الصحيحة لحذف جدول مع قيود المفاتيح الأجنبية التي تشير إليه؟"
  options: ["`DELETE TABLE t`", "`DROP TABLE t CASCADE CONSTRAINTS`", "`REMOVE TABLE t`", "`TRUNCATE TABLE t CASCADE`"]
  answer: 1
  explain: "`DROP TABLE` تعليمة DDL ولا يمكن التراجع عنها بـ ROLLBACK (إلا من سلّة المحذوفات بـ `FLASHBACK`)."
- q: "ماذا يحدث إذا عرّفت مفتاحًا أجنبيًا بـ `ON DELETE CASCADE` وحذفت الصف الأب؟"
  options: ["يُرفَض الحذف", "تُحذَف الصفوف الأبناء أيضًا", "تبقى الصفوف الأبناء مع ضبط المفتاح على NULL", "يُحذَف الجدول الابن"]
  answer: 1
  explain: "كان `ON DELETE SET NULL` سيضبط المفتاح الأجنبي على قيمة فارغة. ودون أي بند، يرفض Oracle الحذف (ORA-02292)."
{{< /quiz >}}

#### الاختبار B · الكائنات والصلاحيات والقاموس

{{< quiz >}}
- q: "فيمَ تُستخدَم **المتسلسلة** (`CREATE SEQUENCE`)؟"
  options: ["لترتيب الصفوف", "لتوليد قيم عددية فريدة، عادةً للمفاتيح الأساسية", "لنسخ الجداول", "لتشفير البيانات"]
  answer: 1
  explain: "منذ Oracle 12c توجد أيضًا أعمدة الهوية (`GENERATED ... AS IDENTITY`)، التي تستخدم متسلسلة داخلية."
- q: "**الفهرس** على عمود…"
  options: ["يسرّع عمليات بحث معيّنة لكنه يشغل مساحة ويبطّئ الكتابة", "يسرّع كل شيء دائمًا", "يمنع دائمًا القيم المكرّرة", "يحلّ محلّ المفتاح الأساسي"]
  answer: 0
  explain: "يُنشئ Oracle تلقائيًا فهرسًا لكل PRIMARY KEY وUNIQUE؛ أمّا المفاتيح الأجنبية فينبغي فهرستها صراحةً إذا كانت الاستعلامات تستخدمها."
- q: "**العرض** هو…"
  options: ["نسخة فيزيائية من الجدول", "استعلام مُسمّى ومخزَّن يُستخدَم كما لو كان جدولًا", "نوع من الفهارس", "مستخدم خاصّ"]
  answer: 1
  explain: "تبسّط العروض الاستعلامات وتحدّ من الأعمدة أو الصفوف التي يراها كل مستخدم. ولا تخزّن بيانات (باستثناء العروض المادّية)."
- q: "أي تعليمة تمنح المستخدم `ana` إذن القراءة على الجدول `student`؟"
  options: ["`GRANT SELECT ON student TO ana;`", "`ALLOW SELECT student ana;`", "`REVOKE SELECT ON student FROM ana;`", "`CREATE USER ana SELECT;`"]
  answer: 0
  explain: "`GRANT` تمنح و`REVOKE` تسحب. وهي DCL (التحكّم بالبيانات)."
- q: "ينصّ مبدأ **أدنى الصلاحيات** على أن…"
  options: ["يملك كل مستخدم فقط الأذونات الضرورية لعمله", "يكون جميع المستخدمين DBA", "تُمنَح الأذونات للجميع افتراضيًا", "تُورَث الصلاحيات من نظام التشغيل"]
  answer: 0
  explain: "يقلّل الضرر المحتمل الناجم عن الأخطاء أو الوصول غير المصرّح به. وتساعد **الأدوار** على تجميع الصلاحيات."
- q: "أي عرض من عروض قاموس البيانات يتيح لك رؤية جداول المستخدم الحالي؟"
  options: ["`USER_TABLES`", "`ALL_USERS_ONLY`", "`TABLES_NOW`", "`DUAL`"]
  answer: 0
  explain: "يعرض `USER_*` كائناتك الخاصة، و`ALL_*` الكائنات التي يمكن الوصول إليها، و`DBA_*` جميعها (يتطلّب صلاحيات)."
{{< /quiz >}}

## المراجع

- [Oracle AI Database 26ai: SQL Language Reference](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/).
- [Oracle AI Database 26ai: Database Concepts, *Logical Storage Structures*](https://docs.oracle.com/en/database/oracle/oracle-database/26/cncpt/).
- [Oracle AI Database 26ai: Security Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/dbseg/).
