# Instruccions del projecte

Aquest repositori conté els apunts web de **Matemàtiques Aplicades a les Ciències Socials II**. Aquestes instruccions s'han de seguir en qualsevol conversa nova oberta dins del projecte. Contenen els criteris que s'apliquen sempre; els procediments i les comandes són a les guies.

## Què cal llegir

| Quan | Document |
|:--|:--|
| En començar qualsevol tasca | Aquest fitxer, l'apartat «Traspàs» d'[ESTAT_PROJECTE.md](ESTAT_PROJECTE.md) i `git status`. |
| Abans de modificar fonts, generadors, PDF, l'entorn o de publicar | [GUIA_MANTENIMENT.md](GUIA_MANTENIMENT.md): quina font cal editar, quin script la regenera, comandes i comprovacions. |
| Abans de crear o modificar una figura | [GUIA_GRAFIQUES.md](GUIA_GRAFIQUES.md): criteris, colors, numeració, compilació i revisió. |

Aquests documents són de manteniment del repositori: no els incorporis a la navegació de l'alumnat. Cada criteri té un sol lloc: els criteris estables, aquí; els procediments i les comandes, a les guies; l'estat i els pendents, a `ESTAT_PROJECTE.md`. Si cal citar-lo des d'un altre document, enllaça'l en lloc de copiar-lo.

## Continuïtat entre converses

- Les converses anteriors no són una dependència del projecte. Si un acord o material només existeix en una conversa que no pots consultar, declara aquesta mancança i no en reconstrueixis el contingut per suposició.
- Quan el professor acordi un criteri nou que hagi de continuar vigent, incorpora'l al document corresponent. No converteixis una proposta de l'agent en una decisió del professor.
- Distingeix entre implementat, comprovat en local i verificat al web públic. No registris com a comprovació una acció que només s'ha proposat.
- `ESTAT_PROJECTE.md` és breu i reflecteix l'estat actual, no la història:
  - una tasca publicada i verificada s'hi resumeix en una línia amb el commit i la URL comprovada; el detall ja és a Git;
  - una tasca incompleta indica l'objectiu, els fitxers afectats, què s'ha fet, què falta, les comprovacions executades, el bloqueig real si n'hi ha i el pròxim pas concret;
  - elimina els pendents resolts i les referències a numeracions que ja han canviat.

## Relleu entre assistents

El professor alterna Claude Code i Codex en aquesta mateixa carpeta. Els assistents no es comuniquen directament: el canal és el repositori.

- Treballa un sol assistent alhora. L'altre no modifica res a la carpeta fins que el primer ha tancat el torn.
- Quan el professor digui **«Tanca el torn»**, sobreescriu l'apartat «Traspàs» d'[ESTAT_PROJECTE.md](ESTAT_PROJECTE.md) amb aquests camps i res més: darrer torn (assistent i data), canvis sense commit, tasca en curs, decisions pendents del professor i pròxim pas. Informa'n també el professor. Aquesta ordre no autoritza cap commit ni cap `push`.
- Quan el professor digui **«Reprèn la feina»**, llegeix aquest fitxer i el traspàs, revisa `git status` i `git log`, resumeix l'estat al professor i espera la seva indicació abans de modificar res.
- Si el traspàs no coincideix amb Git o amb els fitxers, preval el que hi ha a Git i als fitxers; indica la diferència al professor. Els canvis sense commit que no constin al traspàs no es descarten ni es sobreescriuen.
- La memòria privada de cada assistent només pot contenir detalls de la seva pròpia eina.
- Cada assistent s'identifica als seus commits amb una línia final `Co-Authored-By`.

## Objectiu i llengua

- Escriu el contingut adreçat a l'alumnat en català estàndard, amb frases clares i vocabulari matemàtic precís.
- Mantén el nivell de segon de batxillerat de Matemàtiques Aplicades a les Ciències Socials.
- Conserva la intenció didàctica indicada pel professor. No ampliïs el temari ni introdueixis tècniques no demanades.

## Fonts i fitxers generats

- Edita sempre la font, mai el resultat generat. La correspondència entre fonts, generadors i resultats és a la taula «Fonts i fitxers generats» de [GUIA_MANTENIMENT.md](GUIA_MANTENIMENT.md).
- No editis manualment `site/` (sortida generada, que no es versiona), `sources/generated/`, `docs/calcul/per-practicar/exercicis_calcul.md` ni els SVG de `docs/img/`.
- Els textos fixos, els enllaços i la versió del PDF de la pàgina generada de càlcul es defineixen al generador. Canvia'ls allí perquè no es perdin en regenerar.

## Material de consulta

- La carpeta `materials/` conté documentació de base del professor per consultar. És local i no es versiona, de manera que en un altre entorn pot no existir. Si no hi és, declara-ho i no en suposis el contingut.
- Fes-la servir per comprovar el temari, el nivell, la notació i la procedència dels problemes PAU, i per inspirar exercicis propis. No en reprodueixis fidelment textos, solucions ni figures als apunts, als exàmens ni al web: els exercicis propis porten dades i contextos diferents dels del material, encara que treballin els mateixos conceptes.
- L'inventari és a `materials/INVENTARI.md`, dins de la mateixa carpeta. No en copiïs el contingut a cap fitxer versionat.

## Estructura i navegació

- Mantén aquest ordre de pestanyes principals:
  1. Inici
  2. Càlcul
  3. Àlgebra lineal
  4. Probabilitat i estadística
  5. Preparació d'exàmens
- `Preparació d'exàmens` ha de continuar sent la pestanya situada més a la dreta.
- La navegació instantània està desactivada expressament per evitar que el navegador conservi pàgines antigues després d'una publicació. No tornis a activar `navigation.instant` sense una petició explícita.
- Quan afegeixis una pàgina, incorpora-la a `zensical.toml` i enllaça-la des de l'índex del bloc corresponent.
- Utilitza enllaços relatius dins del Markdown. Comprova que els fitxers i els identificadors de secció existeixen després de compilar.

## Estil dels apunts

- Mantén la jerarquia `#`, `##`, `###` existent i no saltis nivells.
- Escriu les expressions en línia amb `$...$` i les fórmules destacades amb `$$...$$`.
- Utilitza coma decimal i separació tipogràfica d'unitats: `$2{,}5$`, `$500\,€$`, `$20\,\text{cm}^2$`.
- Omet el punt de multiplicació quan el factor següent comença per una lletra, una funció o un parèntesi ($3x$, $2\ln(x)$, $3x(x+1)^2$) i mantén-lo quan comença per una xifra ($6\cdot 4x^3$).
- Usa taules per comparar procediments o resumir casos, sense sobrecarregar-les.
- Usa els requadres existents segons la funció:
  - `abstract`: definicions o informació central;
  - `note`: recordatoris i observacions;
  - `example`: exemples desenvolupats;
  - `tip`: consells de procediment;
  - `warning`: errors habituals o restriccions.
- Conserva el mateix estil visual i la mida de text del web. Reutilitza les classes de `extra.css` abans de crear-ne de noves.

### Notació de càlcul

- A les regles de derivació, anomena $h(x)$ la funció que es deriva i $u$, $v$ les funcions que hi intervenen: $h=u\pm v$, $h=k\,u$, $h=u\,v$, $h=\frac{u}{v}$ i, a la regla de la cadena, $h(x)=u(v(x))$, amb $h'(x)=u'(v(x))\,v'(x)$.
- Als apunts i a les solucions, quan una composició és dins d'una altra regla que ja fa servir $u$ i $v$, o dins d'una altra composició, aplica-hi la regla de la cadena directament, sense lletres noves: $\left((3-x)^2\right)'=2(3-x)\,(3-x)'$. El derivador pas a pas fa servir la mateixa notació i aplica cada regla de la cadena en passos propis, d'una en una.
- A les taules de Ruffini, escriu l'arrel a la segona fila, la dels productes, a l'esquerra de la línia vertical; la primera fila només conté els coeficients.
- Els passos d'un procediment han de ser concrets i ordenats. En l'estudi de la monotonia, inclou tots els punts importants: discontinuïtats, extrems del domini, punts d'unió i candidats a extrem.
- A les taules de monotonia, posa els punts importants en columnes pròpies entre els intervals. Indica-hi si cada punt és un màxim, un mínim, una discontinuïtat o un punt d'unió sense extrem, segons correspongui.

### Notació d'àlgebra lineal

- Als SCI, expressa la solució amb el paràmetre $\lambda$, com a la teoria.
- En el mètode de Gauss, les operacions d'una mateixa fletxa es fan alhora. Si una operació depèn d'una altra (per exemple, un intercanvi de files i una combinació posterior), escriu-les en fletxes diferents, amb la matriu intermèdia.
- Efectua els productes dins de la matriu resultat. Quan una igualtat de matrius dona equacions, mostra la matriu amb les expressions abans del sistema.
- Als problemes de matrius en context, el resultat de cada producte i les matrius que construeix l'alumne porten etiquetes de files i columnes, com a la teoria; els passos intermedis i les matrius de l'enunciat no en porten. Mantén-hi la frase d'interpretació.

## Exercicis i problemes

- Cada bloc té una sola pàgina de pràctica, «Exercicis i problemes», amb els exercicis de cada tema i, a continuació, l'apartat «Problemes PAU».
- Els exercicis de cada tema segueixen la numeració `tema.exercici`: `1.1`, `1.2`, `2.1`...
- Els problemes PAU segueixen `PAU.C.n` (càlcul), `PAU.AL.n` (àlgebra lineal) i `PAU.PE.n` (probabilitat i estadística), amb numeració consecutiva dins de cada bloc.
- Distingeix clarament entre una pregunta real de PAU, una d'adaptada i un problema d'entrenament de tipus PAU. Una pregunta real es transcriu literalment, amb els apartats i la puntuació originals; només se n'adapta la tipografia. Si se'n treuen apartats o se'n canvien dades, consta com a «adaptada de…».
- No atribueixis una convocatòria o procedència si no s'ha verificat.
- Evita sèries repetitives: combina càlcul, interpretació, justificació i representació.
- Les solucions han de valorar el procediment, no només el resultat.
- A les pàgines de pràctica, conserva els enunciats visibles i les solucions pas a pas dins de desplegables `??? example`, tancats inicialment.

## PDF

- **Reculls d'exercicis.** Presenta al començament de cada pàgina d'exercicis un enllaç al recull complet en PDF, amb `?v=n`, i marca el títol principal amb la classe `.pdf-exercise-collection`, perquè s'hi apliqui la maquetació d'impressió comuna d'`extra.css`. Conserva-hi Latin Modern Roman, cos de 9 pt, interlineat compacte, marges A4 reduïts i títols proporcionats, també en els futurs blocs.
- **Apunts dels temes.** Conserva la maquetació de `sources/llibre/apunts.sty`, adaptada dels apunts de Matemàtiques I de Jordi i Ignasi Irazuzta: TeX Gyre Pagella d'11 pt, una sola cara, portada, índex amb números de pàgina, capçaleres amb el tema i l'apartat i caixes amb franja de títol. Els exemples es poden partir entre pàgines; les altres caixes es mantenen senceres. Mantén el crèdit a la maquetació al costat de la llicència de la portada.
- Inclou les fórmules, les taules i les figures necessàries, però evita espais sobrers i salts de pàgina innecessaris. No redueixis les figures fins al punt que les etiquetes deixin de ser llegibles.
- Quan canviïn textos, fórmules, taules o figures inclosos en un PDF, regenera els PDF afectats i incrementa `?v=n` en tots els enllaços corresponents, inclosos els definits als generadors.
- Després de generar qualsevol PDF, renderitza totes les pàgines i revisa visualment que no hi hagi text tallat, encavalcaments, pàgines buides ni fórmules o figures il·legibles.
- Scripts, destinacions i passos: «Generació dels PDF» de [GUIA_MANTENIMENT.md](GUIA_MANTENIMENT.md).

## Figures

- Edita el `.tex` de `figures/tikz/` i regenera l'SVG amb `scripts/compila_figures.ps1`; no modifiquis mai l'SVG manualment. Versiona tots dos fitxers.
- Totes les referències a SVG dins del Markdown porten `?v=n`.
- Després de regenerar figures, revisa-les amb el full de `scripts/revisa_figures.py` (abans, ara i mode fosc).
- Criteris (numeració, peu, colors, escala, etiquetes) i procediment: [GUIA_GRAFIQUES.md](GUIA_GRAFIQUES.md).

## Preparació d'exàmens

- Desa aquestes pàgines dins de `docs/preparacio-examens/`.
- Utilitza el nom complet que indiqui el professor per a cada prova.
- Presenta el temari vigent i permet preparar qualsevol contingut inclòs. No reprodueixis l'estructura d'un examen anterior llevat que el professor ho demani explícitament.
- Separa amb claredat què entra i què no entra.
- Les instruccions d'un tutor d'IA han de fer que proposi una pregunta cada vegada, esperi el procediment de l'alumne i ofereixi pistes graduals abans de mostrar la solució.
- Quan una pàgina d'examen inclogui NotebookLM, dona a l'alumnat unes instruccions breus per crear el quadern, afegir-hi les fonts del web i començar l'entrenament amb un compte personal.
- No publiquis un enllaç de NotebookLM fins que s'hagi comprovat que el quadern és accessible amb un compte personal d'alumne.

## Exàmens a Google Docs

- Escriu les fórmules amb l'editor d'equacions de Google Docs sempre que es pugui, perquè quedin editables.
- Escriu les funcions a trossos per al complement Auto-LaTeX: codi LaTeX entre `$$` i `$$`, en una sola línia.
- El professor revisa i retoca cada examen abans de donar-lo per bo.
- Els exàmens i els seus solucionaris no es versionen: no facis cap commit d'aquesta feina. Les fonts de treball queden a `tmp/` i els PDF, a `output/pdf/`, tots dos ignorats per Git; el resultat final és a Google Drive.

## Comprovació local

- Compila amb `zensical build --clean` des de l'entorn `.venv`; ha d'acabar amb `No issues found`. Executa també `git diff --check`, `scripts/comprova_sincronia.py` (figures, PDF, pràctica de càlcul o `?v=n` sense actualitzar) i `scripts/comprova_figures.py` (numeració i referències de les figures). Comandes: «Comprovació i publicació» de [GUIA_MANTENIMENT.md](GUIA_MANTENIMENT.md).
- Revisa al navegador local la pàgina modificada i els enllaços principals: ordre del menú, fórmules, taules, figures i absència d'errors de consola. Reutilitza el servidor existent si el port `8000` ja està ocupat pel projecte. Si el canvi només afecta documents de manteniment, no cal revisió al navegador.

## Git i publicació

- Repositori: <https://github.com/albertcid-PA/Matematiques2BAT-MACS>. Branca de publicació: `main`. Web públic: <https://albertcid-pa.github.io/Matematiques2BAT-MACS/>.
- Quan una petició sigui prou concreta, implementa-la i comprova-la en local. Publica-la (commit i `push` a `main`) només si el professor ha demanat actualitzar el web; si no ho ha dit clarament, deixa els canvis en local i pregunta abans de fer cap commit.
- Revisa `git status` i el diff abans del commit. Inclou-hi només els fitxers de la tasca, amb les fonts i els resultats generats afectats. No descartis ni sobreescriguis canvis del professor.
- El flux `.github/workflows/docs.yml` construeix i publica el web, però no executa els generadors de pràctica, figures ni PDF: cal generar i versionar els resultats afectats abans del `push`.
- El hook `.githooks/pre-commit` atura el commit si hi ha fitxers generats sense actualitzar. Corregeix el que indiqui; no el saltis amb `--no-verify` ni forcis el `push` sense el permís del professor.
- Fes commits petits amb missatges descriptius en català.
- Després del `push`, comprova la URL pública amb una dada concreta del canvi. No donis la publicació per acabada només perquè el `push` hagi funcionat.

## Criteri de finalització

Una modificació està acabada quan el contingut és matemàticament correcte, manté el format del projecte, compila sense incidències, s'ha revisat visualment i, si correspon, és visible al web públic.

En acabar, informa per separat de què s'ha modificat, què s'ha comprovat i què queda pendent.
