"""Genera el recull d'enunciats de probabilitat i estadística en PDF (edició ordinària i en lletra gran).

Font: docs/probabilitat-estadistica/per-practicar/exercicis_probabilitat.md, la pàgina de pràctica amb
enunciats i solucions desplegables. Segueix el mateix procediment que el recull d'àlgebra lineal i en
reutilitza les funcions: consulta scripts/genera_pdf_recull_algebra.py. La còpia només amb els enunciats és
sources/generated/recull-enunciats-probabilitat.md; els enllaços a altres pàgines del web hi són absoluts,
perquè funcionin des del PDF. La portada és sources/llibre/portada_recull_probabilitat.tex.

Ús, des de l'arrel del repositori:

    .venv\\Scripts\\python.exe scripts\\genera_pdf_recull_probabilitat.py               # les dues edicions
    .venv\\Scripts\\python.exe scripts\\genera_pdf_recull_probabilitat.py --ordinari    # només l'ordinària
    .venv\\Scripts\\python.exe scripts\\genera_pdf_recull_probabilitat.py --lletra-gran # només la de lletra gran
    .venv\\Scripts\\python.exe scripts\\genera_pdf_recull_probabilitat.py --nomes-md    # només el Markdown d'enunciats

Resultat: output/pdf/recull_enunciats_probabilitat[_lletra_gran].pdf i les còpies publicables a
docs/assets/exercicis/. En publicar, puja el ?v=n dels enllaços de l'inici de la pàgina d'exercicis.
"""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import genera_pdf_recull_algebra as base  # noqa: E402

BLOC = "probabilitat-estadistica"
WEB = f"https://albertcid-pa.github.io/Matematiques2BAT-MACS/{BLOC}/"
FONT = ROOT / "docs" / BLOC / "per-practicar" / "exercicis_probabilitat.md"
RECULL_MD = ROOT / "sources" / "generated" / "recull-enunciats-probabilitat.md"
PORTADA = ROOT / "sources" / "llibre" / "portada_recull_probabilitat.tex"

TITOL = "# Recull d'enunciats de probabilitat i estadística {.pdf-exercise-collection}"
EXERCICI = re.compile(r"^\*\*(?:\d+\.\d+|PAU\.PE\.\d+)\.\*\*")
ENLLAC = re.compile(r"(?<!!)(\[[^\]]*\]\()\.\./([\w/-]+)\.md(#[\w-]+)?\)")

# Una fórmula curta amb el signe de puntuació que la segueix, o l'últim tros d'una de llarga, no es parteixen.
FORMULA_I_SIGNE = re.compile(r"(?<![$\\])\$([^$\n]+)\$([.,;:?»)]+)")
FORMULA_CURTA = 30

# A més de les regles del recull d'àlgebra: no separar l'enunciat d'un exercici del primer apartat, de la taula
# o de la figura, ni el títol d'un tema de la nota que el segueix; i ajustar la ela geminada, que amb Latin Modern
# queda massa oberta, i la icona dels requadres.
ESTIL = base.ESTIL + """
<style>
@media print {
  body:has(.pdf-exercise-collection) .md-typeset .recull-exercici { height: 0; margin: 0; }
  body:has(.pdf-exercise-collection) .md-typeset .recull-exercici + p:not(:has(+ .recull-exercici)),
  body:has(.pdf-exercise-collection) .md-typeset .lg-exercici + p:not(:has(+ .lg-exercici)),
  body:has(.pdf-exercise-collection) .md-typeset h2 + p,
  body:has(.pdf-exercise-collection) .md-typeset h2 + .recull-exercici,
  body:has(.pdf-exercise-collection) .md-typeset h3 + .recull-exercici,
  body:has(.pdf-exercise-collection) .md-typeset p:has(+ figure),
  body:has(.pdf-exercise-collection) .md-typeset p:has(+ .md-typeset__scrollwrap) { break-after: avoid; }
  body:has(.pdf-exercise-collection) .md-typeset .junts { white-space: nowrap; }
  body:has(.pdf-exercise-collection):not(:has(.pdf-lletra-gran)) .md-typeset .geminada { margin: 0 -0.1em; }
  body:has(.pdf-exercise-collection) .md-typeset .admonition-title { padding-bottom: 0.35rem; }
}
</style>
"""

EDICIONS = {
    "ordinari": {
        "fitxer": "recull_enunciats_probabilitat.pdf",
        "pagina": "__pdf-recull-enunciats",
        "port": 8772,
        "munta": [],
    },
    "lletra-gran": {
        "fitxer": "recull_enunciats_probabilitat_lletra_gran.pdf",
        "pagina": "__pdf-recull-lletra-gran",
        "port": 8773,
        "munta": ["--edicio", "Edició en lletra gran", "--index-gran"],
    },
}


def pagina_recull(text: str | None = None) -> str:
    """El Markdown del recull: els enunciats de la pàgina de pràctica, sense solucions."""
    text = FONT.read_text(encoding="utf-8") if text is None else text
    cos = base.pagina_recull(text).replace(base.TITOL, TITOL, 1)
    return ENLLAC.sub(lambda m: f"{m[1]}{WEB}{m[2]}/{m[3] or ''})", cos)


def junta_signe(m: re.Match) -> str:
    formula, signe = m[1], m[2]
    inici = ""
    if len(formula) > FORMULA_CURTA:
        tall = max(formula.rfind("="), formula.rfind(r"\approx"))
        if tall <= 0 or formula[:tall].count("{") != formula[:tall].count("}"):
            return m[0]
        inici, formula = f"${formula[:tall]}$", "{}" + formula[tall:]
    return f'{inici}<span class="junts">${formula}${signe}</span>'


def pagina_impresa(text: str, edicio: str) -> str:
    """La pàgina temporal que s'imprimeix: el recull amb les marques que fan servir els estils."""
    marca = "recull-exercici"
    estil = ESTIL
    if edicio == "lletra-gran":
        from genera_pdf_recull_calcul_lletra_gran import STYLE

        marca = "lg-exercici"
        estil += STYLE
        text = text.replace(TITOL, TITOL.replace("}", " .pdf-lletra-gran}"), 1)
    linies = []
    for linia in text.splitlines():
        if EXERCICI.match(linia):
            linies += [f'<div class="{marca}"></div>', ""]
        if not linia.lstrip().startswith(("|", "$$", "#", "<", "!")):
            linia = FORMULA_I_SIGNE.sub(junta_signe, linia)
            linia = linia.replace("l·l", 'l<span class="geminada">·</span>l')
        linies.append(linia)
    return estil + "\n" + "\n".join(linies) + "\n"


def munta(origen: Path, desti: Path, extra: list[str]) -> None:
    import munta_recull_pdf

    munta_recull_pdf.COVER_SOURCE = PORTADA
    argv = sys.argv
    sys.argv = [
        "munta_recull_pdf.py", str(origen), str(desti), "--md", str(RECULL_MD),
        "--titol", "Recull d'enunciats de probabilitat i estadística",
        "--tema", "Exercicis dels temes 6, 7 i 8 i problemes PAU de probabilitat i estadística",
        "--peu", "Matemàtiques Aplicades a les Ciències Socials II · Enunciats de probabilitat i estadística",
        *extra,
    ]
    try:
        munta_recull_pdf.main()
    finally:
        sys.argv = argv


def genera(edicio: str) -> None:
    conf = EDICIONS[edicio]
    text = RECULL_MD.read_text(encoding="utf-8")
    pagina = FONT.parent / f"{conf['pagina']}.md"
    pagina.write_text(pagina_impresa(text, edicio), encoding="utf-8", newline="\n")
    servidor = None
    tmp = Path(tempfile.mkdtemp(prefix="recull-probabilitat-"))
    try:
        base.executa(base.ZENSICAL, "build", "--clean")
        servidor = subprocess.Popen(
            [str(base.PYTHON), "-m", "http.server", str(conf["port"]), "--bind", "127.0.0.1"],
            cwd=ROOT / "site", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        url = f"http://127.0.0.1:{conf['port']}/{BLOC}/per-practicar/{conf['pagina']}/"
        base.espera(url)
        cru = tmp / "cru.pdf"
        subprocess.run(
            [
                str(base.EDGE), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                "--run-all-compositor-stages-before-draw", "--generate-pdf-document-outline",
                "--virtual-time-budget=8000", f"--user-data-dir={tmp / 'edge-profile'}",
                f"--print-to-pdf={cru}", url,
            ],
            cwd=ROOT,
        )
        for _ in range(150):
            if cru.exists():
                break
            time.sleep(0.2)
        if not cru.exists():
            raise SystemExit("Edge no ha generat el PDF.")
        base.OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
        sortida = base.OUTPUT_DIR / conf["fitxer"]
        munta(cru, sortida, conf["munta"])
        base.WEB_DIR.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(sortida, base.WEB_DIR / conf["fitxer"])
        print(f"PDF generat: {sortida.relative_to(ROOT)}")
        print(f"Còpia publicable: {(base.WEB_DIR / conf['fitxer']).relative_to(ROOT)}")
    finally:
        if servidor:
            servidor.terminate()
        pagina.unlink(missing_ok=True)
        shutil.rmtree(tmp, ignore_errors=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    grup = parser.add_mutually_exclusive_group()
    grup.add_argument("--ordinari", action="store_true", help="només l'edició ordinària")
    grup.add_argument("--lletra-gran", action="store_true", help="només l'edició en lletra gran")
    grup.add_argument("--nomes-md", action="store_true", help="només el Markdown d'enunciats")
    args = parser.parse_args()

    RECULL_MD.write_text(pagina_recull(), encoding="utf-8", newline="\n")
    print(f"Enunciats: {RECULL_MD.relative_to(ROOT)}")
    if args.nomes_md:
        return
    for tool in (base.PYTHON, base.ZENSICAL, base.EDGE):
        if not tool.exists():
            raise SystemExit(f"No s'ha trobat {tool}")
    edicions = ["ordinari"] if args.ordinari else ["lletra-gran"] if args.lletra_gran else ["ordinari", "lletra-gran"]
    try:
        for edicio in edicions:
            genera(edicio)
    finally:
        base.executa(base.ZENSICAL, "build", "--clean")


if __name__ == "__main__":
    main()
