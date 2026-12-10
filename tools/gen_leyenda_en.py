#!/usr/bin/env python3
"""English version of the E/R notation legend and of the figure «Components of the E/R model».

Reuses the drawing code of tools/gen_leyenda.py unchanged: every visible string goes through the
TR dictionary before it is measured and drawn (entity boxes and attribute ovals are sized for the
English text). The specialisation labels keep the letters of the notes: (T/P, D/S), where S comes
from the Spanish «solapada» (overlapping), as explained in content.en/ud02-modelo-er/ud02-teoria.md.

Usage: python3 tools/gen_leyenda_en.py → assets/images/en/ud02/chen-eer-leyenda.svg and assets/images/en/er-components.svg
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import gen_leyenda as gl  # noqa: E402

gl.IMG = os.path.join(HERE, "..", "assets", "images", "en")

TR = {
    # ------------------------------------------------------------ legend
    "Leyenda de la notación E/R de los apuntes": "Legend of the E/R notation used in these notes",
    "Rombo dividido en dos mitades (negra = máximo N, blanca = máximo 1), pares (mín,máx) junto a cada entidad, "
    "ternaria como triángulo dividido, dependencia en existencia (E) e identificación (ID) con doble rectángulo, "
    "tipos de atributos, especialización con triángulo y agregación con recuadro.":
        "Rhombus split into two halves (black = maximum N, white = maximum 1), (min,max) pairs next to each entity, "
        "ternary as a divided triangle, existence (E) and identification (ID) dependency with a double rectangle, "
        "types of attributes, specialisation with a triangle and aggregation with a surrounding box.",
    "RELACIONES BINARIAS: el color de cada mitad del rombo": "BINARY RELATIONSHIPS: colour of each rhombus half",
    "Rombo blanco: máximo 1 en los dos lados": "White rhombus: maximum 1 on both sides",
    "La mitad que mira a B es negra: una A se relaciona con muchas B": "The half facing B is black: one A is related to many Bs",
    "Rombo negro: máximo N en los dos lados": "Black rhombus: maximum N on both sides",
    "(mín,máx) junto a una entidad: cuántas instancias de ESA entidad": "(min,max) next to an entity: how many instances of THAT entity",
    "TERNARIA (1:N:N)": "TERNARY (1:N:N)",
    "Triángulo dividido: cada esquina, negra si su máximo es N": "Divided triangle: each corner is black if its maximum is N",
    "DEPENDENCIA EN EXISTENCIA (E) E IDENTIFICACIÓN (ID)": "EXISTENCE (E) AND IDENTIFICATION (ID) DEPENDENCY",
    "FUERTE": "STRONG",
    "DEPENDIENTE": "DEPENDENT",
    "DÉBIL": "WEAK",
    "Sin su fuerte, la dependiente no existe; tiene clave propia": "It cannot exist without its strong entity; it has its own key",
    "Entidad débil: su clave incluye la de la fuerte (discriminador)": "Weak entity: its key includes that of the strong one (discriminator)",
    "ATRIBUTOS": "ATTRIBUTES",
    "atributo": "attribute",
    "Simple": "Simple",
    "clave": "key",
    "Identificador": "Identifier",
    "nif": "tax_id",
    "Clave alternativa": "Alternative key",
    "nº_línea": "line_no",
    "Discriminador": "Discriminator",
    "teléfono": "phone",
    "Multivaluado": "Multivalued",
    "edad": "age",
    "Derivado": "Derived",
    "dirección": "address",
    "calle": "street",
    "cp": "postcode",
    "Compuesto": "Composite",
    "ESPECIALIZACIÓN / GENERALIZACIÓN": "SPECIALISATION / GENERALISATION",
    "SUPERCLASE": "SUPERCLASS",
    "Arco = disjunta (D); sin arco = solapada (S)": "Arc = disjoint (D); no arc = overlapping (S)",
    "Rótulo: T total / P parcial · D disjunta / S solapada": "Label: T total / P partial · D disjoint / S overlapping",
    "AGREGACIÓN": "AGGREGATION",
    "AGR": "AGG",
    "La relación A–B, con sus entidades,": "The A–B relationship, with its entities,",
    "se trata como una entidad": "is treated as an entity",
    # ------------------------------------------------------------ components
    "Componentes del modelo entidad-relación": "Components of the entity-relationship model",
    "Entidad fuerte y débil, relación con el rombo dividido según las cardinalidades máximas y tipos de atributos.":
        "Strong and weak entity, relationship with the rhombus divided according to the maximum cardinalities, and types of attributes.",
    "Componentes del modelo E/R": "Components of the E/R model",
    "1. Entidades": "1. Entities",
    "Entidad fuerte: existe por sí misma y tiene clave propia. Se dibuja con un rectángulo.":
        "Strong entity: it exists on its own and has its own key. It is drawn as a rectangle.",
    "ALUMNO": "STUDENT",
    "Entidad débil o dependiente: su existencia depende de otra (un EJEMPLAR depende de su LIBRO). Doble rectángulo y E o ID junto a la relación.":
        "Weak or dependent entity: its existence depends on another one (a COPY depends on its BOOK). Double rectangle and E or ID next to the relationship.",
    "EJEMPLAR": "COPY",
    "Entidad fuerte (rectángulo)": "Strong entity (rectangle)",
    "Entidad débil (doble rectángulo)": "Weak entity (double rectangle)",
    "2. Relaciones y cardinalidades": "2. Relationships and cardinalities",
    "CLIENTE": "CUSTOMER",
    "PEDIDO": "ORDERS",
    "realiza": "places",
    "Relación 1:N. La mitad del rombo que mira a PEDIDO es negra (un cliente hace muchos pedidos) y la que mira a CLIENTE, blanca (cada pedido es de un cliente).":
        "1:N relationship. The half of the rhombus facing ORDERS is black (a customer places many orders) and the half facing CUSTOMER is white (each order belongs to one customer).",
    "Mitad negra = máximo N junto a esa entidad · mitad blanca = máximo 1": "Black half = maximum N next to that entity · white half = maximum 1",
    "3. Tipos de atributos": "3. Types of attributes",
    "Identificador: subrayado continuo. Distingue cada instancia (será la clave primaria).":
        "Identifier: solid underline. It distinguishes each instance (it will become the primary key).",
    "dni": "id_card",
    "Identificador (PK)": "Identifier (PK)",
    "nombre": "name",
    "Compuesto: se descompone en atributos más simples.": "Composite: it breaks down into simpler attributes.",
    "ciudad": "city",
    "Multivaluado (óvalo doble): admite varios valores, como varios teléfonos.":
        "Multivalued (double oval): it allows several values, such as several phone numbers.",
    "Derivado (óvalo discontinuo): se calcula a partir de otro dato, como la edad a partir de la fecha de nacimiento.":
        "Derived (dashed oval): it is calculated from other data, such as age from the date of birth.",
    "4. Dependencias y extensiones": "4. Dependencies and extensions",
    "E / ID junto a la entidad dependiente · ternaria: triángulo dividido en cuatro":
        "E / ID next to the dependent entity · ternary: triangle divided into four",
    "especialización: triángulo (con arco si es disjunta) · agregación: recuadro alrededor de la relación":
        "specialisation: triangle (with an arc if disjoint) · aggregation: box around the relationship",
    "Consulta la leyenda completa en las prácticas de la UD02": "See the full legend in the UD02 practicals",
}

_values = set(TR.values())
_missing = set()


def tr(t):
    if not isinstance(t, str) or not t:
        return t
    if t in TR:
        return TR[t]
    if t not in _values:
        _missing.add(t)
    return t


def _patch():
    S = gl.Svg
    o_init, o_text, o_hot, o_ent, o_att, o_card = S.__init__, S.text, S.hot, S.ent, S.att, S.card

    def __init__(self, w, h, title, desc):
        o_init(self, w, h, tr(title), tr(desc))

    def text(self, x, y, t, *a, **k):
        return o_text(self, x, y, tr(t), *a, **k)

    def hot(self, tip):
        return o_hot(self, tr(tip))

    def ent(self, cx, cy, name, *a, **k):
        return o_ent(self, cx, cy, tr(name), *a, **k)

    def att(self, cx, cy, name, *a, **k):
        return o_att(self, cx, cy, tr(name), *a, **k)

    def card(self, x, y, t):
        return o_card(self, x, y, tr(t))

    S.__init__, S.text, S.hot, S.ent, S.att, S.card = __init__, text, hot, ent, att, card


_patch()

if __name__ == "__main__":
    gl.leyenda()
    gl.componentes()
    print("ok")
    import re
    rest = sorted(t for t in _missing if re.search(r"[a-záéíóúñ]{3}", t, re.I))
    if rest:
        print("Strings left as they are (check that they need no translation):")
        for t in rest:
            print("  ", repr(t))
