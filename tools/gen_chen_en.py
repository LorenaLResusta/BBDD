#!/usr/bin/env python3
"""Chen diagrams for the English and Arabic versions of the notes (English identifiers).

Same notation as tools/gen_chen.py. Writes to assets/images/en/.
Usage: python3 tools/gen_chen_en.py [name ...]
"""
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from chen_eer import A, K, KP, MV, D, AK, C, E, R, ISA, AGG, Model, draw  # noqa: E402

IMG = os.path.join(os.path.dirname(__file__), "..", "assets", "images", "en")

M = {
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

if __name__ == "__main__":
    os.makedirs(IMG, exist_ok=True)
    solo = sys.argv[1:]
    for nombre, modelo in M.items():
        if solo and nombre not in solo:
            continue
        print(nombre, draw(modelo, os.path.join(IMG, nombre + ".svg"), 8), flush=True)
