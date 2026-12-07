---
title: "استعلامات على جدول واحد (الجزء الأول)"
weight: 1
bookToc: true
---

# UD06 · الاستعلامات على جدول واحد والدوال

## ملخّص الوحدة

الاستعلام هو العملية الأكثر تكرارًا في أي قاعدة بيانات. ستتعلّم في هذه الوحدة عبارة `SELECT` مطبَّقةً على **جدول واحد**: اختيار الأعمدة (الإسقاط، projection)، وتصفية الصفوف (الاختيار، selection)، والترتيب، وإزالة التكرارات، والتعامل مع القيم الفارغة (NULL)، وتحويل البيانات باستخدام **الدوال** التي يوفّرها Oracle. وفي UD06 سنجمع بين عدة جداول ونجمّع النتائج.

تُنفَّذ جميع الأمثلة على المخطط المرجعي **EDUGEST** المحمَّل بـ[سكربتات المشروع](/guia/proyecto-edugest)، وتعرض النتيجة التي يجب أن تحصل عليها.

{{< ra "RA3:a,b" "RA5:e" >}}

### الجدول الزمني

تشغل الوحدة **40 ساعة حضورية** (18 نظرية و22 تطبيقية، بما في ذلك اختبار الفصل الثاني). وهي كتلة **الاستعلامات (DML)**، الأكثر وزنًا في الوحدة الدراسية، وتُدرَس على جزأين: **الجزء الأول** (الاستعلامات على جدول واحد والدوال، 19 ساعة) و**الجزء الثاني** (الاستعلامات المتقدمة، 21 ساعة؛ [النظري](/ud06-consultas/ud06-teoria-avanzada)). وهنا تكتسب المهارة في `SELECT` التي ستستخدمها حتى نهاية المقرر.

{{< sesiones unidad="UD06" horas="40" >}}
items:
  - {h: 2, tipo: T, t: "الأدوات وعبارة SELECT. الإسقاط والأسماء المستعارة والدمج وDISTINCT", ref: "§1 و§2"}
  - {h: 2, tipo: P, t: "الاستعلامات الأولى والأدوات", ref: "التمرين 6.1"}
  - {h: 2, tipo: T, t: "الترتيب والاختيار بـ WHERE: المقارنة وLIKE والعوامل المنطقية", ref: "§3 و§4 · مختبر SELECT"}
  - {h: 3, tipo: P, t: "استعلامات لمكتب شؤون الطلاب", ref: "التمرين 6.2"}
  - {h: 1, tipo: T, t: "القيمة NULL والمنطق ثلاثي القيم وتحديد عدد الصفوف", ref: "§5 و§6 · محاكي المنطق ثلاثي القيم"}
  - {h: 2, tipo: P, t: "مختبر القيم الفارغة", ref: "التمرين 6.3"}
  - {h: 2, tipo: T, t: "دوال الصفوف: النصية والرقمية ودوال التاريخ والتحويل وCASE", ref: "§7"}
  - {h: 1, tipo: T, t: "التعابير النمطية وDECODE", ref: "§7.5 و§7.6"}
  - {h: 3, tipo: P, t: "دوال للتقارير", ref: "التمرين 6.4"}
  - {h: 1, tipo: P, t: "التحقق من البيانات باستخدام SQL", ref: "التمرين 6.5"}
  - {h: 2, tipo: T, t: "الدوال التجميعية وGROUP BY وHAVING", ref: "§1 و§2 · مختبر التجميع"}
  - {h: 1, tipo: P, t: "الاستعلامات التلخيصية", ref: "التمرين 6.6"}
  - {h: 2, tipo: T, t: "الربط الداخلي: INNER JOIN وعدة جداول", ref: "§3 · مختبر الربط"}
  - {h: 2, tipo: P, t: "الربط خطوة بخطوة", ref: "التمرين 6.7"}
  - {h: 2, tipo: T, t: "الربط الخارجي والربط الذاتي", ref: "§4 و§5"}
  - {h: 1, tipo: P, t: "تقارير لرئاسة الدراسات", ref: "التمرين 6.8"}
  - {h: 2, tipo: T, t: "الاستعلامات الفرعية وEXISTS وWITH", ref: "§6"}
  - {h: 2, tipo: P, t: "الاستعلامات الفرعية", ref: "التمرين 6.9"}
  - {h: 1, tipo: T, t: "العروض مع الربط وعوامل المجموعات", ref: "§7 و§8"}
  - {h: 1, tipo: T, t: "الدوال التحليلية وتحسين الاستعلامات", ref: "§9 و§10"}
  - {h: 1, tipo: P, t: "التحسين: القياس قبل وبعد", ref: "التمرين 6.11"}
  - {h: 1, tipo: P, t: "الاختيارات المتعددة والعروض", ref: "التمرين 6.10"}
  - {h: 3, tipo: E, t: "اختبار الفصل الثاني والمراجعة", ref: ""}
autonomo:
  - "مشروع EduGest · UD06 (استعلامات يومية)"
  - "توسيعات التمارين من 6.2 إلى 6.5"
  - "التمرين 6.12 (تحدٍّ: لوحة المعلومات)"
  - "مشروع EduGest · UD06 (تقارير لمكتب شؤون الطلاب ورئاسة الدراسات)"
  - "توسيع الدوال التحليلية"
{{< /sesiones >}}

> [!IMPORTANT]
> الاستعلامات **تُتعلَّم بكتابتها**. قبل تنفيذ كل استعلام، توقّع عدد الصفوف التي سيعيدها ولماذا؛ ثم تحقّق من ذلك. تحاكي المختبرات التفاعلية سلوك Oracle على بيانات EduGest الحقيقية، لكنها لا تغني عن نظام إدارة قواعد بيانات حقيقي.

### أهداف التعلم

في نهاية هذه الوحدة ستكون قادرًا على:

- التعرّف على الأدوات وعلى بنود (clauses) عبارة `SELECT`.
- اختيار الأعمدة وحساب التعابير واستخدام الأسماء المستعارة (aliases).
- تصفية الصفوف بعوامل المقارنة والعوامل المنطقية و`BETWEEN` و`IN` و`LIKE` و`IS NULL`.
- ترتيب النتائج وتحديد عدد الصفوف.
- الاستدلال بالمنطق ثلاثي القيم الذي يُدخله `NULL`.
- استخدام دوال Oracle النصية والرقمية ودوال التاريخ والتحويل والدوال الشرطية.

> [!TIP]
> **جهّز جلستك** كي تظهر التواريخ والأرقام كما في هذه الملاحظات. نفّذ ما يلي عند الاتصال:
>
> ```sql
> ALTER SESSION SET NLS_DATE_FORMAT = 'DD/MM/YYYY';
> ALTER SESSION SET NLS_NUMERIC_CHARACTERS = '.,';
> ```
>
> صيغة العرض **لا** تغيّر البيانات المخزّنة، بل طريقة عرضها فقط.

---

{{< sesion n="1" h="2" tipo="t" >}}الأدوات وSELECT والإسقاط{{< /sesion >}}

## 1. أدوات الاستعلام وعباراته

للاستعلام في قاعدة بيانات Oracle يمكنك استخدام:

| الأداة | الاستخدام |
|---|---|
| **SQL Worksheet** في SQL Developer أو VS Code | كتابة الاستعلامات وتنفيذها (`Ctrl+Enter`)؛ تظهر النتيجة في شبكة |
| **Query Builder** في SQL Developer | بناء الاستعلام بسحب الجداول وتحديد الأعمدة؛ ويولّد SQL |
| **SQLcl / SQL\*Plus** | سطر الأوامر؛ مثالي للسكربتات ولحفظ الأدلة بـ `SPOOL` |
| **تبويب Data** لجدول في SQL Developer | عرض المحتوى وتصفيته دون كتابة SQL |

عبارة الاستعلام هي `SELECT`. وشكلها العام، مع جميع البنود التي ستراها في هذه الوحدة والتالية، هو:

```sql
SELECT    [DISTINCT] columns or expressions      -- 5. which columns
FROM      table(s)                               -- 1. where from
WHERE     condition on the rows                  -- 2. which rows
GROUP BY  grouping columns                       -- 3. how to group        (UD06)
HAVING    condition on the groups                -- 4. which groups        (UD06)
ORDER BY  sort criteria                          -- 6. in what order
FETCH FIRST n ROWS ONLY;                         -- 7. how many rows
```

> [!IMPORTANT]
> **ترتيب كتابة الاستعلام** ليس هو **ترتيب تقييمه**. يعالج نظام الإدارة أولًا `FROM`، ثم `WHERE`، و`GROUP BY`، و`HAVING`، و`SELECT`، وأخيرًا `ORDER BY`. ولهذا فإن الاسم المستعار المعرَّف في `SELECT` **يمكن استخدامه في `ORDER BY`** لكن **ليس في `WHERE`**.

---

## 2. الإسقاط: اختيار الأعمدة

### 2.1 كل الأعمدة أو بعضها فقط

```sql
SELECT * FROM programme;
```


| PROGRAMME_CODE | NAME | PROGRAMME_LEVEL | TOTAL_HOURS |
|---|---|---|---|
| DAM | Desarrollo de Aplicaciones Multiplataforma | SUPERIOR | 2000 |
| DAW | Desarrollo de Aplicaciones Web | SUPERIOR | 2000 |
| ASIR | Administración de Sistemas Informáticos en Red | SUPERIOR | 2000 |
| SMR | Sistemas Microinformáticos y Redes | MEDIO | 2000 |

*4 صفوف*


الرمز `*` مفيد للاستكشاف، لكن في تطبيق أو تقرير اكتب دائمًا الأعمدة التي تحتاجها: تكون النتيجة أوضح، وتُنقل بيانات أقل، ولا تتغيّر إذا أضاف أحدهم عمودًا إلى الجدول.

```sql
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAM';
```

### 2.2 التعابير والأسماء المستعارة

يمكن حساب **تعابير** في `SELECT`. ويعطي **الاسم المستعار** اسمًا للعمود الناتج؛ وإذا احتوى على مسافات أو أحرف كبيرة، فيوضع بين علامتَي اقتباس مزدوجتين.

```sql
SELECT code,
       name,
       hours,
       hours / 32            AS hours_per_week,
       ROUND(hours / 32, 1)  AS "Hours/week"
FROM   module
WHERE  programme_code = 'DAW' AND course_year = 2;
```


| CODE | NAME | HOURS | HOURS_PER_WEEK | Hours/week |
|---|---|---|---|---|
| 0612 | Desarrollo web en entorno cliente | 140 | 4.375 | 4.4 |
| 0613 | Desarrollo web en entorno servidor | 160 | 5 | 5 |
| 0614 | Despliegue de aplicaciones web | 80 | 2.5 | 2.5 |
| 0615 | Diseño de interfaces web | 120 | 3.75 | 3.8 |

*4 صفوف*


### 2.3 الدمج (Concatenation)

يربط العامل `||` بين السلاسل النصية:

```sql
SELECT surnames || ', ' || name AS student, town
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY student;
```


| STUDENT | TOWN |
|---|---|
| Amorós Guillem, Sara | Mutxamel |
| Carbonell Soriano, Elena | El Campello |
| Planelles Marco, Sofía | Elche |
| Sala Brotons, Mateo | Alicante |
| Verdú Castelló, Nicolás | Alicante |

*5 صفوف*


### 2.4 إزالة التكرارات بـ DISTINCT

```sql
SELECT DISTINCT town FROM student ORDER BY town;
```


| TOWN |
|---|
| Alicante |
| El Campello |
| Elche |
| Mutxamel |
| San Vicente del Raspeig |
| Sant Joan d'Alacant |

*6 صفوف*


تنطبق `DISTINCT` على **الصف كاملًا** في النتيجة: `SELECT DISTINCT town, group_code` تعيد التركيبات المختلفة للعمودين.

{{% curiosidad titulo="لاسم الجدول DUAL سبب" %}}
بحسب مبتكره Chuck Weiss، صُمِّم `DUAL` في الأصل بـ **صفّين**، كي يمكن مضاعفة الصفوف بعملية ربط. واليوم لديه صف واحد فقط، لكنه احتفظ بالاسم: ويُستخدم لتقييم التعابير، مثل `SELECT SYSDATE FROM DUAL`.
{{% /curiosidad %}}

### 2.5 الجدول DUAL

`DUAL` جدول خاص في Oracle يحتوي على صف واحد. ويُستخدم لتقييم تعابير لا تعتمد على أي جدول:

```sql
SELECT SYSDATE, 7 * 24 AS hours_per_week, UPPER('edugest') FROM dual;
```

> [!NOTE]
> منذ **Oracle 23ai** أصبح البند `FROM` اختياريًا في هذه الحالات: `SELECT SYSDATE;` تعمل أيضًا. وفي الإصدارات السابقة (وفي الامتحان، إن استخدمت 19c) اكتب `FROM dual`.

---

{{< quiz >}}
- q: "ماذا تعيد `SELECT DISTINCT town FROM student`؟"
  options: ["صفًّا لكل طالب", "كل بلدة مرة واحدة فقط (و`NULL` تُحسب قيمة إضافية)", "البلدات التي ليس فيها طلاب فقط", "خطأ: ينقص `GROUP BY`"]
  answer: 1
  explain: "تزيل `DISTINCT` الصفوف المكرّرة من النتيجة. وهي تعدّ قيمتَي `NULL` متساويتين، لذا يظهر صف فارغ واحد على الأكثر."
- q: "في Oracle 26ai، كيف تقيّم تعبيرًا مثل `1+1` دون الاستعلام عن أي جدول؟"
  options: ["لا يمكن ذلك إلا بـ `FROM dual`", "بـ `FROM dual` (صالحة في كل الإصدارات) أو، منذ 23ai، دون `FROM`", "غير ممكن: كل استعلام يحتاج إلى جدول حقيقي", "بـ `VALUES (1+1)`"]
  answer: 1
  explain: "`DUAL` جدول بصف واحد وعمود واحد. كان Oracle يتطلّب `FROM` حتى 21c؛ ومنذ 23ai يمكن حذفه، لكن في الشيفرة التي يجب أن تكون قابلة للنقل إلى إصدارات سابقة يُستخدم `DUAL`."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}الترتيب والاختيار{{< /sesion >}}

## 3. الترتيب: ORDER BY

```sql
SELECT code, name, programme_code, hours
FROM   module
WHERE  hours > 150
ORDER  BY hours DESC, code;
```


| CODE | NAME | PROGRAMME_CODE | HOURS |
|---|---|---|---|
| 0485 | Programación | DAM | 256 |
| 0485 | Programación | DAW | 256 |
| 0369 | Implantación de sistemas operativos | ASIR | 224 |
| 0370 | Planificación y administración de redes | ASIR | 192 |
| 0372 | Gestión de bases de datos | ASIR | 160 |
| 0483 | Sistemas informáticos | DAM | 160 |
| 0483 | Sistemas informáticos | DAW | 160 |
| 0484 | Bases de datos | DAM | 160 |
| 0484 | Bases de datos | DAW | 160 |
| 0613 | Desarrollo web en entorno servidor | DAW | 160 |

*10 صفوف*


- `ASC` (الافتراضي) يرتّب من الأصغر إلى الأكبر، و`DESC` من الأكبر إلى الأصغر.
- مع عدة أعمدة، لا يحسم العمود الثاني إلا عند وجود تعادل في الأول.
- يمكنك الترتيب حسب **اسم مستعار** أو حسب تعبير.
- في Oracle، تأتي قيم `NULL` **أخيرًا** في الترتيب التصاعدي و**أولًا** في التنازلي. ويمكنك تغيير ذلك بـ `NULLS FIRST` أو `NULLS LAST`.

> [!WARNING]
> **دون `ORDER BY`، لا يكون ترتيب الصفوف مضمونًا.** حتى لو ظهرت اليوم مرتّبة حسب المفتاح الأساسي، فقد تظهر غدًا بترتيب مختلف.
>
> إضافة إلى ذلك، يعتمد ترتيب النصوص التي تحوي علامات تشكيل على معامل الجلسة `NLS_SORT`. فبالقيمة الافتراضية (`BINARY`) تُرتَّب "Álex" **بعد** "Zoe". ومع `ALTER SESSION SET NLS_SORT = SPANISH;` تُرتَّب كما في القاموس. إذا ظهرت نتائجك بترتيب مختلف عن الملاحظات، فتحقّق من هذا المعامل.

---

{{% paso-a-paso titulo="الترتيب الذي يقيّم به Oracle عبارة SELECT بسيطة" %}}
{{% etapa titulo="1. FROM" %}}
يقرّر أولًا **من أين** تأتي الصفوف: `FROM student`. ولهذا لا يمكن بعدُ استخدام اسم مستعار لعمود معرَّف في SELECT.
{{% /etapa %}}
{{% etapa titulo="2. WHERE" %}}
يستبعد الصفوف التي لا تحقق الشرط: `WHERE mark >= 5`. لا توجد هنا إلا أعمدة الجدول.
{{% /etapa %}}
{{% etapa titulo="3. SELECT" %}}
يحسب التعابير والأسماء المستعارة للأعمدة المعروضة: `SELECT name, mark * 10 AS out_of_100`.
{{% /etapa %}}
{{% etapa titulo="4. ORDER BY" %}}
يرتّب النتيجة. وهو البند **الوحيد** الذي يمكنه استخدام الأسماء المستعارة من SELECT.
{{% /etapa %}}
{{% etapa titulo="5. حدّ الصفوف" %}}
أخيرًا تُقتطع النتيجة بـ `FETCH FIRST n ROWS ONLY`. وفي UD06 سيُضاف `GROUP BY` و`HAVING` بين WHERE وSELECT.
{{% /etapa %}}
{{% /paso-a-paso %}}

## 4. الاختيار: تصفية الصفوف بـ WHERE

### 4.1 عوامل المقارنة

| العامل | المعنى | مثال |
|---|---|---|
| `=` | يساوي | `group_code = '1DAM'` |
| `<>` أو `!=` | لا يساوي | `shift <> 'M'` |
| `<`، `>`، `<=`، `>=` | أصغر من، أكبر من... | `final_mark >= 5` |
| `BETWEEN a AND b` | بين a وb، **مع تضمين الحدّين** | `hours BETWEEN 100 AND 160` |
| `IN (list)` | يساوي أحد عناصر القائمة | `programme_code IN ('DAM', 'DAW')` |
| `LIKE pattern` | يطابق نمطًا | `surnames LIKE 'B%'` |
| `IS NULL` / `IS NOT NULL` | فارغ (أو غير فارغ) | `group_code IS NULL` |

```sql
SELECT name, surnames, town
FROM   student
WHERE  town = 'Mutxamel'
ORDER  BY surnames;
```


| NAME | SURNAMES | TOWN |
|---|---|---|
| Martina | Alemany Vidal | Mutxamel |
| Sara | Amorós Guillem | Mutxamel |
| Irene | Belda Iborra | Mutxamel |
| Hugo | Brotons Iborra | Mutxamel |
| Álex | Tomás Vidal | Mutxamel |
| Alba | Torregrosa Planelles | Mutxamel |

*6 صفوف*


> [!WARNING]
> مقارنات النصوص **حسّاسة لحالة الأحرف**: `town = 'mutxamel'` لا تعيد شيئًا. وللمقارنة دون التمييز بين الأحرف الكبيرة والصغيرة استخدم `UPPER(town) = 'MUTXAMEL'`.

### 4.2 الأنماط بـ LIKE

| محرف البدل | المعنى | مثال | يطابق |
|---|---|---|---|
| `%` | أي تسلسل من المحارف (حتى الفارغ) | `'B%'` | Belda، Brotons |
| `_` | محرف واحد بالضبط | `'_DAM'` | 1DAM، 2DAM |

```sql
SELECT name, surnames
FROM   student
WHERE  surnames LIKE 'B%'
ORDER  BY surnames;
```


| NAME | SURNAMES |
|---|---|
| Irene | Belda Iborra |
| Lucía | Belda Quiles |
| Hugo | Brotons Iborra |
| Andrea | Brotons Soriano |

*4 صفوف*


للبحث عن `%` أو `_` حرفيًا استخدم `ESCAPE`: `email LIKE '%\_%' ESCAPE '\'` تجد عناوين البريد التي تحتوي على شرطة سفلية.

### 4.3 العوامل المنطقية والأسبقية

يُقيَّم `NOT` قبل `AND`، و`AND` قبل `OR`. استخدم دائمًا **الأقواس** عندما تمزج بين `AND` و`OR`.

```sql
-- Failed enrolments in modules 2 or 8
SELECT enrolment_id, student_id, final_mark
FROM   enrolment
WHERE  final_mark < 5
AND    module_id IN (2, 8)
ORDER  BY enrolment_id;
```


| ENROLMENT_ID | STUDENT_ID | FINAL_MARK |
|---|---|---|
| 10002 | 1 | 4.75 |
| 10007 | 2 | 4.75 |
| 10038 | 8 | 4 |

*3 صفوف*


{{% details title="ماذا ستعيد `WHERE final_mark < 5 AND module_id = 2 OR module_id = 8`؟" %}}
بسبب الأسبقية، تُقيَّم على أنها `(final_mark < 5 AND module_id = 2) OR module_id = 8`: ستعيد حالات الرسوب في الوحدة 2 **وجميع** التسجيلات في الوحدة 8، ناجحة كانت أم لا. ولهذا تحتاج إلى الأقواس، أو إلى `IN`.
{{% /details %}}

#### مختبر `SELECT`

ابنِ استعلامًا على الجدول `STUDENT` باختيار الأعمدة والشروط والترتيب. وقارن النتيجة بما توقّعته.

{{< select-lab >}}

> [!WARNING]
> لا تُقيَّم `WHERE a OR b AND c` من اليسار إلى اليمين: لـ `AND` أسبقية أعلى من `OR`. استخدم دائمًا الأقواس عندما تمزج بينهما.

{{< quiz >}}
- q: "`WHERE name LIKE 'M_ría'`: ما السلاسل التي تطابق النمط؟"
  options: ["التي تبدأ بـ M وتنتهي بـ ría، مع أي عدد من المحارف بينهما", "التي فيها محرف واحد بالضبط بين `M` و`ría` (María، Mería...)", "السلسلة الحرفية `M_ría` فقط", "لا شيء: `_` غير مسموح في `LIKE`"]
  answer: 1
  explain: "يمثّل `%` صفرًا أو أكثر من المحارف، ويمثّل `_` محرفًا واحدًا بالضبط."
- q: "ما الطريقة الصحيحة لإيجاد التسجيلات التي ليس لها علامة؟"
  options: ["`WHERE final_mark = NULL`", "`WHERE final_mark IS NULL`", "`WHERE final_mark == NULL`", "`WHERE NOT final_mark`"]
  answer: 1
  explain: "أي مقارنة مع `NULL` باستخدام `=` تعطي `UNKNOWN`، و`WHERE` لا يحتفظ إلا بالصفوف `TRUE`. يجب استخدام `IS NULL`."
{{< /quiz >}}

---

{{< sesion n="5" h="2" tipo="t" >}}القيمة NULL{{< /sesion >}}

{{% curiosidad titulo="NULL ليست صفرًا ولا \"فراغًا\"" %}}
تعني `NULL` "قيمة مجهولة". ولهذا فإن `NULL = NULL` ليست صحيحة بل مجهولة، ولهذا تستخدم SQL منطقًا **ثلاثي القيم**: صحيح، وخطأ، ومجهول.
{{% /curiosidad %}}

## 5. القيمة NULL

تعني `NULL` **"قيمة مجهولة أو غير منطبقة"**. وهي ليست صفرًا ولا سلسلة فارغة: إنها غياب القيمة.

### 5.1 المنطق ثلاثي القيم

أي مقارنة مع `NULL` تعطي النتيجة **مجهول** (`UNKNOWN`)، و`WHERE` لا يعيد إلا الصفوف التي يكون شرطها **صحيحًا**.

| A | B | A AND B | A OR B | NOT A |
|---|---|---|---|---|
| T | T | T | T | F |
| T | F | F | T | F |
| T | ? | ? | T | F |
| F | ? | F | ? | T |
| ? | ? | ? | ? | ? |

النتائج العملية:

```sql
SELECT COUNT(*) FROM student WHERE group_code = NULL;      -- 0 rows: always!
SELECT COUNT(*) FROM student WHERE group_code IS NULL;     -- 3 rows
SELECT COUNT(*) FROM student WHERE group_code <> '1DAM';   -- 22: the 3 without a group do NOT appear
```

```sql
SELECT student_number, name, surnames
FROM   student
WHERE  group_code IS NULL;
```


| STUDENT_NUMBER | NAME | SURNAMES |
|---|---|---|
| 10451110 | Zoe | Iborra Valero |
| 10451147 | Lucas | Agulló Cerdá |
| 10451184 | Irene | Belda Iborra |

*3 صفوف*


#### محاكي المنطق ثلاثي القيم

اجمع بين `TRUE` و`FALSE` و`UNKNOWN` باستخدام `AND` و`OR` و`NOT`، وتحقّق من الصفوف التي يحتفظ بها `WHERE`.

{{< null-logic >}}

{{< quiz >}}
- q: "`TRUE AND UNKNOWN` تساوي…"
  options: ["`TRUE`", "`FALSE`", "`UNKNOWN`", "خطأ"]
  answer: 2
  explain: "إذا كان أحد المعاملين `UNKNOWN` ولم يحسم الآخر النتيجة، فالنتيجة `UNKNOWN`. أما `FALSE AND UNKNOWN` فتساوي `FALSE`."
- q: "ماذا تعيد `WHERE final_mark NOT IN (5, NULL)`؟"
  options: ["العلامات المختلفة عن 5", "لا صفوف", "الصفوف ذات العلامة الفارغة فقط", "خطأ في الصياغة"]
  answer: 1
  explain: "`x NOT IN (5, NULL)` تكافئ `x <> 5 AND x <> NULL`؛ والجزء الثاني `UNKNOWN`، فلا تبلغ عملية العطف `TRUE` أبدًا. إنه فخّ كلاسيكي."
{{< /quiz >}}


### 5.2 دوال التعامل مع القيم الفارغة

| الدالة | تعيد | مثال |
|---|---|---|
| `NVL(expr, value)` | `value` إذا كان `expr` فارغًا؛ وإلا `expr` | `NVL(email, '(no email)')` |
| `NVL2(expr, if_not_null, if_null)` | قيمة أو أخرى بحسب كون `expr` فارغًا أم لا | `NVL2(tutor_id, 'Has tutor', 'No tutor')` |
| `COALESCE(e1, e2, ...)` | أول قيمة غير فارغة (SQL قياسية) | `COALESCE(email, phone, 'no contact')` |
| `NULLIF(a, b)` | `NULL` إذا كان a = b؛ وإلا a | `NULLIF(hours, 0)` تتجنّب القسمة على صفر |

```sql
SELECT student_id, name, NVL(email, '(sin correo)') AS email
FROM   student
WHERE  email IS NULL OR phone IS NULL
ORDER  BY student_id;
```


| STUDENT_ID | NAME | EMAIL |
|---|---|---|
| 4 | Paula | paulaferri4@alu.edugest.es |
| 8 | Iván | (sin correo) |
| 10 | Nerea | nereacerda10@alu.edugest.es |
| 16 | Julia | juliaespi16@alu.edugest.es |
| 19 | Alba | (sin correo) |
| 22 | Sofía | sofiaplanelles22@alu.edugest.es |
| 28 | Pablo | pabloamoros28@alu.edugest.es |
| 30 | Zoe | (sin correo) |

*8 صفوف*


> [!CAUTION]
> أي عملية حسابية مع `NULL` تعطي `NULL`: `final_mark + 1` تساوي `NULL` إذا لم تكن هناك علامة. وفي Oracle، `''` **هي** `NULL`. تحقّق من ذلك بـ `SELECT NVL('', 'was null') FROM dual;`.

---

{{< sesion n="7" h="1" tipo="t" >}}تحديد عدد الصفوف{{< /sesion >}}

## 6. تحديد عدد الصفوف

```sql
-- The five best marks (ties broken by enrolment_id)
SELECT enrolment_id, student_id, module_id, final_mark
FROM   enrolment
WHERE  final_mark IS NOT NULL
ORDER  BY final_mark DESC, enrolment_id
FETCH FIRST 5 ROWS ONLY;
```


| ENROLMENT_ID | STUDENT_ID | MODULE_ID | FINAL_MARK |
|---|---|---|---|
| 10143 | 29 | 24 | 10 |
| 10045 | 9 | 10 | 9.75 |
| 10132 | 27 | 23 | 9.75 |
| 10020 | 4 | 5 | 9.5 |
| 10048 | 10 | 8 | 9.25 |

*5 صفوف*


| الصيغة | الأثر |
|---|---|
| `FETCH FIRST 5 ROWS ONLY` | أول 5 صفوف |
| `FETCH FIRST 5 ROWS WITH TIES` | أول 5 صفوف وأي صفوف متعادلة مع الخامس |
| `OFFSET 10 ROWS FETCH NEXT 10 ROWS ONLY` | الصفوف من 11 إلى 20 (التقسيم إلى صفحات) |
| `FETCH FIRST 10 PERCENT ROWS ONLY` | ‏10 % من الصفوف |

> [!NOTE]
> `FETCH FIRST` من SQL القياسية وموجودة في Oracle منذ الإصدار 12c. وفي الشيفرات القديمة سترى العمود الوهمي `ROWNUM` (`WHERE ROWNUM <= 5`)، الذي يُقيَّم **قبل** `ORDER BY` ويسبّب أخطاء إن لم يُستخدم مع استعلام فرعي. أما MySQL وPostgreSQL فتستخدمان `LIMIT 5`.

---

{{< sesion n="8" h="3" tipo="t" >}}دوال الصفوف: النصية والرقمية ودوال التاريخ{{< /sesion >}}

## 7. دوال الصفوف

**دوال الصفوف** (row functions) تُطبَّق على كل صف وتعيد قيمة واحدة لكل صف. وهي جزء من الدوال التي يوفّرها نظام إدارة قواعد البيانات (RA5.e). أما **دوال المجموعات** (`COUNT` و`SUM` و`AVG`...) التي تلخّص عدة صفوف، فتُدرَس في UD06.

### 7.1 الدوال النصية

| الدالة | نتيجة المثال |
|---|---|
| `UPPER('Bases de Datos')` / `LOWER(...)` | `BASES DE DATOS` / `bases de datos` |
| `INITCAP('marta soler')` | `Marta Soler` |
| `LENGTH('Oracle')` | `6` |
| `SUBSTR('10450037', 1, 4)` | `1045` (من الموضع 1، 4 محارف) |
| `INSTR('msoler@edugest.es', '@')` | `7` (موضع أول @) |
| `TRIM('  hola  ')`، `LTRIM`، `RTRIM` | `hola` |
| `LPAD('7', 3, '0')` / `RPAD('7', 3, '*')` | `007` / `7**` |
| `REPLACE('1DAM', 'DAM', 'DAW')` | `1DAW` |
| `CONCAT('a', 'b')` | `ab` (وسيطان فقط؛ و`\|\|` أفضل) |

```sql
-- Username of the teachers' email (what comes before the @)
SELECT name, email, SUBSTR(email, 1, INSTR(email, '@') - 1) AS username
FROM   teacher
WHERE  department_id = 2;
```

| NAME | EMAIL | USERNAME |
|---|---|---|
| Carmen | cortiz@edugest.es | cortiz |
| Sergio | sramos@edugest.es | sramos |

```sql
SELECT UPPER(surnames) || ', ' || name AS student, LENGTH(name) AS letters
FROM   student
WHERE  group_code = '1ASIR'
ORDER  BY surnames;
```

| STUDENT | LETTERS |
|---|---|
| AMORÓS CARBONELL, Pablo | 5 |
| IBORRA TORREGROSA, Diego | 5 |
| PASCUAL BROTONS, Aitana | 6 |
| TOMÁS GUILLEM, Víctor | 6 |
| TOMÁS VIDAL, Álex | 4 |

### 7.2 الدوال الرقمية

| الدالة | النتيجة |
|---|---|
| `ROUND(7.256, 2)` / `ROUND(7.5)` | `7.26` / `8` |
| `TRUNC(7.256, 1)` / `TRUNC(7.9)` | `7.2` / `7` |
| `CEIL(4.1)` / `FLOOR(4.9)` | `5` / `4` |
| `MOD(17, 5)` | `2` (باقي القسمة) |
| `ABS(-3)`، `POWER(2, 10)`، `SQRT(81)` | `3`، `1024`، `9` |

```sql
-- Marks rounded to a whole number, as they appear on the report card
SELECT enrolment_id, final_mark, ROUND(final_mark) AS report_mark, TRUNC(final_mark) AS truncated_mark
FROM   enrolment
WHERE  student_id = 1
ORDER  BY enrolment_id;
```

| ENROLMENT_ID | FINAL_MARK | REPORT_MARK | TRUNCATED_MARK |
|---|---|---|---|
| 10001 | 8.75 | 9 | 8 |
| 10002 | 4.75 | 5 | 4 |
| 10003 | 7.25 | 7 | 7 |
| 10004 | 4.75 | 5 | 4 |
| 10005 | 6.75 | 7 | 6 |

> [!WARNING]
> انظر إلى التسجيل 10002: مع `ROUND` تظهر 4.75 في كشف العلامات على أنها **5**، لكن الطالب **راسب** في الوحدة. تُتَّخذ القرارات (النجاح أو الرسوب) دائمًا على أساس **القيمة الحقيقية**، لا القيمة المنسَّقة.

### 7.3 دوال التاريخ

في Oracle، طرح تاريخين يعطي عدد **الأيام** بينهما، وإضافة عدد إلى تاريخ تضيف أيامًا.

| الدالة | النتيجة |
|---|---|
| `SYSDATE` / `SYSTIMESTAMP` | التاريخ والوقت الحاليان في الخادم |
| `ADD_MONTHS(DATE '2026-01-31', 1)` | `28/02/2026` |
| `MONTHS_BETWEEN(date1, date2)` | عدد الأشهر بين تاريخين (مع الكسور) |
| `EXTRACT(YEAR FROM date_expr)` | السنة (وكذلك `MONTH` و`DAY`) |
| `TRUNC(SYSDATE)` | تاريخ اليوم عند الساعة 00:00:00 |
| `LAST_DAY(DATE '2026-02-10')` | `28/02/2026` |
| `NEXT_DAY(DATE '2026-10-06', 'LUNES')` | يوم الاثنين التالي (يعتمد الاسم على لغة الجلسة؛ `'MONDAY'` في جلسة بالإنجليزية) |

```sql
-- Age of the 2DAW students on 6 October 2026
SELECT student_id, name, birth_date,
       TRUNC(MONTHS_BETWEEN(DATE '2026-10-06', birth_date) / 12) AS age
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY birth_date;
```

| STUDENT_ID | NAME | BIRTH_DATE | AGE |
|---|---|---|---|
| 23 | Sara | 07/08/2000 | 26 |
| 20 | Mateo | 09/04/2003 | 23 |
| 22 | Sofía | 13/07/2004 | 22 |
| 24 | Nicolás | 11/05/2005 | 21 |
| 21 | Elena | 21/06/2005 | 21 |

> [!TIP]
> في تطبيق حقيقي ستُستخدم `SYSDATE` بدلًا من `DATE '2026-10-06'`. وهنا التاريخ ثابت كي لا تتغيّر النتيجة بحسب اليوم الذي تنفّذ فيه الاستعلام. **القيم الحرفية للتاريخ** `DATE 'YYYY-MM-DD'` من SQL القياسية ولا تعتمد على إعدادات الجلسة: استخدمها دائمًا بدلًا من سلاسل مثل `'15/09/2025'`.

**مقارنة التواريخ التي تتضمّن وقتًا.** بما أن `DATE` يخزّن الوقت، فلإيجاد "ما حدث في يوم 15" قارن باستخدام فترة نصف مفتوحة:

```sql
SELECT * FROM enrolment
WHERE  enrolment_date >= DATE '2025-09-15'
AND    enrolment_date <  DATE '2025-09-16';
```

{{< sesion n="9" h="2" tipo="t" >}}التحويل وCASE والتعابير النمطية{{< /sesion >}}

### 7.4 دوال التحويل

| الدالة | الاستخدام | مثال | النتيجة |
|---|---|---|---|
| `TO_CHAR(date, format)` | تاريخ ← نص | `TO_CHAR(DATE '2026-10-06', 'DD/MM/YYYY')` | `06/10/2026` |
| | | `TO_CHAR(DATE '2026-10-06', 'fmDay, DD "de" Month', 'NLS_DATE_LANGUAGE=SPANISH')` | `Martes, 6 de Octubre` |
| `TO_CHAR(number, format)` | رقم ← نص | `TO_CHAR(1520.5, '9G990D00')` | `1,520.50` (بحسب NLS) |
| `TO_DATE(text, format)` | نص ← تاريخ | `TO_DATE('15/09/2025', 'DD/MM/YYYY')` | تاريخ |
| `TO_NUMBER(text)` | نص ← رقم | `TO_NUMBER('42')` | `42` |

أكثر عناصر صيغ التاريخ شيوعًا: `DD` (اليوم)، و`MM` (الشهر)، و`MON`/`MONTH` (اسم الشهر)، و`YYYY` (السنة)، و`HH24` (الساعة)، و`MI` (الدقائق)، و`SS` (الثواني)، و`D` (يوم الأسبوع)، و`Q` (الربع).

```sql
SELECT name, surnames,
       TO_CHAR(start_date, 'DD/MM/YYYY') AS joined,
       EXTRACT(YEAR FROM DATE '2026-10-06') - EXTRACT(YEAR FROM start_date) AS approx_years
FROM   teacher
WHERE  start_date < DATE '2015-01-01'
ORDER  BY start_date;
```

| NAME | SURNAMES | JOINED | APPROX_YEARS |
|---|---|---|---|
| Marta | Soler Ivars | 01/09/2009 | 17 |
| Carmen | Ortiz Llorca | 01/09/2010 | 16 |
| Javier | Pastor Gil | 01/09/2012 | 14 |

> [!WARNING]
> تجنّب **التحويلات الضمنية**: `WHERE start_date < '01/01/2015'` تعمل أو تفشل بحسب `NLS_DATE_FORMAT` لكل جلسة، و`WHERE student_number = 10450037` (دون علامات اقتباس) تجبر Oracle على تحويل **كل** صف في العمود، مما يمنعه من استخدام فهرسه.

### 7.5 الدوال الشرطية: CASE وDECODE

`CASE` من SQL القياسية، وتتيح اختيار قيمة بحسب شروط.

```sql
SELECT enrolment_id, module_id, final_mark,
       CASE                                                -- Spanish grading scale
           WHEN final_mark IS NULL THEN 'Sin calificar'    -- not yet marked
           WHEN final_mark < 5     THEN 'Insuficiente'     -- fail
           WHEN final_mark < 6     THEN 'Suficiente'       -- pass
           WHEN final_mark < 7     THEN 'Bien'             -- good
           WHEN final_mark < 9     THEN 'Notable'          -- very good
           ELSE                         'Sobresaliente'    -- excellent
       END AS grade
FROM   enrolment
WHERE  student_id = 1
ORDER  BY module_id;
```


| ENROLMENT_ID | MODULE_ID | FINAL_MARK | GRADE |
|---|---|---|---|
| 10001 | 1 | 8.75 | Notable |
| 10002 | 2 | 4.75 | Insuficiente |
| 10003 | 3 | 7.25 | Notable |
| 10004 | 4 | 4.75 | Insuficiente |
| 10005 | 5 | 6.75 | Bien |

*5 صفوف*


تُقيَّم الشروط **بالترتيب** ويُستخدم أول شرط يتحقق. ولهذا يكفي `final_mark < 6` في الفرع الثاني: فلو كانت أقل من 5 لتوقّف التقييم عند الفرع الأول.

**CASE البسيطة** (تقارن تعبيرًا بقيم) ومكافئتها الخاصة بـ Oracle، `DECODE`:

```sql
SELECT group_code,
       CASE shift WHEN 'M' THEN 'Mañana' WHEN 'T' THEN 'Tarde' END AS shift,   -- morning / afternoon
       DECODE(shift, 'M', 'Mañana', 'T', 'Tarde', 'Desconocido') AS shift_decode
FROM   student_group
ORDER  BY group_code;
```


| GROUP_CODE | SHIFT | SHIFT_DECODE |
|---|---|---|
| 1ASIR | Mañana | Mañana |
| 1DAM | Mañana | Mañana |
| 1DAW | Tarde | Tarde |
| 2ASIR | Mañana | Mañana |
| 2DAM | Mañana | Mañana |
| 2DAW | Tarde | Tarde |

*6 صفوف*


### 7.6 التعابير النمطية (Regular expressions)

يتضمّن Oracle دوال للتعابير النمطية تتيح عمليات بحث أقوى من `LIKE`: `REGEXP_LIKE` و`REGEXP_SUBSTR` و`REGEXP_REPLACE` و`REGEXP_INSTR` و`REGEXP_COUNT`.

```sql
-- Teachers whose ID card starts with 2 and ends in C or E
SELECT name, id_card FROM teacher WHERE REGEXP_LIKE(id_card, '^2[0-9]{7}[CE]$') ORDER BY name;
```

| NAME | ID_CARD |
|---|---|
| Carmen | 21369874E |
| Marta | 21456789C |

---

## 8. أخطاء شائعة

| الخطأ | مثال | التصحيح |
|---|---|---|
| المقارنة بـ `= NULL` | `WHERE email = NULL` | `WHERE email IS NULL` |
| استخدام اسم مستعار من `SELECT` في `WHERE` | `WHERE age > 20` | كرّر التعبير أو استخدم استعلامًا فرعيًا (UD06) |
| علامات الاقتباس المزدوجة للنصوص | `WHERE shift = "M"` | النصوص توضع بين علامتَي اقتباس **مفردتين**؛ والمزدوجة للمعرّفات (ORA-00904) |
| نسيان الأقواس عند المزج بين `AND` و`OR` | `a AND b OR c` | `a AND (b OR c)` |
| الاعتماد على الترتيب دون `ORDER BY` | — | رتّب دائمًا عندما يكون الترتيب مهمًا |
| مقارنة التواريخ بالنصوص | `date_col > '01/09/2025'` | `date_col > DATE '2025-09-01'` |
| `BETWEEN` مع تواريخ تتضمّن وقتًا | `BETWEEN DATE '2025-09-15' AND DATE '2025-09-15'` | فترة نصف مفتوحة بـ `>=` و`<` |

## 9. ممارسات جيدة

- اكتب الكلمات المحجوزة بأحرف كبيرة وحاذِ البنود: يصبح الاستعلام أسهل قراءة.
- سمِّ الأعمدة صراحةً؛ واستخدم `*` للاستكشاف فقط.
- استخدم أسماء مستعارة واضحة للتعابير المحسوبة.
- استخدم القيم الحرفية `DATE 'YYYY-MM-DD'` وتجنّب التحويلات الضمنية.
- علّق على الاستعلامات التي تسلّمها: عن أي سؤال تجيب وما القرارات التي اتخذتها.

---

{{< tarjetas titulo="راجع مصطلحات UD06" >}}
- t: "الإسقاط (Projection)"
  d: "اختيار الأعمدة: قائمة SELECT."
- t: "الاختيار (Selection)"
  d: "اختيار الصفوف: شرط WHERE."
- t: "الاسم المستعار (Alias)"
  d: "اسم بديل لعمود أو جدول في الاستعلام."
- t: "DISTINCT"
  d: "تزيل الصفوف المكرّرة من النتيجة."
- t: "LIKE"
  d: "تقارن بنمط: % (أي نص) و_ (محرف واحد)."
- t: "IS NULL"
  d: "الطريقة الصحيحة الوحيدة للتحقق من كون القيمة فارغة."
{{< /tarjetas >}}

## 10. الخلاصة

- `SELECT` تختار الأعمدة (**الإسقاط**)، و`WHERE` تصفّي الصفوف (**الاختيار**)، و`ORDER BY` ترتّب.
- يقيّم نظام الإدارة `FROM` ← `WHERE` ← `SELECT` ← `ORDER BY`.
- تُدخل `NULL` منطقًا ثلاثي القيم: تُقارَن بـ `IS NULL` وتُعالَج بـ `NVL` أو `COALESCE` أو `NVL2`.
- `FETCH FIRST n ROWS ONLY` تحدّد عدد الصفوف.
- يوفّر Oracle دوالًا نصية ورقمية ودوال تاريخ وتحويل ودوالًا شرطية (`CASE` و`DECODE`).

---

## 11. التقييم الذاتي

{{< quiz >}}
- q: "أي بند يزيل الصفوف المكرّرة من النتيجة؟"
  options: ["UNIQUE", "DISTINCT", "GROUP BY", "ORDER BY"]
  answer: 1
  explain: "`SELECT DISTINCT` تزيل الصفوف المكرّرة من النتيجة، مع مراعاة جميع الأعمدة المختارة."
- q: "يحتوي الجدول STUDENT على 32 صفًّا؛ 3 منها قيمة `group_code` فيها NULL و7 في 1DAM. كم صفًّا تعيد `WHERE group_code <> '1DAM'`؟"
  options: ["25", "22", "32", "29"]
  answer: 1
  explain: "للصفوف الثلاثة ذات NULL تكون المقارنة مجهولة فلا تُعاد: 32 − 7 − 3 = **22**."
- q: "أي نمط LIKE يجد مجموعات السنة الأولى ('1DAM' و'1DAW' و'1ASIR')؟"
  options: ["'1_'", "'%1'", "'1%'", "'_1%'"]
  answer: 2
  explain: "`'1%'`: يبدأ بـ 1 ويليه أي تسلسل. أما `'1_'` فلا يطابق إلا رموزًا من محرفين."
- q: "لماذا تفشل `SELECT hours*2 AS double_hours FROM module WHERE double_hours > 300`؟"
  options: ["لأنه لا يمكن الضرب في SELECT", "لأن WHERE تُقيَّم قبل SELECT والاسم المستعار لم يوجد بعد", "لأن ORDER BY ناقصة", "لأن الأسماء المستعارة يجب أن توضع بين علامات اقتباس"]
  answer: 1
  explain: "الترتيب المنطقي هو FROM ← WHERE ← SELECT. وفي WHERE عليك تكرار التعبير: `WHERE hours*2 > 300`."
- q: "ماذا تعيد `NVL2(email, 'Yes', 'No')` لطالب ليس لديه بريد إلكتروني؟"
  options: ["NULL", "'Yes'", "'No'", "خطأ"]
  answer: 2
  explain: "تعيد NVL2 الوسيط الثاني إذا كان التعبير **غير** فارغ، والثالث إذا كان فارغًا."
- q: "ماذا تعيد `ROUND(4.75)` وماذا تعيد `TRUNC(4.75)`؟"
  options: ["5 و4", "4 و5", "5 و5", "4.8 و4.7"]
  answer: 0
  explain: "تقرّب ROUND إلى أقرب عدد صحيح؛ وتحذف TRUNC الكسور دون تقريب."
- q: "ما الطريقة الأكثر موثوقية لتصفية تسجيلات 15 سبتمبر 2025 إذا كان العمود من النوع DATE؟"
  options: ["`enrolment_date = '15/09/2025'`", "`enrolment_date = DATE '2025-09-15'`", "`enrolment_date >= DATE '2025-09-15' AND enrolment_date < DATE '2025-09-16'`", "`enrolment_date LIKE '15/09/2025%'`"]
  answer: 2
  explain: "يتضمّن DATE الوقت. والفترة نصف المفتوحة تشمل أي وقت في ذلك اليوم ولا تعتمد على إعدادات الجلسة."
- q: "في CASE تحتوي على عدة فروع WHEN صحيحة في الوقت نفسه، أيّها يُستخدم؟"
  options: ["الأخير", "أول فرع يتحقق", "جميعها، مدموجة", "يحدث خطأ"]
  answer: 1
  explain: "تُقيَّم الشروط بالترتيب وتعيد CASE نتيجة **أول** فرع صحيح."
{{< /quiz >}}

### تقييم ذاتي موسَّع

اختباران إضافيان لترسيخ الوحدة. تحقّق من إجاباتك في النهاية: كل سؤال يشرح سبب صحة الإجابة، ويمكنك إعادة التعيين والتكرار كما تشاء.

#### الاختبار A · SELECT وWHERE وORDER BY

{{< quiz >}}
- q: "ماذا تعيد `SELECT name, surnames FROM student;`؟"
  options: ["جميع أعمدة `student`", "العمودين `name` و`surnames` فقط لجميع الصفوف", "الصف الأول فقط", "خطأ: ينقص `WHERE`"]
  answer: 1
  explain: "اختيار الأعمدة هو **الإسقاط**؛ و`WHERE` اختيارية وتُستخدم **لاختيار** الصفوف."
- q: "أي استعلام يعيد الطلاب المولودين من 2005 فصاعدًا (مع تضمينها)؟"
  options: ["`WHERE birth_date >= DATE '2005-01-01'`", "`WHERE birth_date = 2005`", "`WHERE birth_date LIKE 2005`", "`HAVING birth_date > 2005`"]
  answer: 0
  explain: "في Oracle من الأفضل مقارنة التواريخ بـ `DATE 'YYYY-MM-DD'` أو `TO_DATE`، لا بالأرقام أو بسلاسل ملتبسة."
- q: "ماذا تفعل `WHERE name LIKE 'A%'`؟"
  options: ["تصفّي الأسماء التي تبدأ بـ A", "تصفّي الأسماء التي تنتهي بـ A", "تصفّي الأسماء المكوّنة من حرف واحد", "تعطي خطأ"]
  answer: 0
  explain: "يمثّل `%` أي تسلسل من المحارف ويمثّل `_` محرفًا واحدًا بالضبط. و`LIKE` حسّاسة لحالة الأحرف في Oracle."
- q: "كيف ترتّب حسب العلامة من الأعلى إلى الأدنى، وعند التعادل حسب الألقاب؟"
  options: ["`ORDER BY mark DESC, surnames`", "`ORDER BY mark, surnames DESC`", "`SORT BY mark DESC`", "`GROUP BY mark, surnames`"]
  answer: 0
  explain: "`ASC` هي الافتراضية. ويمكن تسلسل المعايير مفصولة بفواصل."
- q: "`SELECT * FROM student WHERE phone = NULL;` تعيد…"
  options: ["الطلاب الذين ليس لديهم هاتف", "لا صفوف، لأنه لا شيء يساوي NULL", "جميع الطلاب", "خطأ في الصياغة"]
  answer: 1
  explain: "للتحقق من القيم الفارغة يجب استخدام `IS NULL` أو `IS NOT NULL`: فالمقارنة بـ `=` تعطي *مجهول*."
- q: "كيف تحدّد النتيجة بـ 5 صفوف في Oracle 12c أو أحدث؟"
  options: ["`LIMIT 5`", "`FETCH FIRST 5 ROWS ONLY`", "`TOP 5`", "`SHOW 5`"]
  answer: 1
  explain: "`LIMIT` خاصة بـ MySQL/PostgreSQL و`TOP` بـ SQL Server. وفي Oracle كانت `ROWNUM` تُستخدم أيضًا."
{{< /quiz >}}

#### الاختبار B · الدوال والقيم الفارغة والأخطاء الشائعة

{{< quiz >}}
- q: "ماذا تعيد `SELECT UPPER('hola') FROM dual;`؟"
  options: ["hola", "HOLA", "Hola", "خطأ"]
  answer: 1
  explain: "`DUAL` جدول بصف واحد يُستخدم لتقييم التعابير في Oracle."
- q: "أي دالة تستبدل القيمة الفارغة بقيمة افتراضية؟"
  options: ["`NVL(column, 0)`", "`ISNULL(column)`", "`IFNULL`", "`DEFAULT(column)`"]
  answer: 0
  explain: "`NVL` خاصة بـ Oracle؛ أما `COALESCE(a, b, c)` فقياسية وتقبل أكثر من وسيطين."
- q: "ماذا تعيد `SELECT 10 + NULL FROM dual;`؟"
  options: ["10", "0", "NULL", "خطأ"]
  answer: 2
  explain: "أي عملية حسابية مع NULL تعطي NULL."
- q: "كيف تدمج سلسلتين نصيتين في Oracle؟"
  options: ["`name + surnames`", "`name || ' ' || surnames`", "`CONCAT(name, ' ', surnames)`", "`name & surnames`"]
  answer: 1
  explain: "`||` هو العامل القياسي. أما `CONCAT` في Oracle فلا تقبل إلا وسيطين."
- q: "لماذا يُعدّ استخدام `SELECT *` في تطبيق ممارسة سيئة عادةً؟"
  options: ["لأنها لا تعمل", "لأنها تجلب أعمدة غير ضرورية وتتغيّر النتيجة إذا تغيّر الجدول", "لأنها أسرع", "لأن Oracle يمنعها"]
  answer: 1
  explain: "سرد الأعمدة يجعل الشيفرة أوضح وأكثر ثباتًا وكفاءة."
- q: "`WHERE mark > 5 OR mark < 3 AND repeater = 'S'` تُقيَّم على أنها…"
  options: ["`(mark > 5 OR mark < 3) AND repeater = 'S'`", "`mark > 5 OR (mark < 3 AND repeater = 'S')`", "من اليسار إلى اليمين دون أولوية", "تعطي خطأ"]
  answer: 1
  explain: "لـ `AND` أولوية أعلى من `OR`. وإن ساورك الشك، فاستخدم الأقواس."
{{< /quiz >}}

## المراجع

- [Oracle AI Database 26ai: SQL Language Reference, *SELECT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html).
- [Oracle AI Database 26ai: SQL Language Reference, *Single-Row Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Single-Row-Functions.html).
- [Oracle AI Database 26ai: *Format Models*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Format-Models.html).
