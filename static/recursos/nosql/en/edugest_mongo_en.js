// EduGest · document version for MongoDB Community Server 8.0 (English field names)
// Generated from the same Oracle tables (fictitious data, 2025-26). Data values are kept in Spanish.
// Load:  docker exec -i mongo8 mongosh < edugest_mongo_en.js
// Creates the "edugest" database with three collections: student_records, teachers and programmes.

db = db.getSiblingDB('edugest');
db.student_records.drop(); db.teachers.drop(); db.programmes.drop();

db.student_records.insertMany([
{
  _id: 1,
  studentNumber: '10450037',
  idCard: '55568986C',
  name: 'Adrián',
  surnames: 'Ferri Baeza',
  birthDate: ISODate('2006-10-18'),
  town: 'Alicante',
  contact: { email: 'adrianferri1@alu.edugest.es', phone: '610608088' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-02-04'), hours: 3, justified: true }, { date: ISODate('2026-03-19'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-05-08'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 2,
  studentNumber: '10450074',
  idCard: '24275838M',
  name: 'Lucía',
  surnames: 'Lledó Cortés',
  birthDate: ISODate('2006-03-15'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'lucialledo2@alu.edugest.es', phone: '625988000' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-03-19'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-04-16'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 3, mark: 8.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2026-03-25'), hours: 1, justified: true } ] }
  ]
},
{
  _id: 3,
  studentNumber: '10450111',
  idCard: '26413757M',
  name: 'Pau',
  surnames: 'Sempere Ivars',
  birthDate: ISODate('2005-04-22'),
  town: 'Santa Pola',
  contact: { email: 'pausempere3@alu.edugest.es', phone: '652880483' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-03-03'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 2, mark: 9.5, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 4,
  studentNumber: '10450148',
  idCard: '28551676M',
  name: 'Carla',
  surnames: 'Guardiola Pérez',
  birthDate: ISODate('2006-05-01'),
  town: 'Elda',
  contact: { phone: '677446522' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 10.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 5,
  studentNumber: '10450185',
  idCard: '30689595M',
  name: 'Hugo',
  surnames: 'Tormo Valls',
  birthDate: ISODate('2006-06-08'),
  town: 'Alicante',
  contact: { email: 'hugotormo5@alu.edugest.es', phone: '678695681' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 2.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-01-28'), hours: 3, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-10-16'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 4, mark: 4.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-04-06'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 3, mark: 6.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-12-11'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2025-10-24'), hours: 2, justified: false } ] }
  ]
},
{
  _id: 6,
  studentNumber: '10450222',
  name: 'Marina',
  surnames: 'López Ortega',
  birthDate: ISODate('2005-07-15'),
  town: 'Novelda',
  contact: { email: 'marinalopez6@alu.edugest.es', phone: '696865468' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-01-16'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.25, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.5, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 7,
  studentNumber: '10450259',
  idCard: '34965433M',
  name: 'Álex',
  surnames: 'Climent Roca',
  birthDate: ISODate('2006-08-22'),
  town: 'Petrer',
  contact: { email: 'alexcliment7@alu.edugest.es', phone: '623775684' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 10.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2025-10-10'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 8,
  studentNumber: '10450296',
  idCard: '37103352M',
  name: 'Noa',
  surnames: 'Sanchis Moll',
  birthDate: ISODate('2006-09-01'),
  town: 'Alicante',
  contact: { email: 'noasanchis8@alu.edugest.es', phone: '639968745' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.25, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-10-24'), hours: 2, justified: true }, { date: ISODate('2026-01-16'), hours: 3, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 9,
  studentNumber: '10450333',
  idCard: '39241271M',
  name: 'Daniel',
  surnames: 'Bernabeu Soto',
  birthDate: ISODate('2004-10-08'),
  town: 'Villena',
  contact: { email: 'danielbernabeu9@alu.edugest.es', phone: '690668968' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.5, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 96 }, absences: [ { date: ISODate('2025-11-24'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 10,
  studentNumber: '10450370',
  idCard: '41379190M',
  name: 'Sara',
  surnames: 'Alcaraz Pina',
  birthDate: ISODate('2005-11-15'),
  town: 'Alicante',
  contact: { email: 'saraalcaraz10@alu.edugest.es' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 128 }, absences: [ { date: ISODate('2026-03-09'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 11,
  studentNumber: '10450407',
  idCard: '43517109M',
  name: 'Mateo',
  surnames: 'Cabrera Llinares',
  birthDate: ISODate('2005-12-22'),
  town: 'Elche',
  contact: { email: 'mateocabrera11@alu.edugest.es', phone: '684700087' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 96 }, absences: [ { date: ISODate('2025-12-12'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 4, mark: 3.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-03-10'), hours: 2, justified: false } ] }
  ]
},
{
  _id: 12,
  studentNumber: '10450444',
  idCard: '45655028M',
  name: 'Julia',
  surnames: 'Mas Penalva',
  birthDate: ISODate('2004-01-01'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'juliamas12@alu.edugest.es', phone: '666453983' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 3, mark: 4.75, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 128 }, absences: [ { date: ISODate('2025-11-10'), hours: 2, justified: false }, { date: ISODate('2025-11-17'), hours: 3, justified: false }, { date: ISODate('2026-01-23'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 13,
  studentNumber: '10450481',
  name: 'Iván',
  surnames: 'Seguí Muñoz',
  birthDate: ISODate('2005-02-08'),
  town: 'Santa Pola',
  contact: { email: 'ivansegui13@alu.edugest.es', phone: '686848884' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 96 }, absences: [ { date: ISODate('2025-10-14'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 14,
  studentNumber: '10450518',
  idCard: '49930866M',
  name: 'Claudia',
  surnames: 'Orts Vera',
  birthDate: ISODate('2006-03-15'),
  town: 'Elda',
  contact: { email: 'claudiaorts14@alu.edugest.es', phone: '683526008' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-02-09'), hours: 2, justified: true }, { date: ISODate('2026-03-06'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 3, mark: 2.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2026-03-13'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 15,
  studentNumber: '10450555',
  idCard: '52068785M',
  name: 'Marc',
  surnames: 'Amorós Gil',
  birthDate: ISODate('2005-04-22'),
  town: 'Alicante',
  contact: { email: 'marcamoros15@alu.edugest.es', phone: '675888073' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 4, mark: 7.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-03-03'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-03-30'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.75, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 16,
  studentNumber: '10450592',
  idCard: '54206704M',
  name: 'Paula',
  surnames: 'Mira Santonja',
  birthDate: ISODate('2006-05-01'),
  town: 'Novelda',
  contact: { email: 'paulamira16@alu.edugest.es', phone: '688721495' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-01-14'), hours: 3, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2025-12-26'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 2, mark: 8.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2026-01-13'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 17,
  studentNumber: '10450629',
  idCard: '56344623M',
  name: 'Rafa',
  surnames: 'Coll Reig',
  birthDate: ISODate('2006-06-08'),
  town: 'Petrer',
  contact: { phone: '669202768' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 10.0, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2025-10-06'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 3, mark: 4.25, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 18,
  studentNumber: '10450666',
  idCard: '58482542M',
  name: 'Irene',
  surnames: 'Payá Ródenas',
  birthDate: ISODate('2005-07-15'),
  town: 'Alicante',
  contact: { email: 'irenepaya18@alu.edugest.es', phone: '642203407' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 4, mark: 9.5, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 4, mark: 2.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2026-01-21'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 19,
  studentNumber: '10450703',
  idCard: '60620461M',
  name: 'Joan',
  surnames: 'Escolano Bru',
  birthDate: ISODate('2006-08-22'),
  town: 'Villena',
  contact: { email: 'joanescolano19@alu.edugest.es', phone: '610340220' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.25, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 3, mark: 2.5, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 2, mark: 4.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 }, absences: [ { date: ISODate('2025-10-22'), hours: 3, justified: true } ] }
  ]
},
{
  _id: 20,
  studentNumber: '10450740',
  idCard: '62758380M',
  name: 'Laura',
  surnames: 'Ripoll Cano',
  birthDate: ISODate('2006-09-01'),
  town: 'Alicante',
  contact: { email: 'lauraripoll20@alu.edugest.es', phone: '692437103' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-04-07'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 4, mark: 2.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.0, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } }
  ]
},
{
  _id: 21,
  studentNumber: '10450777',
  name: 'Sergio',
  surnames: 'Rico Santos',
  birthDate: ISODate('2004-10-08'),
  town: 'Elche',
  contact: { email: 'sergiorico21@alu.edugest.es', phone: '620834547' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-12-05'), hours: 3, justified: false }, { date: ISODate('2026-03-04'), hours: 1, justified: true } ] }
  ]
},
{
  _id: 22,
  studentNumber: '10450814',
  idCard: '67034218M',
  name: 'Alba',
  surnames: 'Poveda Lorca',
  birthDate: ISODate('2005-11-15'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'albapoveda22@alu.edugest.es', phone: '624862807' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 }, absences: [ { date: ISODate('2026-01-16'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-04-13'), hours: 1, justified: true } ] }
  ]
},
{
  _id: 23,
  studentNumber: '10450851',
  idCard: '69172137M',
  name: 'Dario',
  surnames: 'Soriano Durá',
  birthDate: ISODate('2005-12-22'),
  town: 'Santa Pola',
  contact: { email: 'dariosoriano23@alu.edugest.es', phone: '648552728' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 24,
  studentNumber: '10450888',
  idCard: '71310056M',
  name: 'Nerea',
  surnames: 'Pérez Mateu',
  birthDate: ISODate('2004-01-01'),
  town: 'Elda',
  contact: { email: 'nereaperez24@alu.edugest.es', phone: '623160265' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 168 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } }
  ]
},
{
  _id: 25,
  studentNumber: '10450925',
  idCard: '73447975M',
  name: 'Víctor',
  surnames: 'Hernández Ibáñez',
  birthDate: ISODate('2006-02-08'),
  town: 'Alicante',
  contact: { email: 'victorhernandez25@alu.edugest.es' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-12-17'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 4, mark: 9.75, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-12-24'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 26,
  studentNumber: '10450962',
  idCard: '75585894M',
  name: 'Ainhoa',
  surnames: 'Sirvent Ros',
  birthDate: ISODate('2006-03-15'),
  town: 'Novelda',
  contact: { email: 'ainhoasirvent26@alu.edugest.es', phone: '611542004' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.75, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-12-31'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 27,
  studentNumber: '10450999',
  idCard: '77723813M',
  name: 'Gonzalo',
  surnames: 'Moltó Aracil',
  birthDate: ISODate('2005-04-22'),
  town: 'Petrer',
  contact: { email: 'gonzalomolto27@alu.edugest.es', phone: '675805171' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 7.75, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2026-02-25'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 2, mark: 2.0, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-12-15'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 28,
  studentNumber: '10451036',
  name: 'Marta',
  surnames: 'Bañón Cuenca',
  birthDate: ISODate('2006-05-01'),
  town: 'Alicante',
  contact: { email: 'martabanon28@alu.edugest.es', phone: '652175656' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 2.5, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 29,
  studentNumber: '10451073',
  idCard: '81999651M',
  name: 'Enzo',
  surnames: 'Candela Mora',
  birthDate: ISODate('2006-06-08'),
  town: 'Villena',
  contact: { email: 'enzocandela29@alu.edugest.es', phone: '638215876' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 10.0, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 4, mark: 3.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2026-03-27'), hours: 1, justified: false } ] }
  ]
},
{
  _id: 30,
  studentNumber: '10451110',
  idCard: '84137570M',
  name: 'Aitana',
  surnames: 'Yáñez Jover',
  birthDate: ISODate('2005-07-15'),
  town: 'Alicante',
  contact: { email: 'aitanayanez30@alu.edugest.es', phone: '663313617' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: []
},
{
  _id: 31,
  studentNumber: '10451147',
  idCard: '86275489M',
  name: 'Bruno',
  surnames: 'Tomás Antón',
  birthDate: ISODate('2004-08-22'),
  town: 'Elche',
  contact: { email: 'brunotomas31@alu.edugest.es', phone: '643757517' },
  enrolments: []
},
{
  _id: 32,
  studentNumber: '10451184',
  idCard: '88413408M',
  name: 'Vera',
  surnames: 'Pascual Gisbert',
  birthDate: ISODate('2004-09-01'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'verapascual32@alu.edugest.es' },
  enrolments: []
}
]);

db.teachers.insertMany([
  { _id: 1, idCard: '22731913R', name: 'Marta', surnames: 'Soler Pons', email: 'marta.soler@edugest.es', startDate: ISODate('2009-09-02'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: true }, teaches: [ { module: '0483', group: '1DAM', weeklyHours: 5 }, { module: '0489', group: '2DAM', weeklyHours: 3 }, { module: '0613', group: '2DAW', weeklyHours: 5 }, { module: '0374', group: '2ASIR', weeklyHours: 4 } ] },
  { _id: 2, idCard: '24463826Z', name: 'Javier', surnames: 'Llorca Mas', email: 'javier.llorca@edugest.es', startDate: ISODate('2010-09-03'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0486', group: '2DAM', weeklyHours: 4 }, { module: '0373', group: '1DAW', weeklyHours: 4 }, { module: '0372', group: '1ASIR', weeklyHours: 5 } ] },
  { _id: 3, idCard: '26195739G', name: 'Carmen', surnames: 'Vidal Ortuño', email: 'carmen.vidal@edugest.es', startDate: ISODate('2011-09-04'), specialism: 'Sistemas y aplicaciones informáticas', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0487', group: '1DAM', weeklyHours: 3 }, { module: '0485', group: '1DAW', weeklyHours: 8 }, { module: '0370', group: '1ASIR', weeklyHours: 5 } ] },
  { _id: 4, idCard: '27927652V', name: 'Rubén', surnames: 'Mora Cano', email: 'ruben.mora@edugest.es', startDate: ISODate('2012-09-05'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0484', group: '1DAM', weeklyHours: 5 }, { module: '0483', group: '1DAW', weeklyHours: 5 }, { module: '0614', group: '2DAW', weeklyHours: 3 }, { module: '0375', group: '2ASIR', weeklyHours: 4 } ] },
  { _id: 5, idCard: '29659565F', name: 'Lucía', surnames: 'Pastor Gil', email: 'lucia.pastor@edugest.es', startDate: ISODate('2013-09-06'), specialism: 'Sistemas y aplicaciones informáticas', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0488', group: '2DAM', weeklyHours: 4 }, { module: '0612', group: '2DAW', weeklyHours: 5 }, { module: '0373', group: '1ASIR', weeklyHours: 4 } ] },
  { _id: 6, idCard: '31391478C', name: 'Andrés', surnames: 'Beltrán Sala', email: 'andres.beltran@edugest.es', startDate: ISODate('2014-09-07'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0373', group: '1DAM', weeklyHours: 4 }, { module: '0487', group: '1DAW', weeklyHours: 3 }, { module: '0371', group: '1ASIR', weeklyHours: 3 } ] },
  { _id: 7, idCard: '33123391X', name: 'Elena', surnames: 'Cerdà Ruiz', email: 'elena.cerda@edugest.es', startDate: ISODate('2015-09-08'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0485', group: '1DAM', weeklyHours: 8 }, { module: '0484', group: '1DAW', weeklyHours: 5 }, { module: '0369', group: '1ASIR', weeklyHours: 5 }, { module: '0376', group: '2ASIR', weeklyHours: 3 } ] },
  { _id: 8, idCard: '34855304T', name: 'Pablo', surnames: 'Esteve Ferrer', email: 'pablo.esteve@edugest.es', startDate: ISODate('2016-09-09'), specialism: 'Organización y proyectos de sistemas energéticos', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [  ] },
  { _id: 9, idCard: '36587217J', name: 'Ana', surnames: 'Giner Lozano', email: 'ana.giner@edugest.es', startDate: ISODate('2017-09-10'), specialism: 'Administración de empresas', department: { id: 2, name: 'Administración y Gestión', isHead: true }, teaches: [  ] },
  { _id: 10, idCard: '38319130A', name: 'Sergio', surnames: 'Navarro Peña', email: 'sergio.navarro@edugest.es', startDate: ISODate('2018-09-11'), specialism: 'Administración de empresas', department: { id: 2, name: 'Administración y Gestión', isHead: false }, teaches: [  ] },
  { _id: 11, idCard: '40051043Q', name: 'Isabel', surnames: 'Quiles Mira', email: 'isabel.quiles@edugest.es', startDate: ISODate('2019-09-12'), specialism: 'Lengua castellana y literatura', department: { id: 3, name: 'Lengua Castellana y Literatura', isHead: true }, teaches: [  ] },
  { _id: 12, idCard: '41782956Y', name: 'Tom', surnames: 'Whitaker Gómez', email: 'tom.whitaker@edugest.es', startDate: ISODate('2020-09-13'), specialism: 'Inglés', department: { id: 4, name: 'Inglés', isHead: true }, teaches: [  ] }
]);

db.programmes.insertMany([
  { _id: 'DAM', name: 'Desarrollo de Aplicaciones Multiplataforma', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0483', name: 'Sistemas informáticos', year: 1, hours: 160 }, { code: '0484', name: 'Bases de datos', year: 1, hours: 160 }, { code: '0485', name: 'Programación', year: 1, hours: 256 }, { code: '0487', name: 'Entornos de desarrollo', year: 1, hours: 96 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 128 }, { code: '0486', name: 'Acceso a datos', year: 2, hours: 128 }, { code: '0488', name: 'Desarrollo de interfaces', year: 2, hours: 128 }, { code: '0489', name: 'Programación multimedia y dispositivos móviles', year: 2, hours: 96 } ], groups: [ { code: '1DAM', year: 1, shift: 'M' }, { code: '2DAM', year: 2, shift: 'M' } ] },
  { _id: 'DAW', name: 'Desarrollo de Aplicaciones Web', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0483', name: 'Sistemas informáticos', year: 1, hours: 160 }, { code: '0484', name: 'Bases de datos', year: 1, hours: 160 }, { code: '0485', name: 'Programación', year: 1, hours: 256 }, { code: '0487', name: 'Entornos de desarrollo', year: 1, hours: 96 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 128 }, { code: '0612', name: 'Desarrollo web en entorno cliente', year: 2, hours: 168 }, { code: '0613', name: 'Desarrollo web en entorno servidor', year: 2, hours: 168 }, { code: '0614', name: 'Despliegue de aplicaciones web', year: 2, hours: 96 } ], groups: [ { code: '1DAW', year: 1, shift: 'T' }, { code: '2DAW', year: 2, shift: 'T' } ] },
  { _id: 'ASIR', name: 'Administración de Sistemas Informáticos en Red', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0369', name: 'Implantación de sistemas operativos', year: 1, hours: 160 }, { code: '0370', name: 'Planificación y administración de redes', year: 1, hours: 160 }, { code: '0371', name: 'Fundamentos de hardware', year: 1, hours: 96 }, { code: '0372', name: 'Gestión de bases de datos', year: 1, hours: 160 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 128 }, { code: '0374', name: 'Administración de sistemas operativos', year: 2, hours: 128 }, { code: '0375', name: 'Servicios de red e internet', year: 2, hours: 128 }, { code: '0376', name: 'Implantación de aplicaciones web', year: 2, hours: 96 } ], groups: [ { code: '1ASIR', year: 1, shift: 'M' }, { code: '2ASIR', year: 2, shift: 'M' } ] },
  { _id: 'SMR', name: 'Sistemas Microinformáticos y Redes', level: 'MEDIO', totalHours: 2000, modules: [  ], groups: [  ] }
]);

print('student_records: ' + db.student_records.countDocuments() + ' · teachers: ' + db.teachers.countDocuments() + ' · programmes: ' + db.programmes.countDocuments());
