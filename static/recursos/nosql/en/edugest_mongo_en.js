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
  idCard: '44154098D',
  name: 'Rubén',
  surnames: 'Iborra Ferri',
  birthDate: ISODate('2005-11-01'),
  town: 'Elche',
  contact: { email: 'rubeniborra2@alu.edugest.es', phone: '699695434' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.5, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 3,
  studentNumber: '10450111',
  idCard: '50814806D',
  name: 'Noelia',
  surnames: 'Verdú Espí',
  birthDate: ISODate('2004-06-25'),
  town: 'Sant Joan d\'Alacant',
  contact: { email: 'noeliaverdu3@alu.edugest.es', phone: '660587809' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 3.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2025-09-30'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 4,
  studentNumber: '10450148',
  idCard: '36608302F',
  name: 'Paula',
  surnames: 'Ferri Baeza',
  birthDate: ISODate('2005-01-10'),
  town: 'Alicante',
  contact: { email: 'paulaferri4@alu.edugest.es' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.25, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 5,
  studentNumber: '10450185',
  name: 'Andrea',
  surnames: 'Brotons Soriano',
  birthDate: ISODate('2006-02-19'),
  town: 'Alicante',
  contact: { email: 'andreabrotons5@alu.edugest.es', phone: '639572864' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 6,
  studentNumber: '10450222',
  idCard: '76096799B',
  name: 'Tomás',
  surnames: 'Cerdá Pérez',
  birthDate: ISODate('2006-04-03'),
  town: 'Alicante',
  contact: { email: 'tomascerda6@alu.edugest.es', phone: '659376353' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-12-03'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-03-10'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 7,
  studentNumber: '10450259',
  idCard: '63874840E',
  name: 'Valeria',
  surnames: 'Quiles Marco',
  birthDate: ISODate('2004-01-20'),
  town: 'Sant Joan d\'Alacant',
  contact: { email: 'valeriaquiles7@alu.edugest.es', phone: '661054227' },
  group: { code: '1DAM', programme: 'DAM', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAM', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2025-10-15'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAM', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-09-22'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 }, absences: [ { date: ISODate('2025-09-26'), hours: 1, justified: false } ] }
  ]
},
{
  _id: 8,
  studentNumber: '10450296',
  idCard: '75326361G',
  name: 'Iván',
  surnames: 'Ripoll Agulló',
  birthDate: ISODate('2003-05-01'),
  town: 'Sant Joan d\'Alacant',
  contact: { phone: '645665668' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 7.75, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2026-02-23'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 }, absences: [ { date: ISODate('2025-10-21'), hours: 3, justified: false } ] }
  ]
},
{
  _id: 9,
  studentNumber: '10450333',
  idCard: '73361397E',
  name: 'Martina',
  surnames: 'Alemany Vidal',
  birthDate: ISODate('2005-04-18'),
  town: 'Mutxamel',
  contact: { email: 'martinaalemany9@alu.edugest.es', phone: '686052214' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 9.0, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 }, absences: [ { date: ISODate('2026-03-11'), hours: 1, justified: true }, { date: ISODate('2026-04-29'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 }, absences: [ { date: ISODate('2026-02-25'), hours: 3, justified: false } ] }
  ]
},
{
  _id: 10,
  studentNumber: '10450370',
  idCard: '72926056W',
  name: 'Nerea',
  surnames: 'Cerdá Tomás',
  birthDate: ISODate('2005-08-04'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'nereacerda10@alu.edugest.es' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 9.0, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.25, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2026-02-10'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 }, absences: [ { date: ISODate('2025-11-06'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 }, absences: [ { date: ISODate('2026-02-16'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 2, mark: 7.25, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAM', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-11-25'), hours: 3, justified: false } ] }
  ]
},
{
  _id: 11,
  studentNumber: '10450407',
  idCard: '35988837R',
  name: 'Hugo',
  surnames: 'Brotons Iborra',
  birthDate: ISODate('2005-12-17'),
  town: 'Mutxamel',
  contact: { email: 'hugobrotons11@alu.edugest.es', phone: '678897218' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 4.75, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2025-11-19'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 2, mark: 5.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAM', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 12,
  studentNumber: '10450444',
  idCard: '76691674Z',
  name: 'Lucía',
  surnames: 'Belda Quiles',
  birthDate: ISODate('2003-11-07'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'luciabelda12@alu.edugest.es', phone: '630313272' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 }, absences: [ { date: ISODate('2025-10-31'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 } },
    { academicYear: '2025-26', attempt: 2, mark: 2.75, module: { code: '0485', name: 'Programación', programme: 'DAM', programmeYear: 1, hours: 256 } }
  ]
},
{
  _id: 13,
  studentNumber: '10450481',
  idCard: '42952289L',
  name: 'María',
  surnames: 'Domènech Quiles',
  birthDate: ISODate('2005-01-25'),
  town: 'Alicante',
  contact: { email: 'mariadomenech13@alu.edugest.es', phone: '675664399' },
  group: { code: '2DAM', programme: 'DAM', year: 2, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 2.75, module: { code: '0486', name: 'Acceso a datos', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 2.75, module: { code: '0488', name: 'Desarrollo de interfaces', programme: 'DAM', programmeYear: 2, hours: 120 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0489', name: 'Programación multimedia y dispositivos móviles', programme: 'DAM', programmeYear: 2, hours: 100 }, absences: [ { date: ISODate('2026-01-20'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0490', name: 'Programación de servicios y procesos', programme: 'DAM', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.75, module: { code: '0491', name: 'Sistemas de gestión empresarial', programme: 'DAM', programmeYear: 2, hours: 100 } }
  ]
},
{
  _id: 14,
  studentNumber: '10450518',
  name: 'Carla',
  surnames: 'Valero Cerdá',
  birthDate: ISODate('2004-07-08'),
  town: 'Alicante',
  contact: { email: 'carlavalero14@alu.edugest.es', phone: '676159146' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 3.5, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 }, absences: [ { date: ISODate('2025-11-13'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.25, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-04-21'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-02-05'), hours: 3, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 15,
  studentNumber: '10450555',
  idCard: '81650191F',
  name: 'Manuel',
  surnames: 'Soriano Domènech',
  birthDate: ISODate('2006-12-25'),
  town: 'Alicante',
  contact: { email: 'manuelsoriano15@alu.edugest.es', phone: '621760503' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-01-14'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 16,
  studentNumber: '10450592',
  idCard: '70999142M',
  name: 'Julia',
  surnames: 'Espí Marco',
  birthDate: ISODate('2006-12-01'),
  town: 'Alicante',
  contact: { email: 'juliaespi16@alu.edugest.es' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-03-04'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 17,
  studentNumber: '10450629',
  idCard: '60348093A',
  name: 'Jorge',
  surnames: 'Iborra Alemany',
  birthDate: ISODate('2001-06-01'),
  town: 'El Campello',
  contact: { email: 'jorgeiborra17@alu.edugest.es', phone: '674289054' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.0, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 18,
  studentNumber: '10450666',
  idCard: '49697044R',
  name: 'Daniel',
  surnames: 'Alemany Pérez',
  birthDate: ISODate('2001-08-22'),
  town: 'El Campello',
  contact: { email: 'danielalemany18@alu.edugest.es', phone: '664181554' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-03-25'), hours: 3, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 19,
  studentNumber: '10450703',
  idCard: '39045995E',
  name: 'Alba',
  surnames: 'Torregrosa Planelles',
  birthDate: ISODate('2006-12-21'),
  town: 'Mutxamel',
  contact: { phone: '618940629' },
  group: { code: '1DAW', programme: 'DAW', year: 1, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0483', name: 'Sistemas informáticos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.75, module: { code: '0484', name: 'Bases de datos', programme: 'DAW', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0485', name: 'Programación', programme: 'DAW', programmeYear: 1, hours: 256 }, absences: [ { date: ISODate('2026-02-18'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0487', name: 'Entornos de desarrollo', programme: 'DAW', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'DAW', programmeYear: 1, hours: 128 } }
  ]
},
{
  _id: 20,
  studentNumber: '10450740',
  idCard: '88394946N',
  name: 'Mateo',
  surnames: 'Sala Brotons',
  birthDate: ISODate('2003-04-09'),
  town: 'Alicante',
  contact: { email: 'mateosala20@alu.edugest.es', phone: '628385636' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 140 }, absences: [ { date: ISODate('2025-09-18'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 160 }, absences: [ { date: ISODate('2026-05-13'), hours: 2, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 80 }, absences: [ { date: ISODate('2025-10-20'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0615', name: 'Diseño de interfaces web', programme: 'DAW', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2026-03-17'), hours: 1, justified: false } ] }
  ]
},
{
  _id: 21,
  studentNumber: '10450777',
  idCard: '77743897X',
  name: 'Elena',
  surnames: 'Carbonell Soriano',
  birthDate: ISODate('2005-06-21'),
  town: 'El Campello',
  contact: { email: 'elenacarbonell21@alu.edugest.es', phone: '633510324' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 140 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 160 }, absences: [ { date: ISODate('2025-12-16'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 1.5, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 4.25, module: { code: '0615', name: 'Diseño de interfaces web', programme: 'DAW', programmeYear: 2, hours: 120 } }
  ]
},
{
  _id: 22,
  studentNumber: '10450814',
  idCard: '67092848P',
  name: 'Sofía',
  surnames: 'Planelles Marco',
  birthDate: ISODate('2004-07-13'),
  town: 'Elche',
  contact: { email: 'sofiaplanelles22@alu.edugest.es' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.25, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 140 }, absences: [ { date: ISODate('2026-03-24'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 5.5, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 160 }, absences: [ { date: ISODate('2026-04-14'), hours: 2, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.5, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.0, module: { code: '0615', name: 'Diseño de interfaces web', programme: 'DAW', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2026-04-08'), hours: 1, justified: true } ] }
  ]
},
{
  _id: 23,
  studentNumber: '10450851',
  name: 'Sara',
  surnames: 'Amorós Guillem',
  birthDate: ISODate('2000-08-07'),
  town: 'Mutxamel',
  contact: { email: 'saraamoros23@alu.edugest.es', phone: '631556041' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 140 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0615', name: 'Diseño de interfaces web', programme: 'DAW', programmeYear: 2, hours: 120 }, absences: [ { date: ISODate('2026-01-06'), hours: 3, justified: false } ] }
  ]
},
{
  _id: 24,
  studentNumber: '10450888',
  idCard: '45790750G',
  name: 'Nicolás',
  surnames: 'Verdú Castelló',
  birthDate: ISODate('2005-05-11'),
  town: 'Alicante',
  contact: { email: 'nicolasverdu24@alu.edugest.es', phone: '622738887' },
  group: { code: '2DAW', programme: 'DAW', year: 2, shift: 'T' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0612', name: 'Desarrollo web en entorno cliente', programme: 'DAW', programmeYear: 2, hours: 140 } },
    { academicYear: '2025-26', attempt: 1, mark: 5.0, module: { code: '0613', name: 'Desarrollo web en entorno servidor', programme: 'DAW', programmeYear: 2, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0614', name: 'Despliegue de aplicaciones web', programme: 'DAW', programmeYear: 2, hours: 80 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0615', name: 'Diseño de interfaces web', programme: 'DAW', programmeYear: 2, hours: 120 } }
  ]
},
{
  _id: 25,
  studentNumber: '10450925',
  idCard: '35139701W',
  name: 'Diego',
  surnames: 'Iborra Torregrosa',
  birthDate: ISODate('2005-09-04'),
  town: 'San Vicente del Raspeig',
  contact: { email: 'diegoiborra25@alu.edugest.es', phone: '646908920' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 224 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.75, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 192 }, absences: [ { date: ISODate('2025-10-08'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-02-11'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 3.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-01-27'), hours: 1, justified: false } ] }
  ]
},
{
  _id: 26,
  studentNumber: '10450962',
  idCard: '84488652S',
  name: 'Víctor',
  surnames: 'Tomás Guillem',
  birthDate: ISODate('2006-12-06'),
  town: 'Elche',
  contact: { email: 'victortomas26@alu.edugest.es', phone: '627804543' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.5, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 224 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 192 }, absences: [ { date: ISODate('2026-03-18'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 96 } }
  ]
},
{
  _id: 27,
  studentNumber: '10450999',
  idCard: '73837603J',
  name: 'Álex',
  surnames: 'Tomás Vidal',
  birthDate: ISODate('2006-09-20'),
  town: 'Mutxamel',
  contact: { email: 'alextomas27@alu.edugest.es', phone: '657158423' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 224 }, absences: [ { date: ISODate('2025-09-29'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 6.5, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 192 }, absences: [ { date: ISODate('2026-03-12'), hours: 1, justified: false } ] },
    { academicYear: '2025-26', attempt: 1, mark: 4.5, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.75, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.25, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2026-01-21'), hours: 3, justified: false } ] }
  ]
},
{
  _id: 28,
  studentNumber: '10451036',
  idCard: '63186554B',
  name: 'Pablo',
  surnames: 'Amorós Carbonell',
  birthDate: ISODate('2006-10-21'),
  town: 'Alicante',
  contact: { email: 'pabloamoros28@alu.edugest.es' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 6.0, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 224 } },
    { academicYear: '2025-26', attempt: 1, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 192 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-10-10'), hours: 1, justified: true } ] },
    { academicYear: '2025-26', attempt: 1, mark: 1.75, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 6.75, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 96 } }
  ]
},
{
  _id: 29,
  studentNumber: '10451073',
  idCard: '52535505D',
  name: 'Aitana',
  surnames: 'Pascual Brotons',
  birthDate: ISODate('2006-07-10'),
  town: 'Alicante',
  contact: { email: 'aitanapascual29@alu.edugest.es', phone: '686824567' },
  group: { code: '1ASIR', programme: 'ASIR', year: 1, shift: 'M' },
  enrolments: [
    { academicYear: '2025-26', attempt: 1, mark: 7.25, module: { code: '0369', name: 'Implantación de sistemas operativos', programme: 'ASIR', programmeYear: 1, hours: 224 } },
    { academicYear: '2025-26', attempt: 1, mark: 9.25, module: { code: '0370', name: 'Planificación y administración de redes', programme: 'ASIR', programmeYear: 1, hours: 192 } },
    { academicYear: '2025-26', attempt: 1, mark: 7.5, module: { code: '0371', name: 'Fundamentos de hardware', programme: 'ASIR', programmeYear: 1, hours: 96 } },
    { academicYear: '2025-26', attempt: 1, mark: 8.0, module: { code: '0372', name: 'Gestión de bases de datos', programme: 'ASIR', programmeYear: 1, hours: 160 } },
    { academicYear: '2025-26', attempt: 1, mark: 10.0, module: { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', programme: 'ASIR', programmeYear: 1, hours: 96 }, absences: [ { date: ISODate('2025-10-29'), hours: 1, justified: true } ] }
  ]
},
{
  _id: 30,
  studentNumber: '10451110',
  idCard: '24667071P',
  name: 'Zoe',
  surnames: 'Iborra Valero',
  birthDate: ISODate('2006-06-22'),
  town: 'Sant Joan d\'Alacant',
  contact: { phone: '639706969' },
  enrolments: []
},
{
  _id: 31,
  studentNumber: '10451147',
  idCard: '31233407M',
  name: 'Lucas',
  surnames: 'Agulló Cerdá',
  birthDate: ISODate('2006-04-18'),
  town: 'Alicante',
  contact: { email: 'lucasagullo31@alu.edugest.es', phone: '627202308' },
  enrolments: []
},
{
  _id: 32,
  studentNumber: '10451184',
  name: 'Irene',
  surnames: 'Belda Iborra',
  birthDate: ISODate('2006-07-28'),
  town: 'Mutxamel',
  contact: { email: 'irenebelda32@alu.edugest.es', phone: '642961184' },
  enrolments: []
}
]);

db.teachers.insertMany([
  { _id: 101, idCard: '21456789C', name: 'Marta', surnames: 'Soler Ivars', email: 'msoler@edugest.es', startDate: ISODate('2009-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: true }, teaches: [ { module: '0483', group: '1DAM', weeklyHours: 5 }, { module: '0484', group: '1DAM', weeklyHours: 5 }, { module: '0483', group: '1DAW', weeklyHours: 5 } ] },
  { _id: 102, idCard: '33615724M', name: 'Javier', surnames: 'Pastor Gil', email: 'jpastor@edugest.es', startDate: ISODate('2012-09-01'), specialism: 'Sistemas y Aplicaciones Informáticas', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0487', group: '1DAM', weeklyHours: 3 }, { module: '0491', group: '2DAM', weeklyHours: 3 }, { module: '0484', group: '1DAW', weeklyHours: 5 }, { module: '0372', group: '1ASIR', weeklyHours: 5 } ] },
  { _id: 103, idCard: '45120387E', name: 'Lucía', surnames: 'Ferrándiz Mora', email: 'lferrandiz@edugest.es', startDate: ISODate('2015-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0485', group: '1DAM', weeklyHours: 8 }, { module: '0486', group: '2DAM', weeklyHours: 4 }, { module: '0490', group: '2DAM', weeklyHours: 2 } ] },
  { _id: 104, idCard: '48903165J', name: 'Andrés', surnames: 'Navarro Ruiz', email: 'anavarro@edugest.es', startDate: ISODate('2016-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0373', group: '1DAM', weeklyHours: 4 }, { module: '0488', group: '2DAM', weeklyHours: 4 }, { module: '0487', group: '1DAW', weeklyHours: 3 }, { module: '0373', group: '1DAW', weeklyHours: 4 } ] },
  { _id: 105, idCard: '52741098M', name: 'Elena', surnames: 'Brotons Sala', email: 'ebrotons@edugest.es', startDate: ISODate('2017-09-01'), specialism: 'Sistemas y Aplicaciones Informáticas', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0369', group: '1ASIR', weeklyHours: 7 }, { module: '0370', group: '1ASIR', weeklyHours: 6 }, { module: '0371', group: '1ASIR', weeklyHours: 3 }, { module: '0373', group: '1ASIR', weeklyHours: 3 } ] },
  { _id: 106, idCard: '39286514F', name: 'Raúl', surnames: 'Cano Vidal', email: 'rcano@edugest.es', startDate: ISODate('2018-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0489', group: '2DAM', weeklyHours: 3 }, { module: '0485', group: '1DAW', weeklyHours: 8 }, { module: '0612', group: '2DAW', weeklyHours: 4 } ] },
  { _id: 107, idCard: '74318260Q', name: 'Nuria', surnames: 'Gómez Pérez', email: 'ngomez@edugest.es', startDate: ISODate('2019-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [ { module: '0613', group: '2DAW', weeklyHours: 5 }, { module: '0614', group: '2DAW', weeklyHours: 3 }, { module: '0615', group: '2DAW', weeklyHours: 4 } ] },
  { _id: 108, idCard: '53067941H', name: 'Pablo', surnames: 'Lillo Martí', email: 'plillo@edugest.es', startDate: ISODate('2021-09-01'), specialism: 'Informática', department: { id: 1, name: 'Informática y Comunicaciones', isHead: false }, teaches: [  ] },
  { _id: 109, idCard: '21369874E', name: 'Carmen', surnames: 'Ortiz Llorca', email: 'cortiz@edugest.es', startDate: ISODate('2010-09-01'), specialism: 'Formación y Orientación Laboral', department: { id: 2, name: 'Formación y Orientación Laboral', isHead: true }, teaches: [  ] },
  { _id: 110, idCard: '46852309K', name: 'Sergio', surnames: 'Ramos Climent', email: 'sramos@edugest.es', startDate: ISODate('2020-09-01'), specialism: 'Formación y Orientación Laboral', department: { id: 2, name: 'Formación y Orientación Laboral', isHead: false }, teaches: [  ] },
  { _id: 111, idCard: '71520846T', name: 'Laura', surnames: 'Vicent Ribes', email: 'lvicent@edugest.es', startDate: ISODate('2016-09-01'), specialism: 'Inglés', department: { id: 3, name: 'Inglés', isHead: true }, teaches: [  ] },
  { _id: 112, idCard: '37094512C', name: 'David', surnames: 'Esteve Juan', email: 'desteve@edugest.es', startDate: ISODate('2018-09-01'), specialism: 'Administración de Empresas', department: { id: 5, name: 'Administración y Gestión', isHead: true }, teaches: [  ] }
]);

db.programmes.insertMany([
  { _id: 'DAM', name: 'Desarrollo de Aplicaciones Multiplataforma', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0483', name: 'Sistemas informáticos', year: 1, hours: 160 }, { code: '0484', name: 'Bases de datos', year: 1, hours: 160 }, { code: '0485', name: 'Programación', year: 1, hours: 256 }, { code: '0487', name: 'Entornos de desarrollo', year: 1, hours: 96 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 128 }, { code: '0486', name: 'Acceso a datos', year: 2, hours: 120 }, { code: '0488', name: 'Desarrollo de interfaces', year: 2, hours: 120 }, { code: '0489', name: 'Programación multimedia y dispositivos móviles', year: 2, hours: 100 }, { code: '0490', name: 'Programación de servicios y procesos', year: 2, hours: 80 }, { code: '0491', name: 'Sistemas de gestión empresarial', year: 2, hours: 100 } ], groups: [ { code: '1DAM', year: 1, shift: 'M' }, { code: '2DAM', year: 2, shift: 'M' } ] },
  { _id: 'DAW', name: 'Desarrollo de Aplicaciones Web', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0483', name: 'Sistemas informáticos', year: 1, hours: 160 }, { code: '0484', name: 'Bases de datos', year: 1, hours: 160 }, { code: '0485', name: 'Programación', year: 1, hours: 256 }, { code: '0487', name: 'Entornos de desarrollo', year: 1, hours: 96 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 128 }, { code: '0612', name: 'Desarrollo web en entorno cliente', year: 2, hours: 140 }, { code: '0613', name: 'Desarrollo web en entorno servidor', year: 2, hours: 160 }, { code: '0614', name: 'Despliegue de aplicaciones web', year: 2, hours: 80 }, { code: '0615', name: 'Diseño de interfaces web', year: 2, hours: 120 } ], groups: [ { code: '1DAW', year: 1, shift: 'T' }, { code: '2DAW', year: 2, shift: 'T' } ] },
  { _id: 'ASIR', name: 'Administración de Sistemas Informáticos en Red', level: 'SUPERIOR', totalHours: 2000, modules: [ { code: '0369', name: 'Implantación de sistemas operativos', year: 1, hours: 224 }, { code: '0370', name: 'Planificación y administración de redes', year: 1, hours: 192 }, { code: '0371', name: 'Fundamentos de hardware', year: 1, hours: 96 }, { code: '0372', name: 'Gestión de bases de datos', year: 1, hours: 160 }, { code: '0373', name: 'Lenguajes de marcas y sistemas de gestión de información', year: 1, hours: 96 } ], groups: [ { code: '1ASIR', year: 1, shift: 'M' }, { code: '2ASIR', year: 2, shift: 'M' } ] },
  { _id: 'SMR', name: 'Sistemas Microinformáticos y Redes', level: 'MEDIO', totalHours: 2000, modules: [  ], groups: [  ] }
]);

print('student_records: ' + db.student_records.countDocuments() + ' · teachers: ' + db.teachers.countDocuments() + ' · programmes: ' + db.programmes.countDocuments());
