-- EduGest · script 00 · Creates the EDUGEST user (schema)
-- DBMS: Oracle AI Database 26ai Free (also 23ai, 21c and 19c)
-- Run as: SYSTEM, connected to the FREEPDB1 PDB
--   sql system/<password>@//localhost:1521/FREEPDB1 @edugest_00_user.sql

WHENEVER SQLERROR CONTINUE
-- Makes the script re-runnable: if the user exists, it is dropped with all its objects.
DROP USER edugest CASCADE;
WHENEVER SQLERROR EXIT SQL.SQLCODE

CREATE USER edugest IDENTIFIED BY "Edugest_2026"
    DEFAULT TABLESPACE users
    QUOTA UNLIMITED ON users;

-- DB_DEVELOPER_ROLE (available since 21c) bundles the usual developer privileges.
-- On 19c, grant these instead: CONNECT, RESOURCE, CREATE VIEW, CREATE SEQUENCE.
GRANT DB_DEVELOPER_ROLE TO edugest;

PROMPT EDUGEST user created. Password: Edugest_2026 (classroom only; change it in any other environment).
