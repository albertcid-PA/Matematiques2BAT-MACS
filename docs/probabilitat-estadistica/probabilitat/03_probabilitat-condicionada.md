# Probabilitat condicionada

Una informació nova pot canviar la probabilitat d'un esdeveniment. La probabilitat que una persona parli japonès no és la mateixa si la triem entre tota la població que si la triem entre els habitants del Japó.

## 1. Definició

!!! abstract "Probabilitat condicionada"
    La probabilitat que passi $A$ **sabent que ha passat** $B$ s'escriu $P(A\mid B)$ i, si $P(B)\neq 0$, es calcula així:

    $$
    P(A\mid B)=\frac{P(A\cap B)}{P(B)}
    $$

$P(A\mid B)$ es llegeix «probabilitat d'$A$ condicionada a $B$». L'esdeveniment que ja sabem que ha passat s'escriu a la dreta de la barra i és el que va al denominador.

La idea és que, si sabem que ha passat $B$, els casos possibles ja no són tots els d'$E$, sinó només els de $B$.

!!! example "Un dau amb informació"
    Llancem un dau i considerem $A$: «surt un nombre parell» i $B$: «surt un nombre més gran que $3$». Quina és la probabilitat que hagi sortit un nombre parell si sabem que és més gran que $3$?

    Si sabem que ha passat $B=\{4,5,6\}$, els casos possibles són $3$. D'aquests, són parells el $4$ i el $6$. Per tant, $P(A\mid B)=\frac{2}{3}$.

    Amb la definició obtenim el mateix resultat:

    $$
    P(A\mid B)=\frac{P(A\cap B)}{P(B)}=\frac{2/6}{3/6}=\frac{2}{3}
    $$

    Sense cap informació, $P(A)=\frac{3}{6}=\frac{1}{2}$. Saber que ha passat $B$ fa augmentar la probabilitat d'$A$.

!!! note "Notació"
    En alguns llibres la probabilitat condicionada s'escriu $P(A/B)$. En aquest cas, la barra no indica cap divisió.

## 2. Taules de contingència

Una **taula de contingència** classifica un conjunt segons dues característiques. És molt útil per calcular probabilitats condicionades, perquè cada fila i cada columna porta el seu total.

!!! example "Préstecs d'una biblioteca"
    Una biblioteca ha classificat $200$ usuaris segons si són joves ($J$) o adults ($\overline{J}$) i segons si fan servir el préstec digital ($D$) o no ($\overline{D}$):

    | | $D$ | $\overline{D}$ | Total |
    |:---|:---:|:---:|:---:|
    | $J$ | $54$ | $36$ | $90$ |
    | $\overline{J}$ | $44$ | $66$ | $110$ |
    | **Total** | $98$ | $102$ | $200$ |

    Triem un usuari a l'atzar. Calcula la probabilitat que:

    **a)** sigui jove;

    **b)** sigui jove i faci servir el préstec digital;

    **c)** faci servir el préstec digital, si sabem que és jove;

    **d)** sigui jove, si sabem que fa servir el préstec digital.

    **Resolució**

    **a)** Hi ha $90$ joves entre els $200$ usuaris:

    $$
    P(J)=\frac{90}{200}=0{,}45
    $$

    **b)** Compleixen les dues condicions $54$ dels $200$ usuaris:

    $$
    P(J\cap D)=\frac{54}{200}=0{,}27
    $$

    **c)** Sabem que és jove. Ens fixem només en la fila $J$, que té $90$ usuaris:

    $$
    P(D\mid J)=\frac{54}{90}=0{,}6
    $$

    **d)** Sabem que fa servir el préstec digital. Ens fixem només en la columna $D$, que té $98$ usuaris:

    $$
    P(J\mid D)=\frac{54}{98}\approx 0{,}5510
    $$

!!! warning "Tres preguntes que s'assemblen"
    En els apartats **b**, **c** i **d** els casos favorables són els mateixos $54$ usuaris. El que canvia és el total amb què els comparem: tots els usuaris, els joves o els que fan servir el préstec digital. En general, $P(D\mid J)\neq P(J\mid D)$.

### Construcció de la taula a partir de percentatges

Si l'enunciat dona percentatges sobre el total, podem imaginar un conjunt de $100$ elements i completar la taula amb sumes i restes.

!!! example "Fibra òptica i plaques solars"
    En una comarca, el $60\,\%$ de les llars té fibra òptica, el $30\,\%$ té plaques solars i el $21\,\%$ té totes dues coses. Triem una llar a l'atzar.

    **a)** Si té plaques solars, quina és la probabilitat que tingui fibra òptica?

    **b)** Si té fibra òptica, quina és la probabilitat que **no** tingui plaques solars?

    **c)** Quina és la probabilitat que no tingui ni fibra òptica ni plaques solars?

    **Resolució**

    Anomenem $F$: «té fibra òptica» i $S$: «té plaques solars». De cada $100$ llars, $60$ tenen fibra, $30$ tenen plaques i $21$ tenen totes dues coses. Completem la resta de caselles:

    | | $S$ | $\overline{S}$ | Total |
    |:---|:---:|:---:|:---:|
    | $F$ | $21$ | $60-21=39$ | $60$ |
    | $\overline{F}$ | $30-21=9$ | $40-9=31$ | $40$ |
    | **Total** | $30$ | $70$ | $100$ |

    **a)** Mirem la columna $S$:

    $$
    P(F\mid S)=\frac{21}{30}=0{,}7
    $$

    **b)** Mirem la fila $F$:

    $$
    P(\overline{S}\mid F)=\frac{39}{60}=0{,}65
    $$

    **c)** Mirem la casella de $\overline{F}$ i $\overline{S}$:

    $$
    P(\overline{F}\cap\overline{S})=\frac{31}{100}=0{,}31
    $$

## 3. Contrari d'una probabilitat condicionada

Quan la condició és la mateixa, les probabilitats d'un esdeveniment i del seu contrari també sumen $1$:

$$
P(\overline{A}\mid B)=1-P(A\mid B)
$$

En l'exemple anterior, $P(S\mid F)=\frac{21}{60}=0{,}35$ i $P(\overline{S}\mid F)=0{,}65=1-0{,}35$.

!!! warning "Només es canvia el que hi ha abans de la barra"
    En general, $P(A\mid\overline{B})$ **no** és $1-P(A\mid B)$, perquè en canviar la condició canvia el conjunt en què ens fixem. En l'exemple, $P(S\mid F)=0{,}35$ i $P(S\mid\overline{F})=\frac{9}{40}=0{,}225$.

## 4. Probabilitat de la intersecció

Si aïllem la intersecció en la definició de probabilitat condicionada, obtenim la **regla del producte**:

!!! abstract "Regla del producte"
    $$
    P(A\cap B)=P(A)\,P(B\mid A)
    $$

!!! example "Un percentatge d'un percentatge"
    El $80\,\%$ dels treballadors d'una empresa fa teletreball algun dia i el $35\,\%$ dels que en fan viu a més de $30\,\text{km}$ de l'oficina. Quina és la probabilitat que un treballador triat a l'atzar faci teletreball i visqui a més de $30\,\text{km}$?

    Anomenem $T$: «fa teletreball» i $L$: «viu a més de $30\,\text{km}$». El $35\,\%$ es refereix **només als que fan teletreball**: és $P(L\mid T)$, no $P(L)$.

    $$
    P(T\cap L)=P(T)\,P(L\mid T)=0{,}8\cdot 0{,}35=0{,}28
    $$

    El $28\,\%$ dels treballadors fa teletreball i viu a més de $30\,\text{km}$.

## 5. Esdeveniments independents

!!! abstract "Definició"
    Dos esdeveniments $A$ i $B$ de probabilitat diferent de zero són **independents** si saber que n'ha passat un no canvia la probabilitat de l'altre:

    $$
    P(A\mid B)=P(A)
    \qquad\text{i}\qquad
    P(B\mid A)=P(B)
    $$

    En cas contrari, són **dependents**.

A la pràctica, la manera més ràpida de comprovar-ho és amb la intersecció:

!!! abstract "Criteri d'independència"
    $$
    A\text{ i }B\text{ són independents}
    \quad\Longleftrightarrow\quad
    P(A\cap B)=P(A)\,P(B)
    $$

!!! example "Comprovació de la independència"
    De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}5$, $P(B)=0{,}4$ i $P(A\cup B)=0{,}7$.

    **a)** Són independents?

    **b)** Calcula $P(A\mid\overline{B})$.

    **Resolució**

    **a)** Calculem la probabilitat de la intersecció a partir de la unió:

    $$
    P(A\cap B)=P(A)+P(B)-P(A\cup B)=0{,}5+0{,}4-0{,}7=0{,}2
    $$

    La comparem amb el producte de les probabilitats:

    $$
    P(A)\,P(B)=0{,}5\cdot 0{,}4=0{,}2
    $$

    Com que els dos resultats són iguals, $A$ i $B$ són **independents**.

    **b)** Apliquem la definició de probabilitat condicionada:

    $$
    P(A\mid\overline{B})
    =\frac{P(A\cap\overline{B})}{P(\overline{B})}
    =\frac{P(A)-P(A\cap B)}{1-P(B)}
    =\frac{0{,}5-0{,}2}{1-0{,}4}
    =\frac{0{,}3}{0{,}6}
    =0{,}5
    $$

    El resultat coincideix amb $P(A)$. És lògic: si $A$ i $B$ són independents, saber que no ha passat $B$ tampoc no canvia la probabilitat d'$A$.

En l'exemple de les llars, en canvi, $P(F\cap S)=0{,}21$ i $P(F)\,P(S)=0{,}6\cdot 0{,}3=0{,}18$. Com que són diferents, tenir fibra òptica i tenir plaques solars són esdeveniments dependents.

!!! note "Contraris d'esdeveniments independents"
    Si $A$ i $B$ són independents, també ho són $A$ i $\overline{B}$, $\overline{A}$ i $B$, i $\overline{A}$ i $\overline{B}$.

!!! warning "No confonguis independents i incompatibles"
    | | Independents | Incompatibles |
    |:---|:---:|:---:|
    | Què vol dir? | Un no influeix en l'altre | No poden passar alhora |
    | Com es comprova? | $P(A\cap B)=P(A)\,P(B)$ | $P(A\cap B)=0$ |

    Si $A$ i $B$ tenen probabilitat diferent de zero i són incompatibles, són **dependents**: quan passa $A$, segur que no passa $B$.
