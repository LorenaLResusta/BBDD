---
title: "مسرد المعرّفات"
weight: 5
---

# مسرد المعرّفات (الإسبانية ← الإنجليزية)

الملاحظات الأصلية مكتوبة بالإسبانية. وفي هذه النسخة تُكتب أسماء الجداول والأعمدة والقيود والحقول **بالإنجليزية**، كما هو معتاد في البرمجة، ليُقرأ الكود بشكل طبيعي. استخدم هذا الجدول إذا قارنت بالملاحظات الإسبانية أو بزملاء يستخدمونها أو بسكربتات كُتبت في القسم.

> [!IMPORTANT]
> **ما يُترجم وما لا يُترجم.**
> - **يُترجم إلى الإنجليزية:** أسماء الجداول والأعمدة والقيود والفهارس ومجموعات MongoDB وحقولها.
> - **لا يُترجم:** قيم البيانات (أسماء الأشخاص والوحدات والمدن، `'SUPERIOR'` و`'M'`/`'T'` و`'S'`/`'N'`…). ولهذا تكون نتائج الاستعلامات هي نفسها في كل اللغات.
> - **الكلمات المحجوزة في SQL وPL/SQL** لا تُترجم أبدًا: فهي واحدة في كل اللغات.

## ترميز القسم للمخططات العلائقية

| بالإسبانية | بالإنجليزية | المعنى |
|---|---|---|
| CP | PK | المفتاح الأساسي |
| CAj | FK | المفتاح الأجنبي |
| VNN | NN | غير فارغ (NOT NULL) |
| UNI | UQ | فريد (مفتاح بديل) |
| CAlt | AK | مفتاح بديل |
| RA | RA | نتيجة التعلم |
| CE | CE | معيار التقييم |

## جداول EduGest

| بالإسبانية | بالإنجليزية | المعنى |
|---|---|---|
| `CICLO` | `PROGRAMME` | البرنامج (الشهادة) |
| `DEPARTAMENTO` | `DEPARTMENT` | القسم |
| `PROFESOR` | `TEACHER` | الأستاذ |
| `MODULO` | `MODULE` | الوحدة المهنية |
| `GRUPO` | `STUDENT_GROUP` | مجموعة الطلاب (`GROUP` كلمة محجوزة في SQL) |
| `ALUMNO` | `STUDENT` | الطالب |
| `MATRICULA` | `ENROLMENT` | التسجيل |
| `IMPARTE` | `TEACHES` | يُدرِّس |
| `FALTA_ASISTENCIA` | `ABSENCE` | الغياب |

## أعمدة EduGest

| بالإسبانية | بالإنجليزية | المعنى |
|---|---|---|
| `cod_ciclo` | `programme_code` | رمز البرنامج |
| `nombre` | `name` | الاسم |
| `grado` | `programme_level` | مستوى البرنامج |
| `horas_totales` | `total_hours` | مجموع الساعات |
| `id_departamento` | `department_id` | معرّف القسم |
| `id_jefe` | `head_id` | معرّف رئيس القسم |
| `id_profesor` | `teacher_id` | معرّف الأستاذ |
| `fecha_alta` | `start_date` | تاريخ الالتحاق |
| `especialidad` | `specialism` | التخصص |
| `id_modulo` | `module_id` | معرّف الوحدة |
| `codigo` | `code` | الرمز |
| `curso` | `course_year` | السنة الدراسية (1 أو 2) |
| `horas` | `hours` | الساعات |
| `cod_grupo` | `group_code` | رمز المجموعة |
| `turno` | `shift` | الفترة (صباحية/مسائية) |
| `id_tutor` | `tutor_id` | معرّف المرشد |
| `id_alumno` | `student_id` | معرّف الطالب |
| `nia` | `student_number` | الرقم الطلابي |
| `dni` | `id_card` | رقم بطاقة الهوية |
| `apellidos` | `surnames` | اللقب |
| `fecha_nacimiento` | `birth_date` | تاريخ الميلاد |
| `telefono` | `phone` | الهاتف |
| `localidad` | `town` | البلدة |
| `id_matricula` | `enrolment_id` | معرّف التسجيل |
| `curso_academico` | `academic_year` | العام الدراسي |
| `fecha_matricula` | `enrolment_date` | تاريخ التسجيل |
| `convocatoria` | `attempt` | رقم المحاولة |
| `nota_final` | `final_mark` | العلامة النهائية |
| `horas_semanales` | `weekly_hours` | الساعات الأسبوعية |
| `id_falta` | `absence_id` | معرّف الغياب |
| `fecha` (الغياب) | `absence_date` | تاريخ الغياب |
| `justificada` | `justified` | مبرَّر |

> [!WARNING]
> بعض الترجمات البديهية **كلمات محجوزة** في Oracle ولا يمكن استخدامها أسماءً للأعمدة: `LEVEL` و`DATE` و`GROUP` و`ORDER` و`USER` و`SIZE`… ولهذا سترى `programme_level` و`absence_date` و`student_group` و`orders`. وإذا اخترعت أسماءً خاصة بك، فتحقق منها في قائمة [الكلمات المحجوزة في Oracle](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Oracle-SQL-Reserved-Words.html).

## EduGest في MongoDB (UD09)

| بالإسبانية | بالإنجليزية | | بالإسبانية | بالإنجليزية |
|---|---|---|---|---|
| `expedientes` | `student_records` | | `matriculas` | `enrolments` |
| `profesores` | `teachers` | | `nota` | `mark` |
| `ciclos` | `programmes` | | `faltas` | `absences` |
| `fechaNacimiento` | `birthDate` | | `cursoCiclo` | `programmeYear` |
| `contacto` | `contact` | | `curso` (`'2025-26'`) | `academicYear` |
| `grupo` | `group` | | `curso` (1 أو 2) | `year` |
| `esJefe` | `isHead` | | `horasSemanales` | `weeklyHours` |

السكربت الكامل لـ MongoDB هو {{< recurso "nosql/en/edugest_mongo_en.js" >}}.

## أمثلة أخرى

تستخدم تمارين كل وحدة (مكتبة، متجر، مستشفى، مهرجان…) أسماءها الإنجليزية الخاصة. وتعرض كل صفحة المخطط الكامل لمثالها، فلا تحتاج إلى جدول خاص بها.
