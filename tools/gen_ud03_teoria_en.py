#!/usr/bin/env python3
"""Chen diagrams of section 4 of the UD03 theory, English version (English identifiers).

English counterpart of tools/gen_ud03_teoria.py (same models and layouts). The names match the
relational schemas written in content.en/ud03-modelo-relacional/ud03-teoria.md.

Usage: python3 tools/gen_ud03_teoria_en.py [name ...]  → writes assets/images/en/ud03/teo-*.svg
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from chen_eer import A, K, KP, MV, AK, C, E, R, ISA, AGG, Model, draw  # noqa: E402

OUT = os.path.join(os.path.dirname(__file__), "..", "assets", "images", "en", "ud03")

M = {
    "teo-41-alumno": Model("Strong entity STUDENT", "Strong entity with an identifier and an alternative key",
        [E("STUDENT", [K("student_number"), AK("id_card"), A("name"), A("birth_date")])]),
    "teo-42a-edificio-aula": Model("BUILDING identifies CLASSROOM", "Weak entity by identification",
        [E("BUILDING", [K("building_code"), A("name")]), E("CLASSROOM", [KP("room_number"), A("capacity")], weak=True)],
        [R("has", [("BUILDING", "(1,1)", None), ("CLASSROOM", "(1,N)", None)], ident=True)]),
    "teo-42b-cliente-pedido": Model("CUSTOMER places ORDERS", "Weak entity by existence",
        [E("CUSTOMER", [K("customer_code"), A("name")]), E("ORDERS", [K("order_number"), A("order_date")])],
        [R("places", [("CUSTOMER", "(1,1)", None), ("ORDERS", "(0,N)", None)], exist="ORDERS")]),
    "teo-43-persona": Model("PERSON with a composite and a multivalued attribute", "Composite and multivalued attributes",
        [E("PERSON", [K("id_card"), A("name"), C("address", "street", "street_number", "city"), MV("phone")])]),
    "teo-44a-emp-dep-opcional": Model("EMPLOYEE works in DEPARTMENT (0,1)", "1:N relationship with optional participation",
        [E("EMPLOYEE", [K("id_card"), A("name")]), E("DEPARTMENT", [K("dept_code"), A("name")])],
        [R("works_in", [("EMPLOYEE", "(0,N)", None), ("DEPARTMENT", "(0,1)", None)], [A("start_date")])]),
    "teo-44b-emp-dep-obligatoria": Model("EMPLOYEE works in DEPARTMENT (1,1)", "1:N relationship with mandatory participation",
        [E("EMPLOYEE", [K("id_card"), A("name")]), E("DEPARTMENT", [K("dept_code"), A("name")])],
        [R("works_in", [("EMPLOYEE", "(1,N)", None), ("DEPARTMENT", "(1,1)", None)], [A("start_date")])]),
    "teo-44c-sesion-aula": Model("CLASS_SESSION is taught in CLASSROOM", "Composite foreign key",
        [E("CLASS_SESSION", [K("session_id"), A("weekday"), A("start_time")]),
         E("CLASSROOM", [K("building_code"), K("room_number"), A("capacity")])],
        [R("is_taught_in", [("CLASS_SESSION", "(0,N)", None), ("CLASSROOM", "(1,1)", None)])]),
    "teo-45-alumno-modulo": Model("STUDENT takes MODULE", "N:M relationship with an attribute",
        [E("STUDENT", [K("student_number"), A("name")]), E("MODULE", [K("module_code"), A("name")])],
        [R("takes", [("STUDENT", "(0,N)", None), ("MODULE", "(1,N)", None)], [A("mark")])]),
    "teo-46a-empleado-taquilla": Model("EMPLOYEE uses LOCKER", "1:1 relationship (0,1)-(0,1)",
        [E("EMPLOYEE", [K("id_card"), A("name")]), E("LOCKER", [K("locker_number"), A("floor")])],
        [R("uses", [("EMPLOYEE", "(0,1)", None), ("LOCKER", "(0,1)", None)], [A("handover_date")])]),
    "teo-46b-persona-pasaporte": Model("PERSON holds PASSPORT", "1:1 relationship (1,1)-(0,1)",
        [E("PERSON", [K("id_card"), A("name")]), E("PASSPORT", [K("passport_number"), A("expiry_date")])],
        [R("holds", [("PERSON", "(1,1)", None), ("PASSPORT", "(0,1)", None)])]),
    "teo-46c-pais-capital": Model("COUNTRY has CAPITAL", "1:1 relationship (1,1)-(1,1)",
        [E("COUNTRY", [K("country_code"), A("name")]), E("CAPITAL", [K("city_code"), A("population")])],
        [R("has", [("COUNTRY", "(1,1)", None), ("CAPITAL", "(1,1)", None)])]),
    "teo-47a-reflexiva-1n": Model("EMPLOYEE manages EMPLOYEE", "Reflexive 1:N",
        [E("EMPLOYEE", [K("id_card"), A("name")])],
        [R("manages", [("EMPLOYEE", "(0,1)", "boss"), ("EMPLOYEE", "(0,N)", "subordinate")])]),
    "teo-47b-reflexiva-11": Model("STUDENT mentors STUDENT", "Reflexive 1:1",
        [E("STUDENT", [K("student_number"), A("name")])],
        [R("mentors", [("STUDENT", "(0,1)", "mentor"), ("STUDENT", "(0,1)", "mentee")])]),
    "teo-47c-reflexiva-nm": Model("MODULE requires MODULE", "Reflexive N:M",
        [E("MODULE", [K("module_code"), A("name")])],
        [R("requires", [("MODULE", "(0,N)", "prerequisite"), ("MODULE", "(0,N)", "following")])]),
    "teo-48a-ternaria-nnn": Model("Ternary N:N:N", "TEACHER teaches MODULE to STUDENT_GROUP",
        [E("TEACHER", [K("id_card"), A("name")]), E("MODULE", [K("module_code")]), E("STUDENT_GROUP", [K("group_code")])],
        [R("teaches", [("TEACHER", "(1,N)", None), ("MODULE", "(0,N)", None), ("STUDENT_GROUP", "(0,N)", None)], [A("hours")])]),
    "teo-48b-ternaria-1nn": Model("Ternary 1:N:N", "Only one teacher per module and group",
        [E("TEACHER", [K("id_card"), A("name")]), E("MODULE", [K("module_code")]), E("STUDENT_GROUP", [K("group_code")])],
        [R("teaches", [("TEACHER", "(1,1)", None), ("MODULE", "(0,N)", None), ("STUDENT_GROUP", "(0,N)", None)], [A("hours")])]),
    "teo-48c-ternaria-11n": Model("Ternary 1:1:N", "TIME_SLOT, ROOM and STUDENT_GROUP",
        [E("TIME_SLOT", [K("slot_code"), A("weekday")]), E("ROOM", [K("room_code")]), E("STUDENT_GROUP", [K("group_code")])],
        [R("occupies", [("TIME_SLOT", "(0,N)", None), ("ROOM", "(0,1)", None), ("STUDENT_GROUP", "(0,1)", None)])]),
    "teo-49-generalizacion": Model("Specialisation of EMPLOYEE", "Partial and overlapping generalisation",
        [E("EMPLOYEE", [K("id_card"), A("name"), A("salary")]), E("TEACHER", [A("specialism")]),
         E("ADMIN_STAFF", [A("job_title")])],
        isas=[ISA("EMPLOYEE", ["TEACHER", "ADMIN_STAFF"], "o", False)],
        pos={"EMPLOYEE": (2.2, 0), "ISA:EMPLOYEE": (2.2, 1.4), "TEACHER": (0.6, 2.6), "ADMIN_STAFF": (3.9, 2.6)}),
    "teo-410-agregacion": Model("Aggregation ENROLMENT", "The aggregated relationship takes is related to TEACHER",
        [E("STUDENT", [K("student_number"), A("name")]), E("MODULE", [K("module_code"), A("name")]),
         E("TEACHER", [K("id_card"), A("name")])],
        [R("takes", [("STUDENT", "(0,N)", None), ("MODULE", "(1,N)", None)], [A("enrolment_date")]),
         R("assesses", [("ENROLMENT", "(0,N)", None), ("TEACHER", "(0,1)", None)])],
        aggs=[AGG("ENROLMENT", ["STUDENT", "MODULE", "takes"])],
        pos={"STUDENT": (0, 0.6), "takes": (2.2, 0.6), "MODULE": (4.4, 0.6), "assesses": (2.2, 2.6), "TEACHER": (2.2, 3.9)}),
}

if __name__ == "__main__":
    solo = sys.argv[1:]
    for nombre, modelo in M.items():
        if solo and nombre not in solo:
            continue
        print(nombre, draw(modelo, os.path.join(OUT, nombre + ".svg"), 8), flush=True)
