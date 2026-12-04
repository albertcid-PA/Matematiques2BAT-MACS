from __future__ import annotations

import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
CALCUL = DOCS / "calcul"
PRACTICA = CALCUL / "per-practicar"
CALCUL_SOURCES = ROOT / "sources" / "calcul"
GENERATED_SOURCES = ROOT / "sources" / "generated"


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8").replace("\r\n", "\n")


def body_after_separator(path: Path) -> str:
    text = read(path)
    parts = re.split(r"\n---\n", text, maxsplit=1)
    if len(parts) != 2:
        raise ValueError(f"No s'ha trobat el separador de contingut a {path}")
    return parts[1].strip()


def fix_relative_assets(text: str) -> str:
    return text.replace("](../img/", "](../../img/")


def demote_headings(text: str) -> str:
    lines = []
    for line in text.splitlines():
        match = re.match(r"^(#{2,5})(\s+.*)$", line)
        if match:
            line = f"{match.group(1)}#{match.group(2)}"
        lines.append(line)
    return "\n".join(lines)


def exercise_marker(line: str) -> tuple[str, str] | None:
    bold = re.match(r"^\*\*((?:[1-3]\.\d+|PAU\.C\.\d+)\.)(?:\s+([^*]+?))?\*\*(.*)$", line)
    if bold:
        number = bold.group(1).rstrip(".")
        title = (bold.group(2) or "").strip()
        remainder = bold.group(3).strip()
        label = f"{number}. {title}".strip()
        return label, remainder

    html = re.match(
        r'^<p class="exercise-result-lead"><strong>((?:[1-3]\.\d+)\.)</strong>(.*?)</p>$',
        line,
    )
    if html:
        return html.group(1).rstrip("."), html.group(2).strip()

    return None


def statement_blocks(path: Path) -> dict[str, list[str]]:
    lines = body_after_separator(path).splitlines()
    statements: dict[str, list[str]] = {}
    current_number: str | None = None
    current_body: list[str] = []

    def flush() -> None:
        nonlocal current_number, current_body
        if current_number is None:
            return
        while current_body and not current_body[0].strip():
            current_body.pop(0)
        while current_body and not current_body[-1].strip():
            current_body.pop()
        statements[current_number] = current_body
        current_number = None
        current_body = []

    for line in lines:
        marker = exercise_marker(line)
        if marker:
            flush()
            label, remainder = marker
            number_match = re.match(r"^(PAU\.C\.\d+|[1-3]\.\d+)", label)
            if number_match is None:
                raise ValueError(f"No s'ha pogut identificar l'exercici: {line}")
            current_number = number_match.group(1)
            title = label[len(current_number) :].lstrip(". ")
            if title:
                current_body.append(f"**{title}**")
                current_body.append("")
            if remainder:
                current_body.append(remainder)
            continue

        if line.startswith("##"):
            flush()
            continue

        if re.match(r'^!!! (?:info|note) "(?:Preparació|Recursos)', line):
            flush()
            continue

        if current_number is not None:
            current_body.append(line)

    flush()
    return statements


def developed_solution_blocks(path: Path) -> dict[str, list[str]]:
    lines = read(path).splitlines()
    solutions: dict[str, list[str]] = {}
    current_number: str | None = None
    current_body: list[str] = []

    def flush() -> None:
        nonlocal current_number, current_body
        if current_number is None:
            return
        while current_body and not current_body[0].strip():
            current_body.pop(0)
        while current_body and not current_body[-1].strip():
            current_body.pop()
        solutions[current_number] = current_body
        current_number = None
        current_body = []

    for line in lines:
        marker = exercise_marker(line)
        if marker:
            flush()
            label, remainder = marker
            number_match = re.match(r"^(PAU\.C\.\d+|[1-3]\.\d+)", label)
            if number_match is None:
                raise ValueError(f"No s'ha pogut identificar la solució desenvolupada: {line}")
            current_number = number_match.group(1)
            if remainder:
                current_body.append(remainder)
            continue
        if current_number is not None:
            current_body.append(line)

    flush()
    return solutions


def figure_blocks(lines: list[str]) -> list[list[str]]:
    """Extreu els blocs <figure> d'una solució breu conservant-ne el Markdown."""
    figures: list[list[str]] = []
    current: list[str] | None = None

    for line in lines:
        if current is None:
            if re.match(r"^\s*<figure\b", line):
                current = [line]
            continue

        current.append(line)
        if re.match(r"^\s*</figure>\s*$", line):
            figures.append(current)
            current = None

    if current is not None:
        raise ValueError("S'ha trobat un bloc <figure> sense etiqueta de tancament")

    return figures


def solution_details(
    path: Path,
    statements: dict[str, list[str]],
    developed: dict[str, list[str]],
    *,
    pau: bool = False,
) -> str:
    lines = read(path).splitlines()
    output: list[str] = []
    current_label: str | None = None
    current_body: list[str] = []

    def flush() -> None:
        nonlocal current_label, current_body
        if current_label is None:
            return
        while current_body and not current_body[0].strip():
            current_body.pop(0)
        while current_body and not current_body[-1].strip():
            current_body.pop()
        number_match = re.match(r"^(PAU\.C\.\d+|[1-3]\.\d+)", current_label)
        if number_match is None:
            raise ValueError(f"No s'ha pogut identificar la solució: {current_label}")
        number = number_match.group(1)
        if number not in statements:
            raise ValueError(f"Falta l'enunciat de {number}")
        if number.startswith("PAU.C."):
            summary = f"Mostra la solució pas a pas del problema {number}"
        else:
            summary = f"Mostra la solució pas a pas de l'exercici {number}"
        output.append(f"**{number}.**")
        output.extend(
            line
            for line in statements[number]
        )
        output.append("")
        output.append(f'??? example "{summary}"')
        output.append("    **Resolució pas a pas**")
        output.append("")
        solution_body = list(developed.get(number, current_body))

        # Les solucions desenvolupades substitueixen el text breu, però les
        # figures de resultat s'han de conservar i aparèixer sempre al final.
        solution_text = "\n".join(solution_body)
        for figure in figure_blocks(current_body):
            figure_text = "\n".join(figure)
            image = re.search(r"!\[[^\]]*\]\(([^)]+)\)", figure_text)
            image_path = image.group(1).split("?", maxsplit=1)[0] if image else ""
            if figure_text in solution_text or (image_path and image_path in solution_text):
                continue
            if solution_body and solution_body[-1].strip():
                solution_body.append("")
            solution_body.extend(figure)
            solution_text = "\n".join(solution_body)

        if solution_body:
            output.extend(f"    {line}" if line else "" for line in solution_body)
        else:
            output.append("    Consulta el resultat i comprova el procediment escrit al quadern.")
        output.append("")
        output.append("---")
        output.append("")
        current_label = None
        current_body = []

    content_started = False
    for line in lines:
        if not content_started:
            if line.startswith("## "):
                content_started = True
            else:
                continue

        marker = exercise_marker(line)
        if marker:
            flush()
            current_label, remainder = marker
            if remainder:
                current_body.append(remainder)
            continue

        if line.startswith("##"):
            flush()
            if pau:
                line = f"#{line}"
            output.append(line)
            output.append("")
            continue

        if current_label is not None:
            current_body.append(line)
        elif line.strip():
            output.append(line)

    flush()
    return fix_relative_assets("\n".join(output).strip())


def generate_pdf_collection_page() -> str:
    exercises = body_after_separator(CALCUL_SOURCES / "exercicis.md")
    pau = demote_headings(body_after_separator(CALCUL_SOURCES / "problemes-pau.md"))
    return f"""# Recull d'enunciats de càlcul {{.pdf-exercise-collection}}

---

{exercises}

<div class="pdf-page-break"></div>

---

## Problemes PAU

Els problemes següents combinen diversos continguts. S'indica si provenen d'una convocatòria real, si estan adaptats o si són d'entrenament de tipus PAU.

{pau}
"""


def trailing_resources(path: Path) -> str:
    text = read(path)
    match = re.search(r'^!!! (?:info|note) "Recursos per continuar practicant"', text, re.MULTILINE)
    if match is None:
        return ""
    tail = text[match.end() :]
    return f'!!! note "Recursos per continuar practicant"{tail}'.strip()


WEB = "https://albertcid-pa.github.io/Matematiques2BAT-MACS/"


def ai_practice_block(
    block: str,
    pages: tuple[str, str],
    topics: list[tuple[str, str]],
    check: str = "amb les eines del [Laboratori de mates](../eines/index.md)",
) -> str:
    """Requadre final amb un prompt d'IA per a cada tipus d'exercici i un per a problemes tipus PAU.

    Els blocs del final d'`exercicis_algebra.md` i d'`exercicis_probabilitat.md` s'han generat amb aquesta funció:
    si canvies el text, actualitza'ls-hi. `check` diu com es poden comprovar els resultats.
    """
    intro = (
        "Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat "
        f"a Catalunya. Llegeix els apunts i els exercicis del bloc {block} d'aquest web: "
        f"{WEB}{pages[0]} i {WEB}{pages[1]}. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut."
    )
    style = "Fes servir la notació dels apunts i escriu en català, amb coma decimal."
    help_ = (
        "Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució "
        "completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat."
    )
    prompts = [
        (
            title,
            f"{intro} Vull practicar {what}. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els "
            f"del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. "
            f"{style} Proposa una sola pregunta cada vegada i espera el meu procediment. {help_}",
        )
        for title, what in topics
    ]
    prompts.append(
        (
            "Problema tipus PAU",
            f"{intro} Vull practicar problemes tipus PAU d'aquest bloc. Crea un problema nou, contextualitzat i "
            "amb diversos apartats, de l'estil dels de l'apartat «Problemes PAU» del web, amb dades diferents, "
            f"sense copiar-los i sense continguts que no apareguin als apunts. Indica la puntuació de cada apartat. "
            f"{style} Presenta l'enunciat sencer i, després, ves apartat per apartat: espera el meu procediment "
            f"de cada apartat abans de passar al següent. {help_}",
        )
    )
    parts = [
        '!!! tip "Genera exercicis nous amb una IA"',
        "",
        "    Tria què vols practicar, obre el desplegable i copia les instruccions amb el botó de la dreta. "
        "Enganxa-les a l'assistent d'IA que facis servir (ChatGPT, Gemini, Copilot, Claude...): et proposarà "
        "exercicis nous a partir dels apunts del web i et guiarà pas a pas, sense donar-te la solució de seguida.",
    ]
    for title, prompt in prompts:
        parts += ["", f'    ??? note "{title}"', "", "        ```text", f"        {prompt}", "        ```"]
    parts += [
        "",
        f"    La IA es pot equivocar. Comprova els resultats {check} i, si tens dubtes, pregunta-ho a classe.",
    ]
    return "\n".join(parts)


AI_PRACTICE = ai_practice_block(
    "de càlcul",
    ("calcul/", "calcul/per-practicar/exercicis_calcul/"),
    [
        ("Límits i continuïtat", "exercicis de límits i continuïtat"),
        ("Derivades", "exercicis de càlcul de derivades"),
        ("Interpretació de la derivada", "exercicis d'interpretació de la derivada en un context"),
        (
            "Derivabilitat i càlcul de coeficients",
            "exercicis de continuïtat i derivabilitat de funcions a trossos, inclosos els que demanen calcular coeficients",
        ),
        ("Creixement i extrems", "exercicis de creixement, decreixement i extrems"),
        ("Representació de funcions", "exercicis d'estudi i representació de funcions"),
        (
            "Optimització",
            "problemes d'optimització contextualitzats. No em donis la funció que cal optimitzar si es pot deduir "
            "de l'enunciat: espera que defineixi la variable, construeixi la funció i n'indiqui el domini",
        ),
    ],
)


def generate_solution_page() -> str:
    exercise_statements = statement_blocks(CALCUL_SOURCES / "exercicis.md")
    pau_statements = statement_blocks(CALCUL_SOURCES / "problemes-pau.md")
    developed = developed_solution_blocks(CALCUL_SOURCES / "solucions-pas-a-pas.md")
    exercise_solutions = solution_details(
        CALCUL_SOURCES / "resultats-exercicis.md",
        exercise_statements,
        developed,
    )
    pau_solutions = solution_details(
        CALCUL_SOURCES / "resultats-problemes-pau.md",
        pau_statements,
        developed,
        pau=True,
    )
    continuation_resources = trailing_resources(CALCUL_SOURCES / "problemes-pau.md")
    return f"""# Exercicis i problemes {{.pdf-exercise-collection}}

En aquesta pàgina tens tots els enunciats dels temes 1, 2 i 3 de càlcul i els problemes PAU. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

<div class="practice-actions" markdown="1">

[**Descarrega els enunciats en PDF**](../../assets/exercicis/recull_enunciats_calcul.pdf?v=14){{ target="_blank" rel="noopener" }} · [edició en lletra gran](../../assets/exercicis/recull_enunciats_calcul_lletra_gran.pdf?v=7){{ target="_blank" rel="noopener" }}

</div>

!!! tip "Com treballar"

    Els enunciats són visibles i les solucions estan tancades inicialment. En una prova, escriu els càlculs i les justificacions: el resultat final, tot sol, pot no ser suficient.

{exercise_solutions}

## Problemes PAU

{pau_solutions}

{AI_PRACTICE}

{continuation_resources}
"""


def main() -> None:
    PRACTICA.mkdir(parents=True, exist_ok=True)
    GENERATED_SOURCES.mkdir(parents=True, exist_ok=True)
    (PRACTICA / "exercicis_calcul.md").write_text(generate_solution_page(), encoding="utf-8", newline="\n")
    (GENERATED_SOURCES / "recull-enunciats-calcul.md").write_text(
        generate_pdf_collection_page(),
        encoding="utf-8",
        newline="\n",
    )


if __name__ == "__main__":
    main()
