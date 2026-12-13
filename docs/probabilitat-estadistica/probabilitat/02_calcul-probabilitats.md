# Càlcul de probabilitats

La probabilitat d'un esdeveniment és un nombre entre $0$ i $1$ que mesura fins a quin punt és esperable que passi. La podem estimar repetint l'experiment, deduir a partir d'altres probabilitats o calcular comptant casos.

## 1. Freqüència relativa i probabilitat

!!! abstract "Freqüència relativa"
    Si repetim un experiment $n$ vegades i l'esdeveniment $A$ passa $f(A)$ vegades, la **freqüència relativa** d'$A$ és

    $$
    f_r(A)=\frac{f(A)}{n}
    $$

Segons la **llei dels grans nombres**, quan repetim l'experiment moltes vegades, la freqüència relativa d'$A$ s'estabilitza al voltant d'un valor: la probabilitat $P(A)$. Per això, amb moltes repeticions, podem fer servir la freqüència relativa com a estimació de la probabilitat.

!!! example "Una ruleta desequilibrada"
    Hem fet girar $500$ vegades una ruleta de quatre colors i hem obtingut aquests resultats:

    | Color | Vermell | Blau | Verd | Groc |
    |:---|:---:|:---:|:---:|:---:|
    | Freqüència | $210$ | $140$ | $95$ | $55$ |

    Estima la probabilitat de cada color, la de treure blau o verd i la de no treure groc.

    **Resolució**

    Estimem la probabilitat de cada color amb la freqüència relativa:

    $$
    \begin{aligned}
    P(\text{vermell})&\approx\frac{210}{500}=0{,}42
    &\qquad
    P(\text{blau})&\approx\frac{140}{500}=0{,}28
    \\[1ex]
    P(\text{verd})&\approx\frac{95}{500}=0{,}19
    &
    P(\text{groc})&\approx\frac{55}{500}=0{,}11
    \end{aligned}
    $$

    Els colors són incompatibles entre si. Per tant,

    $$
    P(\text{blau o verd})\approx 0{,}28+0{,}19=0{,}47
    $$

    $$
    P(\text{no groc})\approx 1-0{,}11=0{,}89
    $$

!!! warning "L'atzar no té memòria"
    Si en els últims $20$ llançaments d'un dau equilibrat no ha sortit cap $5$, la probabilitat que surti un $5$ en el llançament següent continua sent $\frac{1}{6}$. La llei dels grans nombres parla de moltes repeticions, no del pròxim resultat.

## 2. Propietats de la probabilitat

!!! abstract "Propietats"
    Per a dos esdeveniments $A$ i $B$ qualssevol:

    | Propietat | Expressió |
    |:---|:---|
    | Valors possibles | $0\leq P(A)\leq 1$, amb $P(E)=1$ i $P(\varnothing)=0$ |
    | Contrari | $P(\overline{A})=1-P(A)$ |
    | Unió | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ |
    | Unió d'incompatibles | $P(A\cup B)=P(A)+P(B)$ |
    | Només $A$ | $P(A\cap\overline{B})=P(A)-P(A\cap B)$ |
    | Cap dels dos | $P(\overline{A}\cap\overline{B})=1-P(A\cup B)$ |
    | Almenys un no passa | $P(\overline{A}\cup\overline{B})=1-P(A\cap B)$ |

En la fórmula de la unió restem $P(A\cap B)$ perquè, en sumar $P(A)$ i $P(B)$, els resultats comuns s'han comptat dues vegades. Les dues darreres propietats surten de les lleis de De Morgan.

!!! example "Càlcul de probabilitats a partir d'unes altres"
    De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}55$, $P(\overline{B})=0{,}6$ i $P(\overline{A}\cap\overline{B})=0{,}25$. Calcula:

    **a)** $P(B)$; **b)** $P(A\cup B)$; **c)** $P(A\cap B)$; **d)** $P(A\cap\overline{B})$; **e)** $P(\overline{A}\cup\overline{B})$

    Digues també si $A$ i $B$ són compatibles.

    **Resolució**

    **a)** $B$ és el contrari de $\overline{B}$:

    $$
    P(B)=1-P(\overline{B})=1-0{,}6=0{,}4
    $$

    **b)** Per la primera llei de De Morgan, $\overline{A}\cap\overline{B}$ és el contrari d'$A\cup B$:

    $$
    P(A\cup B)=1-P(\overline{A}\cap\overline{B})=1-0{,}25=0{,}75
    $$

    **c)** Aïllem la intersecció de la fórmula de la unió:

    $$
    P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}55+0{,}4-0{,}75=0{,}2
    $$

    **d)** A $P(A)$ li traiem la part comuna amb $B$:

    $$
    P(A\cap\overline{B})=P(A)-P(A\cap B)=0{,}55-0{,}2=0{,}35
    $$

    **e)** Per la segona llei de De Morgan,

    $$
    P(\overline{A}\cup\overline{B})=1-P(A\cap B)=1-0{,}2=0{,}8
    $$

    Com que $P(A\cap B)=0{,}2\neq 0$, els esdeveniments $A$ i $B$ són **compatibles**.

Un diagrama amb la probabilitat de cada regió permet comprovar tots els resultats alhora. Les quatre regions han de sumar $1$.

<figure markdown="span">
  ![Diagrama de Venn amb les probabilitats 0,35 només per a A, 0,2 per a la intersecció, 0,2 només per a B i 0,25 a fora](../../img/probabilitat/fig_6_3_regions_probabilitat.svg?v=1){ width="430" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_3_regions_probabilitat.tex">Figura 6.3.</a></strong> Probabilitat de cada regió en l'exemple anterior.</figcaption>
</figure>

!!! tip "Per on començar"
    Moltes d'aquestes activitats es resolen trobant primer $P(A\cap B)$. Amb $P(A)$, $P(B)$ i $P(A\cap B)$ es poden calcular totes les altres.

## 3. Probabilitats desconegudes

Quan l'enunciat compara les probabilitats dels diferents resultats, les expressem totes amb una sola incògnita i apliquem que **la suma de les probabilitats de tots els resultats és $1$**.

!!! example "Quatre equips"
    En un torneig participen quatre equips, $A$, $B$, $C$ i $D$. Els equips $A$ i $B$ tenen la mateixa probabilitat de guanyar, la de $C$ és el doble que la d'$A$ i la de $D$ és el doble que la de $C$. Quina probabilitat té de guanyar cada equip? I quina és la probabilitat que guanyi $A$ o $D$?

    **Resolució**

    Anomenem $p=P(A)$. Aleshores,

    $$
    P(A)=p
    \qquad
    P(B)=p
    \qquad
    P(C)=2p
    \qquad
    P(D)=2\cdot 2p=4p
    $$

    Només pot guanyar un equip, i segur que en guanya un:

    $$
    p+p+2p+4p=1
    \quad\Longrightarrow\quad
    8p=1
    \quad\Longrightarrow\quad
    p=\frac{1}{8}
    $$

    Per tant,

    $$
    P(A)=P(B)=\frac{1}{8}
    \qquad
    P(C)=\frac{1}{4}
    \qquad
    P(D)=\frac{1}{2}
    $$

    Que guanyi $A$ i que guanyi $D$ són esdeveniments incompatibles:

    $$
    P(A\cup D)=P(A)+P(D)=\frac{1}{8}+\frac{1}{2}=\frac{5}{8}
    $$

## 4. Regla de Laplace

!!! abstract "Regla de Laplace"
    Si tots els resultats d'un experiment són **equiprobables**, és a dir, tenen la mateixa probabilitat,

    $$
    P(A)=\frac{\text{nombre de casos favorables a } A}{\text{nombre de casos possibles}}
    $$

Quan l'experiment combina dos resultats, com ara dos daus, una taula de doble entrada permet comptar els casos sense deixar-se'n cap.

!!! example "Suma de dos daus"
    Llancem dos daus de sis cares. Calcula la probabilitat que:

    **a)** la suma sigui $7$;

    **b)** la suma sigui com a mínim $10$;

    **c)** surti almenys un $6$.

    **Resolució**

    Fem la taula de les sumes. Cada casella és un dels $6\cdot 6=36$ casos possibles, tots equiprobables:

    | $+$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
    |:---:|:---:|:---:|:---:|:---:|:---:|:---:|
    | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
    | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
    | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
    | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
    | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
    | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ | $12$ |

    **a)** Hi ha $6$ caselles amb un $7$:

    $$
    P(\text{suma }7)=\frac{6}{36}=\frac{1}{6}
    $$

    **b)** Hi ha $3$ caselles amb un $10$, $2$ amb un $11$ i $1$ amb un $12$:

    $$
    P(\text{suma}\geq 10)=\frac{3+2+1}{36}=\frac{6}{36}=\frac{1}{6}
    $$

    **c)** Els casos favorables són els de l'última fila i els de l'última columna. Són $6+6-1=11$, perquè la casella $(6,6)$ és a totes dues:

    $$
    P(\text{almenys un }6)=\frac{11}{36}
    $$

!!! warning "Els casos han de ser equiprobables"
    Les sumes possibles són $2,3,\ldots,12$, però **no** podem dir que $P(\text{suma }7)=\frac{1}{11}$: hi ha més maneres d'obtenir un $7$ que un $2$. A més, $(2,5)$ i $(5,2)$ són dos casos diferents encara que els daus siguin iguals.
