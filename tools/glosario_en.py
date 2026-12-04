#!/usr/bin/env python3
"""Glosario de identificadores español → inglés para las versiones en inglés y árabe de los apuntes.

Regla general:
  - Se traducen los NOMBRES de tablas, columnas, restricciones, índices, colecciones y campos.
  - NO se traducen los VALORES de los datos (nombres de personas, módulos, localidades, 'SUPERIOR',
    'M'/'T', 'S'/'N'...), para que los resultados de las consultas sean los mismos en todos los idiomas.
  - Notación de clase: CP → PK, CAj → FK, VNN → NN, UNI → UQ.

Uso como módulo:  from glosario_en import traducir_sql
Uso como script:  python3 tools/glosario_en.py origen.sql destino.sql
"""
import re
import sys

# Identificadores de EduGest (minúsculas; se respeta MAYÚSCULAS/minúsculas del original al sustituir).
IDENT = {
    # tablas
    "ciclo": "programme", "departamento": "department", "profesor": "teacher", "modulo": "module",
    "grupo": "student_group", "alumno": "student", "matricula": "enrolment", "imparte": "teaches",
    "falta_asistencia": "absence",
    # columnas
    "cod_ciclo": "programme_code", "nombre": "name", "grado": "programme_level", "horas_totales": "total_hours",
    "id_departamento": "department_id", "id_jefe": "head_id",
    "id_profesor": "teacher_id", "dni": "id_card", "apellidos": "surnames", "fecha_alta": "start_date",
    "especialidad": "specialism",
    "id_modulo": "module_id", "codigo": "code", "curso": "course_year", "horas": "hours",
    "cod_grupo": "group_code", "turno": "shift", "id_tutor": "tutor_id",
    "id_alumno": "student_id", "nia": "student_number", "fecha_nacimiento": "birth_date",
    "telefono": "phone", "localidad": "town",
    "id_matricula": "enrolment_id", "curso_academico": "academic_year", "fecha_matricula": "enrolment_date",
    "convocatoria": "attempt", "nota_final": "final_mark",
    "horas_semanales": "weekly_hours",
    "id_falta": "absence_id", "fecha": "absence_date", "justificada": "justified",
    # restricciones e índices (prefijos y sufijos frecuentes)
    "pk_ciclo": "pk_programme", "nn_ciclo_nombre": "nn_programme_name", "nn_ciclo_grado": "nn_programme_level",
    "nn_ciclo_horas": "nn_programme_hours", "ck_ciclo_grado": "ck_programme_level", "ck_ciclo_horas": "ck_programme_hours",
    "pk_departamento": "pk_department", "nn_departamento_nombre": "nn_department_name",
    "uk_departamento_nombre": "uq_department_name", "fk_departamento_jefe": "fk_department_head",
    "pk_profesor": "pk_teacher", "nn_profesor_dni": "nn_teacher_id_card", "uk_profesor_dni": "uq_teacher_id_card",
    "nn_profesor_nombre": "nn_teacher_name", "nn_profesor_apellidos": "nn_teacher_surnames",
    "uk_profesor_email": "uq_teacher_email", "nn_profesor_alta": "nn_teacher_start", "nn_profesor_dep": "nn_teacher_dept",
    "fk_profesor_departamento": "fk_teacher_department",
    "pk_modulo": "pk_module", "nn_modulo_codigo": "nn_module_code", "nn_modulo_nombre": "nn_module_name",
    "nn_modulo_ciclo": "nn_module_programme", "nn_modulo_curso": "nn_module_year", "nn_modulo_horas": "nn_module_hours",
    "uk_modulo_codigo_ciclo": "uq_module_code_programme", "ck_modulo_curso": "ck_module_year",
    "ck_modulo_horas": "ck_module_hours", "fk_modulo_ciclo": "fk_module_programme",
    "pk_grupo": "pk_student_group", "nn_grupo_ciclo": "nn_group_programme", "nn_grupo_curso": "nn_group_year",
    "nn_grupo_turno": "nn_group_shift", "uk_grupo_tutor": "uq_group_tutor", "ck_grupo_curso": "ck_group_year",
    "ck_grupo_turno": "ck_group_shift", "fk_grupo_ciclo": "fk_group_programme", "fk_grupo_tutor": "fk_group_tutor",
    "pk_alumno": "pk_student", "nn_alumno_nia": "nn_student_number", "uk_alumno_nia": "uq_student_number",
    "uk_alumno_dni": "uq_student_id_card", "nn_alumno_nombre": "nn_student_name",
    "nn_alumno_apellidos": "nn_student_surnames", "nn_alumno_nacimiento": "nn_student_birth",
    "fk_alumno_grupo": "fk_student_group",
    "pk_matricula": "pk_enrolment", "nn_matricula_alumno": "nn_enrolment_student", "nn_matricula_modulo": "nn_enrolment_module",
    "nn_matricula_curso": "nn_enrolment_year", "nn_matricula_fecha": "nn_enrolment_date", "nn_matricula_conv": "nn_enrolment_attempt",
    "uk_matricula": "uq_enrolment", "ck_matricula_conv": "ck_enrolment_attempt", "ck_matricula_nota": "ck_enrolment_mark",
    "ck_matricula_nota25": "ck_enrolment_mark25", "fk_matricula_alumno": "fk_enrolment_student",
    "fk_matricula_modulo": "fk_enrolment_module",
    "nn_imparte_profesor": "nn_teaches_teacher", "nn_imparte_horas": "nn_teaches_hours", "pk_imparte": "pk_teaches",
    "ck_imparte_horas": "ck_teaches_hours", "fk_imparte_modulo": "fk_teaches_module", "fk_imparte_grupo": "fk_teaches_group",
    "fk_imparte_profesor": "fk_teaches_teacher",
    "pk_falta": "pk_absence", "nn_falta_matricula": "nn_absence_enrolment", "nn_falta_fecha": "nn_absence_date",
    "nn_falta_horas": "nn_absence_hours", "nn_falta_justificada": "nn_absence_justified", "uk_falta": "uq_absence",
    "ck_falta_horas": "ck_absence_hours", "ck_falta_justificada": "ck_absence_justified",
    "fk_falta_matricula": "fk_absence_enrolment",
    "ix_profesor_departamento": "ix_teacher_department", "ix_departamento_jefe": "ix_department_head",
    "ix_modulo_ciclo": "ix_module_programme", "ix_grupo_ciclo": "ix_group_programme", "ix_alumno_grupo": "ix_student_group",
    "ix_matricula_modulo": "ix_enrolment_module", "ix_imparte_grupo": "ix_teaches_group",
    "ix_imparte_profesor": "ix_teaches_teacher",
    # alias habituales en las consultas de los apuntes
    "tabla": "table_name", "filas": "row_count",
}

# Notación de clase para esquemas relacionales escritos a mano.
NOTACION = {"CP": "PK", "CAj": "FK", "VNN": "NN", "UNI": "UQ", "CAlt": "AK"}

_TOKEN = re.compile(r"'(?:[^']|'')*'|\"[^\"]*\"|--[^\n]*|/\*.*?\*/|[A-Za-z_][A-Za-z0-9_]*", re.S)


def _caso(orig, nuevo):
    if orig.isupper():
        return nuevo.upper()
    if orig[:1].isupper():
        return nuevo[:1].upper() + nuevo[1:]
    return nuevo


def traducir_sql(texto, extra=None, comentarios=False):
    """Traduce identificadores fuera de cadenas y comentarios (los literales no se tocan)."""
    tabla = dict(IDENT)
    if extra:
        tabla.update(extra)

    def sub(m):
        tok = m.group(0)
        if tok[0] in "'\"" or tok.startswith("--") or tok.startswith("/*"):
            return tok
        nuevo = tabla.get(tok.lower())
        return _caso(tok, nuevo) if nuevo else tok

    return _TOKEN.sub(sub, texto)


if __name__ == "__main__":
    src, dst = sys.argv[1:3]
    with open(src, encoding="utf-8") as f:
        out = traducir_sql(f.read())
    with open(dst, "w", encoding="utf-8") as f:
        f.write(out)


# Campos y colecciones de la versión documental (MongoDB). Contexto: 'curso' con texto '2025-26'
# es el curso académico (academicYear); 'curso' con número es el curso 1.º/2.º (year).
MONGO = {
    "expedientes": "student_records", "profesores": "teachers", "ciclos": "programmes",
    "nia": "studentNumber", "dni": "idCard", "nombre": "name", "apellidos": "surnames",
    "fechaNacimiento": "birthDate", "localidad": "town", "contacto": "contact", "telefono": "phone",
    "grupo": "group", "codigo": "code", "ciclo": "programme", "turno": "shift",
    "matriculas": "enrolments", "convocatoria": "attempt", "nota": "mark", "modulo": "module",
    "cursoCiclo": "programmeYear", "horas": "hours", "faltas": "absences", "fecha": "date",
    "justificada": "justified", "fechaAlta": "startDate", "especialidad": "specialism",
    "departamento": "department", "esJefe": "isHead", "imparte": "teaches", "horasSemanales": "weeklyHours",
    "grado": "level", "horasTotales": "totalHours", "modulos": "modules", "grupos": "groups",
}


def traducir_mongo(texto, extra=None):
    """Traduce claves de documentos, colecciones y rutas con puntos ('matriculas.nota') fuera de las cadenas."""
    tabla = dict(MONGO)
    if extra:
        tabla.update(extra)
    texto = re.sub(r"\bcurso(\s*:\s*)'(\d{4}-\d{2})'", r"academicYear\1'\2'", texto)
    texto = re.sub(r"\bcurso(\s*:\s*)(\d)", r"year\1\2", texto)

    def ruta(m):
        partes = m.group(1).split(".")
        return "'" + ".".join(tabla.get(p, p) for p in partes) + "'"

    def sub(m):
        tok = m.group(0)
        if tok.startswith(("'", '"')):
            interior = tok[1:-1]
            # rutas de campos ('matriculas.nota', '$matriculas') sí se traducen
            if re.fullmatch(r"\$?[A-Za-z_]+(\.[A-Za-z_$]+)*", interior) and any(
                    p.lstrip("$") in tabla for p in interior.split(".")):
                pref = "$" if interior.startswith("$") else ""
                partes = interior.lstrip("$").split(".")
                q = tok[0]
                return q + pref + ".".join(tabla.get(p, p) for p in partes) + q
            return tok
        if tok.startswith(("//", "/*")):
            return tok
        return tabla.get(tok, tok)

    return re.sub(r"'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"|//[^\n]*|/\*.*?\*/|[A-Za-z_][A-Za-z0-9_]*", sub, texto, flags=re.S)
