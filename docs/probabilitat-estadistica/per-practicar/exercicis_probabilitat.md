# Exercicis i problemes {.pdf-exercise-collection}

En aquesta pàgina tens els enunciats del bloc de probabilitat i estadística i els problemes PAU. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

<div class="practice-actions" markdown="1">

[**Descarrega els enunciats en PDF**](../../assets/exercicis/recull_enunciats_probabilitat.pdf?v=2){ target="_blank" rel="noopener" } · [edició en lletra gran](../../assets/exercicis/recull_enunciats_probabilitat_lletra_gran.pdf?v=2){ target="_blank" rel="noopener" }

</div>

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
      ![Diagrama d'arbre amb la tria de la bossa i el gust del caramel](../../img/probabilitat/fig_6_10_bosses_caramels.svg?v=1){ width="520" }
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

Quan calgui, fes servir la [taula de la distribució normal estàndard](../distribucions/07_taula-normal.md).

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
      ![Diagrama de barres de la funció de probabilitat, amb barres cada vegada més altes de l'1 al 4, i funció de distribució en forma d'escala](../../img/distribucions/fig_7_12_ruleta_maxim.svg?v=1){ width="680" }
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
  ![Tres diagrames de barres: en A les barres més altes són al 5 i al 6; en B, a l'1 i al 2; en C, la barra més alta és al 4 i el diagrama és simètric](../../img/distribucions/fig_7_13_tres_binomials.svg?v=1){ width="680" }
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
  ![Tres campanes: A té el màxim en 10 i és estreta i alta; B té el màxim en 10 i és ampla i baixa; C té el màxim en 14 i la mateixa forma que B](../../img/distribucions/fig_7_14_tres_normals.svg?v=1){ width="560" }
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

En aquests exercicis fem servir els valors crítics $1{,}645$ per al $90\,\%$ de confiança, $1{,}96$ per al $95\,\%$ i $2{,}58$ per al $99\,\%$. Per a les altres probabilitats, consulta la [taula de la distribució normal estàndard](../distribucions/07_taula-normal.md).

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
  ![Tres intervals sobre un eix d'hores: el de la marca A va de 46 a 49, el de la marca B va de 48 a 53 i el de la marca C va de 51 a 55; una línia vertical discontínua marca les 50 hores](../../img/inferencia/fig_8_6_tres_marques.svg?v=1){ width="560" }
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

## Problemes PAU

Són problemes de les PAU de Matemàtiques Aplicades a les Ciències Socials de Catalunya, de la prova model de 2025 i dels exemples publicats per a la PAU de 2024. Cada enunciat n'indica la procedència. També hi ha problemes propis, marcats com a *problema d'entrenament de tipus PAU*, que no han sortit en cap prova.

!!! tip "Què es valora"
    Als criteris de correcció d'aquests problemes hi ha punts per definir els esdeveniments o la variable i interpretar les dades, per plantejar la fórmula i per obtenir el resultat. Per això, no comencis pels càlculs: escriu què significa cada lletra i què et demanen. En els problemes de probabilitat, pots fer servir un diagrama d'arbre o una taula. En els d'estadística, escriu la distribució amb els seus paràmetres i acaba amb una frase que interpreti el resultat.

### Unió i probabilitat condicionada

**PAU.PE.1.**
**Aficionats al cinema**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts)*. El Guiu i el Roc són uns grans aficionats al cinema i miren moltes pel·lícules de la plataforma a la qual estan subscrits. Els agrada tant que, si agafem una pel·lícula de la plataforma a l'atzar, la probabilitat que el Guiu l'hagi vista és de $0{,}5$, la probabilitat que el Roc l'hagi vista és de $0{,}6$ i la probabilitat que l'hagin vista tots dos és de $0{,}25$.

- **a)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que almenys un dels dos l'hagi vista. Calculeu també la probabilitat que l'hagi vista el Roc però no el Guiu. *[1,5 punts]*
- **b)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que el Guiu l'hagi vista si sabem que almenys un dels dos l'ha vista. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.1"
    Anomenem $G$: «el Guiu ha vist la pel·lícula» i $R$: «el Roc ha vist la pel·lícula». Les dades són

    $$
    P(G)=0{,}5
    \qquad
    P(R)=0{,}6
    \qquad
    P(G\cap R)=0{,}25
    $$

    **Apartat a**

    «Almenys un dels dos l'ha vista» és la unió:

    $$
    P(G\cup R)=P(G)+P(R)-P(G\cap R)=0{,}5+0{,}6-0{,}25=0{,}85
    $$

    «L'ha vista el Roc però no el Guiu» és $R\cap\overline{G}$:

    $$
    P(R\cap\overline{G})=P(R)-P(G\cap R)=0{,}6-0{,}25=0{,}35
    $$

    La probabilitat que almenys un dels dos l'hagi vista és $0{,}85$ i la probabilitat que l'hagi vista el Roc però no el Guiu és $0{,}35$.

    **Apartat b**

    La condició és $G\cup R$. Si el Guiu l'ha vista, segur que l'ha vista almenys un dels dos. Per tant, $G\cap(G\cup R)=G$:

    $$
    P(G\mid G\cup R)=\frac{P\big(G\cap(G\cup R)\big)}{P(G\cup R)}=\frac{P(G)}{P(G\cup R)}=\frac{0{,}5}{0{,}85}\approx 0{,}5882
    $$

    Si sabem que almenys un dels dos l'ha vista, la probabilitat que l'hagi vista el Guiu és $0{,}5882$.

    **Comprovació:** les quatre regions de la figura PAU.PE.1 sumen $0{,}25+0{,}25+0{,}35+0{,}15=1$.

    <figure markdown="span">
      ![Diagrama de Venn amb les probabilitats 0,25 només el Guiu, 0,25 tots dos, 0,35 només el Roc i 0,15 cap dels dos](../../img/probabilitat/fig_pau_pe_1_aficionats_cinema.svg?v=1){ width="430" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_1_aficionats_cinema.tex">Figura PAU.PE.1.</a></strong> Probabilitat de cada regió.</figcaption>
    </figure>

---

**PAU.PE.2.**
**Dos programes antivirus**

*(problema 1 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Un ordinador personal té operatius dos programes antivirus $A1$ i $A2$ que actuen simultàniament i de forma independent. Davant la presència d'un virus, el programa $A1$ el detecta amb una probabilitat de $0{,}9$ i el programa $A2$ el detecta amb una probabilitat de $0{,}8$. Calculeu de forma raonada:

- **a)** La probabilitat que un virus qualsevol sigui detectat. *[1 punt]*
- **b)** La probabilitat que un virus sigui detectat pel programa $A1$ i no per $A2$. *[0,75 punts]*
- **c)** Si un virus ha estat detectat, quina és la probabilitat que l'hagi detectat l'antivirus $A1$? *[0,75 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.2"
    Anomenem $A_1$: «el programa $A1$ detecta el virus» i $A_2$: «el programa $A2$ detecta el virus». Sabem que $P(A_1)=0{,}9$, que $P(A_2)=0{,}8$ i que són **independents**.

    **Apartat a**

    El virus és detectat si el detecta almenys un dels dos programes, és a dir, si passa $A_1\cup A_2$. Com que són independents,

    $$
    P(A_1\cap A_2)=P(A_1)\,P(A_2)=0{,}9\cdot 0{,}8=0{,}72
    $$

    $$
    P(A_1\cup A_2)=P(A_1)+P(A_2)-P(A_1\cap A_2)=0{,}9+0{,}8-0{,}72=0{,}98
    $$

    La probabilitat que el virus sigui detectat és $0{,}98$.

    **Comprovació:** el contrari és que no el detecti cap dels dos, i $1-0{,}1\cdot 0{,}2=0{,}98$.

    **Apartat b**

    Si $A_1$ i $A_2$ són independents, també ho són $A_1$ i $\overline{A_2}$:

    $$
    P(A_1\cap\overline{A_2})=P(A_1)\,P(\overline{A_2})=0{,}9\cdot(1-0{,}8)=0{,}9\cdot 0{,}2=0{,}18
    $$

    La probabilitat que el detecti $A1$ i no $A2$ és $0{,}18$.

    **Apartat c**

    La condició és que el virus ha estat detectat, $A_1\cup A_2$. Com que $A_1\cap(A_1\cup A_2)=A_1$,

    $$
    P(A_1\mid A_1\cup A_2)=\frac{P(A_1)}{P(A_1\cup A_2)}=\frac{0{,}9}{0{,}98}\approx 0{,}9184
    $$

    Si el virus ha estat detectat, la probabilitat que l'hagi detectat $A1$ és $0{,}9184$.

### Taules de contingència

**PAU.PE.3.**
**Estudiants d'una universitat**

*(apartats 4.1 de les opcions A i B de l'exercici 4 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts cada opció)*. La taula següent recull el nombre d'estudiants de grau (G), màster (M) i doctorat (D) matriculats a les tres facultats —Ciències (C), Enginyeria (E) i Lletres (L)— d'una petita universitat.

| Facultat | Grau (G) | Màster (M) | Doctorat (D) | Total |
|:--|:--|:--|:--|:--|
| Ciències (C) | $450$ | $172$ | $41$ | $663$ |
| Enginyeria (E) | $445$ | $178$ | $45$ | $668$ |
| Lletres (L) | $438$ | $183$ | $48$ | $669$ |
| Total | $1333$ | $533$ | $134$ | $2000$ |

**Opció A**

- **4.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que sigui un estudiant de doctorat de la Facultat de Lletres? Si escollim a l'atzar un estudiant que cursa un màster, quina és la probabilitat que estudiï a la Facultat d'Enginyeria? *[1,25 punts]*

**Opció B**

- **4.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que sigui un estudiant de màster de la Facultat de Ciències? Si escollim a l'atzar un estudiant de la Facultat d'Enginyeria, quina és la probabilitat que cursi un màster? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.3"
    Fem servir les lletres de la taula per anomenar els esdeveniments: $M$: «cursa un màster», $D$: «cursa un doctorat», $C$: «és de la Facultat de Ciències», $E$: «és de la Facultat d'Enginyeria» i $L$: «és de la Facultat de Lletres».

    **Opció A**

    Triem entre els $2000$ estudiants i n'hi ha $48$ que fan el doctorat a Lletres:

    $$
    P(D\cap L)=\frac{48}{2000}=0{,}024
    $$

    A la segona pregunta, ja sabem que l'estudiant cursa un màster. Ens fixem només en la columna $M$, que en té $533$:

    $$
    P(E\mid M)=\frac{178}{533}\approx 0{,}3340
    $$

    La probabilitat que sigui un estudiant de doctorat de Lletres és $0{,}024$. Si cursa un màster, la probabilitat que sigui d'Enginyeria és $0{,}3340$.

    **Opció B**

    Triem entre els $2000$ estudiants i n'hi ha $172$ que fan un màster a Ciències:

    $$
    P(M\cap C)=\frac{172}{2000}=0{,}086
    $$

    A la segona pregunta, ja sabem que l'estudiant és d'Enginyeria. Ens fixem només en la fila $E$, que en té $668$:

    $$
    P(M\mid E)=\frac{178}{668}\approx 0{,}2665
    $$

    La probabilitat que sigui un estudiant de màster de Ciències és $0{,}086$. Si és d'Enginyeria, la probabilitat que cursi un màster és $0{,}2665$.

    **Observació:** $P(E\mid M)$ i $P(M\mid E)$ tenen el mateix numerador, els $178$ estudiants de màster d'Enginyeria, però no el mateix denominador.

---

**PAU.PE.4.**
**Construcció d'un poliesportiu**

*(apartat b) de l'exercici 3 de la prova model de 2025, sèrie 0; 1,25 punts)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **b)** Al costat d'aquesta població hi ha dos pobles petits, que anomenarem A i B, que també es podrien beneficiar del poliesportiu. El poble A té en total $250$ habitants, dels quals $180$ estan a favor de la construcció i la resta en contra. El poble B té $175$ habitants dels quals $90$ estan a favor i la resta en contra. Escollim un individu a l'atzar d'entre tots els individus d'aquests dos pobles. Quina és la probabilitat que estigui a favor de la construcció del poliesportiu? Si sabem que aquest individu està a favor de la construcció del poliesportiu, quina és la probabilitat que sigui del poble A? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.4"
    L'apartat no fa servir les dades de la mostra de $350$ persones, que corresponen a l'altra població.

    Anomenem $A$: «és del poble A», $B$: «és del poble B» i $F$: «està a favor de la construcció». Com que coneixem el nombre d'habitants, fem una taula de contingència:

    | | $F$ | $\overline{F}$ | Total |
    |:---|:---:|:---:|:---:|
    | $A$ | $180$ | $70$ | $250$ |
    | $B$ | $90$ | $85$ | $175$ |
    | **Total** | $270$ | $155$ | $425$ |

    Estan a favor $270$ dels $425$ habitants:

    $$
    P(F)=\frac{270}{425}=\frac{54}{85}\approx 0{,}6353
    $$

    Si sabem que està a favor, ens fixem només en la columna $F$:

    $$
    P(A\mid F)=\frac{180}{270}=\frac{2}{3}\approx 0{,}6667
    $$

    La probabilitat que estigui a favor és $0{,}6353$. Si està a favor, la probabilitat que sigui del poble A és $0{,}6667$.

    **Una altra manera de resoldre-ho**

    Amb la probabilitat total i el teorema de Bayes obtenim els mateixos resultats:

    $$
    \begin{aligned}
    P(F)&=P(A)\,P(F\mid A)+P(B)\,P(F\mid B)\\
    &=\frac{250}{425}\cdot\frac{180}{250}+\frac{175}{425}\cdot\frac{90}{175}=\frac{180}{425}+\frac{90}{425}=\frac{270}{425}
    \end{aligned}
    $$

    $$
    P(A\mid F)=\frac{P(A\cap F)}{P(F)}=\frac{180/425}{270/425}=\frac{180}{270}=\frac{2}{3}
    $$

### Probabilitat total i teorema de Bayes

**PAU.PE.5.**
**Assignatura d'un màster**

*(apartat 3.1 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que aprovi l'assignatura? Si sabem que un estudiant ha aprovat l'assignatura, quina és la probabilitat que sigui de primer curs? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.5"
    Anomenem $C_1$: «és de primer curs», $C_2$: «és de segon curs» i $A$: «aprova l'assignatura». Les dades són

    $$
    P(C_1)=0{,}7
    \qquad
    P(C_2)=1-0{,}7=0{,}3
    \qquad
    P(A\mid C_1)=0{,}6
    \qquad
    P(A\mid C_2)=0{,}85
    $$

    A la figura PAU.PE.2 les tenim organitzades en un diagrama d'arbre.

    <figure markdown="span">
      ![Diagrama d'arbre amb el curs dels estudiants i si aproven l'assignatura](../../img/probabilitat/fig_pau_pe_2_assignatura_master.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_2_assignatura_master.tex">Figura PAU.PE.2.</a></strong> Camins que acaben en un aprovat.</figcaption>
    </figure>

    Apliquem la probabilitat total, és a dir, sumem els camins que acaben en $A$:

    $$
    \begin{aligned}
    P(A)&=P(C_1)\,P(A\mid C_1)+P(C_2)\,P(A\mid C_2)\\
    &=0{,}7\cdot 0{,}6+0{,}3\cdot 0{,}85=0{,}42+0{,}255=0{,}675
    \end{aligned}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C_1\mid A)=\frac{P(C_1\cap A)}{P(A)}=\frac{0{,}42}{0{,}675}\approx 0{,}6222
    $$

    La probabilitat que un estudiant aprovi és $0{,}675$. Si ha aprovat, la probabilitat que sigui de primer curs és $0{,}6222$.

---

**PAU.PE.6.**
**Visita a un parc natural**

*(apartat a) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **a)** Sabem que el $60\,\%$ dels visitants hi accedeixen en cotxe, el $15\,\%$ en bicicleta i el $25\,\%$ restant a peu. També sabem que dels que hi arriben en cotxe el $80\,\%$ fan la ruta guiada, mentre que dels que hi arriben en bicicleta la fan el $60\,\%$ i dels que hi arriben a peu només la fan el $30\,\%$.

    Si escollim un visitant a l'atzar, quina és la probabilitat que faci la ruta guiada? Si sabem que ha fet la ruta guiada, quina és la probabilitat que hagi accedit al parc en cotxe? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.6"
    Anomenem $C$: «hi accedeix en cotxe», $B$: «hi accedeix en bicicleta», $A$: «hi accedeix a peu» i $R$: «fa la ruta guiada». Les dades de la ruta guiada són percentatges de cada grup i, per tant, probabilitats condicionades:

    $$
    P(C)=0{,}6
    \qquad
    P(B)=0{,}15
    \qquad
    P(A)=0{,}25
    $$

    $$
    P(R\mid C)=0{,}8
    \qquad
    P(R\mid B)=0{,}6
    \qquad
    P(R\mid A)=0{,}3
    $$

    Les representem en el diagrama d'arbre de la figura PAU.PE.3.

    <figure markdown="span">
      ![Diagrama d'arbre amb la manera d'accedir al parc i si el visitant fa la ruta guiada](../../img/probabilitat/fig_pau_pe_3_parc_natural.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_3_parc_natural.tex">Figura PAU.PE.3.</a></strong> Camins que acaben en la ruta guiada.</figcaption>
    </figure>

    Sumem els tres camins que acaben en $R$:

    $$
    \begin{aligned}
    P(R)&=P(C)\,P(R\mid C)+P(B)\,P(R\mid B)+P(A)\,P(R\mid A)\\
    &=0{,}6\cdot 0{,}8+0{,}15\cdot 0{,}6+0{,}25\cdot 0{,}3\\
    &=0{,}48+0{,}09+0{,}075=0{,}645
    \end{aligned}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C\mid R)=\frac{P(C\cap R)}{P(R)}=\frac{0{,}48}{0{,}645}\approx 0{,}7442
    $$

    La probabilitat que un visitant faci la ruta guiada és $0{,}645$. Si l'ha feta, la probabilitat que hagi accedit al parc en cotxe és $0{,}7442$.

---

**PAU.PE.7.**
**Fàbrica de cotxes**

*(apartats a) de les opcions A i B de l'exercici 4 de la convocatòria extraordinària de 2025, sèrie 3; 1,5 punts cada opció)*. Una empresa fabrica cotxes elèctrics i cotxes de motor de combustió. L'empresa té tres línies de fabricació: $L1$, $L2$ i $L3$. La taula següent mostra el nombre de vehicles de cada tipus que hi ha en aquest moment en cada línia. D'altra banda, sabem que el preu de venda dels vehicles elèctrics és de $40\,000\,€$ i el preu de venda dels vehicles de motor de combustió és de $30\,000\,€$.

| | Cotxes elèctrics | Cotxes de motor de combustió |
|:--|:--|:--|
| $L1$ | $20$ | $80$ |
| $L2$ | $30$ | $100$ |
| $L3$ | $40$ | $110$ |

El cost mitjà de manteniment i consum per cada $100\,\text{km}$ és d'$1\,€$ per als vehicles elèctrics i de $6\,€$ per als de motor de combustió.

El $2\,\%$ de la producció de vehicles de motor de combustió surt de l'empresa amb algun defecte, mentre que només l'$1\,\%$ dels vehicles elèctrics surt amb alguna tara.

**Opció A**

- **a)** Obteniu, mitjançant un producte de matrius, la matriu que expressa els ingressos per cada línia un cop s'hagin venut tots els cotxes.

    Si escollim a l'atzar un dels vehicles que hi ha ara a la fàbrica, quina és la probabilitat que sigui de motor de combustió si sabem que ha sortit defectuós? *[1,5 punts]*

**Opció B**

- **a)** Hi ha hagut una errada en el recompte de vehicles elèctrics de la $L2$. El valor $30$ de la taula de l'enunciat és erroni, però sabem que si es venguessin tots els vehicles de la $L2$, els ingressos d'aquesta línia serien de $3\,720\,000\,€$. Quants cotxes elèctrics hi ha realment a la $L2$?

    Si escollim a l'atzar un dels vehicles que hi ha ara a la $L2$, quina és la probabilitat que sigui de motor elèctric, si sabem que ha sortit defectuós? *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.7"
    Anomenem $C$: «el vehicle és de motor de combustió» i $D$: «el vehicle és defectuós». Aleshores, $\overline{C}$ és «el vehicle és elèctric». En totes dues opcions,

    $$
    P(D\mid C)=0{,}02
    \qquad
    P(D\mid\overline{C})=0{,}01
    $$

    **Opció A**

    Escrivim el nombre de vehicles en una matriu, amb les línies a les files i els tipus de vehicle a les columnes, i els preus en una matriu columna amb el mateix ordre. El producte dona els ingressos de cada línia:

    $$
    \begin{pmatrix}
    20&80\\
    30&100\\
    40&110
    \end{pmatrix}
    \begin{pmatrix}40\,000\\30\,000\end{pmatrix}
    =
    \begin{pmatrix}
    800\,000+2\,400\,000\\
    1\,200\,000+3\,000\,000\\
    1\,600\,000+3\,300\,000
    \end{pmatrix}
    =
    \begin{array}{cc}
    \begin{array}{c}L1\\L2\\L3\end{array}
    &
    \begin{pmatrix}3\,200\,000\\4\,200\,000\\4\,900\,000\end{pmatrix}
    \end{array}
    $$

    La línia $L1$ ingressarà $3\,200\,000\,€$; la $L2$, $4\,200\,000\,€$, i la $L3$, $4\,900\,000\,€$.

    Per calcular la probabilitat, comptem els vehicles de tota la fàbrica. N'hi ha $20+30+40=90$ d'elèctrics i $80+100+110=290$ de combustió, $380$ en total:

    $$
    P(C)=\frac{290}{380}
    \qquad
    P(\overline{C})=\frac{90}{380}
    $$

    Calculem la probabilitat total que sigui defectuós:

    $$
    P(D)=\frac{290}{380}\cdot 0{,}02+\frac{90}{380}\cdot 0{,}01=\frac{5{,}8}{380}+\frac{0{,}9}{380}=\frac{6{,}7}{380}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C\mid D)=\frac{P(C\cap D)}{P(D)}=\frac{5{,}8/380}{6{,}7/380}=\frac{5{,}8}{6{,}7}\approx 0{,}8657
    $$

    Si el vehicle ha sortit defectuós, la probabilitat que sigui de motor de combustió és $0{,}8657$.

    **Opció B**

    Anomenem $x$ el nombre de cotxes elèctrics de la $L2$. Els $100$ cotxes de combustió són correctes:

    $$
    40\,000x+100\cdot 30\,000=3\,720\,000
    \quad\Longrightarrow\quad
    40\,000x=720\,000
    \quad\Longrightarrow\quad
    x=18
    $$

    A la $L2$ hi ha realment $18$ cotxes elèctrics. Per tant, hi ha $118$ vehicles i

    $$
    P(C)=\frac{100}{118}
    \qquad
    P(\overline{C})=\frac{18}{118}
    $$

    Calculem la probabilitat total que sigui defectuós:

    $$
    P(D)=\frac{100}{118}\cdot 0{,}02+\frac{18}{118}\cdot 0{,}01=\frac{2}{118}+\frac{0{,}18}{118}=\frac{2{,}18}{118}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(\overline{C}\mid D)=\frac{P(\overline{C}\cap D)}{P(D)}=\frac{0{,}18/118}{2{,}18/118}=\frac{0{,}18}{2{,}18}\approx 0{,}0826
    $$

    Si el vehicle ha sortit defectuós, la probabilitat que sigui elèctric és $0{,}0826$.

    **Observació:** si s'arrodoneixen $P(C)$ i $P(\overline{C})$ a quatre decimals abans d'aplicar Bayes, surt $0{,}0825$. Per evitar aquesta diferència, convé treballar amb les fraccions.

---

**PAU.PE.8.**
**Inscripcions a un congrés**

*(opció A de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 1; 2,5 punts)*. Al Congrés Català d'Educació Matemàtica (C2EM), que se celebrarà a Lleida el proper mes de juliol, hi assistiran docents d'universitat, d'educació secundària i d'educació infantil i primària.

A hores d'ara, un $10\,\%$ dels docents inscrits són d'universitat, un $50\,\%$ són de secundària i la resta són d'infantil i primària. D'altra banda, un $40\,\%$ dels docents inscrits d'universitat, un $52\,\%$ dels docents inscrits de secundària i un $65\,\%$ dels docents inscrits d'infantil i primària són dones.

- **a)** Calculeu la probabilitat que una persona escollida a l'atzar d'entre tots els inscrits sigui una dona. Si d'entre totes les dones inscrites n'escollim una a l'atzar, quina probabilitat hi ha que sigui docent de secundària? *[1,25 punts]*
- **b)** Calculeu el nombre de docents que s'han inscrit al Congrés de cada nivell educatiu si sabem que en total hi ha $476$ dones inscrites. *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.8"
    Anomenem $D$: «és una dona», $U$: «és docent d'universitat», $S$: «és docent de secundària» i $I$: «és docent d'infantil i primària». Els docents d'infantil i primària són el $100\,\%-10\,\%-50\,\%=40\,\%$. Les dades són

    $$
    P(U)=0{,}1
    \qquad
    P(S)=0{,}5
    \qquad
    P(I)=0{,}4
    $$

    $$
    P(D\mid U)=0{,}4
    \qquad
    P(D\mid S)=0{,}52
    \qquad
    P(D\mid I)=0{,}65
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(D)&=P(U)\,P(D\mid U)+P(S)\,P(D\mid S)+P(I)\,P(D\mid I)\\
    &=0{,}1\cdot 0{,}4+0{,}5\cdot 0{,}52+0{,}4\cdot 0{,}65\\
    &=0{,}04+0{,}26+0{,}26=0{,}56
    \end{aligned}
    $$

    A la segona pregunta, triem només entre les dones. La condició és $D$ i apliquem el teorema de Bayes:

    $$
    P(S\mid D)=\frac{P(S\cap D)}{P(D)}=\frac{0{,}26}{0{,}56}\approx 0{,}4643
    $$

    La probabilitat que sigui una dona és $0{,}56$. Si triem una de les dones, la probabilitat que sigui docent de secundària és $0{,}4643$.

    **Apartat b**

    Anomenem $n$ el nombre total d'inscrits. Segons l'apartat anterior, el $56\,\%$ són dones:

    $$
    0{,}56n=476
    \quad\Longrightarrow\quad
    n=\frac{476}{0{,}56}=850
    $$

    Apliquem el percentatge de cada nivell educatiu:

    - universitat: $0{,}1\cdot 850=85$ docents;
    - secundària: $0{,}5\cdot 850=425$ docents;
    - infantil i primària: $0{,}4\cdot 850=340$ docents.

    **Comprovació:** el nombre de dones és $0{,}4\cdot 85+0{,}52\cdot 425+0{,}65\cdot 340=34+221+221=476$.

---

**PAU.PE.9.**
**Revisió de bicicletes**

*(apartat a) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **a)** Si escollim una bicicleta a l'atzar, quina és la probabilitat que tingui algun tipus de problema que requereixi una revisió postvenda? Si la bicicleta escollida a l'atzar presenta algun tipus de problema que requereixi una revisió postvenda, quina és la probabilitat que sigui elèctrica? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.9"
    Anomenem $L$: «la bicicleta és elèctrica» i $R$: «té un problema que requereix una revisió postvenda». Aleshores, $\overline{L}$ és «la bicicleta és convencional» i

    $$
    P(L)=0{,}75
    \qquad
    P(\overline{L})=0{,}25
    \qquad
    P(R\mid L)=0{,}15
    \qquad
    P(R\mid\overline{L})=0{,}05
    $$

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(R)&=P(L)\,P(R\mid L)+P(\overline{L})\,P(R\mid\overline{L})\\
    &=0{,}75\cdot 0{,}15+0{,}25\cdot 0{,}05=0{,}1125+0{,}0125=0{,}125
    \end{aligned}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(L\mid R)=\frac{P(L\cap R)}{P(R)}=\frac{0{,}1125}{0{,}125}=0{,}9
    $$

    La probabilitat que una bicicleta requereixi una revisió és $0{,}125$. Si la requereix, la probabilitat que sigui elèctrica és $0{,}9$.

    **Interpretació:** les bicicletes elèctriques són el $75\,\%$ de la producció, però el $90\,\%$ de les que requereixen una revisió, perquè tenen problemes més sovint.

---

**PAU.PE.10.**
**Abonats d'un centre esportiu**

*(qüestió 5 de la convocatòria extraordinària de 2024, sèrie 3; 2,5 punts)*. Un centre esportiu té dues zones: la zona de la piscina ($A1$) i la zona del gimnàs ($A2$). Els abonats han de triar a quina de les dues zones (només una) volen accedir i també si volen anar al centre esportiu en horari de matí (opció $B1$) o en horari de tarda (opció $B2$).

Si seleccionem un abonat del centre a l'atzar, sabem que la probabilitat que utilitzi la zona de la piscina és de $0{,}4$ i la probabilitat que utilitzi el gimnàs és de $0{,}6$. D'altra banda, la probabilitat que estigui abonat en horari de matí, si sabem que utilitza la zona de la piscina, és de $0{,}55$, mentre que la probabilitat que estigui abonat en horari de matí, si sabem que utilitza el gimnàs, és de $0{,}45$.

- **a)** Quina és la probabilitat que l'individu estigui abonat en horari de matí? *[1,25 punts]*
- **b)** Si sabem que està abonat en horari de matí, quina és la probabilitat que utilitzi la zona de piscina? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.10"
    Anomenem $A_1$: «utilitza la piscina», $A_2$: «utilitza el gimnàs» i $B_1$: «està abonat en horari de matí». Les dades són

    $$
    P(A_1)=0{,}4
    \qquad
    P(A_2)=0{,}6
    \qquad
    P(B_1\mid A_1)=0{,}55
    \qquad
    P(B_1\mid A_2)=0{,}45
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(B_1)&=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)\\
    &=0{,}4\cdot 0{,}55+0{,}6\cdot 0{,}45=0{,}22+0{,}27=0{,}49
    \end{aligned}
    $$

    La probabilitat que estigui abonat en horari de matí és $0{,}49$.

    **Apartat b**

    Apliquem el teorema de Bayes:

    $$
    P(A_1\mid B_1)=\frac{P(A_1\cap B_1)}{P(B_1)}=\frac{0{,}22}{0{,}49}\approx 0{,}4490
    $$

    Si està abonat en horari de matí, la probabilitat que utilitzi la piscina és $0{,}4490$.

---

**PAU.PE.11.**
**Menú del dia i cafè**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 5; 2,5 punts)*. En una cafeteria, al migdia, ofereixen la possibilitat d'escollir entre el menú del dia (opció $A1$) o un plat combinat (opció $A2$). Alguns clients també prenen cafè (opció $B1$) i d'altres no (opció $B2$). Si seleccionem un client de la cafeteria a l'atzar, la probabilitat que esculli el menú del dia és de $0{,}6$ i la probabilitat que esculli un plat combinat és de $0{,}4$. D'altra banda, la probabilitat que prengui cafè si escull el menú del dia és de $0{,}75$, mentre que la probabilitat que prengui cafè si escull un plat combinat és de $0{,}5$.

- **a)** Quina és la probabilitat que el client prengui cafè? *[1,25 punts]*
- **b)** Quina és la probabilitat que hagi escollit el menú del dia si sabem que ha pres cafè? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.11"
    Anomenem $A_1$: «escull el menú del dia», $A_2$: «escull un plat combinat» i $B_1$: «pren cafè». Les dades són

    $$
    P(A_1)=0{,}6
    \qquad
    P(A_2)=0{,}4
    \qquad
    P(B_1\mid A_1)=0{,}75
    \qquad
    P(B_1\mid A_2)=0{,}5
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(B_1)&=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)\\
    &=0{,}6\cdot 0{,}75+0{,}4\cdot 0{,}5=0{,}45+0{,}2=0{,}65
    \end{aligned}
    $$

    La probabilitat que el client prengui cafè és $0{,}65$.

    **Apartat b**

    Apliquem el teorema de Bayes:

    $$
    P(A_1\mid B_1)=\frac{P(A_1\cap B_1)}{P(B_1)}=\frac{0{,}45}{0{,}65}\approx 0{,}6923
    $$

    Si ha pres cafè, la probabilitat que hagi escollit el menú del dia és $0{,}6923$.

    **Una altra manera de resoldre-ho**

    De cada $100$ clients, $60$ escullen el menú i $40$, un plat combinat. Prenen cafè $0{,}75\cdot 60=45$ clients del menú i $0{,}5\cdot 40=20$ del plat combinat. En total, en prenen $65$ de cada $100$ i, d'aquests, $45$ han escollit el menú: $\frac{45}{65}\approx 0{,}6923$.

### Distribució binomial

**PAU.PE.12.**
**Components electrònics**

*(problema 3 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els components electrònics produïts per una determinada empresa són defectuosos amb una probabilitat de $0{,}01$. L'empresa ven els components en paquets de $10$ i es compromet a retornar els diners si el paquet conté $2$ o més components defectuosos.

- **a)** Calculeu la probabilitat que et retornin els diners si compres un paquet de components. *[1,25 punts]*
- **b)** Una persona ha comprat $3$ paquets de components, quina és la probabilitat que li retornin els diners de, com a mínim, un dels paquets? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.12"
    **Apartat a**

    Anomenem $X$: «nombre de components defectuosos d'un paquet». Cada component és defectuós o no, amb la mateixa probabilitat i de manera independent. Per tant, $X\sim B(10;\,0{,}01)$, amb $q=0{,}99$.

    Retornen els diners si $X\geq 2$. El contrari és que no n'hi hagi cap o que n'hi hagi un:

    $$
    \begin{aligned}
    P(X\geq 2)&=1-P(X=0)-P(X=1)\\
    &=1-0{,}99^{10}-10\cdot 0{,}01\cdot 0{,}99^9\\
    &\approx 1-0{,}9044-0{,}0914\approx 0{,}0043
    \end{aligned}
    $$

    La probabilitat que retornin els diners d'un paquet és, aproximadament, $0{,}0043$.

    **Apartat b**

    Ara comptem paquets. Anomenem $Y$: «nombre de paquets, entre els $3$, dels quals retornen els diners». Sabem que $Y\sim B(3;\,0{,}0043)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}9957^3\approx 0{,}0128
    $$

    La probabilitat que li retornin els diners de, com a mínim, un paquet és $0{,}0128$. Si no arrodonim el resultat de l'apartat **a)**, obtenim $0{,}0127$.

---

**PAU.PE.13.**
**Àrees de servei**

*(apartat b) de l'opció B de l'exercici 4 de la prova model de 2025, sèrie 0; 1,25 punts)*. Una pagesa contracta una empresa de conductors perquè li portin els tractors fins als pobles on han de treballar. Suposem que els conductors fan tot el trajecte a una velocitat constant.

- **b)** Suposem que durant el trajecte hi ha en total tres àrees de servei i, en cada una d'elles, el conductor decideix si s'atura a descansar una mica amb una probabilitat d'$\frac{1}{3}$, independentment de si s'ha aturat o no en les altres àrees. Calculeu quina és la probabilitat que no s'aturi cap vegada. Quina és la probabilitat que s'aturi exactament dues vegades? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.13"
    Anomenem $X$: «nombre d'àrees de servei on s'atura». Les decisions són independents i la probabilitat d'aturar-se és sempre $\frac{1}{3}$. Per tant, $X\sim B\left(3,\frac{1}{3}\right)$, amb $q=\frac{2}{3}$.

    La probabilitat que no s'aturi cap vegada és

    $$
    P(X=0)=\left(\frac{2}{3}\right)^3=\frac{8}{27}\approx 0{,}2963
    $$

    La probabilitat que s'aturi exactament dues vegades és

    $$
    P(X=2)=\binom{3}{2}\left(\frac{1}{3}\right)^2\cdot\frac{2}{3}=3\cdot\frac{1}{9}\cdot\frac{2}{3}=\frac{2}{9}\approx 0{,}2222
    $$

    **Una altra manera de resoldre-ho**

    Amb un arbre de tres etapes, només un camí no té cap aturada i n'hi ha tres que en tenen dues. Cadascun d'aquests tres té probabilitat $\frac{1}{3}\cdot\frac{1}{3}\cdot\frac{2}{3}=\frac{2}{27}$, i $3\cdot\frac{2}{27}=\frac{2}{9}$.

---

**PAU.PE.14.**
**Inscripcions a activitats**

*(apartat 4.1 de l'opció A de l'exercici 4 de la convocatòria extraordinària de 2026, sèrie 2; 1,5 punts)*. Tres amics —la Carme, el Saïd i el Martí— van crear fa uns anys una petita associació dedicada a la divulgació de les matemàtiques. En aquesta associació organitzen tallers per a famílies, visiten escoles i instituts d'arreu del país, i imparteixen seminaris en línia.

El curs passat van dur a terme un total de $240$ activitats, repartides en $96$ tallers familiars, $84$ xerrades en escoles o instituts i $60$ seminaris en línia. Els dos primers tipus d'activitats són presencials, mentre que els seminaris en línia, evidentment, no ho són.

- **4.1.** Aquest curs, durant una setmana concreta, el formulari d'inscripció del web de l'associació rep $15$ inscripcions independents, cadascuna de les quals correspon a un dels tres tipus d'activitats. Suposant que la distribució de les inscripcions es manté com el curs passat, calculeu la probabilitat que exactament $10$ de les $15$ inscripcions siguin per a activitats presencials. Determineu el nombre esperat d'inscripcions a activitats presencials d'aquella setmana. *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.14"
    La probabilitat que una inscripció sigui per a una activitat presencial és

    $$
    p=\frac{96+84}{240}=\frac{180}{240}=0{,}75
    $$

    Anomenem $X$: «nombre d'inscripcions, entre les $15$, per a activitats presencials». Com que les inscripcions són independents, $X\sim B(15;\,0{,}75)$, amb $q=0{,}25$.

    La probabilitat que n'hi hagi exactament $10$ és

    $$
    P(X=10)=\binom{15}{10}\cdot 0{,}75^{10}\cdot 0{,}25^5=3003\cdot 0{,}75^{10}\cdot 0{,}25^5\approx 0{,}1651
    $$

    El nombre esperat d'inscripcions és la mitjana de la variable:

    $$
    \mu=n\,p=15\cdot 0{,}75=11{,}25
    $$

    La probabilitat és $0{,}1651$ i esperem unes $11$ inscripcions a activitats presencials.

### Distribució normal i aproximació de la binomial

**PAU.PE.15.**
**Pes de les vaques**

*(apartat a) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1 punt)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **a)** Calculeu, de manera raonada, la probabilitat que si agafem a l'atzar una vaca frisona d'aquesta granja, el seu pes estigui entre $531$ i $629\,\text{kg}$. *[1 punt]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

??? example "Mostra la solució pas a pas del problema PAU.PE.15"
    Anomenem $X$: «pes d'una vaca, en quilograms». Sabem que $X\sim N(580,25)$. Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(531\leq X\leq 629)&=P\left(\frac{531-580}{25}\leq Z\leq\frac{629-580}{25}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    La probabilitat que el pes estigui entre $531$ i $629\,\text{kg}$ és $0{,}95$.

    L'apartat **b)** d'aquest exercici és el problema PAU.PE.22.

---

**PAU.PE.16.**
**Pàgines web eficients**

*(apartat 3.1 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.1.** Suposem que, cada vegada que seleccionem una pàgina web per a la mostra, aquesta pot ser eficient (o no ser-ho) amb una probabilitat $p=0{,}5$ i que el fet que una pàgina sigui eficient (o no) és independent del fet que la resta de pàgines ho siguin (o no). Considerem la variable aleatòria $X$, que compta el nombre de pàgines, d'entre les $2500$ de la mostra, que són eficients. Quina distribució té la variable $X$? Calculeu la probabilitat que com a molt $1299$ pàgines siguin eficients. Per a fer-ho, utilitzeu l'aproximació per la distribució normal sense fer la correcció per continuïtat. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

??? example "Mostra la solució pas a pas del problema PAU.PE.16"
    $X$ compta els èxits de $2500$ intents independents amb la mateixa probabilitat. Per tant, segueix una distribució binomial: $X\sim B(2500;\,0{,}5)$.

    Com que $n\geq 30$ i $n\,p=n\,q=1250\geq 5$, la podem aproximar per una normal amb

    $$
    \mu=n\,p=1250
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}=\sqrt{2500\cdot 0{,}5\cdot 0{,}5}=\sqrt{625}=25
    $$

    És a dir, $X'\sim N(1250,25)$. Sense la correcció de continuïtat, tipifiquem directament $1299$:

    $$
    P(X\leq 1299)\approx P(X'\leq 1299)=P\left(Z\leq\frac{1299-1250}{25}\right)=P(Z\leq 1{,}96)
    $$

    Fora de l'interval de $-1{,}96$ a $1{,}96$ hi ha $1-0{,}95=0{,}05$ i, per simetria, la meitat és a la dreta:

    $$
    P(Z\leq 1{,}96)=1-\frac{0{,}05}{2}=0{,}975
    $$

    La probabilitat que, com a molt, $1299$ pàgines siguin eficients és $0{,}975$.

    L'apartat **3.2** d'aquest exercici és el problema PAU.PE.27.

### Problemes d'entrenament de distribucions

**PAU.PE.17.**
**Pots de melmelada**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una cooperativa envasa melmelada en dues línies. La línia A omple el $60\,\%$ dels pots i la línia B, la resta. El $2\,\%$ dels pots de la línia A i el $7\,\%$ dels de la línia B queden mal tancats.

- **a)** Triem un pot a l'atzar. Quina és la probabilitat que estigui mal tancat? Si està mal tancat, quina és la probabilitat que l'hagi omplert la línia B? *[1,25 punts]*
- **b)** Els pots de les dues línies es barregen i es venen en caixes de $20$. Suposem que els pots d'una caixa són independents. Una botiga retorna la caixa si hi troba dos pots mal tancats o més. Quina és la probabilitat que la retorni? De $500$ caixes, quantes esperem que es retornin? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.17"
    **Apartat a**

    Anomenem $A$: «el pot és de la línia A», $B$: «el pot és de la línia B» i $M$: «el pot està mal tancat». Les dades són

    $$
    P(A)=0{,}6
    \qquad
    P(B)=0{,}4
    \qquad
    P(M\mid A)=0{,}02
    \qquad
    P(M\mid B)=0{,}07
    $$

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(M)&=P(A)\,P(M\mid A)+P(B)\,P(M\mid B)\\
    &=0{,}6\cdot 0{,}02+0{,}4\cdot 0{,}07=0{,}012+0{,}028=0{,}04
    \end{aligned}
    $$

    I, després, el teorema de Bayes:

    $$
    P(B\mid M)=\frac{P(B)\,P(M\mid B)}{P(M)}=\frac{0{,}028}{0{,}04}=0{,}7
    $$

    La probabilitat que un pot estigui mal tancat és $0{,}04$. Si ho està, la probabilitat que sigui de la línia B és $0{,}7$.

    **Apartat b**

    Anomenem $X$: «nombre de pots mal tancats d'una caixa». Hi ha $20$ pots independents i la probabilitat que un estigui mal tancat és la de l'apartat anterior. Per tant, $X\sim B(20;\,0{,}04)$, amb $q=0{,}96$.

    El contrari de «dos o més» és «cap o un»:

    $$
    \begin{aligned}
    P(X\geq 2)&=1-P(X=0)-P(X=1)\\
    &=1-0{,}96^{20}-20\cdot 0{,}04\cdot 0{,}96^{19}\\
    &\approx 1-0{,}4420-0{,}3683=0{,}1897
    \end{aligned}
    $$

    La probabilitat que retorni una caixa és $0{,}1897$. De $500$ caixes, esperem que se'n retornin $500\cdot 0{,}1897\approx 94{,}9$, és a dir, unes $95$.

---

**PAU.PE.18.**
**Servei d'ambulàncies**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triguen les ambulàncies d'una comarca a arribar al lloc de l'avís segueix una distribució normal de mitjana $11$ minuts i desviació típica $3$ minuts. Els temps de serveis diferents són independents.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

- **a)** Calcula la probabilitat que una ambulància trigui entre $5{,}12$ i $16{,}88$ minuts. Quina és la probabilitat que trigui més de $16{,}88$ minuts? *[1,25 punts]*
- **b)** Es considera que un servei arriba amb retard si triga més de $16{,}88$ minuts. Quina és la probabilitat que, de $10$ serveis, almenys un arribi amb retard? En un mes amb $400$ serveis, quants esperem que arribin amb retard? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.18"
    **Apartat a**

    Anomenem $X$: «temps d'arribada, en minuts». Sabem que $X\sim N(11,3)$. Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(5{,}12\leq X\leq 16{,}88)&=P\left(\frac{5{,}12-11}{3}\leq Z\leq\frac{16{,}88-11}{3}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    Fora d'aquest interval hi ha una probabilitat de $1-0{,}95=0{,}05$. Com que la normal és simètrica, la meitat és a la dreta:

    $$
    P(X>16{,}88)=P(Z>1{,}96)=\frac{0{,}05}{2}=0{,}025
    $$

    **Apartat b**

    Ara comptem serveis. Anomenem $Y$: «nombre de serveis, entre els $10$, que arriben amb retard». Són independents i la probabilitat de retard és $0{,}025$. Per tant, $Y\sim B(10;\,0{,}025)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}975^{10}\approx 1-0{,}7763=0{,}2237
    $$

    La probabilitat que almenys un arribi amb retard és $0{,}2237$.

    Entre $400$ serveis, el nombre de retards segueix una $B(400;\,0{,}025)$ i la mitjana és $n\,p=400\cdot 0{,}025=10$. Esperem que arribin amb retard $10$ serveis.

---

**PAU.PE.19.**
**Lliuraments l'endemà**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una empresa de paqueteria assegura que el $90\,\%$ dels paquets arriba l'endemà de la comanda. Una associació de consumidors vol comprovar-ho i fa el seguiment de $900$ paquets triats a l'atzar.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(Z\leq 2)=0{,}9772$.

- **a)** Suposem que l'empresa diu la veritat i que els lliuraments són independents. Anomenem $X$ el nombre de paquets, entre els $900$, que arriben l'endemà. Quina distribució té $X$? Calcula la probabilitat que n'arribin, com a molt, $792$. Fes servir l'aproximació per la distribució normal sense la correcció de continuïtat. *[1,5 punts]*
- **b)** En el seguiment, només han arribat l'endemà $792$ paquets. Quin percentatge representen? A partir del resultat de l'apartat anterior, raona si les dades fan dubtar de l'afirmació de l'empresa. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.19"
    **Apartat a**

    $X$ compta els èxits de $900$ intents independents, tots amb probabilitat $0{,}9$. Per tant, $X\sim B(900;\,0{,}9)$, amb $q=0{,}1$.

    Com que $n=900\geq 30$, $n\,p=810\geq 5$ i $n\,q=90\geq 5$, la podem aproximar per una normal amb

    $$
    \mu=n\,p=810
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}=\sqrt{900\cdot 0{,}9\cdot 0{,}1}=\sqrt{81}=9
    $$

    És a dir, $X'\sim N(810,9)$. Tipifiquem $792$ sense la correcció de continuïtat:

    $$
    \begin{aligned}
    P(X\leq 792)&\approx P(X'\leq 792)=P\left(Z\leq\frac{792-810}{9}\right)=P(Z\leq -2)\\
    &=1-P(Z\leq 2)=1-0{,}9772=0{,}0228
    \end{aligned}
    $$

    **Apartat b**

    Han arribat l'endemà

    $$
    \frac{792}{900}=0{,}88
    $$

    dels paquets, és a dir, el $88\,\%$.

    Si l'afirmació de l'empresa fos certa, només en un $2{,}28\,\%$ dels seguiments arribarien $792$ paquets o menys. És un resultat poc probable. Per tant, les dades **fan dubtar** de l'afirmació, encara que no demostren que sigui falsa: un resultat poc probable també pot passar per atzar.

### Interval per a la mitjana amb desviació típica coneguda

**PAU.PE.20.**
**Envasos de iogurt**

*(problema 5 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els envasos d'una marca determinada de iogurts indiquen que contenen de mitjana $150$ grams de iogurt. Hem comprat deu iogurts, n'hem pesat el contingut i hem obtingut les dades següents (en grams):

$$
148,\;149,\;147,\;146,\;149,\;146,\;149,\;148,\;149,\;149
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes dels iogurts, suposant que el pes segueix una distribució normal amb una desviació típica de $3$ grams. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*
- **b)** A partir del resultat obtingut en l'apartat anterior podem afirmar que la informació que hi ha a l'etiqueta és errònia? Justifiqueu la resposta. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.20"
    **Apartat a**

    Anomenem $X$: «pes del contingut d'un iogurt, en grams». Sabem que $X\sim N(\mu,3)$, amb $\mu$ desconeguda. Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{148+149+147+146+149+146+149+148+149+149}{10}=\frac{1480}{10}=148
    $$

    La mitjana mostral té desviació típica $\frac{\sigma}{\sqrt{n}}=\frac{3}{\sqrt{10}}\approx 0{,}9487$ i, per a un nivell de confiança del $95\,\%$, el valor crític és $1{,}96$:

    $$
    \left[148-1{,}96\cdot\frac{3}{\sqrt{10}},\;148+1{,}96\cdot\frac{3}{\sqrt{10}}\right]\approx[146{,}1406;\,149{,}8594]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del pes és entre $146{,}14$ i $149{,}86\,\text{g}$.

    **Apartat b**

    L'etiqueta diu que la mitjana és de $150\,\text{g}$, però $150$ **no pertany** a l'interval: és més gran que tots els seus valors. Per tant, amb un nivell de confiança del $95\,\%$, podem afirmar que la informació és errònia i que els envasos contenen, de mitjana, menys iogurt del que s'hi indica.

---

**PAU.PE.21.**
**Autobusos a l'aeroport**

*(qüestió 6 de la convocatòria extraordinària de 2024, sèrie 3; 2,5 punts)*. Una empresa d'autobusos afirma que fa el trajecte entre l'aeroport i el centre de la ciutat en $30$ minuts. Hem obtingut una mostra del temps, en minuts, que ha trigat en $10$ trajectes escollits a l'atzar:

$$
33,\;29,\;28,\;31,\;34,\;35,\;32,\;29,\;37,\;35
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana del temps de trajecte, suposant que aquest temps segueix una distribució normal amb una desviació típica de $2$ minuts. *[1,5 punts]*
- **b)** A partir del resultat obtingut en l'apartat anterior, podem afirmar que la informació que proporciona l'empresa d'autobusos és errònia? Justifiqueu la resposta. *[1 punt]*

Nota: Recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Recordeu també que l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ quan la variància $\sigma^2$ és coneguda és donat per

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.21"
    **Apartat a**

    Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{33+29+28+31+34+35+32+29+37+35}{10}=\frac{323}{10}=32{,}3
    $$

    Coneixem $\sigma=2$ i, per al $95\,\%$, $z_\gamma=1{,}96$. Substituïm a la fórmula:

    $$
    \left[32{,}3-1{,}96\cdot\frac{2}{\sqrt{10}},\;32{,}3+1{,}96\cdot\frac{2}{\sqrt{10}}\right]\approx[31{,}0604;\,33{,}5396]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del temps de trajecte és entre $31{,}06$ i $33{,}54$ minuts.

    **Apartat b**

    El valor que dona l'empresa, $30$ minuts, **no pertany** a l'interval. Amb un nivell de confiança del $95\,\%$, podem afirmar que la informació és errònia: de mitjana, el trajecte dura més de $30$ minuts.

---

**PAU.PE.22.**
**Canvi de farratge**

*(apartat b) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1,5 punts; l'apartat a) és el problema PAU.PE.15)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **b)** Creiem que un canvi en el tipus de farratge que es dona a les vaques n'ha modificat la mitjana del pes. Per a comprovar-ho, hem obtingut el pes d'una mostra de $10$ vaques de la granja escollides a l'atzar: $569$, $575$, $611$, $581$, $583$, $614$, $589$, $555$, $566$, $571$. Trobeu un interval de confiança del $95\,\%$ per a la mitjana del pes de les vaques, suposant que aquest pes segueix una distribució normal amb una desviació típica de $25\,\text{kg}$. A partir del resultat obtingut, podem afirmar que la mitjana del pes de les vaques ha canviat? Justifiqueu la resposta. *[1,5 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres normals amb la variància $\sigma^2$ coneguda) és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.22"
    Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{569+575+611+581+583+614+589+555+566+571}{10}=\frac{5814}{10}=581{,}4
    $$

    Amb $\sigma=25$ i $z_\gamma=1{,}96$,

    $$
    \left[581{,}4-1{,}96\cdot\frac{25}{\sqrt{10}},\;581{,}4+1{,}96\cdot\frac{25}{\sqrt{10}}\right]\approx[565{,}9048;\,596{,}8952]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana actual del pes és entre $565{,}90$ i $596{,}90\,\text{kg}$.

    La mitjana anterior, $580\,\text{kg}$, **pertany** a l'interval. Per tant, amb aquesta mostra **no podem afirmar** que la mitjana hagi canviat. Això no demostra que sigui exactament la mateixa: només que les dades són compatibles amb una mitjana de $580\,\text{kg}$.

---

**PAU.PE.23.**
**Paquets de pasta**

*(apartat b) de l'opció B de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; de l'enunciat comú només se'n reprodueix la part que fa referència a aquest apartat)*. Una fàbrica es dedica a elaborar pasta. […] Es fabrica i s'envasa la pasta. Posteriorment, es comprova que la pasta estigui ben feta i envasada correctament, i es verifica que els paquets pesin $500\,\text{g}$ de mitjana.

- **b)** En el control de qualitat, s'ha pres una mostra a l'atzar del pes en grams de $9$ paquets de pasta i s'han obtingut els valors següents: $501$, $506$, $497$, $495$, $503$, $491$, $512$, $505$, $499$. Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes del paquet de pasta, suposant que aquest pes segueix una distribució normal amb una desviació típica de $4\,\text{g}$. A partir d'aquestes dades, raoneu breument si podem afirmar que l'etiqueta que diu que els paquets són de $500\,\text{g}$ és incorrecta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.22.

??? example "Mostra la solució pas a pas del problema PAU.PE.23"
    Calculem la mitjana de la mostra, de mida $n=9$:

    $$
    \bar{x}=\frac{501+506+497+495+503+491+512+505+499}{9}=\frac{4509}{9}=501
    $$

    Amb $\sigma=4$ i $z_\gamma=1{,}96$,

    $$
    \left[501-1{,}96\cdot\frac{4}{\sqrt{9}},\;501+1{,}96\cdot\frac{4}{\sqrt{9}}\right]\approx[498{,}3867;\,503{,}6133]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del pes és entre $498{,}39$ i $503{,}61\,\text{g}$. Com que $500\,\text{g}$ **pertany** a l'interval, **no podem afirmar** que l'etiqueta sigui incorrecta.

### Interval per a la mitjana amb desviació típica desconeguda

**PAU.PE.24.**
**Temps a una xarxa social**

*(qüestió 6 de la convocatòria ordinària de 2024, sèrie 5; 2,5 punts)*. Es vol saber el temps mitjà, en minuts, que l'alumnat d'un institut passa diàriament connectat a una xarxa social determinada. S'ha seleccionat una mostra de $175$ estudiants i se'ls ha demanat aquesta dada. En aquesta mostra s'ha obtingut una mitjana de $90$ minuts, amb una desviació típica de $7$ minuts.

Nota: Per a resoldre aquest problema, recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$. Recordeu també que l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ quan la variància $\sigma^2$ és desconeguda i la mostra és gran és donat per

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per al temps mitjà que l'alumnat passa diàriament connectat a aquesta xarxa social. *[1 punt]*
- **b)** Construïu un interval de confiança del $99\,\%$ per al temps mitjà que l'alumnat passa diàriament connectat a aquesta xarxa social. Expliqueu per què aquest interval i el de l'apartat anterior són diferents i quina informació ens dona exactament cada un. *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.24"
    **Apartat a**

    Les dades són $n=175$, $\bar{x}=90$ i $s=7$. No coneixem la desviació típica de la població, però la mostra és gran i podem fer servir la de la mostra, $s$. Per al $95\,\%$, $z_\gamma=1{,}96$:

    $$
    \left[90-1{,}96\cdot\frac{7}{\sqrt{175}},\;90+1{,}96\cdot\frac{7}{\sqrt{175}}\right]\approx[88{,}9629;\,91{,}0371]
    $$

    **Apartat b**

    Per al $99\,\%$, l'únic que canvia és $z_\gamma=2{,}58$:

    $$
    \left[90-2{,}58\cdot\frac{7}{\sqrt{175}},\;90+2{,}58\cdot\frac{7}{\sqrt{175}}\right]\approx[88{,}6348;\,91{,}3652]
    $$

    Els dos intervals tenen el mateix centre, la mitjana de la mostra, però el del $99\,\%$ és **més ample**: per tenir més confiança que l'interval conté la mitjana de la població, cal incloure-hi més valors.

    El primer ens diu que, amb un nivell de confiança del $95\,\%$, el temps mitjà de tot l'alumnat és entre $88{,}96$ i $91{,}04$ minuts; el segon, que, amb un nivell de confiança del $99\,\%$, és entre $88{,}63$ i $91{,}37$ minuts. És a dir, si repetíssim l'estudi amb moltes mostres, aproximadament el $95\,\%$ dels intervals del primer tipus i el $99\,\%$ dels del segon contindrien el temps mitjà real.

---

**PAU.PE.25.**
**Despesa a la cafeteria**

*(problema 6 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Es vol saber la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria de l'institut. S'ha seleccionat una mostra de $250$ estudiants i se'ls ha demanat aquesta dada. En aquesta mostra hem obtingut una despesa mitjana de $5$ euros, amb una desviació típica d'$1{,}5$. Per resoldre aquest problema recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$.

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **b)** Construïu un interval de confiança del $99\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **c)** Expliqueu perquè els dos intervals anteriors són diferents i quina informació ens dona exactament cada un d'ells. *[0,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.25"
    Les dades són $n=250$, $\bar{x}=5$ i $s=1{,}5$. Com que la mostra és gran, fem servir $s$ en lloc de la desviació típica de la població, que no coneixem.

    **Apartat a**

    Per al $95\,\%$, el valor crític és $1{,}96$:

    $$
    \left[5-1{,}96\cdot\frac{1{,}5}{\sqrt{250}},\;5+1{,}96\cdot\frac{1{,}5}{\sqrt{250}}\right]\approx[4{,}8141;\,5{,}1859]
    $$

    **Apartat b**

    Per al $99\,\%$, el valor crític és $2{,}58$:

    $$
    \left[5-2{,}58\cdot\frac{1{,}5}{\sqrt{250}},\;5+2{,}58\cdot\frac{1{,}5}{\sqrt{250}}\right]\approx[4{,}7552;\,5{,}2448]
    $$

    **Apartat c**

    Són diferents perquè el nivell de confiança és diferent. Si volem més confiança, l'interval ha de ser més ample. El primer indica que, amb un nivell de confiança del $95\,\%$, la despesa setmanal mitjana de tot l'alumnat és entre $4{,}81$ i $5{,}19\,€$; el segon, que, amb un nivell de confiança del $99\,\%$, és entre $4{,}76$ i $5{,}24\,€$.

---

**PAU.PE.26.**
**Temps al parc natural**

*(apartat b) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts; l'apartat a) és el problema PAU.PE.6)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **b)** Volem fer un estudi del temps que passen de mitjana els visitants dins del parc. Hem preguntat a $100$ visitants quanta estona han estat dins del parc i hem obtingut una mitjana de $231$ minuts amb una desviació típica de $32$ minuts. Construïu un interval de confiança del $95\,\%$ per al temps mitjà que passen els visitants dins del parc. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres grans amb la variància $\sigma^2$ desconeguda) és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.26"
    Les dades són $n=100$, $\bar{x}=231$ i $s=32$. La desviació típica de la població és desconeguda i la mostra és gran. Amb $z_\gamma=1{,}96$,

    $$
    \left[231-1{,}96\cdot\frac{32}{\sqrt{100}},\;231+1{,}96\cdot\frac{32}{\sqrt{100}}\right]=[224{,}728;\,237{,}272]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà que passen els visitants dins del parc és entre $224{,}73$ i $237{,}27$ minuts.

---

**PAU.PE.27.**
**Temps de càrrega**

*(apartat 3.2 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.16)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.2.** En la mostra de $n=2500$ pàgines web, hem obtingut una mitjana mostral del temps de càrrega de $\bar{x}=2{,}95$ segons i una desviació típica mostral de $s=0{,}38$ segons. Construïu un interval de confiança del $95\,\%$ per al temps mitjà de càrrega de les pàgines web que gestiona l'empresa. A partir de l'interval obtingut, què podem dir sobre l'afirmació de l'empresa que almenys el $50\,\%$ de les pàgines web que gestiona són eficients? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.26.

??? example "Mostra la solució pas a pas del problema PAU.PE.27"
    La desviació típica de la població és desconeguda i la mostra és gran. Amb $z_\gamma=1{,}96$,

    $$
    \left[2{,}95-1{,}96\cdot\frac{0{,}38}{\sqrt{2500}},\;2{,}95+1{,}96\cdot\frac{0{,}38}{\sqrt{2500}}\right]\approx[2{,}9351;\,2{,}9649]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà de càrrega és entre $2{,}9351$ i $2{,}9649$ segons.

    Tots els valors de l'interval són **més petits que $3$ segons**. Si suposem que els temps de càrrega es distribueixen de manera simètrica, com en una normal, la meitat de les pàgines triga menys que la mitjana. Com que la mitjana és inferior a $3$ segons, **més de la meitat** de les pàgines triga menys de $3$ segons. Per tant, el resultat dona suport a l'afirmació de l'empresa.

    **Atenció:** l'interval parla de la **mitjana** del temps de càrrega. No diu que el $95\,\%$ de les pàgines trigui entre $2{,}9351$ i $2{,}9649$ segons, ni que el $95\,\%$ sigui eficient.

### Interval per a la proporció

**PAU.PE.28.**
**Parlar anglès**

*(problema 4 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Volem conèixer el percentatge de persones que parlen anglès en una població determinada. Prenem una mostra aleatòria de $500$ persones de les quals resulta que $189$ parlen anglès.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que parlen anglès en aquella població. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que parlen anglès en aquella població. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.28"
    **Apartat a**

    L'estimació puntual és la proporció de la mostra:

    $$
    \hat{p}=\frac{189}{500}=0{,}378
    $$

    El percentatge estimat és del $37{,}8\,\%$.

    **Apartat b**

    Com que $n\geq 30$, $n\,\hat{p}=189\geq 5$ i $n(1-\hat{p})=311\geq 5$, la mostra és prou gran per aplicar la fórmula. La desviació típica de la proporció és

    $$
    \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}=\sqrt{\frac{0{,}378\cdot 0{,}622}{500}}\approx 0{,}02168
    $$

    Amb el valor crític $1{,}96$,

    $$
    [0{,}378-1{,}96\cdot 0{,}02168;\,0{,}378+1{,}96\cdot 0{,}02168]\approx[0{,}3355;\,0{,}4205]
    $$

    Amb un nivell de confiança del $95\,\%$, parla anglès entre el $33{,}55\,\%$ i el $42{,}05\,\%$ de la població.

---

**PAU.PE.29.**
**Poliesportiu municipal**

*(qüestió 6 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts; l'interval es torna a demanar a l'exercici 3 de la prova model de 2025, l'altre apartat del qual és el problema PAU.PE.4)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que estan a favor de la construcció del poliesportiu. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que estan a favor de la construcció del poliesportiu en aquesta població. *[1,5 punts]*

Nota: Recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Recordeu també que, per a mostres grans, l'interval de confiança per a una proporció amb un nivell de confiança $\gamma\in(0,1)$ és donat per

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.29"
    **Apartat a**

    L'estimació puntual és la proporció de la mostra:

    $$
    \hat{p}=\frac{218}{350}\approx 0{,}6229
    $$

    El percentatge estimat és del $62{,}29\,\%$.

    **Apartat b**

    Calculem la desviació típica de la proporció, sense arrodonir $\hat{p}$ a la calculadora:

    $$
    \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\approx\sqrt{\frac{0{,}6229\cdot 0{,}3771}{350}}\approx 0{,}02591
    $$

    Amb $z_\gamma=1{,}96$,

    $$
    [0{,}6229-1{,}96\cdot 0{,}02591;\,0{,}6229+1{,}96\cdot 0{,}02591]\approx[0{,}5721;\,0{,}6736]
    $$

    Amb un nivell de confiança del $95\,\%$, està a favor del poliesportiu entre el $57{,}21\,\%$ i el $67{,}36\,\%$ de la població. Segons com s'arrodoneixin els càlculs intermedis, l'última xifra pot variar.

---

**PAU.PE.30.**
**Revisió de bicicletes elèctriques**

*(apartat b) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; l'apartat a) és el problema PAU.PE.9)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **b)** El responsable de qualitat creu que la dada segons la qual un $15\,\%$ de bicicletes elèctriques tenen algun problema que requereix el servei postvenda ha quedat desfasada. Considera que actualment tant la tecnologia com els controls de qualitat previs han millorat molt i aquesta proporció ha disminuït. Per a comprovar-ho, pren una mostra de $100$ bicicletes elèctriques que ha venut en els darrers mesos i observa que només $8$ han requerit una revisió postvenda. A partir d'aquestes dades, trobeu un interval de confiança del $95\,\%$ per a la proporció de bicicletes elèctriques que tenen algun problema i requereixen una revisió postvenda. A partir del resultat obtingut, podem afirmar que aquesta proporció ha disminuït? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

??? example "Mostra la solució pas a pas del problema PAU.PE.30"
    La proporció de la mostra és

    $$
    \hat{p}=\frac{8}{100}=0{,}08
    $$

    Amb $n=100$ i $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}08\cdot 0{,}92}{100}}\approx 1{,}96\cdot 0{,}02713\approx 0{,}0532
    $$

    $$
    [0{,}08-0{,}0532;\,0{,}08+0{,}0532]=[0{,}0268;\,0{,}1332]
    $$

    Amb un nivell de confiança del $95\,\%$, la proporció actual de bicicletes elèctriques que requereixen una revisió és entre el $2{,}68\,\%$ i el $13{,}32\,\%$.

    La proporció anterior, $0{,}15$, és **més gran que tots els valors** de l'interval. Per tant, amb aquest nivell de confiança, podem afirmar que la proporció **ha disminuït**.

---

**PAU.PE.31.**
**Nou mètode d'ensenyament**

*(apartat 3.2 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.5)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.2.** El professor vol estimar la nova proporció d'estudiants que aproven l'assignatura després d'introduir un nou mètode d'ensenyament. Per fer-ho, selecciona una mostra aleatòria de $n=80$ estudiants i observa que $55$ d'ells han aprovat. Trobeu un interval de confiança del $95\,\%$ per a la proporció $p$ d'aprovats amb el nou mètode. L'interval obtingut permet afirmar que el nou mètode ha millorat la taxa d'aprovats respecte de la situació anterior? Raoneu la resposta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

??? example "Mostra la solució pas a pas del problema PAU.PE.31"
    La proporció de la mostra és

    $$
    \hat{p}=\frac{55}{80}=0{,}6875
    $$

    Amb $n=80$ i $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}6875\cdot 0{,}3125}{80}}\approx 1{,}96\cdot 0{,}05182\approx 0{,}1016
    $$

    $$
    [0{,}6875-0{,}1016;\,0{,}6875+0{,}1016]=[0{,}5859;\,0{,}7891]
    $$

    Amb un nivell de confiança del $95\,\%$, la proporció d'aprovats amb el nou mètode és entre el $58{,}59\,\%$ i el $78{,}91\,\%$.

    Per comparar-la amb la situació anterior, calculem la proporció d'aprovats que hi havia amb la probabilitat total:

    $$
    0{,}7\cdot 0{,}6+0{,}3\cdot 0{,}85=0{,}42+0{,}255=0{,}675
    $$

    Com que $0{,}675$ **pertany** a l'interval, **no podem afirmar** que el nou mètode hagi millorat la taxa d'aprovats. La proporció de la mostra és una mica més alta que l'anterior, però la diferència pot ser deguda a l'atzar de la mostra.

### Problemes d'entrenament d'inferència

**PAU.PE.32.**
**Transport universitari**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El $35\,\%$ dels estudiants d'un campus viu fora de la ciutat. Van al campus amb autobús el $80\,\%$ dels que viuen fora i el $20\,\%$ dels que viuen a la ciutat.

- **a)** Triem un estudiant a l'atzar. Quina és la probabilitat que vagi al campus amb autobús? Si hi va amb autobús, quina és la probabilitat que visqui fora de la ciutat? *[1,25 punts]*
- **b)** La universitat ha aconseguit que hi passin més autobusos. Uns mesos després, pregunta a $200$ estudiants triats a l'atzar com van al campus i $104$ responen que amb autobús. Troba un interval de confiança del $95\,\%$ per a la proporció actual d'estudiants que hi van amb autobús. Podem afirmar que aquesta proporció ha augmentat? Raona la resposta. *[1,25 punts]*

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la proporció (mostres grans) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.32"
    **Apartat a**

    Anomenem $F$: «viu fora de la ciutat» i $A$: «va al campus amb autobús». Les dades són

    $$
    P(F)=0{,}35
    \qquad
    P(\overline{F})=0{,}65
    \qquad
    P(A\mid F)=0{,}8
    \qquad
    P(A\mid\overline{F})=0{,}2
    $$

    Apliquem la probabilitat total i el teorema de Bayes:

    $$
    \begin{aligned}
    P(A)&=P(F)\,P(A\mid F)+P(\overline{F})\,P(A\mid\overline{F})\\
    &=0{,}35\cdot 0{,}8+0{,}65\cdot 0{,}2=0{,}28+0{,}13=0{,}41
    \end{aligned}
    $$

    $$
    P(F\mid A)=\frac{P(F)\,P(A\mid F)}{P(A)}=\frac{0{,}28}{0{,}41}\approx 0{,}6829
    $$

    La probabilitat que hi vagi amb autobús és $0{,}41$. Si hi va amb autobús, la probabilitat que visqui fora és $0{,}6829$.

    **Apartat b**

    La proporció de la mostra és

    $$
    \hat{p}=\frac{104}{200}=0{,}52
    $$

    La mostra és gran, perquè $n\,\hat{p}=104\geq 5$ i $n(1-\hat{p})=96\geq 5$. Amb $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}52\cdot 0{,}48}{200}}\approx 1{,}96\cdot 0{,}03533\approx 0{,}0692
    $$

    $$
    [0{,}52-0{,}0692;\,0{,}52+0{,}0692]=[0{,}4508;\,0{,}5892]
    $$

    Amb un nivell de confiança del $95\,\%$, va al campus amb autobús entre el $45{,}08\,\%$ i el $58{,}92\,\%$ dels estudiants.

    La proporció anterior és la de l'apartat **a)**, $0{,}41$, i és més petita que tots els valors de l'interval. Per tant, amb aquest nivell de confiança, **podem afirmar** que la proporció ha augmentat.

---

**PAU.PE.33.**
**Menjar a domicili**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triga un restaurant a lliurar les comandes a domicili segueix una distribució normal de mitjana $28$ minuts i desviació típica $4$ minuts.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la mitjana (mostres normals amb la variància $\sigma^2$ coneguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

- **a)** Calcula, de manera raonada, la probabilitat que una comanda trigui entre $20{,}16$ i $35{,}84$ minuts. *[1 punt]*
- **b)** El restaurant ha canviat el sistema de repartiment i ha mesurat el temps de $8$ comandes triades a l'atzar, en minuts: $25$, $23$, $28$, $24$, $26$, $22$, $27$, $25$. Suposem que el temps continua seguint una distribució normal de desviació típica $4$ minuts. Troba un interval de confiança del $95\,\%$ per al temps mitjà de lliurament. Podem afirmar que el temps mitjà ha disminuït? *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.33"
    **Apartat a**

    Anomenem $X$: «temps de lliurament, en minuts». Sabem que $X\sim N(28,4)$. Tipifiquem els extrems:

    $$
    \begin{aligned}
    P(20{,}16\leq X\leq 35{,}84)&=P\left(\frac{20{,}16-28}{4}\leq Z\leq\frac{35{,}84-28}{4}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    **Apartat b**

    Calculem la mitjana de la mostra, de mida $n=8$:

    $$
    \bar{x}=\frac{25+23+28+24+26+22+27+25}{8}=\frac{200}{8}=25
    $$

    La mostra és petita, però la població és normal i coneixem $\sigma=4$. Amb $z_\gamma=1{,}96$,

    $$
    \left[25-1{,}96\cdot\frac{4}{\sqrt{8}},\;25+1{,}96\cdot\frac{4}{\sqrt{8}}\right]\approx[22{,}2281;\,27{,}7719]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà és entre $22{,}23$ i $27{,}77$ minuts.

    La mitjana anterior, $28$ minuts, és més gran que tots els valors de l'interval. Per tant, amb aquest nivell de confiança, **podem afirmar** que el temps mitjà ha disminuït.

    **Atenció:** els dos intervals són diferents. El de l'apartat **a)** conté el temps del $95\,\%$ de les **comandes** amb el sistema antic; el de l'apartat **b)** estima el temps **mitjà** amb el sistema nou.

---

**PAU.PE.34.**
**Residus de les llars**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Un ajuntament vol conèixer la quantitat mitjana de residus que genera una llar en una setmana. En una mostra aleatòria de $225$ llars, la mitjana ha estat de $8{,}4\,\text{kg}$, amb una desviació típica d'$1{,}8\,\text{kg}$.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$, i que l'interval de confiança per a la mitjana (mostres grans amb la variància $\sigma^2$ desconeguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

- **a)** Construeix els intervals de confiança del $95\,\%$ i del $99\,\%$ per a la quantitat mitjana de residus per llar. Quin és més ample? Per què? *[1,25 punts]*
- **b)** Un informe afirma que la mitjana és de $8{,}6\,\text{kg}$. Amb un nivell de confiança del $95\,\%$, el podem desmentir? I si la mateixa mitjana i la mateixa desviació típica s'haguessin obtingut amb una mostra de $900$ llars? Raona les respostes. *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.34"
    **Apartat a**

    Les dades són $n=225$, $\bar{x}=8{,}4$ i $s=1{,}8$. No coneixem la desviació típica de la població, però la mostra és gran. Calculem

    $$
    \frac{s}{\sqrt{n}}=\frac{1{,}8}{\sqrt{225}}=\frac{1{,}8}{15}=0{,}12
    $$

    Per al $95\,\%$, $z_\gamma=1{,}96$:

    $$
    [8{,}4-1{,}96\cdot 0{,}12;\,8{,}4+1{,}96\cdot 0{,}12]=[8{,}1648;\,8{,}6352]
    $$

    Per al $99\,\%$, $z_\gamma=2{,}58$:

    $$
    [8{,}4-2{,}58\cdot 0{,}12;\,8{,}4+2{,}58\cdot 0{,}12]=[8{,}0904;\,8{,}7096]
    $$

    El del $99\,\%$ és més ample: per tenir més confiança que l'interval conté la mitjana de totes les llars, cal incloure-hi més valors.

    **Apartat b**

    Amb $225$ llars, $8{,}6$ **pertany** a l'interval del $95\,\%$, $[8{,}1648;\,8{,}6352]$. Les dades són compatibles amb l'informe i **no el podem desmentir**.

    Amb $900$ llars, l'interval del $95\,\%$ és

    $$
    \left[8{,}4-1{,}96\cdot\frac{1{,}8}{\sqrt{900}},\;8{,}4+1{,}96\cdot\frac{1{,}8}{\sqrt{900}}\right]=[8{,}2824;\,8{,}5176]
    $$

    Ara $8{,}6$ és més gran que tots els valors de l'interval. Amb un nivell de confiança del $95\,\%$, **podem desmentir** l'informe: la mitjana és més petita.

    La mostra és quatre vegades més gran i l'interval, la meitat d'ample. Amb una estimació més precisa, la mateixa diferència ja és suficient per descartar el valor de l'informe.

!!! tip "Genera exercicis nous amb una IA"

    Tria què vols practicar, obre el desplegable i copia les instruccions amb el botó de la dreta. Enganxa-les a l'assistent d'IA que facis servir (ChatGPT, Gemini, Copilot, Claude...): et proposarà exercicis nous a partir dels apunts del web i et guiarà pas a pas, sense donar-te la solució de seguida.

    ??? note "Esdeveniments i càlcul de probabilitats"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis d'operacions amb esdeveniments i de càlcul de probabilitats amb la regla de Laplace i les propietats de la probabilitat. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Probabilitat condicionada"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis de probabilitat condicionada, d'independència d'esdeveniments i de taules de contingència. Espera que defineixi els esdeveniments i escrigui les dades amb la notació adequada abans de calcular. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Diagrames d'arbre i teorema de Bayes"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar problemes d'experiments compostos, de probabilitat total i del teorema de Bayes. Espera que defineixi els esdeveniments i dibuixi o descrigui el diagrama d'arbre abans de calcular. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Variables aleatòries i distribució binomial"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis de variables aleatòries discretes i de la distribució binomial. Espera que defineixi la variable i justifiqui quina distribució segueix abans de calcular. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Distribució normal"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis de la distribució normal: tipificació, càlcul de probabilitats, obtenció d'un valor a partir d'un percentatge i intervals característics. Si cal la taula de la distribució normal, dona'm només els valors que et demani. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Aproximació de la binomial per la normal"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis d'aproximació de la binomial per la normal. Indica a cada enunciat si cal fer la correcció de continuïtat i espera que comprovi si es pot aproximar. Si cal la taula de la distribució normal, dona'm només els valors que et demani. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Distribució de la mitjana i de la proporció mostrals"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis de mostreig i de la distribució de la mitjana i de la proporció mostrals. Si cal la taula de la distribució normal, dona'm només els valors que et demani. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Intervals de confiança"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar problemes d'intervals de confiança per a la mitjana i per a la proporció, en què també hagi d'interpretar l'interval o decidir si una afirmació és compatible amb les dades. Fes servir els valors crítics dels apunts: 1,645 per al 90 %, 1,96 per al 95 % i 2,58 per al 99 %. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Error màxim i mida de la mostra"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar exercicis d'error màxim i de càlcul de la mida de la mostra, per a la mitjana i per a la proporció. Fes servir els valors crítics dels apunts: 1,645 per al 90 %, 1,96 per al 95 % i 2,58 per al 99 %. Proposa'm exercicis nous d'aquest tipus, del mateix nivell que els del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Proposa una sola pregunta cada vegada i espera el meu procediment. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    ??? note "Problema tipus PAU"

        ```text
        Actua com a professor de Matemàtiques Aplicades a les Ciències Socials II de 2n de batxillerat a Catalunya. Llegeix els apunts i els exercicis del bloc de probabilitat i estadística d'aquest web: https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/ i https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/per-practicar/exercicis_probabilitat/. Si no pots obrir els enllaços, digues-m'ho i et copiaré el contingut. Vull practicar problemes tipus PAU d'aquest bloc. Crea un problema nou, contextualitzat i amb diversos apartats, de l'estil dels de l'apartat «Problemes PAU» del web, amb dades diferents, sense copiar-los i sense continguts que no apareguin als apunts. Indica la puntuació de cada apartat. Fes servir la notació dels apunts i escriu en català, amb coma decimal. Presenta l'enunciat sencer i, després, ves apartat per apartat: espera el meu procediment de cada apartat abans de passar al següent. Si m'equivoco, assenyala el primer pas incorrecte i dona'm una pista breu; mostra la resolució completa només quan l'hagi acabat o te la demani. Revisa els teus càlculs abans de donar-me cap resultat.
        ```

    La IA es pot equivocar. Comprova els resultats amb la calculadora i la [taula de la distribució normal](../distribucions/07_taula-normal.md) i, si tens dubtes, pregunta-ho a classe.

!!! note "Recursos per continuar practicant"

    **PAU de Catalunya**

    - [Examenselectivitat — Matemàtiques CC.SS.](https://examenselectivitat.cat/selectivitat/Matem%C3%A0tiques%20CC.SS./): problemes classificats per temes.
    - [Selecat](https://www.selecat.cat/): exàmens classificats per anys i convocatòries.
    - [Canal Universitats](https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/matematiques-aplicades-cc/): models d'examen i criteris de correcció oficials.

    **Proves d'altres comunitats**

    - [Toomates](https://www.toomates.net/): recopilatoris de proves PAU de diferents comunitats.
    - [Exámenes de PAU](https://www.examenesdepau.com/): cercador de proves per comunitat, assignatura, any i convocatòria.

    Les proves d'altres comunitats són útils per practicar, però els continguts, l'estructura i els criteris de correcció poden diferir dels de les PAU de Catalunya.
