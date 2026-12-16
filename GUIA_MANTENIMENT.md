# Guia de manteniment

Aquesta guia descriu el funcionament verificable del repositori. Els criteris docents i de treball són a [AGENTS.md](AGENTS.md); els pendents i la darrera comprovació són a [ESTAT_PROJECTE.md](ESTAT_PROJECTE.md).

## Fonts i fitxers generats

| Element | Font que cal editar | Resultat o procediment |
|:--|:--|:--|
| Apunts dels temes 1–8 | Markdown de cada tema dins de `docs/` | Web i PDF del tema corresponent. |
| Pràctica de càlcul | `sources/calcul/` | `scripts/genera_pagines_practica.py` genera `docs/calcul/per-practicar/exercicis_calcul.md` i `sources/generated/recull-enunciats-calcul.md`. |
| Textos fixos i enllaç al PDF de la pràctica de càlcul | `scripts/genera_pagines_practica.py` | Cal regenerar la pàgina després de canviar-los. La versió `?v=n` està escrita al generador. |
| Requadre «Genera exercicis nous amb una IA» | Funció `ai_practice_block` de `scripts/genera_pagines_practica.py` | Genera el bloc de la pràctica de càlcul. Els d'`exercicis_algebra.md` i d'`exercicis_probabilitat.md` es van generar amb la mateixa funció i s'hi van enganxar: si canvia el text comú, actualitza'ls tots tres. El de probabilitat remet a la calculadora i a la taula de la normal mentre les eines del bloc siguin en construcció. |
| Pràctica d'àlgebra lineal | `docs/algebra-lineal/per-practicar/exercicis_algebra.md` | Edició directa (enunciats i solucions). `scripts/genera_pdf_recull_algebra.py` en treu els enunciats a `sources/generated/recull-enunciats-algebra.md` i genera els PDF del recull. Els enllaços al PDF, amb `?v=n`, són a l'inici de la mateixa pàgina. |
| Pràctica de probabilitat i estadística | `docs/probabilitat-estadistica/per-practicar/exercicis_probabilitat.md` | Edició directa (enunciats, solucions i problemes PAU). `scripts/genera_pdf_recull_probabilitat.py` en treu els enunciats a `sources/generated/recull-enunciats-probabilitat.md` i genera els PDF del recull. Els enllaços al PDF, amb `?v=n`, són a l'inici de la mateixa pàgina. |
| Figures | `.tex` dins de `figures/tikz/` | SVG a la mateixa ruta relativa dins de `docs/img/`; consulta [GUIA_GRAFIQUES.md](GUIA_GRAFIQUES.md). |
| Navegació i configuració | `zensical.toml` | Menús, tema, extensions i càrrega dels recursos. |
| Estils comuns i impressió | `docs/stylesheets/extra.css` | Estils de pantalla i del recull d'exercicis en PDF. Els PDF de teoria fan servir `sources/llibre/apunts.sty`. |
| Eines interactives | `docs/javascripts/` i pàgines de `docs/calcul/eines/`, `docs/algebra-lineal/eines/` o `docs/probabilitat-estadistica/eines/` | Revisa també els carregadors i la inclusió dels scripts quan modifiquis una eina. `function-analyzer-loader.js` carrega MathLive des del CDN de jsDelivr; sense MathLive, les eines tornen al camp de text. |

Els resultats de `sources/generated/` i els recursos publicables estan versionats; `site/`, `tmp/`, `output/`, `.venv/` i `materials/` estan ignorats per Git.

### Fonts de la pràctica de càlcul

| Fitxer de `sources/calcul/` | Funció |
|:--|:--|
| `exercicis.md` | Enunciats dels temes 1, 2 i 3. |
| `problemes-pau.md` | Enunciats PAU i recursos per continuar practicant. |
| `resultats-exercicis.md` | Resultats breus i figures de les solucions dels exercicis. |
| `resultats-problemes-pau.md` | Resultats breus i figures de les solucions PAU. |
| `solucions-pas-a-pas.md` | Desenvolupament de les solucions. |

Mantén coordinats els identificadors dels enunciats i les solucions. No canviïs els separadors ni els marcadors que utilitza el generador sense revisar-ne el codi. Comprova el procediment i el resultat matemàtic de totes les solucions afectades.

## Entorn local

Executa les comandes des de l'arrel del repositori, en PowerShell. Comprova les rutes i les dependències abans d'executar els scripts: no pressuposis que les rutes locals de Python o Edge seran vàlides en un altre entorn. Fes servir sempre el Python de `.venv`; l'ordre genèrica `python` pot ser el redirector de Microsoft Store (`WindowsApps`).

Estat comprovat a `C:\Users\acid8\Documents\ClaudeGPT\Apunts 2n BAT`:

| Element | Ruta | Estat |
|:--|:--|:--|
| Entorn `.venv` | `.venv\Scripts\python.exe` (Python 3.14.7) i `.venv\Scripts\zensical.exe` | Recreat a la carpeta actual. Conté Zensical 0.1.0 (la mateixa versió fixada a `.github/workflows/docs.yml`; si s'actualitza, canvia-la als dos llocs i a l'ordre de recreació de sota), `pypdf` i `reportlab`. Els scripts de PDF l'utilitzen tant per a Zensical com per a Python. |
| Python base | `C:\Users\acid8\AppData\Local\Python\pythoncore-3.14-64\python.exe` | Serveix per recrear `.venv`. |
| Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | Existeix. |
| MiKTeX i Git | pdfLaTeX, XeLaTeX, latexmk i `pdftoppm`; Git | Disponibles. |
| Manim (opcional) | `.venv`, mòdul `manim` (Manim Community 0.22.1) | Per a possibles animacions; cap script ni pàgina del web no l'utilitza. Usa el `latex` i el `dvisvgm` de MiKTeX i el FFmpeg de PyAV. Renderitza des de `tmp\` (`-m manim -ql fitxer.py Escena`), perquè crea una carpeta `media\`. |

Els llançadors `.exe` de `.venv`, com `zensical.exe`, porten escrita la ruta absoluta de la carpeta on es va crear l'entorn. Si el projecte es mou, deixen de funcionar sense cap missatge (codi de sortida 1). Mentrestant, `& ".\.venv\Scripts\python.exe" -m zensical ...` continua funcionant; la solució és recrear l'entorn (afegeix `manim` a la instal·lació si cal):

```powershell
Move-Item .venv tmp\venv-antic
& "C:\Users\acid8\AppData\Local\Python\pythoncore-3.14-64\python.exe" -m venv .venv
& ".\.venv\Scripts\python.exe" -m pip install zensical==0.1.0 pypdf reportlab
& ".\.venv\Scripts\zensical.exe" build --clean
```

Quan la compilació hagi passat, es pot esborrar `tmp\venv-antic`.

PowerShell és Windows PowerShell 5.1, i això té dues conseqüències:

- Llegeix com a ANSI els `.ps1` UTF-8 sense BOM. Els scripts amb text accentuat es desen en UTF-8 **amb BOM**; altrament, el peu de pàgina dels PDF surt amb caràcters malmesos («MatemÃ tiques»).
- Zensical escriu `No issues found` per stderr, que pot aparèixer com un `NativeCommandError` vermell; el que compta és el codi de sortida 0. No redirigeixis la sortida d'un script amb `2>&1`: amb `$ErrorActionPreference = "Stop"`, aquest missatge aturaria el script.

Els generadors de Markdown només utilitzen la biblioteca estàndard de Python. `scripts/afegeix_peu_pdf.py` necessita `pypdf` i `reportlab` en el Python que executen els scripts. El recull d'enunciats de càlcul es crea amb Edge en mode sense interfície, a partir del web compilat; els PDF de teoria, amb XeLaTeX. Les figures necessiten `latex` i `dvisvgm`, amb TikZ i PGFPlots instal·lats.

## Generació de la pràctica de càlcul

Després d'editar les fonts o el generador:

```powershell
& ".\.venv\Scripts\python.exe" ".\scripts\genera_pagines_practica.py"
```

El script de PDF del recull també l'executa. Revisa el diff de la pàgina i del recull generats. L'execució sobreescriu els dos resultats; comprova abans si contenen canvis locals que cal conservar a les fonts.

## Generació dels PDF

| PDF | Fonts del contingut | Script | Destinació publicable |
|:--|:--|:--|:--|
| Enunciats de càlcul | Enunciats de `sources/calcul/` i portada `sources/llibre/portada_recull_calcul.tex` | `scripts/genera_pdf_recull_calcul.ps1` | `docs/assets/exercicis/recull_enunciats_calcul.pdf` |
| Enunciats de càlcul en lletra gran | Les mateixes | `scripts/genera_pdf_recull_calcul_lletra_gran.py` | `docs/assets/exercicis/recull_enunciats_calcul_lletra_gran.pdf` |
| Enunciats d'àlgebra lineal (ordinari i en lletra gran) | Enunciats de `exercicis_algebra.md` i portada `sources/llibre/portada_recull_algebra.tex` | `scripts/genera_pdf_recull_algebra.py` | `docs/assets/exercicis/recull_enunciats_algebra.pdf` i `recull_enunciats_algebra_lletra_gran.pdf` |
| Enunciats de probabilitat i estadística (ordinari i en lletra gran) | Enunciats d'`exercicis_probabilitat.md` i portada `sources/llibre/portada_recull_probabilitat.tex` | `scripts/genera_pdf_recull_probabilitat.py` | `docs/assets/exercicis/recull_enunciats_probabilitat.pdf` i `recull_enunciats_probabilitat_lletra_gran.pdf` |
| Tema 1 | `01_limits.md` i `02_derivades.md` de `docs/calcul/repas-limits-derivades/` | `scripts/genera_pdf_tema.py 1` | `docs/assets/apunts/tema_1_repas_limits_derivades.pdf` |
| Tema 2 | Les tres pàgines de contingut de `docs/calcul/representacio-funcions/` | `scripts/genera_pdf_tema.py 2` | `docs/assets/apunts/tema_2_representacio_funcions.pdf` |
| Tema 3 | La pàgina de contingut de `docs/calcul/optimitzacio/` | `scripts/genera_pdf_tema.py 3` | `docs/assets/apunts/tema_3_optimitzacio.pdf` |
| Tema 4 | Les tres pàgines de contingut de `docs/algebra-lineal/sistemes-gauss/` | `scripts/genera_pdf_tema.py 4` | `docs/assets/apunts/tema_4_sistemes_metode_gauss.pdf` |
| Tema 5 | Les cinc pàgines de contingut de `docs/algebra-lineal/matrius/` | `scripts/genera_pdf_tema.py 5` | `docs/assets/apunts/tema_5_matrius.pdf` |
| Tema 6 | Les sis pàgines de contingut de `docs/probabilitat-estadistica/probabilitat/` | `scripts/genera_pdf_tema.py 6` | `docs/assets/apunts/tema_6_probabilitat_teorema_bayes.pdf` |
| Tema 7 | Les set pàgines de contingut de `docs/probabilitat-estadistica/distribucions/` | `scripts/genera_pdf_tema.py 7` | `docs/assets/apunts/tema_7_distribucions_probabilitat.pdf` |
| Tema 8 | Les sis pàgines de contingut de `docs/probabilitat-estadistica/inferencia/` | `scripts/genera_pdf_tema.py 8` | `docs/assets/apunts/tema_8_inferencia_estadistica.pdf` |

### PDF de teoria dels temes

`scripts/genera_pdf_tema.py` llegeix els temes del menú de `zensical.toml`: és tema qualsevol entrada que comenci per un número, com «6. Probabilitat i teorema de Bayes». Pren el títol i la introducció de l'`index.md` i les pàgines de l'entrada, ho converteix a LaTeX amb l'estil de `sources/llibre/apunts.sty` i compila amb XeLaTeX. Necessita MiKTeX amb les lletres TeX Gyre; per als fulls de revisió, també `pypdf` i `pdftoppm`.

```powershell
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_tema.py --llista      # temes detectats i estat
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_tema.py 2             # PDF de revisió a tmp\llibre\pdf\
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_tema.py 2 --publica   # també a docs\assets\apunts\ i output\pdf\, i puja el ?v=n
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_tema.py --tots        # tots els temes amb contingut
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_tema.py 1 3 4 --nomes-tex   # només la conversió, sense compilar
```

- **Tema nou:** n'hi ha prou que surti al menú de `zensical.toml` amb el seu número i que hagi perdut l'avís `"En preparació"`. Pot tenir diverses pàgines o una de sola. El nom del PDF surt de l'enllaç de l'índex; si encara no n'hi ha, es deriva del títol i, en publicar, l'script indica el text de l'enllaç que cal afegir.
- **Revisió:** cada execució deixa a `tmp/llibre/revisio/tema-N/` uns fulls amb totes les pàgines. L'script també avisa de les taules reduïdes per sota del 80 % i de possibles restes de Markdown, però això no substitueix la revisió visual.
- **Publicació:** `--publica` no fa commit ni `push`. Fes-los quan hagis revisat el resultat.
- Les figures es compilen des de `figures/tikz/` amb la lletra del llibre i es guarden a `tmp/llibre/figures/`. Només es recompilen les noves o modificades. Els SVG del web no intervenen.
- El generador treu els números escrits als títols del Markdown perquè LaTeX numera els apartats. Per això la numeració del PDF (2.2.1) no coincideix amb la del web.
- Si troba un bloc HTML o una imatge que no sap convertir, s'atura amb un missatge. Cal afegir-hi la conversió, no editar el LaTeX generat.
- Dins d'una cel·la de taula, `<br>` separa línies, també al PDF. Per evitar que KaTeX parteixi una fórmula d'una columna estreta després de l'igual, agrupa-la amb claus: `${I_2=\begin{pmatrix}…\end{pmatrix}}$`.

### Recull d'enunciats de càlcul

El script PowerShell crida el generador de Markdown corresponent; no cal executar-lo prèviament. Comparteix `site/` i recompila amb `--clean`:

```powershell
& ".\scripts\genera_pdf_recull_calcul.ps1"
```

Crea una pàgina temporal `__pdf-...md` dins de `docs/`, serveix `site/`, imprimeix amb Edge, i crida `scripts/munta_recull_pdf.py`. Aquest compila amb XeLaTeX la portada i l'índex (`sources/llibre/portada_recull_calcul.tex`, amb l'estil `apunts.sty` de les portades dels temes), els posa al davant, afegeix el peu de pàgina (numerat a partir de la primera pàgina d'exercicis) i els marcadors, i desa també una còpia amb el mateix nom a `output/pdf/`. Els títols de l'índex surten dels `##`–`####` del Markdown i les pàgines, de l'esquema que Edge genera amb `--generate-pdf-document-outline`; si no coincideixen en nombre, el muntador s'atura. En acabar elimina la pàgina temporal i torna a compilar.

**Edició en lletra gran:** `.venv\Scripts\python.exe scripts\genera_pdf_recull_calcul_lletra_gran.py` genera `output/pdf/recull_enunciats_calcul_lletra_gran.pdf` i la còpia publicable a `docs/assets/exercicis/`, amb el mateix contingut, portada i índex, però amb lletra sense serifa de 12 pt, interlineat 1,5, sense cursiva i amb els exercicis separats. L'enllaç discret de la pàgina d'exercicis és al generador `scripts/genera_pagines_practica.py`; puja-hi el `?v=n` quan canviï. Com el recull ordinari, elimina la pàgina temporal en acabar.

**Ports temporals dels reculls:** `8768` (càlcul), `8769` (càlcul en lletra gran), `8770` i `8771` (àlgebra), `8772` i `8773` (probabilitat i estadística). Comprova que estiguin disponibles; no aturis processos aliens per alliberar-los. Si una execució s'interromp, comprova si ha quedat una pàgina temporal `__pdf-...md` abans de fer la compilació final.

### Recull d'enunciats d'àlgebra lineal

```powershell
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_recull_algebra.py               # les dues edicions
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_recull_algebra.py --ordinari    # només l'ordinària
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_recull_algebra.py --lletra-gran # només la de lletra gran
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_recull_algebra.py --nomes-md    # només el Markdown d'enunciats
```

La pàgina de pràctica d'àlgebra no té fonts separades: l'script en treu els enunciats (sense els desplegables `??? example`, el requadre «Comprova-ho» que remet a una eina del web ni el bloc final de prompts d'IA; sí que hi conserva el requadre final de recursos, com el recull de càlcul) i els desa a `sources/generated/recull-enunciats-algebra.md`, amb un salt de pàgina abans dels problemes PAU. Després segueix el procediment del recull de càlcul: crea una pàgina temporal `__pdf-...md` dins de `docs/algebra-lineal/per-practicar/` (així els enllaços relatius no canvien), compila, serveix `site/`, imprimeix amb Edge i munta el PDF amb `scripts/munta_recull_pdf.py`, amb la portada `sources/llibre/portada_recull_algebra.tex`. L'edició en lletra gran fa servir l'estil de `genera_pdf_recull_calcul_lletra_gran.py`, escriu a mida completa les fraccions dels sistemes i de les matrius i no separa l'enunciat d'un exercici del primer apartat. Les pàgines temporals porten una regla d'impressió pròpia perquè un paràgraf no quedi separat de la fórmula, llista, taula o requadre que introdueix, ni el títol d'un PAU de la seva procedència. En acabar elimina les pàgines temporals i torna a compilar. Puja el `?v=n` dels dos enllaços de l'inici d'`exercicis_algebra.md` quan publiquis un PDF nou.

### Recull d'enunciats de probabilitat i estadística

```powershell
& ".\.venv\Scripts\python.exe" scripts\genera_pdf_recull_probabilitat.py               # les dues edicions
```

Admet les mateixes opcions que el d'àlgebra (`--ordinari`, `--lletra-gran` i `--nomes-md`) i en reutilitza les funcions: si canvies `genera_pdf_recull_algebra.py`, cal regenerar tots dos reculls. Treu els enunciats d'`exercicis_probabilitat.md`, els desa a `sources/generated/recull-enunciats-probabilitat.md` i munta els PDF amb la portada `sources/llibre/portada_recull_probabilitat.tex`. A més, converteix els enllaços a altres pàgines en adreces del web públic i, només a la pàgina temporal que s'imprimeix, marca els exercicis i les fórmules perquè l'enunciat no quedi separat del primer apartat ni una fórmula del signe de puntuació que la segueix. Puja el `?v=n` dels dos enllaços de l'inici d'`exercicis_probabilitat.md` quan publiquis un PDF nou.

### Després de regenerar un PDF

Els criteris de maquetació i de revisió visual són a «PDF» d'[AGENTS.md](AGENTS.md). Als reculls, reutilitza les regles d'impressió d'`extra.css` i les fonts locals de `docs/assets/fonts/latin-modern/`. A més:

- Si l'enllaç amb `?v=n` pertany a una pàgina generada, puja'l al generador i torna a generar la pàgina.
- Comprova que la còpia d'`output/pdf/` i la publicable corresponen a la mateixa generació.
- Un canvi que només toca solucions no canvia els reculls d'enunciats i no obliga a regenerar-los. Un canvi en una figura compartida pot afectar més d'un PDF: localitza'n totes les referències.

## Figures i memòria cau

La compilació i la revisió de figures són a [GUIA_GRAFIQUES.md](GUIA_GRAFIQUES.md). Si la figura surt en un PDF, regenera'l després.

Quan canviïs CSS o JavaScript amb una versió `?v=n` a `zensical.toml` o als carregadors, puja també aquesta versió per evitar recursos antics al navegador.

## Comprovació i publicació

```powershell
& ".\.venv\Scripts\zensical.exe" build --clean
git diff --check
& ".\.venv\Scripts\python.exe" scripts\comprova_sincronia.py
& ".\.venv\Scripts\python.exe" scripts\comprova_figures.py
```

La compilació ha d'acabar amb `No issues found` (vegeu «Entorn local» sobre stderr). Per revisar canvis del web:

```powershell
& ".\.venv\Scripts\zensical.exe" serve -a 127.0.0.1:8000
```

### Sincronia dels fitxers generats

`scripts/comprova_sincronia.py` compara els fitxers canviats amb `HEAD` i acaba amb codi 1 si troba algun d'aquests problemes:

| Comprovació | Avisa quan |
|:--|:--|
| Figures | Un `.tex` de `figures/tikz/` ha canviat i el seu SVG no. |
| `?v=n` | Un SVG o un PDF de `docs/` ha canviat i alguna referència conserva el número anterior. |
| Pràctica de càlcul | `exercicis_calcul.md` o `recull-enunciats-calcul.md` no coincideixen amb el que genera `sources/calcul/`. |
| PDF dels temes | Han canviat les pàgines del tema, el títol o la introducció de l'índex, les figures que hi surten, `apunts.sty` o `genera_pdf_tema.py`, i el PDF no. |
| Recull de càlcul | Han canviat els enunciats, les figures que hi surten o el seu script, i el PDF no. |
| Recull d'àlgebra | `recull-enunciats-algebra.md` no coincideix amb els enunciats d'`exercicis_algebra.md`, o han canviat aquest Markdown, el generador, la portada, el muntador o una figura que hi surt i els PDF no. |
| Recull de probabilitat i estadística | El mateix, amb `recull-enunciats-probabilitat.md` i `exercicis_probabilitat.md`. |

Amb `--staged` només comprova el que s'ha afegit amb `git add`; amb `--des origin/main`, tot el que encara no s'ha publicat. Treballa a partir dels fitxers canviats, de manera que no detecta un PDF que ja estigués desfasat en un commit anterior. Tampoc detecta els canvis d'`extra.css` que afecten la impressió del recull ni si el contingut d'un PDF regenerat és correcte: la revisió visual continua sent necessària.

### Comprovació automàtica en fer un commit

El hook versionat [`.githooks/pre-commit`](.githooks/pre-commit) executa `git diff --cached --check`, `scripts/comprova_sincronia.py --staged` i `scripts/comprova_figures.py` (numeració i referències de les figures, sobre els fitxers de la carpeta), i atura el commit si alguna comprovació falla. No compila el web: `build --clean` continua sent un pas manual. Si no troba l'entorn `.venv`, ho avisa i deixa fer el commit sense comprovar la sincronia.

S'activa una sola vegada per còpia del repositori (ja està activat a la carpeta de treball):

```powershell
git config core.hooksPath .githooks
```

`.gitattributes` obliga el hook a tenir finals de línia LF, perquè `sh` no l'executaria amb CRLF.

### Revisió i enviament

Executar `build --clean` amb el servidor engegat buida `site/` un moment i pot donar errors 404 temporals; si `site/` queda buida, torna a compilar. Els criteris de la revisió al navegador i del commit són a «Comprovació local» i «Git i publicació» d'[AGENTS.md](AGENTS.md).

El flux [`.github/workflows/docs.yml`](.github/workflows/docs.yml) instal·la Zensical, compila i publica a GitHub Pages. Si GitHub no troba l'artefacte acabat de pujar, el flux ho reintenta sol fins a dues vegades (després de 30 i de 90 segons). Si el tercer intent també falla, torna a executar el flux; si el reintent duplica l'artefacte `github-pages`, llança una execució nova amb `workflow_dispatch`.

Git i el `push` funcionen des de la carpeta de treball tant amb Claude Code com amb Codex. Si el `push` falla per autenticació, no canviïs credencials ni la configuració global: informa'n el professor perquè l'executi des d'un terminal propi. Si el remot ha avançat, integra'n abans els canvis.

## Manteniment del context

Actualitza aquesta guia quan canviïn les fonts, els generadors, les rutes o el desplegament. On va cada tipus d'informació és a «Què cal llegir» d'[AGENTS.md](AGENTS.md). No hi copiïs converses senceres ni dades personals d'alumnes.
