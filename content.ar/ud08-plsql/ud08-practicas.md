---
title: "البرمجة بلغة PL/SQL - التمارين"
weight: 2
bookToc: true
---

# UD08 · التمارين

{{< ra "RA5:a,b,c,d,e,f,g,h,i,j" "RA4:d,h" "RA6:h" >}}

| التمرين | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 8.1 الكتل الأولى: بطاقة طالب | موجَّه | ●○○ | RA5.b وRA5.c وRA5.e وRA5.g |
| 8.2 مكتبة دوال EduGest | موجَّه | ●●○ | RA5.e وRA5.f |
| 8.3 إجراء التسجيل مع الاستثناءات | موجَّه | ●●○ | RA5.f وRA5.g وRA5.j |
| 8.4 المؤشرات: كشوف العلامات والتقارير | مستقل | ●●○ | RA5.g وRA5.i |
| 8.5 مشغّلات السلامة والتدقيق | موجَّه | ●●● | RA5.h وRA6.h وRA4.h |
| 8.6 تحدٍّ: الجدول المتحوِّل | تحدٍّ | ●●● | RA5.h وRA5.i |
| 8.7 المهام المجدولة | موجَّه | ●●○ | RA5.a وRA5.d وRA5.h |
| 8.8 تحدٍّ: حزمة شؤون الطلاب | تحدٍّ | ●●● | RA5.d وRA5.f وRA5.j وRA4.d |
| مشروع EduGest · UD08 | مشروع | ●●● | كامل RA5 وRA6.h |

> [!IMPORTANT]
> - اعمل بالمستخدم `EDUGEST` على البيانات الأصلية (السكربتان 01 و02).
> - فعّل المخرجات في كل جلسة: `SET SERVEROUTPUT ON` (وفي SQL Developer أيضًا *View → Dbms Output* وزر **+** الخاص بالاتصال).
> - احفظ **كل** برنامج فرعي في ملف `.sql` مستقل ينتهي بـ `/`. بذلك يمكنك إعادة ترجمته وإبقاؤه تحت التحكم في الإصدارات.

---

## التمرين 8.1 · الكتل الأولى: بطاقة طالب

{{< practica num="8.1" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA5: b, c, e, g" sgbd="Oracle 26ai · SQL Developer وSQLcl" entrega="p9_1.sql + المخرجات" >}}

#### الهدف

كتابة كتل مجهولة (anonymous blocks) وتشغيلها، مع متغيرات واستعلامات `SELECT INTO` ودوال نظام الإدارة وبنى التحكم.

#### الإجراء

{{% steps %}}

1. **كتلة دنيا ومتغيرات النظام:**

    ```sql
    SET SERVEROUTPUT ON
    BEGIN
        DBMS_OUTPUT.PUT_LINE('User: ' || USER);
        DBMS_OUTPUT.PUT_LINE('Date: ' || TO_CHAR(SYSDATE, 'DD/MM/YYYY HH24:MI'));
        DBMS_OUTPUT.PUT_LINE('Client host: ' || SYS_CONTEXT('USERENV', 'HOST'));
    END;
    /
    ```

2. **بيانات طالب** باستخدام `%ROWTYPE` ومتغير استبدال (substitution variable):

    ```sql
    DECLARE
        r_student  student%ROWTYPE;
        v_age      NUMBER;
    BEGIN
        SELECT * INTO r_student FROM student WHERE student_id = &student_id;
        v_age := TRUNC(MONTHS_BETWEEN(DATE '2026-10-06', r_student.birth_date) / 12);

        DBMS_OUTPUT.PUT_LINE('RECORD ' || r_student.student_number);
        DBMS_OUTPUT.PUT_LINE(RPAD('-', 40, '-'));
        DBMS_OUTPUT.PUT_LINE('Student:  ' || r_student.surnames || ', ' || r_student.name);
        DBMS_OUTPUT.PUT_LINE('Group:    ' || NVL(r_student.group_code, 'no group'));
        DBMS_OUTPUT.PUT_LINE('Age:      ' || v_age || ' years');
    END;
    /
    ```

    سيطلب SQLcl ‏`Enter value for student_id:`. اكتب **20**.

3. **أضف إحصاءات** باستخدام `SELECT INTO` لدوال تجميعية وشرط:

    ```sql
        -- (inside the previous block; declare v_average NUMBER and v_hours NUMBER)
        SELECT ROUND(AVG(final_mark), 2) INTO v_average
        FROM   enrolment WHERE student_id = r_student.student_id;

        SELECT NVL(SUM(a.hours), 0) INTO v_hours
        FROM   absence a JOIN enrolment e ON e.enrolment_id = a.enrolment_id
        WHERE  e.student_id = r_student.student_id;

        DBMS_OUTPUT.PUT_LINE('Average:  ' || NVL(TO_CHAR(v_average), 'no marks'));
        DBMS_OUTPUT.PUT_LINE('Absences: ' || v_hours || ' hours');

        IF v_hours >= 10 THEN
            DBMS_OUTPUT.PUT_LINE('WARNING: risk of losing continuous assessment');
        ELSIF v_hours > 0 THEN
            DBMS_OUTPUT.PUT_LINE('Has recorded absences');
        ELSE
            DBMS_OUTPUT.PUT_LINE('No absences');
        END IF;
    ```

4. **شغّل السكربت من SQLcl** باستخدام `@p9_1.sql` وقارنه بتشغيله في SQL Developer.

{{% /steps %}}

#### التحقق

للطالب 20 يجب أن تكون المخرجات:

```text
RECORD 10450740
----------------------------------------
Student:  Sala Brotons, Mateo
Group:    2DAW
Age:      23 years
Average:  7.13
Absences: 5 hours
Has recorded absences
```

- [ ] مع الطالب 30 (بلا مجموعة وبلا تسجيلات) تعرض الكتلة "no group" و"no marks" و"No absences".
- [ ] مع الطالب 999 تحصل على `ORA-01403: no data found`. أضف قسم `EXCEPTION` يعرض "Student 999 does not exist".

#### أخطاء شائعة

| العَرَض | السبب |
|---|---|
| تنتهي الكتلة دون أن تعرض شيئًا | ينقص `SET SERVEROUTPUT ON` أو لوحة Dbms Output غير مفعّلة |
| يبقى SQLcl منتظرًا ويعرض رقم سطر | ينقص `/` الختامي |
| `PLS-00103: Encountered the symbol ...` | خطأ نحوي: غالبًا `;` منسية أو `END IF` غير مغلقة |

---

## التمرين 8.2 · مكتبة دوال EduGest

{{< practica num="8.2" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA5: e, f" sgbd="Oracle 26ai" entrega="functions/*.sql + الاختبارات" >}}

#### الهدف

إنشاء دوال مُعرَّفة من المستخدم (user-defined functions) قابلة لإعادة الاستخدام، واستعمالها في PL/SQL وفي استعلامات SQL على حدٍّ سواء.

#### الإجراء

أنشئ الدوال التالية (الدالتان الأوليان موجودتان في [النظري](/ud08-plsql/ud08-teoria)، القسم 8):

| الدالة | المعاملات | تُرجع |
|---|---|---|
| `fn_grade` | العلامة | `'NC'`، `'Insuficiente'`... `'Sobresaliente'` (أسماء التقديرات بالإسبانية) |
| `fn_age` | تاريخ الميلاد، تاريخ مرجعي (`SYSDATE` افتراضيًا) | العمر بالسنوات المكتملة |
| `fn_student_average` | معرّف الطالب، العام الدراسي (`'2025-26'` افتراضيًا) | متوسط العلامات بمنزلتين عشريتين، أو `NULL` إن لم تكن للطالب علامات |
| `fn_absence_hours` | معرّف الطالب، المبرَّرة فقط أم لا (`'S'`/`'N'`، و`'N'` افتراضيًا) | مجموع ساعات الغياب (0 إن لم توجد) |
| `fn_full_name` | معرّف الطالب | `'Surnames, Name'`، أو `NULL` إن لم يكن الطالب موجودًا (دون إطلاق خطأ) |

{{< solucion id="ud09-001" title="حل fn_student_average وfn_full_name" />}}

#### التحقق

شغّل هذا الاستعلام. يجب أن تتطابق النتيجة:

```sql
SELECT student_id, fn_full_name(student_id) AS student,
       fn_student_average(student_id) AS average,
       fn_grade(fn_student_average(student_id)) AS grade,
       fn_absence_hours(student_id, 'N') + fn_absence_hours(student_id, 'S') AS absence_hours
FROM   student
WHERE  group_code = '2DAW'
ORDER  BY student_id;
```

| STUDENT_ID | STUDENT | AVERAGE | GRADE | ABSENCE_HOURS |
|---|---|---|---|---|
| 20 | Sala Brotons, Mateo | 7.13 | Notable | 5 |
| 21 | Carbonell Soriano, Elena | 5.44 | Suficiente | 1 |
| 22 | Planelles Marco, Sofía | 5.56 | Suficiente | 4 |
| 23 | Amorós Guillem, Sara | 5.42 | Suficiente | 3 |
| 24 | Verdú Castelló, Nicolás | 6 | Bien | 0 |

- [ ] ‏`SELECT fn_full_name(999) FROM dual;` تُرجع `NULL` دون خطأ.
- [ ] ‏`SELECT fn_student_average(30) FROM dual;` تُرجع `NULL` (طالب بلا تسجيلات).
- [ ] ‏`SELECT object_name, status FROM user_objects WHERE object_type = 'FUNCTION';` تعرض الدوال الخمس بحالة `VALID`.

#### توسعة

ماذا يحدث إذا حاولت أن تستخدم في `SELECT` دالةً تنفّذ `INSERT`؟ جرّب ذلك ودوّن الخطأ (`ORA-14551`). لماذا يمنعه Oracle؟

---

## التمرين 8.3 · إجراء التسجيل مع الاستثناءات

{{< practica num="8.3" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA5: f, g, j" sgbd="Oracle 26ai" entrega="pr_enrol.sql + مجموعة الاختبارات" >}}

#### الهدف

تنفيذ إجراء مخزَّن (stored procedure) يتحقق من قواعد العمل ويبلّغ عن الأخطاء بطريقة مضبوطة.

#### الإجراء

{{% steps %}}

1. **أنشئ `pr_enrol`** تمامًا كما يظهر في [النظري](/ud08-plsql/ud08-teoria) (القسم 10.5).

2. **شغّل مجموعة الاختبارات.** يعرض كل اختبار النتيجة المتوقعة:

    | # | الاستدعاء | النتيجة المتوقعة |
    |---|---|---|
    | P1 | `pr_enrol(1, 2, '2026-27')` | صحيح. المحاولة 2 |
    | P2 | الاستدعاء نفسه مرة أخرى | `ORA-20013`: مسجَّل مسبقًا |
    | P3 | `pr_enrol(1, 12, '2026-27')` | `ORA-20010`: الوحدة تنتمي إلى DAW |
    | P4 | `pr_enrol(30, 2, '2026-27')` | `ORA-20012`: طالب بلا مجموعة |
    | P5 | `pr_enrol(999, 2, '2026-27')` | `ORA-20012` |
    | P6 | `pr_enrol(1, 999, '2026-27')` | `ORA-20012` |
    | P7 | `pr_enrol(1, 3, '2026/27')` | `ORA-02290` (`CK_ENROLMENT_YEAR`): يكتشفه القيد، لا الإجراء |
    | P8 | تسجيل الطالب 1 في الوحدة 4 في الأعوام `'2026-27'` و`'2027-28'` و`'2028-29'` و`'2029-30'` | الثلاثة الأولى تُنشئ المحاولات 2 و3 و4؛ والرابع (المحاولة 5) يعطي `ORA-20011` |

3. **تحقّق من الحالة** بعد الاختبارات:

    ```sql
    SELECT module_id, academic_year, attempt FROM enrolment
    WHERE  student_id = 1 AND academic_year <> '2025-26'
    ORDER  BY module_id, academic_year;
    ROLLBACK;
    ```

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تعطي الاختبارات الثمانية النتيجة المتوقعة.
- [ ] بعد الاختبارات وقبل `ROLLBACK` توجد 4 تسجيلات جديدة للطالب 1: الوحدة 2 (المحاولة 2) والوحدة 4 (المحاولات 2 و3 و4).
- [ ] تستطيع أن تشرح لماذا لا ينفّذ الإجراء `COMMIT`.

{{% details title="لماذا يفشل P8 في الاستدعاء الرابع؟" %}}
كان للطالب 1 أصلًا تسجيل في الوحدة 4 في 2025-26 (المحاولة 1). يحسب الإجراء المحاولة على أنها `MAX(attempt) + 1`، لذا تُنشئ استدعاءات 2026-27 و2027-28 و2028-29 المحاولات 2 و3 و4. ولا يُسمح بمحاولة خامسة.
{{% /details %}}
{{% /comprobacion %}}

#### توسعة

أضف معاملًا `p_force BOOLEAN DEFAULT FALSE` يسمح بتجاوز قاعدة البرنامج الدراسي (تسجيل مأذون به من رئيس الدراسات). هل يمكن استدعاء هذا الإجراء من SQL\*Plus مع `BOOLEAN`؟ وماذا عن Oracle 23ai؟

---

## التمرين 8.4 · المؤشرات: كشوف العلامات والتقارير

{{< practica num="8.4" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA5: g, i" sgbd="Oracle 26ai" entrega="pr_report_card.sql + pr_absence_alert.sql + المخرجات" >}}

#### المهمة

**1. كشف العلامات.** أنشئ `pr_report_card(p_student_id)` الذي يعرض كشف علامات طالب باستخدام **مؤشر صريح (explicit cursor)** على تسجيلاته. للطالب 20 يجب أن تكون المخرجات:

```text
REPORT CARD · Academic year 2025-26
Student: Sala Brotons, Mateo (2DAW)
-------------------------------------------------------------
0612 Desarrollo web en entorno cliente              6.50  Bien
0613 Desarrollo web en entorno servidor             5.25  Suficiente
0614 Despliegue de aplicaciones web                 7.50  Notable
0615 Diseño de interfaces web                       9.25  Sobresaliente
-------------------------------------------------------------
Modules: 4 · Passed: 4 · Average: 7.13
```

تلميحات: ‏`RPAD(name, 45)` يحاذي الأعمدة؛ و`TO_CHAR(mark, '90.00')` ينسّق العلامة؛ استخدم `fn_grade` و`fn_student_average` من التمرين 8.2؛ واحسب الوحدات الناجحة داخل الحلقة.

**2. كشوف علامات مجموعة.** أنشئ `pr_group_report_cards(p_group_code)` الذي يمرّ على طلاب المجموعة بحلقة **`FOR` على مؤشر** ويستدعي `pr_report_card` لكل واحد منهم.

**3. تنبيه الغياب.** أنشئ `pr_absence_alert(p_threshold NUMBER DEFAULT 4)` الذي يعرض، باستخدام **مؤشر بمعاملات**، الطلاب الذين تساوي ساعات غيابهم **غير المبرَّرة** العتبةَ أو تزيد عليها، وينتهي بذكر عدد الطلاب الذين وجدهم.

#### التحقق

{{% comprobacion %}}
- [ ] ‏`EXEC pr_absence_alert(5);` يجد طالبتين: Martina Alemany Vidal ‏(6) وValeria Quiles Marco ‏(5).
- [ ] ‏`EXEC pr_absence_alert;` (العتبة الافتراضية 4) يجد 5 طلاب.
- [ ] ‏`EXEC pr_group_report_cards('2ASIR');` لا يعطي خطأ ويُظهر أن المجموعة بلا طلاب.
- [ ] يُغلق المؤشر الصريح أيضًا إذا وقع خطأ (قسم `EXCEPTION` يتحقق من `%ISOPEN`).
{{% /comprobacion %}}

---

## التمرين 8.5 · مشغّلات السلامة والتدقيق

{{< practica num="8.5" tipo="Guiada" duracion="3 حصص" nivel="3" ra="RA5: h · RA6: h · RA4: h" sgbd="Oracle 26ai" entrega="triggers/*.sql + مصفوفة الاختبارات" >}}

#### الهدف

استخدام المشغّلات (triggers) لتنفيذ تدقيق التغييرات وقيود EduGest التي تعذّر التصريح بها في النموذج المنطقي (كتالوج UD03).

#### الإجراء

{{% steps %}}

1. **تدقيق العلامات.** أنشئ الجدول `MARK_AUDIT` والمشغّل `trg_mark_audit` من [النظري](/ud08-plsql/ud08-teoria) (القسم 11.2). وسّعه ليسجّل أيضًا **عنوان IP** للجلسة (`SYS_CONTEXT('USERENV', 'IP_ADDRESS')`) و**نوع العملية** (`'U'` لتغييرات العلامات؛ أضف الحدث `DELETE` وسجّل `'D'`).

2. **R1 · رئيس القسم ينتمي إلى القسم** (طرفا القاعدة كلاهما):

    - ‏`trg_department_head` على `DEPARTMENT` (النظري، القسم 11.3).
    - ‏`trg_teacher_change_dept` على `TEACHER`: يمنع نقل أستاذ هو رئيس قسمه الحالي إلى قسم آخر.

    ```sql
    CREATE OR REPLACE TRIGGER trg_teacher_change_dept
    BEFORE UPDATE OF department_id ON teacher
    FOR EACH ROW
    WHEN (NEW.department_id <> OLD.department_id)
    DECLARE
        v_n NUMBER;
    BEGIN
        SELECT COUNT(*) INTO v_n FROM department
        WHERE  head_id = :OLD.teacher_id AND department_id = :OLD.department_id;
        IF v_n > 0 THEN
            RAISE_APPLICATION_ERROR(-20021,
                'Teacher ' || :OLD.teacher_id || ' is head of their department: assign another head first');
        END IF;
    END;
    /
    ```

3. **R3 · لا غياب قبل تاريخ التسجيل.** اكتب `trg_absence_date` ‏(`BEFORE INSERT OR UPDATE OF absence_date ON absence`) الذي يبحث عن `enrolment_date` ويرفض الغياب بالرمز `-20022` إذا كان سابقًا له.

4. **توحيد البيانات (normalisation).** أنشئ `trg_student_normalise` (النظري، القسم 11.4).

5. **شغّل مصفوفة الاختبارات** ودوّن النتيجة:

    | # | الجملة | النتيجة المتوقعة |
    |---|---|---|
    | T1 | `UPDATE enrolment SET final_mark = 6 WHERE enrolment_id = 10002;` | صف واحد؛ سجل واحد في `MARK_AUDIT` ‏(4.75 → 6) |
    | T2 | `UPDATE enrolment SET final_mark = 6 WHERE enrolment_id = 10002;` (مرة أخرى) | صف واحد؛ **لا** سجل جديد (القيمة لا تتغيّر) |
    | T3 | `UPDATE department SET head_id = 111 WHERE department_id = 1;` | `ORA-20020` |
    | T4 | `UPDATE department SET head_id = 102 WHERE department_id = 1;` | صحيح |
    | T5 | `UPDATE teacher SET department_id = 2 WHERE teacher_id = 102;` | `ORA-20021` (بعد T4 صار 102 رئيسًا) |
    | T6 | `UPDATE teacher SET department_id = 2 WHERE teacher_id = 108;` | صحيح (108 ليس رئيسًا) |
    | T7 | `INSERT INTO absence (enrolment_id, absence_date, hours) VALUES (10001, DATE '2025-08-01', 2);` | `ORA-20022` |
    | T8 | `INSERT INTO student (student_number, name, surnames, birth_date, email) VALUES ('10459999', '  marina ', 'lópez ortega', DATE '2007-01-01', ' Marina@Mail.COM ');` | يُخزَّن بالشكل "Marina" و"López Ortega" و"marina@mail.com" |
    | T9 | `UPDATE enrolment SET final_mark = final_mark WHERE student_id = 2;` | 5 صفوف؛ لا سجل تدقيق |

6. أنهِ بـ `ROLLBACK` وتحقّق من أن التدقيق قد أُلغي أيضًا. لماذا؟ كيف تحتفظ بسجل التدقيق حتى لو أُلغيت المعاملة؟ (تلميح: `PRAGMA AUTONOMOUS_TRANSACTION`.)

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تتطابق المصفوفة كلها مع النتائج المتوقعة.
- [ ] ‏`SELECT trigger_name, status FROM user_triggers;` تعرض جميع المشغّلات بحالة `ENABLED`.
- [ ] لكل مشغّل تعليق يذكر قيد الكتالوج (R1، R3...) الذي ينفّذه.

> [!WARNING]
> إذا ظهرت لك أخطاء `ORA-200xx` عند إعادة تحميل البيانات بالسكربت 02، فمشغّلاتك ترفض بعض بيانات المثال أو ترتيب التحميل. عطّلها قبل التحميل المجمَّع (`ALTER TABLE ... DISABLE ALL TRIGGERS`) وفعّلها بعده… ثم **تحقّق** من البيانات باستعلام.
{{% /comprobacion %}}

---

## التمرين 8.6 · تحدٍّ: الجدول المتحوِّل

{{< practica num="8.6" tipo="Reto" duracion="حصتان" nivel="3" ra="RA5: h, i" sgbd="Oracle 26ai" entrega="trg_teaches_max_hours.sql + الاختبارات + الشرح" >}}

#### المهمة

عليك تنفيذ القيد R4: "لا يجوز أن يتجاوز الأستاذ 20 ساعة تدريس أسبوعيًا في العام الدراسي".

1. اكتب أولًا مشغّلًا على مستوى **الصف** `AFTER INSERT OR UPDATE ON teaches FOR EACH ROW` يجمع ساعات الأستاذ في `TEACHES`. شغّل `UPDATE teaches SET weekly_hours = weekly_hours + 1 WHERE teacher_id = 102;` ودوّن الخطأ.
2. اشرح لماذا يقع `ORA-04091`.
3. استبدله **بمشغّل مركّب (compound trigger)** يعمل مع **أي** عام دراسي: خزّن الأزواج المعدَّلة (الأستاذ، العام الدراسي) في مجموعة (collection) وتحقّق منها في `AFTER STATEMENT`.
4. الاختبارات:
    - ‏`UPDATE teaches SET weekly_hours = weekly_hours + 1 WHERE teacher_id = 102;` ← صحيح (ينتقل Javier من 16 إلى 20 ساعة).
    - كرّر الجملة ← `ORA-20030` ‏(24 ساعة: تضيف الجملة ساعة واحدة إلى كل واحد من تكليفاته الأربعة).
    - ‏`INSERT` لتكليف من 6 ساعات لـ Marta ‏(101، 15 ساعة) في العام الدراسي 2026-27 ← صحيح (إنه عام مختلف).
5. ماذا يحدث مع جلستين تضيفان في الوقت نفسه ساعات للأستاذ نفسه دون تأكيد (commit)؟ هل يضمن المشغّل القاعدة في هذه الحالة؟ اربط ذلك بالوحدة UD07 واقترح حلًا.

{{% details title="تلميح للسؤال 5" %}}
لا ترى كل جلسة إلا تغييراتها غير المؤكَّدة (اتساق القراءة). يمكن للجلستين كلتيهما أن تصلا إلى 19 ساعة وتؤكّدا، فيصبح المجموع 22. أحد الحلول هو تسلسل التغييرات لكل أستاذ بقفل صفّه في `TEACHER` باستخدام `SELECT ... FOR UPDATE` داخل المشغّل، قبل جمع الساعات.
{{% /details %}}

---

## التمرين 8.7 · المهام المجدولة

{{< practica num="8.7" tipo="Guiada" duracion="حصة واحدة" nivel="2" ra="RA5: a, d, h" sgbd="Oracle 26ai · DBMS_SCHEDULER" entrega="jobs.sql + لقطة شاشة لسجل التشغيل" >}}

#### الهدف

أتمتة المهام الدورية في الخادم والتحقق من أنها تعمل.

#### الإجراء

{{% steps %}}

1. أنشئ الجدول `GROUP_SUMMARY` والإجراء `pr_recalculate_summary` من [النظري](/ud08-plsql/ud08-teoria) (القسم 12).
2. أنشئ جدولًا `JOB_LOG(logged_at TIMESTAMP, job_name VARCHAR2(50), message VARCHAR2(200))` وعدّل الإجراء ليكتب صفًا عند انتهائه، مع عدد المجموعات المعالَجة.
3. أنشئ المهمة `JOB_SUMMARY_TEST` لتعمل **كل دقيقة** (`FREQ=MINUTELY; INTERVAL=1`).
4. انتظر ثلاث دقائق وتحقّق:

    ```sql
    SELECT * FROM job_log ORDER BY logged_at;
    SELECT log_date, status FROM user_scheduler_job_run_details
    WHERE  job_name = 'JOB_SUMMARY_TEST' ORDER BY log_date;
    ```

5. تسبّب في خطأ (مثلًا، أعد تسمية الجدول `GROUP_SUMMARY`) وانظر إلى الحالة `FAILED` ورمز الخطأ في السجل. أعِد الجدول.
6. غيّر الجدولة إلى "من الاثنين إلى الجمعة الساعة 7:30" باستخدام `DBMS_SCHEDULER.SET_ATTRIBUTE` وعطّل المهمة.

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] في `JOB_LOG` صف لكل دقيقة ما دامت المهمة نشطة.
- [ ] يُظهر السجل تشغيلًا واحدًا على الأقل بحالة `SUCCEEDED` وآخر بحالة `FAILED`.
- [ ] الجدولة النهائية هي `FREQ=WEEKLY; BYDAY=MON,TUE,WED,THU,FRI; BYHOUR=7; BYMINUTE=30`.

> [!TIP]
> المهام التي لا تحذفها تستمر في العمل داخل حاويتك. عند الانتهاء: `EXEC DBMS_SCHEDULER.DROP_JOB('JOB_SUMMARY_TEST');`
{{% /comprobacion %}}

---

## التمرين 8.8 · تحدٍّ: حزمة شؤون الطلاب

{{< practica num="8.8" tipo="Reto" duracion="3 حصص" nivel="3" ra="RA5: d, f, j · RA4: d" sgbd="Oracle 26ai" entrega="pkg_admin_office.sql (المواصفة والجسم) + الاختبارات + الدفاع" >}}

#### المهمة

اجمع منطق شؤون الطلاب في **حزمة (package)** ‏`pkg_admin_office`:

```sql
CREATE OR REPLACE PACKAGE pkg_admin_office AS
    c_current_year CONSTANT enrolment.academic_year%TYPE := '2026-27';

    PROCEDURE enrol (p_student_id NUMBER, p_module_id NUMBER);
    PROCEDURE enrol_full_year (p_student_id NUMBER);
    PROCEDURE promote (p_source_year VARCHAR2, p_target_year VARCHAR2,
                       p_promoted OUT NUMBER, p_pending OUT NUMBER);
    FUNCTION  average (p_student_id NUMBER, p_academic_year VARCHAR2 DEFAULT NULL) RETURN NUMBER;
END pkg_admin_office;
/
```

1. ‏`enrol` يعيد استخدام منطق التمرين 8.3.
2. ‏`enrol_full_year` يسجّل الطالب في جميع وحدات سنة مجموعته باستدعاء `enrol`. إذا فشل أي تسجيل، يجب ألّا يبقى **أيٌّ** منها (استخدم `SAVEPOINT`).
3. ‏`promote` ينفّذ سكربت الترفيع من التمرين 7.7 على شكل إجراء، ويُرجع الأعداد في معاملات `OUT`، ويطلق خطأه الخاص إذا كانت هناك تسجيلات مسبقة للعام الهدف.
4. اكتب كتلة اختبار تشغّل `promote('2025-26', '2026-27', ...)`، وتعرض الأعداد، وتنفّذ `ROLLBACK`.

#### التحقق

{{% comprobacion %}}
- [ ] يُرجع الترفيع 12 طالبًا مُرفَّعًا و18 تسجيلًا في وحدات معلّقة، كما في سكربت UD07.
- [ ] الاستدعاء الثاني يطلق خطأك الخاص.
- [ ] لا يحتوي جسم الحزمة على `COMMIT`.
{{% /comprobacion %}}

---

## مشروع EduGest · UD08: المنطق في جهة الخادم

{{< practica num="EduGest-8" tipo="Proyecto" duracion="عمل عابر للوحدات (أسبوعان)" nivel="3" ra="RA5: a-j · RA6: h · RA4: h" sgbd="Oracle 26ai" entrega="edugest/09_plsql/ + docs/09-programacion.md" >}}

#### المهمة

1. **إغلاق كتالوج القيود.** استخدم المشغّلات أو الإجراءات لتنفيذ **جميع** القيود المعلّقة في كتالوجك (UD03-UD05). لكل قيد، اكتب اختبارًا يُثبت أنه يعمل.
2. **التدقيق.** دقّق تغييرات العلامات وانسحابات الطلاب. يجب أن يبقى التدقيق محفوظًا حتى لو أُلغيت المعاملة.
3. **واجهة برمجية لشؤون الطلاب.** الحزمة `pkg_admin_office` (التمرين 8.8) ومنح صلاحية `EXECUTE` عليها لدور شؤون الطلاب. اسحب من هذا الدور صلاحيات `INSERT` المباشرة على `ENROLMENT`: من الآن فصاعدًا لا يستطيع تسجيل الطلاب إلا **عبر الإجراء**. اشرح الميزة الأمنية لذلك.
4. **مهمة ليلية** تعيد حساب الملخّص لكل مجموعة وتسجّل كل تشغيل.
5. **التوثيق**: جدول بكل كائن PL/SQL وغرضه ومعاملاته والأخطاء المخصّصة التي قد يطلقها (الرمز والرسالة).

#### التحقق

{{% comprobacion %}}
- [ ] جميع الكائنات بحالة `VALID` في `USER_OBJECTS`.
- [ ] يستطيع مستخدم شؤون الطلاب التسجيل بـ `EXEC edugest.pkg_admin_office.enrol(...)` لكن ليس بـ `INSERT` مباشر.
- [ ] لكل قيد في الكتالوج اختباره.
{{% /comprobacion %}}
