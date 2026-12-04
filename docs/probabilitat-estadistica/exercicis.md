# Exercicis de probabilitat i estadística {.pdf-exercise-collection}

En aquesta pàgina tens els exercicis del bloc de probabilitat i estadística. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

!!! tip "Com treballar"
    Comença sempre definint els esdeveniments o la variable amb una lletra i una frase, i escriu les dades i la pregunta amb la notació adequada. Dibuixa un diagrama, una taula, un arbre o una campana abans de calcular. Si el resultat no és exacte, arrodoneix-lo a quatre decimals només al final.

## Tema 6. Probabilitat i teorema de Bayes

### Esdeveniments

**6.1.**
Escriu l'espai mostral de cada experiment:

**a)** Llancem una moneda i, després, un dau de quatre cares numerades de l'$1$ al $4$.

**b)** En una bossa hi ha una bola vermella, una de blava i una de groga. En traiem dues, l'una després de l'altra i sense reemplaçament, i anotem els colors en ordre.

**c)** Traiem dues boles alhora de la mateixa bossa i anotem quin color s'hi ha quedat.

??? example "Mostra la solució pas a pas de l'exercici 6.1"
    **a)** Combinem cada resultat de la moneda ($c$ o $+$) amb cada resultat del dau:

    $$
    E=\{(c,1),(c,2),(c,3),(c,4),(+,1),(+,2),(+,3),(+,4)\}
    $$

    **b)** Anomenem $V$, $B$ i $G$ els tres colors. Com que no hi ha reemplaçament, no es poden repetir:

    $$
    E=\{(V,B),(V,G),(B,V),(B,G),(G,V),(G,B)\}
    $$

    **c)** Només observem el color de la bola que queda a la bossa:

    $$
    E=\{V,B,G\}
    $$

---

**6.2.**
En una caixa hi ha deu fitxes numerades de l'$1$ al $10$. En traiem una i considerem els esdeveniments $A$: «múltiple de $3$», $B$: «nombre senar» i $C$: «nombre més petit que $4$».

**a)** Escriu els elements d'$A$, $B$ i $C$.

**b)** Troba $A\cup B$, $A\cap B$, $B-C$ i $\overline{A}\cap C$.

**c)** Comprova que $\overline{A\cup B}=\overline{A}\cap\overline{B}$.

**d)** Són compatibles $A$ i $C$? Escriu un esdeveniment que sigui incompatible amb $A$ però que no en sigui el contrari.

??? example "Mostra la solució pas a pas de l'exercici 6.2"
    **a)** L'espai mostral és $E=\{1,2,3,\ldots,10\}$ i

    $$
    A=\{3,6,9\}
    \qquad
    B=\{1,3,5,7,9\}
    \qquad
    C=\{1,2,3\}
    $$

    **b)** Fem les operacions:

    - $A\cup B=\{1,3,5,6,7,9\}$;
    - $A\cap B=\{3,9\}$;
    - $B-C=\{5,7,9\}$, els elements de $B$ que no són de $C$;
    - $\overline{A}\cap C=\{1,2\}$, els elements de $C$ que no són d'$A$.

    **c)** D'una banda, $\overline{A\cup B}=\{2,4,8,10\}$. De l'altra,

    $$
    \overline{A}=\{1,2,4,5,7,8,10\}
    \qquad
    \overline{B}=\{2,4,6,8,10\}
    $$

    Els elements comuns són $\overline{A}\cap\overline{B}=\{2,4,8,10\}$. Els dos conjunts coincideixen.

    **d)** $A\cap C=\{3\}\neq\varnothing$. Per tant, $A$ i $C$ són **compatibles**.

    Un esdeveniment incompatible amb $A$ és, per exemple, $D=\{1,2\}$, perquè $A\cap D=\varnothing$. No és el contrari d'$A$, perquè si surt un $4$ no passa cap dels dos.

---

**6.3.**
Triem a l'atzar un client d'una cafeteria i considerem els esdeveniments $N$: «demana un entrepà» i $S$: «demana un suc». Escriu amb la notació d'esdeveniments:

**a)** Demana un entrepà i un suc.

**b)** Demana un suc, però no un entrepà.

**c)** No demana cap de les dues coses.

**d)** Demana almenys una de les dues coses.

**e)** Demana només una de les dues coses.

**f)** No demana totes dues coses alhora: en pot demanar una o cap.

Entre aquests apartats hi ha dues parelles d'esdeveniments contraris. Quines són?

??? example "Mostra la solució pas a pas de l'exercici 6.3"
    **a)** $N\cap S$

    **b)** $S\cap\overline{N}$

    **c)** $\overline{N}\cap\overline{S}=\overline{N\cup S}$

    **d)** $N\cup S$

    **e)** $(N\cap\overline{S})\cup(\overline{N}\cap S)$

    **f)** $\overline{N\cap S}=\overline{N}\cup\overline{S}$

    Són contraris els apartats **c** i **d** («cap» i «almenys una») i els apartats **a** i **f** («totes dues» i «no totes dues»).

---

**6.4.**
Digues si cada afirmació és certa o falsa i justifica-ho. Si és falsa, posa'n un contraexemple amb el llançament d'un dau de sis cares.

**a)** Si dos esdeveniments són contraris, són incompatibles.

**b)** Si dos esdeveniments són incompatibles, són contraris.

**c)** Si $A$ i $B$ són compatibles, $A$ i $\overline{B}$ són incompatibles.

??? example "Mostra la solució pas a pas de l'exercici 6.4"
    **a)** **Certa.** Un resultat no pot ser alhora d'$A$ i de $\overline{A}$. Per tant, $A\cap\overline{A}=\varnothing$.

    **b)** **Falsa.** Amb $A=\{1\}$ i $B=\{2\}$, tenim $A\cap B=\varnothing$, però $\overline{A}=\{2,3,4,5,6\}\neq B$.

    **c)** **Falsa.** Amb $A=\{2,4,6\}$ i $B=\{4,5,6\}$, els esdeveniments $A$ i $B$ són compatibles, perquè $A\cap B=\{4,6\}$. Com que $\overline{B}=\{1,2,3\}$, també $A\cap\overline{B}=\{2\}\neq\varnothing$.

### Càlcul de probabilitats

**6.5.**
Una empresa ha preguntat a $800$ treballadors com van a la feina:

| Transport | Autobús | Tren | Cotxe | Bicicleta |
|:---|:---:|:---:|:---:|:---:|
| Treballadors | $336$ | $184$ | $200$ | $80$ |

**a)** Estima la probabilitat que un treballador triat a l'atzar faci servir cada mitjà de transport.

**b)** Estima la probabilitat que vagi a la feina en transport públic i la probabilitat que no hi vagi en bicicleta.

**c)** Si l'empresa té $1500$ treballadors, quants s'espera que hi vagin en tren?

**d)** Els cinc primers treballadors que han arribat avui hi han anat en cotxe. Podem afirmar que és més probable que el sisè hi hagi anat en un altre mitjà, «per compensar»? Suposa que cada treballador tria el transport independentment dels altres.

??? example "Mostra la solució pas a pas de l'exercici 6.5"
    **a)** Calculem les freqüències relatives:

    $$
    \begin{aligned}
    P(\text{autobús})&\approx\frac{336}{800}=0{,}42
    &\qquad
    P(\text{tren})&\approx\frac{184}{800}=0{,}23
    \\[1ex]
    P(\text{cotxe})&\approx\frac{200}{800}=0{,}25
    &
    P(\text{bicicleta})&\approx\frac{80}{800}=0{,}1
    \end{aligned}
    $$

    **b)** Anar en autobús i anar en tren són incompatibles en aquesta enquesta, perquè cada persona ha donat una sola resposta:

    $$
    P(\text{transport públic})\approx 0{,}42+0{,}23=0{,}65
    $$

    $$
    P(\text{no bicicleta})\approx 1-0{,}1=0{,}9
    $$

    **c)** S'espera que hi vagin en tren $1500\cdot 0{,}23=345$ treballadors.

    **d)** No. Si les eleccions són independents, la probabilitat que el sisè hi hagi anat en cotxe continua sent aproximadament $0{,}25$. La llei dels grans nombres no diu que els resultats següents compensin els anteriors.

---

**6.6.**
De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}45$, $P(\overline{B})=0{,}7$ i $P(A\cup B)=0{,}6$. Calcula:

**a)** $P(B)$

**b)** $P(A\cap B)$

**c)** $P(A\cap\overline{B})$

**d)** $P(\overline{A}\cap\overline{B})$

**e)** $P(\overline{A}\cup\overline{B})$

Són compatibles $A$ i $B$?

??? example "Mostra la solució pas a pas de l'exercici 6.6"
    **a)** $P(B)=1-P(\overline{B})=1-0{,}7=0{,}3$

    **b)** $P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}45+0{,}3-0{,}6=0{,}15$

    **c)** $P(A\cap\overline{B})=P(A)-P(A\cap B)=0{,}45-0{,}15=0{,}3$

    **d)** $P(\overline{A}\cap\overline{B})=P(\overline{A\cup B})=1-0{,}6=0{,}4$

    **e)** $P(\overline{A}\cup\overline{B})=P(\overline{A\cap B})=1-0{,}15=0{,}85$

    Com que $P(A\cap B)=0{,}15\neq 0$, $A$ i $B$ són **compatibles**.

---

**6.7.**
De dos esdeveniments $A$ i $B$ sabem que

$$
P(\overline{A})=\frac{5}{8}
\qquad
P(B)=\frac{1}{2}
\qquad
P(\overline{A}\cup\overline{B})=\frac{3}{4}
$$

**a)** Calcula $P(A\cap B)$ i $P(A\cup B)$.

**b)** Calcula la probabilitat que passi $B$ però no $A$.

**c)** Calcula la probabilitat que passi exactament un dels dos.

??? example "Mostra la solució pas a pas de l'exercici 6.7"
    **a)** Per la segona llei de De Morgan, $\overline{A}\cup\overline{B}$ és el contrari d'$A\cap B$:

    $$
    P(A\cap B)=1-P(\overline{A}\cup\overline{B})=1-\frac{3}{4}=\frac{1}{4}
    $$

    Com que $P(A)=1-\frac{5}{8}=\frac{3}{8}$,

    $$
    P(A\cup B)=P(A)+P(B)-P(A\cap B)=\frac{3}{8}+\frac{1}{2}-\frac{1}{4}=\frac{5}{8}
    $$

    **b)** A $P(B)$ li traiem la part comuna amb $A$:

    $$
    P(B\cap\overline{A})=P(B)-P(A\cap B)=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}
    $$

    **c)** Passa exactament un si passa algun dels dos, però no tots dos:

    $$
    P(A\cup B)-P(A\cap B)=\frac{5}{8}-\frac{1}{4}=\frac{3}{8}
    $$

---

**6.8.**
Quatre projectes, $A$, $B$, $C$ i $D$, opten a un premi que només pot guanyar un d'ells. El projecte $A$ té el triple de probabilitat de guanyar que el $B$, el $C$ en té el doble que el $B$, i l'$A$ i el $D$ en tenen la mateixa.

**a)** Calcula la probabilitat que guanyi cada projecte.

**b)** Calcula la probabilitat que guanyi $B$ o $C$.

**c)** Calcula la probabilitat que no guanyi $A$.

??? example "Mostra la solució pas a pas de l'exercici 6.8"
    **a)** Anomenem $p=P(B)$. Aleshores, $P(A)=3p$, $P(C)=2p$ i $P(D)=3p$. Com que guanya un sol projecte, les probabilitats sumen $1$:

    $$
    3p+p+2p+3p=1
    \quad\Longrightarrow\quad
    9p=1
    \quad\Longrightarrow\quad
    p=\frac{1}{9}
    $$

    $$
    P(A)=P(D)=\frac{3}{9}=\frac{1}{3}
    \qquad
    P(B)=\frac{1}{9}
    \qquad
    P(C)=\frac{2}{9}
    $$

    **b)** Són esdeveniments incompatibles:

    $$
    P(B\cup C)=\frac{1}{9}+\frac{2}{9}=\frac{3}{9}=\frac{1}{3}
    $$

    **c)** $P(\overline{A})=1-\frac{1}{3}=\frac{2}{3}$

---

**6.9.**
Llancem dos daus de sis cares i ens fixem en el **més gran** dels dos resultats. Si surten iguals, anotem aquest valor.

**a)** Fes una taula amb tots els casos.

**b)** Calcula la probabilitat que el resultat més gran sigui $4$.

**c)** Calcula la probabilitat que el resultat més gran sigui com a màxim $3$.

**d)** Quin valor és el més probable?

??? example "Mostra la solució pas a pas de l'exercici 6.9"
    **a)** A cada casella hi escrivim el més gran dels dos resultats:

    | | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
    |:---:|:---:|:---:|:---:|:---:|:---:|:---:|
    | $1$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
    | $2$ | $2$ | $2$ | $3$ | $4$ | $5$ | $6$ |
    | $3$ | $3$ | $3$ | $3$ | $4$ | $5$ | $6$ |
    | $4$ | $4$ | $4$ | $4$ | $4$ | $5$ | $6$ |
    | $5$ | $5$ | $5$ | $5$ | $5$ | $5$ | $6$ |
    | $6$ | $6$ | $6$ | $6$ | $6$ | $6$ | $6$ |

    Les $36$ caselles són equiprobables i podem aplicar la regla de Laplace.

    **b)** Hi ha $7$ caselles amb un $4$:

    $$
    P(\text{el més gran és }4)=\frac{7}{36}\approx 0{,}1944
    $$

    **c)** Tots dos daus han de donar $3$ o menys. Són $3\cdot 3=9$ caselles:

    $$
    P(\text{el més gran és}\leq 3)=\frac{9}{36}=\frac{1}{4}
    $$

    **d)** El valor que apareix més vegades és el $6$, en $11$ caselles. La seva probabilitat és $\frac{11}{36}\approx 0{,}3056$.

### Probabilitat condicionada i independència

**6.10.**
Una baralla de $40$ cartes té quatre colls (oros, copes, espases i bastos) i tres figures a cada coll (sota, cavall i rei). Traiem una carta i considerem els esdeveniments $R$: «és un rei», $F$: «és una figura» i $C$: «és de copes».

**a)** Calcula $P(R)$, $P(R\mid F)$ i $P(F\mid R)$.

**b)** Calcula $P(R\mid C)$.

**c)** Són independents $R$ i $F$? I $R$ i $C$?

??? example "Mostra la solució pas a pas de l'exercici 6.10"
    **a)** Hi ha $4$ reis i $12$ figures:

    $$
    P(R)=\frac{4}{40}=\frac{1}{10}
    $$

    Si sabem que és una figura, els casos possibles són les $12$ figures, i $4$ són reis:

    $$
    P(R\mid F)=\frac{4}{12}=\frac{1}{3}
    $$

    Si sabem que és un rei, segur que és una figura:

    $$
    P(F\mid R)=1
    $$

    **b)** Entre les $10$ cartes de copes hi ha un sol rei:

    $$
    P(R\mid C)=\frac{1}{10}
    $$

    **c)** $P(R\mid F)=\frac{1}{3}\neq P(R)$. Per tant, $R$ i $F$ són **dependents**.

    $P(R\mid C)=\frac{1}{10}=P(R)$. Per tant, $R$ i $C$ són **independents**.

---

**6.11.**
Una empresa té $250$ treballadors repartits en dos torns, matí ($M$) i tarda ($T$). Alguns han fet un curs de formació ($F$).

**a)** Copia i completa la taula.

| | $F$ | $\overline{F}$ | Total |
|:---|:---:|:---:|:---:|
| $M$ | $84$ | | $140$ |
| $T$ | | | |
| **Total** | $125$ | | $250$ |

Triem un treballador a l'atzar. Calcula la probabilitat que:

**b)** sigui del torn de matí i hagi fet el curs;

**c)** hagi fet el curs, si sabem que és del torn de matí;

**d)** sigui del torn de matí, si sabem que ha fet el curs;

**e)** no hagi fet el curs, si sabem que és del torn de tarda.

**f)** Són independents els esdeveniments $M$ i $F$?

??? example "Mostra la solució pas a pas de l'exercici 6.11"
    **a)** Completem la taula amb sumes i restes:

    | | $F$ | $\overline{F}$ | Total |
    |:---|:---:|:---:|:---:|
    | $M$ | $84$ | $56$ | $140$ |
    | $T$ | $41$ | $69$ | $110$ |
    | **Total** | $125$ | $125$ | $250$ |

    **b)** Compleixen les dues condicions $84$ dels $250$ treballadors:

    $$
    P(M\cap F)=\frac{84}{250}=0{,}336
    $$

    **c)** Mirem la fila $M$:

    $$
    P(F\mid M)=\frac{84}{140}=0{,}6
    $$

    **d)** Mirem la columna $F$:

    $$
    P(M\mid F)=\frac{84}{125}=0{,}672
    $$

    **e)** Mirem la fila $T$:

    $$
    P(\overline{F}\mid T)=\frac{69}{110}\approx 0{,}6273
    $$

    **f)** $P(F)=\frac{125}{250}=0{,}5$ i $P(F\mid M)=0{,}6$. Com que són diferents, $M$ i $F$ són **dependents**.

---

**6.12.**
El $55\,\%$ dels habitants d'una ciutat està subscrit a una plataforma de vídeo, el $35\,\%$ està subscrit a un diari digital i el $20\,\%$ està subscrit a tots dos serveis. Triem un habitant a l'atzar.

**a)** Si està subscrit a una plataforma de vídeo, quina és la probabilitat que també ho estigui a un diari digital?

**b)** Si està subscrit a un diari digital, quina és la probabilitat que també ho estigui a una plataforma de vídeo?

**c)** Quina és la probabilitat que no estigui subscrit a cap dels dos serveis?

**d)** Si no està subscrit a cap plataforma de vídeo, quina és la probabilitat que ho estigui a un diari digital?

??? example "Mostra la solució pas a pas de l'exercici 6.12"
    Anomenem $V$: «està subscrit a una plataforma de vídeo» i $D$: «està subscrit a un diari digital». De cada $100$ habitants:

    | | $D$ | $\overline{D}$ | Total |
    |:---|:---:|:---:|:---:|
    | $V$ | $20$ | $35$ | $55$ |
    | $\overline{V}$ | $15$ | $30$ | $45$ |
    | **Total** | $35$ | $65$ | $100$ |

    **a)** Mirem la fila $V$:

    $$
    P(D\mid V)=\frac{20}{55}=\frac{4}{11}\approx 0{,}3636
    $$

    **b)** Mirem la columna $D$:

    $$
    P(V\mid D)=\frac{20}{35}=\frac{4}{7}\approx 0{,}5714
    $$

    **c)** Mirem la casella de $\overline{V}$ i $\overline{D}$:

    $$
    P(\overline{V}\cap\overline{D})=\frac{30}{100}=0{,}3
    $$

    **d)** Mirem la fila $\overline{V}$:

    $$
    P(D\mid\overline{V})=\frac{15}{45}=\frac{1}{3}\approx 0{,}3333
    $$

---

**6.13.**
De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}6$, $P(B)=0{,}4$ i $P(A\cup B)=0{,}72$.

**a)** Són independents?

**b)** Calcula $P(A\mid B)$ i $P(\overline{A}\mid B)$.

**c)** Calcula $P(A\mid\overline{B})$.

??? example "Mostra la solució pas a pas de l'exercici 6.13"
    **a)** Calculem la probabilitat de la intersecció i la comparem amb el producte:

    $$
    P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}6+0{,}4-0{,}72=0{,}28
    $$

    $$
    P(A)\,P(B)=0{,}6\cdot 0{,}4=0{,}24
    $$

    Com que són diferents, $A$ i $B$ són **dependents**.

    **b)** Apliquem la definició i, després, el contrari amb la mateixa condició:

    $$
    P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{0{,}28}{0{,}4}=0{,}7
    $$

    $$
    P(\overline{A}\mid B)=1-P(A\mid B)=1-0{,}7=0{,}3
    $$

    **c)** Canvia la condició i cal tornar a aplicar la definició:

    $$
    P(A\mid\overline{B})=\frac{P(A\cap\overline{B})}{P(\overline{B})}=\frac{0{,}6-0{,}28}{1-0{,}4}=\frac{0{,}32}{0{,}6}\approx 0{,}5333
    $$

---

**6.14.**
Sabem que $P(A)=0{,}25$ i $P(A\cup B)=0{,}7$. Calcula $P(B)$ en cada cas:

**a)** $A$ i $B$ són incompatibles.

**b)** $A$ i $B$ són independents.

**c)** $P(A\mid B)=0{,}1$.

??? example "Mostra la solució pas a pas de l'exercici 6.14"
    Anomenem $x=P(B)$. En tots els casos, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$, és a dir,

    $$
    0{,}7=0{,}25+x-P(A\cap B)
    $$

    **a)** Si són incompatibles, $P(A\cap B)=0$:

    $$
    0{,}7=0{,}25+x
    \quad\Longrightarrow\quad
    x=P(B)=0{,}45
    $$

    **b)** Si són independents, $P(A\cap B)=P(A)\,P(B)=0{,}25x$:

    $$
    0{,}7=0{,}25+x-0{,}25x
    \quad\Longrightarrow\quad
    0{,}45=0{,}75x
    \quad\Longrightarrow\quad
    x=P(B)=0{,}6
    $$

    **c)** Per la regla del producte, $P(A\cap B)=P(B)\,P(A\mid B)=0{,}1x$:

    $$
    0{,}7=0{,}25+x-0{,}1x
    \quad\Longrightarrow\quad
    0{,}45=0{,}9x
    \quad\Longrightarrow\quad
    x=P(B)=0{,}5
    $$

---

**6.15.**
El $70\,\%$ dels clients d'una botiga té targeta de fidelització. El $45\,\%$ dels que en tenen compra per internet i, entre els que no en tenen, hi compra el $20\,\%$. Triem un client a l'atzar.

**a)** Escriu les tres dades de l'enunciat amb la notació de probabilitat.

**b)** Calcula la probabilitat que tingui targeta i compri per internet.

**c)** Calcula la probabilitat que no tingui targeta ni compri per internet.

??? example "Mostra la solució pas a pas de l'exercici 6.15"
    **a)** Anomenem $T$: «té targeta» i $I$: «compra per internet». El segon i el tercer percentatge es refereixen només a una part dels clients i, per tant, són probabilitats condicionades:

    $$
    P(T)=0{,}7
    \qquad
    P(I\mid T)=0{,}45
    \qquad
    P(I\mid\overline{T})=0{,}2
    $$

    **b)** Apliquem la regla del producte:

    $$
    P(T\cap I)=P(T)\,P(I\mid T)=0{,}7\cdot 0{,}45=0{,}315
    $$

    **c)** Entre els que no tenen targeta, no compra per internet el $80\,\%$:

    $$
    P(\overline{T}\cap\overline{I})=P(\overline{T})\,P(\overline{I}\mid\overline{T})=0{,}3\cdot 0{,}8=0{,}24
    $$

### Experiments compostos

**6.16.**
Un qüestionari té quatre preguntes de cert o fals. Una persona les respon totes a l'atzar. Calcula la probabilitat que:

**a)** les encerti totes;

**b)** n'encerti almenys una;

**c)** n'encerti exactament una.

??? example "Mostra la solució pas a pas de l'exercici 6.16"
    En cada pregunta, la probabilitat d'encertar ($A$) és $\frac{1}{2}$ i la de fallar ($F$), també. Les respostes són independents.

    **a)** Multipliquem les quatre probabilitats:

    $$
    P(\text{totes})=\left(\frac{1}{2}\right)^4=\frac{1}{16}=0{,}0625
    $$

    **b)** El contrari d'«almenys una» és «cap»:

    $$
    P(\text{almenys una})=1-P(\text{cap})=1-\left(\frac{1}{2}\right)^4=\frac{15}{16}=0{,}9375
    $$

    **c)** La pregunta encertada pot ser la primera, la segona, la tercera o la quarta. Hi ha quatre camins: $AFFF$, $FAFF$, $FFAF$ i $FFFA$. Cada un té probabilitat $\frac{1}{16}$:

    $$
    P(\text{exactament una})=4\cdot\frac{1}{16}=\frac{1}{4}=0{,}25
    $$

---

**6.17.**
En una capsa hi ha $5$ targetes vermelles, $4$ de blaves i $3$ de verdes. En traiem dues a l'atzar. Calcula la probabilitat de cada esdeveniment, primer amb reemplaçament i després sense:

**a)** Totes dues són vermelles.

**b)** Una és vermella i l'altra, blava.

**c)** Almenys una és verda.

**d)** Totes dues són del mateix color.

??? example "Mostra la solució pas a pas de l'exercici 6.17"
    Hi ha $12$ targetes. Anomenem $V$, $B$ i $G$ els esdeveniments «és vermella», «és blava» i «és verda», amb el subíndex de l'extracció.

    **Amb reemplaçament**, a la segona extracció torna a haver-hi les $12$ targetes.

    **a)** Multipliquem les probabilitats del camí $V_1$, $V_2$:

    $$
    P(V_1\cap V_2)=\frac{5}{12}\cdot\frac{5}{12}=\frac{25}{144}\approx 0{,}1736
    $$

    **b)** Hi ha dos ordres possibles:

    $$
    \frac{5}{12}\cdot\frac{4}{12}+\frac{4}{12}\cdot\frac{5}{12}=\frac{40}{144}=\frac{5}{18}\approx 0{,}2778
    $$

    **c)** El contrari és que cap sigui verda. N'hi ha $9$ que no ho són:

    $$
    1-\frac{9}{12}\cdot\frac{9}{12}=1-\frac{81}{144}=\frac{63}{144}=\frac{7}{16}=0{,}4375
    $$

    **d)** Sumem els camins dels tres colors:

    $$
    \frac{5}{12}\cdot\frac{5}{12}+\frac{4}{12}\cdot\frac{4}{12}+\frac{3}{12}\cdot\frac{3}{12}=\frac{50}{144}=\frac{25}{72}\approx 0{,}3472
    $$

    **Sense reemplaçament**, a la segona extracció queden $11$ targetes.

    **a)** Multipliquem les probabilitats del camí $V_1$, $V_2$:

    $$
    P(V_1\cap V_2)=\frac{5}{12}\cdot\frac{4}{11}=\frac{20}{132}=\frac{5}{33}\approx 0{,}1515
    $$

    **b)** Tornem a sumar els dos ordres:

    $$
    \frac{5}{12}\cdot\frac{4}{11}+\frac{4}{12}\cdot\frac{5}{11}=\frac{40}{132}=\frac{10}{33}\approx 0{,}3030
    $$

    **c)** Si la primera no és verda, en queden $8$ que no ho són:

    $$
    1-\frac{9}{12}\cdot\frac{8}{11}=1-\frac{72}{132}=\frac{60}{132}=\frac{5}{11}\approx 0{,}4545
    $$

    **d)** Sumem els camins dels tres colors:

    $$
    \frac{5}{12}\cdot\frac{4}{11}+\frac{4}{12}\cdot\frac{3}{11}+\frac{3}{12}\cdot\frac{2}{11}=\frac{38}{132}=\frac{19}{66}\approx 0{,}2879
    $$

---

**6.18.**
En un lot de $15$ bateries n'hi ha $3$ de defectuoses. Un tècnic en tria tres alhora per revisar-les. Calcula la probabilitat que:

**a)** cap sigui defectuosa;

**b)** almenys una sigui defectuosa;

**c)** totes tres siguin defectuoses.

??? example "Mostra la solució pas a pas de l'exercici 6.18"
    Triar-ne tres alhora equival a fer tres extraccions sense reemplaçament.

    **a)** Hi ha $12$ bateries correctes. Cada vegada que en triem una, en queda una menys:

    $$
    P(\text{cap})=\frac{12}{15}\cdot\frac{11}{14}\cdot\frac{10}{13}=\frac{1320}{2730}=\frac{44}{91}\approx 0{,}4835
    $$

    **b)** És l'esdeveniment contrari de l'anterior:

    $$
    P(\text{almenys una})=1-\frac{44}{91}=\frac{47}{91}\approx 0{,}5165
    $$

    **c)** Seguim el camí en què totes tres són defectuoses:

    $$
    P(\text{totes tres})=\frac{3}{15}\cdot\frac{2}{14}\cdot\frac{1}{13}=\frac{6}{2730}=\frac{1}{455}\approx 0{,}0022
    $$

---

**6.19.**
Per anar a la feina, en Pol agafa un tren i l'Aina, un autobús. El tren arriba puntual amb probabilitat $0{,}9$ i l'autobús, amb probabilitat $0{,}85$. Suposem que la puntualitat de l'un no depèn de la de l'altre. Calcula la probabilitat que:

**a)** tots dos arribin puntuals;

**b)** almenys un arribi puntual;

**c)** només un arribi puntual;

**d)** el tren hagi arribat puntual, si sabem que almenys un dels dos ho ha fet.

??? example "Mostra la solució pas a pas de l'exercici 6.19"
    Anomenem $T$: «el tren arriba puntual» i $B$: «l'autobús arriba puntual». Són independents.

    **a)** $P(T\cap B)=P(T)\,P(B)=0{,}9\cdot 0{,}85=0{,}765$

    **b)** Apliquem la fórmula de la unió:

    $$
    P(T\cup B)=0{,}9+0{,}85-0{,}765=0{,}985
    $$

    També es pot fer amb el contrari: $1-0{,}1\cdot 0{,}15=0{,}985$.

    **c)** Pot ser puntual només el tren o només l'autobús:

    $$
    P(T\cap\overline{B})+P(\overline{T}\cap B)=0{,}9\cdot 0{,}15+0{,}1\cdot 0{,}85=0{,}135+0{,}085=0{,}22
    $$

    **d)** La condició és $T\cup B$. Com que $T\cap(T\cup B)=T$,

    $$
    P(T\mid T\cup B)=\frac{P(T)}{P(T\cup B)}=\frac{0{,}9}{0{,}985}\approx 0{,}9137
    $$

---

**6.20.**
Una entitat envia correus per captar socis. La probabilitat que una persona obri el correu és $0{,}25$, independentment de les altres.

**a)** Si s'envia el correu a $4$ persones, quina és la probabilitat que almenys una l'obri?

**b)** A quantes persones cal enviar-lo, com a mínim, perquè la probabilitat que almenys una l'obri sigui més gran que $0{,}9$? Prova diferents valors amb la calculadora.

??? example "Mostra la solució pas a pas de l'exercici 6.20"
    La probabilitat que una persona no obri el correu és $1-0{,}25=0{,}75$.

    **a)** Fem servir el contrari:

    $$
    P(\text{almenys una})=1-0{,}75^4\approx 1-0{,}3164=0{,}6836
    $$

    **b)** Si s'envia a $n$ persones, la probabilitat és $1-0{,}75^n$. Provem valors de $n$:

    | $n$ | $1-0{,}75^n$ |
    |:---:|:---:|
    | $6$ | $0{,}8220$ |
    | $7$ | $0{,}8665$ |
    | $8$ | $0{,}8999$ |
    | $9$ | $0{,}9249$ |

    Amb $8$ persones la probabilitat encara no supera $0{,}9$. Cal enviar-lo com a mínim a **$9$ persones**.

### Probabilitat total i teorema de Bayes

**6.21.**
Tenim dues bosses de caramels. La bossa $A$ en conté $5$ de maduixa i $3$ de llimona, i la bossa $B$, $2$ de maduixa i $6$ de llimona. Llancem una moneda: si surt cara, traiem un caramel de la bossa $A$; si surt creu, de la $B$.

**a)** Dibuixa el diagrama d'arbre.

**b)** Quina és la probabilitat que el caramel sigui de maduixa?

**c)** Si el caramel és de maduixa, quina és la probabilitat que sigui de la bossa $A$?

**d)** Si el caramel és de llimona, quina és la probabilitat que hagi sortit creu?

??? example "Mostra la solució pas a pas de l'exercici 6.21"
    **a)** Anomenem $A$: «el caramel surt de la bossa $A$», $B$: «surt de la bossa $B$», $M$: «és de maduixa» i $L$: «és de llimona». A la figura 6.10 hi ha l'arbre, amb la probabilitat de cada camí al final.

    <figure markdown="span">
      ![Diagrama d'arbre amb la tria de la bossa i el gust del caramel](../img/probabilitat/fig_6_10_bosses_caramels.svg?v=1){ width="520" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_10_bosses_caramels.tex">Figura 6.10.</a></strong> Els quatre camins de l'experiment.</figcaption>
    </figure>

    **b)** Sumem els camins que acaben en $M$:

    $$
    P(M)=\frac{5}{16}+\frac{2}{16}=\frac{7}{16}=0{,}4375
    $$

    **c)** Apliquem el teorema de Bayes:

    $$
    P(A\mid M)=\frac{P(A\cap M)}{P(M)}=\frac{5/16}{7/16}=\frac{5}{7}\approx 0{,}7143
    $$

    **d)** Que surti creu equival a triar la bossa $B$. Com que $P(L)=1-\frac{7}{16}=\frac{9}{16}$,

    $$
    P(B\mid L)=\frac{P(B\cap L)}{P(L)}=\frac{6/16}{9/16}=\frac{6}{9}=\frac{2}{3}\approx 0{,}6667
    $$

---

**6.22.**
Un viver compra el $40\,\%$ de les llavors al proveïdor $A$, el $35\,\%$ al $B$ i la resta al $C$. Germina el $90\,\%$ de les llavors d'$A$, el $80\,\%$ de les de $B$ i el $60\,\%$ de les de $C$.

**a)** Quina és la probabilitat que una llavor triada a l'atzar germini?

**b)** Si el viver sembra $2000$ llavors, quantes s'espera que germinin?

**c)** Si una llavor ha germinat, quina és la probabilitat que sigui del proveïdor $A$?

**d)** Si una llavor no ha germinat, de quin proveïdor és més probable que sigui?

??? example "Mostra la solució pas a pas de l'exercici 6.22"
    Anomenem $A$, $B$ i $C$ els esdeveniments «la llavor és del proveïdor $A$», «és del $B$» i «és del $C$», i $G$: «la llavor germina». La resta de les llavors és el $25\,\%$. Les dades són

    $$
    P(A)=0{,}4
    \qquad
    P(B)=0{,}35
    \qquad
    P(C)=0{,}25
    $$

    $$
    P(G\mid A)=0{,}9
    \qquad
    P(G\mid B)=0{,}8
    \qquad
    P(G\mid C)=0{,}6
    $$

    **a)** Apliquem la probabilitat total:

    $$
    P(G)=0{,}4\cdot 0{,}9+0{,}35\cdot 0{,}8+0{,}25\cdot 0{,}6=0{,}36+0{,}28+0{,}15=0{,}79
    $$

    **b)** S'espera que germinin $2000\cdot 0{,}79=1580$ llavors.

    **c)** Apliquem el teorema de Bayes:

    $$
    P(A\mid G)=\frac{P(A\cap G)}{P(G)}=\frac{0{,}36}{0{,}79}\approx 0{,}4557
    $$

    **d)** La probabilitat que no germini és $P(\overline{G})=1-0{,}79=0{,}21$. Calculem les tres probabilitats a posteriori:

    $$
    P(A\mid\overline{G})=\frac{0{,}4\cdot 0{,}1}{0{,}21}=\frac{0{,}04}{0{,}21}\approx 0{,}1905
    $$

    $$
    P(B\mid\overline{G})=\frac{0{,}35\cdot 0{,}2}{0{,}21}=\frac{0{,}07}{0{,}21}\approx 0{,}3333
    $$

    $$
    P(C\mid\overline{G})=\frac{0{,}25\cdot 0{,}4}{0{,}21}=\frac{0{,}1}{0{,}21}\approx 0{,}4762
    $$

    El més probable és que sigui del proveïdor **$C$**, tot i que és el que en ven menys.

---

**6.23.**
Al calaix I hi ha $5$ retoladors blaus i $3$ de vermells. Al calaix II n'hi ha $4$ de blaus i $2$ de vermells. Passem a l'atzar un retolador del calaix I al calaix II i, després, en traiem un del calaix II. Calcula la probabilitat que:

**a)** el segon retolador sigui vermell;

**b)** tots dos retoladors siguin del mateix color;

**c)** el primer fos blau, si sabem que el segon és vermell.

??? example "Mostra la solució pas a pas de l'exercici 6.23"
    Anomenem $B_1$ i $V_1$ els esdeveniments «el primer retolador és blau» i «el primer és vermell», i $B_2$ i $V_2$, els corresponents al segon. Després de passar-hi el primer, al calaix II hi ha $7$ retoladors:

    - si el primer és blau, n'hi ha $5$ de blaus i $2$ de vermells;
    - si el primer és vermell, n'hi ha $4$ de blaus i $3$ de vermells.

    **a)** Sumem els dos camins que acaben en $V_2$:

    $$
    P(V_2)=\frac{5}{8}\cdot\frac{2}{7}+\frac{3}{8}\cdot\frac{3}{7}=\frac{10}{56}+\frac{9}{56}=\frac{19}{56}\approx 0{,}3393
    $$

    **b)** Sumem els camins $B_1$, $B_2$ i $V_1$, $V_2$:

    $$
    P(B_1\cap B_2)+P(V_1\cap V_2)=\frac{5}{8}\cdot\frac{5}{7}+\frac{3}{8}\cdot\frac{3}{7}=\frac{25}{56}+\frac{9}{56}=\frac{34}{56}=\frac{17}{28}\approx 0{,}6071
    $$

    **c)** Apliquem el teorema de Bayes:

    $$
    P(B_1\mid V_2)=\frac{P(B_1\cap V_2)}{P(V_2)}=\frac{10/56}{19/56}=\frac{10}{19}\approx 0{,}5263
    $$

---

**6.24.**
El $30\,\%$ de les pomes que arriben a una cooperativa té algun defecte. Una màquina amb càmera aparta el $92\,\%$ de les pomes defectuoses, però també el $3\,\%$ de les bones. Triem una poma a l'atzar.

**a)** Quina és la probabilitat que la màquina l'aparti?

**b)** Si la màquina l'ha apartada, quina és la probabilitat que fos bona?

**c)** Si la màquina no l'ha apartada, quina és la probabilitat que sigui defectuosa?

**d)** Interpreta els resultats dels apartats **b** i **c**: quins dos errors comet la màquina i quina conseqüència té cada un?

??? example "Mostra la solució pas a pas de l'exercici 6.24"
    Anomenem $D$: «la poma és defectuosa» i $M$: «la màquina aparta la poma». Les dades són $P(D)=0{,}3$, $P(M\mid D)=0{,}92$ i $P(M\mid\overline{D})=0{,}03$.

    **a)** Apliquem la probabilitat total:

    $$
    P(M)=0{,}3\cdot 0{,}92+0{,}7\cdot 0{,}03=0{,}276+0{,}021=0{,}297
    $$

    **b)** Apliquem el teorema de Bayes:

    $$
    P(\overline{D}\mid M)=\frac{P(\overline{D}\cap M)}{P(M)}=\frac{0{,}021}{0{,}297}\approx 0{,}0707
    $$

    **c)** Ara la condició és $\overline{M}$, amb $P(\overline{M})=1-0{,}297=0{,}703$:

    $$
    P(D\mid\overline{M})=\frac{P(D)\,P(\overline{M}\mid D)}{P(\overline{M})}=\frac{0{,}3\cdot 0{,}08}{0{,}703}=\frac{0{,}024}{0{,}703}\approx 0{,}0341
    $$

    **d)** La màquina aparta algunes pomes bones: ho són el $7{,}07\,\%$ de les apartades, que es deixen de vendre sense motiu. També en deixa passar algunes de defectuoses: ho són el $3{,}41\,\%$ de les no apartades, que arriben als clients.

---

**6.25.**
Tenim dos lots de $10$ peces. El lot $A$ té $2$ peces defectuoses i el lot $B$ en té $5$. Triem un lot a l'atzar i en traiem dues peces alhora. Totes dues són defectuoses. Quina és la probabilitat que el lot triat sigui el $B$?

??? example "Mostra la solució pas a pas de l'exercici 6.25"
    Anomenem $A$: «hem triat el lot $A$», $B$: «hem triat el lot $B$» i $D$: «les dues peces són defectuoses». Com que les traiem alhora, les extraccions són sense reemplaçament:

    $$
    P(D\mid A)=\frac{2}{10}\cdot\frac{1}{9}=\frac{2}{90}
    \qquad
    P(D\mid B)=\frac{5}{10}\cdot\frac{4}{9}=\frac{20}{90}
    $$

    Calculem la probabilitat total:

    $$
    P(D)=\frac{1}{2}\cdot\frac{2}{90}+\frac{1}{2}\cdot\frac{20}{90}=\frac{1}{90}+\frac{10}{90}=\frac{11}{90}\approx 0{,}1222
    $$

    Apliquem el teorema de Bayes:

    $$
    P(B\mid D)=\frac{P(B\cap D)}{P(D)}=\frac{10/90}{11/90}=\frac{10}{11}\approx 0{,}9091
    $$

### Problemes de probabilitat

**6.26.**
Un centre cívic té $150$ persones inscrites als seus tallers: $90$ hi van entre setmana i la resta, els dissabtes. Cada persona fa un sol taller. De les que hi van entre setmana, una tercera part fa ceràmica, la meitat fa fotografia i la resta fa teatre. De les que hi van els dissabtes, el $25\,\%$ fa ceràmica, el $60\,\%$ fa fotografia i la resta fa teatre.

**a)** Organitza les dades en un diagrama d'arbre o en una taula de contingència.

**b)** Quina és la probabilitat que una persona inscrita, triada a l'atzar, faci teatre?

**c)** Si una persona fa teatre, quina és la probabilitat que hi vagi entre setmana?

**d)** Si una persona hi va els dissabtes, quina és la probabilitat que **no** faci ceràmica?

**e)** Triem tres persones diferents a l'atzar. Quina és la probabilitat que totes tres hi vagin els dissabtes?

??? example "Mostra la solució pas a pas de l'exercici 6.26"
    **a)** Anomenem $S$: «hi va entre setmana», $D$: «hi va els dissabtes», $C$: «fa ceràmica», $F$: «fa fotografia» i $T$: «fa teatre». Com que coneixem el nombre de persones, fem una taula:

    | | $C$ | $F$ | $T$ | Total |
    |:---|:---:|:---:|:---:|:---:|
    | $S$ | $30$ | $45$ | $15$ | $90$ |
    | $D$ | $15$ | $36$ | $9$ | $60$ |
    | **Total** | $45$ | $81$ | $24$ | $150$ |

    **b)** Fan teatre $24$ de les $150$ persones:

    $$
    P(T)=\frac{24}{150}=0{,}16
    $$

    **c)** Mirem la columna $T$:

    $$
    P(S\mid T)=\frac{15}{24}=0{,}625
    $$

    **d)** Mirem la fila $D$:

    $$
    P(\overline{C}\mid D)=\frac{36+9}{60}=0{,}75
    $$

    També és el contrari, amb la mateixa condició, de la dada de l'enunciat: $1-0{,}25=0{,}75$.

    **e)** Les tres persones són diferents. Per tant, l'extracció és sense reemplaçament:

    $$
    P(D_1\cap D_2\cap D_3)=\frac{60}{150}\cdot\frac{59}{149}\cdot\frac{58}{148}\approx 0{,}0621
    $$

---

**6.27.**
El $40\,\%$ dels visitants d'un museu hi va entre setmana i la resta, el cap de setmana. Està satisfet de la visita el $70\,\%$ dels visitants d'entre setmana. Globalment, n'està el $64\,\%$ dels visitants.

**a)** Quin percentatge dels visitants de cap de setmana està satisfet?

**b)** Si un visitant no està satisfet, quina és la probabilitat que hagi visitat el museu el cap de setmana?

**c)** Són independents estar satisfet i visitar el museu el cap de setmana?

??? example "Mostra la solució pas a pas de l'exercici 6.27"
    Anomenem $C$: «visita el museu el cap de setmana» i $S$: «està satisfet». Sabem que

    $$
    P(\overline{C})=0{,}4
    \qquad
    P(C)=0{,}6
    \qquad
    P(S\mid\overline{C})=0{,}7
    \qquad
    P(S)=0{,}64
    $$

    **a)** Anomenem $x=P(S\mid C)$ i apliquem la probabilitat total:

    $$
    0{,}64=0{,}4\cdot 0{,}7+0{,}6x
    \quad\Longrightarrow\quad
    0{,}6x=0{,}36
    \quad\Longrightarrow\quad
    x=0{,}6
    $$

    Està satisfet el $60\,\%$ dels visitants de cap de setmana.

    **b)** La probabilitat de no estar satisfet és $P(\overline{S})=1-0{,}64=0{,}36$. Pel teorema de Bayes,

    $$
    P(C\mid\overline{S})=\frac{P(C)\,P(\overline{S}\mid C)}{P(\overline{S})}=\frac{0{,}6\cdot 0{,}4}{0{,}36}=\frac{0{,}24}{0{,}36}=\frac{2}{3}\approx 0{,}6667
    $$

    **c)** $P(S\mid C)=0{,}6$ i $P(S)=0{,}64$. Com que són diferents, els esdeveniments són **dependents**.

---

**6.28.**
Una de cada cinc vegades, la Marta va a classe a peu; la resta de vegades hi va amb autobús. Quan hi va a peu arriba tard el $30\,\%$ dels dies i, quan hi va amb autobús, el $10\,\%$. Avui ha arribat tard. Què és més probable, que hi hagi anat a peu o amb autobús? Explica per què el resultat pot sorprendre.

??? example "Mostra la solució pas a pas de l'exercici 6.28"
    Anomenem $A$: «hi va a peu» i $T$: «arriba tard». Aleshores, $\overline{A}$ és «hi va amb autobús» i

    $$
    P(A)=\frac{1}{5}=0{,}2
    \qquad
    P(T\mid A)=0{,}3
    \qquad
    P(T\mid\overline{A})=0{,}1
    $$

    Calculem la probabilitat total d'arribar tard:

    $$
    P(T)=0{,}2\cdot 0{,}3+0{,}8\cdot 0{,}1=0{,}06+0{,}08=0{,}14
    $$

    Apliquem el teorema de Bayes a cada possibilitat:

    $$
    P(A\mid T)=\frac{0{,}06}{0{,}14}\approx 0{,}4286
    \qquad
    P(\overline{A}\mid T)=\frac{0{,}08}{0{,}14}\approx 0{,}5714
    $$

    És més probable que hi hagi anat **amb autobús**. Pot sorprendre perquè a peu arriba tard el triple de vegades en proporció, però hi va amb autobús molts més dies.

---

**6.29.**
En un supermercat, el $30\,\%$ dels clients compra pa ($A$), el $40\,\%$ compra llet ($L$) i el $25\,\%$ compra totes dues coses. Un alumne ha fet aquestes afirmacions:

1. «Les dades són incorrectes, perquè $P(A\cap L)$ hauria de ser $0{,}3\cdot 0{,}4=0{,}12$.»
2. «La probabilitat que un client compri pa o llet és $0{,}3+0{,}4=0{,}7$.»
3. «Com que $P(A\mid L)=0{,}625$, la probabilitat que compri pa si no compra llet és $1-0{,}625=0{,}375$.»

Explica l'error de cada afirmació i corregeix-la.

??? example "Mostra la solució pas a pas de l'exercici 6.29"
    **1.** La igualtat $P(A\cap L)=P(A)\,P(L)$ només és certa si els esdeveniments són **independents**, i l'enunciat no ho diu. Les dades són correctes: com que $0{,}25\neq 0{,}12$, comprar pa i comprar llet són esdeveniments **dependents**.

    **2.** Els esdeveniments són compatibles i, en sumar, els clients que compren totes dues coses s'han comptat dues vegades. Cal restar la intersecció:

    $$
    P(A\cup L)=0{,}3+0{,}4-0{,}25=0{,}45
    $$

    **3.** El valor $P(A\mid L)=\frac{0{,}25}{0{,}4}=0{,}625$ és correcte, però $1-P(A\mid L)$ és $P(\overline{A}\mid L)$, la probabilitat que **no** compri pa si compra llet. Si canvia la condició, cal tornar a aplicar la definició:

    $$
    P(A\mid\overline{L})=\frac{P(A\cap\overline{L})}{P(\overline{L})}=\frac{0{,}3-0{,}25}{1-0{,}4}=\frac{0{,}05}{0{,}6}\approx 0{,}0833
    $$

## Tema 7. Distribucions de probabilitat

Quan calgui, fes servir la [taula de la distribució normal estàndard](distribucions/07_taula-normal.md).

### Variables aleatòries

**7.1.**
Indica si cada variable aleatòria és discreta o contínua i justifica-ho:

**a)** Nombre de missatges que rep una persona en un dia.

**b)** Temps que triga un autobús a fer la seva ruta.

**c)** Nombre de gols que es marquen en un partit.

**d)** Quantitat de pluja que cau en un mes, en litres per metre quadrat.

**e)** Nombre de vegades que cal llançar un dau fins que surt un sis.

??? example "Mostra la solució pas a pas de l'exercici 7.1"
    **a)** **Discreta**: es compta. Pot prendre els valors $0,1,2,3\ldots$

    **b)** **Contínua**: es mesura. El temps pot ser qualsevol valor d'un interval.

    **c)** **Discreta**: es compta.

    **d)** **Contínua**: es mesura.

    **e)** **Discreta**: es compta. Els valors possibles són $1,2,3\ldots$ No hi ha un valor màxim, però es poden escriure en una llista.

---

**7.2.**
Una ruleta té quatre sectors iguals numerats de l'$1$ al $4$. La fem girar dues vegades i anomenem $X$: «el nombre més gran dels dos que han sortit». Si surt dues vegades el mateix nombre, $X$ és aquest nombre.

**a)** Escriu la funció de probabilitat de $X$ i representa-la en un diagrama de barres.

**b)** Escriu la funció de distribució i representa-la.

**c)** Calcula $P(X\leq 2)$ i $P(X>2)$.

??? example "Mostra la solució pas a pas de l'exercici 7.2"
    **a)** Hi ha $4\cdot 4=16$ resultats equiprobables. Els classifiquem en una taula de doble entrada, amb el valor de $X$ de cada cas:

    | | $1$ | $2$ | $3$ | $4$ |
    |:---:|:---:|:---:|:---:|:---:|
    | $1$ | $1$ | $2$ | $3$ | $4$ |
    | $2$ | $2$ | $2$ | $3$ | $4$ |
    | $3$ | $3$ | $3$ | $3$ | $4$ |
    | $4$ | $4$ | $4$ | $4$ | $4$ |

    Comptem quantes vegades surt cada valor i dividim entre $16$. A la mateixa taula hi acumulem les probabilitats:

    | $x$ | $1$ | $2$ | $3$ | $4$ |
    |:---|:---:|:---:|:---:|:---:|
    | $f(x)=P(X=x)$ | $0{,}0625$ | $0{,}1875$ | $0{,}3125$ | $0{,}4375$ |
    | $F(x)=P(X\leq x)$ | $0{,}0625$ | $0{,}25$ | $0{,}5625$ | $1$ |

    Les probabilitats sumen $1$.

    **b)** La funció de distribució és constant entre dos valors consecutius:

    $$
    F(x)=
    \begin{cases}
    0 & \text{si } x<1\\
    0{,}0625 & \text{si } 1\leq x<2\\
    0{,}25 & \text{si } 2\leq x<3\\
    0{,}5625 & \text{si } 3\leq x<4\\
    1 & \text{si } x\geq 4
    \end{cases}
    $$

    <figure markdown="span">
      ![Diagrama de barres de la funció de probabilitat, amb barres cada vegada més altes de l'1 al 4, i funció de distribució en forma d'escala](../img/distribucions/fig_7_12_ruleta_maxim.svg?v=1){ width="680" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_12_ruleta_maxim.tex">Figura 7.12.</a></strong> Funció de probabilitat i funció de distribució de l'exercici 7.2.</figcaption>
    </figure>

    **c)** La primera probabilitat és el valor de $F$ en $2$ i la segona és la del contrari:

    $$
    P(X\leq 2)=F(2)=0{,}25
    \qquad\qquad
    P(X>2)=1-0{,}25=0{,}75
    $$

---

**7.3.**
El nombre de cafès que pren en un dia un treballador d'una empresa, $X$, té la funció de probabilitat següent:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $P(X=x)$ | $0{,}12$ | $0{,}28$ | $2k$ | $k$ | $0{,}15$ |

**a)** Calcula $k$.

**b)** Triem un treballador a l'atzar. Quina és la probabilitat que prengui, com a mínim, tres cafès?

**c)** Quina és la probabilitat que en prengui menys de tres?

**d)** Si sabem que pren cafè, quina és la probabilitat que en prengui quatre?

??? example "Mostra la solució pas a pas de l'exercici 7.3"
    **a)** La suma de les probabilitats és $1$:

    $$
    0{,}12+0{,}28+2k+k+0{,}15=1
    \quad\Longrightarrow\quad
    3k=0{,}45
    \quad\Longrightarrow\quad
    k=0{,}15
    $$

    Per tant, $P(X=2)=0{,}3$ i $P(X=3)=0{,}15$.

    **b)** $P(X\geq 3)=P(X=3)+P(X=4)=0{,}15+0{,}15=0{,}3$.

    **c)** És el contrari de l'apartat anterior: $P(X<3)=1-0{,}3=0{,}7$.

    **d)** «Pren cafè» vol dir $X\geq 1$:

    $$
    P(X=4\mid X\geq 1)=\frac{P(X=4)}{P(X\geq 1)}=\frac{0{,}15}{1-0{,}12}=\frac{0{,}15}{0{,}88}\approx 0{,}1705
    $$

---

**7.4.**
D'una variable aleatòria discreta $X$, que pren els valors $1$, $2$, $3$ i $4$, en coneixem la funció de distribució:

| $x$ | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|
| $F(x)$ | $0{,}2$ | $0{,}55$ | $0{,}85$ | $1$ |

**a)** Troba la funció de probabilitat.

**b)** Calcula $P(2\leq X\leq 3)$ i $F(2{,}7)$.

**c)** Un company diu que una altra variable té $F(1)=0{,}3$, $F(2)=0{,}6$, $F(3)=0{,}5$ i $F(4)=1$. Per què no és possible?

??? example "Mostra la solució pas a pas de l'exercici 7.4"
    **a)** $F$ acumula les probabilitats. Per recuperar cada probabilitat, restem dos valors consecutius de $F$:

    $$
    \begin{aligned}
    P(X=1)&=0{,}2\\
    P(X=2)&=0{,}55-0{,}2=0{,}35\\
    P(X=3)&=0{,}85-0{,}55=0{,}3\\
    P(X=4)&=1-0{,}85=0{,}15
    \end{aligned}
    $$

    **b)** Sumem les probabilitats de $2$ i de $3$:

    $$
    P(2\leq X\leq 3)=0{,}35+0{,}3=0{,}65
    $$

    La variable no pren cap valor entre $2$ i $2{,}7$. Per tant, $F(2{,}7)=P(X\leq 2{,}7)=F(2)=0{,}55$.

    **c)** Perquè $F$ no pot disminuir: en passar de $2$ a $3$ afegim la probabilitat $P(X=3)$, que no pot ser negativa. Amb aquestes dades tindríem $P(X=3)=0{,}5-0{,}6=-0{,}1$.

### Distribució binomial

**7.5.**
Explica si cada variable segueix una distribució binomial. Si és així, escriu-ne els paràmetres.

**a)** Una fàbrica produeix cada dia milers de piles i el $2\,\%$ són defectuoses. Triem $20$ piles a l'atzar i $X$ compta les defectuoses.

**b)** En un grup de $10$ persones n'hi ha $4$ que parlen francès. Triem $3$ persones diferents i $X$ compta les que parlen francès.

**c)** Llancem un dau equilibrat $12$ vegades i $X$ compta els resultats múltiples de $3$.

**d)** Un comercial truca a clients fins que aconsegueix una venda i $X$ compta les trucades que ha fet.

??? example "Mostra la solució pas a pas de l'exercici 7.5"
    **a)** **Sí.** Hi ha $20$ intents, cada pila és defectuosa o no i, com que la producció és molt gran, la probabilitat gairebé no canvia d'una pila a la següent: $X\sim B(20;\,0{,}02)$.

    **b)** **No.** Triem persones diferents d'un grup petit. La probabilitat que la segona parli francès depèn de si la primera en parlava o no; per tant, les eleccions no són independents.

    **c)** **Sí.** Hi ha $12$ llançaments independents i els múltiples de $3$ són el $3$ i el $6$, de manera que $p=\frac{2}{6}=\frac{1}{3}$ en tots: $X\sim B\left(12,\frac{1}{3}\right)$.

    **d)** **No.** El nombre de trucades no és fix: depèn de quan aconsegueix la venda.

---

**7.6.**
Sigui $X\sim B(6;\,0{,}35)$. Calcula:

**a)** $P(X=2)$

**b)** $P(X\geq 1)$

**c)** $P(X\leq 2)$

**d)** $P(X>4)$

??? example "Mostra la solució pas a pas de l'exercici 7.6"
    Tenim $n=6$, $p=0{,}35$ i $q=0{,}65$.

    **a)** Apliquem la fórmula:

    $$
    P(X=2)=\binom{6}{2}\cdot 0{,}35^2\cdot 0{,}65^4=15\cdot 0{,}35^2\cdot 0{,}65^4\approx 0{,}3280
    $$

    **b)** Fem servir el contrari:

    $$
    P(X\geq 1)=1-P(X=0)=1-0{,}65^6\approx 0{,}9246
    $$

    **c)** Sumem tres probabilitats:

    $$
    \begin{aligned}
    P(X\leq 2)&=P(X=0)+P(X=1)+P(X=2)\\
    &=0{,}65^6+6\cdot 0{,}35\cdot 0{,}65^5+15\cdot 0{,}35^2\cdot 0{,}65^4\\
    &\approx 0{,}6471
    \end{aligned}
    $$

    **d)** «Més de $4$» vol dir $5$ o $6$:

    $$
    P(X>4)=P(X=5)+P(X=6)=6\cdot 0{,}35^5\cdot 0{,}65+0{,}35^6\approx 0{,}0223
    $$

---

**7.7.**
Un qüestionari té $8$ preguntes amb $3$ respostes possibles cadascuna, de les quals només una és correcta. Una persona que no en sap cap respon a l'atzar.

**a)** Quina és la probabilitat que encerti exactament tres preguntes?

**b)** Quina és la probabilitat que n'encerti, com a mínim, la meitat?

**c)** Quantes esperem que n'encerti?

??? example "Mostra la solució pas a pas de l'exercici 7.7"
    Anomenem $X$: «nombre de respostes encertades». Les respostes són independents i la probabilitat d'encertar-ne una és sempre $\frac{1}{3}$. Per tant, $X\sim B\left(8,\frac{1}{3}\right)$, amb $q=\frac{2}{3}$.

    **a)** Hi ha $3$ encerts i $5$ errors:

    $$
    P(X=3)=\binom{8}{3}\left(\frac{1}{3}\right)^3\left(\frac{2}{3}\right)^5=56\cdot\frac{1}{27}\cdot\frac{32}{243}=\frac{1792}{6561}\approx 0{,}2731
    $$

    **b)** La meitat de les preguntes són $4$. Calculem $P(X\geq 4)$ amb el contrari, perquè només té quatre sumands:

    $$
    \begin{aligned}
    P(X\leq 3)&=\left(\frac{2}{3}\right)^8+8\cdot\frac{1}{3}\left(\frac{2}{3}\right)^7+28\left(\frac{1}{3}\right)^2\left(\frac{2}{3}\right)^6+56\left(\frac{1}{3}\right)^3\left(\frac{2}{3}\right)^5\\
    &\approx 0{,}7414
    \end{aligned}
    $$

    $$
    P(X\geq 4)=1-P(X\leq 3)\approx 1-0{,}7414=0{,}2586
    $$

    **c)** La mitjana és $\mu=n\,p=8\cdot\frac{1}{3}\approx 2{,}67$. Esperem que encerti entre dues i tres preguntes.

---

**7.8.**
Un planter sembra les llavors en safates de $12$ compartiments, amb una llavor a cadascun. Cada llavor germina amb probabilitat $0{,}9$, independentment de les altres. Una safata es posa a la venda si hi han germinat, com a mínim, $10$ llavors.

**a)** Quina és la probabilitat que en una safata germinin totes les llavors?

**b)** Quina és la probabilitat que una safata es posi a la venda?

**c)** Si se sembren $4$ safates, quina és la probabilitat que se'n puguin vendre exactament $3$?

??? example "Mostra la solució pas a pas de l'exercici 7.8"
    Anomenem $X$: «nombre de llavors que germinen en una safata». Sabem que $X\sim B(12;\,0{,}9)$, amb $q=0{,}1$.

    **a)** Han de germinar les $12$:

    $$
    P(X=12)=0{,}9^{12}\approx 0{,}2824
    $$

    **b)** Sumem les probabilitats de $10$, $11$ i $12$:

    $$
    \begin{aligned}
    P(X\geq 10)&=\binom{12}{10}\cdot 0{,}9^{10}\cdot 0{,}1^2+\binom{12}{11}\cdot 0{,}9^{11}\cdot 0{,}1+0{,}9^{12}\\
    &=66\cdot 0{,}9^{10}\cdot 0{,}1^2+12\cdot 0{,}9^{11}\cdot 0{,}1+0{,}9^{12}\\
    &\approx 0{,}2301+0{,}3766+0{,}2824=0{,}8891
    \end{aligned}
    $$

    **c)** Ara comptem safates, no llavors. Anomenem $Y$: «nombre de safates, entre les $4$, que es poden vendre». La probabilitat d'èxit és la de l'apartat anterior: $Y\sim B(4;\,0{,}8891)$.

    $$
    P(Y=3)=\binom{4}{3}\cdot 0{,}8891^3\cdot 0{,}1109=4\cdot 0{,}8891^3\cdot 0{,}1109\approx 0{,}3118
    $$

---

**7.9.**
Una variable binomial té mitjana $12$ i desviació típica $3$. Troba'n els paràmetres $n$ i $p$.

??? example "Mostra la solució pas a pas de l'exercici 7.9"
    Sabem que $n\,p=12$ i que $\sqrt{n\,p\,q}=3$. Elevem la segona igualtat al quadrat i hi substituïm la primera:

    $$
    n\,p\,q=9
    \quad\Longrightarrow\quad
    12q=9
    \quad\Longrightarrow\quad
    q=0{,}75
    $$

    Per tant, $p=1-0{,}75=0{,}25$. De la mitjana obtenim $n$:

    $$
    0{,}25n=12
    \quad\Longrightarrow\quad
    n=48
    $$

    La variable segueix una $B(48;\,0{,}25)$.

---

**7.10.**
Cada vegada que la Júlia truca a un concurs de ràdio, la probabilitat que entri en antena és $0{,}2$, independentment de les altres trucades.

**a)** Quina és la probabilitat que entri en antena, com a mínim, una vegada si fa $5$ trucades?

**b)** Quantes trucades ha de fer, com a mínim, perquè aquesta probabilitat superi el $95\,\%$?

??? example "Mostra la solució pas a pas de l'exercici 7.10"
    Anomenem $X$: «nombre de vegades que entra en antena». Si fa $n$ trucades, $X\sim B(n;\,0{,}2)$ i

    $$
    P(X\geq 1)=1-P(X=0)=1-0{,}8^n
    $$

    **a)** Amb $n=5$:

    $$
    P(X\geq 1)=1-0{,}8^5=1-0{,}32768\approx 0{,}6723
    $$

    **b)** Busquem el primer valor de $n$ que compleix

    $$
    1-0{,}8^n>0{,}95
    \quad\Longrightarrow\quad
    0{,}8^n<0{,}05
    $$

    Ho provem amb la calculadora. Com que $0{,}8^n$ disminueix quan $n$ augmenta, només cal trobar on baixa de $0{,}05$:

    $$
    0{,}8^{13}\approx 0{,}0550>0{,}05
    \qquad\qquad
    0{,}8^{14}\approx 0{,}0440<0{,}05
    $$

    Ha de fer, com a mínim, **$14$ trucades**.

---

**7.11.**
La figura mostra els diagrames de barres de tres distribucions binomials amb $n=8$.

<figure markdown="span">
  ![Tres diagrames de barres: en A les barres més altes són al 5 i al 6; en B, a l'1 i al 2; en C, la barra més alta és al 4 i el diagrama és simètric](../img/distribucions/fig_7_13_tres_binomials.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_13_tres_binomials.tex">Figura 7.13.</a></strong> Distribucions de l'exercici 7.11.</figcaption>
</figure>

**a)** Relaciona cada diagrama amb la seva distribució: $B(8;\,0{,}2)$, $B(8;\,0{,}5)$ i $B(8;\,0{,}7)$. Justifica-ho.

**b)** Calcula la mitjana de cadascuna. Ha de ser un dels valors que pot prendre la variable?

**c)** Quina de les tres té la desviació típica més gran?

??? example "Mostra la solució pas a pas de l'exercici 7.11"
    **a)** Com més gran és $p$, més èxits esperem i més a la dreta són les barres altes. Per tant, **A** és $B(8;\,0{,}7)$, **B** és $B(8;\,0{,}2)$ i **C** és $B(8;\,0{,}5)$, que és simètrica perquè l'èxit i el fracàs tenen la mateixa probabilitat.

    **b)** Apliquem $\mu=n\,p$:

    $$
    \mu_A=8\cdot 0{,}7=5{,}6
    \qquad
    \mu_B=8\cdot 0{,}2=1{,}6
    \qquad
    \mu_C=8\cdot 0{,}5=4
    $$

    No cal que sigui un valor possible: mai no hi haurà $5{,}6$ èxits. La mitjana indica al voltant de quin valor es concentren els resultats.

    **c)** Apliquem $\sigma=\sqrt{n\,p\,q}$:

    $$
    \begin{aligned}
    \sigma_A&=\sqrt{8\cdot 0{,}7\cdot 0{,}3}=\sqrt{1{,}68}\approx 1{,}296\\
    \sigma_B&=\sqrt{8\cdot 0{,}2\cdot 0{,}8}=\sqrt{1{,}28}\approx 1{,}131\\
    \sigma_C&=\sqrt{8\cdot 0{,}5\cdot 0{,}5}=\sqrt{2}\approx 1{,}414
    \end{aligned}
    $$

    La més dispersa és la **C**.

### Distribució normal

**7.12.**
Sigui $Z\sim N(0,1)$. Dibuixa l'àrea corresponent i calcula:

**a)** $P(Z\leq 1{,}36)$

**b)** $P(Z\geq 0{,}75)$

**c)** $P(Z\leq -1{,}12)$

**d)** $P(Z\geq -0{,}4)$

**e)** $P(0{,}5\leq Z\leq 1{,}25)$

**f)** $P(-1{,}5\leq Z\leq 0{,}28)$

??? example "Mostra la solució pas a pas de l'exercici 7.12"
    **a)** Es llegeix directament a la taula: $P(Z\leq 1{,}36)=0{,}9131$.

    **b)** És l'àrea a la dreta d'un valor positiu:

    $$
    P(Z\geq 0{,}75)=1-P(Z\leq 0{,}75)=1-0{,}7734=0{,}2266
    $$

    **c)** És l'àrea a l'esquerra d'un valor negatiu:

    $$
    P(Z\leq -1{,}12)=1-P(Z\leq 1{,}12)=1-0{,}8686=0{,}1314
    $$

    **d)** És l'àrea a la dreta d'un valor negatiu. Per simetria,

    $$
    P(Z\geq -0{,}4)=P(Z\leq 0{,}4)=0{,}6554
    $$

    **e)** Restem les àrees acumulades:

    $$
    P(0{,}5\leq Z\leq 1{,}25)=P(Z\leq 1{,}25)-P(Z\leq 0{,}5)=0{,}8944-0{,}6915=0{,}2029
    $$

    **f)** L'extrem esquerre és negatiu:

    $$
    \begin{aligned}
    P(-1{,}5\leq Z\leq 0{,}28)&=P(Z\leq 0{,}28)-P(Z\leq -1{,}5)\\
    &=P(Z\leq 0{,}28)-\big(1-P(Z\leq 1{,}5)\big)\\
    &=0{,}6103-(1-0{,}9332)=0{,}5435
    \end{aligned}
    $$

---

**7.13.**
Sigui $Z\sim N(0,1)$. Troba el valor de $z$ en cada cas:

**a)** $P(Z\leq z)=0{,}85$

**b)** $P(Z\geq z)=0{,}6$

**c)** $P(-z\leq Z\leq z)=0{,}6$

??? example "Mostra la solució pas a pas de l'exercici 7.13"
    **a)** Busquem $0{,}85$ a l'interior de la taula. El valor més proper és $0{,}8508$. Per tant, $z\approx 1{,}04$.

    **b)** L'àrea a la dreta de $z$ és més gran que $0{,}5$, de manera que $z$ és negatiu. Per simetria,

    $$
    P(Z\leq -z)=P(Z\geq z)=0{,}6
    $$

    El valor més proper és $0{,}5987$. Per tant, $-z\approx 0{,}25$ i $z\approx -0{,}25$.

    **c)** Fora de l'interval queda $1-0{,}6=0{,}4$, la meitat a cada costat. Així, a l'esquerra de $z$ hi ha l'àrea central i la cua esquerra:

    $$
    P(Z\leq z)=0{,}6+0{,}2=0{,}8
    \quad\Longrightarrow\quad
    z\approx 0{,}84
    $$

---

**7.14.**
La figura mostra les campanes de tres variables normals, $A$, $B$ i $C$.

<figure markdown="span">
  ![Tres campanes: A té el màxim en 10 i és estreta i alta; B té el màxim en 10 i és ampla i baixa; C té el màxim en 14 i la mateixa forma que B](../img/distribucions/fig_7_14_tres_normals.svg?v=1){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_14_tres_normals.tex">Figura 7.14.</a></strong> Distribucions de l'exercici 7.14.</figcaption>
</figure>

**a)** Les distribucions són $N(10,1)$, $N(10,2)$ i $N(14,2)$. Quina correspon a cada campana?

**b)** Sense fer cap càlcul, compara $P(A>10)$ i $P(B>10)$.

**c)** Ordena de més petita a més gran les probabilitats $P(A>12)$, $P(B>12)$ i $P(C>12)$. Comprova-ho després amb la taula.

??? example "Mostra la solució pas a pas de l'exercici 7.14"
    **a)** La posició del màxim indica la mitjana i l'amplada, la desviació típica. $A$ i $B$ tenen el màxim en $10$, i $A$ és més estreta: $A\sim N(10,1)$ i $B\sim N(10,2)$. $C$ té el màxim en $14$: $C\sim N(14,2)$.

    **b)** Són iguals. En totes dues la mitjana és $10$ i, per simetria, la meitat de l'àrea queda a la dreta: $P(A>10)=P(B>10)=0{,}5$.

    **c)** A la dreta de $12$, la campana $A$ gairebé no té àrea, la $B$ en té menys de la meitat i la $C$ en té més de la meitat. Per tant, $P(A>12)<P(B>12)<P(C>12)$. Ho comprovem tipificant:

    $$
    \begin{aligned}
    P(A>12)&=P\left(Z>\frac{12-10}{1}\right)=P(Z>2)=1-0{,}9772=0{,}0228\\
    P(B>12)&=P\left(Z>\frac{12-10}{2}\right)=P(Z>1)=1-0{,}8413=0{,}1587\\
    P(C>12)&=P\left(Z>\frac{12-14}{2}\right)=P(Z>-1)=P(Z<1)=0{,}8413
    \end{aligned}
    $$

---

**7.15.**
En un examen, un alumne ha escrit aquestes afirmacions. Digues si cadascuna és certa o falsa i corregeix les falses.

1. «$P(Z\leq -0{,}6)=-0{,}7257$, perquè $P(Z\leq 0{,}6)=0{,}7257$.»
2. «$P(Z\geq 1{,}4)=0{,}9192$, perquè és el valor que surt a la taula.»
3. «Si $X$ és normal, $P(X<20)=P(X\leq 20)$.»
4. «Si una variable normal té mitjana $30$ i variància $16$, escrivim $X\sim N(30,16)$.»

??? example "Mostra la solució pas a pas de l'exercici 7.15"
    **1.** **Falsa.** Una probabilitat no pot ser negativa. L'àrea a l'esquerra de $-0{,}6$ és igual que la de la dreta de $0{,}6$:

    $$
    P(Z\leq -0{,}6)=1-P(Z\leq 0{,}6)=1-0{,}7257=0{,}2743
    $$

    **2.** **Falsa.** La taula dona l'àrea a l'esquerra. A la dreta d'un valor positiu n'hi ha menys de $0{,}5$:

    $$
    P(Z\geq 1{,}4)=1-0{,}9192=0{,}0808
    $$

    **3.** **Certa.** En una variable contínua, $P(X=20)=0$ i no importa si hi incloem l'extrem.

    **4.** **Falsa.** El segon paràmetre és la desviació típica, $\sigma=\sqrt{16}=4$. Per tant, $X\sim N(30,4)$.

### Tipificació de la variable

**7.16.**
El temps que triguen els participants d'una cursa popular segueix una distribució normal de mitjana $52$ minuts i desviació típica $6$ minuts. Triem un participant a l'atzar. Calcula la probabilitat que hagi trigat:

**a)** menys de $45$ minuts;

**b)** més d'una hora;

**c)** entre $50$ i $55$ minuts.

**d)** Si hi han participat $1200$ persones, quantes esperem que hagin trigat menys de $40$ minuts?

??? example "Mostra la solució pas a pas de l'exercici 7.16"
    Anomenem $X$: «temps d'un participant, en minuts». Sabem que $X\sim N(52,6)$.

    **a)** Tipifiquem:

    $$
    P(X<45)=P\left(Z<\frac{45-52}{6}\right)\approx P(Z<-1{,}17)=1-0{,}8790=0{,}1210
    $$

    **b)** Una hora són $60$ minuts:

    $$
    P(X>60)=P\left(Z>\frac{60-52}{6}\right)\approx P(Z>1{,}33)=1-0{,}9082=0{,}0918
    $$

    **c)** Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(50<X<55)&=P\left(\frac{50-52}{6}<Z<\frac{55-52}{6}\right)\approx P(-0{,}33<Z<0{,}5)\\
    &=P(Z<0{,}5)-\big(1-P(Z<0{,}33)\big)\\
    &=0{,}6915-(1-0{,}6293)=0{,}3208
    \end{aligned}
    $$

    **d)** Calculem primer la probabilitat:

    $$
    P(X<40)=P\left(Z<\frac{40-52}{6}\right)=P(Z<-2)=1-0{,}9772=0{,}0228
    $$

    Esperem que siguin $1200\cdot 0{,}0228=27{,}36$, és a dir, unes $27$ persones.

---

**7.17.**
La durada de la bateria d'un model d'ordinador portàtil segueix una distribució normal de mitjana $14$ hores i desviació típica $1{,}5$ hores.

**a)** El fabricant vol anunciar una durada que superin el $90\,\%$ de les bateries. Quina ha d'anunciar?

**b)** Quina durada superen només el $25\,\%$ de les bateries?

??? example "Mostra la solució pas a pas de l'exercici 7.17"
    Anomenem $X$: «durada d'una bateria, en hores». Sabem que $X\sim N(14;\,1{,}5)$.

    **a)** Busquem $x$ amb $P(X>x)=0{,}9$. A l'esquerra hi queda el $10\,\%$, de manera que $x$ és més petit que la mitjana i $z$ és negatiu:

    $$
    P(Z\leq -z)=0{,}9
    \quad\Longrightarrow\quad
    -z\approx 1{,}28
    \quad\Longrightarrow\quad
    z\approx -1{,}28
    $$

    Aïllem $x$:

    $$
    x=\mu+z\,\sigma=14-1{,}28\cdot 1{,}5=12{,}08
    $$

    Pot anunciar una durada d'unes **$12$ hores**.

    **b)** Ara volem $P(X>x)=0{,}25$, és a dir, $P(X\leq x)=0{,}75$:

    $$
    P(Z\leq z)=0{,}75
    \quad\Longrightarrow\quad
    z\approx 0{,}67
    \quad\Longrightarrow\quad
    x=14+0{,}67\cdot 1{,}5=15{,}005
    $$

    Només el $25\,\%$ de les bateries dura més de $15$ hores, aproximadament.

---

**7.18.**
Una màquina omple ampolles d'oli. El volum segueix una distribució normal de mitjana $1005\,\text{ml}$ i el $2{,}28\,\%$ de les ampolles conté menys de $1000\,\text{ml}$.

**a)** Troba la desviació típica.

**b)** La màquina es desajusta i la desviació típica passa a ser de $4\,\text{ml}$. A quina mitjana s'ha de regular perquè el percentatge d'ampolles amb menys de $1000\,\text{ml}$ continuï sent el $2{,}28\,\%$?

??? example "Mostra la solució pas a pas de l'exercici 7.18"
    Anomenem $X$: «volum d'una ampolla, en mil·lilitres».

    **a)** Sabem que $X\sim N(1005,\sigma)$ i que $P(X<1000)=0{,}0228$. Com que $1000$ és més petit que la mitjana, el seu valor tipificat és negatiu:

    $$
    P(Z\leq -z)=1-0{,}0228=0{,}9772
    \quad\Longrightarrow\quad
    -z=2
    \quad\Longrightarrow\quad
    z=-2
    $$

    Igualem $z$ a l'expressió tipificada:

    $$
    \frac{1000-1005}{\sigma}=-2
    \quad\Longrightarrow\quad
    \sigma=\frac{-5}{-2}=2{,}5
    $$

    La desviació típica és de $2{,}5\,\text{ml}$.

    **b)** El valor de $z$ és el mateix, però ara coneixem $\sigma=4$ i busquem $\mu$:

    $$
    \frac{1000-\mu}{4}=-2
    \quad\Longrightarrow\quad
    1000-\mu=-8
    \quad\Longrightarrow\quad
    \mu=1008
    $$

    S'ha de regular a una mitjana de $1008\,\text{ml}$. Com que la màquina és menys precisa, s'hi ha de posar més oli per mantenir el mateix percentatge.

---

**7.19.**
El temps que passen els clients en un restaurant segueix una distribució normal. El $84{,}13\,\%$ hi passa menys de $50$ minuts i només el $2{,}28\,\%$ hi passa menys de $35$ minuts. Calcula'n la mitjana i la desviació típica.

??? example "Mostra la solució pas a pas de l'exercici 7.19"
    Anomenem $X$: «temps que passa un client al restaurant, en minuts». Sabem que $X\sim N(\mu,\sigma)$.

    A partir de cada percentatge trobem un valor de $z$:

    $$
    P(X<50)=0{,}8413
    \quad\Longrightarrow\quad
    z_1=1
    $$

    $$
    P(X<35)=0{,}0228
    \quad\Longrightarrow\quad
    P(Z\leq -z_2)=0{,}9772
    \quad\Longrightarrow\quad
    z_2=-2
    $$

    Amb la tipificació obtenim un sistema:

    $$
    \left.
    \begin{aligned}
    \frac{50-\mu}{\sigma}&=1\\
    \frac{35-\mu}{\sigma}&=-2
    \end{aligned}
    \right\}
    \quad\Longrightarrow\quad
    \left.
    \begin{aligned}
    50-\mu&=\sigma\\
    35-\mu&=-2\sigma
    \end{aligned}
    \right\}
    $$

    Restem la segona equació de la primera:

    $$
    15=3\sigma
    \quad\Longrightarrow\quad
    \sigma=5
    \quad\Longrightarrow\quad
    \mu=50-5=45
    $$

    La mitjana és de $45$ minuts i la desviació típica, de $5$ minuts.

---

**7.20.**
La longitud de les barres de pa d'un forn segueix una distribució normal de mitjana $55\,\text{cm}$ i desviació típica $2\,\text{cm}$.

**a)** Troba l'interval característic corresponent al $90\,\%$ de les barres.

**b)** Troba el corresponent al $99\,\%$. Per què és més ample?

**c)** És estrany que una barra faci $61\,\text{cm}$?

??? example "Mostra la solució pas a pas de l'exercici 7.20"
    Anomenem $X$: «longitud d'una barra, en centímetres». Sabem que $X\sim N(55,2)$.

    **a)** Amb $1-\alpha=0{,}9$, tenim $\frac{\alpha}{2}=0{,}05$:

    $$
    P(Z\leq z_{\alpha/2})=0{,}95
    \quad\Longrightarrow\quad
    z_{\alpha/2}=1{,}645
    $$

    $$
    (55-1{,}645\cdot 2,\;55+1{,}645\cdot 2)=(51{,}71;\,58{,}29)
    $$

    **b)** Amb $1-\alpha=0{,}99$, tenim $\frac{\alpha}{2}=0{,}005$:

    $$
    P(Z\leq z_{\alpha/2})=0{,}995
    \quad\Longrightarrow\quad
    z_{\alpha/2}=2{,}575
    $$

    $$
    (55-2{,}575\cdot 2,\;55+2{,}575\cdot 2)=(49{,}85;\,60{,}15)
    $$

    És més ample perquè ha de contenir més barres: per agafar una proporció més gran de l'àrea, ens hem d'allunyar més de la mitjana.

    **c)** Sí. El $99\,\%$ de les barres fa entre $49{,}85$ i $60{,}15\,\text{cm}$, i $61\,\text{cm}$ queda fora d'aquest interval.

---

**7.21.**
La temperatura de les neveres d'un supermercat segueix una distribució normal de mitjana $4\,^\circ\text{C}$ i desviació típica $0{,}5\,^\circ\text{C}$. Sense fer servir la taula, a partir de $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, calcula la probabilitat que una nevera estigui:

**a)** entre $3{,}02$ i $4{,}98\,^\circ\text{C}$;

**b)** per sota de $3{,}02\,^\circ\text{C}$;

**c)** entre $4$ i $4{,}98\,^\circ\text{C}$;

**d)** per sota de $4{,}98\,^\circ\text{C}$.

??? example "Mostra la solució pas a pas de l'exercici 7.21"
    Anomenem $X$: «temperatura d'una nevera, en graus Celsius». Sabem que $X\sim N(4;\,0{,}5)$. Tipifiquem els dos valors que hi surten:

    $$
    \frac{3{,}02-4}{0{,}5}=-1{,}96
    \qquad\qquad
    \frac{4{,}98-4}{0{,}5}=1{,}96
    $$

    **a)** És directament la dada: $P(3{,}02\leq X\leq 4{,}98)=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

    **b)** Fora de l'interval queda $0{,}05$, repartit en dues cues iguals:

    $$
    P(X<3{,}02)=P(Z<-1{,}96)=\frac{0{,}05}{2}=0{,}025
    $$

    **c)** És la meitat dreta de l'àrea central:

    $$
    P(4\leq X\leq 4{,}98)=P(0\leq Z\leq 1{,}96)=\frac{0{,}95}{2}=0{,}475
    $$

    **d)** Traiem la cua dreta de l'àrea total:

    $$
    P(X<4{,}98)=P(Z<1{,}96)=1-0{,}025=0{,}975
    $$

### Aproximació de la binomial per la normal

**7.22.**
Indica si cada distribució es pot aproximar per una normal. En cas afirmatiu, escriu la normal corresponent.

**a)** $B(20;\,0{,}5)$

**b)** $B(200;\,0{,}01)$

**c)** $B(50;\,0{,}3)$

**d)** $B(80;\,0{,}95)$

??? example "Mostra la solució pas a pas de l'exercici 7.22"
    Cal que es compleixin les tres condicions: $n\geq 30$, $n\,p\geq 5$ i $n\,q\geq 5$.

    | Distribució | $n$ | $n\,p$ | $n\,q$ | Es pot aproximar? |
    |:---|:---:|:---:|:---:|:---|
    | $B(20;\,0{,}5)$ | $20$ | $10$ | $10$ | No, perquè $n<30$ |
    | $B(200;\,0{,}01)$ | $200$ | $2$ | $198$ | No, perquè $n\,p<5$ |
    | $B(50;\,0{,}3)$ | $50$ | $15$ | $35$ | Sí |
    | $B(80;\,0{,}95)$ | $80$ | $76$ | $4$ | No, perquè $n\,q<5$ |

    En el cas **c)**, $\mu=15$ i $\sigma=\sqrt{50\cdot 0{,}3\cdot 0{,}7}=\sqrt{10{,}5}\approx 3{,}24$. Per tant, l'aproximem per $N(15;\,3{,}24)$.

---

**7.23.**
Llancem un dau equilibrat $180$ vegades i anomenem $X$: «nombre de sisos que surten». Amb l'aproximació per la normal i la correcció de continuïtat, calcula la probabilitat que surtin:

**a)** $35$ sisos o més;

**b)** menys de $25$ sisos;

**c)** entre $25$ i $40$ sisos, tots dos inclosos;

**d)** exactament $30$ sisos.

??? example "Mostra la solució pas a pas de l'exercici 7.23"
    Sabem que $X\sim B\left(180,\frac{1}{6}\right)$. Comprovem les condicions i calculem els paràmetres:

    $$
    n=180\geq 30
    \qquad
    n\,p=30\geq 5
    \qquad
    n\,q=150\geq 5
    $$

    $$
    \mu=30
    \qquad\qquad
    \sigma=\sqrt{180\cdot\frac{1}{6}\cdot\frac{5}{6}}=\sqrt{25}=5
    $$

    Aproximem $X$ per $X'\sim N(30,5)$.

    **a)** El $35$ hi entra. Agafem tota la seva barra, des de $34{,}5$:

    $$
    \begin{aligned}
    P(X\geq 35)&\approx P(X'\geq 34{,}5)=P\left(Z\geq\frac{34{,}5-30}{5}\right)\\
    &=P(Z\geq 0{,}9)=1-0{,}8159=0{,}1841
    \end{aligned}
    $$

    **b)** El $25$ no hi entra. L'àrea acaba a $24{,}5$:

    $$
    \begin{aligned}
    P(X<25)&\approx P(X'\leq 24{,}5)=P\left(Z\leq\frac{24{,}5-30}{5}\right)=P(Z\leq -1{,}1)\\
    &=1-0{,}8643=0{,}1357
    \end{aligned}
    $$

    **c)** Hi entren els dos extrems:

    $$
    \begin{aligned}
    P(25\leq X\leq 40)&\approx P(24{,}5\leq X'\leq 40{,}5)=P(-1{,}1\leq Z\leq 2{,}1)\\
    &=P(Z\leq 2{,}1)-\big(1-P(Z\leq 1{,}1)\big)\\
    &=0{,}9821-(1-0{,}8643)=0{,}8464
    \end{aligned}
    $$

    **d)** La barra del $30$ va de $29{,}5$ a $30{,}5$:

    $$
    \begin{aligned}
    P(X=30)&\approx P(29{,}5\leq X'\leq 30{,}5)=P(-0{,}1\leq Z\leq 0{,}1)\\
    &=0{,}5398-(1-0{,}5398)=0{,}0796
    \end{aligned}
    $$

---

**7.24.**
Una botiga en línia envia un butlletí a $10\,000$ persones. Suposem que cadascuna l'obre amb probabilitat $0{,}5$, independentment de les altres. Anomenem $X$: «nombre de persones que obren el butlletí».

**a)** Quina distribució segueix $X$? Per quina normal la podem aproximar?

**b)** Sense fer la correcció de continuïtat i a partir de $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, calcula la probabilitat que l'obrin, com a màxim, $5098$ persones.

**c)** Repeteix el càlcul amb la correcció de continuïtat i la taula. Per què els resultats gairebé no es diferencien?

??? example "Mostra la solució pas a pas de l'exercici 7.24"
    **a)** $X$ compta èxits en $10\,000$ intents independents amb la mateixa probabilitat. Per tant, $X\sim B(10\,000;\,0{,}5)$. Com que $n\geq 30$ i $n\,p=n\,q=5000\geq 5$, la podem aproximar per una normal amb

    $$
    \mu=10\,000\cdot 0{,}5=5000
    \qquad\qquad
    \sigma=\sqrt{10\,000\cdot 0{,}5\cdot 0{,}5}=\sqrt{2500}=50
    $$

    És a dir, $X'\sim N(5000,50)$.

    **b)** Tipifiquem directament el valor:

    $$
    P(X\leq 5098)\approx P(X'\leq 5098)=P\left(Z\leq\frac{5098-5000}{50}\right)=P(Z\leq 1{,}96)
    $$

    A la dreta de $1{,}96$ hi ha $\frac{1-0{,}95}{2}=0{,}025$. Per tant,

    $$
    P(X\leq 5098)\approx 1-0{,}025=0{,}975
    $$

    **c)** El $5098$ hi entra:

    $$
    \begin{aligned}
    P(X\leq 5098)&\approx P(X'\leq 5098{,}5)=P\left(Z\leq\frac{5098{,}5-5000}{50}\right)\\
    &=P(Z\leq 1{,}97)=0{,}9756
    \end{aligned}
    $$

    Mitja unitat és molt poc en comparació amb una desviació típica de $50$: el valor de $z$ només canvia en $\frac{0{,}5}{50}=0{,}01$. Com més gran és $\sigma$, menys importa la correcció.

### Problemes de distribucions

**7.25.**
L'alçada dels plançons d'un viver segueix una distribució normal de mitjana $60\,\text{cm}$ i desviació típica $8\,\text{cm}$. Els que fan més de $70\,\text{cm}$ es venen com a «extra».

**a)** Quina és la probabilitat que un plançó sigui «extra»?

**b)** Triem $6$ plançons a l'atzar. Quina és la probabilitat que n'hi hagi, com a mínim, un d'«extra»?

**c)** En una comanda de $800$ plançons, quants esperem que siguin «extra»? Quina és la probabilitat que n'hi hagi menys de $75$?

??? example "Mostra la solució pas a pas de l'exercici 7.25"
    **a)** Anomenem $X$: «alçada d'un plançó, en centímetres». Sabem que $X\sim N(60,8)$:

    $$
    P(X>70)=P\left(Z>\frac{70-60}{8}\right)=P(Z>1{,}25)=1-0{,}8944=0{,}1056
    $$

    **b)** Anomenem $Y$: «nombre de plançons “extra” entre els $6$». Sabem que $Y\sim B(6;\,0{,}1056)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}8944^6\approx 0{,}4881
    $$

    **c)** Anomenem $W$: «nombre de plançons “extra” entre els $800$». Sabem que $W\sim B(800;\,0{,}1056)$. La mitjana és $\mu=800\cdot 0{,}1056=84{,}48$: esperem que siguin uns $84$ plançons.

    Com que $n=800\geq 30$, $n\,p=84{,}48\geq 5$ i $n\,q=715{,}52\geq 5$, aproximem $W$ per una normal amb

    $$
    \sigma=\sqrt{800\cdot 0{,}1056\cdot 0{,}8944}\approx 8{,}692
    $$

    «Menys de $75$» no inclou el $75$. L'àrea acaba a $74{,}5$:

    $$
    \begin{aligned}
    P(W<75)&\approx P(W'\leq 74{,}5)=P\left(Z\leq\frac{74{,}5-84{,}48}{8{,}692}\right)\\
    &\approx P(Z\leq -1{,}15)=1-0{,}8749=0{,}1251
    \end{aligned}
    $$

---

**7.26.**
Una fusteria necessita llistons d'entre $495$ i $510\,\text{mm}$. Té dues màquines: la longitud dels llistons que talla la primera segueix una $N(500,4)$ i la dels que talla la segona, una $N(502,6)$, en mil·límetres. Quina de les dues li convé fer servir?

??? example "Mostra la solució pas a pas de l'exercici 7.26"
    Anomenem $A$ i $B$ les longituds, en mil·límetres, dels llistons de la primera i de la segona màquina. Calculem quina proporció de llistons vàlids fa cadascuna.

    **Primera màquina**, $A\sim N(500,4)$:

    $$
    \begin{aligned}
    P(495\leq A\leq 510)&=P\left(\frac{495-500}{4}\leq Z\leq\frac{510-500}{4}\right)=P(-1{,}25\leq Z\leq 2{,}5)\\
    &=0{,}9938-(1-0{,}8944)=0{,}8882
    \end{aligned}
    $$

    **Segona màquina**, $B\sim N(502,6)$:

    $$
    \begin{aligned}
    P(495\leq B\leq 510)&=P\left(\frac{495-502}{6}\leq Z\leq\frac{510-502}{6}\right)\approx P(-1{,}17\leq Z\leq 1{,}33)\\
    &=0{,}9082-(1-0{,}8790)=0{,}7872
    \end{aligned}
    $$

    Li convé la **primera**: el $88{,}82\,\%$ dels llistons és vàlid, davant del $78{,}72\,\%$ de la segona. Encara que la mitjana de la segona és més a prop del centre de l'interval, $502{,}5\,\text{mm}$, els seus llistons són massa dispersos.

---

**7.27.**
Troba l'error de cada resolució i corregeix-la.

1. «Una de cada deu trucades d'una centraleta és una equivocació. La probabilitat que, de $20$ trucades, n'hi hagi almenys dues d'equivocades és $1-P(X=2)$.»
2. «Si $X\sim B(400;\,0{,}2)$, l'aproximem per $N(80,8)$ i $P(X>90)\approx P(X'\geq 89{,}5)$.»
3. «El pes d'uns paquets segueix una distribució normal de mitjana $70\,\text{g}$ i variància $25\,\text{g}^2$. Per tant, $P(X>80)=P\left(Z>\frac{80-70}{25}\right)=P(Z>0{,}4)=0{,}3446$.»

??? example "Mostra la solució pas a pas de l'exercici 7.27"
    **1.** El contrari d'«almenys dues» és «cap o una», no «dues». Amb $X\sim B(20;\,0{,}1)$:

    $$
    \begin{aligned}
    P(X\geq 2)&=1-P(X=0)-P(X=1)\\
    &=1-0{,}9^{20}-20\cdot 0{,}1\cdot 0{,}9^{19}\approx 0{,}6083
    \end{aligned}
    $$

    **2.** La normal és correcta, però «més de $90$» no inclou el $90$. L'àrea comença després de la seva barra, a $90{,}5$:

    $$
    \begin{aligned}
    P(X>90)&\approx P(X'\geq 90{,}5)=P\left(Z\geq\frac{90{,}5-80}{8}\right)\\
    &\approx P(Z\geq 1{,}31)=1-0{,}9049=0{,}0951
    \end{aligned}
    $$

    **3.** Cal dividir entre la desviació típica, $\sigma=\sqrt{25}=5$, no entre la variància:

    $$
    P(X>80)=P\left(Z>\frac{80-70}{5}\right)=P(Z>2)=1-0{,}9772=0{,}0228
    $$

---

**7.28.**
En una capsa hi ha dues monedes: una d'equilibrada i una de trucada, en què la probabilitat de treure cara és $0{,}8$. En triem una a l'atzar, la llancem $5$ vegades i surten $4$ cares.

**a)** Quina és la probabilitat de treure $4$ cares en $5$ llançaments amb cada moneda?

**b)** Quina és la probabilitat que hàgim triat la moneda trucada?

??? example "Mostra la solució pas a pas de l'exercici 7.28"
    Anomenem $T$: «triem la moneda trucada», $\overline{T}$: «triem l'equilibrada» i $C$: «surten $4$ cares en $5$ llançaments».

    **a)** Amb la moneda trucada, el nombre de cares segueix una $B(5;\,0{,}8)$; amb l'equilibrada, una $B(5;\,0{,}5)$:

    $$
    P(C\mid T)=\binom{5}{4}\cdot 0{,}8^4\cdot 0{,}2=0{,}4096
    \qquad
    P(C\mid\overline{T})=\binom{5}{4}\cdot 0{,}5^4\cdot 0{,}5=0{,}15625
    $$

    **b)** Triem la moneda a l'atzar: $P(T)=P(\overline{T})=0{,}5$. Apliquem la probabilitat total i el teorema de Bayes:

    $$
    P(C)=0{,}5\cdot 0{,}4096+0{,}5\cdot 0{,}15625=0{,}282925
    $$

    $$
    P(T\mid C)=\frac{P(T)\,P(C\mid T)}{P(C)}=\frac{0{,}2048}{0{,}282925}\approx 0{,}7239
    $$

    Després de veure $4$ cares, la probabilitat que sigui la moneda trucada passa de $0{,}5$ a $0{,}7239$.

## Tema 8. Inferència estadística

En aquests exercicis fem servir els valors crítics $1{,}645$ per al $90\,\%$ de confiança, $1{,}96$ per al $95\,\%$ i $2{,}58$ per al $99\,\%$. Per a les altres probabilitats, consulta la [taula de la distribució normal estàndard](distribucions/07_taula-normal.md).

### Població, mostra i mostreig

**8.1.**
Indica quina és la població, quina és la mostra i quin tipus de mostreig s'ha fet en cada cas:

**a)** Per controlar la qualitat dels $5000$ llums que fabrica en un dia, una empresa en tria el primer a l'atzar i, a partir d'aquest, un de cada $100$.

**b)** Una comarca té $12$ municipis. Per conèixer l'opinió dels seus habitants, es trien a l'atzar persones de cada municipi, en proporció a la població que té.

**c)** Una alumna vol saber quants llibres llegeixen els joves de la seva ciutat i ho pregunta als companys de l'equip de bàsquet.

**d)** D'una llista amb els $640$ socis d'un club, un ordinador en tria $50$ a l'atzar.

??? example "Mostra la solució pas a pas de l'exercici 8.1"
    **a)** La població són els $5000$ llums fabricats en un dia i la mostra, els $50$ que es trien. És un mostreig **sistemàtic**.

    **b)** La població són els habitants de la comarca i la mostra, les persones triades. És un mostreig **estratificat**: cada municipi és un estrat.

    **c)** La població són els joves de la ciutat i la mostra, els companys de l'equip. És un mostreig **de conveniència**: els ha triat perquè hi té accés, no a l'atzar.

    **d)** La població són els $640$ socis i la mostra, els $50$ triats. És un mostreig **aleatori simple**.

---

**8.2.**
Explica per què cada mostra pot estar esbiaixada i proposa una manera millor de triar-la:

**a)** Per estimar el temps mitjà que els habitants d'una ciutat triguen a arribar a la feina, es pregunta a $500$ persones en una estació de tren.

**b)** Una botiga vol conèixer la satisfacció dels seus clients i analitza les ressenyes que han deixat al web.

??? example "Mostra la solució pas a pas de l'exercici 8.2"
    **a)** Només hi ha persones que van amb tren, que segurament viuen més lluny de la feina que les que hi van a peu. El temps mitjà sortiria massa alt. Seria millor triar habitants a l'atzar a partir del padró.

    **b)** Només opinen els clients que volen fer-ho, sovint els que estan molt contents o molt enfadats. Seria millor triar a l'atzar clients de la llista de comandes i preguntar-los-ho directament.

---

**8.3.**
Un centre educatiu té $450$ alumnes d'ESO, $180$ de batxillerat i $120$ de cicles formatius. Volem triar una mostra de $50$ alumnes.

**a)** Quants n'hem de triar de cada etapa si fem un mostreig estratificat proporcional?

**b)** Si fem un mostreig sistemàtic amb la llista de tots els alumnes, cada quants n'hem de triar un? Si el primer és el número $7$, quins són els dos següents? I l'últim?

??? example "Mostra la solució pas a pas de l'exercici 8.3"
    **a)** En total hi ha $450+180+120=750$ alumnes. La mostra és

    $$
    \frac{50}{750}=\frac{1}{15}
    $$

    de la població. Triem la mateixa part de cada etapa:

    $$
    \text{ESO: }\frac{450}{15}=30
    \qquad
    \text{Batxillerat: }\frac{180}{15}=12
    \qquad
    \text{Cicles: }\frac{120}{15}=8
    $$

    Comprovem que $30+12+8=50$.

    **b)** Com que $\frac{750}{50}=15$, en triem un de cada $15$. Els següents són el $7+15=22$ i el $22+15=37$. L'últim és el que fa $50$: hem sumat $15$ quaranta-nou vegades, $7+49\cdot 15=742$.

### Distribució de la mitjana i de la proporció mostrals

**8.4.**
El pes de les taronges d'una finca segueix una distribució normal de mitjana $210\,\text{g}$ i desviació típica $30\,\text{g}$.

**a)** Quina és la probabilitat que una taronja pesi menys de $200\,\text{g}$?

**b)** Quina és la probabilitat que la mitjana dels pesos de $9$ taronges triades a l'atzar sigui inferior a $200\,\text{g}$?

**c)** Quina és la probabilitat que aquesta mitjana sigui entre $200$ i $220\,\text{g}$?

??? example "Mostra la solució pas a pas de l'exercici 8.4"
    **a)** Anomenem $X$: «pes d'una taronja, en grams». Sabem que $X\sim N(210,30)$:

    $$
    P(X<200)=P\left(Z<\frac{200-210}{30}\right)\approx P(Z<-0{,}33)=1-0{,}6293=0{,}3707
    $$

    **b)** La mitjana de les mostres de mida $9$ té desviació típica $\frac{30}{\sqrt{9}}=10$. Per tant, $\bar{X}\sim N(210,10)$:

    $$
    P(\bar{X}<200)=P\left(Z<\frac{200-210}{10}\right)=P(Z<-1)=1-0{,}8413=0{,}1587
    $$

    **c)** Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(200<\bar{X}<220)&=P(-1<Z<1)=P(Z<1)-\big(1-P(Z<1)\big)\\
    &=0{,}8413-0{,}1587=0{,}6826
    \end{aligned}
    $$

---

**8.5.**
La durada de les trucades a un servei d'atenció al client té una mitjana de $8$ minuts i una desviació típica de $5$ minuts, però no segueix una distribució normal.

**a)** Quina és la probabilitat que la durada mitjana de $100$ trucades triades a l'atzar superi els $9$ minuts?

**b)** Quina és la probabilitat que les $100$ trucades durin, entre totes, menys de $750$ minuts?

**c)** Podem calcular de la mateixa manera la probabilitat que la durada mitjana de $10$ trucades superi els $9$ minuts?

??? example "Mostra la solució pas a pas de l'exercici 8.5"
    **a)** La població no és normal, però $n=100\geq 30$. Pel teorema central del límit, la mitjana mostral segueix aproximadament una normal:

    $$
    \bar{X}\sim N\left(8,\frac{5}{\sqrt{100}}\right)=N(8;\,0{,}5)
    $$

    $$
    P(\bar{X}>9)=P\left(Z>\frac{9-8}{0{,}5}\right)=P(Z>2)=1-0{,}9772=0{,}0228
    $$

    **b)** Si el total és inferior a $750$ minuts, la mitjana és inferior a $\frac{750}{100}=7{,}5$ minuts:

    $$
    P(\bar{X}<7{,}5)=P\left(Z<\frac{7{,}5-8}{0{,}5}\right)=P(Z<-1)=1-0{,}8413=0{,}1587
    $$

    **c)** **No.** La població no és normal i la mostra és petita ($10<30$). No sabem quina distribució segueix la mitjana.

---

**8.6.**
El $10\,\%$ de la població és esquerrana. Triem $225$ persones a l'atzar.

**a)** Quina distribució segueix, aproximadament, la proporció de persones esquerranes de la mostra?

**b)** Quina és la probabilitat que aquesta proporció superi el $13\,\%$?

**c)** Quina és la probabilitat que sigui entre el $8$ i el $12\,\%$?

??? example "Mostra la solució pas a pas de l'exercici 8.6"
    **a)** Tenim $n=225\geq 30$, $n\,p=22{,}5\geq 5$ i $n\,q=202{,}5\geq 5$. La desviació típica és

    $$
    \sqrt{\frac{p\,q}{n}}=\sqrt{\frac{0{,}1\cdot 0{,}9}{225}}=\sqrt{0{,}0004}=0{,}02
    $$

    Per tant, $\hat{P}\sim N(0{,}1;\,0{,}02)$, aproximadament.

    **b)** Tipifiquem:

    $$
    P(\hat{P}>0{,}13)=P\left(Z>\frac{0{,}13-0{,}1}{0{,}02}\right)=P(Z>1{,}5)=1-0{,}9332=0{,}0668
    $$

    **c)** Els dos extrems són a una desviació típica de la mitjana:

    $$
    P(0{,}08<\hat{P}<0{,}12)=P(-1<Z<1)=0{,}8413-(1-0{,}8413)=0{,}6826
    $$

---

**8.7.**
La puntuació en un videojoc segueix una distribució normal de mitjana desconeguda $\mu$ i desviació típica $15$ punts. Volem estimar $\mu$ amb la mitjana d'una mostra.

**a)** Quina és la probabilitat que la mitjana de $9$ partides es diferenciï de $\mu$ en menys de $5$ punts?

**b)** I la de $36$ partides? Interpreta el resultat.

??? example "Mostra la solució pas a pas de l'exercici 8.7"
    Encara que no coneguem $\mu$, podem tipificar la diferència $\bar{X}-\mu$.

    **a)** La desviació típica de la mitjana mostral és $\frac{15}{\sqrt{9}}=5$:

    $$
    P(\mu-5<\bar{X}<\mu+5)=P\left(\frac{-5}{5}<Z<\frac{5}{5}\right)=P(-1<Z<1)=0{,}6826
    $$

    **b)** Ara és $\frac{15}{\sqrt{36}}=2{,}5$:

    $$
    \begin{aligned}
    P(\mu-5<\bar{X}<\mu+5)&=P\left(\frac{-5}{2{,}5}<Z<\frac{5}{2{,}5}\right)\\
    &=P(-2<Z<2)=2\cdot 0{,}9772-1=0{,}9544
    \end{aligned}
    $$

    Amb una mostra més gran, és més probable que l'estimació sigui a prop de la mitjana real.

### Interval de confiança per a la mitjana

**8.8.**
Les pulsacions en repòs dels esportistes d'una federació segueixen una distribució normal de desviació típica $8$ pulsacions per minut. En una mostra de $16$ esportistes, la mitjana és de $72$ pulsacions per minut. Troba l'interval de confiança per a la mitjana de tota la federació:

**a)** del $90\,\%$;

**b)** del $95\,\%$;

**c)** del $99\,\%$.

**d)** Què passa amb l'amplada quan augmenta el nivell de confiança?

??? example "Mostra la solució pas a pas de l'exercici 8.8"
    Les dades són $n=16$, $\bar{x}=72$ i $\sigma=8$, i la població és normal. La desviació típica de la mitjana mostral és $\frac{8}{\sqrt{16}}=2$.

    **a)** Amb $z_{\alpha/2}=1{,}645$: $\;[72-1{,}645\cdot 2;\,72+1{,}645\cdot 2]=[68{,}71;\,75{,}29]$.

    **b)** Amb $z_{\alpha/2}=1{,}96$: $\;[72-1{,}96\cdot 2;\,72+1{,}96\cdot 2]=[68{,}08;\,75{,}92]$.

    **c)** Amb $z_{\alpha/2}=2{,}58$: $\;[72-2{,}58\cdot 2;\,72+2{,}58\cdot 2]=[66{,}84;\,77{,}16]$.

    **d)** L'interval és cada vegada **més ample**: les amplades són $6{,}58$, $7{,}84$ i $10{,}32$. Guanyem confiança, però perdem precisió.

---

**8.9.**
Una guia turística diu que el preu mitjà del menú del migdia en una ciutat és de $14\,€$. En $9$ restaurants triats a l'atzar, els preus, en euros, són:

$$
14{,}5;\;13;\;15{,}5;\;16;\;14;\;15;\;13{,}5;\;16{,}5;\;17
$$

Suposem que el preu segueix una distribució normal de desviació típica $1{,}5\,€$.

**a)** Troba un interval de confiança del $95\,\%$ per al preu mitjà.

**b)** Podem afirmar que la dada de la guia és incorrecta?

??? example "Mostra la solució pas a pas de l'exercici 8.9"
    **a)** Calculem la mitjana de la mostra:

    $$
    \bar{x}=\frac{14{,}5+13+15{,}5+16+14+15+13{,}5+16{,}5+17}{9}=\frac{135}{9}=15
    $$

    La desviació típica de la mitjana mostral és $\frac{1{,}5}{\sqrt{9}}=0{,}5$. Amb $z_{\alpha/2}=1{,}96$,

    $$
    [15-1{,}96\cdot 0{,}5;\,15+1{,}96\cdot 0{,}5]=[14{,}02;\,15{,}98]
    $$

    Amb un nivell de confiança del $95\,\%$, el preu mitjà és entre $14{,}02$ i $15{,}98\,€$.

    **b)** **Sí.** $14\,€$ no pertany a l'interval, perquè és una mica més petit que l'extrem inferior. Amb un nivell de confiança del $95\,\%$, el preu mitjà és més alt del que diu la guia.

---

**8.10.**
En una mostra aleatòria de $144$ adults d'una ciutat, la mitjana d'hores de son és de $6{,}8$ hores, amb una desviació típica d'$1{,}2$ hores. Un organisme de salut recomana dormir $7$ hores.

**a)** Troba un interval de confiança del $95\,\%$ per al temps mitjà de son dels adults de la ciutat. Podem afirmar que dormen, de mitjana, menys del que es recomana?

**b)** Repeteix l'exercici amb un nivell de confiança del $99\,\%$.

**c)** Per què la conclusió no és la mateixa?

??? example "Mostra la solució pas a pas de l'exercici 8.10"
    Les dades són $n=144$, $\bar{x}=6{,}8$ i $s=1{,}2$. No coneixem la desviació típica de la població, però la mostra és gran. La desviació típica de la mitjana mostral és $\frac{1{,}2}{\sqrt{144}}=0{,}1$.

    **a)** Amb $z_{\alpha/2}=1{,}96$,

    $$
    [6{,}8-1{,}96\cdot 0{,}1;\,6{,}8+1{,}96\cdot 0{,}1]=[6{,}604;\,6{,}996]
    $$

    $7$ és més gran que tots els valors de l'interval. Amb un nivell de confiança del $95\,\%$, **podem afirmar** que dormen, de mitjana, menys de $7$ hores.

    **b)** Amb $z_{\alpha/2}=2{,}58$,

    $$
    [6{,}8-2{,}58\cdot 0{,}1;\,6{,}8+2{,}58\cdot 0{,}1]=[6{,}542;\,7{,}058]
    $$

    Ara $7$ pertany a l'interval. Amb un nivell de confiança del $99\,\%$, **no ho podem afirmar**.

    **c)** Perquè en el segon cas exigim més seguretat abans de dir que la mitjana és diferent de $7$. Per això, sempre que donem una conclusió, hem de dir amb quin nivell de confiança l'hem obtinguda.

---

**8.11.**
L'alçada de les plantes d'un hivernacle segueix una distribució normal de mitjana $80\,\text{cm}$ i desviació típica $5\,\text{cm}$.

**a)** Entre quins valors, centrats en la mitjana, hi ha l'alçada del $95\,\%$ de les plantes?

**b)** Canviem l'adob i triem a l'atzar $25$ plantes de la collita nova. Fan $82\,\text{cm}$ de mitjana. Suposant que la desviació típica és la mateixa, troba un interval de confiança del $95\,\%$ per a la nova mitjana.

**c)** Explica la diferència entre els dos intervals.

**d)** Podem afirmar que l'alçada mitjana ha canviat?

??? example "Mostra la solució pas a pas de l'exercici 8.11"
    **a)** Coneixem la població i parlem de plantes individuals: és un **interval característic**.

    $$
    [80-1{,}96\cdot 5;\,80+1{,}96\cdot 5]=[70{,}2;\,89{,}8]
    $$

    El $95\,\%$ de les plantes fa entre $70{,}2$ i $89{,}8\,\text{cm}$.

    **b)** Ara no coneixem la mitjana i l'estimem a partir d'una mostra: és un **interval de confiança**. La desviació típica de la mitjana mostral és $\frac{5}{\sqrt{25}}=1$:

    $$
    [82-1{,}96\cdot 1;\,82+1{,}96\cdot 1]=[80{,}04;\,83{,}96]
    $$

    **c)** El primer diu on són les alçades de la majoria de les **plantes**. El segon diu entre quins valors esperem que hi hagi l'alçada **mitjana** de la collita nova. És més estret perquè les mitjanes estan menys disperses que els valors individuals.

    **d)** **Sí.** La mitjana anterior, $80\,\text{cm}$, no pertany a l'interval de confiança. Amb un nivell de confiança del $95\,\%$, podem afirmar que la mitjana ha augmentat.

---

**8.12.**
A partir d'una mostra de $200$ famílies, s'ha obtingut que l'interval de confiança del $95\,\%$ per a la despesa mitjana mensual en electricitat és $[61;\,67]$, en euros. Digues si cada afirmació és certa o falsa i justifica-ho:

1. «El $95\,\%$ de les famílies gasta entre $61$ i $67\,€$ al mes.»
2. «La despesa mitjana de les $200$ famílies de la mostra és de $64\,€$.»
3. «Si repetim l'estudi amb moltes mostres, aproximadament el $95\,\%$ dels intervals contindrà la despesa mitjana real.»
4. «Amb les mateixes dades, l'interval del $99\,\%$ podria ser $[62;\,66]$.»
5. «Com que $65$ pertany a l'interval, hem demostrat que la despesa mitjana és de $65\,€$.»

??? example "Mostra la solució pas a pas de l'exercici 8.12"
    **1.** **Falsa.** L'interval parla de la despesa **mitjana** de totes les famílies, no de la despesa de cada família.

    **2.** **Certa.** La mitjana de la mostra és sempre al centre de l'interval: $\frac{61+67}{2}=64$.

    **3.** **Certa.** Aquest és el significat del nivell de confiança.

    **4.** **Falsa.** Amb les mateixes dades, si augmenta el nivell de confiança l'interval ha de ser **més ample**, i $[62;\,66]$ és més estret.

    **5.** **Falsa.** $65$ és compatible amb les dades, però també ho són $62$, $64{,}3$ i qualsevol altre valor de l'interval.

---

**8.13.**
Tres marques de piles anuncien que duren $50$ hores de mitjana. La figura mostra els intervals de confiança del $95\,\%$ per a la durada mitjana de cadascuna, calculats amb una mostra de cada marca.

<figure markdown="span">
  ![Tres intervals sobre un eix d'hores: el de la marca A va de 46 a 49, el de la marca B va de 48 a 53 i el de la marca C va de 51 a 55; una línia vertical discontínua marca les 50 hores](../img/inferencia/fig_8_6_tres_marques.svg?v=1){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_6_tres_marques.tex">Figura 8.6.</a></strong> Intervals de confiança de l'exercici 8.13.</figcaption>
</figure>

**a)** Quina era la durada mitjana de les piles de cada mostra?

**b)** Què podem dir de l'anunci de cada marca?

**c)** Si la desviació típica és la mateixa per a totes tres, en quina s'ha fet servir la mostra més gran?

??? example "Mostra la solució pas a pas de l'exercici 8.13"
    **a)** La mitjana de la mostra és el centre de l'interval:

    $$
    \bar{x}_A=\frac{46+49}{2}=47{,}5
    \qquad
    \bar{x}_B=\frac{48+53}{2}=50{,}5
    \qquad
    \bar{x}_C=\frac{51+55}{2}=53
    $$

    **b)** Mirem si $50$ hi pertany, amb un nivell de confiança del $95\,\%$:

    - **Marca A:** tot l'interval és per sota de $50$. Podem afirmar que les piles duren, de mitjana, **menys** del que s'anuncia.
    - **Marca B:** $50$ pertany a l'interval. Les dades són compatibles amb l'anunci i no el podem desmentir.
    - **Marca C:** tot l'interval és per sobre de $50$. Podem afirmar que duren, de mitjana, **més** del que s'anuncia.

    **c)** Amb el mateix nivell de confiança i la mateixa desviació típica, l'interval més estret correspon a la mostra més gran. Les amplades són $3$, $5$ i $4$ hores. Per tant, és la de la **marca A**.

### Interval de confiança per a la proporció

**8.14.**
En una mostra aleatòria de $400$ persones d'una ciutat, $128$ fan servir la bicicleta per desplaçar-se.

**a)** Dona una estimació puntual de la proporció de persones de la ciutat que fan servir la bicicleta.

**b)** Troba un interval de confiança del $95\,\%$ per a aquesta proporció.

**c)** Troba'n un del $90\,\%$.

??? example "Mostra la solució pas a pas de l'exercici 8.14"
    **a)** L'estimació puntual és la proporció de la mostra:

    $$
    \hat{p}=\frac{128}{400}=0{,}32
    $$

    **b)** La mostra és prou gran: $n=400\geq 30$, $n\,\hat{p}=128\geq 5$ i $n(1-\hat{p})=272\geq 5$. La desviació típica de la proporció mostral és

    $$
    \sqrt{\frac{0{,}32\cdot 0{,}68}{400}}\approx 0{,}02332
    $$

    Amb $z_{\alpha/2}=1{,}96$,

    $$
    [0{,}32-1{,}96\cdot 0{,}02332;\,0{,}32+1{,}96\cdot 0{,}02332]\approx[0{,}2743;\,0{,}3657]
    $$

    Amb un nivell de confiança del $95\,\%$, fa servir la bicicleta entre el $27{,}43\,\%$ i el $36{,}57\,\%$ de la població de la ciutat.

    **c)** Amb $z_{\alpha/2}=1{,}645$,

    $$
    [0{,}32-1{,}645\cdot 0{,}02332;\,0{,}32+1{,}645\cdot 0{,}02332]\approx[0{,}2816;\,0{,}3584]
    $$

    Amb un nivell de confiança del $90\,\%$, en fa servir entre el $28{,}16\,\%$ i el $35{,}84\,\%$.

---

**8.15.**
Un proveïdor assegura que només el $5\,\%$ dels seus components és defectuós.

**a)** En una mostra aleatòria de $300$ components n'hem trobat $24$ de defectuosos. Troba un interval de confiança del $95\,\%$ per a la proporció de components defectuosos. Podem afirmar que el proveïdor s'equivoca?

**b)** Repetim el control amb $600$ components i en trobem $48$ de defectuosos. Què podem dir ara?

**c)** La proporció de les dues mostres és la mateixa. Per què la conclusió és diferent?

??? example "Mostra la solució pas a pas de l'exercici 8.15"
    **a)** La proporció de la mostra és $\hat{p}=\frac{24}{300}=0{,}08$. L'error màxim és

    $$
    E=1{,}96\sqrt{\frac{0{,}08\cdot 0{,}92}{300}}\approx 1{,}96\cdot 0{,}01566\approx 0{,}0307
    $$

    $$
    [0{,}08-0{,}0307;\,0{,}08+0{,}0307]=[0{,}0493;\,0{,}1107]
    $$

    $0{,}05$ pertany a l'interval, encara que per molt poc. Amb un nivell de confiança del $95\,\%$, **no podem afirmar** que el proveïdor s'equivoqui.

    **b)** Ara $\hat{p}=\frac{48}{600}=0{,}08$ i

    $$
    E=1{,}96\sqrt{\frac{0{,}08\cdot 0{,}92}{600}}\approx 1{,}96\cdot 0{,}01108\approx 0{,}0217
    $$

    $$
    [0{,}08-0{,}0217;\,0{,}08+0{,}0217]=[0{,}0583;\,0{,}1017]
    $$

    $0{,}05$ és més petit que tots els valors de l'interval. Amb un nivell de confiança del $95\,\%$, **podem afirmar** que la proporció de components defectuosos és més alta del que diu.

    **c)** Perquè la segona mostra és més gran i dona un interval més estret. La mateixa diferència, $0{,}08$ en lloc de $0{,}05$, és més convincent com més components s'han revisat.

---

**8.16.**
En una prova pilot amb $40$ usuaris d'una aplicació, $3$ han tingut un error en instal·lar-la. Un informe dona l'interval de confiança del $95\,\%$ $[-0{,}0066;\,0{,}1566]$ per a la proporció d'usuaris que tindran l'error.

**a)** Quin valor de l'interval indica que alguna cosa no va bé?

**b)** Quina condició no s'ha comprovat?

??? example "Mostra la solució pas a pas de l'exercici 8.16"
    **a)** L'extrem inferior és **negatiu** i una proporció no pot ser més petita que $0$.

    **b)** La proporció de la mostra és $\hat{p}=\frac{3}{40}=0{,}075$. Tot i que $n=40\geq 30$, es té

    $$
    n\,\hat{p}=3<5
    $$

    Amb tan pocs casos, la distribució de la proporció no s'assembla prou a una normal i la fórmula de l'interval no és vàlida. Cal una mostra més gran.

### Error màxim i mida de la mostra

**8.17.**
Volem estimar la despesa setmanal mitjana en alimentació de les famílies d'un municipi. Per estudis anteriors sabem que la desviació típica és de $25\,€$.

**a)** Quantes famílies cal enquestar perquè l'error màxim sigui de $4\,€$, amb un nivell de confiança del $95\,\%$?

**b)** I perquè sigui de $2\,€$, amb el mateix nivell de confiança? Compara-ho amb el resultat anterior.

**c)** I perquè sigui de $4\,€$, amb un nivell de confiança del $99\,\%$?

??? example "Mostra la solució pas a pas de l'exercici 8.17"
    Aïllem $n$ de la fórmula de l'error:

    $$
    E=z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}
    \quad\Longrightarrow\quad
    n=\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2
    $$

    **a)** Amb $z_{\alpha/2}=1{,}96$ i $E=4$,

    $$
    n=\left(\frac{1{,}96\cdot 25}{4}\right)^2=12{,}25^2\approx 150{,}06
    $$

    Cal enquestar **$151$ famílies**. Amb $150$, l'error seria lleugerament més gran que $4\,€$.

    **b)** Amb $E=2$,

    $$
    n=\left(\frac{1{,}96\cdot 25}{2}\right)^2=24{,}5^2=600{,}25
    $$

    Cal enquestar **$601$ famílies**. Per reduir l'error a la meitat, la mostra ha de ser unes quatre vegades més gran.

    **c)** Amb $z_{\alpha/2}=2{,}58$ i $E=4$,

    $$
    n=\left(\frac{2{,}58\cdot 25}{4}\right)^2=16{,}125^2\approx 260{,}02
    $$

    Cal enquestar **$261$ famílies**.

---

**8.18.**
Volem estimar la proporció de joves d'una ciutat que fan voluntariat, amb un error màxim de $4$ punts percentuals i un nivell de confiança del $95\,\%$.

**a)** Quants joves cal enquestar si no tenim cap informació prèvia?

**b)** I si un estudi anterior va donar una proporció del $20\,\%$?

??? example "Mostra la solució pas a pas de l'exercici 8.18"
    Quatre punts percentuals són $E=0{,}04$. Aïllem $n$ de la fórmula de l'error:

    $$
    E=z_{\alpha/2}\,\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}
    \quad\Longrightarrow\quad
    n=\frac{z_{\alpha/2}^2\,\hat{p}(1-\hat{p})}{E^2}
    $$

    **a)** Prenem el cas més desfavorable, $\hat{p}=0{,}5$:

    $$
    n=\frac{1{,}96^2\cdot 0{,}5\cdot 0{,}5}{0{,}04^2}=600{,}25
    $$

    Cal enquestar, com a mínim, **$601$ joves**.

    **b)** Amb $\hat{p}=0{,}2$,

    $$
    n=\frac{1{,}96^2\cdot 0{,}2\cdot 0{,}8}{0{,}04^2}\approx 384{,}2
    $$

    Cal enquestar, com a mínim, **$385$ joves**. La informació prèvia permet fer una enquesta més petita.

---

**8.19.**
La fitxa tècnica d'una enquesta diu: «$1200$ entrevistes; nivell de confiança del $95\,\%$; $\hat{p}=0{,}5$; error màxim de $\pm 2{,}83\,\%$».

**a)** Comprova que l'error és correcte.

**b)** L'enquesta també dona els resultats dels $300$ entrevistats més joves. Quin és l'error màxim en aquest grup, en les mateixes condicions? Quina relació té amb l'anterior?

??? example "Mostra la solució pas a pas de l'exercici 8.19"
    **a)** Amb $n=1200$,

    $$
    E=1{,}96\sqrt{\frac{0{,}5\cdot 0{,}5}{1200}}\approx 0{,}0283
    $$

    És, efectivament, un error de $2{,}83$ punts percentuals.

    **b)** Amb $n=300$,

    $$
    E=1{,}96\sqrt{\frac{0{,}5\cdot 0{,}5}{300}}\approx 0{,}0566
    $$

    L'error és de $5{,}66$ punts, **el doble**. El grup és quatre vegades més petit i $\sqrt{4}=2$. Per això, les conclusions sobre subgrups d'una enquesta són menys precises.

---

**8.20.**
Amb una mostra de $100$ peces, d'una població normal amb desviació típica $20\,\text{g}$, s'ha estimat el pes mitjà amb un error màxim de $3{,}4\,\text{g}$.

**a)** Quin és el valor crític que s'ha fet servir?

**b)** Quin és el nivell de confiança?

??? example "Mostra la solució pas a pas de l'exercici 8.20"
    **a)** Aïllem $z_{\alpha/2}$ de la fórmula de l'error:

    $$
    3{,}4=z_{\alpha/2}\cdot\frac{20}{\sqrt{100}}=2z_{\alpha/2}
    \quad\Longrightarrow\quad
    z_{\alpha/2}=1{,}7
    $$

    **b)** El nivell de confiança és l'àrea entre $-1{,}7$ i $1{,}7$:

    $$
    P(-1{,}7\leq Z\leq 1{,}7)=0{,}9554-(1-0{,}9554)=0{,}9108
    $$

    És, aproximadament, del **$91\,\%$**.

### Problemes d'inferència

**8.21.**
A cada cabina d'un telefèric hi caben $8$ persones i el pes màxim permès és de $600\,\text{kg}$. El pes dels passatgers segueix una distribució normal de mitjana $70\,\text{kg}$ i desviació típica $12\,\text{kg}$. Triem $8$ passatgers a l'atzar.

**a)** Quina és la probabilitat que superin el pes màxim?

**b)** Un company ha calculat $P(X>75)$ amb $X\sim N(70,12)$ i ha obtingut $0{,}3372$. Quin error ha comès?

??? example "Mostra la solució pas a pas de l'exercici 8.21"
    **a)** Les $8$ persones superen els $600\,\text{kg}$ si el seu pes mitjà supera $\frac{600}{8}=75\,\text{kg}$. La població és normal. Per tant, la mitjana mostral també ho és, encara que la mostra sigui petita:

    $$
    \bar{X}\sim N\left(70,\frac{12}{\sqrt{8}}\right)\approx N(70;\,4{,}243)
    $$

    $$
    P(\bar{X}>75)=P\left(Z>\frac{75-70}{4{,}243}\right)\approx P(Z>1{,}18)=1-0{,}8810=0{,}1190
    $$

    La probabilitat és $0{,}1190$.

    **b)** Ha calculat la probabilitat que **una** persona pesi més de $75\,\text{kg}$. Per a la mitjana de $8$ persones, cal dividir la desviació típica entre $\sqrt{8}$.

---

**8.22.**
Amb una enquesta s'ha obtingut que l'interval de confiança del $95\,\%$ per a la proporció de veïns que volen més zones verdes és $[0{,}42;\,0{,}50]$.

**a)** Quina és la proporció de la mostra? I l'error màxim?

**b)** Quantes persones es van enquestar, aproximadament?

**c)** L'ajuntament diu que la meitat dels veïns vol més zones verdes. L'enquesta ho desmenteix?

??? example "Mostra la solució pas a pas de l'exercici 8.22"
    **a)** La proporció és el centre de l'interval i l'error, la meitat de l'amplada:

    $$
    \hat{p}=\frac{0{,}42+0{,}50}{2}=0{,}46
    \qquad\qquad
    E=\frac{0{,}50-0{,}42}{2}=0{,}04
    $$

    **b)** Aïllem $n$ de la fórmula de l'error:

    $$
    n=\frac{1{,}96^2\cdot 0{,}46\cdot 0{,}54}{0{,}04^2}\approx 596{,}4
    $$

    Es van enquestar unes **$596$ persones**. Ara no arrodonim cap amunt, perquè no busquem una mida mínima: els extrems de l'interval estan arrodonits i només podem donar un valor aproximat.

    **c)** **No.** $0{,}5$ és just l'extrem superior i pertany a l'interval. Amb un nivell de confiança del $95\,\%$, les dades són compatibles amb l'afirmació, tot i que molt al límit.

---

**8.23.**
Una botiga en línia ha enquestat $200$ clients triats a l'atzar. La valoració mitjana del servei és de $7{,}6$ punts sobre $10$, amb una desviació típica d'$1{,}5$ punts, i $150$ clients diuen que recomanarien la botiga.

**a)** Troba un interval de confiança del $95\,\%$ per a la valoració mitjana de tots els clients.

**b)** Troba un interval de confiança del $95\,\%$ per a la proporció de clients que recomanarien la botiga.

**c)** La botiga anuncia: «Els nostres clients ens valoren amb un $8$ de mitjana i el $80\,\%$ ens recomana». Què n'opines?

??? example "Mostra la solució pas a pas de l'exercici 8.23"
    **a)** Estimem una **mitjana**. La desviació típica de la població és desconeguda i la mostra és gran. Les dades són $n=200$, $\bar{x}=7{,}6$ i $s=1{,}5$:

    $$
    \left[7{,}6-1{,}96\cdot\frac{1{,}5}{\sqrt{200}},\;7{,}6+1{,}96\cdot\frac{1{,}5}{\sqrt{200}}\right]\approx[7{,}3921;\,7{,}8079]
    $$

    Amb un nivell de confiança del $95\,\%$, la valoració mitjana és entre $7{,}39$ i $7{,}81$ punts.

    **b)** Estimem una **proporció**. La de la mostra és $\hat{p}=\frac{150}{200}=0{,}75$ i la mostra és prou gran, perquè $n\,\hat{p}=150\geq 5$ i $n(1-\hat{p})=50\geq 5$:

    $$
    E=1{,}96\sqrt{\frac{0{,}75\cdot 0{,}25}{200}}\approx 1{,}96\cdot 0{,}03062\approx 0{,}0600
    $$

    $$
    [0{,}75-0{,}06;\,0{,}75+0{,}06]=[0{,}69;\,0{,}81]
    $$

    Amb un nivell de confiança del $95\,\%$, recomanaria la botiga entre el $69\,\%$ i el $81\,\%$ dels clients.

    **c)** La primera part **no és certa**, amb un nivell de confiança del $95\,\%$: $8$ és més gran que tots els valors de l'interval. La segona és **compatible** amb les dades, perquè $0{,}8$ pertany a l'interval, però no queda demostrada: la proporció podria ser, per exemple, del $70\,\%$.

---

**8.24.**
Troba l'error de cada resolució i corregeix-la.

1. «En una mostra de $64$ bosses, el pes mitjà és de $500\,\text{g}$. Si $\sigma=16\,\text{g}$, l'interval del $95\,\%$ és $[500-1{,}96\cdot 16;\,500+1{,}96\cdot 16]=[468{,}64;\,531{,}36]$.»
2. «El $60\,\%$ d'una mostra de $150$ persones té mascota. L'interval del $95\,\%$ és $60\pm 1{,}96\sqrt{\frac{60\cdot(1-60)}{150}}$ i la calculadora dona error.»
3. «Per estimar una mitjana amb $\sigma=10$ i un error màxim d'$1{,}5$, al $95\,\%$ de confiança, $n=\left(\frac{1{,}96\cdot 10}{1{,}5}\right)^2\approx 170{,}7$. Per tant, calen $170$ persones.»

??? example "Mostra la solució pas a pas de l'exercici 8.24"
    **1.** Ha oblidat dividir entre $\sqrt{n}$. La desviació típica de la mitjana mostral és $\frac{16}{\sqrt{64}}=2$:

    $$
    [500-1{,}96\cdot 2;\,500+1{,}96\cdot 2]=[496{,}08;\,503{,}92]
    $$

    **2.** A la fórmula, la proporció ha d'estar en tant per u, $\hat{p}=0{,}6$. Amb $60$, l'expressió de dins de l'arrel és negativa:

    $$
    E=1{,}96\sqrt{\frac{0{,}6\cdot 0{,}4}{150}}=1{,}96\cdot 0{,}04=0{,}0784
    $$

    L'interval és $[0{,}6-0{,}0784;\,0{,}6+0{,}0784]=[0{,}5216;\,0{,}6784]$, és a dir, entre el $52{,}16\,\%$ i el $67{,}84\,\%$.

    **3.** La mida de la mostra s'arrodoneix cap amunt. Amb $170$ persones, l'error seria una mica més gran que $1{,}5$. En calen **$171$**.
