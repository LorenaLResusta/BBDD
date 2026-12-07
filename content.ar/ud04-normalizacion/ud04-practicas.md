---
title: "التطبيع - التمارين"
weight: 2
bookToc: true
math: true
---

# UD04 · التمارين

{{< ra "RA6:b,c,e,g,h" >}}

| التمرين | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 4.1 تطبيع فواتير ورشة سيارات | موجَّه | ●○○ | RA6.b وRA6.c وRA6.g |
| 4.2 الاعتماديات والانغلاقات والمفاتيح | موجَّه | ●●○ | RA6.e وRA6.g |
| 4.3 في أي صيغة طبيعية هي؟ | مستقل | ●●○ | RA6.g |
| 4.4 الحجوزات في فندق ريفي | مستقل | ●●○ | RA6.b وRA6.c وRA6.e وRA6.g |
| 4.5 BCNF والاعتماديات المفقودة | تحدٍّ | ●●● | RA6.g وRA6.h |
| 4.6 نطبّع أم نلغي التطبيع؟ | تحدٍّ | ●●● | RA6.g |
| مشروع EduGest · UD04 | مشروع | ●●○ | RA6.b وRA6.c وRA6.e وRA6.g وRA6.h |

---

## التمرين 4.1 · تطبيع فواتير ورشة سيارات

{{< practica num="4.1" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA6: b, c, g" sgbd="جدول بيانات أو ورق" entrega="مستند يتضمن كل خطوة من خطوات التطبيع" >}}

#### الهدف

اتّباع إجراء التطبيع الكامل على مستند حقيقي (فاتورة) حتى تحصل على مخطط في 3NF.

#### السياق

تحتفظ ورشة لإصلاح السيارات بفواتيرها في جدول بيانات. كل صف هو سطر فاتورة واحد:

| invoice_no | invoice_date | reg_plate | model | customer_id_card | customer_name | customer_phones | service_code | service | current_price | charged_price | quantity | mechanic | mechanic_speciality |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F-101 | 03/10/2026 | 1234-LMN | Seat Ibiza | 11111111H | Pedro Ruiz | 600100200 | S01 | Oil change | 45 | 40 | 1 | Ana | Engine |
| F-101 | 03/10/2026 | 1234-LMN | Seat Ibiza | 11111111H | Pedro Ruiz | 600100200 | S07 | Air filter | 18 | 18 | 1 | Ana | Engine |
| F-102 | 04/10/2026 | 5678-PQR | Kia Ceed | 22222222J | Laura Gil | 611200300, 966123456 | S01 | Oil change | 45 | 45 | 1 | Luis | Engine |
| F-102 | 04/10/2026 | 5678-PQR | Kia Ceed | 22222222J | Laura Gil | 611200300, 966123456 | S12 | Tyre | 80 | 75 | 4 | Marta | Wheels |

قواعد العمل (المؤكَّدة مع الورشة):

- كل فاتورة تقابل مركبة **واحدة** وعميلًا **واحدًا**، في تاريخ واحد.
- كل مركبة تعود لعميل واحد؛ ويمكن أن يملك العميل عدة مركبات.
- `current_price` هو سعر الخدمة في الكتالوج؛ و`charged_price` هو السعر المُحتسب في تلك الفاتورة (قد يوجد خصم).
- في الفاتورة، تظهر كل خدمة في سطر واحد وينفّذها ميكانيكي واحد. ولكل ميكانيكي تخصص واحد.

#### الإجراء

{{% steps %}}

1. **الاعتماديات الوظيفية.** انطلاقًا من القواعد، اكتب:
    - `invoice_no → invoice_date, reg_plate`
    - `reg_plate → model, customer_id_card`
    - `customer_id_card → customer_name` (وأرقام الهاتف، وهي متعددة القيم)
    - `service_code → service, current_price`
    - `invoice_no, service_code → charged_price, quantity, mechanic`
    - `mechanic → mechanic_speciality`

2. **المفتاح المرشّح.** `invoice_no` و`service_code` لا تظهران في الطرف الأيمن لأي اعتمادية. احسب $\{invoice\_no, service\_code\}^+$ وتحقّق من أنه يحتوي على جميع الصفات (باستثناء أرقام الهاتف، التي تُعالَج في 1NF).

3. **1NF.** انقل `customer_phones` إلى CUSTOMER_PHONE(<u>*customer_id_card*, phone</u>).

4. **2NF.** أزل الاعتماديات الجزئية على المفتاح (invoice_no, service_code):
    - INVOICE_2(<u>invoice_no</u>, invoice_date, reg_plate, model, customer_id_card, customer_name)
    - SERVICE(<u>service_code</u>, service, current_price)
    - INVOICE_LINE(<u>*invoice_no*, *service_code*</u>, charged_price, quantity, mechanic, mechanic_speciality)

5. **3NF.** أزل الاعتماديات المتعدّية:
    - في INVOICE_2: `invoice_no → reg_plate → model, customer_id_card → customer_name`.
    - في INVOICE_LINE: `(invoice_no, service_code) → mechanic → mechanic_speciality`.

6. **تحقّق** من أن الشذوذات التي ظهرت في البداية تختفي مع الجداول النهائية.

{{% /steps %}}

{{< solucion id="ud04-001" title="الحل: المخطط في 3NF" />}}

#### التحقق

{{% comprobacion %}}
- [ ] تحصل على 7 جداول، ولكل منها مفتاح أساسي.
- [ ] لا يحتوي أي جدول على `customer_name` و`invoice_no` معًا.
- [ ] يُحصل على عميل الفاتورة عبر المركبة (فاتورة ← مركبة ← عميل).
- [ ] تشرح لماذا يوجد `current_price` و`charged_price` في جدولين مختلفين.
{{% /comprobacion %}}

#### أخطاء شائعة

> [!WARNING]
> - تخزين `customer_id_card` أيضًا في INVOICE "كي لا نضطر إلى المرور عبر المركبة". ستكون تلك اعتمادية متعدّية: إذا تغيّر مالك المركبة، ستُظهر الفواتير القديمة بيانات متناقضة. انتبه: إذا كان العمل يتطلب الاحتفاظ بمن دفع كل فاتورة حتى عندما يتغيّر مالك السيارة، فهي **إذن** بيانات تخص الفاتورة. اسأل العميل.
> - حذف `charged_price` لاعتقادك أنه مكرّر مع `current_price`.

#### التوسّع

تحقّق في حلّك من أن التفكيك **دون فقدان**: لكل زوج من الجداول يُدمجان، اذكر الصفة المشتركة ولأي جدول هي مفتاح. وعندما تنهي UD06، اكتب `JOIN` الذي يعيد بناء الجدول الأصلي.

---

## التمرين 4.2 · الاعتماديات والانغلاقات والمفاتيح

{{< practica num="4.2" tipo="Guiada" duracion="حصة واحدة" nivel="2" ra="RA6: e, g" sgbd="ورق" entrega="ورقة التمارين" >}}

#### الهدف

إتقان حساب انغلاق الصفات لإيجاد جميع المفاتيح المرشّحة لعلاقة.

#### المهمة

لكل علاقة، احسب المفاتيح المرشّحة مع إظهار الانغلاقات التي حسبتها. ثم اذكر أعلى صيغة طبيعية تحققها.

| # | العلاقة | الاعتماديات |
|---|---|---|
| a | R(A, B, C, D) | A → B, B → C, C → D |
| b | R(A, B, C, D) | AB → C, C → D, D → A |
| c | R(A, B, C, D, E) | A → BC, CD → E, B → D, E → A |
| d | COURSE(course_code, room, time_slot, teacher) | course_code → teacher; room, time_slot → course_code; teacher, time_slot → room |

{{< solucion id="ud04-002" title="الحلول" />}}

---

## التمرين 4.3 · في أي صيغة طبيعية هي؟

{{< practica num="4.3" tipo="Autónoma" duracion="حصة واحدة" nivel="2" ra="RA6: g" sgbd="ورق" entrega="جدول بالإجابات المبرَّرة" >}}

#### المهمة

اذكر أعلى صيغة طبيعية لكل علاقة (المفتاح الأساسي مسطَّر تحته)، وإن لم تكن في 3NF فطبّعها.

1. STUDENT(<u>student_number</u>, name, languages) حيث `languages` = "English, French".
2. LOAN(<u>isbn, member_no, loan_date</u>, title, member_name, return_date).
3. EMPLOYEE(<u>emp_id</u>, name, postcode, town)، مع `postcode → town`.
4. FLIGHT(<u>flight_no, flight_date</u>, aircraft, aircraft_seats, pilot)، مع `aircraft → aircraft_seats`.
5. PRODUCT(<u>product_id</u>, name, price, vat)، حيث تعتمد كلها فقط على `product_id`.
6. MARK(<u>student_id, module_id, assessment</u>, mark, module_name).

#### التحقق

{{% comprobacion %}}
- [ ] العلاقة 1 ليست في 1NF.
- [ ] العلاقتان 2 و6 في 1NF (اعتماديات جزئية).
- [ ] العلاقتان 3 و4 في 2NF (اعتماديات متعدّية).
- [ ] العلاقة 5 في BCNF.

{{% details title="تلميح للعلاقة 4" %}}
المفتاح مركّب (flight_no, flight_date). `aircraft` تعتمد على المفتاح كله (رقم الرحلة نفسه قد يستخدم طائرات مختلفة في أيام مختلفة)، لكن `aircraft_seats` تعتمد على `aircraft`، وهي ليست مفتاحًا: اعتمادية متعدّية.
{{% /details %}}
{{% /comprobacion %}}

---

## التمرين 4.4 · الحجوزات في فندق ريفي

{{< practica num="4.4" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA6: b, c, e, g" sgbd="ورق أو Data Modeler" entrega="تقرير تطبيع كامل" >}}

#### السياق

يدير فندق ريفي حجوزاته بهذه الاستمارة الورقية، التي نُسخت إلى جدول بيانات:

| booking_code | booking_date | guest_id_card | guest_name | email | room_no | room_type | type_night_price | check_in | check_out | extras | extras_amount |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R1 | 01/09 | 33333333P | Elena Sanz | elena@mail.es | 3 | Double | 85 | 10/10 | 12/10 | Breakfast, Parking | 30 |
| R1 | 01/09 | 33333333P | Elena Sanz | elena@mail.es | 4 | Double | 85 | 10/10 | 12/10 | Breakfast | 20 |
| R2 | 05/09 | 44444444A | Iván Mora | ivan@mail.es | 1 | Suite | 140 | 15/10 | 16/10 | | 0 |

يمكن أن يتضمن الحجز عدة غرف، لكل منها إضافاتها الخاصة. ويعتمد سعر الليلة على نوع الغرفة. ولكل إضافة سعر ثابت لكل ليلة.

#### المهمة

1. اسرد الشذوذات التي تلاحظها.
2. اكتب الاعتماديات الوظيفية وبرّر غير البديهية منها.
3. حدّد المفتاح المرشّح.
4. طبّع حتى 3NF، مع إظهار نتيجة كل صيغة طبيعية.
5. قرّر ماذا تفعل بـ `extras_amount`: هل هي صفة مشتقة؟ هل يجب تخزينها؟
6. اكتب قيدين على الأقل غير مُلتقَطين (مثلًا، أن الغرفة لا يمكن أن يكون لها حجزان متداخلان).

#### التحقق

{{% comprobacion %}}
- [ ] تُعامَل `extras` كصفة متعددة القيم في 1NF وتنتهي في جدول بمفتاحه الخاص.
- [ ] يرتبط سعر الليلة بـ **نوع** الغرفة، لا بالحجز.
- [ ] يضم المخطط النهائي بين 6 و8 جداول، وكلها في 3NF.
{{% /comprobacion %}}

---

## التمرين 4.5 · BCNF والاعتماديات المفقودة

{{< practica num="4.5" tipo="Reto" duracion="حصة واحدة" nivel="3" ra="RA6: g, h" sgbd="ورق" entrega="تحليل معلَّل" >}}

#### السياق

في مدرسة لتعليم القيادة، يدرّس كل **مدرّب** في فرع **واحد فقط**. ويُعيَّن للطالب، في كل فرع يرتاده، مدرّب **واحد**.

LESSON(student, branch, instructor) مع `student, branch → instructor` و`instructor → branch`.

#### المهمة

1. احسب المفاتيح المرشّحة.
2. بيّن أن العلاقة في 3NF وليست في BCNF.
3. فكّكها إلى BCNF وتحقّق من أن التفكيك دون فقدان.
4. أي اعتمادية تُفقد؟ اكتب مثالًا لبيانات تخرقها وتقبلها الجداول الجديدة.
5. أوصِ بحل لمدرسة القيادة واشرح كيف ستضمن القاعدة المفقودة (استبق ما ستفعله في UD08).

{{% details title="تلميح" %}}
المفتاحان هما (student, branch) و(student, instructor). والتفكيك إلى BCNF هو INSTRUCTOR_BRANCH(<u>instructor</u>, branch) وSTUDENT_INSTRUCTOR(<u>student, instructor</u>). جرّب أن تعيّن للطالب نفسه مدرّبَين من الفرع نفسه.
{{% /details %}}

---

## التمرين 4.6 · نطبّع أم نلغي التطبيع؟

{{< practica num="4.6" tipo="Reto" duracion="حصة واحدة" nivel="3" ra="RA6: g" sgbd="مستند" entrega="تقرير قرار (صفحة واحدة لكل حالة)" >}}

#### المهمة

لكل اقتراح من زميل، قرّر هل تقبله أم ترفضه أم تقبله بشروط. وبرّر القرار بحجج تتعلق بالسلامة والأداء والصيانة.

1. "لنخزّن `programme_name` في كل صف من ENROLMENT كي لا تحتاج تقارير أمانة المدرسة إلى ثلاث عمليات JOIN."
2. "لنضف `num_students` إلى جدول STUDENT_GROUP، لأن لوحة متابعة رئيس الدراسات تستعلم عنها في كل مرة تُفتح."
3. "في جدول طلبيات المتجر الإلكتروني، لنخزّن عنوان التوصيل كاملًا، رغم أنه موجود أصلًا في CUSTOMER."
4. "للوحة متابعة الإدارة، لننشئ جدولًا بصف واحد لكل برنامج وسنة دراسية في البرنامج وعام دراسي، مع متوسط الدرجات وعدد الناجحين، يُعاد حسابه كل ليلة."

#### التحقق

{{% comprobacion %}}
- [ ] تُحدَّد الحالة 3 على أنها بيانات **تاريخية** (قد يتغيّر العنوان بعد الطلبية).
- [ ] تُربط الحالة 4 بأنظمة OLAP من UD01.
- [ ] عندما تقبل تكرارًا، تشرح **كيف** يُحافَظ على تزامنه.
{{% /comprobacion %}}

---

## مشروع EduGest · UD04: تقرير التطبيع

{{< practica num="EduGest-4" tipo="Proyecto" duracion="عمل مستعرض (أسبوع واحد)" nivel="2" ra="RA6: b, c, e, g, h" sgbd="مستند Markdown" entrega="edugest/docs/04-normalisation.md" >}}

#### المهمة

1. **ترحيل الجدول القديم.** طبّع جدول ENROLMENT_SHEET من [النظري](/ud04-normalizacion/ud04-teoria) بعد إضافة هذه الأعمدة: `tutor_email` و`tutor_department` و`total_absences`. واشرح كيف تندمج النتيجة في نموذج EduGest الخاص بك.
2. **التحقق من مخططك.** لكل جدول في نموذجك العلائقي (EduGest-3)، اكتب اعتمادياته الوظيفية وبرّر أنه في 3NF (أو في BCNF).
3. **المقارنة مع الحل المرجعي.** يمكنك الآن الاطلاع على [النموذج المرجعي](/guia/proyecto-edugest). اكتب جدولًا بالاختلافات، وقل لكل منها هل كان قرارك صالحًا أيضًا أم أنك تصحّحه.
4. **فهرس القيود المحدَّث** بالقيود التي ظهرت أثناء التطبيع.

#### التحقق

{{% comprobacion %}}
- [ ] تُحدَّد `total_absences` على أنها صفة **مشتقة**، وتبرّر هل تُخزَّن أم تُحسب.
- [ ] لا يحتوي أي جدول في المخطط النهائي على اعتماديات جزئية أو متعدّية.
- [ ] الاختلافات مع المرجع معلَّلة، لا مجرد مسرودة.

> [!TIP]
> ابتداءً من UD05 سيعمل الصف كله بالمخطط المرجعي كي تتطابق نتائج الاستعلامات. وإذا كان تصميمك مختلفًا لكنه صحيح، فاذكر ذلك في توثيقك: فالقدرة على تبرير البدائل هي بالضبط ما يقيّمه RA6.
{{% /comprobacion %}}
