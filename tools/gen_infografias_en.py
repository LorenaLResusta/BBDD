#!/usr/bin/env python3
"""English version of the explanatory diagrams of UD01-UD04 (tools/gen_infografias.py).

The drawing code is reused unchanged: this script imports gen_infografias, translates every
visible string (titles, labels, paragraphs, tooltips, <title>/<desc>) through the TR dictionary
just before it is measured and drawn, and writes to assets/images/en/<same file name>.
Text is translated before wrapping, so boxes and paragraphs are fitted to the English text.

Only the figures whose Spanish SVG still comes from gen_infografias.py are generated here.
er-components, generalization-hierarchy, eer-example-pava and the chen-* figures are drawn by
gen_leyenda_en.py and gen_chen_en.py instead (as in Spanish).

Data values (names of people, dates, amounts) are kept as in Spanish, following tools/TRADUCCION.md.

Usage: python3 tools/gen_infografias_en.py [name ...]
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
os.environ.setdefault("INFO_OUT", os.path.join(HERE, "..", "assets", "images", "en"))
import gen_infografias as gi  # noqa: E402

FUNCS = ["acid", "sgbd_overview", "timeline", "file_access", "file_vs_sgbd", "ansi_sparc", "keys", "db_arch",
         "agregacion", "anatomia", "reglas"]

TR = {
    # ---------------------------------------------------------------- acid-transactions
    "Propiedades ACID de las transacciones": "ACID properties of transactions",
    "Cuatro tarjetas: Atomicidad, Consistencia, Aislamiento y Durabilidad, con su significado.":
        "Four cards: Atomicity, Consistency, Isolation and Durability, with their meaning.",
    "Atomicidad (Atomicity)": "Atomicity",
    "Consistencia (Consistency)": "Consistency",
    "Aislamiento (Isolation)": "Isolation",
    "Durabilidad (Durability)": "Durability",
    "«Todo o nada»": "“All or nothing”",
    "Todas las operaciones de la transacción se completan (COMMIT) o ninguna surte efecto (ROLLBACK).":
        "Either every operation in the transaction is completed (COMMIT) or none of them takes effect (ROLLBACK).",
    "Transferencia de 100 €: o se resta de una cuenta Y se suma en la otra, o no ocurre nada.":
        "Transfer of €100: either it is taken from one account AND added to the other, or nothing happens.",
    "«De estado válido a estado válido»": "“From one valid state to another”",
    "La base de datos pasa de un estado correcto a otro correcto: se cumplen claves, restricciones CHECK, FK y reglas.":
        "The database moves from one correct state to another: keys, CHECK constraints, FKs and rules are all met.",
    "Una transacción que dejara un pedido sin cliente se rechaza por la FK.":
        "A transaction that would leave an order without a customer is rejected by the FK.",
    "«Sin interferencias»": "“No interference”",
    "Las transacciones concurrentes no se interfieren: los cambios no se ven fuera hasta confirmarse.":
        "Concurrent transactions do not interfere: changes are not visible outside until they are committed.",
    "Dos usuarios reservando el último asiento: el SGBD los serializa.":
        "Two users booking the last seat: the DBMS serialises them.",
    "«Los cambios permanecen»": "“Changes are permanent”",
    "Una vez confirmada (COMMIT), los datos persisten aunque haya un fallo del sistema o un reinicio.":
        "Once committed (COMMIT), the data persist even after a system failure or a restart.",
    "El redo log permite recuperar lo confirmado tras un corte de luz.":
        "The redo log makes it possible to recover committed work after a power cut.",
    # ---------------------------------------------------------------- sgbd-overview
    "Visión general de un SGBD": "Overview of a DBMS",
    "Usuarios y aplicaciones envían consultas SQL al SGBD, que gestiona el almacenamiento físico.":
        "Users and applications send SQL queries to the DBMS, which manages physical storage.",
    "Usuarios y apps": "Users and apps",
    "SGBD (DBMS)": "DBMS",
    "Almacenamiento": "Storage",
    "El SGBD es la capa intermedia entre las aplicaciones y el almacenamiento físico.":
        "The DBMS is the layer between the applications and physical storage.",
    "Pasa el ratón sobre cada bloque para ver qué hace.": "Hover over each block to see what it does.",
    "Apps web / móvil": "Web / mobile apps",
    "Aplicaciones que se conectan al SGBD mediante un driver (JDBC, ODBC…).":
        "Applications that connect to the DBMS through a driver (JDBC, ODBC…).",
    "Usuarios finales": "End users",
    "Consultan datos a través de formularios o informes; no escriben SQL.":
        "They query data through forms or reports; they do not write SQL.",
    "Administrador (DBA)": "Administrator (DBA)",
    "Crea usuarios, ajusta el rendimiento, hace copias de seguridad.":
        "Creates users, tunes performance and makes backups.",
    "Programadores SQL": "SQL developers",
    "Escriben consultas y procedimientos almacenados.": "They write queries and stored procedures.",
    "Procesador de consultas": "Query processor",
    "Analiza (parser) y valida cada sentencia SQL.": "Parses and validates each SQL statement.",
    "Optimizador de SQL": "SQL optimiser",
    "Elige el plan de ejecución más barato: qué índice usar, en qué orden hacer los joins.":
        "Chooses the cheapest execution plan: which index to use and in which order to do the joins.",
    "Gestor de transacciones": "Transaction manager",
    "Garantiza ACID: COMMIT, ROLLBACK, bloqueos y recuperación.": "Guarantees ACID: COMMIT, ROLLBACK, locks and recovery.",
    "Seguridad e integridad": "Security and integrity",
    "Comprueba privilegios y restricciones (PK, FK, CHECK).": "Checks privileges and constraints (PK, FK, CHECK).",
    "Datos físicos": "Physical data",
    "Ficheros de datos en disco, organizados en bloques/páginas.": "Data files on disk, organised in blocks/pages.",
    "Diccionario de datos": "Data dictionary",
    "Metadatos: qué tablas, columnas y usuarios existen. Se consulta con vistas como USER_TABLES (Oracle).":
        "Metadata: which tables, columns and users exist. It is queried with views such as USER_TABLES (Oracle).",
    "Índices": "Indexes",
    "Estructuras (B-tree) que aceleran búsquedas.": "Structures (B-trees) that speed up searches.",
    "Logs (redo/undo)": "Logs (redo/undo)",
    "Registro de cambios para deshacer y rehacer transacciones.": "Record of changes used to undo and redo transactions.",
    # ---------------------------------------------------------------- timeline-evolution
    "Evolución histórica de las bases de datos": "The history of databases",
    "Línea del tiempo desde las tarjetas Hollerith hasta SQL y NoSQL.": "Timeline from Hollerith cards to SQL and NoSQL.",
    "Pulsa o pasa el ratón sobre cada hito para ver el contexto.": "Tap or hover over each milestone to see the context.",
    "Tarjetas Hollerith": "Hollerith cards",
    "Censo de EE. UU.": "US census",
    "Herman Hollerith patentó la tabuladora en 1884; se usó en el censo de 1890 y su empresa acabó en IBM.":
        "Herman Hollerith patented the tabulating machine in 1884; it was used in the 1890 census and his company eventually became IBM.",
    "Años 50": "1950s",
    "Cintas magnéticas": "Magnetic tapes",
    "Acceso secuencial": "Sequential access",
    "Ficheros secuenciales: para leer el registro 1000 había que pasar por los 999 anteriores.":
        "Sequential files: to read record 1000 you had to go through the previous 999.",
    "Años 60": "1960s",
    "Modelos jerárquico y red": "Hierarchical and network models",
    "IMS de IBM nació en el programa Apolo para gestionar listas de materiales. CODASYL definió el modelo en red.":
        "IBM's IMS was born in the Apollo programme to manage bills of materials. CODASYL defined the network model.",
    "Modelo relacional": "Relational model",
    "Codd publicó «A Relational Model of Data for Large Shared Data Banks»: datos en tablas y lenguaje declarativo.":
        "Codd published “A Relational Model of Data for Large Shared Data Banks”: data in tables and a declarative language.",
    "Modelo E/R": "E/R model",
    "Chen propuso el modelo Entidad-Relación para el diseño conceptual.": "Chen proposed the Entity-Relationship model for conceptual design.",
    "SQL comercial y ANSI": "Commercial SQL and ANSI",
    "Oracle V2 (1979) fue el primer SQL comercial; ANSI estandarizó SQL en 1986.":
        "Oracle V2 (1979) was the first commercial SQL; ANSI standardised SQL in 1986.",
    "NoSQL y la nube": "NoSQL and the cloud",
    "El término NoSQL se popularizó en 2009 ante la necesidad de escalar horizontalmente.":
        "The term NoSQL became popular in 2009 because of the need to scale horizontally.",
    # ---------------------------------------------------------------- file-access-methods
    "Métodos de organización y acceso a ficheros": "File organisation and access methods",
    "Acceso secuencial, directo con fórmula de desplazamiento e indexado.": "Sequential access, direct access with an offset formula, and indexed access.",
    "1. Acceso secuencial (cintas magnéticas)": "1. Sequential access (magnetic tapes)",
    "Para leer el registro 4 hay que recorrer antes el 1, el 2 y el 3.": "To read record 4 you must first go through records 1, 2 and 3.",
    "Registro 4 (buscado)": "Record 4 (wanted)",
    "Solo se llega a él tras leer todos los anteriores: coste O(n).": "It is only reached after reading all the previous ones: cost O(n).",
    "recorrido paso a paso (lento)": "step-by-step scan (slow)",
    "2. Acceso directo (discos; registros de longitud fija L)": "2. Direct access (disks; fixed-length records L)",
    "Desplazamiento = N × L: se salta directamente a la posición.": "Offset = N × L: it jumps straight to the position.",
    "Reg 0 · bytes 0–229": "Rec 0 · bytes 0–229",
    "Con L = 230 bytes, el registro 0 ocupa los bytes 0 a 229.": "With L = 230 bytes, record 0 takes up bytes 0 to 229.",
    "Reg 1 · bytes 230–459": "Rec 1 · bytes 230–459",
    "El registro 1 empieza en 1 × 230 = 230.": "Record 1 starts at 1 × 230 = 230.",
    "Reg N · offset N × 230": "Rec N · offset N × 230",
    "Fórmula del desplazamiento: N × L.": "Offset formula: N × L.",
    "Ejemplo: el registro 10 está en el byte 2300.": "Example: record 10 is at byte 2300.",
    "3. Acceso indexado (índices, árboles B)": "3. Indexed access (indexes, B-trees)",
    "Un índice guarda pares (clave → puntero) y permite buscar rápido en ficheros de longitud variable.":
        "An index stores (key → pointer) pairs and allows fast searches in variable-length files.",
    "Índice: ID 25 → puntero #402": "Index: ID 25 → pointer #402",
    "El índice se recorre rápido (está ordenado) y devuelve la posición del bloque.":
        "The index is scanned quickly (it is sorted) and returns the position of the block.",
    "Bloque de datos #402 en disco": "Data block #402 on disk",
    "Un único acceso al bloque devuelve el registro.": "A single access to the block returns the record.",
    "Registro 1": "Record 1",
    "Registro 2": "Record 2",
    "Registro 3": "Record 3",
    "Leído y descartado: no es el que buscamos.": "Read and discarded: it is not the one we want.",
    # ---------------------------------------------------------------- file-vs-sgbd
    "Sistemas de ficheros frente a SGBD": "File systems compared with a DBMS",
    "Cada programa con su fichero frente a un SGBD centralizado.": "Each program with its own file compared with a centralised DBMS.",
    "Sistema de ficheros": "File system",
    "Programa de nóminas": "Payroll program",
    "Fichero_Empleados.dat": "Employees_File.dat",
    "Cada programa guarda sus propios datos: el empleado puede estar duplicado en varios ficheros.":
        "Each program stores its own data: the same employee may be duplicated in several files.",
    "Programa de facturación": "Billing program",
    "Fichero_Clientes.dat": "Customers_File.dat",
    "Si cambia el formato del fichero hay que modificar el programa.": "If the file format changes, the program must be modified.",
    "Enfoque con SGBD": "DBMS approach",
    "SGBD: capa centralizada": "DBMS: centralised layer",
    "Todas las aplicaciones acceden a los datos por el SGBD, nunca directamente al fichero.":
        "Every application accesses the data through the DBMS, never directly through the file.",
    "Redundancia e inconsistencia": "Redundancy and inconsistency",
    "Dependencia entre datos y programas": "Data-program dependence",
    "Concurrencia y seguridad limitadas": "Limited concurrency and security",
    "Sin control central de integridad": "No central integrity control",
    "Datos aislados entre programas": "Data isolated between programs",
    "Nóminas": "Payroll",
    "Facturación": "Billing",
    "RR. HH. web": "HR web app",
    "Sin redundancias innecesarias": "No unnecessary redundancy",
    "Independencia física y lógica": "Physical and logical independence",
    "Control de concurrencia y ACID": "Concurrency control and ACID",
    "Seguridad con permisos finos": "Security with fine-grained permissions",
    "Reglas de integridad unificadas": "Unified integrity rules",
    # ---------------------------------------------------------------- ansi-sparc-architecture
    "Arquitectura ANSI/SPARC de tres niveles": "Three-level ANSI/SPARC architecture",
    "Nivel externo (vistas), conceptual (esquema global) e interno (almacenamiento).":
        "External level (views), conceptual level (global schema) and internal level (storage).",
    "Independencia lógica (externo ↔ conceptual) e independencia física (conceptual ↔ interno).":
        "Logical independence (external ↔ conceptual) and physical independence (conceptual ↔ internal).",
    "NIVEL EXTERNO · vistas de usuario": "EXTERNAL LEVEL · user views",
    "Cada grupo de usuarios ve solo lo que necesita (vistas, permisos).": "Each group of users sees only what it needs (views, permissions).",
    "NIVEL CONCEPTUAL · esquema global": "CONCEPTUAL LEVEL · global schema",
    "Describe QUÉ datos hay y cómo se relacionan, sin detalles de almacenamiento.":
        "Describes WHAT data there are and how they are related, without storage details.",
    "NIVEL INTERNO · almacenamiento físico": "INTERNAL LEVEL · physical storage",
    "Describe CÓMO se guardan los datos en disco.": "Describes HOW the data are stored on disk.",
    "Transformación lógica (vistas)": "Logical mapping (views)",
    "Transformación física (acceso a disco)": "Physical mapping (disk access)",
    "Vista de recepción": "Reception view",
    "Vista de contabilidad": "Accounting view",
    "Vista de dirección / BI": "Management / BI view",
    "Tablas, relaciones, claves y restricciones de integridad": "Tables, relationships, keys and integrity constraints",
    "Ficheros, páginas de disco, índices B-tree, cifrado y compresión": "Files, disk pages, B-tree indexes, encryption and compression",
    # ---------------------------------------------------------------- relational-model-keys
    "El modelo relacional: tablas, claves primarias y foráneas": "The relational model: tables, primary keys and foreign keys",
    "Tablas SOCIO y PRESTAMO relacionadas por id_socio.": "Tables MEMBER and LOAN related through member_id.",
    "El modelo relacional: PK y FK": "The relational model: PK and FK",
    "Tabla: SOCIO": "Table: MEMBER",
    "Tabla: PRESTAMO": "Table: LOAN",
    "id_socio (PK)": "member_id (PK)",
    "nombre": "name",
    "id_prestamo": "loan_id",
    "id_socio (FK)": "member_id (FK)",
    "fecha": "loan_date",
    "PK: identifica cada fila de forma única": "PK: identifies each row uniquely",
    "FK: referencia la PK de otra tabla": "FK: references the PK of another table",
    "La clave foránea apunta a la clave primaria de otra tabla y garantiza la consistencia de los datos.":
        "The foreign key points to the primary key of another table and guarantees the consistency of the data.",
    # ---------------------------------------------------------------- db-architectures
    "Arquitecturas de despliegue de bases de datos": "Database deployment architectures",
    "Centralizada, cliente-servidor y distribuida.": "Centralised, client-server and distributed.",
    "Arquitecturas de despliegue": "Deployment architectures",
    "1. Centralizada": "1. Centralised",
    "Servidor único: app + SGBD + BD": "Single server: app + DBMS + DB",
    "Terminales o usuarios locales": "Terminals or local users",
    "Todo vive en una máquina: simple, pero si cae, cae todo.": "Everything lives on one machine: simple, but if it goes down, everything goes down.",
    "2. Cliente-servidor": "2. Client-server",
    "Servidor SGBD (SQL)": "DBMS server (SQL)",
    "Clientes: PC, web, móvil": "Clients: PC, web, mobile",
    "Los clientes envían SQL por la red; el servidor lo ejecuta.": "Clients send SQL over the network; the server runs it.",
    "3. Distribuida": "3. Distributed",
    "Nodos: Madrid · Barcelona · Valencia": "Nodes: Madrid · Barcelona · Valencia",
    "Datos repartidos o replicados": "Data split or replicated",
    "Los datos se reparten (fragmentación) o copian (réplica) entre nodos.": "Data are split (fragmentation) or copied (replication) across nodes.",
    "Mantenimiento sencillo": "Simple maintenance",
    "Cuello de botella": "Bottleneck",
    "Punto único de fallo": "Single point of failure",
    "Escalabilidad": "Scalability",
    "Carga repartida": "Shared load",
    "Modelo estándar actual": "Today's standard model",
    "Alta disponibilidad": "High availability",
    "Tolerancia a fallos": "Fault tolerance",
    "Réplicas complejas": "Complex replication",
    # ---------------------------------------------------------------- aggregation-ternary
    "Agregación y relación ternaria": "Aggregation and ternary relationship",
    "A la izquierda, MATRIMONIO como agregación relacionada con JUZGADO; a la derecha, la ternaria PROFESOR–ASIGNATURA–GRUPO.":
        "On the left, MARRIAGE as an aggregation related to COURT; on the right, the ternary TEACHER–SUBJECT–STUDENT_GROUP.",
    "1. Agregación": "1. Aggregation",
    "Agregado: MATRIMONIO": "Aggregate: MARRIAGE",
    "HOMBRE": "MAN",
    "MUJER": "WOMAN",
    "CASA": "WEDS",   # must fit in the small rhombus
    "Relación binaria entre HOMBRE y MUJER. Se agrega para poder relacionarla con otra entidad.":
        "Binary relationship between MAN and WOMAN. It is aggregated so that it can be related to another entity.",
    "CIVIL EN": "CIVIL IN",
    "Una relación no puede unirse a otra relación; con la agregación, el matrimonio completo se relaciona con JUZGADO.":
        "A relationship cannot be linked to another relationship; with aggregation, the whole marriage is related to COURT.",
    "JUZGADO": "COURT",
    "Se agrupa una relación como si fuera una entidad.": "A relationship is grouped as if it were an entity.",
    "2. Relación ternaria": "2. Ternary relationship",
    "PROFESOR": "TEACHER",
    "ASIGNATURA": "SUBJECT",
    "GRUPO": "STUDENT_GROUP",
    "IMPARTE": "TEACHES",
    "Un profesor imparte una asignatura a un grupo: solo la combinación de los tres tiene sentido.":
        "A teacher teaches a subject to a group: only the combination of the three makes sense.",
    "Lectura: una pareja de entidades frente a la tercera.": "How to read it: a pair of entities against the third one.",
    # ---------------------------------------------------------------- relational-table-anatomy
    "Anatomía de una relación (tabla)": "Anatomy of a relation (table)",
    "Tabla EMPLEADO con atributos, tuplas, grado y cardinalidad.": "Table EMPLOYEE with attributes, tuples, degree and cardinality.",
    "Anatomía de una tabla relacional": "Anatomy of a relational table",
    "Relación EMPLEADO": "Relation EMPLOYEE",
    "id_emp (PK)": "emp_id (PK)",
    "salario": "salary",
    "id_dep (FK)": "dept_id (FK)",
    "Atributo / campo: grado = 4 columnas": "Attribute / field: degree = 4 columns",
    "Tupla / fila / registro: cardinalidad = 4 filas": "Tuple / row / record: cardinality = 4 rows",
    "Clave foránea (FK): referencia a DEPARTAMENTO": "Foreign key (FK): references DEPARTMENT",
    "Grado = número de atributos (4).  Cardinalidad = número de tuplas (4).": "Degree = number of attributes (4).  Cardinality = number of tuples (4).",
    "La PK identifica cada tupla; la FK enlaza con la PK de otra relación.": "The PK identifies each tuple; the FK links to the PK of another relation.",
    # ---------------------------------------------------------------- eer-to-relational-rules
    "Reglas de transformación del modelo E/R al relacional": "Mapping rules from the E/R model to the relational model",
    "Cuatro reglas: 1:N, N:M, entidad débil y relación reflexiva.": "Four rules: 1:N, N:M, weak entity and reflexive relationship.",
    "Del E/R al relacional: 4 reglas": "From E/R to relational: 4 rules",
    "Pasa el ratón sobre cada regla para ver el porqué.": "Hover over each rule to see why.",
    "1. Relación 1:N": "1. 1:N relationship",
    "La PK del lado «1» pasa al lado «N» como FK.": "The PK of the “1” side moves to the “N” side as an FK.",
    "No se crea tabla nueva: la FK viaja al lado N.": "No new table is created: the FK travels to the N side.",
    "2. Relación N:M": "2. N:M relationship",
    "Se crea una tabla intermedia con las dos claves.": "An intermediate table is created with both keys.",
    "La PK de la tabla nueva es compuesta; los atributos de la relación (nota) van aquí.":
        "The PK of the new table is composite; the attributes of the relationship (mark) go here.",
    "3. Entidad débil": "3. Weak entity",
    "La PK de la débil incluye la PK de su propietaria.": "The PK of the weak entity includes the PK of its owner.",
    "Sin edificio no hay aula: la FK forma parte de la PK.": "No building, no classroom: the FK is part of the PK.",
    "4. Reflexiva 1:N": "4. Reflexive 1:N",
    "Autorreferencia: la FK apunta a su propia tabla.": "Self-reference: the FK points to its own table.",
    "El jefe de un empleado es otro empleado; la FK admite NULL para el director.":
        "An employee's boss is another employee; the FK allows NULL for the managing director.",
    "DEPARTAMENTO (id_dep PK, nombre)": "DEPARTMENT (dept_id PK, name)",
    "EMPLEADO (id_emp PK, nombre, id_dep FK)": "EMPLOYEE (emp_id PK, name, dept_id FK)",
    "ALUMNO (id_alumno PK) · ASIGNATURA (id_asig PK)": "STUDENT (student_id PK) · SUBJECT (subject_id PK)",
    "MATRICULA (id_alumno PK,FK · id_asig PK,FK · nota)": "ENROLMENT (student_id PK,FK · subject_id PK,FK · mark)",
    "EDIFICIO (id_edificio PK, dirección)": "BUILDING (building_id PK, address)",
    "AULA (id_edificio PK,FK · num_aula PK)": "CLASSROOM (building_id PK,FK · room_number PK)",
    "EMPLEADO (id_emp PK, nombre,": "EMPLOYEE (emp_id PK, name,",
    "id_jefe FK → EMPLEADO.id_emp)": "boss_id FK → EMPLOYEE.emp_id)",
}

# Tooltips written directly into the SVG with s.add(...): replaced as substrings.
RAW = {
    "Cada valor de id_socio en PRESTAMO debe existir en SOCIO: es la integridad referencial. El SGBD rechaza un préstamo del socio 999 si no existe.":
        "Every member_id value in LOAN must exist in MEMBER: this is referential integrity. The DBMS rejects a loan for member 999 if that member does not exist.",
    "Atributo (columna): una propiedad con su dominio. Aquí hay 4, así que el grado de la relación es 4.":
        "Attribute (column): a property with its domain. There are 4 here, so the degree of the relation is 4.",
    "Tupla (fila): un empleado concreto. Hay 4 tuplas, así que la cardinalidad es 4.":
        "Tuple (row): one specific employee. There are 4 tuples, so the cardinality is 4.",
}

# Boxes whose English label is longer than the Spanish one: extra width in px (centred).
WIDEN = {"STUDENT_GROUP": 24}

_missing = set()
_values = set(TR.values())


def tr(t):
    if not isinstance(t, str) or not t:
        return t
    bang = t.startswith("!")
    core = t[1:] if bang else t
    if core in TR:
        return ("!" if bang else "") + TR[core]
    if core not in _values:
        _missing.add(core)
    return t


def _esc_attr(t):
    from xml.sax.saxutils import escape
    return escape(t, {'"': "&quot;"})


def _patch():
    S = gi.Svg
    o_init, o_text, o_para, o_box, o_diam, o_ell, o_card, o_add = (S.__init__, S.text, S.para, S.box, S.diamond,
                                                                   S.ellipse, S.card, S.add)

    def __init__(self, name, W, H, title, desc):
        o_init(self, name, W, H, tr(title), tr(desc))

    def text(self, x, y, t, *a, **k):
        return o_text(self, x, y, tr(t), *a, **k)

    def para(self, x, y, t, *a, **k):
        return o_para(self, x, y, tr(t), *a, **k)

    def box(self, x, y, w, h, label, *a, **k):
        if len(a) >= 7:   # tip given positionally
            a = list(a); a[6] = tr(a[6]); a = tuple(a)
        if "tip" in k:
            k["tip"] = tr(k["tip"])
        label = tr(label)
        extra = WIDEN.get(label, 0)
        return o_box(self, x - extra / 2, y, w + extra, h, label, *a, **k)

    def diamond(self, cx, cy, w, h, label, *a, **k):
        if len(a) >= 5:
            a = list(a); a[4] = tr(a[4]); a = tuple(a)
        if "tip" in k:
            k["tip"] = tr(k["tip"])
        return o_diam(self, cx, cy, w, h, tr(label), *a, **k)

    def ellipse(self, cx, cy, label, *a, **k):
        return o_ell(self, cx, cy, tr(label), *a, **k)

    def card(self, x, y, w, h, color, title=None, *a, **k):
        return o_card(self, x, y, w, h, color, tr(title), *a, **k)

    def add(self, s):
        if 'data-tip="' in s:
            for es, en in RAW.items():
                s = s.replace(es, en)
            # tooltips built with escape(tip) from a Spanish string
            for es, en in TR.items():
                if len(es) > 25 and es in s:
                    s = s.replace(es, _esc_attr(en))
        return o_add(self, s)

    S.__init__, S.text, S.para, S.box, S.diamond, S.ellipse, S.card, S.add = (__init__, text, para, box, diamond,
                                                                              ellipse, card, add)


_patch()


def keys():
    """Same as gen_infografias.keys(), with a wider first column for the English header member_id (PK)."""
    s = gi.Svg("relational-model-keys", 860, 480, "El modelo relacional: tablas, claves primarias y foráneas",
            "Tablas SOCIO y PRESTAMO relacionadas por id_socio.")
    s.title("El modelo relacional: PK y FK")
    cols = [(24, "SOCIO", gi.BLUE, gi.BLUE_D, ["id_socio (PK)", "nombre", "email"], [["101", "Laura Gómez", "laura@mail.com"], ["102", "Carlos Ruiz", "carlos@mail.com"], ["103", "Ana Martínez", "ana@mail.com"]], [125, 105, 150]),
            (470, "PRESTAMO", gi.GREEN, gi.GREEN_D, ["id_prestamo", "id_socio (FK)", "fecha"], [["5001", "101", "2026-10-01"], ["5002", "103", "2026-10-02"], ["5003", "101", "2026-10-05"]], [100, 130, 110])]
    xs = {}
    for x, name, c, cd, head, rows, wd in cols:
        W = sum(wd) + 30
        s.card(x, 66, W, 280, c)
        s.rect(x, 66, W, 44, cd, c, 2, 10)
        s.text(x + W / 2, 94, f"Tabla: {name}", 17, "#fff", True)
        s.rect(x + 12, 124, W - 24, 34, gi.CARD2, None, 0, 4)
        cx = x + 20
        for h, w in zip(head, wd):
            col = gi.ORANGE if "FK" in h else (c if "PK" in h or h == "id_prestamo" else gi.MUTED)
            s.text(cx, 146, h, 13, col, True, "start")
            cx += w
        for r, row in enumerate(rows):
            yy = 168 + r * 40
            s.rect(x + 12, yy, W - 24, 34, "#0f172a" if r % 2 == 0 else gi.CARD, None, 0, 4)
            cx = x + 20
            for k, (v, w) in enumerate(zip(row, wd)):
                col = c if k == 0 and name == "SOCIO" else (gi.ORANGE if name == "PRESTAMO" and k == 1 else gi.INK)
                s.text(cx, yy + 22, v, 13, col, k == 0 or (name == "PRESTAMO" and k == 1), "start")
                cx += w
        xs[name] = (x, W)
    # flecha FK -> PK
    x0, W0 = xs["PRESTAMO"]
    s.add(f'<g class="hot" tabindex="0" data-tip="Cada valor de id_socio en PRESTAMO debe existir en SOCIO: es la integridad referencial. El SGBD rechaza un préstamo del socio 999 si no existe.">')
    s.add(f'<path d="M{x0} 208 C{x0 - 20} 208 {xs["SOCIO"][0] + xs["SOCIO"][1] + 20} 208 {xs["SOCIO"][0] + xs["SOCIO"][1]} 208" stroke="{gi.ORANGE}" stroke-width="2.5" stroke-dasharray="7 5" fill="none"/>')
    s.add(f'<polygon points="{xs["SOCIO"][0] + xs["SOCIO"][1]},208 {xs["SOCIO"][0] + xs["SOCIO"][1] + 11},202 {xs["SOCIO"][0] + xs["SOCIO"][1] + 11},214" fill="{gi.ORANGE}"/>')
    s.add("</g>")
    s.text(24 + 190, 376, "PK: identifica cada fila de forma única", 13, gi.BLUE, True)
    s.text(470 + 180, 376, "FK: referencia la PK de otra tabla", 13, gi.ORANGE, True)
    s.rect(34, 400, 792, 56, "#0f172a", None, 0, 8)
    s.para(430, 424, "La clave foránea apunta a la clave primaria de otra tabla y garantiza la consistencia de los datos.", 13, gi.INK, 740, 18, "middle")
    s.save()


gi.keys = keys

if __name__ == "__main__":
    for n in (sys.argv[1:] or FUNCS):
        getattr(gi, n)()
        print("ok", n)
    import re
    rest = sorted(t for t in _missing if re.search(r"[a-záéíóúñ]{3}", t, re.I))
    if rest:
        print("Strings left as they are (check that they need no translation):")
        for t in rest:
            print("  ", repr(t))
