# Com editar les gràfiques

Les gràfiques matemàtiques del projecte tenen dos fitxers relacionats, i Git versiona tots dos:

- `figures/tikz/.../nom.tex`: codi font editable amb TikZ i PGFPlots;
- `docs/img/.../nom.svg`: resultat que mostra el navegador, a la mateixa ruta relativa.

LaTeX només s'executa a l'ordinador: GitHub Actions publica els SVG generats localment. Abans de publicar, comprova que cada `.tex` modificat ha generat el seu SVG actualitzat (ho fa també `comprova_sincronia.py`).

## Criteris

- Mantén una escala coherent, etiquetes llegibles i cap text a sobre de les corbes o de les acotacions.
- En figures geomètriques, dibuixa amb línia discontínua només les arestes realment ocultes.
- No facis servir `opacity` a TikZ: en passar per `dvisvgm`, la transparència s'encomana als elements dibuixats després i les corbes gairebé desapareixen. Fes servir colors opacs.
- No cal definir el fons: l'SVG conserva el fons transparent i el web el mostra sobre el fons de la pàgina.

## Colors i mode fosc

Cada figura té un sol SVG, dibuixat per al mode dia. En mode fosc, `docs/stylesheets/extra.css` l'adapta amb el filtre `invert(1) hue-rotate(180deg)`: el negre passa a clar i els colors conserven la tonalitat. Als PDF i en imprimir, la figura es manté en la versió de dia.

| Element | Color |
|:--|:--|
| Corba principal | `#3F51B5` |
| Segona corba o tram | `#2E9D5B`; per al text, `!80!black` perquè tingui prou contrast |
| Punts destacats, màxims, assímptotes en vermell | `#D32F2F` |
| Accent i guies | `#526CFE` |
| Tercer color, si cal | `#D97706` |
| Guies neutres | `#6B7280` |
| Eixos i marques | `black!55` |
| Quadrícula | `black!15` |

El gràfic de l'analitzador de funcions segueix el mateix criteri: `docs/javascripts/function-analyzer.js` dibuixa el canvas amb aquests colors, sense fons, i el mateix filtre l'adapta al mode fosc. No hi afegeixis colors específics per al mode fosc.

## Numeració i peu

Les figures es numeren amb el número del tema i el seu ordre d'aparició dins del tema:

- temes: **Figura 1.1**, **Figura 1.2**... **Figura 2.1**...
- problemes PAU: **Figura PAU.C.n** (càlcul), **Figura PAU.AL.n** (àlgebra lineal) i **Figura PAU.PE.n** (probabilitat i estadística).

La numeració és consecutiva i utilitza només nombres enters. Si una figura es divideix en diverses figures independents, cada una rep un número nou i es renumeren les posteriors; no s'hi afegeixen lletres com ara `2.13a`.

La numeració i el títol s'escriuen al peu de la figura dins del Markdown. El text **Figura n** enllaça amb el fitxer `.tex` corresponent del repositori. El nom del fitxer reflecteix el número (`fig_2_19_…` ↔ 2.19, `fig_pau_c_3_…` ↔ PAU.C.3).

## Compilació

### Automàtica amb VS Code

Obre la carpeta `Apunts 2n BAT` amb Visual Studio Code, edita el `.tex` i desa'l amb `Ctrl+S`. LaTeX Workshop executa la recepta **TikZ a SVG per al web**, que crida el mateix script que la compilació manual. Cada desada amb canvis torna a pujar el `?v=n`.

### Manual

Des de l'arrel del projecte:

```powershell
& ".\scripts\compila_figures.ps1"                                                          # totes les figures
& ".\scripts\compila_figures.ps1" -Source ".\figures\tikz\calcul\fig_1_11_definicio_derivada.tex"  # una sola
```

Els fitxers temporals de LaTeX es guarden a `tmp/`.

### Versió `?v=n`

Totes les referències a l'SVG dins del Markdown porten `?v=n`, perquè el navegador no reutilitzi una versió antiga. `compila_figures.ps1` compara cada SVG abans i després de compilar i, si ha canviat, suma 1 al número a totes les referències de `docs/` i `sources/` (excepte els resultats generats); si ha tocat `sources/calcul/`, regenera també la pràctica de càlcul. Al final mostra un resum. Una figura nova s'ha de citar a mà amb `?v=1`. Si la figura surt en un PDF, regenera'l.

## Revisió i comprovació

Després de regenerar figures, prepara un full de revisió:

```powershell
& ".\.venv\Scripts\python.exe" scripts\revisa_figures.py
```

Per a cada SVG modificat respecte de l'últim commit, mostra en una fila la versió anterior, la nova i la nova en mode fosc, amb el peu de la figura. Ho desa a `tmp\revisio-figures\`: `index.html` i, amb Edge, imatges `revisio_n.png` de vuit figures cadascuna. Amb `--totes` inclou totes les figures; amb `--des origin/main`, totes les que encara no s'han publicat.

`scripts/comprova_figures.py` revisa totes les figures de `docs/`: que cada una tingui un peu «Figura n.» enllaçat al seu `.tex`, que el número coincideixi amb el nom del fitxer, que la referència porti `?v=n`, que no hi hagi números repetits ni forats, que a les pàgines de teoria els números vagin en ordre d'aparició i que no quedin `.tex` sense SVG, SVG sense `.tex` ni SVG sense citar. El hook `pre-commit` l'executa en cada commit.
