# Experiments compostos

Un **experiment compost** està format per diversos experiments simples, fets l'un després de l'altre o alhora: extreure dues cartes, llançar tres daus o triar una urna i treure'n una bola. L'eina bàsica per estudiar-los és el diagrama d'arbre.

## 1. Diagrames d'arbre

En un diagrama d'arbre, cada etapa de l'experiment és una columna. A cada branca hi escrivim la probabilitat que passi el que hi ha al final, **sabent que hem arribat fins al punt on la branca comença**.

<figure markdown="span">
  ![Diagrama d'arbre de dues etapes amb les probabilitats de cada branca i el producte de cada camí](../../img/probabilitat/fig_6_4_diagrama_arbre.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_4_diagrama_arbre.tex">Figura 6.4.</a></strong> Estructura d'un diagrama d'arbre de dues etapes.</figcaption>
</figure>

!!! abstract "Regles del diagrama d'arbre"
    1. Les probabilitats de les branques que surten d'un mateix punt **sumen $1$**.
    2. La probabilitat d'un camí és el **producte** de les probabilitats de les seves branques.
    3. Si un esdeveniment es pot produir per diversos camins, la seva probabilitat és la **suma** de les probabilitats d'aquests camins.

La segona regla és la regla del producte: $P(A\cap B)=P(A)\,P(B\mid A)$. La tercera es pot aplicar perquè dos camins diferents són sempre incompatibles.

!!! warning "Què hi ha escrit a cada branca"
    Les branques de la segona etapa porten probabilitats **condicionades**, com $P(B\mid A)$. La probabilitat $P(A\cap B)$ no s'escriu en cap branca: és el resultat de multiplicar tot el camí.

## 2. Experiments independents i experiments dependents

- Les etapes són **independents** si el resultat d'una no influeix en les altres. Passa, per exemple, en llançar diversos daus o monedes, o en extreure boles **amb reemplaçament**, és a dir, tornant cada bola abans de treure la següent.
- Les etapes són **dependents** si el resultat d'una modifica les probabilitats de la següent. Passa en les extraccions **sense reemplaçament**.

!!! example "Dos bolígrafs, amb reemplaçament i sense"
    En un calaix hi ha $10$ bolígrafs: $6$ de blaus i $4$ de negres. En traiem dos a l'atzar, l'un després de l'altre. Calcula la probabilitat que:

    **a)** tots dos siguin blaus;

    **b)** un sigui blau i l'altre negre;

    **c)** almenys un sigui negre.

    Resol cada apartat suposant que tornem el primer bolígraf al calaix i suposant que no l'hi tornem.

    **Resolució**

    Anomenem $B_1$ i $B_2$ els esdeveniments «el primer és blau» i «el segon és blau», i $N_1$ i $N_2$, els corresponents al color negre. Dibuixem els dos arbres:

    <figure markdown="span">
      ![Dos diagrames d'arbre de dues extraccions, un amb reemplaçament i l'altre sense](../../img/probabilitat/fig_6_5_reemplacament.svg?v=1){ width="680" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_5_reemplacament.tex">Figura 6.5.</a></strong> Extracció de dos bolígrafs amb reemplaçament i sense.</figcaption>
    </figure>

    **Amb reemplaçament**, les probabilitats de la segona extracció són les mateixes que les de la primera.

    **a)** Seguim el camí $B_1$, $B_2$:

    $$
    P(B_1\cap B_2)=\frac{6}{10}\cdot\frac{6}{10}=\frac{36}{100}=0{,}36
    $$

    **b)** Hi ha dos camins possibles, perquè el bolígraf blau pot ser el primer o el segon:

    $$
    P(B_1\cap N_2)+P(N_1\cap B_2)=\frac{6}{10}\cdot\frac{4}{10}+\frac{4}{10}\cdot\frac{6}{10}=\frac{48}{100}=0{,}48
    $$

    **c)** El contrari d'«almenys un és negre» és «tots dos són blaus»:

    $$
    P(\text{almenys un negre})=1-P(B_1\cap B_2)=1-0{,}36=0{,}64
    $$

    **Sense reemplaçament**, a la segona extracció queden $9$ bolígrafs i n'hi ha un de menys del color que ha sortit.

    **a)** Si el primer ha estat blau, queden $5$ blaus entre $9$ bolígrafs:

    $$
    P(B_1\cap B_2)=\frac{6}{10}\cdot\frac{5}{9}=\frac{30}{90}=\frac{1}{3}\approx 0{,}3333
    $$

    **b)** Sumem els dos camins:

    $$
    P(B_1\cap N_2)+P(N_1\cap B_2)=\frac{6}{10}\cdot\frac{4}{9}+\frac{4}{10}\cdot\frac{6}{9}=\frac{48}{90}=\frac{8}{15}\approx 0{,}5333
    $$

    **c)** Tornem a fer servir el contrari:

    $$
    P(\text{almenys un negre})=1-\frac{1}{3}=\frac{2}{3}\approx 0{,}6667
    $$

!!! note "Extraccions simultànies"
    Treure dos elements **alhora** equival a treure'ls l'un després de l'altre **sense reemplaçament**.

## 3. Més de dues etapes

Les regles són les mateixes amb qualsevol nombre d'etapes. Sovint no cal dibuixar tot l'arbre: n'hi ha prou amb el camí que ens interessa.

!!! example "Tres persones d'un grup"
    En un grup de $20$ persones, $8$ són voluntàries d'una entitat. En triem tres a l'atzar, sense repetir-ne cap. Quina és la probabilitat que totes tres siguin voluntàries?

    Cada vegada que triem una persona voluntària, queda una persona menys al grup i una voluntària menys. Si $V_1$, $V_2$ i $V_3$ indiquen que la primera, la segona i la tercera són voluntàries,

    $$
    P(V_1\cap V_2\cap V_3)=\frac{8}{20}\cdot\frac{7}{19}\cdot\frac{6}{18}=\frac{336}{6840}\approx 0{,}0491
    $$

## 4. Problemes d'«almenys un»

!!! tip "Fes servir el contrari"
    El contrari d'«almenys un» és «cap». Per tant,

    $$
    P(\text{almenys un})=1-P(\text{cap})
    $$

    Així calculem un sol camí en lloc de sumar-ne molts.

!!! example "Tres detectors de fum"
    En una nau industrial hi ha tres detectors de fum que funcionen de manera independent. Cada un detecta un incendi amb probabilitat $0{,}8$. Quina és la probabilitat que, si hi ha un incendi, algun dels tres el detecti?

    **Resolució**

    El contrari d'«algun el detecta» és «no el detecta cap». Cada detector falla amb probabilitat $1-0{,}8=0{,}2$. Com que són independents, multipliquem les probabilitats:

    $$
    P(\text{cap})=0{,}2\cdot 0{,}2\cdot 0{,}2=0{,}2^3=0{,}008
    $$

    $$
    P(\text{almenys un})=1-0{,}008=0{,}992
    $$

    La probabilitat que algun dels tres detecti l'incendi és del $99{,}2\,\%$.

!!! warning "Multiplicar o sumar"
    - **Multipliquem** al llarg d'un camí, quan han de passar diverses coses: primer això **i** després allò.
    - **Sumem** camins diferents, quan l'esdeveniment es pot produir d'una manera **o** d'una altra.

    Abans de multiplicar directament $P(A)\,P(B)$, assegura't que les etapes són independents. Si no ho són, el segon factor ha de ser $P(B\mid A)$.
