# Equacions i sistemes matricials

En una equació matricial, la incògnita és una matriu. Per aïllar-la utilitzem les operacions matricials i, quan cal, la matriu inversa.

En els exemples d'aquesta pàgina, llevat dels de l'apartat «Resolució de sistemes amb la matriu inversa», les matrius incògnites i les matrius conegudes són d'ordre $2\times2$.

!!! note "Recordatori de les propietats"
    Sempre que les dimensions siguin compatibles, podem aplicar aquestes propietats:

    | Propietat | Suma | Producte per un nombre | Producte de matrius |
    |---|---|---|---|
    | **Commutativa** | $A+B=B+A$ | $\lambda A=A\lambda$ | No es compleix, en general:<br>$AB\neq BA$ |
    | **Associativa** | $(A+B)+C$<br>${}=A+(B+C)$ | $\lambda(\mu A)=(\lambda\mu)A$ | $(AB)C=A(BC)$ |
    | **Element neutre** | Matriu nul·la, $O$:<br>$A+O=O+A=A$ | Nombre $1$:<br>$1A=A1=A$ | Matriu identitat, $I$:<br>$AI=IA=A$ |
    | **Oposada o inversa** | Matriu oposada:<br>$A+(-A)=O$ | — | Matriu inversa, si existeix:<br>$AA^{-1}=A^{-1}A=I$ |
    | **Distributiva** | — | Respecte de la suma de matrius:<br>$\lambda(A+B)=\lambda A+\lambda B$<br>Respecte de la suma de nombres:<br>$(\lambda+\mu)A=\lambda A+\mu A$ | Respecte de la suma de matrius, per l'esquerra:<br>$A(B+C)=AB+AC$<br>Respecte de la suma de matrius, per la dreta:<br>$(A+B)C=AC+BC$ |

!!! warning "Compte amb l'ordre dels factors"
    El producte de matrius no és commutatiu. Per això, quan multipliquem els dos membres d'una equació per una mateixa matriu, l'hem de posar al mateix costat en tots dos: o bé a l'esquerra de tots dos, o bé a la dreta de tots dos.

    Per exemple, si $A$ té inversa, per aïllar $X$ de $AX=B$ multipliquem per $A^{-1}$:

    **Correcte:** posem $A^{-1}$ a l'esquerra en tots dos membres.

    $$
    A^{-1}AX=A^{-1}B
    \quad\Longrightarrow\quad
    IX=A^{-1}B
    \quad\Longrightarrow\quad
    X=A^{-1}B
    $$

    **Incorrecte:** posem $A^{-1}$ a l'esquerra en un membre i a la dreta en l'altre.

    $$
    \cancel{A^{-1}AX=BA^{-1}}
    $$

!!! note "Treure factor comú"
    Treure factor comú és aplicar la propietat distributiva al revés. Ho fem servir quan la incògnita $X$ apareix en més d'un terme. Només podem treure $X$ factor comú si és **al mateix costat en tots els termes**, i l'hem de deixar en aquest costat.

    **Correcte:** $X$ és a la dreta en tots dos termes i la traiem per la dreta.

    $$
    AX+BX=(A+B)X
    $$

    **Correcte:** $X$ és a l'esquerra en tots dos termes i la traiem per l'esquerra.

    $$
    XA+XB=X(A+B)
    $$

    **Incorrecte:** $X$ és a la dreta en un terme i a l'esquerra en l'altre. No la podem treure factor comú.

    $$
    \cancel{AX+XB=(A+B)X}
    $$

    Si un terme és $X$ multiplicada per un nombre, abans hi escrivim la matriu identitat, perquè no podem sumar ni restar un nombre a una matriu.

    **Correcte:** com que $3X=3IX$,

    $$
    AX-3X=AX-3IX=(A-3I)X
    $$

    **Incorrecte:** $A-3$ no té sentit, perquè $A$ és una matriu i $3$ és un nombre.

    $$
    \cancel{AX-3X=(A-3)X}
    $$

## 1. Equacions matricials

!!! abstract "Definició: equació matricial"
    Una **equació matricial** és una igualtat entre matrius en què alguna de les matrius és desconeguda. Resoldre-la consisteix a trobar totes les matrius que fan certa la igualtat.

    Les matrius s'escriuen sempre amb **lletres majúscules**: $A$, $B$ i $C$ representen matrius conegudes, mentre que $X$ representa la matriu incògnita. Les lletres minúscules $x$, $y$, $z$ o $t$ representen nombres, com ara els elements desconeguts de $X$.

Abans d'operar, cal comprovar que totes les sumes i tots els productes estan definits.

### 1.1 Equacions de la forma $X+A=B$

En aquest cas, restem $A$ als dos membres:

$$
X=B-A.
$$

!!! example "Exemple 1. Suma de matrius"
    Resolem

    $$
    X+
    \begin{pmatrix}
    1&-2\\
    3&0
    \end{pmatrix}
    =
    \begin{pmatrix}
    4&1\\
    5&-1
    \end{pmatrix}
    $$

    Per tant,

    $$
    X=
    \begin{pmatrix}
    4&1\\
    5&-1
    \end{pmatrix}
    -
    \begin{pmatrix}
    1&-2\\
    3&0
    \end{pmatrix}
    =
    \begin{pmatrix}
    3&3\\
    2&-1
    \end{pmatrix}
    $$

### 1.2 Equacions de la forma $AX=B$

Si $A$ és invertible, multipliquem els dos membres **per l'esquerra** per $A^{-1}$:

$$
A^{-1}AX=A^{-1}B.
$$

Com que $A^{-1}A=I$, obtenim

$$
X=A^{-1}B.
$$

!!! example "Exemple 2. La incògnita és a la dreta"
    Resolem

    $$
    \begin{pmatrix}
    1&1\\
    0&1
    \end{pmatrix}
    X
    =
    \begin{pmatrix}
    3&5\\
    2&4
    \end{pmatrix}
    $$

    La inversa de la matriu que multiplica $X$, obtinguda pel mètode de Gauss-Jordan, és

    $$
    \begin{pmatrix}
    1&1\\
    0&1
    \end{pmatrix}^{-1}
    =
    \begin{pmatrix}
    1&-1\\
    0&1
    \end{pmatrix}
    $$

    Multipliquem per l'esquerra:

    $$
    X=
    \begin{pmatrix}
    1&-1\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    3&5\\
    2&4
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&1\\
    2&4
    \end{pmatrix}
    $$

### 1.3 Equacions de la forma $XA=B$

Si $A$ és invertible, ara hem de multiplicar els dos membres **per la dreta** per $A^{-1}$:

$$
XAA^{-1}=BA^{-1}.
$$

Per tant,

$$
X=BA^{-1}.
$$

!!! example "Exemple 3. La incògnita és a l'esquerra"
    Resolem

    $$
    X
    \begin{pmatrix}
    1&1\\
    0&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    3&5\\
    2&4
    \end{pmatrix}
    $$

    Multipliquem per la dreta per la inversa:

    $$
    X=
    \begin{pmatrix}
    3&5\\
    2&4
    \end{pmatrix}
    \begin{pmatrix}
    1&-1\\
    0&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    3&2\\
    2&2
    \end{pmatrix}
    $$

!!! warning "No es pot canviar l'ordre"
    Les equacions $AX=B$ i $XA=B$ no es resolen de la mateixa manera:

    $$
    AX=B \quad\Longrightarrow\quad X=A^{-1}B,
    $$

    $$
    XA=B \quad\Longrightarrow\quad X=BA^{-1}.
    $$

### 1.4 Equacions de la forma $AXB=C$

Si $A$ i $B$ són invertibles, multipliquem per $A^{-1}$ a l'esquerra i per $B^{-1}$ a la dreta:

$$
AXB=C
\quad\Longrightarrow\quad
X=A^{-1}CB^{-1}.
$$

!!! example "Exemple 4. La incògnita entre dues matrius"
    Resolem

    $$
    \begin{pmatrix}
    1&1\\
    0&1
    \end{pmatrix}
    X
    \begin{pmatrix}
    1&0\\
    1&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    10&6\\
    7&4
    \end{pmatrix}
    $$

    Les inverses, calculades prèviament pel mètode de Gauss-Jordan, són

    $$
    \begin{pmatrix}
    1&1\\
    0&1
    \end{pmatrix}^{-1}
    =
    \begin{pmatrix}
    1&-1\\
    0&1
    \end{pmatrix}
    \qquad
    \begin{pmatrix}
    1&0\\
    1&1
    \end{pmatrix}^{-1}
    =
    \begin{pmatrix}
    1&0\\
    -1&1
    \end{pmatrix}
    $$

    Així,

    $$
    X=
    \begin{pmatrix}
    1&-1\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    10&6\\
    7&4
    \end{pmatrix}
    \begin{pmatrix}
    1&0\\
    -1&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&2\\
    3&4
    \end{pmatrix}
    $$

### 1.5 Equacions amb la incògnita en més d'un terme

Quan $X$ apareix en més d'un terme, primer reunim aquests termes en un membre i traiem $X$ factor comú. Després, si la matriu que multiplica $X$ és invertible, aïllem $X$ amb la seva inversa:

$$
AX-3X=B
\quad\Longrightarrow\quad
(A-3I)X=B
\quad\Longrightarrow\quad
X=(A-3I)^{-1}B.
$$

!!! example "Exemple 5. Treure factor comú"
    Resolem $AX-3X=B$, en què

    $$
    A=
    \begin{pmatrix}
    4&2\\
    1&6
    \end{pmatrix}
    \qquad
    B=
    \begin{pmatrix}
    1&4\\
    1&5
    \end{pmatrix}
    $$

    Escrivim $3X=3IX$ i traiem $X$ factor comú per la dreta:

    $$
    AX-3IX=B
    \quad\Longrightarrow\quad
    (A-3I)X=B
    $$

    Calculem $A-3I$:

    $$
    A-3I=
    \begin{pmatrix}
    4&2\\
    1&6
    \end{pmatrix}
    -
    \begin{pmatrix}
    3&0\\
    0&3
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&2\\
    1&3
    \end{pmatrix}
    $$

    La inversa, obtinguda pel mètode de Gauss-Jordan, és

    $$
    (A-3I)^{-1}=
    \begin{pmatrix}
    3&-2\\
    -1&1
    \end{pmatrix}
    $$

    Com que $A-3I$ és a l'esquerra de $X$, multipliquem tots dos membres per l'esquerra:

    $$
    X=(A-3I)^{-1}B=
    \begin{pmatrix}
    3&-2\\
    -1&1
    \end{pmatrix}
    \begin{pmatrix}
    1&4\\
    1&5
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    $$

    Comprovem el resultat a l'equació inicial:

    $$
    AX-3X=
    \begin{pmatrix}
    4&10\\
    1&8
    \end{pmatrix}
    -
    \begin{pmatrix}
    3&6\\
    0&3
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&4\\
    1&5
    \end{pmatrix}
    =B
    $$

### 1.6 Resolució d'una equació matricial per coeficients

També podem resoldre una equació matricial escrivint els elements desconeguts de $X$ com a incògnites. Si $X$ és d'ordre $2\times2$, posem

$$
X=
\begin{pmatrix}
x&y\\
z&t
\end{pmatrix}
$$

Després efectuem les operacions matricials i utilitzem la igualtat de matrius: els elements que ocupen la mateixa posició han de ser iguals. D'aquesta manera obtenim un sistema d'equacions amb les incògnites $x$, $y$, $z$ i $t$.

!!! note "Dues situacions diferents"
    A l'apartat d'operacions amb matrius calculàvem només alguns elements desconeguts d'una matriu i, per tant, només les posicions necessàries del resultat. Aquí la incògnita és la **matriu completa** $X$: hem de determinar tots els seus elements perquè es compleixi l'equació matricial.

!!! tip "Passos de la resolució per coeficients"
    1. Escriu $X$ amb quatre coeficients desconeguts.
    2. Substitueix $X$ a l'equació matricial.
    3. Efectua els productes, les sumes o les restes indicats.
    4. Iguala els elements que ocupen la mateixa posició.
    5. Resol les equacions obtingudes i reconstrueix la matriu $X$.

!!! example "Exemple 6. Determinació dels coeficients de la matriu incògnita"
    Resolem directament per coeficients

    $$
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    X
    =
    \begin{pmatrix}
    5&1\\
    2&-1
    \end{pmatrix}
    $$

    Escrivim

    $$
    X=
    \begin{pmatrix}
    x&y\\
    z&t
    \end{pmatrix}
    $$

    Substituïm $X$ i efectuem el producte:

    $$
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    x&y\\
    z&t
    \end{pmatrix}
    =
    \begin{pmatrix}
    x+2z&y+2t\\
    z&t
    \end{pmatrix}
    =
    \begin{pmatrix}
    5&1\\
    2&-1
    \end{pmatrix}
    $$

    Igualem els elements que ocupen la mateixa posició:

    $$
    \begin{cases}
    x+2z=5\\
    y+2t=1\\
    z=2\\
    t=-1
    \end{cases}
    $$

    De les dues últimes equacions obtenim $z=2$ i $t=-1$. Substituint a les dues primeres,

    $$
    x=1,\qquad y=3
    $$

    Per tant,

    $$
    \boxed{
    X=
    \begin{pmatrix}
    1&3\\
    2&-1
    \end{pmatrix}}
    $$

## 2. Procediment recomanat

!!! tip "Passos per resoldre equacions i sistemes matricials"
    1. Comprova les dimensions de totes les matrius.
    2. Identifica a quin costat de la incògnita hi ha cada factor.
    3. Conserva l'ordre dels productes quan utilitzis matrius inverses.
    4. Si resols per coeficients, escriu els elements de $X$ com a incògnites i iguala les posicions corresponents.
    5. Substitueix el resultat a l'equació o al sistema inicial per comprovar-lo.

## 3. Errors habituals

!!! warning "Revisa aquests punts"
    - Canviar l'ordre dels factors en un producte.
    - Multiplicar només un membre de l'equació per una inversa.
    - Multiplicar per l'esquerra en un membre i per la dreta en l'altre.
    - Utilitzar $A^{-1}$ sense haver comprovat que $A$ és invertible.
    - Sumar o igualar matrius de dimensions diferents.

## 4. Resolució de sistemes d'equacions matricials

!!! abstract "Sistema de dues equacions i dues incògnites matricials"
    Un **sistema d'equacions matricials** està format per diverses equacions que han de complir simultàniament unes matrius incògnites. En aquest apartat resoldrem sistemes de dues equacions amb dues matrius incògnites, $X$ i $Y$.

    Totes les matrius dels exemples són d'ordre $2\times2$.

La forma general que estudiarem és

$$
\begin{cases}
aX+bY=A\\
cX+dY=B
\end{cases}
$$

on $a$, $b$, $c$ i $d$ són nombres reals; $A$ i $B$ són matrius conegudes, i $X$ i $Y$ són les matrius incògnites.

Com que $X$ i $Y$ només estan multiplicades per nombres reals, podem aplicar els mateixos mètodes d'**eliminació** i **substitució** que en un sistema lineal. Cada operació s'ha de fer sobre la matriu sencera.

!!! example "Exemple 7. Sistema de dues equacions amb dues matrius incògnites"
    Resolem el sistema

    $$
    \begin{cases}
    X+Y=
    \begin{pmatrix}
    3&1\\
    5&2
    \end{pmatrix}\\[6pt]
    2X-Y=
    \begin{pmatrix}
    0&5\\
    1&4
    \end{pmatrix}
    \end{cases}
    $$

    Sumem les dues equacions per eliminar $Y$:

    $$
    3X=
    \begin{pmatrix}
    3&1\\
    5&2
    \end{pmatrix}
    +
    \begin{pmatrix}
    0&5\\
    1&4
    \end{pmatrix}
    =
    \begin{pmatrix}
    3&6\\
    6&6
    \end{pmatrix}
    $$

    Dividim tots els elements entre $3$:

    $$
    X=
    \begin{pmatrix}
    1&2\\
    2&2
    \end{pmatrix}
    $$

    Substituïm a la primera equació:

    $$
    Y=
    \begin{pmatrix}
    3&1\\
    5&2
    \end{pmatrix}
    -
    \begin{pmatrix}
    1&2\\
    2&2
    \end{pmatrix}
    =
    \begin{pmatrix}
    2&-1\\
    3&0
    \end{pmatrix}
    $$

    Per tant, la solució és

    $$
    \boxed{
    X=\begin{pmatrix}1&2\\2&2\end{pmatrix}
    \qquad
    Y=\begin{pmatrix}2&-1\\3&0\end{pmatrix}
    }
    $$

    Comprovem la solució substituint $X$ i $Y$ a les dues equacions inicials:

    $$
    X+Y=
    \begin{pmatrix}
    3&1\\
    5&2
    \end{pmatrix}
    \qquad
    2X-Y=
    \begin{pmatrix}
    0&5\\
    1&4
    \end{pmatrix}
    $$

## 5. Resolució de sistemes amb la matriu inversa

Un sistema de dues equacions lineals amb dues incògnites es pot escriure en forma matricial:

$$
\begin{cases}
a_{11}x+a_{12}y=b_1\\
a_{21}x+a_{22}y=b_2
\end{cases}
\quad\Longleftrightarrow\quad
\underbrace{
\begin{pmatrix}
a_{11}&a_{12}\\
a_{21}&a_{22}
\end{pmatrix}}_{A}
\underbrace{
\begin{pmatrix}
x\\
y
\end{pmatrix}}_{X}
=
\underbrace{
\begin{pmatrix}
b_1\\
b_2
\end{pmatrix}}_{B}
$$

La matriu $A$ és la **matriu de coeficients**, $X$ és la columna de les incògnites i $B$ és la columna dels termes independents. Per tant, el sistema queda expressat com

$$
AX=B
$$

Si $A$ és invertible, multipliquem els dos membres per l'esquerra per $A^{-1}$:

$$
A^{-1}AX=A^{-1}B
$$

Com que $A^{-1}A=I$, obtenim

$$
\boxed{X=A^{-1}B}
$$

El procediment és el mateix per a un sistema de tres equacions amb tres incògnites: $A$ és d'ordre $3\times3$, i $X$ i $B$ són columnes de tres elements.

!!! warning "Quan es pot aplicar aquest mètode?"
    Només podem resoldre el sistema d'aquesta manera si la matriu de coeficients és invertible. Si $A$ no té inversa, cal aplicar el mètode de Gauss per decidir si el sistema és SCI o SI.

!!! example "Exemple 8. Sistema de dues equacions amb la matriu inversa"
    Resolem el sistema

    $$
    \begin{cases}
    2x+y=5\\
    x-y=1
    \end{cases}
    $$

    Escrivim el sistema en forma matricial:

    $$
    \begin{pmatrix}
    2&1\\
    1&-1
    \end{pmatrix}
    \begin{pmatrix}
    x\\
    y
    \end{pmatrix}
    =
    \begin{pmatrix}
    5\\
    1
    \end{pmatrix}
    $$

    Calculem la inversa de la matriu de coeficients mitjançant el mètode de Gauss-Jordan. Comencem amb la matriu ampliada $(A\mid I)$:

    $$
    \left(
    \begin{array}{cc|cc}
    2&1&1&0\\
    1&-1&0&1
    \end{array}
    \right)
    \xrightarrow{F_1\leftrightarrow F_2}
    \left(
    \begin{array}{cc|cc}
    1&-1&0&1\\
    2&1&1&0
    \end{array}
    \right)
    $$

    Fem zero sota el primer pivot:

    $$
    \left(
    \begin{array}{cc|cc}
    1&-1&0&1\\
    2&1&1&0
    \end{array}
    \right)
    \xrightarrow{F_2=F_2-2F_1}
    \left(
    \begin{array}{cc|cc}
    1&-1&0&1\\
    0&3&1&-2
    \end{array}
    \right)
    $$

    Abans d'introduir fraccions, fem zero damunt del segon pivot:

    $$
    \left(
    \begin{array}{cc|cc}
    1&-1&0&1\\
    0&3&1&-2
    \end{array}
    \right)
    \xrightarrow{F_1=3F_1+F_2}
    \left(
    \begin{array}{cc|cc}
    3&0&1&1\\
    0&3&1&-2
    \end{array}
    \right)
    $$

    Ara els dos pivots són $3$. Multipliquem totes dues files per $\frac13$:

    $$
    \left(
    \begin{array}{cc|cc}
    3&0&1&1\\
    0&3&1&-2
    \end{array}
    \right)
    \xrightarrow{\substack{F_1=\frac13F_1\\F_2=\frac13F_2}}
    \left(
    \begin{array}{cc|cc}
    1&0&\frac13&\frac13\\
    0&1&\frac13&-\frac23
    \end{array}
    \right)
    $$

    La part esquerra ja és la identitat. A la part dreta extraiem el factor comú $\frac13$:

    $$
    A^{-1}=
    \begin{pmatrix}
    \frac13&\frac13\\
    \frac13&-\frac23
    \end{pmatrix}
    =
    \frac13
    \begin{pmatrix}
    1&1\\
    1&-2
    \end{pmatrix}
    $$

    Apliquem $X=A^{-1}B$:

    $$
    \begin{pmatrix}
    x\\
    y
    \end{pmatrix}
    =
    \frac13
    \begin{pmatrix}
    1&1\\
    1&-2
    \end{pmatrix}
    \begin{pmatrix}
    5\\
    1
    \end{pmatrix}
    =
    \frac13
    \begin{pmatrix}
    6\\
    3
    \end{pmatrix}
    =
    \begin{pmatrix}
    2\\
    1
    \end{pmatrix}
    $$

    Per tant,

    $$
    \boxed{x=2,\qquad y=1}
    $$

    Comprovem el resultat en el sistema inicial:

    $$
    2\cdot2+1=5
    \qquad\text{i}\qquad
    2-1=1
    $$

!!! example "Exemple 9. Sistema de tres equacions amb la matriu inversa"
    Resolem el sistema

    $$
    \begin{cases}
    x+y+z=4\\
    x+2y+3z=9\\
    2x+3y+5z=16
    \end{cases}
    $$

    Escrivim el sistema en forma matricial, $AX=B$:

    $$
    \begin{pmatrix}
    1&1&1\\
    1&2&3\\
    2&3&5
    \end{pmatrix}
    \begin{pmatrix}
    x\\
    y\\
    z
    \end{pmatrix}
    =
    \begin{pmatrix}
    4\\
    9\\
    16
    \end{pmatrix}
    $$

    Calculem $A^{-1}$ mitjançant el mètode de Gauss-Jordan. Comencem amb la matriu ampliada $(A\mid I)$ i fem zeros sota el primer pivot:

    $$
    \left(
    \begin{array}{ccc|ccc}
    1&1&1&1&0&0\\
    1&2&3&0&1&0\\
    2&3&5&0&0&1
    \end{array}
    \right)
    \xrightarrow{\substack{F_2=F_2-F_1\\F_3=F_3-2F_1}}
    \left(
    \begin{array}{ccc|ccc}
    1&1&1&1&0&0\\
    0&1&2&-1&1&0\\
    0&1&3&-2&0&1
    \end{array}
    \right)
    $$

    Fem zero sota el segon pivot:

    $$
    \left(
    \begin{array}{ccc|ccc}
    1&1&1&1&0&0\\
    0&1&2&-1&1&0\\
    0&1&3&-2&0&1
    \end{array}
    \right)
    \xrightarrow{F_3=F_3-F_2}
    \left(
    \begin{array}{ccc|ccc}
    1&1&1&1&0&0\\
    0&1&2&-1&1&0\\
    0&0&1&-1&-1&1
    \end{array}
    \right)
    $$

    Ara fem zeros damunt del tercer pivot:

    $$
    \left(
    \begin{array}{ccc|ccc}
    1&1&1&1&0&0\\
    0&1&2&-1&1&0\\
    0&0&1&-1&-1&1
    \end{array}
    \right)
    \xrightarrow{\substack{F_1=F_1-F_3\\F_2=F_2-2F_3}}
    \left(
    \begin{array}{ccc|ccc}
    1&1&0&2&1&-1\\
    0&1&0&1&3&-2\\
    0&0&1&-1&-1&1
    \end{array}
    \right)
    $$

    Finalment, fem zero damunt del segon pivot:

    $$
    \left(
    \begin{array}{ccc|ccc}
    1&1&0&2&1&-1\\
    0&1&0&1&3&-2\\
    0&0&1&-1&-1&1
    \end{array}
    \right)
    \xrightarrow{F_1=F_1-F_2}
    \left(
    \begin{array}{ccc|ccc}
    1&0&0&1&-2&1\\
    0&1&0&1&3&-2\\
    0&0&1&-1&-1&1
    \end{array}
    \right)
    $$

    La part esquerra ja és la identitat. Per tant,

    $$
    A^{-1}=
    \begin{pmatrix}
    1&-2&1\\
    1&3&-2\\
    -1&-1&1
    \end{pmatrix}
    $$

    Apliquem $X=A^{-1}B$, amb $A^{-1}$ a l'esquerra de $B$:

    $$
    \begin{pmatrix}
    x\\
    y\\
    z
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&-2&1\\
    1&3&-2\\
    -1&-1&1
    \end{pmatrix}
    \begin{pmatrix}
    4\\
    9\\
    16
    \end{pmatrix}
    =
    \begin{pmatrix}
    4-18+16\\
    4+27-32\\
    -4-9+16
    \end{pmatrix}
    =
    \begin{pmatrix}
    2\\
    -1\\
    3
    \end{pmatrix}
    $$

    Per tant,

    $$
    \boxed{x=2,\qquad y=-1,\qquad z=3}
    $$

    Comprovem el resultat en el sistema inicial:

    $$
    \begin{aligned}
    2+(-1)+3&=4\\
    2+2\cdot(-1)+3\cdot3&=9\\
    2\cdot2+3\cdot(-1)+5\cdot3&=16
    \end{aligned}
    $$
