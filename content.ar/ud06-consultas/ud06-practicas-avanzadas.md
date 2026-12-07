---
title: "الاستعلامات المتقدمة · الجزء الثاني - التطبيقات العملية"
weight: 4
bookToc: true
---

# UD06 · التطبيقات العملية · الجزء الثاني

{{< ra "RA3:a,c,d,e,f,g,h" "RA2:f" >}}

| التطبيق | النوع | المستوى | المعايير الرئيسية |
|---|---|---|---|
| 6.6 الاستعلامات التلخيصية | موجَّه | ●○○ | RA3.e |
| 6.7 الربط (joins) خطوة بخطوة | موجَّه | ●●○ | RA3.c وRA3.d |
| 6.8 تقارير لرئيس الدراسات | مستقل | ●●○ | RA3.c وRA3.d وRA3.e |
| 6.9 الاستعلامات الفرعية | مستقل | ●●○ | RA3.f |
| 6.10 الاختيارات المتعددة والعروض | مستقل | ●●○ | RA3.g وRA2.f |
| 6.11 التحسين: القياس قبل وبعد | موجَّه | ●●● | RA3.h |
| 6.12 تحدٍّ: لوحة المؤشرات | تحدٍّ | ●●● | RA3.c-h |
| مشروع EduGest · UD06 | مشروع | ●●● | RA3 كاملًا |

> [!IMPORTANT]
> اعمل على **EDUGEST بالبيانات الأصلية** (السكربتان 01 و02) ومع `ALTER SESSION SET NLS_DATE_FORMAT = 'DD/MM/YYYY';`. جرّب كل استعلام قبل فتح الحل؛ وعلى الأقل، تحقّق من أنك تحصل على **عدد الصفوف نفسه**.

---

## التطبيق 6.6 · الاستعلامات التلخيصية

{{< practica num="6.6" tipo="Guiada" duracion="حصتان" nivel="1" ra="RA3: e" sgbd="Oracle 26ai · EDUGEST" entrega="p7_1.sql" >}}

#### الهدف

استخدام دوال التجميع (aggregate functions) و`GROUP BY` و`HAVING`، وفهم كيف تؤثر القيم الفارغة (NULL) في النتائج.

#### الإجراء

{{% steps %}}

1. **المجاميع الكلية.** كم عدد الطلاب، وكم منهم له مجموعة، وفي كم مجموعة مختلفة يتوزّعون؟

    ```sql
    SELECT COUNT(*) AS students, COUNT(group_code) AS with_group, COUNT(DISTINCT group_code) AS num_groups
    FROM   student;
    ```

    | STUDENTS | WITH_GROUP | NUM_GROUPS |
    |---|---|---|
    | 32 | 29 | 5 |

    *صف واحد*


2. **التجميع حسب عمود واحد.** عدد الطلاب في كل بلدة، من الأكثر إلى الأقل.

    ```sql
    SELECT town, COUNT(*) AS students
    FROM   student
    GROUP  BY town
    ORDER  BY students DESC, town;
    ```

    | TOWN | STUDENTS |
    |---|---|
    | Alicante | 13 |
    | Mutxamel | 6 |
    | Sant Joan d'Alacant | 4 |
    | El Campello | 3 |
    | Elche | 3 |
    | San Vicente del Raspeig | 3 |

    *6 صفوف*


3. **التجميع حسب عدة أعمدة.** الغيابات وساعات الغياب في كل شهر ولكل نوع (مبرَّر أو غير مبرَّر).

    ```sql
    SELECT TO_CHAR(absence_date, 'YYYY-MM') AS month, justified,
           COUNT(*) AS absences, SUM(hours) AS hours
    FROM   absence
    GROUP  BY TO_CHAR(absence_date, 'YYYY-MM'), justified
    ORDER  BY month, justified;
    ```

    | MONTH | JUSTIFIED | ABSENCES | HOURS |
    |---|---|---|---|
    | 2025-09 | N | 3 | 5 |
    | 2025-09 | S | 2 | 2 |
    | 2025-10 | N | 4 | 6 |
    | 2025-10 | S | 3 | 4 |
    | 2025-11 | N | 2 | 5 |
    | 2025-11 | S | 2 | 4 |
    | 2025-12 | N | 2 | 2 |
    | 2026-01 | N | 5 | 10 |
    | 2026-02 | N | 3 | 5 |
    | 2026-02 | S | 5 | 11 |
    | 2026-03 | N | 5 | 11 |
    | 2026-03 | S | 4 | 5 |
    | 2026-04 | N | 3 | 6 |
    | 2026-04 | S | 1 | 1 |
    | 2026-05 | S | 2 | 4 |

    *15 صفًّا*


4. **تصفية المجموعات.** الوحدات الدراسية (حسب `module_id`) التي فيها رسوب واحد على الأقل وعدد حالات الرسوب فيها، فقط إذا كانت **اثنتين أو أكثر**.

    ```sql
    SELECT module_id, COUNT(*) AS fails
    FROM   enrolment
    WHERE  final_mark < 5
    GROUP  BY module_id
    HAVING COUNT(*) >= 2
    ORDER  BY fails DESC, module_id;
    ```

    | MODULE_ID | FAILS |
    |---|---|
    | 3 | 4 |
    | 18 | 3 |
    | 2 | 2 |
    | 6 | 2 |
    | 7 | 2 |
    | 10 | 2 |
    | 11 | 2 |
    | 13 | 2 |

    *8 صفوف*


5. **عدّ الشروط.** لكل محاولة: التسجيلات، والناجحون، والراسبون، ومن لم يُقيَّموا.

    ```sql
    SELECT attempt,
           COUNT(*) AS total,
           SUM(CASE WHEN final_mark >= 5 THEN 1 ELSE 0 END) AS passed,
           SUM(CASE WHEN final_mark <  5 THEN 1 ELSE 0 END) AS failed,
           COUNT(*) - COUNT(final_mark)                    AS unmarked
    FROM   enrolment
    GROUP  BY attempt
    ORDER  BY attempt;
    ```

    | ATTEMPT | TOTAL | PASSED | FAILED | UNMARKED |
    |---|---|---|---|---|
    | 1 | 140 | 108 | 26 | 6 |
    | 2 | 3 | 2 | 1 | 0 |

    *صفّان*


6. **تسبّب في الأخطاء النموذجية** ودوّن الرسالة:

    ```sql
    SELECT town, name, COUNT(*) FROM student GROUP BY town;   -- ORA-00979
    SELECT town, COUNT(*) FROM student;                       -- ORA-00937
    SELECT town FROM student WHERE COUNT(*) > 3 GROUP BY town;  -- ORA-00934
    ```

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تفهم في الخطوة 1 لماذا يعطي `COUNT(*)` و`COUNT(group_code)` نتيجتين مختلفتين.
- [ ] في الخطوة 5، مجموع الناجحين والراسبين ومن لم يُقيَّموا يساوي المجموع الكلي لكل محاولة.
- [ ] تعرف كيف تصحّح كل خطأ من الأخطاء الثلاثة في الخطوة 6.
{{% /comprobacion %}}

#### توسعة

كرّر الخطوة 2 مع إضافة `ROLLUP`: ‏`GROUP BY ROLLUP(town)`. ما الصف الجديد الذي يظهر؟ وما قيمة `town` فيه؟

---

## التطبيق 6.7 · الربط (joins) خطوة بخطوة

{{< practica num="6.7" tipo="Guiada" duracion="حصتان" nivel="2" ra="RA3: c, d" sgbd="Oracle 26ai · EDUGEST" entrega="p7_2.sql + الإجابات" >}}

#### الهدف

بناء عمليات ربط بين عدة جداول باتّباع مسار المفاتيح الأجنبية، وتحديد متى يلزم الربط الخارجي (outer join).

#### الإجراء

{{% steps %}}

1. **ارسم المسار.** لكل غياب، نريد اسم الطالب واسم الوحدة الدراسية والبرنامج. في المخطط العلائقي لـ EduGest، يكون المسار:

    ```mermaid
    flowchart LR
        F[ABSENCE] -- enrolment_id --> M[ENROLMENT]
        M -- student_id --> A[STUDENT]
        M -- module_id --> MO[MODULE]
        MO -- programme_code --> C[PROGRAMME]
    ```

2. **أضف الجداول واحدًا تلو الآخر** وتحقّق من عدد الصفوف في كل خطوة. إذا **ازداد** العدد على نحو غير متوقع، فهناك شرط ناقص أو أن الربط لا يتبع مفتاحًا أجنبيًا.

    ```sql
    -- Step a: absences only
    SELECT COUNT(*) FROM absence f;                                  -- 46
    -- Step b: + enrolment
    SELECT COUNT(*) FROM absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id;     -- 46
    -- Step c: + student and module
    SELECT COUNT(*) FROM absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id
           JOIN student a   ON a.student_id   = m.student_id
           JOIN module mo   ON mo.module_id   = m.module_id;        -- 46
    ```

3. **اكتب الاستعلام النهائي**، مقتصرًا على الغيابات غير المبرَّرة ذات 3 ساعات:

    ```sql
    SELECT f.absence_date, a.surnames || ', ' || a.name AS student,
           mo.name AS module, c.programme_code, f.hours
    FROM   absence f
           JOIN enrolment m ON m.enrolment_id = f.enrolment_id
           JOIN student a   ON a.student_id   = m.student_id
           JOIN module mo   ON mo.module_id   = m.module_id
           JOIN programme c ON c.programme_code = mo.programme_code
    WHERE  f.justified = 'N' AND f.hours = 3
    ORDER  BY f.absence_date;
    ```

    | ABSENCE_DATE | STUDENT | MODULE | PROGRAMME_CODE | HOURS |
    |---|---|---|---|---|
    | 22/09/2025 | Quiles Marco, Valeria | Entornos de desarrollo | DAM | 3 |
    | 21/10/2025 | Ripoll Agulló, Iván | Sistemas de gestión empresarial | DAM | 3 |
    | 25/11/2025 | Cerdá Tomás, Nerea | Sistemas informáticos | DAM | 3 |
    | 06/01/2026 | Amorós Guillem, Sara | Diseño de interfaces web | DAW | 3 |
    | 21/01/2026 | Tomás Vidal, Álex | Lenguajes de marcas y sistemas de gestión de información | ASIR | 3 |
    | 25/02/2026 | Alemany Vidal, Martina | Sistemas de gestión empresarial | DAM | 3 |
    | 10/03/2026 | Cerdá Pérez, Tomás | Programación | DAM | 3 |
    | 19/03/2026 | Ferri Baeza, Adrián | Programación | DAM | 3 |
    | 25/03/2026 | Alemany Pérez, Daniel | Entornos de desarrollo | DAW | 3 |
    | 29/04/2026 | Alemany Vidal, Martina | Programación de servicios y procesos | DAM | 3 |

    *10 صفوف*


4. **تسبّب في ضرب ديكارتي** (Cartesian product) بحذف شرط `ON` الخاص بـ `MODULE` (في Oracle، استبدل `JOIN module mo ON ...` بـ `CROSS JOIN module mo`). كم صفًّا تحصل عليه الآن في الخطوة c؟ لماذا؟

5. **الداخلي مقابل الخارجي.** نفّذ الاستعلامين واشرح الفرق:

    ```sql
    -- (a) Inner
    SELECT c.programme_code, COUNT(g.group_code) AS num_groups
    FROM   programme c JOIN student_group g ON g.programme_code = c.programme_code
    GROUP  BY c.programme_code ORDER BY c.programme_code;

    -- (b) Outer
    SELECT c.programme_code, COUNT(g.group_code) AS num_groups
    FROM   programme c LEFT JOIN student_group g ON g.programme_code = c.programme_code
    GROUP  BY c.programme_code ORDER BY c.programme_code;
    ```

    | (a) داخلي | | (b) خارجي | |
    |---|---|---|---|
    | ASIR | 2 | ASIR | 2 |
    | DAM | 2 | DAM | 2 |
    | DAW | 2 | DAW | 2 |
    | | | **SMR** | **0** |

6. **فخ WHERE.** نريد كل الأساتذة والساعات التي يدرّسونها **في 2DAM** (0 إذا لم يدرّسوا فيها). قارن:

    ```sql
    -- (a) Wrong: the WHERE removes anyone who does not teach in 2DAM
    SELECT p.name, NVL(SUM(i.weekly_hours), 0) AS hours_2dam
    FROM   teacher p LEFT JOIN teaches i ON i.teacher_id = p.teacher_id
    WHERE  i.group_code = '2DAM'
    GROUP  BY p.teacher_id, p.name ORDER BY p.teacher_id;     -- 4 rows

    -- (b) Right: the condition on the optional table goes in the ON
    SELECT p.name, NVL(SUM(i.weekly_hours), 0) AS hours_2dam
    FROM   teacher p LEFT JOIN teaches i
           ON i.teacher_id = p.teacher_id AND i.group_code = '2DAM'
    GROUP  BY p.teacher_id, p.name ORDER BY p.teacher_id;     -- 12 rows
    ```

    | NAME | HOURS_2DAM |
    |---|---|
    | Marta | 0 |
    | Javier | 3 |
    | Lucía | 6 |
    | Andrés | 4 |
    | Elena | 0 |
    | Raúl | 3 |
    | Nuria | 0 |
    | Pablo | 0 |
    | Carmen | 0 |
    | Sergio | 0 |
    | Laura | 0 |
    | David | 0 |

    *12 صفًّا*


{{% /steps %}}

#### التحقق

{{% comprobacion %}}
- [ ] تُرجع الاستعلامات الثلاثة في الخطوة 2 ‏46 صفًّا.
- [ ] تحصل في الخطوة 4 على 46 × 24 = 1104 صفوف وتستطيع شرح السبب.
- [ ] تستطيع شرح لماذا لا يظهر SMR إلا مع `LEFT JOIN` ولماذا يعطي `COUNT` القيمة 0 لا 1.
- [ ] في الخطوة 6، تُرجع النسخة (b) الأساتذة الاثني عشر كلهم.
{{% /comprobacion %}}

---

## التطبيق 6.8 · تقارير لرئيس الدراسات

{{< practica num="6.8" tipo="Autónoma" duracion="3 حصص" nivel="2" ra="RA3: c, d, e" sgbd="Oracle 26ai · EDUGEST" entrega="p7_3.sql مع تعليقات" >}}

#### الهدف

حلّ استعلامات متعددة الجداول بشكل مستقل، مع اختيار نوع الربط ودمج الربط بالتجميع.

#### المهمة

**J1.** قائمة الوحدات الدراسية مع الاسم الكامل لبرنامجها، للسنة الثانية فقط.

{{< solucion id="ud07-001" title="الحل J1" />}}

**J2.** الأساتذة مع اسم قسمهم، وإذا كانوا رؤساء قسم، اسم ذلك القسم (وإلا، فارغ).

{{< solucion id="ud07-002" title="الحل J2" />}}

**J3.** العبء التدريسي: لكل أستاذ يدرّس، عدد الوحدات الدراسية، وعدد المجموعات المختلفة، ومجموع الساعات الأسبوعية، من الأكثر ساعات إلى الأقل.

{{< solucion id="ud07-003" title="الحل J3" />}}

**J4.** كل المجموعات مع عدد طلابها ومرشدها؛ ويجب أن تظهر المجموعات التي ليس فيها طلاب والتي ليس لها مرشد.

{{< solucion id="ud07-004" title="الحل J4" />}}

**J5.** نسبة النجاح في كل وحدة دراسية من DAM (الرمز، والاسم، والتسجيلات المُقيَّمة، والنسبة بمنزلة عشرية واحدة)، من أسوأ نسبة إلى أفضلها.

{{< solucion id="ud07-005" title="الحل J5" />}}

**J6.** الطلاب الذين لديهم أكثر من 3 ساعات من الغيابات **غير المبرَّرة** إجمالًا (الاسم، والمجموعة، والساعات).

{{< solucion id="ud07-006" title="الحل J6" />}}

**J7.** أساتذة قسم Informática y Comunicaciones (المعلوماتية والاتصالات) الذين **ليسوا** مرشدين لأي مجموعة.

{{< solucion id="ud07-007" title="الحل J7" />}}

**J8.** لكل طالب في 1DAM، علامته في *Bases de datos* ‏(0484) وفي *Programación* ‏(0485) في الصف نفسه.

{{< solucion id="ud07-008" title="الحل J8" />}}

#### التحقق

{{% comprobacion %}}
- [ ] اخترت ربطًا داخليًا أو خارجيًا بحسب السؤال وتعلّل ذلك في تعليق.
- [ ] يُظهر J4 المجموعة 2ASIR بـ 0 طلاب و«(sin tutor)» (بلا مرشد).
- [ ] لا يقسم J5 على التسجيلات غير المُقيَّمة.
{{% /comprobacion %}}

---

## التطبيق 6.9 · الاستعلامات الفرعية

{{< practica num="6.9" tipo="Autónoma" duracion="حصتان" nivel="2" ra="RA3: f" sgbd="Oracle 26ai · EDUGEST" entrega="p7_4.sql" >}}

#### المهمة

**S1.** أكبر الطلاب سنًّا (قد يكون هناك تعادل).

{{< solucion id="ud07-009" title="الحل S1" />}}

**S2.** وحدات DAW الدراسية التي لها ساعات أكثر من **أيّ** وحدة دراسية في السنة الثانية من DAM.

{{< solucion id="ud07-010" title="الحل S2" />}}

**S3.** الطلاب الذين لديهم **غياب ما** (استخدم `EXISTS`).

{{< solucion id="ud07-011" title="الحل S3" />}}

**S4.** الطلاب الذين لهم مجموعة و**ليس** لديهم غيابات.

{{< solucion id="ud07-012" title="الحل S4" />}}

**S5.** لكل طالب في 2DAW، متوسط علاماته والفرق بينه وبين متوسط **مجموعته** (استعلام فرعي مترابط - correlated subquery).

{{< solucion id="ud07-013" title="الحل S5" />}}

**S6.** المجموعة (أو المجموعات) التي فيها أكبر عدد من الطلاب. حلّها باستعلام فرعي في `HAVING`.

{{< solucion id="ud07-014" title="الحل S6" />}}

**S7.** اشرح لماذا لا يُرجع هذا الاستعلام أي صفوف وصحّحه بطريقتين:

```sql
SELECT name FROM teacher WHERE teacher_id NOT IN (SELECT tutor_id FROM student_group);
```

{{< solucion id="ud07-015" title="الحل S7" />}}

---

## التطبيق 6.10 · الاختيارات المتعددة والعروض

{{< practica num="6.10" tipo="Autónoma" duracion="حصة واحدة" nivel="2" ra="RA3: g · RA2: f" sgbd="Oracle 26ai · EDUGEST" entrega="p7_5.sql" >}}

#### المهمة

**U1.** قائمة واحدة بكل **البلدات** التي يسكن فيها طلاب DAM أو DAW (من دون تكرار).

{{< solucion id="ud07-016" title="الحل U1" />}}

**U2.** البلدات التي فيها طلاب من DAM **و** DAW **معًا**.

{{< solucion id="ud07-017" title="الحل U2" />}}

**U3.** الرموز الرسمية للوحدات الدراسية الموجودة في DAM و**غير** الموجودة في DAW.

{{< solucion id="ud07-018" title="الحل U3" />}}

**U4.** أنشئ العرض `v_mark_sheet` من القسم 7 في [النظري](/ud06-consultas/ud06-teoria-avanzada) (العروض ذات الربط) واستخدمه للحصول على عدد APTOS (ناجح) وNO APTOS (راسب) وNC (غير مُقيَّم) لكل وحدة دراسية في 1DAW.

{{< solucion id="ud07-019" title="الحل U4" />}}

---

## التطبيق 6.11 · التحسين: القياس قبل وبعد

{{< practica num="6.11" tipo="Guiada" duracion="حصتان" nivel="3" ra="RA3: h" sgbd="Oracle 26ai · SQL Developer (Explain Plan, Autotrace) أو SQLcl" entrega="p7_6.sql + جدول القياسات + لقطات شاشة للخطط" >}}

#### الهدف

التحقق بقياسات حقيقية من كيفية تأثير الفهارس وطريقة كتابة الاستعلام في خطة تنفيذه (execution plan) وأدائه.

#### السياق

بيانات EduGest قليلة جدًا بحيث لا تُلاحَظ أي فروق. سنحاكي **سجل الدخول** إلى بوابة الطلاب على مدى عدة سنوات دراسية: نصف مليون صف.

#### الإجراء

{{% steps %}}

1. **أنشئ الجدول واملأه** (متصلًا بصفتك `EDUGEST`). ‏`CONNECT BY LEVEL` حيلة في Oracle لتوليد الصفوف:

    ```sql
    CREATE TABLE portal_access (
        access_id    NUMBER(10)   CONSTRAINT pk_portal_access PRIMARY KEY,
        student_id   NUMBER(6)    NOT NULL,
        access_time  DATE         NOT NULL,
        ip           VARCHAR2(15) NOT NULL,
        section      VARCHAR2(20) NOT NULL
    );

    INSERT INTO portal_access
    SELECT LEVEL,
           MOD(LEVEL * 7, 5000) + 1,
           DATE '2022-09-01' + MOD(LEVEL * 13, 1460) + MOD(LEVEL, 86400) / 86400,
           '10.0.' || MOD(LEVEL, 256) || '.' || MOD(LEVEL * 3, 256),
           CASE MOD(LEVEL, 5) WHEN 0 THEN 'NOTAS' WHEN 1 THEN 'FALTAS' WHEN 2 THEN 'HORARIO'
                              WHEN 3 THEN 'MENSAJES' ELSE 'PERFIL' END
    FROM   dual
    CONNECT BY LEVEL <= 500000;
    COMMIT;

    EXEC DBMS_STATS.GATHER_TABLE_STATS(USER, 'PORTAL_ACCESS');
    SET TIMING ON
    ```

2. **الاستعلام 1: البحث حسب الطالب من دون فهرس.**

    ```sql
    SELECT COUNT(*) FROM portal_access WHERE student_id = 1234;
    ```

    احصل على الخطة (F10 في SQL Developer، أو `EXPLAIN PLAN FOR ...` + `SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);`). دوّن العملية والكلفة والزمن. يجب أن يظهر `TABLE ACCESS FULL`.

3. **أنشئ فهرسًا** وكرّر القياس:

    ```sql
    CREATE INDEX ix_access_student ON portal_access (student_id);
    ```

    يجب أن تتغيّر الخطة إلى `INDEX RANGE SCAN`، بكلفة أقل بكثير. وبما أن المطلوب هو `COUNT(*)` فقط، فلا يحتاج Oracle حتى إلى قراءة الجدول.

4. **الاستعلام 2: دالة على العمود.** قارن هذين الاستعلامين المتكافئين:

    ```sql
    -- (a) Function on the access_time column
    SELECT COUNT(*) FROM portal_access WHERE TRUNC(access_time) = DATE '2024-03-15';
    -- (b) Range on the column without modifying it
    SELECT COUNT(*) FROM portal_access
    WHERE  access_time >= DATE '2024-03-15' AND access_time < DATE '2024-03-16';
    ```

    أنشئ `CREATE INDEX ix_access_time ON portal_access (access_time);` وقارن خطتي (a) و(b). وحده (b) يستطيع استخدام الفهرس.

5. **الاستعلام 3: الانتقائية (selectivity).** مع فهرس على `section`، هل يستخدم Oracle الفهرس من أجل `WHERE section = 'NOTAS'`؟ يُرجع هذا الشرط 20 % من الجدول: والأرجح أن المُحسِّن (optimiser) سيفضّل `TABLE ACCESS FULL`. تحقّق من ذلك واشرح لماذا هو القرار الصحيح.

6. **الاستعلام 4: الربط.** قِس الربط مع `STUDENT` قبل وجود الفهرس `ix_access_student` وبعده:

    ```sql
    SELECT a.group_code, COUNT(*) AS accesses
    FROM   portal_access ap JOIN student a ON a.student_id = ap.student_id
    GROUP  BY a.group_code;
    ```

7. **نظّف** عندما تنتهي: `DROP TABLE portal_access PURGE;`

{{% /steps %}}

#### التحقق

{{% comprobacion %}}
أكمل جدول القياسات ببياناتك (القيم الدقيقة تعتمد على حاسوبك):

| الاستعلام | من دون فهرس: العملية / الكلفة / الزمن | مع فهرس: العملية / الكلفة / الزمن |
|---|---|---|
| 1 · `student_id = 1234` | `TABLE ACCESS FULL` / … / … | `INDEX RANGE SCAN` / … / … |
| 2a · `TRUNC(access_time) = ...` | | |
| 2b · مدى تواريخ | | |
| 3 · `section = 'NOTAS'` | | |
| 4 · ربط مع `STUDENT` | | |

- [ ] يُرجع الاستعلام 1 ‏100 عملية دخول، وتنخفض كلفته بوضوح مع الفهرس.
- [ ] تشرح لماذا لا يستخدم 2a الفهرس وكيف تجعله يستخدمه من دون إعادة كتابته (فهرس قائم على دالة على `TRUNC(access_time)`).
- [ ] تشرح لماذا قد يكون المسح الكامل في الاستعلام 3 أفضل من الفهرس.

> [!WARNING]
> تتفاوت قياسات الزمن بين مرات التنفيذ لأن Oracle يحتفظ في الذاكرة المؤقتة بالكتل التي قرأها. نفّذ كل استعلام **مرتين أو ثلاثًا** ودوّن زمن آخر مرات التنفيذ. و**كلفة** الخطة تقدير يضعه المُحسِّن، وليست زمنًا.
{{% /comprobacion %}}

#### توسعة

أضف `/*+ FULL(ap) */` مباشرة بعد `SELECT` في الاستعلام 1 مع وجود الفهرس وقارن. *التلميحات* (hints) تُجبر المُحسِّن على استخدام خطة محددة؛ ولا تُستخدم في بيئة الإنتاج إلا عندما يثبت أن المُحسِّن يخطئ.

---

## التطبيق 6.12 · تحدٍّ: لوحة المؤشرات

{{< practica num="6.12" tipo="Reto" duracion="حصتان" nivel="3" ra="RA3: c, d, e, f, g, h" sgbd="Oracle 26ai · EDUGEST" entrega="p7_7.sql + دفاع شفهي" >}}

#### المهمة

تريد إدارة المدرسة **لوحة مؤشرات** (dashboard) باستعلام واحد لكل مؤشر. حلّ كل مؤشر بالتقنية التي تراها الأنسب وعلّل اختيارك:

1. لكل برنامج (بما في ذلك SMR): عدد المجموعات والطلاب والتسجيلات، ومتوسط العلامة.
2. أفضل **طالبين** في كل مجموعة بحسب متوسط علاماتهم (تلميح: `RANK()` أو `ROW_NUMBER()` مع `PARTITION BY`).
3. لكل أستاذ يدرّس: متوسط علامات طلابه في الوحدات الدراسية التي يدرّسها **في المجموعات التي يدرّسها فيها**. (انتبه: يجب أن يستخدم الربط بين `TEACHES` و`ENROLMENT` الوحدة الدراسية **و**مجموعة الطالب.)
4. الطلاب الذين رسبوا في **كل** الوحدات الدراسية التي قُيِّموا فيها.
5. نسبة ساعات الغياب المبرَّرة من المجموع، لكل مجموعة.
6. اكتب أحد الاستعلامات السابقة بطريقتين مختلفتين (مثلًا، استعلام فرعي مقابل ربط) وقارن خطتي تنفيذهما.

#### التحقق

{{% comprobacion %}}
- [ ] للمؤشر 1 أربعة صفوف ويظهر SMR بأصفار.
- [ ] لا يخلط المؤشر 3 طلابًا من مجموعات أخرى لها الوحدة الدراسية نفسها.
- [ ] تستطيع الدفاع عن كل استعلام وشرح خطة تنفيذه.

{{% details title="تلميح للمؤشر 4" %}}
«رسب في الكل» يعادل «لا يوجد أي نجاح» و«له علامة واحدة على الأقل»: `NOT EXISTS (... final_mark >= 5)` و`EXISTS (... final_mark IS NOT NULL)`. وطريقة أخرى: `GROUP BY` حسب الطالب مع `HAVING MAX(final_mark) < 5`.
{{% /details %}}
{{% /comprobacion %}}

---

## مشروع EduGest · UD06: التقارير

{{< practica num="EduGest-6b" tipo="Proyecto" duracion="عمل عابر للوحدات (أسبوعان)" nivel="3" ra="RA3: a-h · RA2: f" sgbd="Oracle 26ai · EDUGEST" entrega="edugest/06_reports.sql + 07_report_views.sql + docs/07-optimisation.md" >}}

#### المهمة

1. اكتب **عشرة تقارير** لـ EduGest تستخدم في مجموعها: الربط الداخلي والخارجي (ثلاثة جداول على الأقل في أحدها)، واستعلامات تلخيصية مع `HAVING`، واستعلامات فرعية (واحد مترابط وواحد مع `EXISTS`)، ومعامل مجموعات (set operator)، ودالة تحليلية (analytic function).
2. حوّل التقارير الثلاثة الأكثر استخدامًا إلى **عروض** وامنح صلاحية `SELECT` عليها للدور المناسب من التطبيق 5.7.
3. **التحسين:** اختر اثنين من تقاريرك، واحصل على خطة تنفيذهما، واقترح تحسينًا (فهرسًا أو إعادة كتابة)، ووثّق ما قبل وما بعد في `07-optimisation.md`. وإذا كانت بيانات EduGest قليلة جدًا بحيث لا يُلاحَظ الفرق، فاشرح ذلك واعتمد على التطبيق 6.11.

#### التحقق

{{% comprobacion %}}
- [ ] لكل تقرير تعليق يذكر الملف الذي يستخدمه، والسؤال الذي يجيب عنه، وعدد الصفوف.
- [ ] يمكن الاستعلام عن العروض من المستخدم الذي له الدور المقابل.
- [ ] يتضمن مستند التحسين الخطط قبل وبعد.
{{% /comprobacion %}}
