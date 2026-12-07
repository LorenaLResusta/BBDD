// EduGest · versión documental para MongoDB Community Server 8.0
// Generada a partir de las mismas tablas de Oracle (datos ficticios, curso 2025-26).
// Carga:  docker exec -i mongo8 mongosh < edugest_mongo.js
// Crea la base de datos "edugest" con tres colecciones: expedientes, profesores y ciclos.

db = db.getSiblingDB('edugest');
db.expedientes.drop(); db.profesores.drop(); db.ciclos.drop();

db.expedientes.insertMany([
{
  _id: 1,
  nia: '10450037',
  dni: '55568986C',
  nombre: 'Adrián',
  apellidos: 'Ferri Baeza',
  fechaNacimiento: ISODate('2006-10-18'),
  localidad: 'Alicante',
  contacto: { email: 'adrianferri1@alu.edugest.es', telefono: '610608088' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.75, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.75, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2026-02-04'), horas: 3, justificada: true }, { fecha: ISODate('2026-03-19'), horas: 3, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 4.75, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-05-08'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.75, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 2,
  nia: '10450074',
  dni: '44154098D',
  nombre: 'Rubén',
  apellidos: 'Iborra Ferri',
  fechaNacimiento: ISODate('2005-11-01'),
  localidad: 'Elche',
  contacto: { email: 'rubeniborra2@alu.edugest.es', telefono: '699695434' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.75, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.5, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 3,
  nia: '10450111',
  dni: '50814806D',
  nombre: 'Noelia',
  apellidos: 'Verdú Espí',
  fechaNacimiento: ISODate('2004-06-25'),
  localidad: 'Sant Joan d\'Alacant',
  contacto: { email: 'noeliaverdu3@alu.edugest.es', telefono: '660587809' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 3.25, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.75, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2025-09-30'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 4,
  nia: '10450148',
  dni: '36608302F',
  nombre: 'Paula',
  apellidos: 'Ferri Baeza',
  fechaNacimiento: ISODate('2005-01-10'),
  localidad: 'Alicante',
  contacto: { email: 'paulaferri4@alu.edugest.es' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 3.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 9.5, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 5,
  nia: '10450185',
  nombre: 'Andrea',
  apellidos: 'Brotons Soriano',
  fechaNacimiento: ISODate('2006-02-19'),
  localidad: 'Alicante',
  contacto: { email: 'andreabrotons5@alu.edugest.es', telefono: '639572864' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.75, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.5, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 6,
  nia: '10450222',
  dni: '76096799B',
  nombre: 'Tomás',
  apellidos: 'Cerdá Pérez',
  fechaNacimiento: ISODate('2006-04-03'),
  localidad: 'Alicante',
  contacto: { email: 'tomascerda6@alu.edugest.es', telefono: '659376353' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 }, faltas: [ { fecha: ISODate('2025-12-03'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2026-03-10'), horas: 3, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.5, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 7,
  nia: '10450259',
  dni: '63874840E',
  nombre: 'Valeria',
  apellidos: 'Quiles Marco',
  fechaNacimiento: ISODate('2004-01-20'),
  localidad: 'Sant Joan d\'Alacant',
  contacto: { email: 'valeriaquiles7@alu.edugest.es', telefono: '661054227' },
  grupo: { codigo: '1DAM', ciclo: 'DAM', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2025-10-15'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAM', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2025-09-22'), horas: 3, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 }, faltas: [ { fecha: ISODate('2025-09-26'), horas: 1, justificada: false } ] }
  ]
},
{
  _id: 8,
  nia: '10450296',
  dni: '75326361G',
  nombre: 'Iván',
  apellidos: 'Ripoll Agulló',
  fechaNacimiento: ISODate('2003-05-01'),
  localidad: 'Sant Joan d\'Alacant',
  contacto: { telefono: '645665668' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 7.75, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2026-02-23'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 4.0, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 }, faltas: [ { fecha: ISODate('2025-10-21'), horas: 3, justificada: false } ] }
  ]
},
{
  _id: 9,
  nia: '10450333',
  dni: '73361397E',
  nombre: 'Martina',
  apellidos: 'Alemany Vidal',
  fechaNacimiento: ISODate('2005-04-18'),
  localidad: 'Mutxamel',
  contacto: { email: 'martinaalemany9@alu.edugest.es', telefono: '686052214' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 9.0, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.75, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 }, faltas: [ { fecha: ISODate('2026-03-11'), horas: 1, justificada: true }, { fecha: ISODate('2026-04-29'), horas: 3, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 9.75, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 }, faltas: [ { fecha: ISODate('2026-02-25'), horas: 3, justificada: false } ] }
  ]
},
{
  _id: 10,
  nia: '10450370',
  dni: '72926056W',
  nombre: 'Nerea',
  apellidos: 'Cerdá Tomás',
  fechaNacimiento: ISODate('2005-08-04'),
  localidad: 'San Vicente del Raspeig',
  contacto: { email: 'nereacerda10@alu.edugest.es' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 9.0, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 2.25, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2026-02-10'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 9.25, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 }, faltas: [ { fecha: ISODate('2025-11-06'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 }, faltas: [ { fecha: ISODate('2026-02-16'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 3.5, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 2, nota: 7.25, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAM', cursoCiclo: 1, horas: 160 }, faltas: [ { fecha: ISODate('2025-11-25'), horas: 3, justificada: false } ] }
  ]
},
{
  _id: 11,
  nia: '10450407',
  dni: '35988837R',
  nombre: 'Hugo',
  apellidos: 'Brotons Iborra',
  fechaNacimiento: ISODate('2005-12-17'),
  localidad: 'Mutxamel',
  contacto: { email: 'hugobrotons11@alu.edugest.es', telefono: '678897218' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 4.75, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.5, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2025-11-19'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.5, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 3.5, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 2, nota: 5.75, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAM', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 12,
  nia: '10450444',
  dni: '76691674Z',
  nombre: 'Lucía',
  apellidos: 'Belda Quiles',
  fechaNacimiento: ISODate('2003-11-07'),
  localidad: 'San Vicente del Raspeig',
  contacto: { email: 'luciabelda12@alu.edugest.es', telefono: '630313272' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 }, faltas: [ { fecha: ISODate('2025-10-31'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } },
    { curso: '2025-26', convocatoria: 2, nota: 2.75, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAM', cursoCiclo: 1, horas: 256 } }
  ]
},
{
  _id: 13,
  nia: '10450481',
  dni: '42952289L',
  nombre: 'María',
  apellidos: 'Domènech Quiles',
  fechaNacimiento: ISODate('2005-01-25'),
  localidad: 'Alicante',
  contacto: { email: 'mariadomenech13@alu.edugest.es', telefono: '675664399' },
  grupo: { codigo: '2DAM', ciclo: 'DAM', curso: 2, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 2.75, modulo: { codigo: '0486', nombre: 'Acceso a datos', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 2.75, modulo: { codigo: '0488', nombre: 'Desarrollo de interfaces', ciclo: 'DAM', cursoCiclo: 2, horas: 120 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', ciclo: 'DAM', cursoCiclo: 2, horas: 100 }, faltas: [ { fecha: ISODate('2026-01-20'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0490', nombre: 'Programación de servicios y procesos', ciclo: 'DAM', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.75, modulo: { codigo: '0491', nombre: 'Sistemas de gestión empresarial', ciclo: 'DAM', cursoCiclo: 2, horas: 100 } }
  ]
},
{
  _id: 14,
  nia: '10450518',
  nombre: 'Carla',
  apellidos: 'Valero Cerdá',
  fechaNacimiento: ISODate('2004-07-08'),
  localidad: 'Alicante',
  contacto: { email: 'carlavalero14@alu.edugest.es', telefono: '676159146' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 3.5, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 }, faltas: [ { fecha: ISODate('2025-11-13'), horas: 2, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.0, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2026-04-21'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 8.5, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-02-05'), horas: 3, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 4.0, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 15,
  nia: '10450555',
  dni: '81650191F',
  nombre: 'Manuel',
  apellidos: 'Soriano Domènech',
  fechaNacimiento: ISODate('2006-12-25'),
  localidad: 'Alicante',
  contacto: { email: 'manuelsoriano15@alu.edugest.es', telefono: '621760503' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 3.0, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2026-01-14'), horas: 2, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 16,
  nia: '10450592',
  dni: '70999142M',
  nombre: 'Julia',
  apellidos: 'Espí Marco',
  fechaNacimiento: ISODate('2006-12-01'),
  localidad: 'Alicante',
  contacto: { email: 'juliaespi16@alu.edugest.es' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.25, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-03-04'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 17,
  nia: '10450629',
  dni: '60348093A',
  nombre: 'Jorge',
  apellidos: 'Iborra Alemany',
  fechaNacimiento: ISODate('2001-06-01'),
  localidad: 'El Campello',
  contacto: { email: 'jorgeiborra17@alu.edugest.es', telefono: '674289054' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.0, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 18,
  nia: '10450666',
  dni: '49697044R',
  nombre: 'Daniel',
  apellidos: 'Alemany Pérez',
  fechaNacimiento: ISODate('2001-08-22'),
  localidad: 'El Campello',
  contacto: { email: 'danielalemany18@alu.edugest.es', telefono: '664181554' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-03-25'), horas: 3, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 19,
  nia: '10450703',
  dni: '39045995E',
  nombre: 'Alba',
  apellidos: 'Torregrosa Planelles',
  fechaNacimiento: ISODate('2006-12-21'),
  localidad: 'Mutxamel',
  contacto: { telefono: '618940629' },
  grupo: { codigo: '1DAW', ciclo: 'DAW', curso: 1, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0483', nombre: 'Sistemas informáticos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.75, modulo: { codigo: '0484', nombre: 'Bases de datos', ciclo: 'DAW', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0485', nombre: 'Programación', ciclo: 'DAW', cursoCiclo: 1, horas: 256 }, faltas: [ { fecha: ISODate('2026-02-18'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0487', nombre: 'Entornos de desarrollo', ciclo: 'DAW', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'DAW', cursoCiclo: 1, horas: 128 } }
  ]
},
{
  _id: 20,
  nia: '10450740',
  dni: '88394946N',
  nombre: 'Mateo',
  apellidos: 'Sala Brotons',
  fechaNacimiento: ISODate('2003-04-09'),
  localidad: 'Alicante',
  contacto: { email: 'mateosala20@alu.edugest.es', telefono: '628385636' },
  grupo: { codigo: '2DAW', ciclo: 'DAW', curso: 2, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', ciclo: 'DAW', cursoCiclo: 2, horas: 140 }, faltas: [ { fecha: ISODate('2025-09-18'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', ciclo: 'DAW', cursoCiclo: 2, horas: 160 }, faltas: [ { fecha: ISODate('2026-05-13'), horas: 2, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 7.5, modulo: { codigo: '0614', nombre: 'Despliegue de aplicaciones web', ciclo: 'DAW', cursoCiclo: 2, horas: 80 }, faltas: [ { fecha: ISODate('2025-10-20'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 9.25, modulo: { codigo: '0615', nombre: 'Diseño de interfaces web', ciclo: 'DAW', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2026-03-17'), horas: 1, justificada: false } ] }
  ]
},
{
  _id: 21,
  nia: '10450777',
  dni: '77743897X',
  nombre: 'Elena',
  apellidos: 'Carbonell Soriano',
  fechaNacimiento: ISODate('2005-06-21'),
  localidad: 'El Campello',
  contacto: { email: 'elenacarbonell21@alu.edugest.es', telefono: '633510324' },
  grupo: { codigo: '2DAW', ciclo: 'DAW', curso: 2, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.75, modulo: { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', ciclo: 'DAW', cursoCiclo: 2, horas: 140 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', ciclo: 'DAW', cursoCiclo: 2, horas: 160 }, faltas: [ { fecha: ISODate('2025-12-16'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 1.5, modulo: { codigo: '0614', nombre: 'Despliegue de aplicaciones web', ciclo: 'DAW', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 4.25, modulo: { codigo: '0615', nombre: 'Diseño de interfaces web', ciclo: 'DAW', cursoCiclo: 2, horas: 120 } }
  ]
},
{
  _id: 22,
  nia: '10450814',
  dni: '67092848P',
  nombre: 'Sofía',
  apellidos: 'Planelles Marco',
  fechaNacimiento: ISODate('2004-07-13'),
  localidad: 'Elche',
  contacto: { email: 'sofiaplanelles22@alu.edugest.es' },
  grupo: { codigo: '2DAW', ciclo: 'DAW', curso: 2, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.25, modulo: { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', ciclo: 'DAW', cursoCiclo: 2, horas: 140 }, faltas: [ { fecha: ISODate('2026-03-24'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 5.5, modulo: { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', ciclo: 'DAW', cursoCiclo: 2, horas: 160 }, faltas: [ { fecha: ISODate('2026-04-14'), horas: 2, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 4.5, modulo: { codigo: '0614', nombre: 'Despliegue de aplicaciones web', ciclo: 'DAW', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.0, modulo: { codigo: '0615', nombre: 'Diseño de interfaces web', ciclo: 'DAW', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2026-04-08'), horas: 1, justificada: true } ] }
  ]
},
{
  _id: 23,
  nia: '10450851',
  nombre: 'Sara',
  apellidos: 'Amorós Guillem',
  fechaNacimiento: ISODate('2000-08-07'),
  localidad: 'Mutxamel',
  contacto: { email: 'saraamoros23@alu.edugest.es', telefono: '631556041' },
  grupo: { codigo: '2DAW', ciclo: 'DAW', curso: 2, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', ciclo: 'DAW', cursoCiclo: 2, horas: 140 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', ciclo: 'DAW', cursoCiclo: 2, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 3.0, modulo: { codigo: '0614', nombre: 'Despliegue de aplicaciones web', ciclo: 'DAW', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0615', nombre: 'Diseño de interfaces web', ciclo: 'DAW', cursoCiclo: 2, horas: 120 }, faltas: [ { fecha: ISODate('2026-01-06'), horas: 3, justificada: false } ] }
  ]
},
{
  _id: 24,
  nia: '10450888',
  dni: '45790750G',
  nombre: 'Nicolás',
  apellidos: 'Verdú Castelló',
  fechaNacimiento: ISODate('2005-05-11'),
  localidad: 'Alicante',
  contacto: { email: 'nicolasverdu24@alu.edugest.es', telefono: '622738887' },
  grupo: { codigo: '2DAW', ciclo: 'DAW', curso: 2, turno: 'T' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 5.0, modulo: { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', ciclo: 'DAW', cursoCiclo: 2, horas: 140 } },
    { curso: '2025-26', convocatoria: 1, nota: 5.0, modulo: { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', ciclo: 'DAW', cursoCiclo: 2, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0614', nombre: 'Despliegue de aplicaciones web', ciclo: 'DAW', cursoCiclo: 2, horas: 80 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0615', nombre: 'Diseño de interfaces web', ciclo: 'DAW', cursoCiclo: 2, horas: 120 } }
  ]
},
{
  _id: 25,
  nia: '10450925',
  dni: '35139701W',
  nombre: 'Diego',
  apellidos: 'Iborra Torregrosa',
  fechaNacimiento: ISODate('2005-09-04'),
  localidad: 'San Vicente del Raspeig',
  contacto: { email: 'diegoiborra25@alu.edugest.es', telefono: '646908920' },
  grupo: { codigo: '1ASIR', ciclo: 'ASIR', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0369', nombre: 'Implantación de sistemas operativos', ciclo: 'ASIR', cursoCiclo: 1, horas: 224 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.75, modulo: { codigo: '0370', nombre: 'Planificación y administración de redes', ciclo: 'ASIR', cursoCiclo: 1, horas: 192 }, faltas: [ { fecha: ISODate('2025-10-08'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0371', nombre: 'Fundamentos de hardware', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-02-11'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0372', nombre: 'Gestión de bases de datos', ciclo: 'ASIR', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 3.0, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-01-27'), horas: 1, justificada: false } ] }
  ]
},
{
  _id: 26,
  nia: '10450962',
  dni: '84488652S',
  nombre: 'Víctor',
  apellidos: 'Tomás Guillem',
  fechaNacimiento: ISODate('2006-12-06'),
  localidad: 'Elche',
  contacto: { email: 'victortomas26@alu.edugest.es', telefono: '627804543' },
  grupo: { codigo: '1ASIR', ciclo: 'ASIR', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.5, modulo: { codigo: '0369', nombre: 'Implantación de sistemas operativos', ciclo: 'ASIR', cursoCiclo: 1, horas: 224 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.5, modulo: { codigo: '0370', nombre: 'Planificación y administración de redes', ciclo: 'ASIR', cursoCiclo: 1, horas: 192 }, faltas: [ { fecha: ISODate('2026-03-18'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 8.25, modulo: { codigo: '0371', nombre: 'Fundamentos de hardware', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.75, modulo: { codigo: '0372', nombre: 'Gestión de bases de datos', ciclo: 'ASIR', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 } }
  ]
},
{
  _id: 27,
  nia: '10450999',
  dni: '73837603J',
  nombre: 'Álex',
  apellidos: 'Tomás Vidal',
  fechaNacimiento: ISODate('2006-09-20'),
  localidad: 'Mutxamel',
  contacto: { email: 'alextomas27@alu.edugest.es', telefono: '657158423' },
  grupo: { codigo: '1ASIR', ciclo: 'ASIR', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0369', nombre: 'Implantación de sistemas operativos', ciclo: 'ASIR', cursoCiclo: 1, horas: 224 }, faltas: [ { fecha: ISODate('2025-09-29'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 6.5, modulo: { codigo: '0370', nombre: 'Planificación y administración de redes', ciclo: 'ASIR', cursoCiclo: 1, horas: 192 }, faltas: [ { fecha: ISODate('2026-03-12'), horas: 1, justificada: false } ] },
    { curso: '2025-26', convocatoria: 1, nota: 4.5, modulo: { codigo: '0371', nombre: 'Fundamentos de hardware', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 9.75, modulo: { codigo: '0372', nombre: 'Gestión de bases de datos', ciclo: 'ASIR', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.25, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2026-01-21'), horas: 3, justificada: false } ] }
  ]
},
{
  _id: 28,
  nia: '10451036',
  dni: '63186554B',
  nombre: 'Pablo',
  apellidos: 'Amorós Carbonell',
  fechaNacimiento: ISODate('2006-10-21'),
  localidad: 'Alicante',
  contacto: { email: 'pabloamoros28@alu.edugest.es' },
  grupo: { codigo: '1ASIR', ciclo: 'ASIR', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 6.0, modulo: { codigo: '0369', nombre: 'Implantación de sistemas operativos', ciclo: 'ASIR', cursoCiclo: 1, horas: 224 } },
    { curso: '2025-26', convocatoria: 1, modulo: { codigo: '0370', nombre: 'Planificación y administración de redes', ciclo: 'ASIR', cursoCiclo: 1, horas: 192 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0371', nombre: 'Fundamentos de hardware', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2025-10-10'), horas: 1, justificada: true } ] },
    { curso: '2025-26', convocatoria: 1, nota: 1.75, modulo: { codigo: '0372', nombre: 'Gestión de bases de datos', ciclo: 'ASIR', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 6.75, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 } }
  ]
},
{
  _id: 29,
  nia: '10451073',
  dni: '52535505D',
  nombre: 'Aitana',
  apellidos: 'Pascual Brotons',
  fechaNacimiento: ISODate('2006-07-10'),
  localidad: 'Alicante',
  contacto: { email: 'aitanapascual29@alu.edugest.es', telefono: '686824567' },
  grupo: { codigo: '1ASIR', ciclo: 'ASIR', curso: 1, turno: 'M' },
  matriculas: [
    { curso: '2025-26', convocatoria: 1, nota: 7.25, modulo: { codigo: '0369', nombre: 'Implantación de sistemas operativos', ciclo: 'ASIR', cursoCiclo: 1, horas: 224 } },
    { curso: '2025-26', convocatoria: 1, nota: 9.25, modulo: { codigo: '0370', nombre: 'Planificación y administración de redes', ciclo: 'ASIR', cursoCiclo: 1, horas: 192 } },
    { curso: '2025-26', convocatoria: 1, nota: 7.5, modulo: { codigo: '0371', nombre: 'Fundamentos de hardware', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 } },
    { curso: '2025-26', convocatoria: 1, nota: 8.0, modulo: { codigo: '0372', nombre: 'Gestión de bases de datos', ciclo: 'ASIR', cursoCiclo: 1, horas: 160 } },
    { curso: '2025-26', convocatoria: 1, nota: 10.0, modulo: { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', ciclo: 'ASIR', cursoCiclo: 1, horas: 96 }, faltas: [ { fecha: ISODate('2025-10-29'), horas: 1, justificada: true } ] }
  ]
},
{
  _id: 30,
  nia: '10451110',
  dni: '24667071P',
  nombre: 'Zoe',
  apellidos: 'Iborra Valero',
  fechaNacimiento: ISODate('2006-06-22'),
  localidad: 'Sant Joan d\'Alacant',
  contacto: { telefono: '639706969' },
  matriculas: []
},
{
  _id: 31,
  nia: '10451147',
  dni: '31233407M',
  nombre: 'Lucas',
  apellidos: 'Agulló Cerdá',
  fechaNacimiento: ISODate('2006-04-18'),
  localidad: 'Alicante',
  contacto: { email: 'lucasagullo31@alu.edugest.es', telefono: '627202308' },
  matriculas: []
},
{
  _id: 32,
  nia: '10451184',
  nombre: 'Irene',
  apellidos: 'Belda Iborra',
  fechaNacimiento: ISODate('2006-07-28'),
  localidad: 'Mutxamel',
  contacto: { email: 'irenebelda32@alu.edugest.es', telefono: '642961184' },
  matriculas: []
}
]);

db.profesores.insertMany([
  { _id: 101, dni: '21456789C', nombre: 'Marta', apellidos: 'Soler Ivars', email: 'msoler@edugest.es', fechaAlta: ISODate('2009-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: true }, imparte: [ { modulo: '0483', grupo: '1DAM', horasSemanales: 5 }, { modulo: '0484', grupo: '1DAM', horasSemanales: 5 }, { modulo: '0483', grupo: '1DAW', horasSemanales: 5 } ] },
  { _id: 102, dni: '33615724M', nombre: 'Javier', apellidos: 'Pastor Gil', email: 'jpastor@edugest.es', fechaAlta: ISODate('2012-09-01'), especialidad: 'Sistemas y Aplicaciones Informáticas', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0487', grupo: '1DAM', horasSemanales: 3 }, { modulo: '0491', grupo: '2DAM', horasSemanales: 3 }, { modulo: '0484', grupo: '1DAW', horasSemanales: 5 }, { modulo: '0372', grupo: '1ASIR', horasSemanales: 5 } ] },
  { _id: 103, dni: '45120387E', nombre: 'Lucía', apellidos: 'Ferrándiz Mora', email: 'lferrandiz@edugest.es', fechaAlta: ISODate('2015-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0485', grupo: '1DAM', horasSemanales: 8 }, { modulo: '0486', grupo: '2DAM', horasSemanales: 4 }, { modulo: '0490', grupo: '2DAM', horasSemanales: 2 } ] },
  { _id: 104, dni: '48903165J', nombre: 'Andrés', apellidos: 'Navarro Ruiz', email: 'anavarro@edugest.es', fechaAlta: ISODate('2016-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0373', grupo: '1DAM', horasSemanales: 4 }, { modulo: '0488', grupo: '2DAM', horasSemanales: 4 }, { modulo: '0487', grupo: '1DAW', horasSemanales: 3 }, { modulo: '0373', grupo: '1DAW', horasSemanales: 4 } ] },
  { _id: 105, dni: '52741098M', nombre: 'Elena', apellidos: 'Brotons Sala', email: 'ebrotons@edugest.es', fechaAlta: ISODate('2017-09-01'), especialidad: 'Sistemas y Aplicaciones Informáticas', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0369', grupo: '1ASIR', horasSemanales: 7 }, { modulo: '0370', grupo: '1ASIR', horasSemanales: 6 }, { modulo: '0371', grupo: '1ASIR', horasSemanales: 3 }, { modulo: '0373', grupo: '1ASIR', horasSemanales: 3 } ] },
  { _id: 106, dni: '39286514F', nombre: 'Raúl', apellidos: 'Cano Vidal', email: 'rcano@edugest.es', fechaAlta: ISODate('2018-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0489', grupo: '2DAM', horasSemanales: 3 }, { modulo: '0485', grupo: '1DAW', horasSemanales: 8 }, { modulo: '0612', grupo: '2DAW', horasSemanales: 4 } ] },
  { _id: 107, dni: '74318260Q', nombre: 'Nuria', apellidos: 'Gómez Pérez', email: 'ngomez@edugest.es', fechaAlta: ISODate('2019-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [ { modulo: '0613', grupo: '2DAW', horasSemanales: 5 }, { modulo: '0614', grupo: '2DAW', horasSemanales: 3 }, { modulo: '0615', grupo: '2DAW', horasSemanales: 4 } ] },
  { _id: 108, dni: '53067941H', nombre: 'Pablo', apellidos: 'Lillo Martí', email: 'plillo@edugest.es', fechaAlta: ISODate('2021-09-01'), especialidad: 'Informática', departamento: { id: 1, nombre: 'Informática y Comunicaciones', esJefe: false }, imparte: [  ] },
  { _id: 109, dni: '21369874E', nombre: 'Carmen', apellidos: 'Ortiz Llorca', email: 'cortiz@edugest.es', fechaAlta: ISODate('2010-09-01'), especialidad: 'Formación y Orientación Laboral', departamento: { id: 2, nombre: 'Formación y Orientación Laboral', esJefe: true }, imparte: [  ] },
  { _id: 110, dni: '46852309K', nombre: 'Sergio', apellidos: 'Ramos Climent', email: 'sramos@edugest.es', fechaAlta: ISODate('2020-09-01'), especialidad: 'Formación y Orientación Laboral', departamento: { id: 2, nombre: 'Formación y Orientación Laboral', esJefe: false }, imparte: [  ] },
  { _id: 111, dni: '71520846T', nombre: 'Laura', apellidos: 'Vicent Ribes', email: 'lvicent@edugest.es', fechaAlta: ISODate('2016-09-01'), especialidad: 'Inglés', departamento: { id: 3, nombre: 'Inglés', esJefe: true }, imparte: [  ] },
  { _id: 112, dni: '37094512C', nombre: 'David', apellidos: 'Esteve Juan', email: 'desteve@edugest.es', fechaAlta: ISODate('2018-09-01'), especialidad: 'Administración de Empresas', departamento: { id: 5, nombre: 'Administración y Gestión', esJefe: true }, imparte: [  ] }
]);

db.ciclos.insertMany([
  { _id: 'DAM', nombre: 'Desarrollo de Aplicaciones Multiplataforma', grado: 'SUPERIOR', horasTotales: 2000, modulos: [ { codigo: '0483', nombre: 'Sistemas informáticos', curso: 1, horas: 160 }, { codigo: '0484', nombre: 'Bases de datos', curso: 1, horas: 160 }, { codigo: '0485', nombre: 'Programación', curso: 1, horas: 256 }, { codigo: '0487', nombre: 'Entornos de desarrollo', curso: 1, horas: 96 }, { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', curso: 1, horas: 128 }, { codigo: '0486', nombre: 'Acceso a datos', curso: 2, horas: 120 }, { codigo: '0488', nombre: 'Desarrollo de interfaces', curso: 2, horas: 120 }, { codigo: '0489', nombre: 'Programación multimedia y dispositivos móviles', curso: 2, horas: 100 }, { codigo: '0490', nombre: 'Programación de servicios y procesos', curso: 2, horas: 80 }, { codigo: '0491', nombre: 'Sistemas de gestión empresarial', curso: 2, horas: 100 } ], grupos: [ { codigo: '1DAM', curso: 1, turno: 'M' }, { codigo: '2DAM', curso: 2, turno: 'M' } ] },
  { _id: 'DAW', nombre: 'Desarrollo de Aplicaciones Web', grado: 'SUPERIOR', horasTotales: 2000, modulos: [ { codigo: '0483', nombre: 'Sistemas informáticos', curso: 1, horas: 160 }, { codigo: '0484', nombre: 'Bases de datos', curso: 1, horas: 160 }, { codigo: '0485', nombre: 'Programación', curso: 1, horas: 256 }, { codigo: '0487', nombre: 'Entornos de desarrollo', curso: 1, horas: 96 }, { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', curso: 1, horas: 128 }, { codigo: '0612', nombre: 'Desarrollo web en entorno cliente', curso: 2, horas: 140 }, { codigo: '0613', nombre: 'Desarrollo web en entorno servidor', curso: 2, horas: 160 }, { codigo: '0614', nombre: 'Despliegue de aplicaciones web', curso: 2, horas: 80 }, { codigo: '0615', nombre: 'Diseño de interfaces web', curso: 2, horas: 120 } ], grupos: [ { codigo: '1DAW', curso: 1, turno: 'T' }, { codigo: '2DAW', curso: 2, turno: 'T' } ] },
  { _id: 'ASIR', nombre: 'Administración de Sistemas Informáticos en Red', grado: 'SUPERIOR', horasTotales: 2000, modulos: [ { codigo: '0369', nombre: 'Implantación de sistemas operativos', curso: 1, horas: 224 }, { codigo: '0370', nombre: 'Planificación y administración de redes', curso: 1, horas: 192 }, { codigo: '0371', nombre: 'Fundamentos de hardware', curso: 1, horas: 96 }, { codigo: '0372', nombre: 'Gestión de bases de datos', curso: 1, horas: 160 }, { codigo: '0373', nombre: 'Lenguajes de marcas y sistemas de gestión de información', curso: 1, horas: 96 } ], grupos: [ { codigo: '1ASIR', curso: 1, turno: 'M' }, { codigo: '2ASIR', curso: 2, turno: 'M' } ] },
  { _id: 'SMR', nombre: 'Sistemas Microinformáticos y Redes', grado: 'MEDIO', horasTotales: 2000, modulos: [  ], grupos: [  ] }
]);

print('expedientes: ' + db.expedientes.countDocuments() + ' · profesores: ' + db.profesores.countDocuments() + ' · ciclos: ' + db.ciclos.countDocuments());
