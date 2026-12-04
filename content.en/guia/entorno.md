---
title: "Working environment"
weight: 3
---

# Working environment

During the course we will use two database management systems:

| | Relational (UD05 to UD08) | Non-relational (UD09) |
|---|---|---|
| **DBMS** | Oracle AI Database 26ai Free | MongoDB Community Server 8.0 |
| **Reference version** | 23.26.x | 8.0.x |
| **Recommended installation** | Docker or Podman container | Docker or Podman container |
| **Command-line client** | SQLcl (`sql`) or SQL\*Plus | `mongosh` |
| **Graphical client** | Oracle SQL Developer or the *SQL Developer* extension for VS Code | MongoDB Compass or the MongoDB extension for VS Code |
| **Modelling** | Oracle SQL Developer Data Modeler, draw.io, Mermaid | — |

> [!NOTE]
> **Why Oracle?** It is one of the most widely used relational DBMSs in large organisations. Its procedural language (PL/SQL) is the reference for RA5. The *Free* edition costs nothing and includes the features of the commercial version with size limits (2 CPUs, 2 GB of RAM and 12 GB of user data).
>
> **Why MongoDB?** It is the most widely used document database in web and cross-platform development. Its JSON document model makes for a very clear comparison with the relational model.

## 1. Requirements

- 64-bit operating system: Windows 10/11, macOS (Apple Silicon or Intel) or Linux.
- At least **8 GB of RAM** (Oracle Free reserves up to 2 GB) and **15 GB free** disk space.
- **Docker Desktop** (Windows and macOS) or **Docker Engine / Podman** (Linux). On Windows, Docker Desktop needs **WSL 2**.

> [!TIP]
> If your computer cannot run containers, on Windows you can install Oracle AI Database Free with the official ZIP installer. You can also use a Linux virtual machine in the classroom. The course scripts are the same in every case.

## 2. Oracle AI Database 26ai Free in a container

{{% steps %}}

1. **Download the official image** from the Oracle container registry:

    ```bash
    docker pull container-registry.oracle.com/database/free:latest
    ```

2. **Create and start the container.** The `ORACLE_PWD` variable sets the password for `SYS`, `SYSTEM` and `PDBADMIN`. The `oracle-data` volume keeps the data even if you delete the container.

    ```bash
    docker run -d --name oracle26ai \
      -p 1521:1521 \
      -e ORACLE_PWD=Oracle_2026 \
      -v oracle-data:/opt/oracle/oradata \
      container-registry.oracle.com/database/free:latest
    ```

    In PowerShell, replace `\` with the continuation character `` ` `` or write the command on a single line.

3. **Wait until the database is ready.** The first time takes a few minutes. Follow the log until you see `DATABASE IS READY TO USE!`:

    ```bash
    docker logs -f oracle26ai
    ```

4. **Check the connection** with SQL\*Plus, which comes inside the container:

    ```bash
    docker exec -it oracle26ai sqlplus system/Oracle_2026@//localhost:1521/FREEPDB1
    ```

    ```sql
    SELECT banner_full FROM v$version;
    SHOW CON_NAME
    ```

    The output must show `Oracle AI Database 26ai Free` and the container `FREEPDB1`.

{{% /steps %}}

> [!IMPORTANT]
> Oracle Free uses a **multitenant** architecture. `FREE` is the container database (CDB) and `FREEPDB1` is the pluggable database (PDB) where we will work. **Always connect to the `FREEPDB1` service.** If you create users in the CDB you will get the error `ORA-65096: invalid common user or role name`.

### Day-to-day container management

```bash
docker stop oracle26ai      # stop at the end of class
docker start oracle26ai     # start again (data is kept)
docker ps -a                # see the status of the containers
```

## 3. Oracle clients

{{< tabs >}}
{{% tab "SQL Developer (graphical)" %}}
1. Download **Oracle SQL Developer** from the Oracle website. It is a Java application that needs no installation: just unzip it.
2. Create a new connection:
   - **Name:** `EduGest`
   - **Username:** `edugest` · **Password:** `Edugest_2026`
   - **Hostname:** `localhost` · **Port:** `1521`
   - **Service name:** `FREEPDB1` (tick *Service name*, not *SID*)
3. Click **Test** and then **Connect**.

Run a statement with `Ctrl+Enter` and the whole script with `F5`.
{{% /tab %}}
{{% tab "VS Code" %}}
1. Install the **SQL Developer for VS Code** extension (published by Oracle).
2. In the extension panel, create a connection with the same details: `localhost`, port `1521`, service `FREEPDB1`, user `edugest`.
3. Open a `.sql` file, choose the connection and run with `Ctrl+Enter` (statement) or `F5` (script).

It is a good option if you already use VS Code in other modules and keep your scripts in Git.
{{% /tab %}}
{{% tab "SQLcl (terminal)" %}}
**SQLcl** is Oracle's modern command-line client. It needs Java 11 or later.

```bash
sql edugest/Edugest_2026@//localhost:1521/FREEPDB1
```

Useful SQLcl and SQL\*Plus commands (they are not SQL, they are client commands):

| Command | What it does |
|---|---|
| `DESC table` | Shows the structure of a table |
| `@file.sql` | Runs a script |
| `SET SERVEROUTPUT ON` | Shows `DBMS_OUTPUT` output (UD08) |
| `SPOOL output.txt` / `SPOOL OFF` | Saves the output to a file (evidence) |
| `SET SQLFORMAT ansiconsole` | More readable tables (SQLcl only) |
| `HISTORY` | Command history (SQLcl only) |
{{% /tab %}}
{{< /tabs >}}

## 4. Create the EduGest schema

Download the scripts from the [EduGest project](/guia/proyecto-edugest#4-downloadable-scripts) and run them in order: `00` as `SYSTEM`, and `01` and `02` as `EDUGEST`. Use the **English** scripts (`edugest_00_user.sql`, `edugest_01_schema.sql`, `edugest_02_data.sql`): they create the tables with the names used in this version of the notes.

```sql
-- Final check, connected as EDUGEST
SELECT table_name, num_rows FROM user_tables ORDER BY table_name;
SELECT COUNT(*) FROM enrolment;   -- 143
```

> [!WARNING]
> `num_rows` in `USER_TABLES` shows the optimiser's **statistics**. It can be `NULL` until Oracle gathers them. To really count rows use `COUNT(*)`.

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

As a graphical client use **MongoDB Compass** with the connection string `mongodb://localhost:27017`.

> [!CAUTION]
> These installations are **for the classroom**. MongoDB starts without authentication and the Oracle passwords are examples. In UD05 and UD09 we will see why a database server must never be exposed like this in production.

## 6. Common problems

| Symptom | Likely cause | Solution |
|---|---|---|
| `ORA-12514: listener does not currently know of service` | The database is still starting or the service is wrong | Wait for `DATABASE IS READY TO USE!` and use `FREEPDB1` |
| `ORA-01017: invalid username/password` | Wrong password or user created in another PDB | Check which service you connected to when you created the user |
| `ORA-65096: invalid common user or role name` | You are connected to the CDB (`FREE`) | Connect to `FREEPDB1` |
| `ORA-01950: no privileges on tablespace 'USERS'` | The user has no quota | `ALTER USER edugest QUOTA UNLIMITED ON users;` |
| Port 1521 or 27017 is in use | Another instance is running | `docker ps` and stop the other one or change the port (`-p 1522:1521`) |
| The container stops by itself | Not enough memory | Give Docker Desktop or WSL 2 at least 4 GB |

## References

- [Oracle AI Database Free: getting started](https://www.oracle.com/database/free/get-started/).
- [Oracle container registry: `database/free` image](https://container-registry.oracle.com/ords/ocr/ba/database/free).
- [Install MongoDB Community with Docker](https://www.mongodb.com/docs/manual/administration/install-community-docker/).
