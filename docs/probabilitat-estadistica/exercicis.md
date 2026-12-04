# Exercicis de probabilitat i estadística {.pdf-exercise-collection}

En aquesta pàgina tens els exercicis del bloc de probabilitat i estadística. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

!!! tip "Com treballar"
    Comença sempre definint els esdeveniments amb una lletra i una frase, i escriu les dades i la pregunta amb la notació adequada. Dibuixa un diagrama, una taula o un arbre abans de calcular. Si el resultat no és exacte, arrodoneix-lo a quatre decimals només al final.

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

!!! note "En preparació"
    Els exercicis s'afegiran quan redactem aquest tema.

## Tema 8. Inferència estadística

!!! note "En preparació"
    Els exercicis s'afegiran quan redactem aquest tema.
