---
title: "قواعد البيانات NoSQL - التمارين"
weight: 2
bookToc: true
---

# UD09 · التمارين

{{< ra "RA7:a,b,c,d,e" "RA1:b" >}}

| التمرين | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 9.1 تهيئة MongoDB | موجَّه | ●○○ | RA7.c وRA7.e |
| 9.2 عمليات CRUD على سجلات الطلاب | موجَّه | ●○○ | RA7.d وRA7.e |
| 9.3 استعلامات بالمعاملات والوثائق الفرعية والمصفوفات | مستقل | ●●○ | RA7.d وRA7.e |
| 9.4 التجميعات: التقرير نفسه في SQL وفي MongoDB | موجَّه | ●●○ | RA7.d وRA7.e |
| 9.5 النمذجة الوثائقية لكتالوج | مستقل | ●●● | RA7.c وRA7.d |
| 9.6 نماذج أخرى: مفتاح-قيمة والرسوم البيانية | مستقل | ●●○ | RA7.a وRA7.b |
| 9.7 تحدٍّ: علائقية أم NoSQL؟ | تحدٍّ | ●●● | RA7.a وRA7.b وRA1.b |
| مشروع EduGest · UD09 | مشروع | ●●● | كامل RA7 |

> [!IMPORTANT]
> سنستخدم **MongoDB Community Server 8.0** في Docker، و`mongosh` و**MongoDB Compass**. تفترض النتائج المذكورة أنك حمّلت {{< recurso "nosql/en/edugest_mongo_en.js" >}} ولم تعدّل البيانات (حمّله من جديد قبل كل تمرين: السكربت يحذف المجموعات ويعيد إنشاءها).

---

## التمرين 9.1 · تهيئة MongoDB

{{< practica num="9.1" tipo="Guiada" duracion="حصة واحدة" nivel="1" ra="RA7: c, e" sgbd="MongoDB 8.0 · Docker · mongosh · Compass" entrega="لقطات شاشة + الإجابات" >}}

#### الهدف

تثبيت الخادم، والاتصال بأداتي العميل، والتعرّف على عناصر قاعدة بيانات وثائقية.

#### الإجراء

{{% steps %}}

1. **شغّل الخادم** (إن لم تفعل ذلك في دليل البيئة):

    ```bash
    docker run -d --name mongo8 -p 27017:27017 -v mongo-data:/data/db mongodb/mongodb-community-server:8.0-ubi9
    docker exec -it mongo8 mongosh --eval "db.version()"
    ```

2. **حمّل بيانات EduGest**:

    ```bash
    docker exec -i mongo8 mongosh < edugest_mongo_en.js
    # student_records: 32 · teachers: 12 · programmes: 4
    ```

3. **استكشف باستخدام `mongosh`**:

    ```javascript
    show dbs
    use edugest
    show collections
    db.student_records.findOne({ _id: 1 })
    db.student_records.findOne({ _id: 30 })
    db.programmes.findOne({ _id: "SMR" })
    db.student_records.stats().size          // size in bytes
    db.student_records.getIndexes()
    ```

4. **استكشف باستخدام Compass.** اتصل بـ `mongodb://localhost:27017`. افتح `edugest.student_records`، وبدّل بين العروض *List* و*JSON* و*Table*، واستخدم تبويب **Schema** ‏(*Analyze*) لترى الحقول الموجودة في المجموعة (collection) وفي أي نسبة من الوثائق يظهر كل حقل.

{{% /steps %}}

#### أسئلة

1. قارن الوثيقتين ذواتي `_id` 1 و30. ما الحقول الموجودة في إحداهما وغير الموجودة في الأخرى؟ كيف يُمثَّل هذا الفرق في Oracle؟
2. ما الفهارس الموجودة في المجموعة؟ من أنشأها؟
3. بحسب تبويب *Schema* في Compass، في أي نسبة من سجلات الطلاب يظهر الحقل `idCard`؟ و`group`؟
4. ما نوع BSON للحقل `birthDate`؟ وللحقل `mark`؟

#### التحقق

{{% comprobacion %}}
- [ ] ‏`db.student_records.countDocuments()` تُرجع 32.
- [ ] تحدّد أن الفهرس الوحيد هو فهرس `_id`، المُنشأ تلقائيًا.
- [ ] يظهر `idCard` في 87.5 % من الوثائق (28 من 32) و`group` في 90.6 % ‏(29 من 32).
{{% /comprobacion %}}

---

## التمرين 9.2 · عمليات CRUD على سجلات الطلاب

{{< practica num="9.2" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA7: d, e" sgbd="MongoDB 8.0 · mongosh" entrega="p10_2.mongodb.js" >}}

#### الهدف

تنفيذ العمليات الأساسية الأربع على وثائق تحتوي على وثائق فرعية ومصفوفات، ومقارنة كل عملية بمكافئها في SQL.

#### الإجراء

{{% steps %}}

1. **الإنشاء.** أدرج Marina López (انظر المثال في القسم 5.1 من [النظري](/ud09-nosql/ud09-teoria)) وطالبين آخرين باستخدام `insertMany`. أحدهما **بلا** `_id`: ما القيمة التي يسندها إليه MongoDB؟

2. **القراءة.** اكتب ونفّذ:

    ```javascript
    db.student_records.find({ "group.code": "1DAW" }, { _id: 0, name: 1, surnames: 1 }).sort({ surnames: 1 })
    db.student_records.countDocuments({ town: "Alicante" })          // 13 (not counting the new ones)
    db.student_records.find({}, { name: 1, birthDate: 1 }).sort({ birthDate: 1 }).limit(3)
    ```

3. **التحديث.**

    ```javascript
    // a) Add a phone number to the student who has none (Paula, _id 4)
    db.student_records.updateOne({ _id: 4 }, { $set: { "contact.phone": "612345678" } })

    // b) Mark all of 2DAW as "on work placement"
    db.student_records.updateMany({ "group.code": "2DAW" }, { $set: { onWorkPlacement: true } })   // 5

    // c) Correct Adrián's (_id 1) Bases de datos mark with the positional operator
    db.student_records.updateOne(
      { _id: 1, "enrolments.module.code": "0484" },
      { $set: { "enrolments.$.mark": 5 } })

    // d) Add an absence to that same enrolment
    db.student_records.updateOne(
      { _id: 1, "enrolments.module.code": "0484" },
      { $push: { "enrolments.$.absences": { date: ISODate("2026-05-20"), hours: 2, justified: false } } })

    // e) Remove the onWorkPlacement field from everyone
    db.student_records.updateMany({}, { $unset: { onWorkPlacement: "" } })
    ```

4. **تحقّق** من كل تغيير باستخدام `findOne` وإسقاط (projection) مناسب، مثلًا:

    ```javascript
    db.student_records.findOne({ _id: 1 }, { "enrolments.module.code": 1, "enrolments.mark": 1 })
    ```

5. **الحذف.** احذف الطلاب الذين أدرجتهم في الخطوة 1 بأمر **واحد**. تلميح: ‏`{ _id: { $in: [...] } }` لا يصلح للطالب الذي لم يكن له `_id`. استخدم رقم الطالب (`studentNumber`).

6. **المكافئات.** لكل أمر في الخطوات 2 و3a و3b و5، اكتب جملة SQL المكافئة في EduGest-Oracle. أيّ العمليتين 3c و3d تحتاج في SQL إلى **جدول آخر**؟

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] يحصل الطالب المُدرَج بلا `_id` على `ObjectId("...")`.
- [ ] تُبلغ 3b عن `matchedCount: 5, modifiedCount: 5` و3e عن `modifiedCount: 5`.
- [ ] بعد الخطوة 3c، يكون لتسجيل Adrián في 0484 القيمة `mark: 5` ولم تتغيّر بقية تسجيلاته.
- [ ] في النهاية، تعود `countDocuments()` إلى 32.
{{% /comprobacion %}}

#### أخطاء شائعة

| الخطأ | السبب |
|---|---|
| `MongoServerError: E11000 duplicate key error` | تُدرج `_id` موجودًا مسبقًا |
| `Update document requires atomic operators` | نسيت `$set` في `updateOne` |
| التحديث "لا يفعل شيئًا" (`matchedCount: 0`) | المرشّح لا يطابق: تحقّق من الأحرف الكبيرة والأنواع (`"1"` ليست `1`) وترميز النقطة |

---

## التمرين 9.3 · استعلامات بالمعاملات والوثائق الفرعية والمصفوفات

{{< practica num="9.3" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA7: d, e" sgbd="MongoDB 8.0 · mongosh أو Compass" entrega="p10_3.mongodb.js" >}}

#### المهمة

حلّ كل استعلام. تحقّق من حصولك على النتيجة المذكورة.

| # | الاستعلام | النتيجة المتوقعة |
|---|---|---|
| N1 | كم طالبًا في مجموعة تابعة لبرنامج DAM؟ | 13 |
| N2 | الاسم واللقب وتاريخ الميلاد للطلاب المولودين قبل 2005، من الأكبر سنًا إلى الأصغر | 10 وثائق؛ الأولى Sara Amorós Guillem |
| N3 | الطلاب من Elche أو من El Campello (استخدم `$in`) | 6 |
| N4 | ‏`_id` الطلاب **بلا هاتف** | 4، 10، 16، 22، 28 |
| N5 | الطلاب الذين لديهم تسجيل **ما** بلا علامة | 3، 8، 11، 17، 23، 28 |
| N6 | الطلاب الحاصلون على 10 | Aitana ‏(_id 29) |
| N7 | الطلاب الذين لديهم **أكثر من 5** تسجيلات (استخدم `$expr` و`$size`) | Nerea وHugo وLucía |
| N8 | الطلاب الذين يبدأ لقبهم الأول بـ "Ib" (استخدم `$regex`) | 4 وثائق |
| N9 | الأساتذة الذين يدرّسون وحدة ما في 2DAM (المجموعة `teachers`) | Javier وLucía وAndrés وRaúl |
| N10 | الأساتذة الذين **لا** يدرّسون أي صف | ‏`_id` من 108 إلى 112 |
| N11 | البرامج التي فيها وحدة تزيد على 200 ساعة | DAM وDAW وASIR |
| N12 | أصغر ثلاثة طلاب سنًا | Manuel وAlba وVíctor |

{{% details title="تلميح: فخّ N5" %}}
جرّب أولًا `db.student_records.find({ "enrolments.mark": { $exists: false } })`. تُرجع `_id` 30 و31 و32: الوثائق التي **لا** يحتوي أي عنصر من مصفوفتها على `mark` (لأن مصفوفتها فارغة!). أما "عنصر **ما** بلا علامة" فتحتاج فيه إلى `$elemMatch`:

```javascript
db.student_records.find({ enrolments: { $elemMatch: { mark: { $exists: false } } } }, { name: 1 })
```
{{% /details %}}

{{< solucion id="ud10-001" title="حل N7 وN9" />}}

#### التحقق

{{% comprobacion %}}
- [ ] تعطي الاستعلامات الاثنا عشر النتيجة المتوقعة.
- [ ] تشرح بكلماتك الفرق بين N5 مع `$elemMatch` ودونه.
- [ ] تشرح لـ N4 وN10 ما سيكون مكافئهما في SQL ‏(`IS NULL`، ‏`NOT EXISTS`/`LEFT JOIN`).
{{% /comprobacion %}}

---

## التمرين 9.4 · التجميعات: التقرير نفسه في SQL وفي MongoDB

{{< practica num="9.4" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA7: d, e" sgbd="MongoDB 8.0 · Compass (Aggregations) · Oracle 26ai" entrega="p10_4.mongodb.js + p10_4.sql + المقارنة" >}}

#### الهدف

بناء خطوط التجميع (aggregation pipelines) مرحلةً مرحلة، ومقارنة نتيجتها ووضوحها باستعلام SQL المكافئ.

#### الإجراء

{{% steps %}}

1. **ابنِ خط التجميع في Compass.** افتح `student_records` ← تبويب *Aggregations*. أضف المراحل واحدة تلو الأخرى وانظر إلى معاينة كل منها:

    ```javascript
    [
      { $group: { _id: "$town", students: { $sum: 1 } } },
      { $sort: { students: -1, _id: 1 } }
    ]
    ```

    يجب أن يطابق التمرين 6.6 (Alicante 13، Mutxamel 6...). صدّر خط التجميع إلى شيفرة بزر *Export to language*.

2. **متوسط Bases de datos حسب البرنامج** (`$unwind` + ‏`$match` بعد `$unwind`):

    ```javascript
    db.student_records.aggregate([
      { $unwind: "$enrolments" },
      { $match: { "enrolments.module.code": "0484" } },
      { $group: { _id: "$enrolments.module.programme",
                  graded: { $sum: { $cond: [ { $eq: [ { $type: "$enrolments.mark" }, "missing" ] }, 0, 1 ] } },
                  average: { $avg: "$enrolments.mark" } } },
      { $project: { graded: 1, average: { $round: ["$average", 2] } } },
      { $sort: { _id: 1 } }
    ])
    ```

    ```text
    [ { _id: 'DAM', graded: 7, average: 5.93 },
      { _id: 'DAW', graded: 6, average: 5.92 } ]
    ```

3. **الأشخاص الخمسة الأكثر ساعات غياب** (`$unwind` مزدوج):

    ```javascript
    db.student_records.aggregate([
      { $unwind: "$enrolments" },
      { $unwind: "$enrolments.absences" },
      { $group: { _id: "$_id",
                  student: { $first: { $concat: ["$name", " ", "$surnames"] } },
                  hours: { $sum: "$enrolments.absences.hours" } } },
      { $sort: { hours: -1, _id: 1 } },
      { $limit: 5 }
    ])
    ```

    | _id | student | hours |
    |---|---|---|
    | 1 | Adrián Ferri Baeza | 8 |
    | 10 | Nerea Cerdá Tomás | 8 |
    | 9 | Martina Alemany Vidal | 7 |
    | 14 | Carla Valero Cerdá | 6 |
    | 7 | Valeria Quiles Marco | 5 |

4. **التسجيلات الراسبة حسب المجموعة.** اكتبه بنفسك. النتيجة: 1ASIR ‏3، 1DAM ‏7، 1DAW ‏5، 2DAM ‏8، 2DAW ‏4.

5. **الطلاب حسب اسم البرنامج باستخدام `$lookup`** على المجموعة `programmes`. النتيجة: DAM ‏13، DAW ‏11، ASIR ‏5.

6. **اكتب بلغة SQL ‏(Oracle)** استعلامات الخطوات من 2 إلى 5 وقارن: عدد الأسطر، والوضوح، وما يبدو لك أكثر طبيعية في كل حالة.

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تعطي خطوط التجميع الخمسة النتائج المعروضة، وتعطي استعلامات SQL النتائج نفسها.
- [ ] تستطيع أن تشرح لماذا يأتي `$match` في الخطوة 2 **بعد** `$unwind`.
- [ ] تشرح في الخطوة 3 لماذا يلزم `$sort` على `_id` إضافةً إلى `hours` (هناك تعادل في المركز الخامس).

> [!WARNING]
> تقرّب الدالة `$round` في MongoDB القيمَ الواقعة **تمامًا** في المنتصف إلى العدد **الزوجي** (*round half to even*): ‏`$round: [2.345, 2]` تعطي 2.34. أما `ROUND` في Oracle فتقرّب إلى الأعلى (2.35). لا توجد تعادلات من هذا النوع في بيانات EduGest، لكن ضع ذلك في حسبانك عند مقارنة التقارير.
{{% /comprobacion %}}

---

## التمرين 9.5 · النمذجة الوثائقية لكتالوج

{{< practica num="9.5" tipo="Autónoma" duracion="حصتان" nivel="3" ra="RA7: c, d" sgbd="MongoDB 8.0" entrega="مستند التصميم + سكربت بالمدقّق والبيانات والاستعلامات" >}}

#### الهدف

تصميم قاعدة بيانات وثائقية انطلاقًا من **أنماط الاستعلام**، مع تعليل ما يُضمَّن (embedded) وما يُشار إليه بمرجع (referenced).

#### السياق

يريد متجر إلكتروني لمعدّات الحاسوب نقل كتالوجه إلى MongoDB. المنتجات مختلفة جدًا بعضها عن بعض:

- الحواسيب المحمولة: المعالج، الذاكرة RAM، التخزين، الشاشة، الوزن.
- الفأرات: الاتصال (USB/Bluetooth)، ‏DPI، وهل هي لاسلكية.
- الشاشات: البوصات، الدقة، معدّل التحديث، الألواح.
- كلها تملك: المرجع، الاسم، العلامة التجارية، السعر، المخزون وفئة واحدة أو أكثر.
- يترك الزبائن **مراجعات** (تقييم من 1 إلى 5، نص، تاريخ). لبعض المنتجات آلاف منها.

الاستعلامات الأكثر تكرارًا:

1. صفحة المنتج مع خصائصه و**أحدث 5 مراجعات**.
2. قائمة حسب الفئة مع مرشّحات حسب السعر والعلامة التجارية.
3. متوسط تقييم كل منتج.

#### المهمة

1. صمّم المجموعات وبنية الوثائق. علّل كل قرار بالتضمين أو الإشارة بحسب الاستعلامات.
2. اشرح كيف تحصل على "متوسط التقييم" دون إعادة حسابه في كل استعلام (تلميح: نمط **الحقل المحسوب** الذي يُحدَّث مع كل مراجعة جديدة).
3. أنشئ المجموعة `products` مع **مدقّق** `$jsonSchema` يفرض الحقول المشتركة، و`price >= 0`، و`stock` عددًا صحيحًا غير سالب.
4. أدرج على الأقل **10 منتجات** من ثلاثة أنواع مختلفة و20 مراجعة.
5. اكتب الاستعلامات الثلاثة المتكرّرة وأنشئ الفهارس التي تسرّعها. تحقّق باستخدام `explain("executionStats")` من أنها تستخدم `IXSCAN`.
6. قارن بتصميم علائقي: كم جدولًا ستحتاج للخصائص المتغيّرة؟ (فكّر في نمط *كيان-سمة-قيمة* (entity-attribute-value) أو في جدول لكل نوع منتج.)

#### التحقق

{{% comprobacion %}}
- [ ] المراجعات **غير** مضمَّنة في المنتج بلا حدّ (مشكلة 16 MB)؛ على الأكثر آخر 5.
- [ ] يرفض المدقّق منتجًا بسعر سالب.
- [ ] تستخدم الاستعلامات الفهارس.

{{% details title="تلميح: نمط \"المجموعة الجزئية\" (subset)" %}}
خزّن كل المراجعات في مجموعة `reviews` (مع مرجع المنتج)، وضمِّن إضافةً إلى ذلك في المنتج مصفوفة `latestReviews` بأحدث 5 مراجعات. عند إضافة مراجعة: أدرجها في `reviews` وحدّث المنتج بـ `$push` + ‏`$each` + ‏`$sort` + ‏`$slice: 5`، و`$inc` لعدد المراجعات ومجموع التقييمات.
{{% /details %}}
{{% /comprobacion %}}

---

## التمرين 9.6 · نماذج أخرى: مفتاح-قيمة والرسوم البيانية

{{< practica num="9.6" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA7: a, b" sgbd="Redis/Valkey (Docker) · Neo4j (Docker أو Sandbox)" entrega="تقرير مع لقطات شاشة" >}}

#### الهدف

التجريب السريع لنوعين آخرين من قواعد البيانات NoSQL لتقييم نقاط قوتهما وحدودهما.

#### الجزء A · مفتاح-قيمة مع Valkey (متوافق مع Redis)

```bash
docker run -d --name valkey -p 6379:6379 valkey/valkey:8
docker exec -it valkey valkey-cli
```

```text
SET session:abc123 "student_id=1;role=ALUMNO"
EXPIRE session:abc123 1800        # expires in 30 minutes
TTL session:abc123
INCR visits:portal                # atomic counter
HSET student:1 name "Adrián" group "1DAM"
HGETALL student:1
KEYS student:*                    # only for testing! in production use SCAN
```

أجب: كيف تجد "جميع طلاب 1DAM"؟ ما الذي كان يجب أن تخزّنه لتتمكّن من ذلك؟

#### الجزء B · الرسوم البيانية مع Neo4j

أنشئ رسمًا بيانيًا صغيرًا لـ EduGest (5 طلاب، 3 وحدات، أستاذان) وحُلّ باستخدام Cypher:

```text
CREATE (a:Student {id:1, name:'Adrián'}), (b:Student {id:2, name:'Rubén'}),
       (db:Module {code:'0484'}), (pr:Module {code:'0485'}),
       (marta:Teacher {name:'Marta'}), (lucia:Teacher {name:'Lucía'}),
       (a)-[:ENROLLED_IN {mark:4.75}]->(db), (b)-[:ENROLLED_IN {mark:4.75}]->(db),
       (a)-[:ENROLLED_IN {mark:7.25}]->(pr),
       (marta)-[:TEACHES]->(db), (lucia)-[:TEACHES]->(pr);

MATCH (a:Student {name:'Adrián'})-[:ENROLLED_IN]->(m)<-[:TEACHES]-(t) RETURN m.code, t.name;
MATCH (a:Student)-[:ENROLLED_IN]->(m)<-[:ENROLLED_IN]-(c:Student) WHERE a.name = 'Adrián' RETURN DISTINCT c.name;
```

#### الخلاصة

أكمل جدولًا بالنماذج الأربعة (العلائقي، الوثائقي، مفتاح-قيمة والرسم البياني) واذكر لكل منها: البنية، واللغة، واستعلامًا يتفوّق فيه، واستعلامًا يواجه فيه صعوبة.

---

## التمرين 9.7 · تحدٍّ: علائقية أم NoSQL؟

{{< practica num="9.7" tipo="Reto" duracion="حصة واحدة + الدفاع" nivel="3" ra="RA7: a, b · RA1: b" sgbd="—" entrega="تقرير قرار (صفحة لكل حالة) + دفاع شفهي" >}}

#### المهمة

لكل حالة، أوصِ بالنموذج (أو بمزيج من النماذج) وعلّل توصيتك بحجج حول **بنية البيانات** و**الاستعلامات** و**الاتساق** و**قابلية التوسّع** و**التكلفة**. واذكر أيضًا ما الذي **ستخسره** مع البديل المرفوض.

1. **مكتب التسجيل الافتراضي للـ Conselleria** (السلطة التعليمية الإقليمية): تسجيلات جميع المدارس الثانوية في Comunitat Valenciana، مع سجلات العلامات الرسمية والشهادات.
2. **تطبيق ملاحظات تشاركي** للطلاب: لكل ملاحظة نص وصور ووسوم متغيّرة وتعليقات ونسخ.
3. **حسّاسات جودة الهواء** في كل صف من صفوف المدرسة: CO₂ ودرجة الحرارة والرطوبة كل 30 ثانية، يُستعلَم عنها بفترات زمنية.
4. **نظام توصية بالبرامج المهنية**: "الطلاب الذين درسوا ما درسته ولديهم اهتماماتك اختاروا...".
5. **سلّة التسوّق** في متجر التمرين 9.5.

#### التحقق

{{% comprobacion %}}
- [ ] لا تستند أي توصية إلى "إنه أحدث" أو "إنه أسرع" دون شرح السبب.
- [ ] تقترح حالة واحدة على الأقل **ثبات البيانات متعدد النماذج (polyglot persistence)** (نموذجان في الوقت نفسه) وتشرح كيف يُحافَظ على تزامنهما.
- [ ] تستخدم جدول القرار من النظري نقطةَ انطلاق، لا قاعدةً آلية.
{{% /comprobacion %}}

---

## مشروع EduGest · UD09: السجل الوثائقي للطالب

{{< practica num="EduGest-9" tipo="Proyecto" duracion="عمل عابر للوحدات (أسبوعان)" nivel="3" ra="RA7: a-e" sgbd="Oracle 26ai · MongoDB 8.0" entrega="edugest/10_nosql/ + docs/10-nosql.md" >}}

#### المهمة

1. **التصدير.** اكتب استعلام Oracle يولّد لكل طالب سجلّه بصيغة **JSON** باستخدام دوال SQL/JSON في Oracle ‏(`JSON_OBJECT`، ‏`JSON_ARRAYAGG`). صدّر النتيجة إلى ملف واستوردها إلى MongoDB ‏(Compass ← *Add data* ← *Import JSON*، أو `mongoimport`).

    ```sql
    SELECT JSON_OBJECT(
             '_id'           VALUE s.student_id,
             'studentNumber' VALUE s.student_number,
             'name'          VALUE s.name,
             'enrolments'    VALUE (
                 SELECT JSON_ARRAYAGG(JSON_OBJECT('academicYear' VALUE e.academic_year,
                                                  'module' VALUE mo.code,
                                                  'mark' VALUE e.final_mark ABSENT ON NULL))
                 FROM enrolment e JOIN module mo ON mo.module_id = e.module_id
                 WHERE e.student_id = s.student_id)
             ABSENT ON NULL RETURNING CLOB) AS student_record
    FROM student s;
    ```

2. **التحقق من الصحة.** أضف إلى المجموعة مدقّق `$jsonSchema` متّسقًا مع قيود Oracle (رقم طالب من 8 أرقام، علامة بين 0 و10، محاولة من 1 إلى 4).
3. **الاستعلامات.** أعد كتابة خمسة من تقاريرك في UD06 بلغة MongoDB وقارن النتائج.
4. **الفهارس.** أنشئ الفهارس اللازمة واعرض الخطط (`explain`).
5. **التقرير النهائي** (`10-nosql.md`): مزايا النموذج الوثائقي وعيوبه بالنسبة إلى EduGest، وأي أجزاء النظام يكون لها معنى في MongoDB وأيها يجب أن يبقى في Oracle، وكيف يُحافَظ على تزامنها.

#### التحقق

{{% comprobacion %}}
- [ ] تطابق سجلات الطلاب الـ 32 المستوردة بيانات Oracle.
- [ ] يرفض المدقّق علامة 11.
- [ ] تعطي الاستعلامات الخمسة النتائج نفسها في النظامين.
- [ ] يعلّل التقرير النهائي القرارات بمعايير تقنية.

> [!TIP]
> يتضمّن Oracle 23ai و26ai ميزة **JSON Relational Duality Views**، التي تتيح الاستعلام عن البيانات العلائقية وتعديلها **كما لو كانت وثائق JSON**، مع كل ضمانات السلامة في النموذج العلائقي. ابحث في هذه الميزة: إنها مثال جيد على أن الحدّ بين SQL وNoSQL يزداد ضبابيةً.
{{% /comprobacion %}}
