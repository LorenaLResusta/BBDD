#!/usr/bin/env python3
"""Chen diagrams for the English and Arabic versions of the notes (English identifiers).

English counterpart of tools/gen_chen.py (same models, same manual layouts) plus the EduGest
diagrams. Writes to assets/images/en/<same relative path as the Spanish file>.
Specialisation labels keep the (T/P, D/S) letters of the notes (see content.en/ud02 theory).
Usage: python3 tools/gen_chen_en.py [name ...]
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from chen_eer import A, K, KP, MV, D, AK, C, E, R, ISA, AGG, Model, draw  # noqa: E402

IMG = os.path.join(os.path.dirname(__file__), "..", "assets", "images", "en")

M = {
    # ------------------------------------------------------------- UD02 theory
    "generalization-hierarchy": Model(
        "Specialisation hierarchy of PERSON", "PERSON specialises into STUDENT, TEACHER and ADMIN_STAFF: total and disjoint",
        [E("PERSON", [K("id_card"), A("name"), A("email")]), E("STUDENT", [A("record_no"), A("programme")]),
         E("TEACHER", [A("specialism"), A("department")]), E("ADMIN_STAFF", [A("job_title"), A("unit")])],
        isas=[ISA("PERSON", ["STUDENT", "TEACHER", "ADMIN_STAFF"], "d", True)],
        pos={"PERSON": (2.8, 0), "ISA:PERSON": (2.8, 1.4), "STUDENT": (0.3, 2.9), "TEACHER": (2.8, 2.9), "ADMIN_STAFF": (5.3, 2.9)},
        tips={"PERSON": "Supertype: common attributes (id_card, name, email) inherited by the subtypes.",
              "ISA:PERSON": "Specialisation triangle. The arc means disjoint (each person is in only one subtype); the label (T,D) means total and disjoint.",
              "STUDENT": "Subtype with its own attributes: record number and programme.",
              "TEACHER": "Subtype: specialism and department.",
              "ADMIN_STAFF": "Administration and services staff: job title and unit."}),
    "agregacion-matrimonio": Model(
        "Aggregation MARRIAGE", "The relationship married_to between MAN and WOMAN is aggregated and related to COURT",
        [E("MAN", [K("id_card"), A("name")]), E("WOMAN", [K("id_card"), A("name")]), E("COURT", [K("court_code"), A("city")])],
        [R("married_to", [("MAN", "(0,1)", None), ("WOMAN", "(0,1)", None)], [A("wedding_date")]),
         R("registered_in", [("MARRIAGE", "(0,N)", None), ("COURT", "(0,1)", None)])],
        aggs=[AGG("MARRIAGE", ["MAN", "WOMAN", "married_to"])],
        pos={"MAN": (0, 0.6), "married_to": (2.2, 0.6), "WOMAN": (4.4, 0.6), "registered_in": (2.2, 2.6), "COURT": (2.2, 3.9)},
        tips={"MARRIAGE": "Aggregation: the relationship married_to, together with its two entities, is treated as an entity.",
              "married_to": "1:1: white rhombus. Each man with at most one woman and vice versa.",
              "registered_in": "1:N: the black half faces MARRIAGE (a court registers many marriages); (0,1) next to COURT because not all marriages are civil ones."}),
    "ternaria-imparte": Model(
        "Ternary relationship teaches", "TEACHER teaches SUBJECT to STUDENT_GROUP",
        [E("TEACHER", [K("id_card"), A("name")]), E("SUBJECT", [K("subject_code"), A("name")]), E("STUDENT_GROUP", [K("group_code"), A("shift")])],
        [R("teaches", [("TEACHER", "(1,1)", None), ("SUBJECT", "(1,N)", None), ("STUDENT_GROUP", "(1,N)", None)])],
        tips={"teaches": "1:N:N ternary. The TEACHER corner is white: a (subject, group) pair has only one teacher. The SUBJECT and STUDENT_GROUP corners are black."}),
    "eer-example-pava": Model(
        "E/R diagram of the confectioner PAVA S.A.", "CUSTOMER places ORDERS, which include PRODUCT_FORMAT; PRODUCT is sold in formats, is made of INGREDIENT and is similar to COMPETITOR",
        [E("CUSTOMER", [K("tax_id"), A("name"), A("address")]), E("ORDERS", [K("order_no"), A("order_date")]),
         E("PRODUCT_FORMAT", [A("price"), KP("weight_grams")], weak=True), E("PRODUCT", [K("product_code"), A("name")]),
         E("INGREDIENT", [K("ingredient_code"), A("name")]), E("COMPETITOR", [K("competitor_code"), A("brand")]),
         E("PROMOTION", [K("promo_code"), A("discount")])],
        [R("places", [("CUSTOMER", "(1,1)", None), ("ORDERS", "(0,N)", None)]),
         R("includes", [("ORDERS", "(0,N)", None), ("PRODUCT_FORMAT", "(1,N)", None)], [A("units")]),
         R("sold_in", [("PRODUCT", "(1,1)", None), ("PRODUCT_FORMAT", "(1,N)", None)], ident=True),
         R("made_of", [("PRODUCT", "(1,N)", None), ("INGREDIENT", "(1,N)", None)], [A("percentage")]),
         R("similar_to", [("PRODUCT", "(0,N)", None), ("COMPETITOR", "(0,N)", None)]),
         R("applies", [("PROMOTION", "(0,1)", None), ("PRODUCT_FORMAT", "(0,N)", None)])],
        tips={"CUSTOMER": "The buyer. Attributes: tax ID, name and address.",
              "places": "1:N: a customer places many orders; each order belongs to one customer. Black half towards ORDERS.",
              "includes": "N:M (black rhombus): an order includes several formats and a format appears in many orders; units is an attribute of the relationship.",
              "PRODUCT_FORMAT": "Weak entity (double rectangle, ID): the weight only identifies the format within its product.",
              "made_of": "N:M with the attribute percentage of each ingredient in the recipe.",
              "similar_to": "N:M: a product is compared with products of rival brands.",
              "PROMOTION": "Discount that can be applied to product formats."}),
    "er-ej-libreria": Model(
        "Bookshop and publishers", "PUBLISHER publishes BOOK (1:N); AUTHOR writes BOOK (N:M)",
        [E("PUBLISHER", [K("publisher_code"), A("name"), A("address"), A("phone")]),
         E("BOOK", [K("isbn"), A("title"), A("num_pages"), A("price")]),
         E("AUTHOR", [K("author_code"), A("name"), A("nationality")])],
        [R("publishes", [("PUBLISHER", "(1,1)", None), ("BOOK", "(0,N)", None)]),
         R("writes", [("AUTHOR", "(1,N)", None), ("BOOK", "(1,N)", None)])]),
    "er-ej-empresa": Model(
        "Company, departments and children", "EMPLOYEE belongs to DEPARTMENT (1:N), manages DEPARTMENT (1:1) and has CHILD (weak)",
        [E("DEPARTMENT", [K("dept_code"), A("dept_name")]),
         E("EMPLOYEE", [K("emp_no"), AK("id_card"), A("name"), A("address"), A("start_date")]),
         E("CHILD", [KP("child_no"), A("child_name")], weak=True)],
        [R("belongs_to", [("DEPARTMENT", "(1,1)", None), ("EMPLOYEE", "(1,N)", None)]),
         R("manages", [("EMPLOYEE", "(1,1)", None), ("DEPARTMENT", "(0,1)", None)]),
         R("has", [("EMPLOYEE", "(1,1)", None), ("CHILD", "(0,N)", None)], ident=True)]),
    # ------------------------------------------------------------- UD03 and UD05
    "chen-actor-pelicula": Model(
        "ACTOR appears in FILM (N:M)", "N:M relationship with the attributes character and appearance_order",
        [E("ACTOR", [K("actor_id"), A("name")]), E("FILM", [K("film_id"), A("title")])],
        [R("appears_in", [("ACTOR", "(1,N)", None), ("FILM", "(0,N)", None)], [A("character"), A("appearance_order")])],
        pos={"ACTOR": (0, 0), "appears_in": (0, 1.5), "FILM": (0, 3.0)},  # manual: the automatic layout crowded the long English attribute
        tips={"appears_in": "N:M (black rhombus): an actor appears in many films and a film has many actors. The attributes of the relationship belong to the pair."}),
    "chen-alumno-asignatura": Model(
        "STUDENT enrols in SUBJECT (N:M)", "N:M relationship with the attributes enrol_date and mark",
        [E("STUDENT", [K("student_id"), A("name")]), E("SUBJECT", [K("subject_id"), A("title")])],
        [R("enrols_in", [("STUDENT", "(0,N)", None), ("SUBJECT", "(1,N)", None)], [A("enrol_date"), A("mark")])],
        pos={"enrols_in": (0, 0.6), "STUDENT": (1.7, 0), "SUBJECT": (1.9, 1.3)},  # manual, like the Spanish automatic result
        tips={"enrols_in": "N:M with its own attributes: the mark depends on the student-subject pair. It will become an intermediate table."}),
    "chen-cliente-pedido": Model(
        "CUSTOMER places ORDERS (1:N)", "1:N relationship",
        [E("CUSTOMER", [K("customer_id"), A("name"), A("email")]), E("ORDERS", [K("order_no"), A("order_date"), A("amount")])],
        [R("places", [("CUSTOMER", "(1,1)", None), ("ORDERS", "(0,N)", None)])],
        tips={"places": "1:N: black half towards ORDERS (a customer places many orders) and white towards CUSTOMER (each order belongs to one customer). The FK will go in ORDERS."}),
    "chen-paciente-consulta": Model(
        "PATIENT books APPOINTMENT (1:N)", "1:N relationship",
        [E("PATIENT", [K("patient_id"), AK("id_card")]), E("APPOINTMENT", [K("appointment_id"), A("appt_date"), A("fee")])],
        [R("books", [("PATIENT", "(1,1)", None), ("APPOINTMENT", "(0,N)", None)])],
        tips={"books": "1:N: a patient has many appointments; each appointment belongs to one patient."}),
    "chen-empleado-vehiculo": Model(
        "EMPLOYEE is assigned a VEHICLE (optional 1:1)", "1:1 relationship (0,1)-(0,1)",
        [E("EMPLOYEE", [K("employee_id"), A("name")]), E("VEHICLE", [K("plate_number"), A("model")])],
        [R("assigned", [("EMPLOYEE", "(0,1)", None), ("VEHICLE", "(0,1)", None)])],
        tips={"assigned": "1:1 (white rhombus) with optional participation on both sides: there may be employees without a vehicle and vehicles not assigned to anyone."}),
    "chen-edificio-aula": Model(
        "BUILDING identifies CLASSROOM (weak entity)", "Weak entity by identification",
        [E("BUILDING", [K("building_code"), A("name")]), E("CLASSROOM", [KP("room_number"), A("capacity")], weak=True)],
        [R("identifies", [("BUILDING", "(1,1)", None), ("CLASSROOM", "(1,N)", None)], ident=True)],
        tips={"CLASSROOM": "Weak entity (double rectangle). ID: the room number only identifies a classroom within its building; the PK will be (building_code, room_number).",
              "identifies": "Identifying 1:N: the ID label goes next to the weak entity."}),
    "chen-hotel-habitacion": Model(
        "HOTEL contains ROOM (weak entity)", "Weak entity by identification",
        [E("HOTEL", [K("hotel_id"), A("name")]), E("ROOM", [KP("room_number"), A("capacity"), A("nightly_price")], weak=True)],
        [R("contains", [("HOTEL", "(1,1)", None), ("ROOM", "(1,N)", None)], ident=True)],
        tips={"ROOM": "Room 101 exists in many hotels: it is only identified together with its hotel (ID)."}),
    "chen-biblioteca": Model(
        "E/R model of the library", "AUTHOR writes BOOK (N:M); BOOK identifies COPY (weak entity)",
        [E("AUTHOR", [K("author_id"), A("name")]), E("BOOK", [K("isbn"), A("title")]),
         E("COPY", [KP("copy_no"), A("condition")], weak=True)],
        [R("writes", [("AUTHOR", "(1,N)", None), ("BOOK", "(1,N)", None)], [A("author_order")]),
         R("identifies", [("BOOK", "(1,1)", None), ("COPY", "(1,N)", None)], ident=True)],
        pos={"AUTHOR": (0, 0), "writes": (2, 0), "BOOK": (4, 0), "identifies": (6, 0), "COPY": (8, 0)},
        tips={"writes": "N:M: an author writes several books and a book may have several authors. author_order shows who is listed first.",
              "identifies": "Identifying relationship (ID): the copy does not exist without its book; its key is (isbn, copy_no)."}),
    "chen-jerarquia-empleados": Model(
        "Specialisation of EMPLOYEE", "EMPLOYEE specialises into PROGRAMMER and ADMIN_STAFF (partial and disjoint)",
        [E("EMPLOYEE", [K("employee_id"), A("name"), A("salary")]),
         E("PROGRAMMER", [A("main_language")]), E("ADMIN_STAFF", [A("office_skills")])],
        isas=[ISA("EMPLOYEE", ["PROGRAMMER", "ADMIN_STAFF"], "d", False)],
        pos={"EMPLOYEE": (2.2, 0), "ISA:EMPLOYEE": (2.2, 1.4), "PROGRAMMER": (0.6, 2.6), "ADMIN_STAFF": (3.9, 2.6)},
        tips={"ISA:EMPLOYEE": "Specialisation triangle: every programmer is an employee and inherits its attributes. The arc means it is disjoint."}),
    # ------------------------------------------------------------- UD02 practicals
    "ud02/ej04": Model(
        "Shipping company: captains, containers, ports and ships", "CAPTAIN transports CONTAINER (1:N). CONTAINER arrives at PORT (N:1). CAPTAIN commands SHIP (N:M with dates).",
        [E("CAPTAIN", [K("id_card"), A("name"), A("address"), A("town"), A("phone"), A("salary")]),
         E("CONTAINER", [K("container_code"), A("description"), A("sender_address"), A("recipient_address")]),
         E("PORT", [K("port_code"), A("name")]),
         E("SHIP", [K("registration_no"), A("name"), A("shipyard"), A("engine_power")])],
        [R("transports", [("CAPTAIN", "(1,1)", None), ("CONTAINER", "(0,N)", None)]),
         R("arrives at", [("PORT", "(1,1)", None), ("CONTAINER", "(0,N)", None)]),
         R("commands", [("CAPTAIN", "(0,N)", None), ("SHIP", "(0,N)", None)], [KP("start_date"), A("end_date")])]),
    "ud02/ej06": Model(
        "Secondary school: modules, enrolments, class reps and lockers", "TEACHER teaches MODULE (1:N); MODULE is a prerequisite of MODULE (reflexive N:M); STUDENT enrols on MODULE (N:M with date); STUDENT is class rep of STUDENT (reflexive 1:N); STUDENT has LOCKER (1:1).",
        [E("TEACHER", [K("id_card"), A("name"), A("address"), A("phone")]),
         E("MODULE", [K("code"), A("name")]),
         E("STUDENT", [K("record_no"), A("name"), A("surnames"), A("course_year"), A("birth_date")]),
         E("LOCKER", [K("locker_no"), A("size_m")])],
        [R("teaches", [("TEACHER", "(1,1)", None), ("MODULE", "(1,N)", None)]),
         R("is prerequisite of", [("MODULE", "(0,N)", "prerequisite"), ("MODULE", "(0,N)", "following")]),
         R("enrols on", [("MODULE", "(1,N)", None), ("STUDENT", "(0,N)", None)], [A("enrolment_date")]),
         R("is class rep of", [("STUDENT", "(0,1)", "class rep"), ("STUDENT", "(0,N)", "represented")]),
         R("has", [("LOCKER", "(0,1)", None), ("STUDENT", "(0,1)", None)])]),
    "ud02/ej10": Model(
        "Car dealer: sales, services and mechanics", "CUSTOMER buys CAR (1:N). CAR undergoes SERVICE (identifying, weak). MECHANIC carries out SERVICE. MECHANIC supervises MECHANIC.",
        [E("CUSTOMER", [K("customer_code"), AK("tax_id"), A("name"), A("address"), A("city"), A("phone")]),
         E("CAR", [K("plate_number"), A("make"), A("model"), A("colour"), A("sale_price")]),
         E("SERVICE", [KP("service_no"), A("filter_change"), A("oil_change"), A("brake_change"), A("other")], weak=True),
         E("MECHANIC", [K("employee_code"), AK("id_card"), A("name"), A("address"), A("phone")])],
        [R("buys", [("CUSTOMER", "(0,1)", None), ("CAR", "(0,N)", None)]),
         R("undergoes", [("CAR", "(1,1)", None), ("SERVICE", "(0,N)", None)], ident=True),
         R("carries out", [("MECHANIC", "(1,1)", None), ("SERVICE", "(0,N)", None)]),
         R("supervises", [("MECHANIC", "(0,1)", "supervisor"), ("MECHANIC", "(0,N)", "supervised")])]),
    "ud02/ej11": Model(
        "Rural holiday homes: provinces, cities and rooms", "PROVINCE has CITY (weak). RURAL_HOUSE is in CITY (N:1). RURAL_HOUSE has ROOM (weak). CUSTOMER stays in ROOM (N:M with dates).",
        [E("PROVINCE", [K("name"), A("area"), A("population")]),
         E("CITY", [KP("name"), A("inhabitants")], weak=True),
         E("RURAL_HOUSE", [K("name"), A("location"), A("breakfast")]),
         E("ROOM", [KP("room_no"), A("description"), A("price")], weak=True),
         E("CUSTOMER", [K("id_card"), A("name"), A("address"), A("phone")])],
        [R("located in", [("PROVINCE", "(1,1)", None), ("CITY", "(1,N)", None)], ident=True),
         R("is in", [("CITY", "(1,1)", None), ("RURAL_HOUSE", "(0,N)", None)]),
         R("has", [("RURAL_HOUSE", "(1,1)", None), ("ROOM", "(1,N)", None)], ident=True),
         R("stays in", [("ROOM", "(0,N)", None), ("CUSTOMER", "(0,N)", None)], [KP("check_in_date"), A("check_out_date")])]),
    "ud02/p2_5": Model(
        "Flawed design for a gym", "A classmate's model, with misplaced attributes and redundant relationships.",
        [E("MEMBER", [K("name"), A("age"), A("booking_date"), A("activities")]),
         E("ACTIVITY", [K("name"), A("start_time"), A("day"), A("instructor"), A("room")]),
         E("FEE", [A("amount")]), E("ROOM", [K("code")])],
        [R("signs up", [("MEMBER", "(0,N)", None), ("ACTIVITY", "(0,N)", None)]),
         R("pays", [("MEMBER", "(1,1)", None), ("FEE", "(1,1)", None)]),
         R("uses", [("ROOM", "(0,N)", None), ("ACTIVITY", "(0,N)", None)]),
         R("enters", [("MEMBER", "(0,N)", None), ("ROOM", "(0,N)", None)])]),
    "ud02/p2_10a": Model(
        "Padel club: proposal A", "BOOKING with numbered attributes player1..4 and payment1..4.",
        [E("MEMBER", [K("member_no"), A("name")]), E("COURT", [K("court_no")]),
         E("BOOKING", [K("date_time")] + [A(f"{t}{i}") for i in range(1, 5) for t in ("player", "payment")])],
        [R("makes", [("MEMBER", "(1,1)", None), ("BOOKING", "(0,N)", None)]),
         R("is booked on", [("COURT", "(1,1)", None), ("BOOKING", "(0,N)", None)])]),
    "ud02/p2_10b": Model(
        "Padel club: proposal B", "PERSON plays in BOOKING through a relationship with the amount paid.",
        [E("MEMBER", [K("member_no")]), E("PERSON", [K("person_code"), A("name")]), E("COURT", [K("court_no")]),
         E("BOOKING", [K("date_time")])],
        [R("makes", [("MEMBER", "(1,1)", None), ("BOOKING", "(0,N)", None)]),
         R("is booked on", [("COURT", "(1,1)", None), ("BOOKING", "(0,N)", None)]),
         R("plays", [("PERSON", "(1,N)", None), ("BOOKING", "(0,N)", None)], [A("amount_paid")])]),
    # ------------------------------------------------------------- UD03 tasks
    "ud03/tarea-rurales-b": Model(
        "Rural homes: variant with residents and owners", "PROVINCE has CITY (weak, ID). HOUSE depends by existence on CITY (E). PERSON lives in HOUSE (N:1). PERSON owns HOUSE (N:M with purchase date).",
        [E("PROVINCE", [K("name")]), E("CITY", [KP("name")], weak=True),
         E("HOUSE", [K("house_id"), A("rating"), A("price")]), E("PERSON", [K("person_id"), A("name")])],
        [R("located in", [("PROVINCE", "(1,1)", None), ("CITY", "(1,N)", None)], ident=True),
         R("situated in", [("CITY", "(1,1)", None), ("HOUSE", "(0,N)", None)], exist="HOUSE"),
         R("lives in", [("HOUSE", "(0,1)", None), ("PERSON", "(0,N)", None)]),
         R("owns", [("HOUSE", "(0,N)", None), ("PERSON", "(1,N)", None)], [A("purchase_date")])]),
    "ud03/tarea-abstracto-1": Model(
        "Abstract schema 1", "A is weak of C (R1, ID) and has the reflexive R3. F and G specialise A (P,D). R2 is a ternary A-D-E (1:1:N). The aggregation of C-R4-B is related to D (R5).",
        [E("A", [KP("a0"), A("a1")], weak=True), E("F", [A("f0")]), E("G"), E("C", [K("c0"), A("c1")]),
         E("B", [K("b0"), A("b1")]), E("D", [K("d0"), A("d1")]), E("E", [K("e0"), A("e1")])],
        [R("R1", [("A", "N", None), ("C", "1", None)], ident=True),
         R("R3", [("A", "N", None), ("A", "1", None)]),
         R("R4", [("C", "N", None), ("B", "1", None)]),
         R("R5", [("AGG", "N", None), ("D", "1", None)]),
         R("R2", [("A", "1", None), ("E", "N", None), ("D", "1", None)])],
        isas=[ISA("A", ["F", "G"], "d", False)], aggs=[AGG("AGG", ["C", "B", "R4"])],
        pos={"A": (2.5, 1.9), "R3": (0.7, 1.9), "R1": (4.5, 1.3), "C": (6.5, 1.3), "R4": (8.1, 1.3), "B": (9.7, 1.3),
             "ISA:A": (2.5, 3.2), "F": (1.4, 4.4), "G": (3.6, 4.4), "R2": (5.7, 3.4), "E": (5.7, 4.9), "D": (8.1, 4.9), "R5": (8.1, 3.4)}),
    "ud03/tarea-abstracto-2": Model(
        "Abstract schema 2", "A is weak of C (R1, ID). F and E specialise A (P,D). R2 reflexive 1:N on F. R3 N:M F-E. The aggregation C-R4-D (N:M, D depends by existence on R4) is related 1:1 to A (R5, attribute m, E). R6 ternary C-D-B (1:N:N).",
        [E("A", [KP("a0"), A("a1")], weak=True), E("F", [A("f0")]), E("E", [A("e0"), A("e1")]),
         E("C", [K("c0"), A("c1")]), E("D", [K("d0"), A("d1")]), E("B", [K("b0"), A("b1")])],
        [R("R1", [("A", "N", None), ("C", "1", None)], ident=True),
         R("R5", [("A", "1", None), ("AGG", "1", None)], [A("m")], exist="AGG"),
         R("R4", [("C", "N", None), ("D", "M", None)], exist="D"),
         R("R6", [("C", "1", None), ("D", "N", None), ("B", "M", None)]),
         R("R3", [("F", "N", None), ("E", "M", None)]),
         R("R2", [("F", "N", None), ("F", "1", None)])],
        isas=[ISA("A", ["F", "E"], "d", False)], aggs=[AGG("AGG", ["C", "D", "R4"])],
        pos={"A": (3.2, 2.7), "R1": (5.6, 1.3), "C": (7.8, 1.3), "R5": (5.6, 2.8), "R4": (7.8, 2.7), "D": (7.8, 4.1),
             "R6": (9.8, 2.7), "B": (11.6, 2.7), "ISA:A": (3.2, 4.0), "F": (2.2, 5.2), "E": (4.8, 5.2), "R2": (0.6, 5.2), "R3": (3.5, 6.1)}),
    "ud03/tarea-abstracto-3": Model(
        "Abstract schema 3", "G is weak of B (R5, ID). R6 1:1 G-H. The aggregation C-R4-D (C N, D 1) is related to G (R3, attribute m, E) and N:M to F (R2). F and E specialise A (T,S: total and overlapping). R1 is a ternary F-F-E (N:1:1).",
        [E("B", [K("b0"), A("b1")]), E("G", [KP("g0"), A("g1")], weak=True), E("H", [K("h0"), A("h1")]),
         E("C", [K("c0"), A("c1")]), E("D", [K("d0"), A("d1")]), E("A", [K("a0"), A("a1")]),
         E("F", [A("f0")]), E("E", [A("e0"), A("e1")])],
        [R("R5", [("B", "1", None), ("G", "N", None)], ident=True),
         R("R6", [("G", "1", None), ("H", "1", None)]),
         R("R3", [("G", "1", None), ("AGG", "N", None)], [A("m")], exist="AGG"),
         R("R4", [("C", "N", None), ("D", "1", None)]),
         R("R2", [("AGG", "N", None), ("F", "M", None)]),
         R("R1", [("F", "N", None), ("F", "1", None), ("E", "1", None)])],
        isas=[ISA("A", ["F", "E"], "o", True)], aggs=[AGG("AGG", ["C", "D", "R4"])],
        pos={"B": (1.4, 1.0), "R5": (1.4, 2.1), "G": (1.4, 3.2), "R6": (2.2, 4.4), "H": (3.0, 5.6), "R3": (3.3, 3.2),
             "C": (5.2, 2.1), "R4": (5.2, 3.2), "D": (5.2, 4.3), "R2": (7.3, 3.2), "F": (9.0, 3.2), "A": (9.9, 1.0),
             "ISA:A": (9.9, 2.1), "E": (11.4, 3.2), "R1": (10.2, 4.6)}),
    # ------------------------------------------------------------- EduGest
    "edugest-guided-case": Model(
        "EduGest: programmes, modules, groups and students",
        "PROGRAMME consists of MODULE and organises STUDENT_GROUP; STUDENT is in a group and enrols in MODULE (M:N with attributes)",
        [E("PROGRAMME", [K("programme_code"), A("name"), A("programme_level"), A("hours")]),
         E("MODULE", [K("module_id"), A("code"), A("name"), A("course_year")]),
         E("STUDENT_GROUP", [K("group_code"), A("course_year"), A("shift")]),
         E("STUDENT", [K("student_number"), AK("id_card"), A("name"), A("birth_date")])],
        [R("consists_of", [("PROGRAMME", "(1,1)", None), ("MODULE", "(0,N)", None)]),
         R("organises", [("PROGRAMME", "(1,1)", None), ("STUDENT_GROUP", "(0,N)", None)]),
         R("is_in", [("STUDENT_GROUP", "(0,1)", None), ("STUDENT", "(0,N)", None)]),
         R("enrols", [("STUDENT", "(0,N)", None), ("MODULE", "(0,N)", None)],
           [A("academic_year"), A("date"), A("attempt"), A("final_mark")])],
        pos={"STUDENT": (0, 0), "is_in": (3.2, 0), "STUDENT_GROUP": (6.4, 0), "enrols": (0, 2.6), "MODULE": (0, 5.2),
             "organises": (6.4, 2.6), "PROGRAMME": (6.4, 5.2), "consists_of": (3.2, 5.2)},
        tips={"consists_of": "1:N: a programme has many modules (SMR none yet: 0); each module belongs to exactly one programme (1,1).",
              "organises": "1:N: each group belongs to one programme; a programme may have no groups yet.",
              "is_in": "1:N: a group has many students; a student is in at most one group (0,1), because newcomers do not have one yet.",
              "enrols": "M:N (black rhombus) with attributes: the mark depends on the student-module pair and on the academic year, which is part of what identifies each enrolment.",
              "MODULE": "Surrogate identifier module_id: code 0484 is repeated in DAM and DAW. (code, programme) must be unique."}),
    "edugest-reference": Model(
        "EduGest: reference E/R model",
        "Complete EduGest model: departments, teachers, programmes, modules, groups, students, enrolment (aggregation), absences and teaches (ternary)",
        [E("DEPARTMENT", [K("department_id"), AK("name")]),
         E("TEACHER", [K("teacher_id"), AK("id_card"), A("name")]),
         E("PROGRAMME", [K("programme_code"), A("name"), A("programme_level")]),
         E("MODULE", [K("module_id"), A("code"), A("name"), A("course_year")]),
         E("STUDENT_GROUP", [K("group_code"), A("course_year"), A("shift")]),
         E("STUDENT", [K("student_number"), AK("id_card"), A("name"), A("email")]),
         E("ABSENCE", [KP("absence_date"), A("hours"), A("justified")], weak=True)],
        [R("belongs_to", [("DEPARTMENT", "(1,1)", None), ("TEACHER", "(0,N)", None)]),
         R("heads", [("TEACHER", "(0,1)", None), ("DEPARTMENT", "(0,1)", None)]),
         R("consists_of", [("PROGRAMME", "(1,1)", None), ("MODULE", "(0,N)", None)]),
         R("organises", [("PROGRAMME", "(1,1)", None), ("STUDENT_GROUP", "(0,N)", None)]),
         R("tutors", [("TEACHER", "(0,1)", None), ("STUDENT_GROUP", "(0,1)", None)]),
         R("is_in", [("STUDENT_GROUP", "(0,1)", None), ("STUDENT", "(0,N)", None)]),
         R("enrols", [("STUDENT", "(0,N)", None), ("MODULE", "(0,N)", None)],
           [A("academic_year"), A("attempt"), A("final_mark")]),
         R("records", [("ENROLMENT", "(1,1)", None), ("ABSENCE", "(0,N)", None)], ident=True),
         R("teaches", [("TEACHER", "(1,1)", None), ("MODULE", "(0,N)", None), ("STUDENT_GROUP", "(0,N)", None)],
           [A("academic_year"), A("weekly_hours")])],
        aggs=[AGG("ENROLMENT", ["STUDENT", "MODULE", "enrols"])],
        pos={"DEPARTMENT": (0.2, 0), "belongs_to": (2.3, -0.8), "heads": (2.3, 0.8), "TEACHER": (4.4, 0),
             "tutors": (7.2, 0), "teaches": (4.4, 2.4), "MODULE": (1.6, 3.8), "STUDENT_GROUP": (7.2, 3.8),
             "consists_of": (3.8, 4.9), "PROGRAMME": (5.0, 5.8), "organises": (6.3, 4.9),
             "enrols": (1.6, 6.2), "STUDENT": (1.6, 8.4), "is_in": (7.9, 8.4),
             "records": (-0.9, 6.2), "ABSENCE": (-3.3, 6.2)},
        tips={"belongs_to": "1:N: each teacher belongs to one department; a department may have no teachers (Matemáticas).",
              "heads": "1:1 (white rhombus): a teacher heads at most one department and each department has at most one head. That the head belongs to that department is a textual constraint.",
              "tutors": "1:1, optional on both sides: a teacher tutors at most one group and a group may have no tutor.",
              "enrols": "M:N with attributes. The academic year is part of the identification: a module can be repeated in another year.",
              "ENROLMENT": "Aggregation: the enrolment (student, module, year) is treated as an entity so it can be related to absences.",
              "records": "Identifying relationship (ID): an absence is identified only by its date within its enrolment.",
              "ABSENCE": "Weak entity (double rectangle): an absence cannot exist without the enrolment it refers to.",
              "teaches": "Ternary N:N:1 with attributes: for a (module, group) pair in a year there is only one teacher (white corner); modules and groups, black corners."}),
}

# Manual positions (100 px grid), same as tools/gen_chen.py with the names translated.
# Adjusted for the English labels: ud02/ej06 ("enrols on", "is class rep of") ud02/ej11 ("stays in") and ud02/p2_5 ("enters").
POS = {
 "ud02/ej04": {"CAPTAIN": (7.07, -0.24), "CONTAINER": (6.84, -2.7), "PORT": (4.72, -0.25), "SHIP": (9.69, -1.62), "transports": (6.0, -1.35), "arrives at": (3.38, -1.1), "commands": (8.44, -0.95)},
 "ud02/ej06": {"TEACHER": (-5.14, -6.72), "MODULE": (-1.03, -6.44), "STUDENT": (1.02, -2.12), "LOCKER": (-4.24, -2.9), "teaches": (-3.61, -6.61), "is prerequisite of": (-2.11, -5.04), "enrols on": (2.4, -4.97), "is class rep of": (1.02, -0.5), "has": (-2.96, -2.33)},
 "ud02/ej10": {"CUSTOMER": (4.84, -9.32), "CAR": (2.29, -10.45), "SERVICE": (-0.23, -10.82), "MECHANIC": (0.09, -8.21), "buys": (4.4, -10.85), "undergoes": (1.21, -11.47), "carries out": (0.58, -9.61), "supervises": (2.91, -8.57)},
 "ud02/ej11": {"PROVINCE": (-4.31, -5.64), "CITY": (-5.05, -6.66), "RURAL_HOUSE": (-4.87, -8.14), "ROOM": (-7.13, -8.42), "CUSTOMER": (-8.42, -6.54), "located in": (-6.13, -5.91), "is in": (-3.86, -7.09), "has": (-5.19, -9.55), "stays in": (-8.9, -9.15)},
 "ud02/p2_5": {"MEMBER": (5.68, -3.9), "ACTIVITY": (7.77, -6.47), "FEE": (4.21, -3.43), "ROOM": (5.08, -5.72), "signs up": (6.98, -4.73), "pays": (3.43, -4.4), "uses": (6.21, -6.52), "enters": (3.3, -5.95)},
 "ud02/p2_10a": {"MEMBER": (6.63, -8.81), "COURT": (5.24, -8.89), "BOOKING": (6.8, -7.17), "makes": (8.61, -7.32), "is booked on": (5.08, -7.65)},
 "ud02/p2_10b": {"MEMBER": (9.55, -6.32), "PERSON": (5.17, -8.58), "COURT": (7.67, -8.68), "BOOKING": (6.32, -6.4), "makes": (9.47, -7.72), "is booked on": (6.94, -7.54), "plays": (4.96, -7.24)},
 "ud03/tarea-rurales-b": {"PROVINCE": (6.2, 0.0), "CITY": (2.3, 0.0), "HOUSE": (2.3, 3.4), "PERSON": (6.2, 3.4), "located in": (4.2, 0.0), "situated in": (2.3, 1.7), "lives in": (4.2, 2.7), "owns": (4.2, 4.2)},
 "ternaria-imparte": {"TEACHER": (2.2, 0), "teaches": (2.2, 1.5), "SUBJECT": (0, 2.8), "STUDENT_GROUP": (4.4, 2.8)},
 "eer-example-pava": {"CUSTOMER": (0, 1.5), "places": (2, 1.5), "ORDERS": (4, 1.5), "includes": (6.1, 1.5), "PRODUCT_FORMAT": (8.4, 1.5), "applies": (10.6, 1.5), "PROMOTION": (12.6, 1.5), "sold_in": (8.4, 3.2), "PRODUCT": (8.4, 4.9), "made_of": (6.1, 4.9), "INGREDIENT": (3.8, 4.9), "similar_to": (10.6, 4.9), "COMPETITOR": (12.6, 4.9)},
 "er-ej-libreria": {"PUBLISHER": (0, 0), "publishes": (2.2, 0), "BOOK": (4.6, 0), "writes": (7, 0), "AUTHOR": (9.4, 0)},
 "er-ej-empresa": {"DEPARTMENT": (0, 0), "belongs_to": (2.4, -0.9), "manages": (2.4, 0.9), "EMPLOYEE": (4.8, 0), "has": (7, 0), "CHILD": (9.2, 0)},
}
for _k, _p in POS.items():
    M[_k].pos = dict(_p)


if __name__ == "__main__":
    os.makedirs(IMG, exist_ok=True)
    solo = sys.argv[1:]
    for nombre, modelo in M.items():
        if solo and nombre not in solo:
            continue
        print(nombre, draw(modelo, os.path.join(IMG, nombre + ".svg"), 8), flush=True)
