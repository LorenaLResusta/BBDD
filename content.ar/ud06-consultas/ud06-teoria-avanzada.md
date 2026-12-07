---
title: "الاستعلامات المتقدمة (الجزء الثاني)"
weight: 3
bookToc: true
---

# UD06 · الاستعلامات المتقدمة: الربط والتلخيص والاستعلامات الفرعية

## ملخّص الوحدة

تعلّمت في الجزء الأول الاستعلام عن جدول **واحد**. لكن قاعدة البيانات المصمّمة جيدًا توزّع المعلومات على جداول كثيرة: اسم الطالب في `STUDENT`، وعلامته في `ENROLMENT`، واسم الوحدة الدراسية في `MODULE`. ولا يكاد يوجد سؤال حقيقي في المعهد يمكن الإجابة عنه بجدول واحد. تعلّمك هذه الوحدة **إعادة تجميع** ما فصله التصميم (الربط أو الضمّ، join)، و**تلخيص** صفوف كثيرة في صفوف قليلة (الدوال التجميعية و`GROUP BY`)، و**تسلسل الاستعلامات** بوضع أحدها داخل الآخر (الاستعلامات الفرعية، subqueries).

المسار تراكمي. أولًا تلخّص جدولًا واحدًا، لأن فهم التجميع أسهل حين لا يعترض الربط الطريق. ثم تجمع بين الجداول، أولًا بالربط الداخلي (الصفوف المتطابقة فقط) ثم بالربط الخارجي (مع الإبقاء أيضًا على الصفوف غير المتطابقة: الفوج الذي لا مرشد له، والبرنامج الذي لا أفواج فيه). بعد ذلك تستخدم الاستعلامات الفرعية للأسئلة التي تحتاج إلى خطوتين («مَن هم فوق متوسط وحدتهم الدراسية»). وأخيرًا تُحفظ الاستعلامات المفيدة على شكل **عروض** (views)، وتُدمج النتائج بـ`UNION` و`INTERSECT` و`MINUS`، ونقدّم **الدوال التحليلية** و**التحسين** (optimisation) باستخدام خطة التنفيذ.

هذه هي الوحدة التي تحوّل SQL إلى أداة مهنية: عند إنهائها ستكون قادرًا على الإجابة عن أي سؤال تقريبًا قد تطرحه على EduGest أمانةُ المعهد أو رئاسةُ الدراسات أو هيئةُ التدريس. وفي UD07 ستعيد استخدام كل ما هنا تقريبًا، لأن `UPDATE` و`DELETE` يقبلان الاستعلامات الفرعية، وفي UD08 ستغلّف هذه الاستعلامات في إجراءات وعروض أكثر تعقيدًا.

تعمل جميع الأمثلة على المخطط المرجعي **EDUGEST** مع بيانات العام الدراسي **2025-26** المحمّلة بواسطة [سكربتات المشروع](/guia/proyecto-edugest): 5 أقسام، و12 أستاذًا، و4 برامج، و24 وحدة دراسية، و6 أفواج، و32 طالبًا، و143 تسجيلًا، و24 إسنادًا تدريسيًا، و46 غيابًا.

{{< ra "RA3:a,c,d,e,f,g,h" "RA2:f" >}}

### أهداف التعلم

في نهاية هذه الوحدة ستكون قادرًا على:

- تلخيص محتوى جدول بالدوال التجميعية، مع التفكير في كيفية تأثير القيم الفارغة (null) فيها.
- تكوين مجموعات بـ`GROUP BY` وتصفيتها بـ`HAVING`، مع التمييز بين دورها ودور `WHERE`.
- الجمع بين عدة جداول بالربط الداخلي باتّباع مسار المفاتيح الأجنبية.
- تقرير متى يتطلّب سؤالٌ ربطًا خارجيًا، وكتابته دون إلغائه بمرشّح في غير موضعه.
- استخدام الربط الذاتي (self join) للإجابة عن أسئلة يرتبط فيها جدول بنفسه.
- كتابة استعلامات فرعية أحادية الصف ومتعددة الصفوف ومترابطة (correlated) وبـ`EXISTS`، واستبدالها بعبارة `WITH` حين يحسّن ذلك المقروئية.
- إنشاء عروض تغلّف عمليات الربط، وتقدير متى تكون قابلة للتحديث.
- دمج نتائج عدة استعلامات بـ`UNION` و`UNION ALL` و`INTERSECT` و`MINUS`.
- استخدام الدوال التحليلية لمقارنة كل صف بمجموعته دون فقدان التفاصيل.
- الحصول على خطة تنفيذ استعلام وتفسيرها وتطبيق معايير التحسين.

### الجدول الزمني

الجدول الزمني لوحدة UD06 كاملة (الجزآن الأول والثاني، 40 ساعة) موجود في [نظري الجزء الأول](/ud06-consultas/ud06-teoria). وتقابل هذه الصفحة **الجزء الثاني**: النصف الثاني من الكتلة، من حصة الدوال التجميعية حتى اختبار الفصل الثاني.

> [!IMPORTANT]
> ادرس هذه الوحدة وقاعدة البيانات مفتوحة أمامك، وبطريقة ثابتة لكل استعلام:
>
> 1. اكتب بلغة بسيطة السؤال الذي تريد الإجابة عنه.
> 2. حدّد **أي الجداول** تحتوي عليه و**بأي المفاتيح** ترتبط.
> 3. **توقّع** عدد الصفوف التي يجب أن يعيدها ونوعها.
> 4. نفّذه وقارن بتوقّعك. إن لم يتطابقا فالخطأ في نموذجك الذهني لا في Oracle: اكتشف أين.
>
> إذا أعاد استعلامٌ صفوفًا أكثر بكثير من المتوقع، فغالبًا ما ينقصه شرط ربط. وإذا أعاد صفوفًا أقل، فغالبًا ما يكون فيه مرشّح زائد أو ينقصه ربط خارجي.

---

{{< sesion n="1" h="2" tipo="t" >}}الدوال التجميعية وGROUP BY وHAVING{{< /sesion >}}

## 1. الدوال التجميعية

### 1.1 ما المشكلة التي تحلّها

دوال الصف في UD06 (`UPPER` و`ROUND` و`TO_CHAR`…) تعيد **قيمة واحدة لكل صف**: يدخل 143 صفًا ويخرج 143. لكن أسئلة كثيرة لا تطلب صفوفًا، بل تطلب **رقمًا يلخّص** الصفوف: «كم تسجيلًا يوجد؟»، «ما متوسط العلامات؟»، «ما أعلى علامة؟».

ولهذا وُجدت **الدوال التجميعية** (aggregate functions، وتُسمّى أيضًا دوال المجموعة أو دوال العمود): تستقبل مجموعة من الصفوف وتعيد **قيمة واحدة**.

```mermaid
flowchart LR
    A[143 rows of ENROLMENT] -->|AVG final_mark| B[1 row: 6.36]
```

{{< sgbd "Oracle 26ai" >}}

| الدالة | تعيد | تقبل `DISTINCT` | الأنواع المدعومة |
|---|---|---|---|
| `COUNT(*)` | عدد **الصفوف** في المجموعة | لا | — |
| `COUNT(expr)` | عدد الصفوف التي يكون فيها `expr` **غير فارغ** | نعم | أي نوع |
| `SUM(expr)` | المجموع | نعم | رقمية |
| `AVG(expr)` | المتوسط الحسابي | نعم | رقمية |
| `MIN(expr)` / `MAX(expr)` | أصغر / أكبر قيمة | لا (لا يضيف شيئًا) | رقمية، نصية، تواريخ |
| `STDDEV(expr)` / `VARIANCE(expr)` | الانحراف المعياري / التباين | نعم | رقمية |
| `MEDIAN(expr)` | الوسيط | لا | رقمية، تواريخ |
| `LISTAGG(expr, sep)` | يسلسل قيم المجموعة في سلسلة نصية واحدة | نعم | نصية |

> [!NOTE]
> `COUNT` و`SUM` و`AVG` و`MIN` و`MAX` من SQL القياسية وموجودة في كل أنظمة إدارة قواعد البيانات. أما `STDDEV` و`VARIANCE` و`MEDIAN` و`LISTAGG` فهي امتدادات خاصة بـOracle (بعضها موجود أيضًا في PostgreSQL باسم آخر). وتُعامَل `MEDIAN` و`LISTAGG` بوصفهما مادة توسّع: ما يُقيَّم في RA3.e هو الخمس الأولى.

### 1.2 مثال بسيط: العدّ

```sql
SELECT COUNT(*)                    AS enrolments,
       COUNT(final_mark)           AS marked,
       COUNT(*) - COUNT(final_mark) AS unmarked,
       COUNT(DISTINCT student_id)   AS distinct_students,
       COUNT(DISTINCT module_id)   AS distinct_modules
FROM   enrolment;
```

| ENROLMENTS | MARKED | UNMARKED | DISTINCT_STUDENTS | DISTINCT_MODULES |
|---|---|---|---|---|
| 143 | 137 | 6 | 29 | 24 |

*صف واحد*

عنصرًا عنصرًا:

| العنصر | المعنى |
|---|---|
| `COUNT(*)` | يعدّ **الصفوف** دون النظر إلى محتواها: 143 تسجيلًا |
| `COUNT(final_mark)` | يعدّ الصفوف التي **فيها قيمة** لـ`final_mark`: 137 |
| `COUNT(*) - COUNT(final_mark)` | التسجيلات الستة التي لم تُرصد لها علامة |
| `COUNT(DISTINCT student_id)` | القيم المختلفة لـ`student_id`: لدى 29 طالبًا تسجيل (من أصل 32) |

> [!IMPORTANT]
> **جميع الدوال التجميعية ما عدا `COUNT(*)` تتجاهل القيم الفارغة.** فهي لا تعدّها ولا تجمعها ولا تأخذها في الحسبان في المتوسط. وهذا هو السبب الأول للنتائج «الغريبة» في استعلامات التلخيص، والسبب في أن `COUNT(*)` و`COUNT(column)` يعطيان رقمين مختلفين.

### 1.3 مثال تطبيقي: إحصاءات العلامات

```sql
SELECT COUNT(final_mark)            AS marked,
       ROUND(AVG(final_mark), 2)    AS average,
       MIN(final_mark)              AS lowest,
       MAX(final_mark)              AS highest,
       SUM(final_mark)              AS total,
       ROUND(SUM(final_mark) / COUNT(*), 2) AS wrong_average
FROM   enrolment;
```

| MARKED | AVERAGE | LOWEST | HIGHEST | TOTAL | WRONG_AVERAGE |
|---|---|---|---|---|---|
| 137 | 6.36 | 1.5 | 10 | 871 | 6.09 |

*صف واحد*

العمود الأخير خاطئ عن قصد، ومن المفيد فهمه جيدًا:

- `AVG(final_mark)` يحسب 871 / **137** = 6.36: أي يقسم على التسجيلات **المرصودة علاماتها**.
- `SUM(final_mark) / COUNT(*)` يحسب 871 / **143** = 6.09: أي يقسم على **جميع** التسجيلات، بما فيها الستة التي لا علامة لها، كأنها أصفار.

> [!WARNING]
> الرقمان يجيبان عن سؤالين مختلفين، و**ليس أحدهما أصحّ من الآخر بالمطلق**: الأمر يتوقف على المطلوب. «متوسط علامة الطلاب المرصودة علاماتهم» هو 6.36. و«متوسط العلامة مع احتساب من لم يتقدّموا للامتحان صفرًا» هو 6.09، وفي هذه الحالة الأفضل كتابته صراحةً بـ`AVG(NVL(final_mark, 0))` كي يرى القارئ القرار المتّخذ. أما ما يجب ألا يحدث أبدًا فهو أخذ أحدهما مكان الآخر دون انتباه.

### 1.4 MIN وMAX ليستا للأرقام فقط

تعمل `MIN` و`MAX` مع النصوص (بالترتيب الأبجدي وفق `NLS_SORT`) ومع التواريخ، حيث تكون `MIN` هي الأقدم:

```sql
SELECT MIN(birth_date) AS oldest,
       MAX(birth_date) AS youngest,
       MIN(surnames)        AS first_alphabetical
FROM   student;
```

| OLDEST | YOUNGEST | FIRST_ALPHABETICAL |
|---|---|---|
| 07/08/2000 | 25/12/2006 | Agulló Cerdá |

*صف واحد*

### 1.5 عدّ الشروط: SUM مع CASE

من التقنيات الشائعة جدًا في التقارير عدّ الصفوف التي تحقّق شرطًا ما **داخل** التلخيص نفسه، بدل تنفيذ استعلام لكل شرط:

```sql
SELECT COUNT(*)                                            AS enrolments,
       SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END)     AS passed,
       SUM(CASE WHEN final_mark <  5 THEN 1 ELSE 0 END)     AS failed,
       COUNT(*) - COUNT(final_mark)                         AS unmarked,
       ROUND(100 * SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END)
             / COUNT(final_mark), 1)                        AS pct_passed
FROM   enrolment;
```

| ENROLMENTS | PASSED | FAILED | UNMARKED | PCT_PASSED |
|---|---|---|---|---|
| 143 | 110 | 27 | 6 | 80.3 |

*صف واحد*

لاحظ مقام النسبة المئوية: `COUNT(final_mark)` لا `COUNT(*)`. فنسبة النجاح تُحسب على التسجيلات **المرصودة علاماتها**.

> [!TIP]
> بدل `SUM(CASE WHEN … THEN 1 ELSE 0 END)` يمكنك أيضًا استخدام `COUNT(CASE WHEN … THEN 1 END)`: فبما أن `COUNT` تتجاهل القيم الفارغة، وأن `CASE` بلا `ELSE` تعيد `NULL` حين لا يتحقق الشرط، فالأثر واحد. استخدم الصيغة التي تجدها أوضح، لكن **حافظ على الاتساق** داخل التقرير الواحد.

### 1.6 أخطاء شائعة مع الدوال التجميعية

```sql
-- (a) Mixing a normal column with an aggregate without GROUP BY
SELECT town, COUNT(*) FROM student;
-- ORA-00937: not a single-group group function

-- (b) Using an aggregate in the WHERE
SELECT town FROM student WHERE COUNT(*) > 3 GROUP BY town;
-- ORA-00934: group function is not allowed here

-- (c) Nesting aggregates without an intermediate GROUP BY
SELECT MAX(AVG(final_mark)) FROM enrolment;
-- ORA-00978: nested group function without GROUP BY
```

الخطأ (a) هو الأكثر تكرارًا: إذا طلبت عمودًا عاديًا مع دالة تجميعية، فلن يعرف Oracle **أي** بلدة يضعها بجانب عدد يساوي 32 طالبًا. والحل هو `GROUP BY` في القسم التالي.

---

## 2. التجميع: GROUP BY وHAVING

### 2.1 كيف تتكوّن المجموعات

يقسّم `GROUP BY` الصفوف إلى **مجموعات** تشترك في القيمة نفسها في الأعمدة المحدّدة، ثم يطبّق الدوال التجميعية **على كل مجموعة على حدة**. وتحتوي النتيجة على **صف واحد لكل مجموعة**.

```sql
SELECT group_code, COUNT(*) AS students
FROM   student
GROUP  BY group_code
ORDER  BY group_code;
```

| GROUP_CODE | STUDENTS |
|---|---|
| 1ASIR | 5 |
| 1DAM | 7 |
| 1DAW | 6 |
| 2DAM | 6 |
| 2DAW | 5 |
| (null) | 3 |

*6 صفوف*

ملاحظات مهمة:

- هناك **ستة** صفوف لأن هناك خمس قيم مختلفة لـ`group_code` إضافةً إلى مجموعة القيم الفارغة.
- يجمع `GROUP BY` **كل القيم الفارغة في مجموعة واحدة** (بخلاف العامل `=` الذي لا يعدّ قيمتين فارغتين متساويتين أبدًا). وهؤلاء هم الطلاب الثلاثة الذين لم يُسنَد إليهم فوج.
- مجموع الأعداد 32: لا يضيع أي صف ولا يُعدّ أي صف مرتين.
- تظهر قيم `NULL` في النهاية لأن `ORDER BY … ASC` يضعها في الأخير في Oracle.

> [!NOTE]
> لا **يضمن** `GROUP BY` **ترتيب** النتيجة، حتى لو بدا كذلك أحيانًا. إن كان الترتيب مهمًا فاكتب `ORDER BY`. والاعتماد على خروج المجموعات مرتّبة خطأ كلاسيكي.

### 2.2 ما الذي يمكن أن يظهر في SELECT

هذه هي القاعدة التي تسبّب أكبر عدد من الأخطاء في الوحدة:

> [!IMPORTANT]
> في استعلام يحتوي على `GROUP BY`، لا يمكن أن يحتوي `SELECT` إلا على:
>
> 1. **الأعمدة أو التعابير الواردة في `GROUP BY`**،
> 2. **الدوال التجميعية**،
> 3. الثوابت والتعابير المحسوبة من 1 و2.
>
> وأي عمود آخر يسبّب `ORA-00979: not a GROUP BY expression`.

```sql
-- Wrong: name is not in the GROUP BY and is not an aggregate
SELECT town, name, COUNT(*)
FROM   student
GROUP  BY town;
-- ORA-00979: not a GROUP BY expression
```

لا معنى لهذا الاستعلام: مجموعة «Alicante» تضم 13 طالبًا بـ13 اسمًا مختلفًا؛ فأيّها يُعرض؟ لديك ثلاثة مخارج ممكنة، بحسب ما تريده فعلًا:

| ما تريده | الحل |
|---|---|
| صف لكل بلدة، بلا الاسم | احذف `name` من `SELECT` |
| صف لكل بلدة **و**اسم | أضف `name` إلى `GROUP BY` |
| صف لكل بلدة مع اسم **واحد** ممثّل | `MIN(name)` أو `MAX(name)` |
| صف لكل بلدة مع **كل** الأسماء في خلية واحدة | `LISTAGG(name, ', ') WITHIN GROUP (ORDER BY name)` |

```sql
SELECT town,
       COUNT(*) AS students,
       MIN(surnames) AS first_one,
       LISTAGG(name, ', ') WITHIN GROUP (ORDER BY name) AS names
FROM   student
WHERE  town IN ('Elche', 'El Campello')
GROUP  BY town
ORDER  BY town;
```

| TOWN | STUDENTS | FIRST_ONE | NAMES |
|---|---|---|---|
| El Campello | 3 | Alemany Pérez | Daniel, Elena, Jorge |
| Elche | 3 | Iborra Ferri | Rubén, Sofía, Víctor |

*صفّان*

{{% paso-a-paso titulo="الترتيب المنطقي لتنفيذ عبارة SELECT كاملة" %}}
{{% etapa titulo="1. FROM وJOIN" %}}
تُبنى مجموعة الصفوف الابتدائية بربط الجداول المحدّدة.
{{% /etapa %}}
{{% etapa titulo="2. WHERE" %}}
تصفّي الصفوف **قبل** التجميع. ولا يمكنها استخدام الدوال التجميعية.
{{% /etapa %}}
{{% etapa titulo="3. GROUP BY" %}}
تكوّن المجموعات من الصفوف المتبقية.
{{% /etapa %}}
{{% etapa titulo="4. HAVING" %}}
تصفّي المجموعات **بعد** التجميع. وهنا يمكنك استخدام `COUNT` و`AVG`…
{{% /etapa %}}
{{% etapa titulo="5. SELECT" %}}
تحسب تعابير النتيجة وأسماءها المستعارة.
{{% /etapa %}}
{{% etapa titulo="6. ORDER BY" %}}
ترتّب. وهي المرحلة الوحيدة التي ترى الأسماء المستعارة في SELECT.
{{% /etapa %}}
{{% etapa titulo="7. FETCH FIRST" %}}
تحدّ عدد الصفوف المُعادة.
{{% /etapa %}}
{{% /paso-a-paso %}}

### 2.3 ترتيب التقييم: WHERE مقابل HAVING

أنت تعرف مسبقًا الترتيب المنطقي للعبارات؛ وهو يكتمل الآن بـ`GROUP BY` و`HAVING`:

```text
FROM  →  WHERE  →  GROUP BY  →  HAVING  →  SELECT  →  ORDER BY
  1        2          3            4         5           6
```

```mermaid
flowchart LR
    F["1 · FROM<br/>143 rows"] --> W["2 · WHERE<br/>filters ROWS"]
    W --> G["3 · GROUP BY<br/>forms groups"]
    G --> H["4 · HAVING<br/>filters GROUPS"]
    H --> S["5 · SELECT<br/>calculates columns"]
    S --> O["6 · ORDER BY<br/>sorts"]
```

تنتج جميع القواعد العملية من هذا الترتيب:

| السؤال | الجواب | لأن… |
|---|---|---|
| هل يمكنني استخدام دالة تجميعية في `WHERE`؟ | **لا** (ORA-00934) | تُقيَّم `WHERE` قبل تكوين المجموعات |
| هل يمكنني استخدام دالة تجميعية في `HAVING`؟ | **نعم** | تُقيَّم `HAVING` بعد التجميع |
| هل يمكنني استخدام اسم مستعار من `SELECT` في `HAVING`؟ | **لا** في Oracle | تُقيَّم `SELECT` بعد `HAVING` |
| هل يمكنني استخدام اسم مستعار من `SELECT` في `ORDER BY`؟ | **نعم** | تأتي `ORDER BY` في الأخير |
| هل أصفّي بـ`final_mark < 5` في `WHERE` أم في `HAVING`؟ | في **`WHERE`** | إنه شرط على الصفوف لا على المجموعات |

كثيرًا ما تُجمع العبارتان معًا، وتؤدي كل منهما عملًا مختلفًا:

```sql
-- Modules with 3 or more fails: who has failed is decided row by row
-- (WHERE); how many fails the group has is decided afterwards (HAVING).
SELECT module_id,
       COUNT(*)                  AS fails,
       ROUND(AVG(final_mark), 2) AS average_of_fails
FROM   enrolment
WHERE  final_mark < 5
GROUP  BY module_id
HAVING COUNT(*) >= 3
ORDER  BY fails DESC, module_id;
```

| MODULE_ID | FAILS | AVERAGE_OF_FAILS |
|---|---|---|
| 3 | 4 | 3.81 |
| 18 | 3 | 3 |

*صفّان*

{{% details title="ماذا يحدث لو نقلنا الشرط `final_mark < 5` إلى HAVING؟" %}}
لا يمكن كتابته كما هو: `HAVING final_mark < 5` يعطي `ORA-00979`، لأن `final_mark` ليس في `GROUP BY`. وإن كتبته بصيغة `HAVING MIN(final_mark) < 5` فالاستعلام صحيح لكنه يجيب عن سؤال **آخر**: «الوحدات الدراسية التي فيها رسوب واحد على الأقل»، وسيعدّ `COUNT(*)` **جميع** تسجيلات الوحدة لا الراسبة فقط.

قاعدة عملية: **إذا أمكن الحكم على الشرط بالنظر إلى صف واحد، فمكانه `WHERE`**. وإذا احتاج إلى رؤية المجموعة كاملة، فمكانه `HAVING`. فضلًا عن ذلك، التصفية في `WHERE` أكفأ، لأن الصفوف تُستبعد قبل التجميع.
{{% /details %}}

### 2.4 التجميع بعدة أعمدة وبالتعابير

يمكن أن يحتوي `GROUP BY` على عدة أعمدة: حينئذ تتكوّن مجموعة لكل **تركيبة** من القيم الموجودة في البيانات (ولا تُختلق أبدًا تركيبات غير موجودة).

```sql
SELECT academic_year, attempt,
       COUNT(*)                  AS enrolments,
       COUNT(final_mark)         AS marked,
       ROUND(AVG(final_mark), 2) AS average
FROM   enrolment
GROUP  BY academic_year, attempt
ORDER  BY academic_year, attempt;
```

| ACADEMIC_YEAR | ATTEMPT | ENROLMENTS | MARKED | AVERAGE |
|---|---|---|---|---|
| 2025-26 | 1 | 140 | 134 | 6.38 |
| 2025-26 | 2 | 3 | 3 | 5.25 |

*صفّان*

يمكنك أيضًا التجميع حسب **تعبير**، بشرط أن يظهر التعبير نفسه في `GROUP BY`:

```sql
SELECT CASE WHEN final_mark IS NULL THEN 'Sin calificar'
            WHEN final_mark < 5     THEN 'Insuficiente'
            WHEN final_mark < 7     THEN 'Suficiente / Bien'
            WHEN final_mark < 9     THEN 'Notable'
            ELSE                         'Sobresaliente'
       END      AS band,
       COUNT(*) AS enrolments
FROM   enrolment
GROUP  BY CASE WHEN final_mark IS NULL THEN 'Sin calificar'
               WHEN final_mark < 5     THEN 'Insuficiente'
               WHEN final_mark < 7     THEN 'Suficiente / Bien'
               WHEN final_mark < 9     THEN 'Notable'
               ELSE                         'Sobresaliente'
          END
ORDER  BY enrolments DESC;
```

| BAND | ENROLMENTS |
|---|---|
| Suficiente / Bien | 52 |
| Notable | 49 |
| Insuficiente | 27 |
| Sobresaliente | 9 |
| Sin calificar | 6 |

*5 صفوف*

> [!NOTE]
> تسميات الفئات هي أسماء الدرجات الرسمية الإسبانية (*Sin calificar* = بلا علامة، *Insuficiente* = راسب، *Suficiente / Bien* = مقبول / جيد، *Notable* = جيد جدًا، *Sobresaliente* = ممتاز). وقد أُبقيت قيمًا للبيانات كي تطابق النتائج تقارير المعهد الأصلية.

> [!TIP]
> تكرار `CASE` كاملة مرهق وعرضة للأخطاء. في Oracle **لا يمكنك** كتابة `GROUP BY band` باستخدام الاسم المستعار، لكن يمكنك تسمية الحساب بواسطة **استعلام فرعي في `FROM`** أو بعبارة `WITH` (القسم 6.6):
>
> ```sql
> WITH classified AS (
>     SELECT CASE WHEN final_mark IS NULL THEN 'Sin calificar'
>                 WHEN final_mark < 5     THEN 'Insuficiente'
>                 ELSE                         'Aprobada'
>            END AS band
>     FROM   enrolment)
> SELECT band, COUNT(*) AS enrolments
> FROM   classified
> GROUP  BY band
> ORDER  BY enrolments DESC;
> ```

### 2.5 المجاميع الفرعية: ROLLUP وCUBE وGROUPING SETS

إضافةً إلى التفاصيل لكل مجموعة، يحتاج التقرير عادةً إلى **صف للمجاميع**. ويضيفه `GROUP BY ROLLUP(...)` تلقائيًا:

{{< sgbd "Oracle 26ai" >}}

```sql
SELECT module_id,
       COUNT(*)                  AS enrolments,
       COUNT(final_mark)         AS marked,
       ROUND(AVG(final_mark), 2) AS average,
       GROUPING(module_id)       AS is_total
FROM   enrolment
WHERE  module_id IN (16, 17, 18, 19)
GROUP  BY ROLLUP(module_id)
ORDER  BY GROUPING(module_id), module_id;
```

| MODULE_ID | ENROLMENTS | MARKED | AVERAGE | IS_TOTAL |
|---|---|---|---|---|
| 16 | 5 | 4 | 6.38 | 0 |
| 17 | 5 | 5 | 5.8 | 0 |
| 18 | 5 | 5 | 4.9 | 0 |
| 19 | 5 | 5 | 6.75 | 0 |
| (null) | 20 | 19 | 5.93 | 1 |

*5 صفوف*

| العبارة | ما تضيفه |
|---|---|
| `ROLLUP(a, b)` | مجاميع فرعية حسب `a` ومجموع كلي: تسلسل هرمي من اليسار إلى اليمين |
| `CUBE(a, b)` | **كل** تركيبات المجاميع الفرعية: حسب `a`، وحسب `b`، والمجموع |
| `GROUPING SETS((a), (b))` | المجاميع الفرعية التي تحدّدها بالضبط |
| `GROUPING(col)` | تعيد 1 إذا كان الصف مجموعًا فرعيًا بالنسبة إلى `col`، و0 خلاف ذلك |

> [!WARNING]
> في صفوف المجاميع الفرعية يكون العمود المجمَّع `NULL`. فإن كان العمود **يحتوي أصلًا** على قيم فارغة خاصة به (مثل `group_code` في `STUDENT`)، فلن تستطيع التمييز بالنظر إلى العمود بين «الطلاب بلا فوج» و«المجموع»: تحتاج إلى `GROUPING(group_code)`. ولعرضه، اجمعه مع `CASE`: `CASE WHEN GROUPING(group_code) = 1 THEN 'TOTAL' ELSE NVL(group_code, '(sin grupo)') END`.
>
> `ROLLUP` و`CUBE` و`GROUPING SETS` من SQL القياسية وموجودة في Oracle وSQL Server وPostgreSQL؛ أما MySQL فلا تملك إلا `WITH ROLLUP`. وهي هنا **مادة توسّع**: حُلّ التقارير بلا مجاميع فرعية أولًا.

### 2.6 مختبر التجميع

في المختبر التالي تعمل على **التسجيلات الحقيقية الـ143** في EduGest (تنقصها 6 علامات، اثنتان منها في الوحدة 0490). اختر عمود التجميع والدالة التجميعية، وإن شئت شرط `HAVING`، وراقب ثلاثة أمور في آن واحد: أي الصفوف تكوّن كل مجموعة، وما تعيده الدالة التجميعية، وما جملة SQL التي تبنيها فعلًا.

انتبه بشكل خاص إلى تجربتين:

1. جمّع حسب `module_id` وقارن `COUNT(*)` بـ`COUNT(final_mark)` في الوحدة 0490: هناك تسجيلان بلا علامة.
2. فعّل خانة **«add `student_id` to the SELECT»**: سترى الخطأ `ORA-00979`، وهو الأكثر ظهورًا في التمارين الأولى من الوحدة.

{{< group-lab >}}

{{< quiz >}}
- q: "يحتوي الجدول `ENROLMENT` على 143 صفًا، و6 منها قيمة `final_mark` فيها `NULL`. ماذا يعيد `SELECT COUNT(*), COUNT(final_mark) FROM enrolment`؟"
  options: ["143 و143", "143 و137", "137 و137", "137 و143"]
  answer: 1
  explain: "`COUNT(*)` يعدّ الصفوف (143) و`COUNT(column)` يعدّ القيم غير الفارغة (137). وجميع الدوال التجميعية ما عدا `COUNT(*)` تتجاهل القيم الفارغة."
- q: "لماذا يفشل `SELECT town, name, COUNT(*) FROM student GROUP BY town`؟"
  options: ["لأن `COUNT(*)` لا يقبل `GROUP BY`", "لأن `name` ليس في `GROUP BY` وليس دالة تجميعية: ORA-00979", "لأن `ORDER BY` مفقودة", "لأن `town` يقبل القيم الفارغة"]
  answer: 1
  explain: "كل مجموعة تحتوي على عدة أسماء مختلفة ولا يستطيع Oracle اختيار أحدها. عليك إضافة `name` إلى `GROUP BY`، أو حذفه من `SELECT`، أو تلخيصه بـ`MIN` أو `MAX` أو `LISTAGG`."
- q: "تريد الوحدات الدراسية التي يزيد متوسط علاماتها على 6، محسوبًا من تسجيلات المحاولة الأولى فقط. أين يوضع كل شرط؟"
  options: ["كلاهما في `WHERE`", "كلاهما في `HAVING`", "`attempt = 1` في `WHERE` و`AVG(final_mark) > 6` في `HAVING`", "`attempt = 1` في `HAVING` و`AVG(final_mark) > 6` في `WHERE`"]
  answer: 2
  explain: "يُحكم على المحاولة بالنظر إلى صف واحد، فتُصفّى في `WHERE` (وهذا يقلّل أيضًا الصفوف قبل التجميع). أما المتوسط فلا يوجد إلا بعد تكوين المجموعة: مكانه `HAVING`."
{{< /quiz >}}

---

{{< sesion n="3" h="2" tipo="t" >}}الربط الداخلي: INNER JOIN{{< /sesion >}}

## 3. الربط الداخلي: INNER JOIN

### 3.1 ما المشكلة التي يحلّها

يوزّع التطبيع (normalisation، UD04) المعلومات كي لا تتكرر: لا يخزّن `ENROLMENT` اسم الطالب، بل `student_id` الخاص به. هذا هو التصميم الصحيح، لكنه يترك مشكلة عملية: محضر التقييم يحتاج إلى **الاسم** لا إلى المعرّف.

**الربط** (join) هو العملية التي تعيد جمع تلك المعلومات: يدمج صفوفًا من جدولين أو أكثر بإقرانها عبر شرط، يكون عادةً تساويًا بين مفتاح أجنبي والمفتاح الأساسي الذي يشير إليه.

```mermaid
flowchart LR
    M["ENROLMENT<br/>student_id = 3<br/>mark = 8"] -->|student_id| A["STUDENT<br/>student_id = 3<br/>Noelia Verdú Espí"]
    M -->|module_id| MO["MODULE<br/>module_id = 2<br/>Bases de datos"]
```

{{% curiosidad titulo="كلفة الجداء الديكارتي" %}}
عبارة `FROM a, b` بلا شرط ربط تدمج كل صف من `a` مع كل صف من `b`. فمع جدولين من 1,000 صف تحصل على **1,000,000** صف، ومع ثلاثة جداول من 1,000 صف تحصل على مليار. ولهذا فإن نسيان شرط `JOIN` من الأخطاء التي يستغرق تنفيذها أطول وقت.
{{% /curiosidad %}}

### 3.2 نقطة الانطلاق: الجداء الديكارتي

إذا كتبت جدولين في `FROM` **بلا شرط**، يدمج Oracle **كل** صف من الأول مع **كل** صف من الثاني. هذا هو **الجداء الديكارتي** (Cartesian product)، ويُكتب في SQL الحديثة `CROSS JOIN`:

```sql
SELECT (SELECT COUNT(*) FROM student_group) AS groups_count,
       (SELECT COUNT(*) FROM programme) AS programmes,
       (SELECT COUNT(*) FROM student_group g CROSS JOIN programme c) AS product
FROM   dual;
```

| GROUPS_COUNT | PROGRAMMES | PRODUCT |
|---|---|---|
| 6 | 4 | 24 |

*صف واحد*

للجداء الديكارتي بين `STUDENT_GROUP` و`PROGRAMME` **24 صفًا**: 6 × 4. وتوقّع هذا الرقم هو بالضبط ما عليك أن تتعلّمه. والصفوف الأولى، مرتّبةً، تكشف المشكلة:

```sql
SELECT g.group_code, g.programme_code AS group_programme, c.programme_code AS table_programme
FROM   student_group g CROSS JOIN programme c
ORDER  BY g.group_code, c.programme_code
FETCH FIRST 8 ROWS ONLY;
```

| GROUP_CODE | GROUP_PROGRAMME | TABLE_PROGRAMME |
|---|---|---|
| 1ASIR | ASIR | ASIR |
| 1ASIR | ASIR | DAM |
| 1ASIR | ASIR | DAW |
| 1ASIR | ASIR | SMR |
| 1DAM | DAM | ASIR |
| 1DAM | DAM | DAM |
| 1DAM | DAM | DAW |
| 1DAM | DAM | SMR |

*8 صفوف*

من الصفوف الأربعة لكل فوج، **صف واحد فقط له معنى**: الصف الذي يقرن الفوج ببرنامجه *هو*. والربط الداخلي هو بالضبط الجداء الديكارتي **مضافًا إليه الشرط** الذي ينتقي تلك الصفوف ذات المعنى.

> [!CAUTION]
> ينمو الجداء الديكارتي بالضرب. فمع تسجيلات EduGest الـ143 وغياباتها الـ46 يبلغ 6,578 صفًا؛ ومع جدولين من مليون صف لكل منهما سيبلغ ترليونًا. إذا استغرق استعلامٌ دهرًا أو أعاد عددًا غير معقول من الصفوف، فأول ما يجب الشك فيه هو **شرط ربط منسيّ**.

### 3.3 صياغة `JOIN … ON`

{{< sgbd "Standard SQL" >}}

```text
SELECT columns
FROM   table1 alias1
       [INNER] JOIN table2 alias2 ON matching_condition
       [INNER] JOIN table3 alias3 ON matching_condition
WHERE  filter_conditions
```

| العنصر | المعنى |
|---|---|
| `JOIN table2` | الجدول المضاف إلى الربط |
| `ON condition` | كيفية إقران الصفوف؛ وهو **إلزامي** في `JOIN` |
| `INNER` | اختياري: `JOIN` وحدها تعني دائمًا ربطًا **داخليًا** |
| `alias` | اسم قصير للجدول؛ وهو أساسي لتأهيل الأعمدة |

مثال بسيط، كل وحدة دراسية مع الاسم الكامل لبرنامجها:

```sql
SELECT mo.code, mo.name AS module, c.name AS programme, mo.course_year, mo.hours
FROM   module mo
       JOIN programme c ON c.programme_code = mo.programme_code
WHERE  mo.programme_code = 'ASIR'
ORDER  BY mo.code;
```

| CODE | MODULE | PROGRAMME | COURSE_YEAR | HOURS |
|---|---|---|---|---|
| 0369 | Implantación de sistemas operativos | Administración de Sistemas Informáticos en Red | 1 | 224 |
| 0370 | Planificación y administración de redes | Administración de Sistemas Informáticos en Red | 1 | 192 |
| 0371 | Fundamentos de hardware | Administración de Sistemas Informáticos en Red | 1 | 96 |
| 0372 | Gestión de bases de datos | Administración de Sistemas Informáticos en Red | 1 | 160 |
| 0373 | Lenguajes de marcas y sistemas de gestión de información | Administración de Sistemas Informáticos en Red | 1 | 96 |

*5 صفوف*

النتيجة المتوقعة: **5 صفوف**، أي عدد وحدات ASIR نفسه. فالربط عبر مفتاح أجنبي نحو مفتاح أساسي **لا يمكن أن يضاعف الصفوف**: لكل وحدة دراسية برنامج واحد بالضبط. وهذا هو أنفع تحقّق في الوحدة.

> [!IMPORTANT]
> **استخدم دائمًا الأسماء المستعارة للجداول وأهّل كل عمود.** ليست المسألة مسألة مظهر:
>
> - لكل من `MODULE` و`PROGRAMME` عمود اسمه `name`. ودون تأهيل، سيعطي `SELECT name` الخطأ `ORA-00918: column ambiguously defined`.
> - حين تقرأ الاستعلام بعد أشهر، يخبرك `c.name` من أين تأتي البيانات؛ أما `name` فلا.
> - إذا أضاف أحدهم عمودًا إلى جدول، فقد يصبح الاستعلام غير المؤهَّل فجأةً ملتبسًا ويتوقف عن الترجمة.

### 3.4 ربط ثلاثة جداول وأربعة

تتسلسل عمليات الربط. والطريقة هي نفسها دائمًا: **تتبّع مسار المفاتيح الأجنبية** من الجدول الذي يحتوي على البيانات التي تبحث عنها إلى الجدول الذي يحتوي على البيانات التي تريد عرضها.

```mermaid
flowchart LR
    F[ABSENCE] -->|enrolment_id| M[ENROLMENT]
    M -->|student_id| A[STUDENT]
    M -->|module_id| MO[MODULE]
    MO -->|programme_code| C[PROGRAMME]
    A -->|group_code| G[STUDENT_GROUP]
```

ثلاثة جداول: طلاب 2DAM مع فوجهم واسم البرنامج.

```sql
SELECT a.surnames || ', ' || a.name AS student,
       g.group_code, g.shift, c.name AS programme
FROM   student a
       JOIN student_group g ON g.group_code = a.group_code
       JOIN programme c ON c.programme_code = g.programme_code
WHERE  g.group_code = '2DAM'
ORDER  BY a.surnames;
```

| STUDENT | GROUP_CODE | SHIFT | PROGRAMME |
|---|---|---|---|
| Alemany Vidal, Martina | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Belda Quiles, Lucía | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Brotons Iborra, Hugo | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Cerdá Tomás, Nerea | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Domènech Quiles, María | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |
| Ripoll Agulló, Iván | 2DAM | M | Desarrollo de Aplicaciones Multiplataforma |

*6 صفوف*

أربعة جداول: الإسنادات التدريسية لـ2DAM، التي تجمع `TEACHES` مع `MODULE` و`STUDENT_GROUP` و`TEACHER`.

```sql
SELECT g.group_code, mo.code, mo.name AS module,
       p.surnames AS teacher, i.weekly_hours
FROM   teaches i
       JOIN module mo   ON mo.module_id   = i.module_id
       JOIN student_group g     ON g.group_code    = i.group_code
       JOIN teacher p  ON p.teacher_id  = i.teacher_id
WHERE  i.group_code = '2DAM'
ORDER  BY mo.code;
```

| GROUP_CODE | CODE | MODULE | TEACHER | WEEKLY_HOURS |
|---|---|---|---|---|
| 2DAM | 0486 | Acceso a datos | Ferrándiz Mora | 4 |
| 2DAM | 0488 | Desarrollo de interfaces | Navarro Ruiz | 4 |
| 2DAM | 0489 | Programación multimedia y dispositivos móviles | Cano Vidal | 3 |
| 2DAM | 0490 | Programación de servicios y procesos | Ferrándiz Mora | 2 |
| 2DAM | 0491 | Sistemas de gestión empresarial | Pastor Gil | 3 |

*5 صفوف*

> [!TIP]
> **ابنِ عمليات الربط واحدةً تلو الأخرى.** أضف جدولًا، ونفّذ `SELECT COUNT(*)`، وتحقّق من أن الرقم هو ما تتوقعه، ثم انتقل إلى التالي. وبذلك، حين يخرج الرقم عن السيطرة، ستعرف بالضبط أي `JOIN` تسبّب في ذلك. وقد بُني التمرين 6.7 حول هذه التقنية.

### 3.5 الربط والتجميع معًا

المعتاد في التقارير هو الربط ثم التلخيص. ولا يتغيّر الترتيب المنطقي: أولًا `FROM` (مع عمليات الربط)، ثم `WHERE`، ثم `GROUP BY`.

```sql
SELECT c.programme_code, c.name AS programme,
       COUNT(m.enrolment_id)     AS enrolments,
       COUNT(m.final_mark)       AS marked,
       ROUND(AVG(m.final_mark), 2) AS average
FROM   programme c
       JOIN module mo    ON mo.programme_code = c.programme_code
       JOIN enrolment m  ON m.module_id  = mo.module_id
GROUP  BY c.programme_code, c.name
ORDER  BY c.programme_code;
```

| PROGRAMME_CODE | PROGRAMME | ENROLMENTS | MARKED | AVERAGE |
|---|---|---|---|---|
| ASIR | Administración de Sistemas Informáticos en Red | 25 | 24 | 7.07 |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 68 | 65 | 6.29 |
| DAW | Desarrollo de Aplicaciones Web | 50 | 48 | 6.09 |

*3 صفوف*

أحد البرامج الأربعة مفقود: **لا يظهر SMR** لأنه لا يملك وحدات دراسية، وبالتالي لا ينجو أي من صفوفه من الربط الداخلي. وهذه بالضبط المشكلة التي يحلّها القسم 4.

> [!NOTE]
> وُضع في `GROUP BY` كلٌّ من `c.programme_code` **و**`c.name`، مع أن الاسم يعتمد وظيفيًا على الرمز. يشترط Oracle أن تكون كل الأعمدة غير المجمَّعة في `SELECT` موجودة في `GROUP BY`. وحين تجمّع حسب كيان، ضمّن مفتاحه الأساسي في `GROUP BY`: فهذا يضمن عدم دمج كيانين لهما الاسم نفسه.

### 3.6 الصياغة القديمة وأشكال أخرى من الربط

#### صياغة الفاصلة (القديمة)

قبل معيار SQL-92 كان شرط الربط يُكتب في `WHERE`:

```sql
-- Old syntax: do NOT use it in new code
SELECT mo.code, c.name
FROM   module mo, programme c
WHERE  c.programme_code = mo.programme_code
AND    mo.course_year = 2;
```

تعيد بالضبط ما تعيده نسخة `JOIN … ON`، لكن فيها مشكلتين خطيرتين تفسّران لماذا تقضي القاعدة المهنية بعدم استخدامها:

1. **تخلط** شروط الربط بشروط التصفية: في استعلام من ستة جداول وعشرة شروط يستحيل أن ترى بنظرة واحدة ما إذا كان أحد الإقرانات مفقودًا.
2. إذا **نسيت** شرطًا، فلا يظهر أي خطأ إطلاقًا: تحصل بصمت على جداء ديكارتي جزئي بنتائج خاطئة.

يجب أن تكون قادرًا على قراءتها لأنها تظهر في قدر كبير من الشيفرة القديمة وفي توثيق Oracle القديم، لكن اكتب دائمًا `JOIN … ON`.

#### `USING`

حين تحمل الأعمدة المُقرَنة **الاسم نفسه** في الجدولين، تختصر `USING` الصياغة:

```sql
SELECT code, programme_code, programme_name
FROM   (SELECT mo.code, mo.programme_code, c.name AS programme_name
        FROM   module mo JOIN programme c USING (programme_code))
FETCH FIRST 3 ROWS ONLY;
```

> [!WARNING]
> لـ`USING` خاصية مفاجئة: العمود المشترك **لم يعد ينتمي إلى جدول محدّد** ولا يمكن تأهيله. فـ`SELECT mo.programme_code … USING (programme_code)` يعطي `ORA-25154: column part of USING clause cannot have qualifier`. عليك كتابة `programme_code` بلا اسم مستعار.

#### `NATURAL JOIN`

يقرن `NATURAL JOIN` تلقائيًا حسب **كل** الأعمدة التي تحمل الاسم نفسه في الجدولين. يبدو مريحًا وهو خطير:

```sql
SELECT COUNT(*) FROM module NATURAL JOIN programme;
```

| COUNT(*) |
|---|
| 0 |

*صف واحد*

صفر صفوف. يشترك `MODULE` و`PROGRAMME` في اسمَي عمودين **اثنين**: `programme_code` **و**`name`. ويشترط `NATURAL JOIN` تطابقهما معًا، ولا توجد وحدة دراسية تحمل اسم برنامجها نفسه.

> [!CAUTION]
> **لا تستخدم `NATURAL JOIN` في الشيفرة الحقيقية.** يعتمد الربط على أسماء الأعمدة، فإضافة عمود اسمه `name` أو `start_date` أو `remarks` إلى جدول قد تغيّر بصمت نتيجة استعلامات ظلّت تعمل لسنوات. اكتب الشرط دائمًا صراحةً في `ON`.

#### الشروط في `ON` أم في `WHERE`

في الربط **الداخلي** لا فرق بين وضع شرط تصفية في `ON` أو في `WHERE`: النتيجة متطابقة، ويعيد مُحسِّن Oracle ترتيبها بالطريقة نفسها.

```sql
-- Equivalent (inner join)
FROM module mo JOIN programme c ON c.programme_code = mo.programme_code AND mo.course_year = 2
FROM module mo JOIN programme c ON c.programme_code = mo.programme_code WHERE mo.course_year = 2
```

أما في الربط **الخارجي** فهما **غير** متكافئين، والفرق من أكثر الفخاخ شيوعًا في الوحدة الدراسية: يُحلَّل في القسم 4.4. الاصطلاح الموصى به: في `ON` ما يُقرِن فقط؛ وفي `WHERE` ما يُصفّي.

### 3.7 مختبر الربط

يربط المختبر التالي بين جدولين حقيقيين من EduGest: **الأفواج** الستة (أحدها، 2ASIR، بلا مرشد مُسنَد) و7 **أساتذة** (اثنان منهم ليسا مرشدَين لأي فوج). غيّر نوع الربط وراقب ثلاثة أمور: جملة SQL المولَّدة، وأي الصفوف تبقى، وكم صفًا يخرج.

قبل أن تلمس أي شيء، توقّع الأرقام: كم صفًا يجب أن يعيد كل نوع من الربط؟ ثم تحقّق. واستخدم أيضًا الخانتين في الأسفل، اللتين تعيدان إنتاج الخطأين الكلاسيكيين في الوحدة: المرشّح في `WHERE` الذي يلغي الربط الخارجي، والفرق بين وضع شرط في `ON` أو في `WHERE`.

{{< join-lab >}}

{{< quiz >}}
- q: "في `ABSENCE` 46 صفًا وفي `ENROLMENT` 143. كم صفًا يعيد `SELECT * FROM absence f JOIN enrolment m ON m.enrolment_id = f.enrolment_id`؟"
  options: ["46", "143", "189", "6578"]
  answer: 0
  explain: "كل غياب يشير إلى تسجيل واحد بالضبط عبر مفتاح أجنبي إلزامي، فلا يتكرر أي صف ولا يضيع: 46. أما الـ6578 صفًا (46 × 143) فهي الجداء الديكارتي، وهو ما ستحصل عليه لو نسيت `ON`."
- q: "لماذا يعطي `SELECT name FROM module mo JOIN programme c ON c.programme_code = mo.programme_code` الخطأ ORA-00918؟"
  options: ["لأن `INNER` مفقودة", "لأن `name` موجود في الجدولين ولم يُؤهَّل", "لأن `programme_code` يقبل القيم الفارغة", "لأنه يجب استخدام `USING`"]
  answer: 1
  explain: "ORA-00918 تعني *column ambiguously defined*. عليك كتابة `mo.name` أو `c.name`. ولهذا يُؤهَّل كل عمود دائمًا."
- q: "استعلام يربط `STUDENT` بـ`ENROLMENT` يعيد 143 صفًا بدل 32. ما الذي يحدث؟"
  options: ["هناك خطأ: يجب أن يعيد 32", "إنه صحيح: للطالب عدة تسجيلات، فيتكرر صفه مرة لكل تسجيل", "تنقصه `DISTINCT`", "ينقصه ربط خارجي"]
  answer: 1
  explain: "حين تربط عبر طرف «المتعدد» في علاقة 1:N، يظهر صف طرف «الواحد» مكررًا. هذا هو السلوك المتوقع؛ وإن أردت صفًا واحدًا لكل طالب فعليك التجميع."
{{< /quiz >}}

---

{{< sesion n="5" h="2" tipo="t" >}}الربط الخارجي والربط الذاتي{{< /sesion >}}

## 4. الربط الخارجي: LEFT وRIGHT وFULL JOIN

### 4.1 ما المشكلة التي يحلّها

لا يعيد الربط الداخلي إلا الصفوف **المتطابقة**. وهذا يحذف بصمت معلومات تكون في الغالب الأهم في التقرير:

| سؤال في EduGest | ما يخفيه الربط الداخلي |
|---|---|
| كم فوجًا لكل برنامج؟ | SMR، الذي لا أفواج له |
| من مرشد كل فوج؟ | 2ASIR، الذي لا مرشد له بعد |
| كم طالبًا في كل فوج؟ | 2ASIR، الذي لا طلاب مسجّلين فيه |
| ما الأساتذة في كل قسم؟ | Matemáticas، الذي لا أساتذة مُسنَدين إليه |
| أي الطلاب لديهم تسجيل؟ | الطلاب الثلاثة بلا فوج وبلا تسجيل |

في كل هذه الحالات، الصف «الذي لا شريك له» هو بالضبط ما يجب اكتشافه ومعالجته. ويحتفظ **الربط الخارجي** (outer join) بصفوف جدول حتى لو لم تجد شريكًا في الآخر، مالئًا الأعمدة الناقصة بـ`NULL`.

| النوع | يحتفظ بـ | متى يُستخدم |
|---|---|---|
| `A LEFT [OUTER] JOIN B` | **كل** صفوف `A` | «كل الأفواج، مع مرشدها إن وُجد» |
| `A RIGHT [OUTER] JOIN B` | **كل** صفوف `B` | الشيء نفسه بالعكس؛ نادر الاستخدام عمليًا |
| `A FULL [OUTER] JOIN B` | كل صفوف `A` **و**كل صفوف `B` | مطابقة قائمتين: اكتشاف اليتامى في الجهتين |

كلمة `OUTER` اختيارية: `LEFT JOIN` و`LEFT OUTER JOIN` شيء واحد.

### 4.2 `LEFT JOIN`: الحالة المعتادة

```sql
SELECT g.group_code, g.programme_code, g.shift, g.tutor_id,
       p.surnames || ', ' || p.name AS tutor
FROM   student_group g
       LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
ORDER  BY g.group_code;
```

| GROUP_CODE | PROGRAMME_CODE | SHIFT | TUTOR_ID | TUTOR |
|---|---|---|---|---|
| 1ASIR | ASIR | M | 105 | Brotons Sala, Elena |
| 1DAM | DAM | M | 103 | Ferrándiz Mora, Lucía |
| 1DAW | DAW | T | 106 | Cano Vidal, Raúl |
| 2ASIR | ASIR | M | (null) | (null) |
| 2DAM | DAM | M | 104 | Navarro Ruiz, Andrés |
| 2DAW | DAW | T | 107 | Gómez Pérez, Nuria |

*6 صفوف*

النتيجة المتوقعة: **صفوف `STUDENT_GROUP` الستة**، لأن `STUDENT_GROUP` على اليسار. ويُحتفَظ بصف 2ASIR مع كل أعمدة `TEACHER` بقيمة `NULL`. ولعرضه، اجمعه مع دوال UD06:

```sql
SELECT g.group_code,
       NVL(p.surnames || ', ' || p.name, '(sin tutor asignado)') AS tutor
FROM   student_group g
       LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
ORDER  BY g.group_code;
```

حالة كلاسيكية أخرى، بالربط في اتجاه 1:N. كل البرامج مع أفواجها:

```sql
SELECT c.programme_code, c.name AS programme, g.group_code, g.shift
FROM   programme c
       LEFT JOIN student_group g ON g.programme_code = c.programme_code
ORDER  BY c.programme_code, g.group_code;
```

| PROGRAMME_CODE | PROGRAMME | GROUP_CODE | SHIFT |
|---|---|---|---|
| ASIR | Administración de Sistemas Informáticos en Red | 1ASIR | M |
| ASIR | Administración de Sistemas Informáticos en Red | 2ASIR | M |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 1DAM | M |
| DAM | Desarrollo de Aplicaciones Multiplataforma | 2DAM | M |
| DAW | Desarrollo de Aplicaciones Web | 1DAW | T |
| DAW | Desarrollo de Aplicaciones Web | 2DAW | T |
| SMR | Sistemas Microinformáticos y Redes | (null) | (null) |

*7 صفوف*

سبعة صفوف: الأزواج الحقيقية الستة إضافةً إلى SMR، الذي يظهر **مرة واحدة** وأعمدة الفوج فارغة.

### 4.3 COUNT في الربط الخارجي: COUNT(*) مقابل COUNT(column)

هنا يلتقي مفهوما الوحدة وينتجان أدقّ أخطائها:

```sql
SELECT g.group_code,
       COUNT(*)           AS group_rows,
       COUNT(a.student_id) AS students
FROM   student_group g
       LEFT JOIN student a ON a.group_code = g.group_code
GROUP  BY g.group_code
ORDER  BY g.group_code;
```

| GROUP_CODE | GROUP_ROWS | STUDENTS |
|---|---|---|
| 1ASIR | 5 | 5 |
| 1DAM | 7 | 7 |
| 1DAW | 6 | 6 |
| 2ASIR | **1** | **0** |
| 2DAM | 6 | 6 |
| 2DAW | 5 | 5 |

*6 صفوف*

> [!IMPORTANT]
> في الربط الخارجي، الصف الذي لا شريك له **موجود** (لهذا كان `COUNT(*)` يساوي 1 لـ2ASIR) لكنه **بلا بيانات** من الجدول الاختياري (لهذا كان `COUNT(a.student_id)` يساوي 0). في `LEFT JOIN` اعدّ دائمًا **عمودًا من الجدول الاختياري**، لا `COUNT(*)` أبدًا، إذا كان ما تريده هو «كم ابنًا لكل أب». والأمر نفسه ينطبق على `SUM`، التي ستعيد `NULL` بدل 0: غلّفها بـ`NVL(SUM(...), 0)`.

### 4.4 فخّ WHERE: كيف تُلغي ربطًا خارجيًا

```sql
-- (a) WRONG: the WHERE discards the null row that the LEFT JOIN has just created
SELECT g.group_code, p.surnames AS tutor
FROM   student_group g LEFT JOIN teacher p ON p.teacher_id = g.tutor_id
WHERE  p.department_id = 1;
-- 5 rows: 2ASIR disappears

-- (b) RIGHT: the condition on the optional table goes in the ON
SELECT g.group_code, p.surnames AS tutor
FROM   student_group g LEFT JOIN teacher p
       ON p.teacher_id = g.tutor_id AND p.department_id = 1;
-- 6 rows: 2ASIR appears with a null tutor
```

يكمن التفسير في ترتيب التقييم: ينشئ `LEFT JOIN` صف 2ASIR وقيمة `p.department_id` فيه `NULL`؛ ثم تقيّم `WHERE` التعبير `NULL = 1`، وقيمته `UNKNOWN`، فتستبعد الصف. إن شرط `WHERE` على عمود من الجدول الاختياري **يحوّل `LEFT JOIN` إلى `INNER JOIN`**.

> [!WARNING]
> **قاعدة يجب تذكّرها:** في الربط الخارجي، الشروط على **الجدول الاختياري** مكانها `ON`؛ والشروط على **الجدول المحفوظ** يمكن أن توضع في `WHERE`.
>
> وهناك استثناء مقصود واحد: `WHERE optional_column IS NULL`، وهو العكس تمامًا، كما يبيّن القسم التالي.

### 4.5 الربط المضاد: العثور على ما هو غير موجود

إذا كان ما تريده هو بالضبط الصفوف **التي لا شريك لها**، فالنمط هو ربط خارجي + `IS NULL` على عمود من الجدول الاختياري. ويُسمّى *الربط المضاد* (anti-join):

```sql
-- Students without any enrolment
SELECT a.student_id, a.name, a.surnames, a.group_code
FROM   student a
       LEFT JOIN enrolment m ON m.student_id = a.student_id
WHERE  m.enrolment_id IS NULL
ORDER  BY a.student_id;
```

| STUDENT_ID | NAME | SURNAMES | GROUP_CODE |
|---|---|---|---|
| 30 | Zoe | Iborra Valero | (null) |
| 31 | Lucas | Agulló Cerdá | (null) |
| 32 | Irene | Belda Iborra | (null) |

*3 صفوف*

إنهم الطلاب الثلاثة الذين ليس لهم فوج وليسوا مسجّلين: مشكلة في جودة البيانات يجب على أمانة المعهد مراجعتها قبل إغلاق التسجيل.

> [!TIP]
> لشرط `IS NULL` اختر عمودًا من الجدول الاختياري **لا يقبل القيم الفارغة** في جدوله (عادةً مفتاحه الأساسي). فلو اخترت عمودًا يقبلها، لما استطعت التمييز بين «لا شريك» و«يوجد شريك بتلك القيمة الفارغة».

### 4.6 `FULL OUTER JOIN`

يحتفظ بصفوف الجدولين كليهما. وهو أداة **المطابقة** (reconciliation) بين قائمتين:

```sql
-- Group ↔ tutor reconciliation: groups without a tutor and teachers who are not tutors
SELECT g.group_code, p.teacher_id, p.surnames
FROM   student_group g
       FULL OUTER JOIN teacher p ON p.teacher_id = g.tutor_id
WHERE  g.group_code IS NULL OR p.teacher_id IS NULL
ORDER  BY g.group_code, p.teacher_id;
```

| GROUP_CODE | TEACHER_ID | SURNAMES |
|---|---|---|
| 2ASIR | (null) | (null) |
| (null) | 101 | Soler Ivars |
| (null) | 102 | Pastor Gil |
| (null) | 108 | Lillo Martí |
| (null) | 109 | Ortiz Llorca |
| (null) | 110 | Ramos Climent |
| (null) | 111 | Vicent Ribes |
| (null) | 112 | Esteve Juan |

*8 صفوف*

فوج واحد بلا مرشد وسبعة أساتذة ليسوا مرشدين لأي فوج. ودون `WHERE` كان الربط سيعيد 13 صفًا: 5 أزواج + 1 + 7.

### 4.7 ملاحظة تاريخية: العامل `(+)` في Oracle

قبل SQL-92 كان Oracle يعبّر عن الربط الخارجي بالعامل `(+)` بجانب عمود الجدول **الذي قد يبقى بلا بيانات**:

{{< sgbd "Oracle 26ai" >}}

```sql
-- Old proprietary syntax: equivalent to STUDENT_GROUP LEFT JOIN TEACHER
SELECT g.group_code, p.surnames
FROM   student_group g, teacher p
WHERE  p.teacher_id(+) = g.tutor_id;
```

لا يزال Oracle يقبله للتوافق، لكن توثيقه نفسه يوصي بالصياغة القياسية: فـ`(+)` غير قابل للنقل، ولا يسمح بـ`FULL OUTER JOIN`، ولا يمكن دمجه بحرية مع `OR` أو `IN`، وفي الاستعلامات متعددة الجداول تصعب قراءته جدًا. يجب أن تتعرّف عليه عند قراءة الشيفرة القديمة و**ألّا** تكتبه.

{{% details title="ماذا يعيد هذا الاستعلام ولماذا؟" %}}
```sql
SELECT c.programme_code, COUNT(g.group_code) AS groups_count
FROM   programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code
WHERE  g.shift = 'M'
GROUP  BY c.programme_code;
```

يعيد صفّين **اثنين** (ASIR بـ2 وDAM بـ2)، لا أربعة. فشرط `WHERE g.shift = 'M'` يحذف الصفوف التي يكون فيها `g.shift` فارغًا، أي صف SMR الذي أنشأه `LEFT JOIN`، ويحذف أيضًا DAW، لأن فوجيه مسائيان. لقد أُلغي الربط الخارجي بالنسبة إلى SMR.

للحصول على البرامج الأربعة مع عدد الأفواج **الصباحية** لكل منها، يجب أن يوضع الشرط في `ON`:

```sql
SELECT c.programme_code, COUNT(g.group_code) AS groups_count
FROM   programme c LEFT JOIN student_group g
       ON g.programme_code = c.programme_code AND g.shift = 'M'
GROUP  BY c.programme_code
ORDER  BY c.programme_code;
```

الآن هناك 4 صفوف: ASIR 2، DAM 2، DAW **0**، SMR **0**.
{{% /details %}}

---

## 5. الربط الذاتي وأنواع أخرى من الربط

### 5.1 الربط الذاتي

يمكن أيضًا ربط جدول **بنفسه**. ويحدث هذا كلما قامت علاقة بين صفوف الجدول نفسه: مدير موظّف، والمتطلّب السابق لوحدة دراسية، والأستاذ الذي يرأس القسم الذي ينتمي إليه.

والمفتاح التقني هو أنه **يلزم اسمان مستعاران مختلفان** كي يعرف Oracle (والقارئ) إلى أي «نسخة» من الجدول تتم الإشارة.

في EduGest ينتمي كل أستاذ إلى قسم، ولكل قسم رئيس هو بدوره أستاذ. ولعرض اسم رئيس القسم بجانب كل أستاذ، يظهر `TEACHER` **مرتين**:

```sql
SELECT p.surnames || ', ' || p.name AS teacher,
       d.name                        AS department,
       NVL(j.surnames || ', ' || j.name, '(vacante)') AS head_of_department,
       CASE WHEN j.teacher_id = p.teacher_id THEN 'Sí' ELSE 'No' END AS is_head
FROM   teacher p
       JOIN department d  ON d.department_id = p.department_id
       LEFT JOIN teacher j ON j.teacher_id     = d.head_id
WHERE  d.department_id IN (2, 3, 5)
ORDER  BY d.name, p.surnames;
```

| TEACHER | DEPARTMENT | HEAD_OF_DEPARTMENT | IS_HEAD |
|---|---|---|---|
| Esteve Juan, David | Administración y Gestión | Esteve Juan, David | Sí |
| Ortiz Llorca, Carmen | Formación y Orientación Laboral | Ortiz Llorca, Carmen | Sí |
| Ramos Climent, Sergio | Formación y Orientación Laboral | Ortiz Llorca, Carmen | No |
| Vicent Ribes, Laura | Inglés | Vicent Ribes, Laura | Sí |

*4 صفوف*

لاحظ الاسمين المستعارين لـ`TEACHER`: `p` هو «الأستاذ» و`j` هو «رئيس قسمه». و`LEFT JOIN` ضروري لأن منصب رئيس القسم قد يكون شاغرًا.

> [!IMPORTANT]
> في الربط الذاتي، الأسماء المستعارة ليست اختيارية: من دونها سيكون `WHERE head_id = teacher_id` ملتبسًا وسيعطي Oracle الخطأ `ORA-00918`. اختر أسماء مستعارة تعبّر عن **الدور** الذي تؤديه كل نسخة (`p`/`j`، `employee`/`manager`، `module`/`prerequisite`)، لا `t1`/`t2`.

### 5.2 الربط الذاتي لمقارنة الصفوف فيما بينها

الاستخدام الآخر للربط الذاتي هو مقارنة صفوف الجدول نفسه: التكرارات، والأزواج، والتطابقات.

```sql
-- Pairs of students in the same group who live in the same town
SELECT a.group_code, a.town,
       a.surnames AS student_1, b.surnames AS student_2
FROM   student a
       JOIN student b ON b.group_code = a.group_code
                    AND b.town = a.town
                    AND b.student_id > a.student_id
WHERE  a.group_code = '1DAM'
ORDER  BY a.town, a.surnames, b.surnames;
```

| GROUP_CODE | TOWN | STUDENT_1 | STUDENT_2 |
|---|---|---|---|
| 1DAM | Alicante | Brotons Soriano | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Brotons Soriano |
| 1DAM | Alicante | Ferri Baeza | Brotons Soriano |
| 1DAM | Alicante | Ferri Baeza | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Cerdá Pérez |
| 1DAM | Alicante | Ferri Baeza | Ferri Baeza |
| 1DAM | Sant Joan d'Alacant | Verdú Espí | Quiles Marco |

*7 صفوف*

تفصيلتان أساسيتان:

- يمنع الشرط `b.student_id > a.student_id` إقران الطالب **بنفسه**، ويمنع ظهور كل زوج **مرتين** (A-B وB-A). وإذا حذفته، تصبح الصفوف السبعة 22 صفًا.
- في 1DAM طالبان مختلفان يحملان لقب «Ferri Baeza» (Adrián وPaula)، وهذا ما يفسّر الصفوف التي تبدو مكررة: إنها أزواج مختلفة بالألقاب نفسها. وهي تذكرة جيدة بأن **الألقاب لا تحدّد هوية الشخص**: ولهذا فالمفتاح الأساسي هو `student_id`.

### 5.3 `CROSS JOIN` المشروع: بناء شبكة كاملة

بدا الجداء الديكارتي في القسم 3.2 مجرد مصدر للأخطاء، لكن له استخدامًا مهنيًا مهمًا: **توليد كل التركيبات الممكنة** كي يعرض التقرير أيضًا الخلايا التي قيمتها صفر.

مثال حقيقي: يطلب تقرير الغيابات الفصلي، لـ**كل فوج**، الغيابات المبرَّرة وغير المبرَّرة. وإذا حُسب بعمليات ربط عادية، فإن الأفواج التي لا غيابات لها لا تظهر ببساطة، ولا التركيبات التي لا غيابات فيها:

```sql
-- Without a grid: only the combinations that exist appear -> 10 rows
SELECT a.group_code, f.justified, COUNT(*) AS absences, SUM(f.hours) AS hours
FROM   absence f
       JOIN enrolment m ON m.enrolment_id = f.enrolment_id
       JOIN student a    ON a.student_id    = m.student_id
GROUP  BY a.group_code, f.justified
ORDER  BY a.group_code, f.justified;
```

بـ`CROSS JOIN` تبني أولًا شبكة «6 أفواج × نوعان من الغياب» ثم تُلحق البيانات بعمليات ربط خارجي:

```sql
SELECT g.group_code, t.justified,
       COUNT(f.absence_id)    AS absences,
       NVL(SUM(f.hours), 0) AS hours
FROM   student_group g
       CROSS JOIN (SELECT 'N' AS justified FROM dual
                   UNION ALL
                   SELECT 'S'                FROM dual) t
       LEFT JOIN student a           ON a.group_code    = g.group_code
       LEFT JOIN enrolment m        ON m.student_id    = a.student_id
       LEFT JOIN absence f ON f.enrolment_id = m.enrolment_id
                                   AND f.justified  = t.justified
GROUP  BY g.group_code, t.justified
ORDER  BY g.group_code, t.justified;
```

| GROUP_CODE | JUSTIFIED | ABSENCES | HOURS |
|---|---|---|---|
| 1ASIR | N | 4 | 6 |
| 1ASIR | S | 5 | 5 |
| 1DAM | N | 7 | 13 |
| 1DAM | S | 2 | 5 |
| 1DAW | N | 5 | 9 |
| 1DAW | S | 2 | 5 |
| 2ASIR | N | 0 | 0 |
| 2ASIR | S | 0 | 0 |
| 2DAM | N | 6 | 14 |
| 2DAM | S | 6 | 11 |
| 2DAW | N | 5 | 8 |
| 2DAW | S | 4 | 5 |

*12 صفًا*

الآن هناك **12 صفًا** (6 × 2) بدل 10، ويظهر 2ASIR بأصفار صريحة، وهذا ما يحتاج رئيس الدراسات إلى رؤيته في التقرير.

> [!NOTE]
> لاحظ اجتماع التقنيات: `CROSS JOIN` **مقصود** لبناء الشبكة، و`LEFT JOIN` كي لا تضيع الخلايا الفارغة، والشرط `f.justified = t.justified` في **`ON`** (لو كان في `WHERE` لفقدنا 2ASIR من جديد)، و`COUNT` على عمود من الجدول الاختياري، و`NVL` حول `SUM`. القواعد الأربع من الأقسام السابقة تعمل معًا.

### 5.4 الربط مع استعلام فرعي أو مع عرض

لا يشترط الربط أن يكون المعاملان جدولين: يمكن أن يكون أحدهما **عرضًا** (view، القسم 7) أو **استعلامًا فرعيًا في `FROM`**، ويُسمّى أيضًا *جدولًا مضمّنًا* (inline table) أو *عرضًا مضمّنًا* (inline view). ويتيح لك هذا التلخيص أولًا ثم الربط بعد ذلك:

```sql
-- Summary per module (subquery) joined with the module catalogue
SELECT mo.code, mo.programme_code, mo.name AS module,
       r.marked, ROUND(r.average, 2) AS average
FROM   (SELECT module_id,
               COUNT(final_mark) AS marked,
               AVG(final_mark)   AS average
        FROM   enrolment
        GROUP  BY module_id) r
       JOIN module mo ON mo.module_id = r.module_id
WHERE  r.average < 6
ORDER  BY r.average, mo.code;
```

| CODE | PROGRAMME_CODE | MODULE | MARKED | AVERAGE |
|---|---|---|---|---|
| 0614 | DAW | Despliegue de aplicaciones web | 5 | 4.9 |
| 0488 | DAM | Desarrollo de interfaces | 6 | 5.42 |
| 0485 | DAM | Programación | 8 | 5.56 |
| 0483 | DAW | Sistemas informáticos | 6 | 5.71 |
| 0613 | DAW | Desarrollo web en entorno servidor | 5 | 5.8 |
| 0484 | DAW | Bases de datos | 6 | 5.92 |
| 0484 | DAM | Bases de datos | 7 | 5.93 |

*7 صفوف*

الوحدات الدراسية السبع التي يقلّ متوسط علاماتها عن 6. لاحظ أن الرمز 0484 يظهر مرتين، مرة لكل برنامج: ففي EduGest توجد الوحدة الرسمية نفسها في DAM وفي DAW بقيمة `module_id` مختلفة، ولهذا فالعمود `programme_code` أساسي لتفسير التقرير.

---

{{< sesion n="7" h="2" tipo="t" >}}الاستعلامات الفرعية وEXISTS وWITH{{< /sesion >}}

## 6. الاستعلامات الفرعية

### 6.1 ما المشكلة التي تحلّها

بعض الأسئلة لا يمكن الإجابة عنها دفعة واحدة لأنها تحتاج إلى **معلومة يجب حسابها هي نفسها أولًا**: فسؤال «الوحدات التي تزيد ساعاتها على المتوسط» يتطلّب حساب المتوسط أولًا. و**الاستعلام الفرعي** (subquery) هو استعلام `SELECT` مكتوب داخل استعلام آخر بين قوسين، ويستخدم الاستعلامُ الخارجي نتيجتَه.

وبحسب **مكان** كتابته و**عدد الصفوف** التي يعيدها، يختلف سلوكه:

| الموضع | الاسم | يجب أن يعيد | مثال على الاستخدام |
|---|---|---|---|
| في `WHERE` / `HAVING` | استعلام فرعي **أحادي الصف** | صفًا واحدًا وعمودًا واحدًا | `hours > (SELECT AVG(hours) …)` |
| في `WHERE` / `HAVING` | استعلام فرعي **متعدد الصفوف** | N صفًا وعمودًا واحدًا | `student_id IN (SELECT …)` |
| في `FROM` | جدول مضمَّن (inline) | N صفًا وN عمودًا | التلخيص قبل الربط |
| في `SELECT` | استعلام فرعي **قياسي** (scalar) | صفًا واحدًا وعمودًا واحدًا | قيمة محسوبة لكل صف |
| مع `EXISTS` | استعلام فرعي **للوجود** | أي شيء | «هل يوجد أي صف…؟» |

### 6.2 الاستعلامات الفرعية أحادية الصف

تُستخدم مع عوامل المقارنة المعتادة (`=`، `<>`، `>`، `<`، `>=`، `<=`). ويجب أن يعيد الاستعلام الفرعي **صفًا واحدًا وعمودًا واحدًا بالضبط**؛ ويُضمن ذلك عادةً بدالة تجميعية من دون `GROUP BY`.

```sql
-- Average hours of the DAM modules: 132
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAM'
AND    hours > (SELECT AVG(hours) FROM module WHERE programme_code = 'DAM')
ORDER  BY hours DESC, code;
```

| CODE | NAME | HOURS |
|---|---|---|
| 0485 | Programación | 256 |
| 0483 | Sistemas informáticos | 160 |
| 0484 | Bases de datos | 160 |

*3 صفوف*

> [!WARNING]
> إذا أعاد استعلام فرعي أحادي الصف **أكثر من صف**، يُطلق Oracle الخطأ `ORA-01427: single-row subquery returns more than one row`. وهو الخطأ النموذجي في `WHERE hours > (SELECT hours FROM module WHERE programme_code = 'DAM')`: فهناك 10 وحدات في DAM، أي 10 قيم. والحل إمّا التلخيص (`AVG`، `MAX`…) وإمّا استخدام عامل متعدد الصفوف (`ANY`، `ALL`، `IN`).

تعمل الاستعلامات الفرعية أيضًا في `HAVING`، عندما يُقارَن الشرط على المجموعة بقيمة عامة:

```sql
-- Modules whose average mark is above the school's overall average (6.36)
SELECT module_id, COUNT(final_mark) AS marked, ROUND(AVG(final_mark), 2) AS average
FROM   enrolment
GROUP  BY module_id
HAVING AVG(final_mark) > (SELECT AVG(final_mark) FROM enrolment)
ORDER  BY average DESC
FETCH FIRST 5 ROWS ONLY;
```

| MODULE_ID | MARKED | AVERAGE |
|---|---|---|
| 21 | 4 | 8 |
| 20 | 5 | 7.4 |
| 5 | 7 | 7.21 |
| 24 | 5 | 6.85 |
| 22 | 5 | 6.8 |

*5 صفوف*

### 6.3 الاستعلامات الفرعية متعددة الصفوف: IN وANY وALL

| العامل | المعنى | المكافئ |
|---|---|---|
| `IN (subquery)` | يساوي **أيًّا** من القيم | `= ANY` |
| `NOT IN (subquery)` | يختلف عن **جميع** القيم | `<> ALL` |
| `> ANY (subquery)` | أكبر من **قيمة واحدة على الأقل**: أكبر من **الحد الأدنى** | `> MIN(…)` |
| `> ALL (subquery)` | أكبر من **الجميع**: أكبر من **الحد الأقصى** | `> MAX(…)` |
| `< ANY` / `< ALL` | أصغر من الحد الأقصى / أصغر من الحد الأدنى | |

```sql
-- Students enrolled in Bases de datos (code 0484, in any programme)
SELECT a.student_id, a.surnames || ', ' || a.name AS student, a.group_code
FROM   student a
WHERE  a.student_id IN (SELECT m.student_id
                       FROM   enrolment m
                              JOIN module mo ON mo.module_id = m.module_id
                       WHERE  mo.code = '0484')
ORDER  BY a.group_code, a.surnames;
```

| STUDENT_ID | STUDENT | GROUP_CODE |
|---|---|---|
| 5 | Brotons Soriano, Andrea | 1DAM |
| 6 | Cerdá Pérez, Tomás | 1DAM |
| 1 | Ferri Baeza, Adrián | 1DAM |
| 4 | Ferri Baeza, Paula | 1DAM |
| 2 | Iborra Ferri, Rubén | 1DAM |
| 7 | Quiles Marco, Valeria | 1DAM |
| 3 | Verdú Espí, Noelia | 1DAM |
| 18 | Alemany Pérez, Daniel | 1DAW |
| 16 | Espí Marco, Julia | 1DAW |
| 17 | Iborra Alemany, Jorge | 1DAW |
| 15 | Soriano Domènech, Manuel | 1DAW |
| 19 | Torregrosa Planelles, Alba | 1DAW |
| 14 | Valero Cerdá, Carla | 1DAW |

*13 صفًا*

```sql
-- DAW modules with more hours than the shortest ASIR module (96 h)
SELECT code, name, hours
FROM   module
WHERE  programme_code = 'DAW'
AND    hours > ANY (SELECT hours FROM module WHERE programme_code = 'ASIR')
ORDER  BY hours, code;
```

| CODE | NAME | HOURS |
|---|---|---|
| 0615 | Diseño de interfaces web | 120 |
| 0373 | Lenguajes de marcas y sistemas de gestión de información | 128 |
| 0612 | Desarrollo web en entorno cliente | 140 |
| 0483 | Sistemas informáticos | 160 |
| 0484 | Bases de datos | 160 |
| 0613 | Desarrollo web en entorno servidor | 160 |
| 0485 | Programación | 256 |

*7 صفوف*

> [!TIP]
> قراءة `ANY` و`ALL` صعبة. حوّلهما دائمًا إلى الصيغة التجميعية قبل كتابتهما: `> ANY` تعني `> (SELECT MIN(...))` و`> ALL` تعني `> (SELECT MAX(...))`. وإن كنت في شك، فاكتب الصيغة التي تستخدم `MIN`/`MAX`: فهي مكافئة وأوضح بكثير. والفرق العملي الوحيد يظهر مع الاستعلامات الفرعية الفارغة.

### 6.4 فخّ NOT IN مع القيم الفارغة

```sql
-- Teachers who are NOT tutors of any group
SELECT COUNT(*) AS row_count
FROM   teacher
WHERE  teacher_id NOT IN (SELECT tutor_id FROM student_group);
```

| ROW_COUNT |
|---|
| 0 |

*صف واحد*

صفر صفوف، مع أننا نعلم أن هناك سبعة أساتذة ليست لديهم مجموعة يشرفون عليها. **هذا ليس خطأً برمجيًا في Oracle**: إنه المنطق الثلاثي القيم الذي رأيناه في UD06. فالاستعلام الفرعي يعيد ست قيم، إحداها `NULL` (فمجموعة 2ASIR ليس لها مشرف). وبالتالي:

```text
teacher_id NOT IN (105, 103, 106, NULL, 104, 107)
   ≡  teacher_id <> 105 AND … AND teacher_id <> NULL
   ≡  TRUE AND … AND UNKNOWN
   ≡  UNKNOWN   →  the WHERE lets no row through
```

هناك طريقتان صحيحتان لكتابته:

```sql
-- (a) Exclude the nulls from the subquery
SELECT teacher_id, surnames
FROM   teacher
WHERE  teacher_id NOT IN (SELECT tutor_id FROM student_group WHERE tutor_id IS NOT NULL)
ORDER  BY teacher_id;

-- (b) NOT EXISTS: immune to nulls (recommended)
SELECT p.teacher_id, p.surnames || ', ' || p.name AS teacher
FROM   teacher p
WHERE  NOT EXISTS (SELECT 1 FROM student_group g WHERE g.tutor_id = p.teacher_id)
ORDER  BY p.teacher_id;
```

| TEACHER_ID | TEACHER |
|---|---|
| 101 | Soler Ivars, Marta |
| 102 | Pastor Gil, Javier |
| 108 | Lillo Martí, Pablo |
| 109 | Ortiz Llorca, Carmen |
| 110 | Ramos Climent, Sergio |
| 111 | Vicent Ribes, Laura |
| 112 | Esteve Juan, David |

*7 صفوف*

> [!CAUTION]
> **استخدام `NOT IN` على استعلام فرعي قد يعيد `NULL` خطأ تصميمي ينتظر لحظة وقوعه.** ففي اليوم الذي يترك فيه أحدهم مفتاحًا أجنبيًا فارغًا، سيتوقف الاستعلام عن إعادة الصفوف من دون أن يُطلق أي خطأ. استخدم `NOT EXISTS` أو أضف `IS NOT NULL` في الاستعلام الفرعي. أما `IN` (الصيغة الإيجابية) فلا تعاني من هذه المشكلة: فمع القيم الفارغة لا يحدث تطابق ببساطة.

### 6.5 الاستعلامات الفرعية المترابطة وEXISTS

يكون الاستعلام الفرعي **مترابطًا** (correlated) عندما يشير إلى عمود من الاستعلام الخارجي. ومن الناحية المفاهيمية يُقيَّم **مرة واحدة لكل صف** من الاستعلام الخارجي، بقيمة ذلك الصف.

```sql
-- 2DAW enrolments whose mark is above the average of THEIR module
SELECT a.surnames || ', ' || a.name AS student, mo.code, m.final_mark,
       (SELECT ROUND(AVG(m2.final_mark), 2)
        FROM   enrolment m2
        WHERE  m2.module_id = m.module_id) AS module_average
FROM   enrolment m
       JOIN student a  ON a.student_id  = m.student_id
       JOIN module mo ON mo.module_id = m.module_id
WHERE  a.group_code = '2DAW'
AND    m.final_mark > (SELECT AVG(m2.final_mark)
                       FROM   enrolment m2
                       WHERE  m2.module_id = m.module_id)
ORDER  BY mo.code, m.final_mark DESC;
```

| STUDENT | CODE | FINAL_MARK | MODULE_AVERAGE |
|---|---|---|---|
| Carbonell Soriano, Elena | 0612 | 8.75 | 6.38 |
| Sala Brotons, Mateo | 0612 | 6.5 | 6.38 |
| Carbonell Soriano, Elena | 0613 | 7.25 | 5.8 |
| Amorós Guillem, Sara | 0613 | 6 | 5.8 |
| Verdú Castelló, Nicolás | 0614 | 8 | 4.9 |
| Sala Brotons, Mateo | 0614 | 7.5 | 4.9 |
| Sala Brotons, Mateo | 0615 | 9.25 | 6.75 |
| Amorós Guillem, Sara | 0615 | 7.25 | 6.75 |
| Planelles Marco, Sofía | 0615 | 7 | 6.75 |

*9 صفوف*

يكمن الترابط في `m2.module_id = m.module_id`: فـ`m` هو الصف الخارجي و`m2` يمرّ على جميع تسجيلات **تلك** الوحدة. ومن دون الترابط، سيكون المتوسط هو المتوسط العام للمركز وستختلف النتيجة.

**`EXISTS`** عامل يسأل فقط عمّا إذا كان الاستعلام الفرعي يعيد **صفًا واحدًا على الأقل**؛ ولا ينظر إلى القيم. لذلك يُكتب في داخله `SELECT 1` (أو `SELECT *`): فلا فرق بينهما.

```sql
-- Students with at least one unjustified absence
SELECT a.student_id, a.surnames || ', ' || a.name AS student, a.group_code
FROM   student a
WHERE  EXISTS (SELECT 1
               FROM   absence f
                      JOIN enrolment m ON m.enrolment_id = f.enrolment_id
               WHERE  m.student_id    = a.student_id
               AND    f.justified  = 'N')
ORDER  BY a.group_code, a.surnames
FETCH FIRST 6 ROWS ONLY;
```

| STUDENT_ID | STUDENT | GROUP_CODE |
|---|---|---|
| 25 | Iborra Torregrosa, Diego | 1ASIR |
| 27 | Tomás Vidal, Álex | 1ASIR |
| 6 | Cerdá Pérez, Tomás | 1DAM |
| 1 | Ferri Baeza, Adrián | 1DAM |
| 7 | Quiles Marco, Valeria | 1DAM |
| 3 | Verdú Espí, Noelia | 1DAM |

*6 صفوف*

| التقنية | متى تُفضَّل |
|---|---|
| `JOIN` | عندما تحتاج إلى **عرض** أعمدة من الجدول الآخر |
| `IN (subquery)` | عندما تكتفي بالتصفية، والاستعلام الفرعي صغير ولا يعيد قيمًا فارغة |
| `EXISTS` | عندما تكتفي بالتصفية، والاستعلام الفرعي كبير أو مترابط؛ أو توجد قيم فارغة |
| `NOT EXISTS` | «لا يوجد أي…»: مفضَّل دائمًا على `NOT IN` |
| `LEFT JOIN … IS NULL` | مثل `NOT EXISTS`؛ اختر ما يقرؤه فريقك بسهولة أكبر |

> [!NOTE]
> قد **يكرّر** الربطُ الصفوفَ إذا كان للجدول الآخر عدة تطابقات؛ أما `EXISTS` فلا يفعل ذلك أبدًا، لأنه يسأل فقط عمّا إذا كان هناك أي تطابق. فإذا أعاد استعلام يستخدم `JOIN` صفوفًا مكررة وكان كل ما تريده هو التصفية، فاستبدله بـ`EXISTS` بدلًا من إضافة `DISTINCT`.

### 6.6 تسمية الخطوات: عبارة WITH ‏(CTE)

عندما يحتاج استعلام إلى خطوتين أو ثلاث خطوات وسيطة، فإن تداخل الاستعلامات الفرعية يجعله غير مقروء. وتسمح عبارة `WITH`، التي تُسمّى أيضًا **تعبير الجدول المشترك** (Common Table Expression ‏- CTE)، بـ**إعطاء اسم** لكل خطوة وكتابة الخطوات بالترتيب الذي تفكّر فيه.

{{< sgbd "SQL القياسية" >}}

```text
WITH name1 AS (SELECT …),
     name2 AS (SELECT … FROM name1 …)
SELECT … FROM name2 …
```

الاستعلام نفسه الوارد في القسم 5.4، بعد إعادة كتابته:

```sql
WITH module_summary AS (
    SELECT module_id,
           COUNT(final_mark) AS marked,
           AVG(final_mark)   AS average
    FROM   enrolment
    GROUP  BY module_id
)
SELECT mo.code, mo.programme_code, mo.name AS module,
       r.marked, ROUND(r.average, 2) AS average
FROM   module_summary r
       JOIN module mo ON mo.module_id = r.module_id
WHERE  r.average < 6
ORDER  BY r.average, mo.code;
```

يعيد بالضبط **الصفوف السبعة** نفسها في القسم 5.4. وما يتغيّر هو سهولة القراءة:

| استعلام فرعي متداخل | عبارة `WITH` |
|---|---|
| يُقرأ من الداخل إلى الخارج | يُقرأ من الأعلى إلى الأسفل، بترتيب الاستدلال |
| الخطوة الوسيطة بلا اسم | `module_summary` يوثّق ماهيّتها |
| إذا احتجت إليه مرتين، يجب تكراره | يُكتب مرة واحدة ويُستخدم عدة مرات |
| صعب التصحيح | يمكنك تشغيل الـCTE وحده للتحقق منه |

مثال بخطوتين، تظهر فيه الميزة بوضوح:

```sql
WITH student_average AS (
    SELECT a.student_id, a.group_code,
           a.surnames || ', ' || a.name AS student,
           AVG(m.final_mark) AS average
    FROM   student a
           JOIN enrolment m ON m.student_id = a.student_id
    WHERE  a.group_code IS NOT NULL
    GROUP  BY a.student_id, a.group_code, a.surnames, a.name
),
group_average AS (
    SELECT group_code, AVG(average) AS group_avg
    FROM   student_average
    GROUP  BY group_code
)
SELECT sa.group_code, sa.student,
       ROUND(sa.average, 2)                      AS student_avg,
       ROUND(ga.group_avg, 2)            AS group_avg,
       ROUND(sa.average - ga.group_avg, 2) AS difference
FROM   student_average sa
       JOIN group_average ga ON ga.group_code = sa.group_code
WHERE  sa.group_code = '2DAM'
ORDER  BY sa.average DESC;
```

| GROUP_CODE | STUDENT | STUDENT_AVG | GROUP_AVG | DIFFERENCE |
|---|---|---|---|---|
| 2DAM | Alemany Vidal, Martina | 8.4 | 6.18 | 2.22 |
| 2DAM | Cerdá Tomás, Nerea | 6.42 | 6.18 | 0.24 |
| 2DAM | Ripoll Agulló, Iván | 5.94 | 6.18 | -0.24 |
| 2DAM | Brotons Iborra, Hugo | 5.8 | 6.18 | -0.38 |
| 2DAM | Belda Quiles, Lucía | 5.38 | 6.18 | -0.8 |
| 2DAM | Domènech Quiles, María | 5.15 | 6.18 | -1.03 |

*6 صفوف*

> [!NOTE]
> هنا يمثّل `group_average` **متوسط متوسطات** طلاب المجموعة: **6.18**. وهو لا يطابق متوسط جميع درجات 2DAM، وهو **6.17** (`AVG` على درجات المجموعة الإحدى والثلاثين)، لأن الطلاب ليس لديهم العدد نفسه من التسجيلات، ومتوسط المتوسطات يعطيهم جميعًا الوزن نفسه. الفرق صغير مع هذه البيانات، لكنه حقيقي: إنه قرار حسابي يجب **توثيقه** في التقرير، لأن الرقمين كليهما يُستخدمان في إحصاءات المراكز التعليمية والخلط بينهما خطأ شائع.
>
> `WITH` جزء من SQL القياسية وموجودة في Oracle منذ الإصدار 9i. ويدعم Oracle أيضًا تعبيرات CTE **العودية** (recursive) ‏(`WITH … UNION ALL` تشير إلى نفسها) لاجتياز البنى الهرمية؛ وهذا مادة توسّع، شأنها شأن العبارة الخاصة بـOracle ‏`CONNECT BY`.

{{< quiz >}}
- q: "لماذا لا يعيد `SELECT name FROM teacher WHERE teacher_id NOT IN (SELECT tutor_id FROM student_group)` أي صف؟"
  options: ["لأن جميع الأساتذة مشرفون", "لأن الاستعلام الفرعي يعيد `NULL` فتصبح المقارنة `UNKNOWN` لكل صف", "لأن `DISTINCT` مفقودة في الاستعلام الفرعي", "لأن `NOT IN` لا تقبل الاستعلامات الفرعية"]
  answer: 1
  explain: "مجموعة 2ASIR ليس لها مشرف، لذا يتضمّن الاستعلام الفرعي `NULL`. و`x <> NULL` تساوي `UNKNOWN` فلا يصل الاقتران أبدًا إلى `TRUE`. ويُصلَح ذلك بإضافة `WHERE tutor_id IS NOT NULL` في الاستعلام الفرعي أو، وهو الأفضل، باستخدام `NOT EXISTS`."
- q: "ما الخطأ الذي يعيده Oracle عند `WHERE hours > (SELECT hours FROM module WHERE programme_code = 'DAM')`؟"
  options: ["ORA-00979: not a GROUP BY expression", "ORA-01427: single-row subquery returns more than one row", "ORA-00918: column ambiguously defined", "لا خطأ: يقارن مع الصف الأول"]
  answer: 1
  explain: "يعيد الاستعلام الفرعي 10 قيم بينما يتوقّع العامل `>` قيمة واحدة فقط. يجب التلخيص باستخدام `AVG`/`MAX` أو استخدام `> ANY` / `> ALL`."
- q: "ما الميزة الرئيسية لعبارة `WITH` مقارنةً بالاستعلام الفرعي المتداخل نفسه؟"
  options: ["تُنفَّذ دائمًا بسرعة أكبر", "تسمح بتسمية الخطوات الوسيطة وإعادة استخدامها، وتُقرأ بترتيب الاستدلال", "تُغني عن استخدام `GROUP BY`", "هي الطريقة الوحيدة لاستخدام دالة تجميعية في `WHERE`"]
  answer: 1
  explain: "الميزة هي سهولة القراءة وإعادة الاستخدام والتصحيح. أما الأداء فيعتمد على المُحسِّن (optimiser): فقد يُجسَّد الـCTE أو يُدمج في الاستعلام، وليس أسرع تلقائيًا."
{{< /quiz >}}

---

{{< sesion n="9" h="1" tipo="t" >}}العروض مع الربط وعوامل المجموعات{{< /sesion >}}

## 7. العروض مع الربط

### 7.1 من استعلام مفيد إلى عرض

في UD05 أنشأت عروضًا (views) على جدول واحد. وتظهر قيمتها الحقيقية الآن: إذ يمكن للعرض أن **يغلّف ربطًا بين عدة جداول** ويقدّمه لبقية المركز كما لو كان جدولًا بسيطًا.

| الميزة | في الممارسة |
|---|---|
| **إعادة الاستخدام** | يُكتب محضر التقييم مرة واحدة؛ وتستعلم عنه أمانة المركز والمشرفون ورئاسة الدراسات |
| **البساطة** | من يستعلم عنه لا يحتاج إلى معرفة المفاتيح الأجنبية ولا عمليات `JOIN` |
| **الأمان** | تُمنح صلاحية `SELECT` على العرض لا على الجداول: فلا يُكشف رقم بطاقة الهوية |
| **الاستقلال المنطقي** | إذا تغيّرت بنية الجداول، يُكيَّف العرض وتستمر التطبيقات في العمل |
| **الاتساق** | تُكتب القاعدة «النجاح درجة ≥ 5» في مكان **واحد**، لا في كل تقرير |

### 7.2 العرض `v_grade_report`

محضر تقييم الوحدة هو التقرير الأكثر استخدامًا في المركز: الطالب والوحدة والدرجة والتقدير. ويحتاج إلى ثلاثة جداول (`ENROLMENT` و`STUDENT` و`MODULE`)، والتقدير قاعدة عمل (business rule) لا ينبغي تكرارها في كل استعلام.

{{< sgbd "Oracle 26ai" >}}

```sql
CREATE OR REPLACE VIEW v_grade_report AS
    SELECT m.enrolment_id,
           a.group_code,
           a.student_id,
           a.student_number,
           a.surnames || ', ' || a.name AS student,
           mo.code                       AS module_code,
           mo.name                       AS module,
           m.academic_year,
           m.attempt,
           m.final_mark                    AS mark,
           CASE WHEN m.final_mark IS NULL THEN 'NC'
                WHEN m.final_mark >= 5    THEN 'APTO'
                ELSE                           'NO APTO'
           END                             AS grade
    FROM   enrolment m
           JOIN student a  ON a.student_id  = m.student_id
           JOIN module mo ON mo.module_id = m.module_id
WITH READ ONLY;
```

| العنصر | لماذا هو موجود |
|---|---|
| `OR REPLACE` | يسمح بتصحيح العرض دون فقدان الصلاحيات الممنوحة سابقًا |
| الأسماء المستعارة `AS student`، `AS module_code`… | كل عمود محسوب **يحتاج** إلى اسم مستعار: ومن دونه يفشل `CREATE VIEW` بالخطأ `ORA-00998` |
| `CASE … 'NC'` | يُميَّز `NC` (*no calificado*، غير مقيَّم) عن `NO APTO` (راسب): فمن لم يتقدّم للامتحان لم يرسب |
| تسأل `CASE` عن `NULL` أولًا | وإلا فإن `NULL >= 5` ستكون `UNKNOWN` وستقع في `ELSE`، فيُسجَّل `NO APTO` لمن لم يتقدّم للامتحان |
| `WITH READ ONLY` | إنه تقرير: لا ينبغي لأحد تعديل الدرجات من خلاله |

> [!NOTE]
> قيم التقدير `APTO` (ناجح) و`NO APTO` (راسب) و`NC` (غير مقيَّم) هي التسميات الرسمية المستخدمة في محاضر التقييم الإسبانية، لذا تُحفظ كما هي بوصفها قيم بيانات.

الاستعلام عنه مثل الاستعلام عن جدول:

```sql
-- Assessment record for Bases de datos (0484) in group 1DAM
SELECT student_number, student, mark, grade
FROM   v_grade_report
WHERE  group_code = '1DAM' AND module_code = '0484'
ORDER  BY student;
```

| STUDENT_NUMBER | STUDENT | MARK | GRADE |
|---|---|---|---|
| 10450185 | Brotons Soriano, Andrea | 5.75 | APTO |
| 10450222 | Cerdá Pérez, Tomás | 5.25 | APTO |
| 10450037 | Ferri Baeza, Adrián | 4.75 | NO APTO |
| 10450148 | Ferri Baeza, Paula | 6.5 | APTO |
| 10450074 | Iborra Ferri, Rubén | 4.75 | NO APTO |
| 10450259 | Quiles Marco, Valeria | 6.5 | APTO |
| 10450111 | Verdú Espí, Noelia | 8 | APTO |

*7 صفوف*

والأهم من ذلك أنه يمكن **تجميعه** مثل أي جدول. ملخّص جلسة التقييم لمجموعة 1DAW:

```sql
SELECT module_code, module,
       SUM(CASE WHEN grade = 'APTO'    THEN 1 ELSE 0 END) AS passed,
       SUM(CASE WHEN grade = 'NO APTO' THEN 1 ELSE 0 END) AS failed,
       SUM(CASE WHEN grade = 'NC'      THEN 1 ELSE 0 END) AS nc
FROM   v_grade_report
WHERE  group_code = '1DAW'
GROUP  BY module_code, module
ORDER  BY module_code;
```

| MODULE_CODE | MODULE | PASSED | FAILED | NC |
|---|---|---|---|---|
| 0373 | Lenguajes de marcas y sistemas de gestión de información | 5 | 1 | 0 |
| 0483 | Sistemas informáticos | 4 | 2 | 0 |
| 0484 | Bases de datos | 6 | 0 | 0 |
| 0485 | Programación | 4 | 2 | 0 |
| 0487 | Entornos de desarrollo | 5 | 0 | 1 |

*5 صفوف*

قارن حجم هذا الاستعلام بالاستعلام الذي ستحتاج إليه من دون العرض: ثلاث عمليات ربط، و`CASE` مكررة ثلاث مرات، وقاعدة النجاح مكتوبة مرة أخرى. وهذا التقليص هو سبب وجود العروض.

> [!TIP]
> سمِّ العروض ببادئة (`v_`) ووثّق الغرض منها في قاموس البيانات:
>
> ```sql
> COMMENT ON TABLE v_grade_report IS 'Assessment record: one row per enrolment with its APTO/NO APTO/NC grade';
> ```

### 7.3 العروض القابلة للتحديث

لا يخزّن العرض بيانات، لكن يمكنك في بعض الحالات **تعديل البيانات من خلاله** فينقل Oracle التغيير إلى الجدول الأساسي. ولذلك يجب أن يحتوي العرض على **جدول محفوظ المفتاح** (key-preserved table): أي يجب أن يتمكّن Oracle من التعرّف دون لبس على الصف وعلى الجدول اللذين يقابلان كل صف من صفوف العرض.

| العرض **غير** قابل للتحديث إذا احتوى على | الخطأ النموذجي |
|---|---|
| `GROUP BY` أو `DISTINCT` أو دوال تجميعية | `ORA-01732: data manipulation operation not legal on this view` |
| عوامل المجموعات (`UNION`، `INTERSECT`، `MINUS`) | `ORA-01732` |
| أعمدة محسوبة (إذا حاولت تعديل ذلك العمود) | `ORA-01733: virtual column not allowed here` |
| `WITH READ ONLY` | `ORA-42399: cannot perform a DML operation on a read-only view` |

في العرض الذي يتضمّن ربطًا، لا يمكن تعديل إلا أعمدة الجداول التي يُحفظ مفتاحها:

```sql
-- v_grade_report has WITH READ ONLY: this UPDATE fails (ORA-42399)
UPDATE v_grade_report SET mark = 7 WHERE enrolment_id = 10001;
```

ولو أردنا السماح للأساتذة بإدخال الدرجات من خلال عرض، لوجب إنشاؤه **من دون** `WITH READ ONLY` والتحقق من أن `ENROLMENT` يحافظ على مفتاحه:

```sql
CREATE OR REPLACE VIEW v_marks_1dam AS
    SELECT m.enrolment_id, m.student_id, m.module_id, m.final_mark, a.group_code
    FROM   enrolment m
           JOIN student a ON a.student_id = m.student_id
    WHERE  a.group_code = '1DAM'
WITH CHECK OPTION CONSTRAINT ck_v_marks_1dam;

-- Check which columns are updatable
SELECT column_name, updatable, insertable, deletable
FROM   user_updatable_columns
WHERE  table_name = 'V_MARKS_1DAM';
```

| العبارة | الأثر |
|---|---|
| `WITH READ ONLY` | تمنع `INSERT` و`UPDATE` و`DELETE` من خلال العرض |
| `WITH CHECK OPTION` | تسمح بالتعديلات، لكنها **ترفض** التغييرات التي تجعل الصف لا يستوفي `WHERE` العرض (`ORA-01402`) |
| *(لا شيء)* | يُسمح بكل ما يعدّه Oracle قابلًا للتحديث |

> [!IMPORTANT]
> **معيار مهني:** يُنشأ عرض **التقارير** دائمًا مع `WITH READ ONLY`. إنه قرار أمني بلا تكلفة يمنع التعديلات العرضية ويوثّق الغاية من العرض. ولا يُحذف إلا عندما يكون العرض موجودًا تحديدًا للسماح بتعديلات مضبوطة، وحينئذ تُضاف `WITH CHECK OPTION`.

### 7.4 الاستعلام عن العروض في قاموس البيانات

```sql
SELECT view_name, read_only, text_length
FROM   user_views
ORDER  BY view_name;

-- See the SELECT that defines a view
SELECT text FROM user_views WHERE view_name = 'V_GRADE_REPORT';

-- Which tables each view depends on (useful before an ALTER TABLE)
SELECT name, referenced_name, referenced_type
FROM   user_dependencies
WHERE  name = 'V_GRADE_REPORT';

DROP VIEW v_marks_1dam;
```

> [!WARNING]
> إذا حُذف جدول يعتمد عليه عرض أو عُدِّل، يصبح العرض **غير صالح** (`status = 'INVALID'` في `USER_OBJECTS`) ويفشل أي استعلام عليه بالخطأ `ORA-04063: view has errors`. وقبل تنفيذ `ALTER TABLE` أو `DROP TABLE`، راجع `USER_DEPENDENCIES`. فـOracle **لا** يمنعك من حذف جدول لأن فوقه عروضًا: فالعروض ليست قيودًا.

---

## 8. التحديدات المتعددة: UNION وINTERSECT وMINUS

### 8.1 ما المشكلة التي تحلّها

يجمع الربطُ الجداولَ **أفقيًا** (يضيف أعمدة). أما **عوامل المجموعات** (set operators) فتجمعها **عموديًا**: إذ تأخذ نتائج استعلامين أو أكثر فتكدّسها أو تُوجد تقاطعها أو تطرح بعضها من بعض. وهي الأداة المناسبة حين يكون السؤال على صيغة «هذا **وأيضًا** ذاك»، أو «ما الموجود في كليهما»، أو «ما الموجود هنا **وليس** هناك».

| العامل | يعيد | المكرّرات | قياسي |
|---|---|---|---|
| `UNION` | صفوف الاستعلامين كليهما | **يحذفها** | نعم |
| `UNION ALL` | صفوف الاستعلامين كليهما | **يُبقيها** | نعم |
| `INTERSECT` | الصفوف الموجودة في **كليهما** فقط | يحذفها | نعم |
| `MINUS` | صفوف الأول التي **ليست** في الثاني | يحذفها | `EXCEPT` في المعيار وفي PostgreSQL وSQL Server |

```mermaid
flowchart LR
    subgraph UNION
        A1((A)) --- B1((B))
    end
    subgraph INTERSECT
        A2((A)) --- B2((B))
    end
    subgraph MINUS
        A3((A)) --- B3((B))
    end
```

> [!NOTE]
> `MINUS` هو الاسم التاريخي في Oracle. ومنذ **Oracle 21c** يُقبل أيضًا `EXCEPT`، وهو الاسم القياسي الذي تستخدمه PostgreSQL وSQL Server. وفي هذا المقرر نكتب `MINUS`، الذي يعمل في جميع إصدارات Oracle، ونشير هنا إلى التكافؤ.

### 8.2 شروط التوافق

لدمج استعلامين بعامل مجموعات:

1. يجب أن يكون لهما **العدد نفسه من الأعمدة**. وإلا: `ORA-01789: query block has incorrect number of result columns`.
2. يجب أن تكون الأعمدة من أنواع **متوافقة**، وب**الترتيب نفسه**. وإلا: `ORA-01790: expression must have same datatype as corresponding expression`.
3. **أسماء** الأعمدة يحدّدها الاستعلام **الأول**.
4. تُكتب `ORDER BY` **مرة واحدة فقط، في النهاية**، وتشير إلى أعمدة النتيجة (بالاسم من الاستعلام الأول أو بالموضع).

### 8.3 ‏`UNION ALL` و`UNION`

```sql
-- 1DAM group directory: students and their tutor in a single list
SELECT 'Alumno' AS person_type, a.surnames || ', ' || a.name AS person, a.email
FROM   student a
WHERE  a.group_code = '1DAM'
UNION ALL
SELECT 'Tutor', p.surnames || ', ' || p.name, p.email
FROM   teacher p
       JOIN student_group g ON g.tutor_id = p.teacher_id
WHERE  g.group_code = '1DAM'
ORDER  BY person_type, person;
```

| PERSON_TYPE | PERSON | EMAIL |
|---|---|---|
| Alumno | Brotons Soriano, Andrea | andreabrotons5@alu.edugest.es |
| Alumno | Cerdá Pérez, Tomás | tomascerda6@alu.edugest.es |
| Alumno | Ferri Baeza, Adrián | adrianferri1@alu.edugest.es |
| Alumno | Ferri Baeza, Paula | paulaferri4@alu.edugest.es |
| Alumno | Iborra Ferri, Rubén | rubeniborra2@alu.edugest.es |
| Alumno | Quiles Marco, Valeria | valeriaquiles7@alu.edugest.es |
| Alumno | Verdú Espí, Noelia | noeliaverdu3@alu.edugest.es |
| Tutor | Ferrándiz Mora, Lucía | lferrandiz@edugest.es |

*8 صفوف*

العمود الحرفي `'Alumno'` (طالب) / `'Tutor'` حيلة مفيدة جدًا: فهو **يوسم مصدر** كل صف في النتيجة المدمجة.

ويظهر الفرق بين `UNION` و`UNION ALL` مع المكرّرات:

```sql
-- UNION ALL: 13 rows (6 + 7), with repeated towns
SELECT town FROM student WHERE group_code = '1DAM'
UNION ALL
SELECT town FROM student WHERE group_code = '1DAW';

-- UNION: 5 rows, each town only once
SELECT town FROM student WHERE group_code = '1DAM'
UNION
SELECT town FROM student WHERE group_code = '1DAW'
ORDER  BY 1;
```

| TOWN |
|---|
| Alicante |
| El Campello |
| Elche |
| Mutxamel |
| Sant Joan d'Alacant |

*5 صفوف*

> [!TIP]
> **استخدم `UNION ALL` ما لم تكن بحاجة إلى حذف المكرّرات.** فلحذفها يجب على `UNION` فرز النتيجة كاملة أو تجزئتها (hash)، وهذا يكلّف وقتًا وذاكرة. وإذا كان الاستعلامان منفصلين بطبيعتهما (طلاب وأساتذة، أو سنتان دراسيتان مختلفتان)، فإن `UNION` تقوم بذلك العمل **بلا فائدة**.

### 8.4 ‏`INTERSECT` و`MINUS`

```sql
-- Module codes that exist in both DAM and ASIR
SELECT code FROM module WHERE programme_code = 'DAM'
INTERSECT
SELECT code FROM module WHERE programme_code = 'ASIR'
ORDER  BY 1;
```

| CODE |
|---|
| 0373 |

*صف واحد*

وحدة مشتركة واحدة فقط، *Lenguajes de marcas* ‏(0373)، مشتركة بين البرنامجين.

```sql
-- Modules specific to ASIR: those that do NOT exist in DAM
SELECT code FROM module WHERE programme_code = 'ASIR'
MINUS
SELECT code FROM module WHERE programme_code = 'DAM'
ORDER  BY 1;
```

| CODE |
|---|
| 0369 |
| 0370 |
| 0371 |
| 0372 |

*4 صفوف*

> [!IMPORTANT]
> `MINUS` **ليس متماثلًا**: فـ`A MINUS B` و`B MINUS A` يعيدان أشياء مختلفة. وهنا سيعطي `DAM MINUS ASIR` تسعة رموز. وقبل كتابته، قل بصوت عالٍ أيّ الطرفين هو «ما أريده» وأيّهما «ما أستبعده».

### 8.5 عامل مجموعات أم ربط؟

يمكن حل كثير من الأسئلة بالطريقتين، ومن المفيد معرفة كيفية الاختيار:

| السؤال | بعوامل المجموعات | البديل | أيّهما يُفضَّل |
|---|---|---|---|
| بلدات DAM **أو** DAW | `UNION` | `WHERE programme_code IN ('DAM','DAW')` + `DISTINCT` | البديل: مرور واحد على البيانات |
| بلدات DAM **و** DAW معًا | `INTERSECT` | `EXISTS` مزدوجة | `INTERSECT`، أسهل قراءة |
| رموز ASIR غير الموجودة في DAM | `MINUS` | `NOT EXISTS` | `MINUS` للقوائم، و`NOT EXISTS` إذا وجب عرض أعمدة أكثر |
| تكديس تقريرين بأعمدة مختلفة | `UNION ALL` مع وسم | — | `UNION ALL` |

المعيار العام: إذا كان الاستعلامان **مختلفين بنيويًا** (جداول مختلفة، مرشّحات مختلفة)، تتفوّق عوامل المجموعات من حيث الوضوح. وإذا لم يتغيّر إلا شرط واحد، فاستعلام واحد بـ`IN` أو `OR` يكون عادةً أفضل.

---

{{< sesion n="11" h="1" tipo="t" >}}الدوال التحليلية والتحسين{{< /sesion >}}

{{% curiosidad titulo="وصلت الدوال التحليلية قبل المعيار" %}}
أدخل Oracle الدوال التحليلية (`RANK`، `LAG`، `SUM … OVER`) في الإصدار 8i، نحو عام 1999. ولم يتضمّنها معيار SQL حتى SQL:2003.
{{% /curiosidad %}}

## 9. الدوال التحليلية

> [!NOTE]
> هذا القسم **مادة توسّع مهنية**. وهو ليس جزءًا من الحد الأدنى لمحتوى RA3، لكنه يظهر في كل تقرير حقيقي تقريبًا وفي عروض العمل، ويحلّ في سطر واحد ما كان سيتطلّب استعلامين فرعيين. وهو موجود ضمنيًا في المنهج، من خلال الاستعلامات التلخيصية والتحسين.

### 9.1 المشكلة: التلخيص دون فقدان التفاصيل

تلخّص `GROUP BY`، لكنها **تُتلف** التفاصيل: فإذا جمّعت حسب الوحدة لحساب المتوسط، تفقد الدرجات الفردية. وإذا أردت رؤية **كل درجة بجانب متوسط وحدتها**، فإنك تحتاج مع `GROUP BY` إلى استعلام فرعي مترابط (القسم 6.5) أو إلى CTE وربط.

و**الدوال التحليلية** (analytic functions، أو دوال النوافذ window functions) تحلّ ذلك: فهي تحسب قيمة تجميعية على مجموعة من الصفوف المترابطة، لكنها **تعيد قيمة لكل صف**، دون دمج الصفوف.

```text
function(arguments) OVER ( [PARTITION BY columns] [ORDER BY columns] )
```

| العبارة | المعنى |
|---|---|
| `OVER (...)` | تجعل الدالة تحليلية بدلًا من تجميعية |
| `PARTITION BY` | تقسم الصفوف إلى أقسام (مكافئ `GROUP BY`، لكن دون دمج) |
| `ORDER BY` | ترتّب داخل كل قسم: ضرورية للتصنيفات ولـ`LAG` و`LEAD` |

### 9.2 ‏`AVG` التحليلية مقابل `AVG` المجمَّعة

```sql
-- Marks in Programación (0485) in 1DAW, each one next to the module average
SELECT a.surnames                           AS student,
       mo.code,
       m.final_mark,
       ROUND(AVG(m.final_mark) OVER (PARTITION BY m.module_id), 2) AS module_avg,
       ROUND(m.final_mark
             - AVG(m.final_mark) OVER (PARTITION BY m.module_id), 2) AS difference
FROM   enrolment m
       JOIN student a  ON a.student_id  = m.student_id
       JOIN module mo ON mo.module_id = m.module_id
WHERE  a.group_code = '1DAW' AND mo.code = '0485'
ORDER  BY m.final_mark DESC, a.surnames;
```

| STUDENT | CODE | FINAL_MARK | MODULE_AVG | DIFFERENCE |
|---|---|---|---|---|
| Alemany Pérez | 0485 | 7.25 | 6 | 1.25 |
| Espí Marco | 0485 | 7.25 | 6 | 1.25 |
| Torregrosa Planelles | 0485 | 7.25 | 6 | 1.25 |
| Soriano Domènech | 0485 | 6 | 6 | 0 |
| Valero Cerdá | 0485 | 4.25 | 6 | -1.75 |
| Iborra Alemany | 0485 | 4 | 6 | -2 |

*6 صفوف*

ستة صفوف تفصيلية **و**المتوسط مكرّر في كل منها. ومع `GROUP BY` ستحتوي النتيجة على صف واحد. ومن دون `PARTITION BY`، سيكون المتوسط هو متوسط جميع صفوف النتيجة (وهو نفسه في هذه الحالة، لأن هناك وحدة واحدة فقط).

### 9.3 التصنيفات: `ROW_NUMBER` و`RANK` و`DENSE_RANK`

تُرقّم الدوال الثلاث الصفوفَ داخل كل قسم وفق `ORDER BY`، لكنها تعامل **حالات التعادل** بطرق مختلفة:

```sql
-- Ranking for Programación in 1st year DAM (module_id 3)
SELECT a.surnames || ', ' || a.name AS student, m.final_mark,
       ROW_NUMBER() OVER (ORDER BY m.final_mark DESC, a.surnames) AS row_num,
       RANK()       OVER (ORDER BY m.final_mark DESC)              AS ranking,
       DENSE_RANK() OVER (ORDER BY m.final_mark DESC)              AS dense_ranking
FROM   enrolment m
       JOIN student a ON a.student_id = m.student_id
WHERE  m.module_id = 3
ORDER  BY row_num;
```

| STUDENT | FINAL_MARK | ROW_NUM | RANKING | DENSE_RANKING |
|---|---|---|---|---|
| Quiles Marco, Valeria | 8 | 1 | 1 | 1 |
| Cerdá Pérez, Tomás | 7.25 | 2 | 2 | 2 |
| Ferri Baeza, Adrián | 7.25 | 3 | 2 | 2 |
| Verdú Espí, Noelia | 6.75 | 4 | 4 | 3 |
| Brotons Soriano, Andrea | 4.75 | 5 | 5 | 4 |
| Iborra Ferri, Rubén | 4.5 | 6 | 6 | 5 |
| Ferri Baeza, Paula | 3.25 | 7 | 7 | 6 |
| Belda Quiles, Lucía | 2.75 | 8 | 8 | 7 |

*8 صفوف*

| الدالة | مع متعادلَين في المركز الثاني | متى تُستخدم |
|---|---|---|
| `ROW_NUMBER()` | 2 و3 (يُختاران اعتباطيًا) | تقسيم النتائج إلى صفحات، اختيار صف **واحد** لكل مجموعة |
| `RANK()` | 2 و2، والتالي هو **4** | التصنيفات الرياضية أو الأكاديمية |
| `DENSE_RANK()` | 2 و2، والتالي هو **3** | «المراتب المختلفة للدرجات» |

> [!WARNING]
> `ROW_NUMBER()` **غير حتمية** إذا لم تميّز `ORDER BY` داخل `OVER` بين الصفوف المتعادلة: فقد يعيّن كل تنفيذ الأرقام بالعكس. وإذا كانت النتيجة ستُنشر أو تُقارَن، فأضف دائمًا معيارًا لكسر التعادل (هنا `a.surnames`).
>
> لوسيا بيلدا كيليس (Lucía Belda Quiles) في 2DAM وتظهر في تصنيف وحدة من السنة الأولى: فهي **تعيد** الوحدة في محاولة ثانية. والبيانات الحقيقية تتضمّن مثل هذه الحالات، ولا ينبغي أن تفترض أن «وحدة السنة الأولى» تعني «طلاب السنة الأولى».

### 9.4 الأفضل في كل مجموعة

لا يمكن استخدام دالة تحليلية في `WHERE` (فهي تُقيَّم **لاحقًا**، مع `SELECT`). وللتصفية بنتيجتها يجب تغليفها في استعلام فرعي أو CTE. هذا هو النمط القياسي *أفضل N لكل مجموعة* (top-N per group):

```sql
WITH ranking AS (
    SELECT a.group_code,
           a.surnames || ', ' || a.name AS student,
           AVG(m.final_mark)                                                   AS average,
           RANK() OVER (PARTITION BY a.group_code ORDER BY AVG(m.final_mark) DESC) AS position
    FROM   student a
           JOIN enrolment m ON m.student_id = a.student_id
    WHERE  a.group_code IS NOT NULL
    GROUP  BY a.group_code, a.student_id, a.surnames, a.name
)
SELECT group_code, position, student, ROUND(average, 2) AS average
FROM   ranking
WHERE  position <= 2
ORDER  BY group_code, position;
```

| GROUP_CODE | POSITION | STUDENT | AVERAGE |
|---|---|---|---|
| 1ASIR | 1 | Pascual Brotons, Aitana | 8.4 |
| 1ASIR | 2 | Tomás Guillem, Víctor | 7.85 |
| 1DAM | 1 | Cerdá Pérez, Tomás | 6.95 |
| 1DAM | 2 | Brotons Soriano, Andrea | 6.7 |
| 1DAW | 1 | Espí Marco, Julia | 7.05 |
| 1DAW | 2 | Torregrosa Planelles, Alba | 6.85 |
| 2DAM | 1 | Alemany Vidal, Martina | 8.4 |
| 2DAM | 2 | Cerdá Tomás, Nerea | 6.42 |
| 2DAW | 1 | Sala Brotons, Mateo | 7.13 |
| 2DAW | 2 | Verdú Castelló, Nicolás | 6 |

*10 صفوف*

لاحظ أن الدالة التحليلية تُطبَّق **على قيمة تجميعية** (`AVG(m.final_mark)`): فتُجمَّع الصفوف أولًا حسب الطالب ثم تُصنَّف داخل المجموعة. وهذا صحيح تمامًا، لأن الدوال التحليلية تُقيَّم بعد `GROUP BY`.

### 9.5 ‏`LAG` و`LEAD`: النظر إلى الصف السابق والتالي

```sql
-- Absence history of Martina Alemany Vidal (student_id 9) and days between absences
SELECT f.absence_date, f.hours, f.justified,
       LAG(f.absence_date) OVER (ORDER BY f.absence_date)            AS previous_absence,
       f.absence_date - LAG(f.absence_date) OVER (ORDER BY f.absence_date)  AS days_since_previous
FROM   absence f
       JOIN enrolment m ON m.enrolment_id = f.enrolment_id
WHERE  m.student_id = 9
ORDER  BY f.absence_date;
```

| ABSENCE_DATE | HOURS | JUSTIFIED | PREVIOUS_ABSENCE | DAYS_SINCE_PREVIOUS |
|---|---|---|---|---|
| 25/02/2026 | 3 | N | (null) | (null) |
| 11/03/2026 | 1 | S | 25/02/2026 | 14 |
| 29/04/2026 | 3 | N | 11/03/2026 | 49 |

*3 صفوف*

يحتوي الصف الأول على `NULL` لأنه لا يوجد صف سابق. وتقبل `LAG(expr, n, default_value)` إزاحةً وقيمةً لتلك الحالة: فـ`LAG(f.absence_date, 1, f.absence_date)` ستعطي 0 أيام في الصف الأول. و`LEAD` تفعل الشيء نفسه بالنظر إلى الأمام.

| دالة تحليلية مفيدة | الغرض منها |
|---|---|
| `SUM(x) OVER (ORDER BY f)` | المجموع التراكمي (المجموع حتى تاريخه) |
| `COUNT(*) OVER (PARTITION BY g)` | حجم المجموعة بجانب كل صف |
| `LAG` / `LEAD` | المقارنة مع الفترة السابقة أو التالية |
| `FIRST_VALUE` / `LAST_VALUE` | الأفضل والأسوأ في القسم |
| `NTILE(4)` | التقسيم إلى أرباع |
| `RATIO_TO_REPORT(x)` | نسبة كل صف من مجموع قسمه |

---

## 10. تحسين الاستعلامات وخطة التنفيذ

### 10.1 ماذا يعني التحسين

يطلب المعيار RA3.h تطبيق معايير التحسين. والتحسين **ليس** كتابة أقصر استعلام: بل هو جعل نظام إدارة قواعد البيانات يقرأ **بيانات أقل** للإجابة عن السؤال نفسه، والتحقق من ذلك بالقياسات.

في Oracle، من يقرّر **كيف** يُنفَّذ الاستعلام هو **المُحسِّن القائم على التكلفة** (cost-based optimiser ‏- CBO). فأنت تكتب *ما* تريده (SQL لغة تصريحية) وهو يختار الخطة: أيّ جدول يُقرأ أولًا، وهل يُستخدم فهرس، وأيّ خوارزمية ربط تُطبَّق. وتستند قراراته إلى **إحصاءات** الجداول (عدد الصفوف، القيم المختلفة، التوزيع). فإذا كانت الإحصاءات قديمة، قد تكون الخطة سيئة جدًا.

### 10.2 الحصول على خطة التنفيذ

{{< sgbd "Oracle 26ai" >}}

```sql
-- Option 1: EXPLAIN PLAN (does not run the query, it only analyses it)
EXPLAIN PLAN FOR
SELECT a.group_code, COUNT(*) AS enrolments
FROM   enrolment m JOIN student a ON a.student_id = m.student_id
GROUP  BY a.group_code;

SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);
```

```sql
-- Option 2: AUTOTRACE in SQLcl or SQL*Plus (runs it and shows plan + real statistics)
SET AUTOTRACE ON EXPLAIN STATISTICS
SET TIMING ON
SELECT ... ;
SET AUTOTRACE OFF
```

| الأداة | الطريقة | ما تقدّمه |
|---|---|---|
| **SQL Developer / VS Code** | *Explain Plan* (`F10`) | الخطة المقدَّرة، على شكل شجرة |
| **SQL Developer** | *Autotrace* (`F6`) | الخطة **الحقيقية** إضافةً إلى عمليات القراءة والفرز |
| **SQLcl / SQL\*Plus** | `EXPLAIN PLAN` + `DBMS_XPLAN.DISPLAY` | الخطة نصًّا، يسهل حفظها دليلًا |
| **أيّ أداة** | `DBMS_XPLAN.DISPLAY_CURSOR` | الخطة المستخدمة فعلًا في آخر تنفيذ |

### 10.3 قراءة خطة

تبدو الخطة هكذا (القيم الدقيقة لـ`Rows` و`Bytes` و`Cost` و`Time` تعتمد على الإحصاءات والإصدار والجهاز، لذا **لن تكون خطتك مطابقة**):

```text
-------------------------------------------------------------------------------
| Id | Operation            | Name      | Rows | Bytes | Cost (%CPU)| Time     |
-------------------------------------------------------------------------------
|  0 | SELECT STATEMENT     |           |    5 |    65 |     7  (15)| 00:00:01 |
|  1 |  HASH GROUP BY       |           |    5 |    65 |     7  (15)| 00:00:01 |
|* 2 |   HASH JOIN          |           |  143 |  1859 |     6   (0)| 00:00:01 |
|  3 |    TABLE ACCESS FULL | STUDENT   |   32 |   288 |     3   (0)| 00:00:01 |
|  4 |    TABLE ACCESS FULL | ENROLMENT |  143 |   572 |     3   (0)| 00:00:01 |
-------------------------------------------------------------------------------
```

كيف تُقرأ:

- **من الداخل إلى الخارج ومن الأعلى إلى الأسفل**: أولًا العمليات الأكثر إزاحة (3 و4)، ثم العملية التي تستخدمها (2)، وهكذا حتى 0.
- **`Rows`** هي **العدد الأساسي المقدَّر** (estimated cardinality): عدد الصفوف التي يظن المُحسِّن أن تلك الخطوة ستعيدها. فإذا كان التقدير بعيدًا عن الواقع، فالإحصاءات سيئة والخطة ستكون سيئة.
- **`Cost`** تقدير **نسبي** للجهد (قراءات القرص والمعالج). ويُستخدم لمقارنة خطتين للاستعلام **نفسه**؛ وهو ليس زمنًا ولا يمكن مقارنته بين استعلامات مختلفة.

العمليات التي يجب أن تتعرّف عليها:

| العملية | ماذا تفعل | متى تكون علامة جيدة |
|---|---|---|
| `TABLE ACCESS FULL` | تقرأ الجدول **كاملًا** | الجداول الصغيرة، أو عند الحاجة إلى جزء كبير من الصفوف |
| `INDEX UNIQUE SCAN` | تحدّد موقع صف **واحد** عبر فهرس فريد | البحث بالمفتاح الأساسي: مثالي |
| `INDEX RANGE SCAN` | تمرّ على نطاق من الفهرس | مرشّح انتقائي: هو ما تريده غالبًا |
| `TABLE ACCESS BY INDEX ROWID` | تذهب إلى الجدول لجلب الصفوف التي أشار إليها الفهرس | طبيعي بعد `RANGE SCAN` |
| `INDEX FAST FULL SCAN` | تقرأ الفهرس كاملًا بدلًا من الجدول | عندما يحتوي الفهرس على جميع الأعمدة المطلوبة |
| `NESTED LOOPS` | لكل صف من A، تبحث في B (عادةً عبر فهرس) | عندما يعيد A صفوفًا قليلة ويكون B مفهرسًا |
| `HASH JOIN` | تبني جدول *تجزئة* (hash) من الجدول الصغير وتمرّ على الكبير | ربط الجداول الكبيرة: طبيعي وفعّال |
| `MERGE JOIN` | تفرز المدخلين وتمرّ عليهما بالتوازي | عندما يصلان مفروزين مسبقًا |
| `SORT ORDER BY` / `HASH GROUP BY` | تفرز / تجمّع | طبيعي؛ انتبه إذا استخدمت ذاكرة كثيرة |

> [!NOTE]
> في EduGest، مع 32 طالبًا و143 تسجيلًا، **من الصحيح أن يظهر `TABLE ACCESS FULL`**. فقراءة جدول كامل من 143 صفًا تكلّف قراءة كتلة واحدة؛ واستخدام فهرس سيكلّف أكثر. وتجاهل المُحسِّن لفهارسك في الجداول الصغيرة جدًا ليس إخفاقًا: بل هو القرار الصحيح. ولرؤية فروق قابلة للقياس تحتاج إلى حجم بيانات، وهذا ما يبنيه **التمرين 6.11** بجدول من 500,000 صف.

### 10.4 الفهارس والربط

ينشئ Oracle تلقائيًا فهارس لـ`PRIMARY KEY` و`UNIQUE`، لكنه **لا** ينشئها للمفاتيح الأجنبية. وبما أن المفاتيح الأجنبية هي تحديدًا الأعمدة المستخدمة في الربط، فإن فهرستها هي أول إجراء تحسين في أي مخطط. وEduGest يفعل ذلك أصلًا في السكربت 01:

```sql
CREATE INDEX ix_enrolment_module ON enrolment (module_id);
CREATE INDEX ix_student_group     ON student (group_code);
CREATE INDEX ix_teaches_teacher ON teaches (teacher_id);
```

| تستحق الفهرسة | لا تستحق الفهرسة |
|---|---|
| المفاتيح الأجنبية المستخدمة في الربط | الجداول الصغيرة جدًا |
| الأعمدة عالية الانتقائية في `WHERE` | الأعمدة ذات القيم المختلفة القليلة (`shift`، `justified`) |
| أعمدة `ORDER BY` على النتائج الكبيرة | الأعمدة التي تُحدَّث باستمرار |
| مجموعات الأعمدة في استعلام حرج (فهرس مُغطٍّ covering index) | «احتياطًا»: كل فهرس يُبطئ عمليات `INSERT` |

### 10.5 كيف تُفسد فهرسًا دون أن تنتبه

لا يمكن استخدام فهرس على `column` إلا إذا قارنت `WHERE` **العمودَ كما هو**. فإذا طبّقت عليه دالة أو عملية، يصبح الفهرس عديم الفائدة لأن Oracle سيضطر إلى تقييم الدالة على كل صف ليعرف أيّ الصفوف تستوفي الشرط:

```sql
-- (a) CANNOT use an index on enrolment_date: there is a function on it
SELECT * FROM enrolment WHERE TRUNC(enrolment_date) = DATE '2025-09-15';

-- (b) CAN use it: the column appears unmodified, the range is equivalent
SELECT * FROM enrolment
WHERE  enrolment_date >= DATE '2025-09-15'
AND    enrolment_date <  DATE '2025-09-16';
```

```sql
-- (c) Implicit conversion: student_number is CHAR(8) and is compared with a number
SELECT * FROM student WHERE student_number = 10450037;    -- does not use the index
SELECT * FROM student WHERE student_number = '10450037';  -- uses it
```

أنماط شائعة أخرى تقتل الفهارس:

| النمط | لماذا لا يستخدم الفهرس | البديل |
|---|---|---|
| `UPPER(email) = 'A@B.ES'` | دالة على العمود | فهرس قائم على دالة: `CREATE INDEX … ON student (UPPER(email))` |
| `LIKE '%web%'` | حرف البدل في البداية يمنع اجتياز الشجرة | البحث النصي (`Oracle Text`) أو إعادة التفكير في البيانات |
| `final_mark + 1 > 6` | عملية على العمود | `final_mark > 5` |
| `group_code <> '1DAM'` | غير انتقائي: يعيد كل شيء تقريبًا | المسح الكامل هو الصحيح عادةً |
| `WHERE col IS NULL` | فهارس B\*Tree لا تفهرس الصفوف التي تكون كل أعمدتها فارغة | فهرس مركّب أو قائم على دالة |

> [!IMPORTANT]
> يُسمّى الشرط الذي يمكنه استخدام فهرس **«sargable»**. والقاعدة العملية هي: **اترك العمود وحده في أحد طرفي العامل** وانقل جميع الحسابات إلى الطرف الآخر.

### 10.6 الإحصاءات

```sql
-- Recalculate the statistics of a table (needed after a bulk load)
EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'ENROLMENT');

-- The whole schema
EXEC DBMS_STATS.GATHER_SCHEMA_STATS(USER);

-- Check when they were gathered and what Oracle thinks is in the table
SELECT table_name, num_rows, blocks, last_analyzed
FROM   user_tables
ORDER  BY table_name;
```

يجمع Oracle الإحصاءات تلقائيًا في نافذة صيانة ليلية، لكن **بعد تحميل صفوف كثيرة أو حذفها يجب جمعها يدويًا**: فإذا ظنّ المُحسِّن أن الجدول يحتوي على 0 صف وهو في الحقيقة يحتوي على نصف مليون، فسيختار `NESTED LOOPS` كارثية.

### 10.7 قبل وبعد: مثال قابل للقياس

هذه هي تجربة التمرين 6.11 ملخّصةً. على جدول `PORTAL_ACCESS` يحتوي على **500,000 صف مولَّد**، يعيد الاستعلام `SELECT COUNT(*) FROM portal_access WHERE student_id = 1234` ‏**100 صف**، أي 0.02% من الجدول: مرشّح انتقائي جدًا.

| الحالة | عملية الخطة | الكتل المقروءة | التفسير |
|---|---|---|---|
| **من دون فهرس** | `TABLE ACCESS FULL PORTAL_ACCESS` | الجدول كاملًا | يقرأ 500,000 صف ليحتفظ بـ100 |
| **مع الفهرس** `ix_access_student (student_id)` | `INDEX RANGE SCAN ix_access_student` | بضع كتل من الفهرس | يمرّ فقط على نطاق الفهرس؛ وبما أن المطلوب `COUNT(*)`، فلا يزور الجدول أصلًا |

تنخفض التكلفة المقدَّرة بمرتبتين عشريتين، وكذلك الزمن. لكن الفهرس نفسه **لا** يساعد مع `WHERE section = 'NOTAS'`، الذي يعيد 20% من الصفوف: فهناك يفضّل المُحسِّن المسح الكامل، وهو محقّ في ذلك، لأن الذهاب والإياب إلى الفهرس 100,000 مرة أغلى من قراءة الجدول في مرور واحد.

> [!WARNING]
> قِس كل استعلام دائمًا **مرتين أو ثلاثًا** واحتفظ بالنتائج الأخيرة: فالتنفيذ الأول يحمّل الكتل إلى ذاكرة Oracle المؤقتة ويكون بطيئًا بشكل مصطنع. وتذكّر أن `Cost` **تقدير**، لا زمن: والاختبار الحاسم هو زمن الاستجابة وعدد الكتل المقروءة (`SET AUTOTRACE ON STATISTICS`).

### رسم بياني: قراءات الكتل مع فهرس ومن دونه

{{< grafico tipo="barras" titulo="الكتل المقروءة لتحديد موقع صف واحد (نموذج مبسّط)" datos="من دون فهرس · مليون صف=10000;مع فهرس · مليون=4;من دون فهرس · 100 مليون=1000000;مع فهرس · 100 مليون=5" unidad="كتل" log="true" nota="النموذج: 100 صف في كل كتلة وشجرة B بنحو 200 مفتاح في كل عقدة. اضغط الزر للتبديل إلى مقياس لوغاريتمي." >}}

جرّب النموذج بأحجام أخرى:

{{< coste-busqueda >}}

### 10.8 قائمة تحقق قبل قبول استعلام

- [ ] يعيد عدد الصفوف الذي توقّعته.
- [ ] لكل جدول في `FROM` شرط الربط الخاص به: لا ضرب ديكارتي غير مقصود.
- [ ] الربط الخارجي لا يُلغى بمرشّح في `WHERE`.
- [ ] تستخدم `COUNT` و`SUM` على الجداول الاختيارية عمودًا من ذلك الجدول وتُحمى بـ`NVL` عند الحاجة.
- [ ] لا تُطلب إلا الأعمدة الضرورية؛ لا `SELECT *` في تقرير.
- [ ] تُطبَّق المرشّحات في أبكر وقت ممكن (في `WHERE`، لا في `HAVING`).
- [ ] شروط `WHERE` تترك العمود وحده: لا دوال ولا تحويلات ضمنية على الأعمدة المفهرسة.
- [ ] `UNION ALL` بدلًا من `UNION` عندما لا يمكن أن توجد مكرّرات.
- [ ] توجد فهارس على المفاتيح الأجنبية المشاركة في الربط.
- [ ] رُوجعت خطة التنفيذ وفُهمت كل عملية فيها.
- [ ] للاستعلام تعليق يذكر السؤال الذي يجيب عنه وعدد الصفوف المتوقَّع.

---

## 11. الأخطاء الشائعة

| العَرَض | السبب | الحل |
|---|---|---|
| `ORA-00979: not a GROUP BY expression` | عمود في `SELECT` ليس في `GROUP BY` وليس قيمة تجميعية | أضفه إلى `GROUP BY`، أو احذفه من `SELECT`، أو لخّصه بـ`MIN` أو `MAX` أو `LISTAGG` |
| `ORA-00937: not a single-group group function` | يُخلط عمود عادي مع قيمة تجميعية **من دون** `GROUP BY` | أضف `GROUP BY` أو احذف العمود |
| `ORA-00934: group function is not allowed here` | قيمة تجميعية في `WHERE` أو في `GROUP BY` أو في قيد | الشروط على القيم التجميعية تُكتب في `HAVING` |
| `ORA-00918: column ambiguously defined` | عمود بالاسم نفسه في جدولين مربوطين، دون تأهيل | استخدم أسماء مستعارة للجداول وأهِّل **جميع** الأعمدة |
| `ORA-00904: invalid identifier` | اسم مستعار من `SELECT` مستخدم في `WHERE` أو `HAVING`، أو عمود مكتوب خطأً | كرّر التعبير، أو سمِّه بعبارة `WITH` |
| `ORA-01427: single-row subquery returns more than one row` | استعلام فرعي يُقارَن بـ`=` أو `>`… ويعيد عدة صفوف | لخّص بـ`AVG`/`MAX`، أو استخدم `IN` أو `ANY` أو `ALL` |
| `ORA-00933: SQL command not properly ended` | `ORDER BY` في وسط `UNION`، أو عبارات بترتيب خاطئ | تُكتب `ORDER BY` مرة واحدة فقط، في نهاية المجموعة |
| `ORA-01789: query block has incorrect number of result columns` | استعلامات `UNION`/`MINUS` ليس لها العدد نفسه من الأعمدة | وحِّد عدد الأعمدة ونوعها، بالترتيب نفسه |
| `ORA-25154: column part of USING clause cannot have qualifier` | أُهِّل العمود المشترك في `USING` | اكتبه دون اسم مستعار، أو انتقل إلى `JOIN … ON` |
| `ORA-01732: data manipulation operation not legal on this view` | `UPDATE`/`INSERT` على عرض يحتوي على `GROUP BY` أو `DISTINCT` أو قيم تجميعية | عدّل الجدول الأساسي، أو أعد تصميم العرض |
| يعيد الاستعلام صفوفًا **أكثر بكثير** من المتوقع | ينقص شرط ربط (ضرب ديكارتي) | تحقّق من وجود N−1 شرط `ON` لـN جدول |
| الربط الخارجي «لا يعمل» | مرشّح في `WHERE` على الجدول الاختياري حوّله إلى ربط داخلي | انقل الشرط إلى `ON` |
| `COUNT` يساوي 1 حيث يجب أن يساوي 0 | `COUNT(*)` في `LEFT JOIN` يعدّ الصف الذي لا شريك له | عُدَّ عمودًا من الجدول الاختياري |
| `NOT IN` لا يعيد شيئًا ولا يُطلق خطأ | الاستعلام الفرعي يحتوي على `NULL` | استخدم `NOT EXISTS` أو أضف `IS NOT NULL` إلى الاستعلام الفرعي |

---

## 12. الممارسات الجيدة

- **اكتب السؤال قبل SQL.** فالاستعلام الذي لا يقف وراءه سؤال واضح لا يمكن التحقق منه ولا مراجعته.
- **توقّع عدد الصفوف** قبل التنفيذ وقارن بعده. إنه أكثر التحققات جدوى على الإطلاق.
- **ابنِ عمليات الربط واحدة تلو الأخرى**، مع التحقق من العدد في كل خطوة.
- **استخدم دائمًا `JOIN … ON`**، ولا تستخدم أبدًا صيغة الفاصلة أو `(+)`، ولا `NATURAL JOIN` أبدًا.
- **أسماء مستعارة قصيرة وذات معنى للجداول**، وكل عمود مؤهَّل.
- **في `ON` ما يربط؛ وفي `WHERE` ما يصفّي.** وفي الربط الخارجي ليس هذا الفصل مسألة أسلوب: بل يغيّر النتيجة.
- **صفِّ في أبكر وقت ممكن:** في `WHERE` لا في `HAVING`؛ ولا تصفِّ في التطبيق ما يستطيع نظام الإدارة تصفيته.
- **احذر من القيم الفارغة في الدوال التجميعية.** قرّر ووثّق ما إذا كان الطالب الذي لم يتقدّم للامتحان يُحتسب صفرًا أم لا يُحتسب.
- **فضّل `NOT EXISTS` على `NOT IN`** عندما قد يعيد الاستعلام الفرعي قيمًا فارغة.
- **سمِّ الخطوات الوسيطة بـ`WITH`** بمجرد أن يتجاوز الاستعلام مستويين من التداخل.
- **غلّف التقارير المتكرّرة في عروض**، مع `WITH READ ONLY` وتعليق يشرح الغرض منها.
- **سمِّ الأعمدة المحسوبة** بأسماء مستعارة مفهومة: فهذا ما سيراه من يقرأ التقرير.
- **انظر إلى خطة التنفيذ** لأي استعلام سيُنفَّذ بانتظام، واحفظها دليلًا عندما تحسّنه.
- **علّق على الاستعلامات التي تسلّمها**: ماذا تجيب، وما القرارات التي اتخذتها، وكم صفًا تعيد.

---

{{< tarjetas titulo="راجع مصطلحات UD06" >}}
- t: "INNER JOIN"
  d: "يعيد فقط الصفوف التي لها شريك في الجدولين كليهما."
- t: "LEFT JOIN"
  d: "يحتفظ بجميع صفوف الجدول الأيسر، مع NULL إذا لم يوجد شريك."
- t: "HAVING"
  d: "مرشّح يُطبَّق على المجموعات، بعد GROUP BY."
- t: "استعلام فرعي مترابط (Correlated subquery)"
  d: "استعلام فرعي يستخدم أعمدة من الاستعلام الخارجي ويُقيَّم صفًا صفًا."
- t: "CTE ‏(WITH)"
  d: "استعلام مُسمّى يُعرَّف قبل الاستعلام الرئيسي ويجعله أسهل قراءة."
- t: "UNION ALL"
  d: "يدمج النتائج دون حذف المكرّرات (أسرع من UNION)."
- t: "دالة تحليلية (Analytic function)"
  d: "تحسب على مجموعة من الصفوف دون اختزالها إلى صف واحد (OVER)."
{{< /tarjetas >}}

## 13. الملخّص

| المفهوم | الفكرة الأساسية | الصيغة الأساسية |
|---|---|---|
| الدوال التجميعية | تحوّل صفوفًا كثيرة إلى قيمة واحدة؛ **تتجاهل القيم الفارغة** ما عدا `COUNT(*)` | `COUNT`، `SUM`، `AVG`، `MIN`، `MAX` |
| `GROUP BY` | صف واحد لكل مجموعة؛ وفي `SELECT` فقط ما جُمِّع أو لُخِّص | `GROUP BY col1, col2` |
| `HAVING` | تصفّي **المجموعات**؛ و`WHERE` تصفّي **الصفوف** | `HAVING COUNT(*) >= 3` |
| الترتيب المنطقي | `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` | — |
| الضرب الديكارتي | جميع التوليفات؛ غير المقصود = خطأ، والمقصود = شبكة | `CROSS JOIN` |
| الربط الداخلي | الصفوف المتطابقة فقط | `JOIN t ON cond` |
| الربط الخارجي | يحتفظ بالصفوف التي لا شريك لها، مع `NULL` | `LEFT` / `RIGHT` / `FULL OUTER JOIN` |
| الربط المضاد (Anti-join) | إيجاد ما لا يوجد | `LEFT JOIN … WHERE t.pk IS NULL` |
| الربط الذاتي (Self join) | جدول مع نفسه، باسمين **مستعارين** | `FROM teacher p JOIN teacher j ON …` |
| الاستعلام الفرعي | `SELECT` داخل آخر؛ أحادي الصف أو متعدد الصفوف أو مترابط | `IN`، `ANY`، `ALL`، `EXISTS` |
| `WITH` ‏(CTE) | يسمّي الخطوات الوسيطة ويحسّن سهولة القراءة | `WITH step AS (…) SELECT …` |
| العروض | استعلام مخزَّن؛ إعادة الاستخدام والبساطة والأمان | `CREATE OR REPLACE VIEW … WITH READ ONLY` |
| عوامل المجموعات | تدمج النتائج عموديًا | `UNION`، `UNION ALL`، `INTERSECT`، `MINUS` |
| الدوال التحليلية | تلخّص **دون فقدان** التفاصيل | `AVG(x) OVER (PARTITION BY g ORDER BY f)` |
| التحسين | قراءة بيانات أقل؛ وقياس ذلك بالخطة | `EXPLAIN PLAN FOR` + `DBMS_XPLAN.DISPLAY` |

أفكار جديرة بالتذكّر:

1. إذا أعاد استعلام صفوفًا أكثر من المتوقع، **فهناك شرط ربط ناقص**.
2. إذا أعاد صفوفًا أقل، **فهناك مرشّح زائد** أو **ربط خارجي ناقص**.
3. `COUNT(*)` و`COUNT(column)` ليسا الشيء نفسه، وفي `LEFT JOIN` يكون الفرق بينهما هو بالضبط ما تريده.
4. لا يزال `NULL` سبب نصف المفاجآت: في `AVG`، وفي `NOT IN`، وفي الربط الخارجي.

---

## 14. التقييم الذاتي

{{< quiz >}}
- q: "يحتوي `ENROLMENT` على 143 صفًا، منها 6 بقيمة `final_mark` فارغة. ما زوج القيم الذي يعيده `SELECT AVG(final_mark), SUM(final_mark)/COUNT(*) FROM enrolment`؟"
  options: ["القيمة نفسها في الحالتين", "6.36 و6.09: `AVG` تقسم على 137 والتعبير على 143", "6.09 و6.36", "تُطلق `AVG` خطأً لوجود قيم فارغة"]
  answer: 1
  explain: "تتجاهل `AVG` القيم الفارغة وتقسم على التسجيلات المقيَّمة الـ137؛ أما `COUNT(*)` فتعدّ الصفوف الـ143، فيعامل التعبير الثاني من لم يتقدّموا للامتحان على أنهم أصفار. إنهما يجيبان عن سؤالين مختلفين."
- q: "أيّ هذه الاستعلامات صحيح في Oracle؟"
  options: ["`SELECT group_code, name, COUNT(*) FROM student GROUP BY group_code`", "`SELECT group_code, COUNT(*) FROM student WHERE COUNT(*) > 3 GROUP BY group_code`", "`SELECT group_code, COUNT(*) AS n FROM student GROUP BY group_code HAVING COUNT(*) > 3 ORDER BY n`", "`SELECT group_code, COUNT(*) AS n FROM student GROUP BY group_code HAVING n > 3`"]
  answer: 2
  explain: "الأول يعطي ORA-00979 (‏`name` غير مجمَّع)؛ والثاني ORA-00934 (قيمة تجميعية في `WHERE`)؛ والرابع يفشل لأن الاسم المستعار `n` لا يكون موجودًا بعد عند تقييم `HAVING`. أما في `ORDER BY`، التي تأتي أخيرًا، فيمكن استخدامه."
- q: "يحتوي `PROGRAMME` على 4 صفوف و`STUDENT_GROUP` على 6، والمجموعات الست تنتمي إلى 3 من البرامج. كم صفًا يعيد `SELECT * FROM programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code`؟"
  options: ["4", "6", "7", "24"]
  answer: 2
  explain: "الأزواج الحقيقية الستة إضافةً إلى صف لـSMR، الذي ليس له مجموعات، مع أعمدة `STUDENT_GROUP` بقيمة `NULL`: أي 7. أما الصفوف الـ24 فهي الضرب الديكارتي (4 × 6)."
- q: "لماذا يفقد `SELECT g.group_code, p.surnames FROM student_group g LEFT JOIN teacher p ON p.teacher_id = g.tutor_id WHERE p.department_id = 1` المجموعةَ التي ليس لها مشرف؟"
  options: ["لأن `LEFT JOIN` لا يحتفظ بالصفوف التي لا شريك لها", "لأن شرط `WHERE` يُقيَّم بعد الربط و`NULL = 1` تساوي `UNKNOWN`", "لأن `OUTER` مفقودة", "لأن `department_id` مفتاح أجنبي"]
  answer: 1
  explain: "ينشئ `LEFT JOIN` الصف مع أعمدة `TEACHER` بقيمة `NULL`، ثم تستبعده `WHERE` لأن الشرط ليس `TRUE`. وللاحتفاظ به، يجب أن يُكتب الشرط على الجدول الاختياري في `ON`."
- q: "في `GROUP BY g.group_code` على `STUDENT_GROUP LEFT JOIN STUDENT`، ماذا تعيد `COUNT(*)` لمجموعة ليس فيها طلاب؟"
  options: ["0", "1، لأن الصف موجود مع أنه لا يحتوي على بيانات من STUDENT", "NULL", "يعتمد على إصدار Oracle"]
  answer: 1
  explain: "يولّد الربط الخارجي صفًا لتلك المجموعة، لذا تكون `COUNT(*)` مساوية لـ1. وللحصول على 0 يجب عدّ عمود من الجدول الاختياري: `COUNT(a.student_id)`."
- q: "ماذا تحتاج لكتابة استعلام يقرن كل أستاذ برئيس قسمه؟"
  options: ["`FULL OUTER JOIN`", "ربطًا ذاتيًا: يظهر `TEACHER` مرتين باسمين مستعارين مختلفين", "عرضًا مُجسَّدًا (materialised view)", "`UNION` بين استعلامين"]
  answer: 1
  explain: "إنه ربط ذاتي عبر `DEPARTMENT`: اسم مستعار يمثّل الأستاذ والآخر رئيس قسمه. ومن دون اسمين مستعارين، ستكون الأعمدة ملتبسة (ORA-00918)."
- q: "متى تُفضَّل `EXISTS` على `JOIN`؟"
  options: ["دائمًا: `EXISTS` أسرع", "عندما تريد التصفية فقط دون عرض أعمدة من الجدول الآخر، خاصة إذا كان قد يكرّر الصفوف", "عندما يكون للجدول الآخر مفتاح أساسي مركّب", "أبدًا: `EXISTS` صيغة قديمة"]
  answer: 1
  explain: "تتحقق `EXISTS` فقط من وجود أي صف مطابق، لذا لا تكرّر الصفوف ولا تجبرك على إضافة `DISTINCT`. وإذا احتجت إلى **عرض** بيانات من الجدول الآخر، فأنت تحتاج إلى `JOIN`."
- q: "ما الفرق بين `UNION` و`UNION ALL`؟"
  options: ["`UNION ALL` لا تقبل إلا استعلامين", "`UNION` تحذف الصفوف المكرّرة (ولهذا يجب أن تفرز أو تجزّئ)؛ و`UNION ALL` تُبقيها وهي أسرع", "`UNION` تتطلّب العدد نفسه من الصفوف في الاستعلامين", "لا فرق عمليًا"]
  answer: 1
  explain: "تقوم `UNION` بعمل إضافي لحذف المكرّرات. وإذا كان لا يمكن بطبيعة البناء أن توجد مكرّرات، فإن `UNION ALL` تعطي النتيجة نفسها بتكلفة أقل."
- q: "ما الفرق بين `RANK()` و`DENSE_RANK()` عندما يتعادل صفّان في المركز الثاني؟"
  options: ["`RANK` تعيّن 2 و3؛ و`DENSE_RANK` تعيّن 2 و2", "كلتاهما تعيّنان 2 و2، لكن الصف التالي يحصل على 4 مع `RANK` و3 مع `DENSE_RANK`", "`DENSE_RANK` لا تسمح بالتعادل", "إنهما مترادفتان"]
  answer: 1
  explain: "كلتاهما تعطيان الصفوف المتعادلة المرتبة نفسها. و`RANK` تترك فجوة (التالي هو 4) و`DENSE_RANK` لا تتركها (التالي هو 3). أما `ROW_NUMBER` فستعطي 2 و3، بطريقة غير حتمية إذا لم يوجد معيار لكسر التعادل."
- q: "استعلام على جدول من 500,000 صف يستخدم `WHERE TRUNC(access_time) = DATE '2024-03-15'` وتُظهر الخطة `TABLE ACCESS FULL` مع وجود فهرس على `access_time`. لماذا؟"
  options: ["لأن الفهرس تالف", "لأن الدالة `TRUNC` تُطبَّق على العمود والفهرس يفهرس العمود دون تعديل", "لأن الإحصاءات مفقودة", "لأن `DATE` لا يمكن فهرسته"]
  answer: 1
  explain: "الدالة على العمود تمنع استخدام الفهرس: إذ سيتعيّن تقييمها على كل صف. ويُصلَح ذلك بنطاق تواريخ (`>= … AND < …`) أو بإنشاء فهرس قائم على دالة على `TRUNC(access_time)`."
{{< /quiz >}}

### التقييم الذاتي الموسَّع

اختباران إضافيان لتثبيت الوحدة. تحقّق من إجاباتك في النهاية: كل سؤال يشرح سبب صحة الإجابة، ويمكنك إعادة الضبط والتكرار بقدر ما تشاء.

#### الاختبار A · الدوال التجميعية وGROUP BY وJOIN

{{< quiz >}}
- q: "ما الفرق بين `COUNT(*)` و`COUNT(phone)`؟"
  options: ["لا فرق", "`COUNT(*)` تعدّ جميع الصفوف؛ و`COUNT(phone)` تعدّ فقط تلك التي فيها هاتف غير فارغ", "`COUNT(phone)` تعدّ الهواتف المختلفة", "`COUNT(*)` تتجاهل القيم الفارغة"]
  answer: 1
  explain: "الدوال التجميعية، ما عدا `COUNT(*)`، تتجاهل القيم الفارغة."
- q: "ما فائدة `HAVING`؟"
  options: ["لتصفية الصفوف قبل التجميع", "لتصفية المجموعات بعد التجميع", "للفرز", "لربط الجداول"]
  answer: 1
  explain: "`WHERE` تصفّي الصفوف قبل التجميع؛ و`HAVING` تصفّي المجموعات الناتجة، ويمكنها استخدام الدوال التجميعية."
- q: "ماذا يعيد `INNER JOIN` بين `STUDENT` و`STUDENT_GROUP`؟"
  options: ["جميع الطلاب، سواء كانت لهم مجموعة أم لا", "فقط أزواج الطالب والمجموعة التي تستوفي شرط الربط", "جميع التوليفات الممكنة", "المجموعات التي ليس فيها طلاب"]
  answer: 1
  explain: "لا يظهر الطلاب الذين ليست لهم مجموعة (مفتاح أجنبي فارغ) ولا المجموعات التي ليس فيها طلاب."
- q: "لسرد **جميع البرامج**، بما فيها التي ليست لها مجموعات، ستستخدم…"
  options: ["`programme c INNER JOIN student_group g ON ...`", "`programme c LEFT JOIN student_group g ON ...`", "`student_group g LEFT JOIN programme c ON ...`", "`CROSS JOIN`"]
  answer: 1
  explain: "يحتفظ `LEFT JOIN` بجميع صفوف الجدول الأيسر (programme) ويملأ بالقيم الفارغة إذا لم يوجد شريك."
- q: "ماذا يحدث مع `SELECT group_code, name, COUNT(*) FROM student GROUP BY group_code;`؟"
  options: ["يعمل", "الخطأ ORA-00979: ‏`name` ليس في `GROUP BY` وليس قيمة تجميعية", "يعيد مجموعة واحدة", "يتجاهل `name`"]
  answer: 1
  explain: "كل عمود غير تجميعي في `SELECT` يجب أن يكون في `GROUP BY`."
- q: "‏`CROSS JOIN` بين جدول من 10 صفوف وجدول من 20 صفًا يعيد…"
  options: ["30 صفًا", "200 صف", "10 صفوف", "20 صفًا"]
  answer: 1
  explain: "ضرب ديكارتي: 10 × 20. ونسيان شرط الربط ينتج هذا بالضبط."
{{< /quiz >}}

#### الاختبار B · الاستعلامات الفرعية وعوامل المجموعات والأداء

{{< quiz >}}
- q: "ماذا يعيد `SELECT name FROM student WHERE mark > (SELECT AVG(mark) FROM student);`؟"
  options: ["الطلاب الذين تزيد درجتهم على المتوسط", "متوسط الدرجات", "جميع الطلاب", "خطأ: لا يمكن تداخل الاستعلامات"]
  answer: 0
  explain: "إنه استعلام فرعي قياسي: يعيد قيمة واحدة تُقارَن بكل صف."
- q: "تفشل `NOT IN (subquery)` بطريقة خادعة عندما…"
  options: ["يعيد الاستعلام الفرعي قيمة NULL: فلا تعيد النتيجة أي صف", "يعيد الاستعلام الفرعي صفوفًا كثيرة", "توجد فهارس", "لا تفشل أبدًا"]
  answer: 0
  explain: "بسبب المنطق الثلاثي القيم، لا تكون `x NOT IN (..., NULL)` صحيحة أبدًا. و`NOT EXISTS` تتجنّب المشكلة."
- q: "الاستعلام الفرعي **المترابط** هو الذي…"
  options: ["يُنفَّذ مرة واحدة فقط", "يشير إلى أعمدة الاستعلام الخارجي، ويُقيَّم مفاهيميًا لكل صف", "لا يستخدم `SELECT`", "أسرع دائمًا من JOIN"]
  answer: 1
  explain: "عادةً ما يحوّله المُحسِّن، لكن يجب أن تعرف كيف تقرؤه وتقارنه بـJOIN."
- q: "تختلف `UNION` عن `UNION ALL` في أن…"
  options: ["`UNION` تحذف المكرّرات؛ و`UNION ALL` تُبقيها", "`UNION ALL` تحذف المكرّرات", "لا فرق بينهما", "`UNION` تعمل مع الأرقام فقط"]
  answer: 0
  explain: "`UNION ALL` أسرع لأنها لا تفرز لحذف المكرّرات. وفي Oracle، فرق المجموعات هو `MINUS`."
- q: "أيّ أداة في Oracle تتيح رؤية كيف سينفّذ المُحسِّن استعلامًا؟"
  options: ["`EXPLAIN PLAN FOR ...` و`DBMS_XPLAN.DISPLAY`", "`SHOW PLAN`", "`DESCRIBE`", "`TRACE ON`"]
  answer: 0
  explain: "تُظهر الخطة ما إذا كان يستخدم الفهارس (`INDEX RANGE SCAN`) أو يقرأ الجدول كاملًا (`TABLE ACCESS FULL`)."
- q: "استعلام يستخدم `WHERE UPPER(surnames) = 'PEREZ'` على عمود مفهرس…"
  options: ["يستخدم الفهرس دائمًا", "قد لا يستخدم الفهرس العادي، لأن الدالة تُطبَّق على العمود", "أسرع", "يُطلق خطأً"]
  answer: 1
  explain: "من الحلول إنشاء فهرس قائم على دالة أو تجنّب تطبيق الدالة على العمود."
{{< /quiz >}}

## المراجع

- [Oracle AI Database 26ai: SQL Language Reference, *SELECT*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html) — الصيغة الكاملة لـ`JOIN` و`GROUP BY` و`HAVING` والاستعلامات الفرعية وعوامل المجموعات.
- [Oracle AI Database 26ai: SQL Language Reference, *Aggregate Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Aggregate-Functions.html).
- [Oracle AI Database 26ai: SQL Language Reference, *Analytic Functions*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Analytic-Functions.html).
- [Oracle AI Database 26ai: SQL Language Reference, *CREATE VIEW*](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-VIEW.html).
- [Oracle AI Database 26ai: SQL Tuning Guide](https://docs.oracle.com/en/database/oracle/oracle-database/26/tgsql/) — المُحسِّن وخطط التنفيذ والفهارس والإحصاءات.
- [Oracle AI Database 26ai: Database PL/SQL Packages and Types Reference, *DBMS_XPLAN*](https://docs.oracle.com/en/database/oracle/oracle-database/26/arpls/DBMS_XPLAN.html).
- [Real Decreto 405/2023, de 29 de mayo](https://www.boe.es/buscar/act.php?id=BOE-A-2023-13221) (بالإسبانية) — الحد الأدنى من المتطلبات التعليمية للوحدة 0484 قواعد البيانات (RA3 وRA2).
