# Guía para traducir los apuntes a inglés (content.en) y árabe (content.ar)

Repositorio: `/home/claude/bbdd` (Hugo, tema hugo-book). Original en `content.es/`. Ya traducidos y
que sirven de **modelo de estilo y convenciones**: `content.en/_index.md`, `content.en/guia/*`,
`content.en/ud01-introduccion/*` y sus equivalentes en `content.ar/`. Léelos antes de empezar.

## Reglas generales

1. **Misma ruta y nombre de fichero** que el original (`content.es/ud03-modelo-relacional/ud03-teoria.md`
   → `content.en/ud03-modelo-relacional/ud03-teoria.md`). No cambies los nombres de carpetas ni de ficheros.
2. **Traduce todo el texto visible**: front matter `title`, títulos, párrafos, tablas, avisos `> [!NOTE]`,
   `{{% details title="..." %}}`, parámetros visibles de shortcodes (`titulo=`, `title=`, `caption=`,
   `duracion=`, `sgbd=`, `entrega=`), el YAML interno de `{{< quiz >}}` (q, options, explain), `{{< tarjetas >}}`
   (t, d), `{{< sesiones >}}` (t, ref, autonomo), etc. Mantén intactas las claves YAML (`q:`, `options:`,
   `answer:`, `explain:`, `t:`, `d:`, `h:`, `tipo:`) y los valores de `answer`.
3. **No traduzcas** los nombres de los shortcodes ni sus parámetros que son claves: `tipo="Guiada|Autónoma|Reto|Proyecto"`
   se deja en español (el shortcode lo traduce solo), `nivel`, `num`, `ra="RA6: a, b"` (los códigos RA/CE se
   mantienen), `{{< solucion id="ud02-004" ... />}}` (deja el `id`, traduce `title`), `{{< diagrama src="..." >}}`
   (deja `src` igual, traduce `caption`), `{{< recurso "..." >}}`, `{{< sesion n="3" h="2" tipo="t" >}}…{{< /sesion >}}`
   (traduce solo el texto entre las etiquetas), `{{< ra "RA6:a,d" >}}`. En el shortcode `practica`,
   si existe `etiqueta="Ejercicio"` → `etiqueta="Exercise"` (árabe: `etiqueta="تمرين"`).
   `{{< sgbd "SQL estándar" >}}` → `"Standard SQL"` (árabe: `"SQL القياسية"`); el resto de etiquetas de `sgbd` se traducen si son texto.
4. **Enlaces internos**: deja la ruta (`/ud03-modelo-relacional/ud03-teoria`). Los anclajes `#...` deben
   apuntar a los **títulos traducidos**: Hugo genera el id en minúsculas, quita signos (`.`, `·`, `:`, `¿?`, comas,
   paréntesis) y cambia espacios por `-` (por eso `## Practical 1.1 · From the X` → `#practical-11--from-the-x`).
   Si no estás seguro de un anclaje, enlaza a la página sin anclaje. En árabe **no uses anclajes** (enlaza a la página).
5. **Código (SQL, PL/SQL, JavaScript, bash, bloques `text` con esquemas)**: identificadores en **inglés**.
   - EduGest: usa EXACTAMENTE el glosario de `tools/glosario_en.py` (diccionarios `IDENT` y `MONGO`) y la página
     `content.en/guia/glosario.md`. Tablas: `STUDENT`, `ENROLMENT`, `STUDENT_GROUP`, `PROGRAMME`, `MODULE`,
     `TEACHER`, `DEPARTMENT`, `TEACHES`, `ABSENCE`. Columnas: `student_id`, `final_mark`, `academic_year`, etc.
   - Otros ejemplos (clientes, pedidos, biblioteca, hospital, series de TV…): elige nombres ingleses claros y
     **coherentes dentro de toda la página** (y con lo que ya aparezca en la teoría si traduces prácticas de la misma unidad).
   - **Palabras reservadas de Oracle que NO pueden ser nombres de tabla/columna**: `ORDER`, `GROUP`, `USER`, `DATE`,
     `LEVEL`, `SIZE`, `NUMBER`, `TABLE`, `COMMENT`, `ACCESS`, `FILE`, `MODE`, `ROW`, `ROWS`, `SESSION`, `UID`… Usa
     `orders`, `student_group`, `app_user`, `order_date`, `programme_level`, etc.
   - **No traduzcas los valores de los datos**: literales `'Ana'`, `'Bases de datos'`, `'SUPERIOR'`, `'M'`, `'S'`/`'N'`,
     nombres de módulos y localidades se quedan como en el original (así los resultados no cambian). Si el
     enunciado inventa datos de un ejemplo propio (p. ej. `'Teclado mecánico'`), puedes traducirlos.
   - Las tablas de resultados en markdown deben usar los nombres de columna traducidos y los mismos valores.
   - Comentarios dentro del código: en inglés (también en la versión árabe).
   - Notación de clase de los esquemas relacionales: `CP → PK`, `CAj → FK`, `VNN → NN`, `UNI → UQ`, `CAlt → AK`.
   - Palabras clave SQL, funciones y mensajes de error de Oracle (`ORA-02291`) no se traducen.
   - El nombre de los scripts de EduGest en inglés: `sql/en/edugest_00_user.sql`, `sql/en/edugest_01_schema.sql`,
     `sql/en/edugest_02_data.sql`, `nosql/en/edugest_mongo_en.js` (colección `student_records`, `teachers`, `programmes`).
6. **Mermaid**: traduce las etiquetas visibles, no la sintaxis.
7. **Fórmulas KaTeX** (`$...$`): traduce solo palabras (`Posición_Byte` → `Byte_Position`).
8. Referencias legales: GDPR / RGPD; menciona que la AEPD es la autoridad española. Bibliografía: usa la edición
   inglesa del libro si existe; si el enlace es a una web en español, añade "(in Spanish)".
9. **Estilo**: inglés británico (organisation, normalise, programme, enrol), frases cortas, claro y técnico,
   para estudiantes de 19-20 años. Mantén las referencias a series de TV españolas como están (títulos en cursiva).
   No resumas ni omitas contenido: la traducción debe ser **completa**, sección por sección.
10. Para ficheros muy largos, escríbelos **por partes**: crea el fichero con la primera parte (Write) y ve añadiendo
    el resto (Edit insertando al final, o `cat >> fichero <<'EOF'`). Comprueba al terminar que el número de
    secciones `## ` coincide con el original (`grep -c '^## '` en ambos).

## Árabe (content.ar)

- Se traduce **desde la versión inglesa** de `content.en/` (ya revisada), conservando EXACTAMENTE el mismo código,
  los mismos identificadores en inglés y la misma estructura.
- Árabe estándar moderno, claro y técnico. Términos técnicos habituales en árabe con el término inglés entre
  paréntesis la primera vez si ayuda (p. ej. «المفتاح الأجنبي (foreign key)»).
- El código, los nombres de tablas/columnas, comandos y mensajes de error se quedan en inglés, de izquierda a derecha.
- Sin anclajes `#` en los enlaces internos.

## Prohibido

- No hagas `git commit`, `git push` ni ninguna operación de git.
- No modifiques ficheros fuera de los que te han asignado (ni `content.es/`, ni `layouts/`, ni `hugo.toml`).
- No inventes contenido nuevo ni cambies soluciones o resultados.
