-- EduGest · script 01 · Reference relational schema (English identifiers)
-- DBMS: Oracle AI Database 26ai Free (also 23ai; works the same on 19c/21c)
-- Run as: EDUGEST
--   sql edugest/Edugest_2026@//localhost:1521/FREEPDB1 @edugest_01_schema.sql

SET DEFINE OFF

-- Re-runnable: drops the tables if they exist (in reverse dependency order).
BEGIN
    FOR t IN (SELECT table_name FROM user_tables
              WHERE table_name IN ('ABSENCE','TEACHES','ENROLMENT','STUDENT','STUDENT_GROUP',
                                   'MODULE','TEACHER','DEPARTMENT','PROGRAMME')) LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS PURGE';
    END LOOP;
END;
/

CREATE TABLE programme (
    programme_code      VARCHAR2(8)   CONSTRAINT pk_programme PRIMARY KEY,
    name         VARCHAR2(100) CONSTRAINT nn_programme_name NOT NULL,
    programme_level          VARCHAR2(8)   DEFAULT 'SUPERIOR' CONSTRAINT nn_programme_level NOT NULL,
    total_hours  NUMBER(4)     CONSTRAINT nn_programme_hours NOT NULL,
    CONSTRAINT ck_programme_level CHECK (programme_level IN ('BASICO','MEDIO','SUPERIOR')),
    CONSTRAINT ck_programme_hours CHECK (total_hours > 0)
);

-- DEPARTMENT and TEACHER reference each other (head_id / department_id):
-- they are created without the head_id foreign key, which is added afterwards with ALTER TABLE.
CREATE TABLE department (
    department_id NUMBER(4)    CONSTRAINT pk_department PRIMARY KEY,
    name          VARCHAR2(60) CONSTRAINT nn_department_name NOT NULL
                                 CONSTRAINT uq_department_name UNIQUE,
    head_id         NUMBER(6)
);

CREATE TABLE teacher (
    teacher_id     NUMBER(6)     CONSTRAINT pk_teacher PRIMARY KEY,
    id_card             CHAR(9)       CONSTRAINT nn_teacher_id_card NOT NULL
                                  CONSTRAINT uq_teacher_id_card UNIQUE,
    name          VARCHAR2(40)  CONSTRAINT nn_teacher_name NOT NULL,
    surnames       VARCHAR2(80)  CONSTRAINT nn_teacher_surnames NOT NULL,
    email           VARCHAR2(100) CONSTRAINT uq_teacher_email UNIQUE,
    start_date      DATE          DEFAULT TRUNC(SYSDATE) CONSTRAINT nn_teacher_start NOT NULL,
    specialism    VARCHAR2(80),
    department_id NUMBER(4)     CONSTRAINT nn_teacher_dept NOT NULL,
    CONSTRAINT fk_teacher_department FOREIGN KEY (department_id)
        REFERENCES department (department_id)
);

ALTER TABLE department ADD CONSTRAINT fk_department_head
    FOREIGN KEY (head_id) REFERENCES teacher (teacher_id);

CREATE TABLE module (
    module_id  NUMBER(6)     CONSTRAINT pk_module PRIMARY KEY,
    code     CHAR(4)       CONSTRAINT nn_module_code NOT NULL,
    name     VARCHAR2(100) CONSTRAINT nn_module_name NOT NULL,
    programme_code  VARCHAR2(8)   CONSTRAINT nn_module_programme NOT NULL,
    course_year      NUMBER(1)     CONSTRAINT nn_module_year NOT NULL,
    hours      NUMBER(4)     CONSTRAINT nn_module_hours NOT NULL,
    CONSTRAINT uq_module_code_programme UNIQUE (code, programme_code),
    CONSTRAINT ck_module_year CHECK (course_year IN (1, 2)),
    CONSTRAINT ck_module_hours CHECK (hours > 0),
    CONSTRAINT fk_module_programme FOREIGN KEY (programme_code) REFERENCES programme (programme_code)
);

CREATE TABLE student_group (
    group_code  VARCHAR2(8) CONSTRAINT pk_student_group PRIMARY KEY,
    programme_code  VARCHAR2(8) CONSTRAINT nn_group_programme NOT NULL,
    course_year      NUMBER(1)   CONSTRAINT nn_group_year NOT NULL,
    shift      CHAR(1)     CONSTRAINT nn_group_shift NOT NULL,
    tutor_id   NUMBER(6)   CONSTRAINT uq_group_tutor UNIQUE,
    CONSTRAINT ck_group_year CHECK (course_year IN (1, 2)),
    CONSTRAINT ck_group_shift CHECK (shift IN ('M', 'T')),
    CONSTRAINT fk_group_programme FOREIGN KEY (programme_code) REFERENCES programme (programme_code),
    CONSTRAINT fk_group_tutor FOREIGN KEY (tutor_id)  REFERENCES teacher (teacher_id)
);

CREATE TABLE student (
    student_id         NUMBER(6)     CONSTRAINT pk_student PRIMARY KEY,
    student_number               CHAR(8)       CONSTRAINT nn_student_number NOT NULL
                                    CONSTRAINT uq_student_number UNIQUE,
    id_card               CHAR(9)       CONSTRAINT uq_student_id_card UNIQUE,
    name            VARCHAR2(40)  CONSTRAINT nn_student_name NOT NULL,
    surnames         VARCHAR2(80)  CONSTRAINT nn_student_surnames NOT NULL,
    birth_date  DATE          CONSTRAINT nn_student_birth NOT NULL,
    email             VARCHAR2(100),
    phone          VARCHAR2(15),
    town         VARCHAR2(60),
    group_code         VARCHAR2(8),
    CONSTRAINT fk_student_group FOREIGN KEY (group_code) REFERENCES student_group (group_code)
);

CREATE TABLE enrolment (
    enrolment_id    NUMBER(8)   CONSTRAINT pk_enrolment PRIMARY KEY,
    student_id       NUMBER(6)   CONSTRAINT nn_enrolment_student NOT NULL,
    module_id       NUMBER(6)   CONSTRAINT nn_enrolment_module NOT NULL,
    academic_year CHAR(7)     CONSTRAINT nn_enrolment_year NOT NULL,
    enrolment_date DATE        DEFAULT TRUNC(SYSDATE) CONSTRAINT nn_enrolment_date NOT NULL,
    attempt    NUMBER(1)   DEFAULT 1 CONSTRAINT nn_enrolment_attempt NOT NULL,
    final_mark      NUMBER(4,2),
    CONSTRAINT uq_enrolment UNIQUE (student_id, module_id, academic_year),
    CONSTRAINT ck_enrolment_attempt CHECK (attempt BETWEEN 1 AND 4),
    CONSTRAINT ck_enrolment_mark CHECK (final_mark BETWEEN 0 AND 10),
    CONSTRAINT ck_enrolment_mark25 CHECK (MOD(final_mark * 4, 1) = 0),
    CONSTRAINT fk_enrolment_student FOREIGN KEY (student_id) REFERENCES student (student_id),
    CONSTRAINT fk_enrolment_module FOREIGN KEY (module_id) REFERENCES module (module_id)
);

CREATE TABLE teaches (
    module_id        NUMBER(6)    NOT NULL,
    group_code        VARCHAR2(8)  NOT NULL,
    academic_year  CHAR(7)      NOT NULL,
    teacher_id      NUMBER(6)    CONSTRAINT nn_teaches_teacher NOT NULL,
    weekly_hours  NUMBER(2)    CONSTRAINT nn_teaches_hours NOT NULL,
    CONSTRAINT pk_teaches PRIMARY KEY (module_id, group_code, academic_year),
    CONSTRAINT ck_teaches_hours CHECK (weekly_hours BETWEEN 1 AND 20),
    CONSTRAINT fk_teaches_module   FOREIGN KEY (module_id)   REFERENCES module (module_id),
    CONSTRAINT fk_teaches_group    FOREIGN KEY (group_code)   REFERENCES student_group (group_code),
    CONSTRAINT fk_teaches_teacher FOREIGN KEY (teacher_id) REFERENCES teacher (teacher_id)
);

CREATE TABLE absence (
    absence_id      NUMBER(8)  CONSTRAINT pk_absence PRIMARY KEY,
    enrolment_id  NUMBER(8)  CONSTRAINT nn_absence_enrolment NOT NULL,
    absence_date         DATE       CONSTRAINT nn_absence_date NOT NULL,
    hours         NUMBER(1)  DEFAULT 1 CONSTRAINT nn_absence_hours NOT NULL,
    justified   CHAR(1)    DEFAULT 'N' CONSTRAINT nn_absence_justified NOT NULL,
    CONSTRAINT uq_absence UNIQUE (enrolment_id, absence_date),
    CONSTRAINT ck_absence_hours CHECK (hours BETWEEN 1 AND 8),
    CONSTRAINT ck_absence_justified CHECK (justified IN ('S', 'N')),
    CONSTRAINT fk_absence_enrolment FOREIGN KEY (enrolment_id) REFERENCES enrolment (enrolment_id)
);

-- Indexes on foreign keys (Oracle does not create them automatically).
-- Foreign keys already covered by a UNIQUE or PRIMARY KEY constraint need no extra index.
CREATE INDEX ix_teacher_department ON teacher (department_id);
CREATE INDEX ix_department_head     ON department (head_id);
CREATE INDEX ix_module_programme          ON module (programme_code);
CREATE INDEX ix_group_programme           ON student_group (programme_code);
CREATE INDEX ix_student_group          ON student (group_code);
CREATE INDEX ix_enrolment_module      ON enrolment (module_id);
CREATE INDEX ix_teaches_group         ON teaches (group_code);
CREATE INDEX ix_teaches_teacher      ON teaches (teacher_id);

COMMENT ON TABLE programme            IS 'Vocational programmes taught at the school';
COMMENT ON TABLE department     IS 'Teaching departments; head_id is one of their teachers';
COMMENT ON TABLE teacher         IS 'School teaching staff';
COMMENT ON TABLE module           IS 'Modules of each programme (the same code can appear in several programmes)';
COMMENT ON TABLE student_group            IS 'Student groups; a teacher tutors at most one group';
COMMENT ON TABLE student           IS 'Students; group_code is null until a group is assigned';
COMMENT ON TABLE enrolment        IS 'Enrolment of a student in a module in an academic year';
COMMENT ON TABLE teaches          IS 'Teacher who teaches a module to a group in an academic year';
COMMENT ON TABLE absence IS 'Absences, each one referring to an enrolment';
COMMENT ON COLUMN enrolment.final_mark      IS 'From 0 to 10 in steps of 0.25; null if not yet marked';
COMMENT ON COLUMN absence.justified IS 'S = justified (sí), N = not justified';

PROMPT EDUGEST schema created.
