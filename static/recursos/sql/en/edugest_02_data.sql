-- EduGest · script 02 · Sample data for the 2025-26 academic year (English identifiers)
-- All personal data is FICTITIOUS. Data values are kept in Spanish, as in the original school.
-- Run as: EDUGEST (after script 01)
--   sql edugest/Edugest_2026@//localhost:1521/FREEPDB1 @edugest_02_data.sql

SET DEFINE OFF
SET FEEDBACK OFF

-- Cases for practising outer joins and null values:
--   Matemáticas has no teachers or head · SMR has no modules or groups · 2ASIR has no students, tutor or modules
--   teachers 108 to 112 teach nothing (108 is the only one from Informática) · students 30, 31 and 32 have no group or enrolments
--   4 students without id_card, 3 without email, 5 without phone · 6 unmarked final marks (NULL)

-- PROGRAMME
INSERT INTO programme (programme_code, name, programme_level, total_hours) VALUES ('DAM', 'Desarrollo de Aplicaciones Multiplataforma', 'SUPERIOR', 2000);
INSERT INTO programme (programme_code, name, programme_level, total_hours) VALUES ('DAW', 'Desarrollo de Aplicaciones Web', 'SUPERIOR', 2000);
INSERT INTO programme (programme_code, name, programme_level, total_hours) VALUES ('ASIR', 'Administración de Sistemas Informáticos en Red', 'SUPERIOR', 2000);
INSERT INTO programme (programme_code, name, programme_level, total_hours) VALUES ('SMR', 'Sistemas Microinformáticos y Redes', 'MEDIO', 2000);

-- DEPARTMENT (the head is set later, once the teachers exist)
INSERT INTO department (department_id, name) VALUES (1, 'Informática y Comunicaciones');
INSERT INTO department (department_id, name) VALUES (2, 'Formación y Orientación Laboral');
INSERT INTO department (department_id, name) VALUES (3, 'Inglés');
INSERT INTO department (department_id, name) VALUES (4, 'Matemáticas');
INSERT INTO department (department_id, name) VALUES (5, 'Administración y Gestión');

-- TEACHER
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (101, '21456789C', 'Marta', 'Soler Ivars', 'msoler@edugest.es', DATE '2009-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (102, '33615724M', 'Javier', 'Pastor Gil', 'jpastor@edugest.es', DATE '2012-09-01', 'Sistemas y Aplicaciones Informáticas', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (103, '45120387E', 'Lucía', 'Ferrándiz Mora', 'lferrandiz@edugest.es', DATE '2015-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (104, '48903165J', 'Andrés', 'Navarro Ruiz', 'anavarro@edugest.es', DATE '2016-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (105, '52741098M', 'Elena', 'Brotons Sala', 'ebrotons@edugest.es', DATE '2017-09-01', 'Sistemas y Aplicaciones Informáticas', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (106, '39286514F', 'Raúl', 'Cano Vidal', 'rcano@edugest.es', DATE '2018-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (107, '74318260Q', 'Nuria', 'Gómez Pérez', 'ngomez@edugest.es', DATE '2019-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (108, '53067941H', 'Pablo', 'Lillo Martí', 'plillo@edugest.es', DATE '2021-09-01', 'Informática', 1);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (109, '21369874E', 'Carmen', 'Ortiz Llorca', 'cortiz@edugest.es', DATE '2010-09-01', 'Formación y Orientación Laboral', 2);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (110, '46852309K', 'Sergio', 'Ramos Climent', 'sramos@edugest.es', DATE '2020-09-01', 'Formación y Orientación Laboral', 2);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (111, '71520846T', 'Laura', 'Vicent Ribes', 'lvicent@edugest.es', DATE '2016-09-01', 'Inglés', 3);
INSERT INTO teacher (teacher_id, id_card, name, surnames, email, start_date, specialism, department_id) VALUES (112, '37094512C', 'David', 'Esteve Juan', 'desteve@edugest.es', DATE '2018-09-01', 'Administración de Empresas', 5);

-- Heads of department
UPDATE department SET head_id = 101 WHERE department_id = 1;
UPDATE department SET head_id = 109 WHERE department_id = 2;
UPDATE department SET head_id = 111 WHERE department_id = 3;
UPDATE department SET head_id = 112 WHERE department_id = 5;

-- MODULE
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (1, '0483', 'Sistemas informáticos', 'DAM', 1, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (2, '0484', 'Bases de datos', 'DAM', 1, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (3, '0485', 'Programación', 'DAM', 1, 256);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (4, '0487', 'Entornos de desarrollo', 'DAM', 1, 96);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (5, '0373', 'Lenguajes de marcas y sistemas de gestión de información', 'DAM', 1, 128);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (6, '0486', 'Acceso a datos', 'DAM', 2, 120);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (7, '0488', 'Desarrollo de interfaces', 'DAM', 2, 120);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (8, '0489', 'Programación multimedia y dispositivos móviles', 'DAM', 2, 100);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (9, '0490', 'Programación de servicios y procesos', 'DAM', 2, 80);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (10, '0491', 'Sistemas de gestión empresarial', 'DAM', 2, 100);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (11, '0483', 'Sistemas informáticos', 'DAW', 1, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (12, '0484', 'Bases de datos', 'DAW', 1, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (13, '0485', 'Programación', 'DAW', 1, 256);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (14, '0487', 'Entornos de desarrollo', 'DAW', 1, 96);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (15, '0373', 'Lenguajes de marcas y sistemas de gestión de información', 'DAW', 1, 128);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (16, '0612', 'Desarrollo web en entorno cliente', 'DAW', 2, 140);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (17, '0613', 'Desarrollo web en entorno servidor', 'DAW', 2, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (18, '0614', 'Despliegue de aplicaciones web', 'DAW', 2, 80);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (19, '0615', 'Diseño de interfaces web', 'DAW', 2, 120);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (20, '0369', 'Implantación de sistemas operativos', 'ASIR', 1, 224);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (21, '0370', 'Planificación y administración de redes', 'ASIR', 1, 192);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (22, '0371', 'Fundamentos de hardware', 'ASIR', 1, 96);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (23, '0372', 'Gestión de bases de datos', 'ASIR', 1, 160);
INSERT INTO module (module_id, code, name, programme_code, course_year, hours) VALUES (24, '0373', 'Lenguajes de marcas y sistemas de gestión de información', 'ASIR', 1, 96);

-- STUDENT_GROUP
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('1DAM', 'DAM', 1, 'M', 103);
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('2DAM', 'DAM', 2, 'M', 104);
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('1DAW', 'DAW', 1, 'T', 106);
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('2DAW', 'DAW', 2, 'T', 107);
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('1ASIR', 'ASIR', 1, 'M', 105);
INSERT INTO student_group (group_code, programme_code, course_year, shift, tutor_id) VALUES ('2ASIR', 'ASIR', 2, 'M', NULL);

-- STUDENT
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (1, '10450037', '55568986C', 'Adrián', 'Ferri Baeza', DATE '2006-10-18', 'adrianferri1@alu.edugest.es', '610608088', 'Alicante', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (2, '10450074', '44154098D', 'Rubén', 'Iborra Ferri', DATE '2005-11-01', 'rubeniborra2@alu.edugest.es', '699695434', 'Elche', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (3, '10450111', '50814806D', 'Noelia', 'Verdú Espí', DATE '2004-06-25', 'noeliaverdu3@alu.edugest.es', '660587809', 'Sant Joan d''Alacant', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (4, '10450148', '36608302F', 'Paula', 'Ferri Baeza', DATE '2005-01-10', 'paulaferri4@alu.edugest.es', NULL, 'Alicante', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (5, '10450185', NULL, 'Andrea', 'Brotons Soriano', DATE '2006-02-19', 'andreabrotons5@alu.edugest.es', '639572864', 'Alicante', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (6, '10450222', '76096799B', 'Tomás', 'Cerdá Pérez', DATE '2006-04-03', 'tomascerda6@alu.edugest.es', '659376353', 'Alicante', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (7, '10450259', '63874840E', 'Valeria', 'Quiles Marco', DATE '2004-01-20', 'valeriaquiles7@alu.edugest.es', '661054227', 'Sant Joan d''Alacant', '1DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (8, '10450296', '75326361G', 'Iván', 'Ripoll Agulló', DATE '2003-05-01', NULL, '645665668', 'Sant Joan d''Alacant', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (9, '10450333', '73361397E', 'Martina', 'Alemany Vidal', DATE '2005-04-18', 'martinaalemany9@alu.edugest.es', '686052214', 'Mutxamel', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (10, '10450370', '72926056W', 'Nerea', 'Cerdá Tomás', DATE '2005-08-04', 'nereacerda10@alu.edugest.es', NULL, 'San Vicente del Raspeig', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (11, '10450407', '35988837R', 'Hugo', 'Brotons Iborra', DATE '2005-12-17', 'hugobrotons11@alu.edugest.es', '678897218', 'Mutxamel', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (12, '10450444', '76691674Z', 'Lucía', 'Belda Quiles', DATE '2003-11-07', 'luciabelda12@alu.edugest.es', '630313272', 'San Vicente del Raspeig', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (13, '10450481', '42952289L', 'María', 'Domènech Quiles', DATE '2005-01-25', 'mariadomenech13@alu.edugest.es', '675664399', 'Alicante', '2DAM');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (14, '10450518', NULL, 'Carla', 'Valero Cerdá', DATE '2004-07-08', 'carlavalero14@alu.edugest.es', '676159146', 'Alicante', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (15, '10450555', '81650191F', 'Manuel', 'Soriano Domènech', DATE '2006-12-25', 'manuelsoriano15@alu.edugest.es', '621760503', 'Alicante', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (16, '10450592', '70999142M', 'Julia', 'Espí Marco', DATE '2006-12-01', 'juliaespi16@alu.edugest.es', NULL, 'Alicante', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (17, '10450629', '60348093A', 'Jorge', 'Iborra Alemany', DATE '2001-06-01', 'jorgeiborra17@alu.edugest.es', '674289054', 'El Campello', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (18, '10450666', '49697044R', 'Daniel', 'Alemany Pérez', DATE '2001-08-22', 'danielalemany18@alu.edugest.es', '664181554', 'El Campello', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (19, '10450703', '39045995E', 'Alba', 'Torregrosa Planelles', DATE '2006-12-21', NULL, '618940629', 'Mutxamel', '1DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (20, '10450740', '88394946N', 'Mateo', 'Sala Brotons', DATE '2003-04-09', 'mateosala20@alu.edugest.es', '628385636', 'Alicante', '2DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (21, '10450777', '77743897X', 'Elena', 'Carbonell Soriano', DATE '2005-06-21', 'elenacarbonell21@alu.edugest.es', '633510324', 'El Campello', '2DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (22, '10450814', '67092848P', 'Sofía', 'Planelles Marco', DATE '2004-07-13', 'sofiaplanelles22@alu.edugest.es', NULL, 'Elche', '2DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (23, '10450851', NULL, 'Sara', 'Amorós Guillem', DATE '2000-08-07', 'saraamoros23@alu.edugest.es', '631556041', 'Mutxamel', '2DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (24, '10450888', '45790750G', 'Nicolás', 'Verdú Castelló', DATE '2005-05-11', 'nicolasverdu24@alu.edugest.es', '622738887', 'Alicante', '2DAW');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (25, '10450925', '35139701W', 'Diego', 'Iborra Torregrosa', DATE '2005-09-04', 'diegoiborra25@alu.edugest.es', '646908920', 'San Vicente del Raspeig', '1ASIR');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (26, '10450962', '84488652S', 'Víctor', 'Tomás Guillem', DATE '2006-12-06', 'victortomas26@alu.edugest.es', '627804543', 'Elche', '1ASIR');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (27, '10450999', '73837603J', 'Álex', 'Tomás Vidal', DATE '2006-09-20', 'alextomas27@alu.edugest.es', '657158423', 'Mutxamel', '1ASIR');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (28, '10451036', '63186554B', 'Pablo', 'Amorós Carbonell', DATE '2006-10-21', 'pabloamoros28@alu.edugest.es', NULL, 'Alicante', '1ASIR');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (29, '10451073', '52535505D', 'Aitana', 'Pascual Brotons', DATE '2006-07-10', 'aitanapascual29@alu.edugest.es', '686824567', 'Alicante', '1ASIR');
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (30, '10451110', '24667071P', 'Zoe', 'Iborra Valero', DATE '2006-06-22', NULL, '639706969', 'Sant Joan d''Alacant', NULL);
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (31, '10451147', '31233407M', 'Lucas', 'Agulló Cerdá', DATE '2006-04-18', 'lucasagullo31@alu.edugest.es', '627202308', 'Alicante', NULL);
INSERT INTO student (student_id, student_number, id_card, name, surnames, birth_date, email, phone, town, group_code) VALUES (32, '10451184', NULL, 'Irene', 'Belda Iborra', DATE '2006-07-28', 'irenebelda32@alu.edugest.es', '642961184', 'Mutxamel', NULL);

-- ENROLMENT
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10001, 1, 1, '2025-26', DATE '2025-09-12', 1, 8.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10002, 1, 2, '2025-26', DATE '2025-09-13', 1, 4.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10003, 1, 3, '2025-26', DATE '2025-09-14', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10004, 1, 4, '2025-26', DATE '2025-09-15', 1, 4.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10005, 1, 5, '2025-26', DATE '2025-09-08', 1, 6.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10006, 2, 1, '2025-26', DATE '2025-09-15', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10007, 2, 2, '2025-26', DATE '2025-09-08', 1, 4.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10008, 2, 3, '2025-26', DATE '2025-09-09', 1, 4.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10009, 2, 4, '2025-26', DATE '2025-09-10', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10010, 2, 5, '2025-26', DATE '2025-09-11', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10011, 3, 1, '2025-26', DATE '2025-09-10', 1, 3.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10012, 3, 2, '2025-26', DATE '2025-09-11', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10013, 3, 3, '2025-26', DATE '2025-09-12', 1, 6.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10014, 3, 4, '2025-26', DATE '2025-09-13', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10015, 3, 5, '2025-26', DATE '2025-09-14', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10016, 4, 1, '2025-26', DATE '2025-09-13', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10017, 4, 2, '2025-26', DATE '2025-09-14', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10018, 4, 3, '2025-26', DATE '2025-09-15', 1, 3.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10019, 4, 4, '2025-26', DATE '2025-09-08', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10020, 4, 5, '2025-26', DATE '2025-09-09', 1, 9.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10021, 5, 1, '2025-26', DATE '2025-09-08', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10022, 5, 2, '2025-26', DATE '2025-09-09', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10023, 5, 3, '2025-26', DATE '2025-09-10', 1, 4.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10024, 5, 4, '2025-26', DATE '2025-09-11', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10025, 5, 5, '2025-26', DATE '2025-09-12', 1, 8.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10026, 6, 1, '2025-26', DATE '2025-09-11', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10027, 6, 2, '2025-26', DATE '2025-09-12', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10028, 6, 3, '2025-26', DATE '2025-09-13', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10029, 6, 4, '2025-26', DATE '2025-09-14', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10030, 6, 5, '2025-26', DATE '2025-09-15', 1, 8.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10031, 7, 1, '2025-26', DATE '2025-09-14', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10032, 7, 2, '2025-26', DATE '2025-09-15', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10033, 7, 3, '2025-26', DATE '2025-09-08', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10034, 7, 4, '2025-26', DATE '2025-09-09', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10035, 7, 5, '2025-26', DATE '2025-09-10', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10036, 8, 6, '2025-26', DATE '2025-09-14', 1, 7.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10037, 8, 7, '2025-26', DATE '2025-09-15', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10038, 8, 8, '2025-26', DATE '2025-09-08', 1, 4.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10039, 8, 9, '2025-26', DATE '2025-09-09', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10040, 8, 10, '2025-26', DATE '2025-09-10', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10041, 9, 6, '2025-26', DATE '2025-09-09', 1, 9.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10042, 9, 7, '2025-26', DATE '2025-09-10', 1, 8.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10043, 9, 8, '2025-26', DATE '2025-09-11', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10044, 9, 9, '2025-26', DATE '2025-09-12', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10045, 9, 10, '2025-26', DATE '2025-09-13', 1, 9.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10046, 10, 6, '2025-26', DATE '2025-09-12', 1, 9.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10047, 10, 7, '2025-26', DATE '2025-09-13', 1, 2.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10048, 10, 8, '2025-26', DATE '2025-09-14', 1, 9.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10049, 10, 9, '2025-26', DATE '2025-09-15', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10050, 10, 10, '2025-26', DATE '2025-09-08', 1, 3.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10051, 10, 1, '2025-26', DATE '2025-09-15', 2, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10052, 11, 6, '2025-26', DATE '2025-09-15', 1, 4.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10053, 11, 7, '2025-26', DATE '2025-09-08', 1, 7.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10054, 11, 8, '2025-26', DATE '2025-09-09', 1, 7.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10055, 11, 9, '2025-26', DATE '2025-09-10', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10056, 11, 10, '2025-26', DATE '2025-09-11', 1, 3.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10057, 11, 5, '2025-26', DATE '2025-09-14', 2, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10058, 12, 6, '2025-26', DATE '2025-09-10', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10059, 12, 7, '2025-26', DATE '2025-09-11', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10060, 12, 8, '2025-26', DATE '2025-09-12', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10061, 12, 9, '2025-26', DATE '2025-09-13', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10062, 12, 10, '2025-26', DATE '2025-09-14', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10063, 12, 3, '2025-26', DATE '2025-09-15', 2, 2.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10064, 13, 6, '2025-26', DATE '2025-09-13', 1, 2.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10065, 13, 7, '2025-26', DATE '2025-09-14', 1, 2.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10066, 13, 8, '2025-26', DATE '2025-09-15', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10067, 13, 9, '2025-26', DATE '2025-09-08', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10068, 13, 10, '2025-26', DATE '2025-09-09', 1, 7.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10069, 14, 11, '2025-26', DATE '2025-09-13', 1, 3.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10070, 14, 12, '2025-26', DATE '2025-09-14', 1, 5.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10071, 14, 13, '2025-26', DATE '2025-09-15', 1, 4.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10072, 14, 14, '2025-26', DATE '2025-09-08', 1, 8.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10073, 14, 15, '2025-26', DATE '2025-09-09', 1, 4.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10074, 15, 11, '2025-26', DATE '2025-09-08', 1, 3.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10075, 15, 12, '2025-26', DATE '2025-09-09', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10076, 15, 13, '2025-26', DATE '2025-09-10', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10077, 15, 14, '2025-26', DATE '2025-09-11', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10078, 15, 15, '2025-26', DATE '2025-09-12', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10079, 16, 11, '2025-26', DATE '2025-09-11', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10080, 16, 12, '2025-26', DATE '2025-09-12', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10081, 16, 13, '2025-26', DATE '2025-09-13', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10082, 16, 14, '2025-26', DATE '2025-09-14', 1, 8.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10083, 16, 15, '2025-26', DATE '2025-09-15', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10084, 17, 11, '2025-26', DATE '2025-09-14', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10085, 17, 12, '2025-26', DATE '2025-09-15', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10086, 17, 13, '2025-26', DATE '2025-09-08', 1, 4.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10087, 17, 14, '2025-26', DATE '2025-09-09', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10088, 17, 15, '2025-26', DATE '2025-09-10', 1, 8.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10089, 18, 11, '2025-26', DATE '2025-09-09', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10090, 18, 12, '2025-26', DATE '2025-09-10', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10091, 18, 13, '2025-26', DATE '2025-09-11', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10092, 18, 14, '2025-26', DATE '2025-09-12', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10093, 18, 15, '2025-26', DATE '2025-09-13', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10094, 19, 11, '2025-26', DATE '2025-09-12', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10095, 19, 12, '2025-26', DATE '2025-09-13', 1, 5.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10096, 19, 13, '2025-26', DATE '2025-09-14', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10097, 19, 14, '2025-26', DATE '2025-09-15', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10098, 19, 15, '2025-26', DATE '2025-09-08', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10099, 20, 16, '2025-26', DATE '2025-09-12', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10100, 20, 17, '2025-26', DATE '2025-09-13', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10101, 20, 18, '2025-26', DATE '2025-09-14', 1, 7.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10102, 20, 19, '2025-26', DATE '2025-09-15', 1, 9.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10103, 21, 16, '2025-26', DATE '2025-09-15', 1, 8.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10104, 21, 17, '2025-26', DATE '2025-09-08', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10105, 21, 18, '2025-26', DATE '2025-09-09', 1, 1.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10106, 21, 19, '2025-26', DATE '2025-09-10', 1, 4.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10107, 22, 16, '2025-26', DATE '2025-09-10', 1, 5.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10108, 22, 17, '2025-26', DATE '2025-09-11', 1, 5.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10109, 22, 18, '2025-26', DATE '2025-09-12', 1, 4.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10110, 22, 19, '2025-26', DATE '2025-09-13', 1, 7.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10111, 23, 16, '2025-26', DATE '2025-09-13', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10112, 23, 17, '2025-26', DATE '2025-09-14', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10113, 23, 18, '2025-26', DATE '2025-09-15', 1, 3.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10114, 23, 19, '2025-26', DATE '2025-09-08', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10115, 24, 16, '2025-26', DATE '2025-09-08', 1, 5.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10116, 24, 17, '2025-26', DATE '2025-09-09', 1, 5.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10117, 24, 18, '2025-26', DATE '2025-09-10', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10118, 24, 19, '2025-26', DATE '2025-09-11', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10119, 25, 20, '2025-26', DATE '2025-09-15', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10120, 25, 21, '2025-26', DATE '2025-09-08', 1, 8.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10121, 25, 22, '2025-26', DATE '2025-09-09', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10122, 25, 23, '2025-26', DATE '2025-09-10', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10123, 25, 24, '2025-26', DATE '2025-09-11', 1, 3.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10124, 26, 20, '2025-26', DATE '2025-09-10', 1, 8.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10125, 26, 21, '2025-26', DATE '2025-09-11', 1, 7.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10126, 26, 22, '2025-26', DATE '2025-09-12', 1, 8.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10127, 26, 23, '2025-26', DATE '2025-09-13', 1, 6.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10128, 26, 24, '2025-26', DATE '2025-09-14', 1, 8.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10129, 27, 20, '2025-26', DATE '2025-09-13', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10130, 27, 21, '2025-26', DATE '2025-09-14', 1, 6.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10131, 27, 22, '2025-26', DATE '2025-09-15', 1, 4.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10132, 27, 23, '2025-26', DATE '2025-09-08', 1, 9.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10133, 27, 24, '2025-26', DATE '2025-09-09', 1, 6.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10134, 28, 20, '2025-26', DATE '2025-09-08', 1, 6.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10135, 28, 21, '2025-26', DATE '2025-09-09', 1, NULL);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10136, 28, 22, '2025-26', DATE '2025-09-10', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10137, 28, 23, '2025-26', DATE '2025-09-11', 1, 1.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10138, 28, 24, '2025-26', DATE '2025-09-12', 1, 6.75);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10139, 29, 20, '2025-26', DATE '2025-09-11', 1, 7.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10140, 29, 21, '2025-26', DATE '2025-09-12', 1, 9.25);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10141, 29, 22, '2025-26', DATE '2025-09-13', 1, 7.5);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10142, 29, 23, '2025-26', DATE '2025-09-14', 1, 8.0);
INSERT INTO enrolment (enrolment_id, student_id, module_id, academic_year, enrolment_date, attempt, final_mark) VALUES (10143, 29, 24, '2025-26', DATE '2025-09-15', 1, 10.0);

-- TEACHES
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (1, '1DAM', '2025-26', 101, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (2, '1DAM', '2025-26', 101, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (3, '1DAM', '2025-26', 103, 8);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (4, '1DAM', '2025-26', 102, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (5, '1DAM', '2025-26', 104, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (6, '2DAM', '2025-26', 103, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (7, '2DAM', '2025-26', 104, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (8, '2DAM', '2025-26', 106, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (9, '2DAM', '2025-26', 103, 2);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (10, '2DAM', '2025-26', 102, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (11, '1DAW', '2025-26', 101, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (12, '1DAW', '2025-26', 102, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (13, '1DAW', '2025-26', 106, 8);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (14, '1DAW', '2025-26', 104, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (15, '1DAW', '2025-26', 104, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (16, '2DAW', '2025-26', 106, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (17, '2DAW', '2025-26', 107, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (18, '2DAW', '2025-26', 107, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (19, '2DAW', '2025-26', 107, 4);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (20, '1ASIR', '2025-26', 105, 7);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (21, '1ASIR', '2025-26', 105, 6);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (22, '1ASIR', '2025-26', 105, 3);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (23, '1ASIR', '2025-26', 102, 5);
INSERT INTO teaches (module_id, group_code, academic_year, teacher_id, weekly_hours) VALUES (24, '1ASIR', '2025-26', 105, 3);

-- ABSENCE
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (1, 10060, DATE '2025-10-31', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (2, 10045, DATE '2026-02-25', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (3, 10034, DATE '2025-09-22', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (4, 10035, DATE '2025-09-26', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (5, 10013, DATE '2025-09-30', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (6, 10120, DATE '2025-10-08', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (7, 10033, DATE '2025-10-15', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (8, 10101, DATE '2025-10-20', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (9, 10040, DATE '2025-10-21', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (10, 10048, DATE '2025-11-06', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (11, 10069, DATE '2025-11-13', 2, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (12, 10044, DATE '2026-04-29', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (13, 10053, DATE '2025-11-19', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (14, 10051, DATE '2025-11-25', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (15, 10027, DATE '2025-12-03', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (16, 10104, DATE '2025-12-16', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (17, 10136, DATE '2025-10-10', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (18, 10114, DATE '2026-01-06', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (19, 10076, DATE '2026-01-14', 2, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (20, 10066, DATE '2026-01-20', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (21, 10133, DATE '2026-01-21', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (22, 10123, DATE '2026-01-27', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (23, 10003, DATE '2026-02-04', 3, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (24, 10072, DATE '2026-02-05', 3, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (25, 10047, DATE '2026-02-10', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (26, 10121, DATE '2026-02-11', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (27, 10049, DATE '2026-02-16', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (28, 10096, DATE '2026-02-18', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (29, 10037, DATE '2026-02-23', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (30, 10082, DATE '2026-03-04', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (31, 10143, DATE '2025-10-29', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (32, 10028, DATE '2026-03-10', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (33, 10044, DATE '2026-03-11', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (34, 10130, DATE '2026-03-12', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (35, 10102, DATE '2026-03-17', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (36, 10129, DATE '2025-09-29', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (37, 10125, DATE '2026-03-18', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (38, 10003, DATE '2026-03-19', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (39, 10099, DATE '2025-09-18', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (40, 10107, DATE '2026-03-24', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (41, 10092, DATE '2026-03-25', 3, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (42, 10110, DATE '2026-04-08', 1, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (43, 10108, DATE '2026-04-14', 2, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (44, 10071, DATE '2026-04-21', 1, 'N');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (45, 10004, DATE '2026-05-08', 2, 'S');
INSERT INTO absence (absence_id, enrolment_id, absence_date, hours, justified) VALUES (46, 10100, DATE '2026-05-13', 2, 'S');

COMMIT;
SET FEEDBACK ON

-- Row counts (must match the guide)
SELECT 'department' AS table_name, COUNT(*) AS row_count FROM department UNION ALL
SELECT 'teacher', COUNT(*) FROM teacher UNION ALL
SELECT 'programme', COUNT(*) FROM programme UNION ALL
SELECT 'module', COUNT(*) FROM module UNION ALL
SELECT 'student_group', COUNT(*) FROM student_group UNION ALL
SELECT 'student', COUNT(*) FROM student UNION ALL
SELECT 'enrolment', COUNT(*) FROM enrolment UNION ALL
SELECT 'teaches', COUNT(*) FROM teaches UNION ALL
SELECT 'absence', COUNT(*) FROM absence;
