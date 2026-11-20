#!/usr/bin/env python3
"""Leyenda de la notación E/R de los apuntes y figura «Componentes del modelo E/R».

Notación de clase (la de los exámenes del módulo):
  - rombo dividido en dos mitades: negra si el máximo junto a esa entidad es N, blanca si es 1;
  - ternaria: triángulo dividido en cuatro, cada esquina negra si su máximo es N;
  - (mín,máx) junto a cada entidad;
  - E (dependencia en existencia) o ID (en identificación) junto a la entidad dependiente,
    que se dibuja con doble rectángulo;
  - especialización: triángulo con arco si es disjunta y rótulo (T/P, D/S);
  - agregación: recuadro alrededor de la relación agregada.

Uso: python3 tools/gen_leyenda.py  → assets/images/ud02/chen-eer-leyenda.svg y assets/images/er-components.svg
"""
import math
import os
from PIL import ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONTB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
INK, MUTED, HEAD, FRAME = "#111111", "#475569", "#1e3a8a", "#cbd5e1"
IMG = os.path.join(os.path.dirname(__file__), "..", "assets", "images")


def tw(t, size=12, bold=False):
    return ImageFont.truetype(FONTB if bold else FONT, int(size)).getlength(t)


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


class Svg:
    def __init__(self, w, h, title, desc):
        self.w, self.h, self.p = w, h, []
        self.head = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" '
                     f'aria-labelledby="t d" font-family="DejaVu Sans, Verdana, Arial, sans-serif">'
                     f'<title id="t">{esc(title)}</title><desc id="d">{esc(desc)}</desc>'
                     '<style>.hot{cursor:pointer}.hot:hover,.hot:focus,.hot.on{filter:drop-shadow(0 0 4px rgba(37,99,235,.95));outline:none}</style>'
                     f'<rect x="0.5" y="0.5" width="{w - 1}" height="{h - 1}" rx="10" fill="#ffffff" stroke="{FRAME}"/>')

    def add(self, s):
        self.p.append(s)

    def hot(self, tip):
        self.add(f'<g class="hot" tabindex="0" data-tip="{esc(tip)}">')

    def end(self):
        self.add("</g>")

    def text(self, x, y, t, size=12, color=INK, bold=False, anchor="middle", italic=False):
        st = (' font-weight="700"' if bold else "") + (' font-style="italic"' if italic else "")
        self.add(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" fill="{color}" text-anchor="{anchor}"{st} pointer-events="none">{esc(t)}</text>')

    def line(self, x1, y1, x2, y2, w=1.4):
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{INK}" stroke-width="{w}"/>')

    def ent(self, cx, cy, name, double=False, w=None):
        w = w or max(tw(name, 12, True) + 28, 64)
        h = 34
        x, y = cx - w / 2, cy - h / 2
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h}" fill="#fff" stroke="{INK}" stroke-width="1.8"/>')
        if double:
            self.add(f'<rect x="{x + 4:.1f}" y="{y + 4:.1f}" width="{w - 8:.1f}" height="{h - 8}" fill="none" stroke="{INK}" stroke-width="1.3"/>')
        self.text(cx, cy + 4.5, name, 12, bold=True)
        return w

    def rombo(self, cx, cy, left_n, right_n, hw=30, hh=19):
        L, T, R, B = (cx - hw, cy), (cx, cy - hh), (cx + hw, cy), (cx, cy + hh)
        for pts, black in (([L, T, B], left_n), ([R, T, B], right_n)):
            self.add(f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in pts)}" fill="{INK if black else "#fff"}" stroke="{INK}" stroke-width="1.1"/>')
        self.add(f'<polygon points="{" ".join(f"{a:.1f},{b:.1f}" for a, b in (L, T, R, B))}" fill="none" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>')

    def tri(self, cx, cy, top_n, left_n, right_n, r=30):
        V = [(cx, cy - r), (cx - r * 0.866, cy + r / 2), (cx + r * 0.866, cy + r / 2)]
        mid = lambda a, b: ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
        pts = lambda ps: " ".join(f"{a:.1f},{b:.1f}" for a, b in ps)
        for k, black in enumerate((top_n, left_n, right_n)):
            c = [V[k], mid(V[k], V[(k + 1) % 3]), mid(V[k], V[(k + 2) % 3])]
            self.add(f'<polygon points="{pts(c)}" fill="{INK if black else "#fff"}" stroke="{INK}" stroke-width="1.1"/>')
        self.add(f'<polygon points="{pts([mid(V[0], V[1]), mid(V[1], V[2]), mid(V[2], V[0])])}" fill="#fff" stroke="{INK}" stroke-width="1.1"/>')
        self.add(f'<polygon points="{pts(V)}" fill="none" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>')
        return V

    def card(self, x, y, t):
        w = tw(t, 11, True) + 6
        self.add(f'<rect x="{x - w / 2:.1f}" y="{y - 8:.1f}" width="{w:.1f}" height="15" fill="#fff"/>')
        self.text(x, y + 4, t, 11, bold=True)

    def att(self, cx, cy, name, kind=""):
        w = max(tw(name) + 20, 50)
        dash = ' stroke-dasharray="5 3"' if kind == "d" else ""
        self.add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{w / 2:.1f}" ry="13" fill="#fff" stroke="{INK}" stroke-width="1.4"{dash}/>')
        if kind == "mv":
            self.add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{w / 2 - 4:.1f}" ry="9" fill="none" stroke="{INK}" stroke-width="1.2"/>')
        self.text(cx, cy + 4, name, 12)
        if kind in ("k", "kp", "ak"):
            ww = tw(name)
            da = {"k": "", "kp": ' stroke-dasharray="4 3"', "ak": ' stroke-dasharray="1.5 2.5"'}[kind]
            self.add(f'<line x1="{cx - ww / 2:.1f}" y1="{cy + 8:.1f}" x2="{cx + ww / 2:.1f}" y2="{cy + 8:.1f}" stroke="{INK}" stroke-width="{1.8 if kind == "ak" else 1.3}"{da}/>')
        return w

    def section(self, x, y, t):
        self.text(x, y, t, 12.5, HEAD, True, "start")

    def note(self, x, y, t, anchor="middle"):
        self.text(x, y, t, 10.5, MUTED, anchor=anchor)

    def isa(self, cx, cy, label, disjoint=True, subs=(), sup=None):
        """Triángulo con la base hacia la superclase (arriba) y el vértice hacia las subclases."""
        base_y, apex = cy - 9, (cx, cy + 14)
        if sup:
            self.line(cx, sup, cx, base_y)
        for (sx, sy) in subs:
            self.line(apex[0], apex[1], sx, sy)
        self.add(f'<polygon points="{cx - 14:.1f},{base_y:.1f} {cx + 14:.1f},{base_y:.1f} {apex[0]:.1f},{apex[1]:.1f}" fill="#fff" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>')
        if disjoint and subs:
            angs = [math.atan2(sy - apex[1], sx - apex[0]) for sx, sy in subs]
            lo, hi = min(angs) - 0.25, max(angs) + 0.25
            pts = " ".join(f"{apex[0] + 24 * math.cos(lo + (hi - lo) * t / 16):.1f},{apex[1] + 24 * math.sin(lo + (hi - lo) * t / 16):.1f}" for t in range(17))
            self.add(f'<polyline points="{pts}" fill="none" stroke="{INK}" stroke-width="1.5"/>')
        self.text(cx + 22, cy, label, 11, bold=True, anchor="start")

    def save(self, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8") as f:
            f.write(self.head + "\n".join(self.p) + "</svg>")


def binary(s, y, xa, xb, a, b, ca, cb, left_n, right_n, rel, rx=None, double_b=False, tag=None, tip=None):
    """A —(ca)— rombo —(cb)— B. left_n/right_n: mitad negra hacia A / hacia B."""
    rx = rx or (xa + xb) / 2
    if tip:
        s.hot(tip)
    wa = s.ent(xa, y, a)
    wb = s.ent(xb, y, b, double_b)
    s.line(xa + wa / 2, y, rx - 30, y)
    s.line(rx + 30, y, xb - wb / 2, y)
    s.rombo(rx, y, left_n, right_n)
    if tip:
        s.end()
    s.card(xa + wa / 2 + 24, y, ca)
    s.card(xb - wb / 2 - 24, y, cb)
    s.text(rx, y - 24, rel, 11.5, bold=True, italic=True)
    if tag:
        s.text(rx + 40, y - 13, tag, 12, bold=True)


def leyenda():
    s = Svg(900, 640, "Leyenda de la notación E/R de los apuntes",
            "Rombo dividido en dos mitades (negra = máximo N, blanca = máximo 1), pares (mín,máx) junto a cada entidad, "
            "ternaria como triángulo dividido, dependencia en existencia (E) e identificación (ID) con doble rectángulo, "
            "tipos de atributos, especialización con triángulo y agregación con recuadro.")
    X0, X1 = 24, 470
    s.section(X0, 30, "RELACIONES BINARIAS: el color de cada mitad del rombo")
    binary(s, 72, 60, 330, "A", "B", "(0,1)", "(0,1)", False, False, "1:1")
    s.note(195, 104, "Rombo blanco: máximo 1 en los dos lados")
    binary(s, 150, 60, 330, "A", "B", "(1,1)", "(0,N)", False, True, "1:N")
    s.note(195, 182, "La mitad que mira a B es negra: una A se relaciona con muchas B")
    binary(s, 228, 60, 330, "A", "B", "(1,N)", "(1,N)", True, True, "N:M")
    s.note(195, 260, "Rombo negro: máximo N en los dos lados")
    s.note(195, 276, "(mín,máx) junto a una entidad: cuántas instancias de ESA entidad")

    # ternaria
    s.section(X0, 308, "TERNARIA (1:N:N)")
    V = s.tri(195, 372, False, True, True)
    s.ent(195, 322, "A")
    s.line(195, 339, *V[0])
    s.ent(80, 425, "B")
    s.line(80 + 20, 408, *V[1])
    s.ent(310, 425, "C")
    s.line(310 - 20, 408, *V[2])
    s.card(195, 349, "(1,1)")
    s.card(118, 400, "(0,N)")
    s.card(272, 400, "(0,N)")
    s.note(195, 458, "Triángulo dividido: cada esquina, negra si su máximo es N")

    # dependencias
    s.section(X0, 486, "DEPENDENCIA EN EXISTENCIA (E) E IDENTIFICACIÓN (ID)")
    binary(s, 516, 70, 330, "FUERTE", "DEPENDIENTE", "(1,1)", "(0,N)", False, True, "", double_b=True, tag="E")
    s.note(195, 548, "Sin su fuerte, la dependiente no existe; tiene clave propia")
    binary(s, 590, 70, 330, "FUERTE", "DÉBIL", "(1,1)", "(1,N)", False, True, "", double_b=True, tag="ID")
    s.note(195, 622, "Entidad débil: su clave incluye la de la fuerte (discriminador)")

    # atributos
    s.section(X1, 30, "ATRIBUTOS")
    cols = [X1 + 60, X1 + 190, X1 + 330]
    for (x, y, t, k, lab) in [(cols[0], 64, "atributo", "", "Simple"), (cols[1], 64, "clave", "k", "Identificador"),
                              (cols[2], 64, "nif", "ak", "Clave alternativa"), (cols[0], 124, "nº_línea", "kp", "Discriminador"),
                              (cols[1], 124, "teléfono", "mv", "Multivaluado"), (cols[2], 124, "edad", "d", "Derivado")]:
        s.att(x, y, t, k)
        s.note(x, y + 28, lab)
    s.att(cols[1], 174, "dirección")
    s.line(cols[1] - 18, 186, cols[1] - 48, 206)
    s.line(cols[1] + 18, 186, cols[1] + 48, 206)
    s.att(cols[1] - 58, 216, "calle")
    s.att(cols[1] + 58, 216, "cp")
    s.note(cols[1] + 140, 196, "Compuesto", "start")

    # especialización
    s.section(X1, 266, "ESPECIALIZACIÓN / GENERALIZACIÓN")
    cx = X1 + 160
    s.ent(cx, 300, "SUPERCLASE")
    s.ent(cx - 95, 400, "SUB_1")
    s.ent(cx + 95, 400, "SUB_2")
    s.isa(cx, 342, "(T,D)", True, [(cx - 95, 383), (cx + 95, 383)], 317)
    s.note(cx, 440, "Arco = disjunta (D); sin arco = solapada (S)")
    s.note(cx, 456, "Rótulo: T total / P parcial · D disjunta / S solapada")

    # agregación
    s.section(X1, 490, "AGREGACIÓN")
    s.add(f'<rect x="{X1 + 6}" y="502" width="252" height="62" fill="none" stroke="{INK}" stroke-width="1.8"/>')
    s.text(X1 + 14, 499, "AGR", 10.5, bold=True, italic=True, anchor="start")
    s.ent(X1 + 40, 533, "A")
    s.ent(X1 + 224, 533, "B")
    s.line(X1 + 72, 533, X1 + 102, 533)
    s.line(X1 + 162, 533, X1 + 192, 533)
    s.rombo(X1 + 132, 533, True, True)
    s.line(X1 + 258, 533, X1 + 290, 533)
    s.rombo(X1 + 320, 533, True, False)
    s.line(X1 + 350, 533, X1 + 380, 533)
    s.ent(X1 + 400, 533, "C", w=40)
    s.note(X1 + 132, 588, "La relación A–B, con sus entidades,")
    s.note(X1 + 132, 603, "se trata como una entidad")
    s.save(os.path.join(IMG, "ud02", "chen-eer-leyenda.svg"))


def componentes():
    s = Svg(880, 470, "Componentes del modelo entidad-relación",
            "Entidad fuerte y débil, relación con el rombo dividido según las cardinalidades máximas y tipos de atributos.")
    s.text(440, 34, "Componentes del modelo E/R", 18, INK, True)
    s.section(30, 72, "1. Entidades")
    s.hot("Entidad fuerte: existe por sí misma y tiene clave propia. Se dibuja con un rectángulo.")
    s.ent(110, 112, "ALUMNO", w=130)
    s.end()
    s.hot("Entidad débil o dependiente: su existencia depende de otra (un EJEMPLAR depende de su LIBRO). Doble rectángulo y E o ID junto a la relación.")
    s.ent(300, 112, "EJEMPLAR", True, w=130)
    s.end()
    s.note(110, 148, "Entidad fuerte (rectángulo)")
    s.note(300, 148, "Entidad débil (doble rectángulo)")

    s.section(450, 72, "2. Relaciones y cardinalidades")
    binary(s, 112, 500, 800, "CLIENTE", "PEDIDO", "(1,1)", "(0,N)", False, True, "realiza",
           tip="Relación 1:N. La mitad del rombo que mira a PEDIDO es negra (un cliente hace muchos pedidos) y la que mira a CLIENTE, blanca (cada pedido es de un cliente).")
    s.note(650, 148, "Mitad negra = máximo N junto a esa entidad · mitad blanca = máximo 1")

    s.section(30, 196, "3. Tipos de atributos")
    xs = [90, 230, 400, 580, 760]
    s.hot("Identificador: subrayado continuo. Distingue cada instancia (será la clave primaria).")
    s.att(xs[0], 250, "dni", "k")
    s.end()
    s.note(xs[0], 286, "Identificador (PK)")
    s.att(xs[1], 250, "nombre")
    s.note(xs[1], 286, "Simple")
    s.hot("Compuesto: se descompone en atributos más simples.")
    s.att(xs[2], 236, "dirección")
    s.end()
    s.line(xs[2] - 18, 248, xs[2] - 44, 272)
    s.line(xs[2] + 18, 248, xs[2] + 44, 272)
    s.att(xs[2] - 52, 284, "calle")
    s.att(xs[2] + 52, 284, "ciudad")
    s.note(xs[2], 322, "Compuesto")
    s.hot("Multivaluado (óvalo doble): admite varios valores, como varios teléfonos.")
    s.att(xs[3], 250, "teléfono", "mv")
    s.end()
    s.note(xs[3], 286, "Multivaluado")
    s.hot("Derivado (óvalo discontinuo): se calcula a partir de otro dato, como la edad a partir de la fecha de nacimiento.")
    s.att(xs[4], 250, "edad", "d")
    s.end()
    s.note(xs[4], 286, "Derivado")

    s.section(30, 362, "4. Dependencias y extensiones")
    s.text(40, 392, "E / ID junto a la entidad dependiente · ternaria: triángulo dividido en cuatro", 12, anchor="start")
    s.text(40, 414, "especialización: triángulo (con arco si es disjunta) · agregación: recuadro alrededor de la relación", 12, anchor="start")
    s.note(440, 448, "Consulta la leyenda completa en las prácticas de la UD02")
    s.save(os.path.join(IMG, "er-components.svg"))


if __name__ == "__main__":
    leyenda()
    componentes()
    print("ok")
