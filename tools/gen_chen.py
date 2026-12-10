#!/usr/bin/env python3
"""Diagramas E/R de los apuntes (UD02, UD03 y UD05) con la notación de clase.

Notación (la de los exámenes del módulo):
  - rombo dividido en dos mitades: la mitad que mira a una entidad va en negro si su máximo es N
    y en blanco si es 1 (1:1 blanco, N:M negro, 1:N mitad y mitad);
  - ternaria: triángulo dividido en cuatro; cada esquina, negra si su máximo es N;
  - (mín,máx) junto a cada entidad; E (existencia) o ID (identificación) junto a la entidad
    dependiente, que se dibuja con doble rectángulo;
  - especialización: triángulo con arco si es disjunta y rótulo (T/P, D/S);
  - agregación: recuadro alrededor de la relación agregada.

Uso: python3 tools/gen_chen.py [nombre ...]   → escribe en assets/images/
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from chen_eer import A, K, KP, MV, D, AK, C, E, R, ISA, AGG, Model, draw  # noqa: E402

IMG = os.path.join(os.path.dirname(__file__), "..", "assets", "images")

M = {
    # ------------------------------------------------------------- UD02 teoría
    "generalization-hierarchy": Model(
        "Jerarquía de especialización de PERSONA", "PERSONA se especializa en ALUMNO, PROFESOR y PAS: total y disjunta",
        [E("PERSONA", [K("dni"), A("nombre"), A("email")]), E("ALUMNO", [A("nº_expediente"), A("ciclo")]),
         E("PROFESOR", [A("especialidad"), A("departamento")]), E("PAS", [A("puesto"), A("unidad")])],
        isas=[ISA("PERSONA", ["ALUMNO", "PROFESOR", "PAS"], "d", True)],
        pos={"PERSONA": (2.8, 0), "ISA:PERSONA": (2.8, 1.4), "ALUMNO": (0.3, 2.9), "PROFESOR": (2.8, 2.9), "PAS": (5.3, 2.9)},
        tips={"PERSONA": "Supertipo: atributos comunes (dni, nombre, email) que heredan los subtipos.",
              "ISA:PERSONA": "Triángulo de especialización. El arco indica disjunta (cada persona está en un solo subtipo); el rótulo (T,D) indica total y disjunta.",
              "ALUMNO": "Subtipo con atributos propios: nº de expediente y ciclo.",
              "PROFESOR": "Subtipo: especialidad y departamento.",
              "PAS": "Personal de administración y servicios: puesto y unidad."}),
    "agregacion-matrimonio": Model(
        "Agregación MATRIMONIO", "La relación casado_con entre HOMBRE y MUJER se agrega y se relaciona con JUZGADO",
        [E("HOMBRE", [K("dni"), A("nombre")]), E("MUJER", [K("dni"), A("nombre")]), E("JUZGADO", [K("cod_juzgado"), A("ciudad")])],
        [R("casado_con", [("HOMBRE", "(0,1)", None), ("MUJER", "(0,1)", None)], [A("fecha")]),
         R("registrado_en", [("MATRIMONIO", "(0,N)", None), ("JUZGADO", "(0,1)", None)])],
        aggs=[AGG("MATRIMONIO", ["HOMBRE", "MUJER", "casado_con"])],
        pos={"HOMBRE": (0, 0.6), "casado_con": (2.2, 0.6), "MUJER": (4.4, 0.6), "registrado_en": (2.2, 2.6), "JUZGADO": (2.2, 3.9)},
        tips={"MATRIMONIO": "Agregación: la relación casado_con, con sus dos entidades, se trata como una entidad.",
              "casado_con": "1:1: rombo blanco. Cada hombre con una mujer como máximo y al revés.",
              "registrado_en": "1:N: la mitad negra mira a MATRIMONIO (un juzgado registra muchos matrimonios); (0,1) junto a JUZGADO porque no todos los matrimonios son civiles."}),
    "ternaria-imparte": Model(
        "Relación ternaria imparte", "PROFESOR imparte ASIGNATURA a GRUPO",
        [E("PROFESOR", [K("dni"), A("nombre")]), E("ASIGNATURA", [K("cod_asig"), A("nombre")]), E("GRUPO", [K("cod_grupo"), A("turno")])],
        [R("imparte", [("PROFESOR", "(1,1)", None), ("ASIGNATURA", "(1,N)", None), ("GRUPO", "(1,N)", None)])],
        tips={"imparte": "Ternaria 1:N:N. La esquina de PROFESOR va en blanco: una pareja (asignatura, grupo) tiene un solo profesor. Las de ASIGNATURA y GRUPO van en negro."}),
    "eer-example-pava": Model(
        "Diagrama E/R de la repostería PAVA S.A.", "CLIENTE realiza PEDIDO, que incluye FORMATO_PRODUCTO; PRODUCTO se vende en formatos, se compone de INGREDIENTE y es similar a COMPETIDOR",
        [E("CLIENTE", [K("nif"), A("nombre"), A("dirección")]), E("PEDIDO", [K("num_pedido"), A("fecha")]),
         E("FORMATO_PRODUCTO", [A("precio"), KP("peso_gramos")], weak=True), E("PRODUCTO", [K("cod_producto"), A("nombre")]),
         E("INGREDIENTE", [K("cod_ingrediente"), A("nombre")]), E("COMPETIDOR", [K("cod_competidor"), A("marca")]),
         E("PROMOCIÓN", [K("cod_promo"), A("descuento")])],
        [R("realiza", [("CLIENTE", "(1,1)", None), ("PEDIDO", "(0,N)", None)]),
         R("incluye", [("PEDIDO", "(0,N)", None), ("FORMATO_PRODUCTO", "(1,N)", None)], [A("unidades")]),
         R("se_vende_en", [("PRODUCTO", "(1,1)", None), ("FORMATO_PRODUCTO", "(1,N)", None)], ident=True),
         R("compuesto_por", [("PRODUCTO", "(1,N)", None), ("INGREDIENTE", "(1,N)", None)], [A("porcentaje")]),
         R("similar_a", [("PRODUCTO", "(0,N)", None), ("COMPETIDOR", "(0,N)", None)]),
         R("aplica", [("PROMOCIÓN", "(0,1)", None), ("FORMATO_PRODUCTO", "(0,N)", None)])],
        tips={"CLIENTE": "Quien compra. Atributos: nif, nombre y dirección.",
              "realiza": "1:N: un cliente realiza muchos pedidos; cada pedido es de un cliente. Mitad negra hacia PEDIDO.",
              "incluye": "N:M (rombo negro): un pedido incluye varios formatos y un formato aparece en muchos pedidos; unidades es atributo de la relación.",
              "FORMATO_PRODUCTO": "Entidad débil (doble rectángulo, ID): el peso solo identifica el formato dentro de su producto.",
              "compuesto_por": "N:M con el atributo porcentaje de cada ingrediente en la receta.",
              "similar_a": "N:M: un producto se compara con productos de marcas rivales.",
              "PROMOCIÓN": "Descuento aplicable a formatos de producto."}),
    # ------------------------------------------------------------- Proyecto EduGest
    "edugest-caso-guiado": Model(
        "EduGest: ciclos, módulos, grupos y alumnado", "CICLO se compone de MODULO y organiza GRUPO; ALUMNO pertenece a GRUPO y se matricula en MODULO (N:M con atributos)",
        [E("CICLO", [K("cod_ciclo"), A("nombre"), A("grado"), A("horas")]),
         E("MODULO", [K("id_modulo"), A("codigo"), A("nombre"), A("curso")]),
         E("GRUPO", [K("cod_grupo"), A("curso"), A("turno")]),
         E("ALUMNO", [K("nia"), AK("dni"), A("nombre"), A("fecha_nac")])],
        [R("se_compone_de", [("CICLO", "(1,1)", None), ("MODULO", "(0,N)", None)]),
         R("organiza", [("CICLO", "(1,1)", None), ("GRUPO", "(0,N)", None)]),
         R("pertenece", [("GRUPO", "(0,1)", None), ("ALUMNO", "(0,N)", None)]),
         R("se_matricula", [("ALUMNO", "(0,N)", None), ("MODULO", "(0,N)", None)],
           [A("curso_academico"), A("fecha"), A("convocatoria"), A("nota_final")])],
        tips={"se_compone_de": "1:N: un ciclo tiene muchos módulos (SMR aún ninguno: 0); cada módulo es de un solo ciclo (1,1).",
              "organiza": "1:N: cada grupo pertenece a un ciclo; un ciclo puede no tener grupos todavía.",
              "pertenece": "1:N: un grupo tiene muchos alumnos; un alumno está en un grupo como mucho (0,1), porque los recién llegados aún no tienen.",
              "se_matricula": "N:M (rombo negro) con atributos: la nota depende de la pareja alumno-módulo y del curso académico, que forma parte de la identificación de cada matrícula.",
              "MODULO": "Identificador artificial id_modulo: el código 0484 se repite en DAM y DAW. (codigo, ciclo) debe ser único."}),
    "edugest-referencia": Model(
        "EduGest: modelo E/R de referencia", "Modelo completo de EduGest: departamentos, profesorado, ciclos, módulos, grupos, alumnado, matrícula (agregación), faltas e imparte (ternaria)",
        [E("DEPARTAMENTO", [K("id_departamento"), AK("nombre")]),
         E("PROFESOR", [K("id_profesor"), AK("dni"), A("nombre")]),
         E("CICLO", [K("cod_ciclo"), A("nombre"), A("grado")]),
         E("MODULO", [K("id_modulo"), A("codigo"), A("nombre"), A("curso")]),
         E("GRUPO", [K("cod_grupo"), A("curso"), A("turno")]),
         E("ALUMNO", [K("nia"), AK("dni"), A("nombre"), A("email")]),
         E("FALTA_ASISTENCIA", [KP("fecha"), A("horas"), A("justificada")], weak=True)],
        [R("pertenece_a", [("DEPARTAMENTO", "(1,1)", None), ("PROFESOR", "(0,N)", None)]),
         R("es_jefe_de", [("PROFESOR", "(0,1)", None), ("DEPARTAMENTO", "(0,1)", None)]),
         R("se_compone_de", [("CICLO", "(1,1)", None), ("MODULO", "(0,N)", None)]),
         R("organiza", [("CICLO", "(1,1)", None), ("GRUPO", "(0,N)", None)]),
         R("tutoriza", [("PROFESOR", "(0,1)", None), ("GRUPO", "(0,1)", None)]),
         R("pertenece", [("GRUPO", "(0,1)", None), ("ALUMNO", "(0,N)", None)]),
         R("se_matricula", [("ALUMNO", "(0,N)", None), ("MODULO", "(0,N)", None)],
           [A("curso_academico"), A("convocatoria"), A("nota_final")]),
         R("registra", [("MATRICULA", "(1,1)", None), ("FALTA_ASISTENCIA", "(0,N)", None)], ident=True),
         R("imparte", [("PROFESOR", "(1,1)", None), ("MODULO", "(0,N)", None), ("GRUPO", "(0,N)", None)],
           [A("curso_academico"), A("horas_semanales")])],
        aggs=[AGG("MATRICULA", ["ALUMNO", "MODULO", "se_matricula"])],
        pos={"DEPARTAMENTO": (0.2, 0), "pertenece_a": (2.3, -0.8), "es_jefe_de": (2.3, 0.8), "PROFESOR": (4.4, 0),
             "tutoriza": (7.2, 0), "imparte": (4.4, 2.4), "MODULO": (1.6, 3.8), "GRUPO": (7.2, 3.8),
             "se_compone_de": (3.8, 4.9), "CICLO": (5.0, 5.8), "organiza": (6.3, 4.9),
             "se_matricula": (1.6, 6.2), "ALUMNO": (1.6, 8.4), "pertenece": (7.9, 8.4),
             "registra": (-0.9, 6.2), "FALTA_ASISTENCIA": (-3.3, 6.2)},
        tips={"pertenece_a": "1:N: cada profesor pertenece a un departamento; un departamento puede no tener profesorado (Matemáticas).",
              "es_jefe_de": "1:1 (rombo blanco): un profesor dirige como mucho un departamento y cada departamento tiene como mucho un jefe. Que el jefe sea de ese departamento es una restricción textual.",
              "tutoriza": "1:1 opcional en los dos lados: un profesor tutoriza un grupo como mucho y un grupo puede no tener tutor.",
              "se_matricula": "N:M con atributos. El curso académico forma parte de la identificación: se puede repetir un módulo otro curso.",
              "MATRICULA": "Agregación: la matrícula (alumno, módulo, curso) se trata como una entidad para relacionarla con las faltas.",
              "registra": "Relación identificadora (ID): la falta solo se identifica por su fecha dentro de su matrícula.",
              "FALTA_ASISTENCIA": "Entidad débil (doble rectángulo): una falta no existe sin la matrícula a la que se refiere.",
              "imparte": "Ternaria N:N:1 con atributos: para una pareja (módulo, grupo) en un curso hay un solo profesor (esquina blanca); módulos y grupos, esquinas negras."}),
    "er-ej-libreria": Model(
        "Librería y editoriales", "EDITORIAL edita LIBRO (1:N); AUTOR escribe LIBRO (N:M)",
        [E("EDITORIAL", [K("cod_editorial"), A("nombre"), A("dirección"), A("teléfono")]),
         E("LIBRO", [K("isbn"), A("título"), A("num_páginas"), A("precio")]),
         E("AUTOR", [K("cod_autor"), A("nombre"), A("nacionalidad")])],
        [R("edita", [("EDITORIAL", "(1,1)", None), ("LIBRO", "(0,N)", None)]),
         R("escribe", [("AUTOR", "(1,N)", None), ("LIBRO", "(1,N)", None)])]),
    "er-ej-empresa": Model(
        "Empresa, departamentos e hijos", "EMPLEADO pertenece a DEPARTAMENTO (1:N), dirige DEPARTAMENTO (1:1) y tiene HIJO (débil)",
        [E("DEPARTAMENTO", [K("cod_dep"), A("nombre_dep")]),
         E("EMPLEADO", [K("num_emp"), AK("dni"), A("nombre"), A("dirección"), A("fecha_alta")]),
         E("HIJO", [KP("num_hijo"), A("nombre_hijo")], weak=True)],
        [R("pertenece", [("DEPARTAMENTO", "(1,1)", None), ("EMPLEADO", "(1,N)", None)]),
         R("dirige", [("EMPLEADO", "(1,1)", None), ("DEPARTAMENTO", "(0,1)", None)]),
         R("tiene", [("EMPLEADO", "(1,1)", None), ("HIJO", "(0,N)", None)], ident=True)]),
    # ------------------------------------------------------------- UD03 y UD05
    "chen-actor-pelicula": Model(
        "ACTOR participa en PELICULA (N:M)", "Relación N:M con atributos personaje y orden_aparicion",
        [E("ACTOR", [K("id_actor"), A("nombre")]), E("PELICULA", [K("id_pelicula"), A("titulo")])],
        [R("participa", [("ACTOR", "(1,N)", None), ("PELICULA", "(0,N)", None)], [A("personaje"), A("orden_aparicion")])],
        tips={"participa": "N:M (rombo negro): un actor participa en muchas películas y una película tiene muchos actores. Los atributos de la relación pertenecen a la pareja."}),
    "chen-alumno-asignatura": Model(
        "ALUMNO se matricula en ASIGNATURA (N:M)", "Relación N:M con atributos fecha y nota",
        [E("ALUMNO", [K("id_alumno"), A("nombre")]), E("ASIGNATURA", [K("id_asignatura"), A("titulo")])],
        [R("matricula", [("ALUMNO", "(0,N)", None), ("ASIGNATURA", "(1,N)", None)], [A("fecha"), A("nota")])],
        tips={"matricula": "N:M con atributos propios: la nota depende de la pareja alumno-asignatura. Pasará a una tabla intermedia."}),
    "chen-cliente-pedido": Model(
        "CLIENTE realiza PEDIDO (1:N)", "Relación 1:N",
        [E("CLIENTE", [K("id_cliente"), A("nombre"), A("email")]), E("PEDIDO", [K("num_pedido"), A("fecha_pedido"), A("importe")])],
        [R("realiza", [("CLIENTE", "(1,1)", None), ("PEDIDO", "(0,N)", None)])],
        tips={"realiza": "1:N: mitad negra hacia PEDIDO (un cliente hace muchos pedidos) y blanca hacia CLIENTE (cada pedido es de un cliente). La FK irá en PEDIDO."}),
    "chen-paciente-consulta": Model(
        "PACIENTE realiza CONSULTA (1:N)", "Relación 1:N",
        [E("PACIENTE", [K("id_paciente"), AK("dni")]), E("CONSULTA", [K("id_consulta"), A("fecha"), A("importe")])],
        [R("realiza", [("PACIENTE", "(1,1)", None), ("CONSULTA", "(0,N)", None)])],
        tips={"realiza": "1:N: un paciente tiene muchas consultas; cada consulta es de un paciente."}),
    "chen-empleado-vehiculo": Model(
        "EMPLEADO tiene asignado un VEHICULO (1:1 opcional)", "Relación 1:1 (0,1)-(0,1)",
        [E("EMPLEADO", [K("id_empleado"), A("nombre")]), E("VEHICULO", [K("matricula"), A("modelo")])],
        [R("asigna", [("EMPLEADO", "(0,1)", None), ("VEHICULO", "(0,1)", None)])],
        tips={"asigna": "1:1 (rombo blanco) con participación opcional en ambos lados: puede haber empleados sin vehículo y vehículos sin asignar."}),
    "chen-edificio-aula": Model(
        "EDIFICIO identifica AULA (entidad débil)", "Entidad débil por identificación",
        [E("EDIFICIO", [K("cod_edificio"), A("nombre")]), E("AULA", [KP("num_aula"), A("capacidad")], weak=True)],
        [R("identifica", [("EDIFICIO", "(1,1)", None), ("AULA", "(1,N)", None)], ident=True)],
        tips={"AULA": "Entidad débil (doble rectángulo). ID: el número de aula solo identifica dentro de su edificio; la PK será (cod_edificio, num_aula).",
              "identifica": "1:N identificadora: la etiqueta ID va junto a la entidad débil."}),
    "chen-hotel-habitacion": Model(
        "HOTEL contiene HABITACION (entidad débil)", "Entidad débil por identificación",
        [E("HOTEL", [K("id_hotel"), A("nombre")]), E("HABITACION", [KP("num_habitacion"), A("capacidad"), A("precio_noche")], weak=True)],
        [R("contiene", [("HOTEL", "(1,1)", None), ("HABITACION", "(1,N)", None)], ident=True)],
        tips={"HABITACION": "La habitación 101 existe en muchos hoteles: solo se identifica junto a su hotel (ID)."}),
    "chen-biblioteca": Model(
        "Modelo E/R de la biblioteca", "AUTOR escribe LIBRO (N:M); LIBRO identifica EJEMPLAR (entidad débil)",
        [E("AUTOR", [K("id_autor"), A("nombre")]), E("LIBRO", [K("isbn"), A("titulo")]),
         E("EJEMPLAR", [KP("num_ejemplar"), A("estado")], weak=True)],
        [R("escribe", [("AUTOR", "(1,N)", None), ("LIBRO", "(1,N)", None)], [A("orden_autoria")]),
         R("identifica", [("LIBRO", "(1,1)", None), ("EJEMPLAR", "(1,N)", None)], ident=True)],
        pos={"AUTOR": (0, 0), "escribe": (2, 0), "LIBRO": (4, 0), "identifica": (6, 0), "EJEMPLAR": (8, 0)},
        tips={"escribe": "N:M: un autor escribe varios libros y un libro puede tener varios autores. orden_autoria indica quién firma primero.",
              "identifica": "Relación identificadora (ID): el ejemplar no existe sin su libro; su clave es (isbn, num_ejemplar)."}),
    "chen-jerarquia-empleados": Model(
        "Especialización de EMPLEADO", "EMPLEADO se especializa en PROGRAMADOR y ADMINISTRATIVO (parcial y disjunta)",
        [E("EMPLEADO", [K("id_empleado"), A("nombre"), A("salario")]),
         E("PROGRAMADOR", [A("lenguaje_principal")]), E("ADMINISTRATIVO", [A("nivel_ofimatica")])],
        isas=[ISA("EMPLEADO", ["PROGRAMADOR", "ADMINISTRATIVO"], "d", False)],
        pos={"EMPLEADO": (2.2, 0), "ISA:EMPLEADO": (2.2, 1.4), "PROGRAMADOR": (0.6, 2.6), "ADMINISTRATIVO": (3.9, 2.6)},
        tips={"ISA:EMPLEADO": "Triángulo de especialización: todo programador es un empleado y hereda sus atributos. El arco indica que es disjunta."}),
    # ------------------------------------------------------------- UD02 prácticas
    "ud02/ej04": Model(
        "Naviera: capitanes, contenedores, puertos y barcos", "CAPITÁN transporta CONTENEDOR (1:N). CONTENEDOR llega a PUERTO (N:1). CAPITÁN gobierna BARCO (N:M con fechas).",
        [E("CAPITÁN", [K("dni"), A("nombre"), A("dirección"), A("población"), A("teléfono"), A("salario")]),
         E("CONTENEDOR", [K("cód_contenedor"), A("descripción"), A("dir_remitente"), A("dir_destinatario")]),
         E("PUERTO", [K("cód_puerto"), A("nombre")]),
         E("BARCO", [K("matrícula"), A("nombre"), A("astillero"), A("potencia_motor")])],
        [R("transporta", [("CAPITÁN", "(1,1)", None), ("CONTENEDOR", "(0,N)", None)]),
         R("llega a", [("PUERTO", "(1,1)", None), ("CONTENEDOR", "(0,N)", None)]),
         R("gobierna", [("CAPITÁN", "(0,N)", None), ("BARCO", "(0,N)", None)], [KP("fecha_inicio"), A("fecha_fin")])]),
    "ud02/ej06": Model(
        "Instituto: módulos, matrículas, delegados y casilleros", "PROFESOR imparte MÓDULO (1:N); MÓDULO es requisito de MÓDULO (N:M reflexiva); ALUMNO se matricula en MÓDULO (N:M con fecha); ALUMNO es delegado de ALUMNO (1:N reflexiva); ALUMNO tiene CASILLERO (1:1).",
        [E("PROFESOR", [K("dni"), A("nombre"), A("dirección"), A("teléfono")]),
         E("MÓDULO", [K("código"), A("nombre")]),
         E("ALUMNO", [K("nº_expediente"), A("nombre"), A("apellidos"), A("curso"), A("fecha_nacimiento")]),
         E("CASILLERO", [K("nº_casillero"), A("tamaño_m")])],
        [R("imparte", [("PROFESOR", "(1,1)", None), ("MÓDULO", "(1,N)", None)]),
         R("es requisito de", [("MÓDULO", "(0,N)", "previo"), ("MÓDULO", "(0,N)", "posterior")]),
         R("se matricula", [("MÓDULO", "(1,N)", None), ("ALUMNO", "(0,N)", None)], [A("fecha_matrícula")]),
         R("es delegado de", [("ALUMNO", "(0,1)", "delegado"), ("ALUMNO", "(0,N)", "representado")]),
         R("tiene", [("CASILLERO", "(0,1)", None), ("ALUMNO", "(0,1)", None)])]),
    "ud02/ej10": Model(
        "Concesionario: ventas, revisiones y mecánicos", "CLIENTE compra COCHE (1:N). COCHE pasa REVISIÓN (identificadora, débil). MECÁNICO realiza REVISIÓN. MECÁNICO supervisa a MECÁNICO.",
        [E("CLIENTE", [K("cód_cliente"), AK("nif"), A("nombre"), A("dirección"), A("ciudad"), A("teléfono")]),
         E("COCHE", [K("matrícula"), A("marca"), A("modelo"), A("color"), A("precio_venta")]),
         E("REVISIÓN", [KP("nº_revisión"), A("cambio_filtro"), A("cambio_aceite"), A("cambio_frenos"), A("otros")], weak=True),
         E("MECÁNICO", [K("cód_empleado"), AK("dni"), A("nombre"), A("dirección"), A("teléfono")])],
        [R("compra", [("CLIENTE", "(0,1)", None), ("COCHE", "(0,N)", None)]),
         R("pasa", [("COCHE", "(1,1)", None), ("REVISIÓN", "(0,N)", None)], ident=True),
         R("realiza", [("MECÁNICO", "(1,1)", None), ("REVISIÓN", "(0,N)", None)]),
         R("supervisa", [("MECÁNICO", "(0,1)", "supervisor"), ("MECÁNICO", "(0,N)", "supervisado")])]),
    "ud02/ej11": Model(
        "Casas rurales: provincias, ciudades y habitaciones", "PROVINCIA tiene CIUDAD (débil). CASA_RURAL está en CIUDAD (N:1). CASA_RURAL tiene HABITACIÓN (débil). CLIENTE se aloja en HABITACIÓN (N:M con fechas).",
        [E("PROVINCIA", [K("nombre"), A("área"), A("población")]),
         E("CIUDAD", [KP("nombre"), A("habitantes")], weak=True),
         E("CASA_RURAL", [K("nombre"), A("localización"), A("desayuno")]),
         E("HABITACIÓN", [KP("número"), A("descripción"), A("precio")], weak=True),
         E("CLIENTE", [K("dni"), A("nombre"), A("dirección"), A("teléfono")])],
        [R("está situada", [("PROVINCIA", "(1,1)", None), ("CIUDAD", "(1,N)", None)], ident=True),
         R("está en", [("CIUDAD", "(1,1)", None), ("CASA_RURAL", "(0,N)", None)]),
         R("dispone de", [("CASA_RURAL", "(1,1)", None), ("HABITACIÓN", "(1,N)", None)], ident=True),
         R("se aloja", [("HABITACIÓN", "(0,N)", None), ("CLIENTE", "(0,N)", None)], [KP("fecha_entrada"), A("fecha_salida")])]),
    "ud02/p2_5": Model(
        "Diseño defectuoso de un gimnasio", "Modelo del compañero, con atributos mal ubicados y relaciones redundantes.",
        [E("SOCIO", [K("nombre"), A("edad"), A("fecha_reserva"), A("actividades")]),
         E("ACTIVIDAD", [K("nombre"), A("hora"), A("día"), A("monitor"), A("sala")]),
         E("CUOTA", [A("importe")]), E("SALA", [K("código")])],
        [R("se apunta", [("SOCIO", "(0,N)", None), ("ACTIVIDAD", "(0,N)", None)]),
         R("paga", [("SOCIO", "(1,1)", None), ("CUOTA", "(1,1)", None)]),
         R("usa", [("SALA", "(0,N)", None), ("ACTIVIDAD", "(0,N)", None)]),
         R("entra en", [("SOCIO", "(0,N)", None), ("SALA", "(0,N)", None)])]),
    "ud02/p2_10a": Model(
        "Propuesta A del club de pádel", "RESERVA con atributos numerados jugador1..4 y pago1..4.",
        [E("SOCIO", [K("nº_socio"), A("nombre")]), E("PISTA", [K("nº_pista")]),
         E("RESERVA", [K("fecha_hora")] + [A(f"{t}{i}") for i in range(1, 5) for t in ("jugador", "pago")])],
        [R("hace", [("SOCIO", "(1,1)", None), ("RESERVA", "(0,N)", None)]),
         R("se reserva en", [("PISTA", "(1,1)", None), ("RESERVA", "(0,N)", None)])]),
    "ud02/p2_10b": Model(
        "Propuesta B del club de pádel", "PERSONA juega en RESERVA mediante una relación con el importe pagado.",
        [E("SOCIO", [K("nº_socio")]), E("PERSONA", [K("cód_persona"), A("nombre")]), E("PISTA", [K("nº_pista")]),
         E("RESERVA", [K("fecha_hora")])],
        [R("hace", [("SOCIO", "(1,1)", None), ("RESERVA", "(0,N)", None)]),
         R("se reserva en", [("PISTA", "(1,1)", None), ("RESERVA", "(0,N)", None)]),
         R("juega", [("PERSONA", "(1,N)", None), ("RESERVA", "(0,N)", None)], [A("importe_pagado")])]),
    # ------------------------------------------------------------- UD03 tareas
    "ud03/tarea-rurales-b": Model(
        "Casas rurales: variante con residentes y propietarios", "PROVINCIA tiene CIUDAD (débil, ID). CASA depende en existencia de CIUDAD (E). PERSONA vive en CASA (N:1). PERSONA posee CASA (N:M con fecha de compra).",
        [E("PROVINCIA", [K("nombre")]), E("CIUDAD", [KP("nombre")], weak=True),
         E("CASA", [K("id_casa"), A("valoración"), A("precio")]), E("PERSONA", [K("id_persona"), A("nombre")])],
        [R("situada en", [("PROVINCIA", "(1,1)", None), ("CIUDAD", "(1,N)", None)], ident=True),
         R("localizada en", [("CIUDAD", "(1,1)", None), ("CASA", "(0,N)", None)], exist="CASA"),
         R("vive en", [("CASA", "(0,1)", None), ("PERSONA", "(0,N)", None)]),
         R("posee", [("CASA", "(0,N)", None), ("PERSONA", "(1,N)", None)], [A("fecha_compra")])]),
    "ud03/tarea-abstracto-1": Model(
        "Esquema abstracto 1", "A es débil de C (R1, ID) y reflexiva R3. F y G especializan A (P,D). R2 es ternaria A-D-E (1:1:N). La agregación de C-R4-B se relaciona con D (R5).",
        [E("A", [KP("a0"), A("a1")], weak=True), E("F", [A("f0")]), E("G"), E("C", [K("c0"), A("c1")]),
         E("B", [K("b0"), A("b1")]), E("D", [K("d0"), A("d1")]), E("E", [K("e0"), A("e1")])],
        [R("R1", [("A", "N", None), ("C", "1", None)], ident=True),
         R("R3", [("A", "N", None), ("A", "1", None)]),
         R("R4", [("C", "N", None), ("B", "1", None)]),
         R("R5", [("AGR", "N", None), ("D", "1", None)]),
         R("R2", [("A", "1", None), ("E", "N", None), ("D", "1", None)])],
        isas=[ISA("A", ["F", "G"], "d", False)], aggs=[AGG("AGR", ["C", "B", "R4"])],
        pos={"A": (2.5, 1.9), "R3": (0.7, 1.9), "R1": (4.5, 1.3), "C": (6.5, 1.3), "R4": (8.1, 1.3), "B": (9.7, 1.3),
             "ISA:A": (2.5, 3.2), "F": (1.4, 4.4), "G": (3.6, 4.4), "R2": (5.7, 3.4), "E": (5.7, 4.9), "D": (8.1, 4.9), "R5": (8.1, 3.4)}),
    "ud03/tarea-abstracto-2": Model(
        "Esquema abstracto 2", "A es débil de C (R1, ID). F y E especializan A (P,D). R2 reflexiva 1:N sobre F. R3 N:M F-E. La agregación C-R4-D (N:M, D depende en existencia de R4) se relaciona 1:1 con A (R5, atributo m, E). R6 ternaria C-D-B (1:N:N).",
        [E("A", [KP("a0"), A("a1")], weak=True), E("F", [A("f0")]), E("E", [A("e0"), A("e1")]),
         E("C", [K("c0"), A("c1")]), E("D", [K("d0"), A("d1")]), E("B", [K("b0"), A("b1")])],
        [R("R1", [("A", "N", None), ("C", "1", None)], ident=True),
         R("R5", [("A", "1", None), ("AGR", "1", None)], [A("m")], exist="AGR"),
         R("R4", [("C", "N", None), ("D", "M", None)], exist="D"),
         R("R6", [("C", "1", None), ("D", "N", None), ("B", "M", None)]),
         R("R3", [("F", "N", None), ("E", "M", None)]),
         R("R2", [("F", "N", None), ("F", "1", None)])],
        isas=[ISA("A", ["F", "E"], "d", False)], aggs=[AGG("AGR", ["C", "D", "R4"])],
        pos={"A": (3.2, 2.7), "R1": (5.6, 1.3), "C": (7.8, 1.3), "R5": (5.6, 2.8), "R4": (7.8, 2.7), "D": (7.8, 4.1),
             "R6": (9.8, 2.7), "B": (11.6, 2.7), "ISA:A": (3.2, 4.0), "F": (2.2, 5.2), "E": (4.8, 5.2), "R2": (0.6, 5.2), "R3": (3.5, 6.1)}),
    "ud03/tarea-abstracto-3": Model(
        "Esquema abstracto 3", "G es débil de B (R5, ID). R6 1:1 G-H. La agregación C-R4-D (C N, D 1) se relaciona con G (R3, atributo m, E) y N:M con F (R2). F y E especializan A (T,S). R1 es una ternaria F-F-E (N:1:1).",
        [E("B", [K("b0"), A("b1")]), E("G", [KP("g0"), A("g1")], weak=True), E("H", [K("h0"), A("h1")]),
         E("C", [K("c0"), A("c1")]), E("D", [K("d0"), A("d1")]), E("A", [K("a0"), A("a1")]),
         E("F", [A("f0")]), E("E", [A("e0"), A("e1")])],
        [R("R5", [("B", "1", None), ("G", "N", None)], ident=True),
         R("R6", [("G", "1", None), ("H", "1", None)]),
         R("R3", [("G", "1", None), ("AGR", "N", None)], [A("m")], exist="AGR"),
         R("R4", [("C", "N", None), ("D", "1", None)]),
         R("R2", [("AGR", "N", None), ("F", "M", None)]),
         R("R1", [("F", "N", None), ("F", "1", None), ("E", "1", None)])],
        isas=[ISA("A", ["F", "E"], "o", True)], aggs=[AGG("AGR", ["C", "D", "R4"])],
        pos={"B": (1.4, 1.0), "R5": (1.4, 2.1), "G": (1.4, 3.2), "R6": (2.2, 4.4), "H": (3.0, 5.6), "R3": (3.3, 3.2),
             "C": (5.2, 2.1), "R4": (5.2, 3.2), "D": (5.2, 4.3), "R2": (7.3, 3.2), "F": (9.0, 3.2), "A": (9.9, 1.0),
             "ISA:A": (9.9, 2.1), "E": (11.4, 3.2), "R1": (10.2, 4.6)}),
}

# Posiciones (rejilla de 100 px). Las de UD02/UD03 conservan la disposición de las versiones anteriores.
POS = {
 "ud02/ej04": {
  "CAPITÁN": (
   7.07,
   -0.24
  ),
  "CONTENEDOR": (
   6.84,
   -2.7
  ),
  "PUERTO": (
   4.72,
   -0.25
  ),
  "BARCO": (
   9.69,
   -1.62
  ),
  "transporta": (
   6.0,
   -1.35
  ),
  "llega a": (
   3.38,
   -1.1
  ),
  "gobierna": (
   8.44,
   -0.95
  )
 },
 "ud02/ej06": {
  "PROFESOR": (
   -5.14,
   -6.72
  ),
  "MÓDULO": (
   -1.03,
   -6.44
  ),
  "ALUMNO": (
   1.02,
   -2.12
  ),
  "CASILLERO": (
   -4.24,
   -2.9
  ),
  "imparte": (
   -3.61,
   -6.61
  ),
  "es requisito de": (
   -2.11,
   -5.04
  ),
  "se matricula": (
   0.62,
   -4.97
  ),
  "es delegado de": (1.02, -0.75),
  "tiene": (
   -2.96,
   -2.33
  )
 },
 "ud02/ej10": {
  "CLIENTE": (
   4.84,
   -9.32
  ),
  "COCHE": (
   2.29,
   -10.45
  ),
  "REVISIÓN": (
   -0.23,
   -10.82
  ),
  "MECÁNICO": (
   0.09,
   -8.21
  ),
  "compra": (
   4.4,
   -10.85
  ),
  "pasa": (
   1.21,
   -11.47
  ),
  "realiza": (
   0.58,
   -9.61
  ),
  "supervisa": (
   2.91,
   -8.57
  )
 },
 "ud02/ej11": {
  "PROVINCIA": (
   -4.31,
   -5.64
  ),
  "CIUDAD": (
   -5.05,
   -6.66
  ),
  "CASA_RURAL": (
   -4.87,
   -8.14
  ),
  "HABITACIÓN": (
   -7.13,
   -8.42
  ),
  "CLIENTE": (
   -8.42,
   -6.54
  ),
  "está situada": (
   -6.13,
   -5.91
  ),
  "está en": (
   -3.86,
   -7.09
  ),
  "dispone de": (
   -5.19,
   -9.55
  ),
  "se aloja": (
   -8.51,
   -8.95
  )
 },
 "ud02/p2_5": {
  "SOCIO": (
   5.68,
   -3.9
  ),
  "ACTIVIDAD": (
   7.77,
   -6.47
  ),
  "CUOTA": (
   4.21,
   -3.43
  ),
  "SALA": (
   5.08,
   -5.72
  ),
  "se apunta": (
   6.98,
   -4.73
  ),
  "paga": (
   3.43,
   -4.4
  ),
  "usa": (
   6.21,
   -6.52
  ),
  "entra en": (
   3.71,
   -5.95
  )
 },
 "ud02/p2_10a": {
  "SOCIO": (
   6.63,
   -8.81
  ),
  "PISTA": (
   5.24,
   -8.89
  ),
  "RESERVA": (
   6.8,
   -7.17
  ),
  "hace": (
   8.61,
   -7.32
  ),
  "se reserva en": (
   5.08,
   -7.65
  )
 },
 "ud02/p2_10b": {
  "SOCIO": (
   9.55,
   -6.32
  ),
  "PERSONA": (
   5.17,
   -8.58
  ),
  "PISTA": (
   7.67,
   -8.68
  ),
  "RESERVA": (
   6.32,
   -6.4
  ),
  "hace": (
   9.47,
   -7.72
  ),
  "se reserva en": (
   6.94,
   -7.54
  ),
  "juega": (
   4.96,
   -7.24
  )
 },
 "ud03/tarea-rurales-b": {
  "PROVINCIA": (
   6.2,
   0.0
  ),
  "CIUDAD": (
   2.3,
   0.0
  ),
  "CASA": (
   2.3,
   3.4
  ),
  "PERSONA": (
   6.2,
   3.4
  ),
  "situada en": (
   4.2,
   0.0
  ),
  "localizada en": (
   2.3,
   1.7
  ),
  "vive en": (
   4.2,
   2.7
  ),
  "posee": (
   4.2,
   4.2
  )
 },
 "ternaria-imparte": {
  "PROFESOR": (
   2.2,
   0
  ),
  "imparte": (
   2.2,
   1.5
  ),
  "ASIGNATURA": (
   0,
   2.8
  ),
  "GRUPO": (
   4.4,
   2.8
  )
 },
 "eer-example-pava": {
  "CLIENTE": (
   0,
   1.5
  ),
  "realiza": (
   2,
   1.5
  ),
  "PEDIDO": (
   4,
   1.5
  ),
  "incluye": (
   6.1,
   1.5
  ),
  "FORMATO_PRODUCTO": (
   8.4,
   1.5
  ),
  "aplica": (
   10.6,
   1.5
  ),
  "PROMOCIÓN": (
   12.6,
   1.5
  ),
  "se_vende_en": (8.4, 3.2),
  "PRODUCTO": (8.4, 4.9),
  "compuesto_por": (
   6.1,
   4.9
  ),
  "INGREDIENTE": (
   3.8,
   4.9
  ),
  "similar_a": (
   10.6,
   4.9
  ),
  "COMPETIDOR": (
   12.6,
   4.9
  )
 },
 "er-ej-libreria": {
  "EDITORIAL": (
   0,
   0
  ),
  "edita": (
   2.2,
   0
  ),
  "LIBRO": (
   4.6,
   0
  ),
  "escribe": (
   7,
   0
  ),
  "AUTOR": (
   9.4,
   0
  )
 },
 "er-ej-empresa": {
  "DEPARTAMENTO": (
   0,
   0
  ),
  "pertenece": (
   2.4,
   -0.9
  ),
  "dirige": (
   2.4,
   0.9
  ),
  "EMPLEADO": (
   4.8,
   0
  ),
  "tiene": (
   7,
   0
  ),
  "HIJO": (
   9.2,
   0
  )
 }
}
for _k, _p in POS.items():
    M[_k].pos = _p


if __name__ == "__main__":
    solo = sys.argv[1:]
    for nombre, modelo in M.items():
        if solo and nombre not in solo:
            continue
        print(nombre, draw(modelo, os.path.join(IMG, nombre + ".svg"), 8), flush=True)
