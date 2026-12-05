---
title: "بيئة العمل"
weight: 3
---

# بيئة العمل

سنستخدم خلال العام نظامين لإدارة قواعد البيانات:

| | علائقي (من UD05 إلى UD08) | غير علائقي (UD09) |
|---|---|---|
| **النظام** | Oracle AI Database 26ai Free | MongoDB Community Server 8.0 |
| **الإصدار المرجعي** | 23.26.x | 8.0.x |
| **التثبيت الموصى به** | حاوية Docker أو Podman | حاوية Docker أو Podman |
| **عميل سطر الأوامر** | SQLcl (`sql`) أو SQL\*Plus | `mongosh` |
| **العميل الرسومي** | Oracle SQL Developer أو إضافة *SQL Developer* لـ VS Code | MongoDB Compass أو إضافة MongoDB لـ VS Code |
| **النمذجة** | Oracle SQL Developer Data Modeler وdraw.io وMermaid | — |

> [!NOTE]
> **لماذا Oracle؟** هو من أكثر أنظمة إدارة قواعد البيانات العلائقية انتشارًا في المؤسسات الكبرى. ولغته الإجرائية (PL/SQL) هي المرجع لنتيجة التعلم RA5. ونسخة *Free* مجانية، وتتضمن خصائص النسخة التجارية مع حدود في الحجم (معالجان، و2 غيغابايت من الذاكرة، و12 غيغابايت من بيانات المستخدم).
>
> **لماذا MongoDB؟** هي قاعدة البيانات الوثائقية الأكثر استخدامًا في تطوير الويب والتطبيقات متعددة المنصات. ونموذج وثائق JSON فيها يسمح بمقارنة واضحة جدًا مع النموذج العلائقي.

## 1. المتطلبات

- نظام تشغيل 64 بت: Windows 10/11 أو macOS (Apple Silicon أو Intel) أو Linux.
- على الأقل **8 غيغابايت من الذاكرة** (يحجز Oracle Free حتى 2 غيغابايت) و**15 غيغابايت متاحة** على القرص.
- **Docker Desktop** (Windows وmacOS) أو **Docker Engine / Podman** (Linux). وفي Windows يحتاج Docker Desktop إلى **WSL 2**.

> [!TIP]
> إذا لم يكن حاسوبك قادرًا على تشغيل الحاويات، يمكنك في Windows تثبيت Oracle AI Database Free بالمثبّت الرسمي بصيغة ZIP. ويمكنك أيضًا استخدام آلة Linux افتراضية في القسم. وسكربتات الوحدة هي نفسها في كل الحالات.

## 2. Oracle AI Database 26ai Free داخل حاوية

{{% steps %}}

1. **نزّل الصورة الرسمية** من سجل حاويات Oracle:

    ```bash
    docker pull container-registry.oracle.com/database/free:latest
    ```

2. **أنشئ الحاوية وشغّلها.** يحدد المتغير `ORACLE_PWD` كلمة مرور `SYS` و`SYSTEM` و`PDBADMIN`. ويحفظ الحجم `oracle-data` البيانات حتى لو حذفت الحاوية.

    ```bash
    docker run -d --name oracle26ai \
      -p 1521:1521 \
      -e ORACLE_PWD=Oracle_2026 \
      -v oracle-data:/opt/oracle/oradata \
      container-registry.oracle.com/database/free:latest
    ```

    في PowerShell استبدل `\` بحرف الاستمرار `` ` `` أو اكتب الأمر في سطر واحد.

3. **انتظر حتى تصبح قاعدة البيانات جاهزة.** تستغرق المرة الأولى بضع دقائق. تابع السجل حتى ترى `DATABASE IS READY TO USE!`:

    ```bash
    docker logs -f oracle26ai
    ```

4. **تحقق من الاتصال** باستخدام SQL\*Plus الموجود داخل الحاوية:

    ```bash
    docker exec -it oracle26ai sqlplus system/Oracle_2026@//localhost:1521/FREEPDB1
    ```

    ```sql
    SELECT banner_full FROM v$version;
    SHOW CON_NAME
    ```

    يجب أن تظهر النتيجة `Oracle AI Database 26ai Free` والحاوية `FREEPDB1`.

{{% /steps %}}

> [!IMPORTANT]
> يستخدم Oracle Free بنية **متعددة المستأجرين** (multitenant). فـ `FREE` هي قاعدة البيانات الحاوية (CDB) و`FREEPDB1` هي قاعدة البيانات القابلة للتوصيل (PDB) التي سنعمل عليها. **اتصل دائمًا بالخدمة `FREEPDB1`.** وإذا أنشأت مستخدمين في CDB ستحصل على الخطأ `ORA-65096: invalid common user or role name`.

### الإدارة اليومية للحاوية

```bash
docker stop oracle26ai      # stop at the end of class
docker start oracle26ai     # start again (data is kept)
docker ps -a                # see the status of the containers
```

## 3. عملاء Oracle

{{< tabs >}}
{{% tab "SQL Developer (رسومي)" %}}
1. نزّل **Oracle SQL Developer** من موقع Oracle. وهو تطبيق Java لا يحتاج إلى تثبيت: يكفي فك ضغطه.
2. أنشئ اتصالًا جديدًا:
   - **الاسم:** `EduGest`
   - **اسم المستخدم:** `edugest` · **كلمة المرور:** `Edugest_2026`
   - **اسم المضيف:** `localhost` · **المنفذ:** `1521`
   - **اسم الخدمة:** `FREEPDB1` (اختر *Service name* وليس *SID*)
3. اضغط **Test** ثم **Connect**.

نفّذ تعليمة بـ `Ctrl+Enter` والسكربت كاملًا بـ `F5`.
{{% /tab %}}
{{% tab "VS Code" %}}
1. ثبّت إضافة **SQL Developer for VS Code** (من نشر Oracle).
2. في لوحة الإضافة، أنشئ اتصالًا بالبيانات نفسها: `localhost`، المنفذ `1521`، الخدمة `FREEPDB1`، المستخدم `edugest`.
3. افتح ملف `.sql` واختر الاتصال ونفّذ بـ `Ctrl+Enter` (تعليمة) أو `F5` (سكربت).

خيار جيد إذا كنت تستخدم VS Code في وحدات أخرى وتحفظ سكربتاتك في Git.
{{% /tab %}}
{{% tab "SQLcl (الطرفية)" %}}
**SQLcl** هو عميل سطر الأوامر الحديث من Oracle. ويحتاج إلى Java 11 أو أحدث.

```bash
sql edugest/Edugest_2026@//localhost:1521/FREEPDB1
```

أوامر مفيدة في SQLcl وSQL\*Plus (ليست SQL، بل أوامر العميل):

| الأمر | فائدته |
|---|---|
| `DESC table` | يعرض بنية جدول |
| `@file.sql` | ينفّذ سكربتًا |
| `SET SERVEROUTPUT ON` | يعرض مخرجات `DBMS_OUTPUT` (UD08) |
| `SPOOL output.txt` / `SPOOL OFF` | يحفظ المخرجات في ملف (أدلة) |
| `SET SQLFORMAT ansiconsole` | جداول أوضح (SQLcl فقط) |
| `HISTORY` | سجل الأوامر (SQLcl فقط) |
{{% /tab %}}
{{< /tabs >}}

## 4. إنشاء مخطط EduGest

نزّل السكربتات من [مشروع EduGest](/guia/proyecto-edugest) ونفّذها بالترتيب: `00` بالمستخدم `SYSTEM`، ثم `01` و`02` بالمستخدم `EDUGEST`. استخدم **النسخ الإنجليزية** (`edugest_00_user.sql` و`edugest_01_schema.sql` و`edugest_02_data.sql`): فهي تُنشئ الجداول بالأسماء المستخدمة في هذه النسخة من الملاحظات.

```sql
-- Final check, connected as EDUGEST
SELECT table_name, num_rows FROM user_tables ORDER BY table_name;
SELECT COUNT(*) FROM enrolment;   -- 143
```

> [!WARNING]
> يعرض العمود `num_rows` في `USER_TABLES` **إحصاءات** المُحسِّن. وقد تكون قيمته `NULL` حتى يجمعها Oracle. ولعدّ الصفوف فعلًا استخدم `COUNT(*)`.

## 5. MongoDB Community Server 8.0 (UD09)

```bash
docker run -d --name mongo8 -p 27017:27017 \
  -v mongo-data:/data/db \
  mongodb/mongodb-community-server:8.0-ubi9

# The image includes mongosh
docker exec -it mongo8 mongosh
```

```javascript
// Inside mongosh
db.version()          // must start with 8.0
show dbs
```

كعميل رسومي استخدم **MongoDB Compass** بسلسلة الاتصال `mongodb://localhost:27017`.

> [!CAUTION]
> هذه التثبيتات **مخصصة للقسم**. يبدأ MongoDB دون مصادقة، وكلمات مرور Oracle مجرد أمثلة. وفي UD05 وUD09 سنرى لماذا يجب ألا يُعرَّض خادم قواعد بيانات بهذا الشكل في بيئة الإنتاج أبدًا.

## 6. مشكلات شائعة

| العَرَض | السبب المحتمل | الحل |
|---|---|---|
| `ORA-12514: listener does not currently know of service` | قاعدة البيانات ما زالت تبدأ أو الخدمة خاطئة | انتظر `DATABASE IS READY TO USE!` واستخدم `FREEPDB1` |
| `ORA-01017: invalid username/password` | كلمة مرور خاطئة أو مستخدم أُنشئ في PDB أخرى | راجع الخدمة التي اتصلت بها عند إنشاء المستخدم |
| `ORA-65096: invalid common user or role name` | أنت متصل بـ CDB (`FREE`) | اتصل بـ `FREEPDB1` |
| `ORA-01950: no privileges on tablespace 'USERS'` | المستخدم بلا حصة تخزين | `ALTER USER edugest QUOTA UNLIMITED ON users;` |
| المنفذ 1521 أو 27017 مشغول | نسخة أخرى تعمل | `docker ps` وأوقف الأخرى أو غيّر المنفذ (`-p 1522:1521`) |
| تتوقف الحاوية من تلقاء نفسها | ذاكرة غير كافية | خصّص على الأقل 4 غيغابايت لـ Docker Desktop أو WSL 2 |

## المراجع

- [Oracle AI Database Free: البدء](https://www.oracle.com/database/free/get-started/) (بالإنجليزية).
- [سجل حاويات Oracle: صورة `database/free`](https://container-registry.oracle.com/ords/ocr/ba/database/free).
- [تثبيت MongoDB Community باستخدام Docker](https://www.mongodb.com/docs/manual/administration/install-community-docker/) (بالإنجليزية).
