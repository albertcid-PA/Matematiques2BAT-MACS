# Concepte i tipus de matrius

Una matriu permet ordenar nombres en files i columnes. Aquesta disposició facilita la representació de dades i l'execució de càlculs amb tota la informació alhora.

## 1. Definició i ordre

!!! abstract "Definició: matriu"
    Una **matriu** és una taula rectangular de nombres disposats en files i columnes. S'acostuma a representar amb una lletra majúscula:

    $$
    A=(a_{ij})_{m\times n}.
    $$

    El símbol $a_{ij}$ designa l'element situat a la fila $i$ i la columna $j$. Si la matriu té $m$ files i $n$ columnes, diem que és d'**ordre** o **dimensió** $m\times n$.

!!! note "Conveni de notació"
    Utilitzarem **lletres majúscules** com $A$, $B$, $C$ o $X$ per representar matrius. Les **lletres minúscules** com $a$, $b$, $c$, $x$ o $y$ representaran nombres: poden ser elements d'una matriu, coeficients o incògnites. Per tant, una minúscula també pot aparèixer fora d'una matriu com a factor escalar, per exemple $aA$.

    Així, a $A=(a_{ij})_{m\times n}$, $A$ és la matriu completa i $a_{ij}$ és un dels seus elements.

De manera desenvolupada, aquesta notació representa

$$
A=(a_{ij})_{m\times n}
=
\begin{pmatrix}
a_{11}&a_{12}&\cdots&a_{1n}\\
a_{21}&a_{22}&\cdots&a_{2n}\\
\vdots&\vdots&\ddots&\vdots\\
a_{m1}&a_{m2}&\cdots&a_{mn}
\end{pmatrix}
$$

Per exemple,

$$
A=
\begin{pmatrix}
2&-1&4\\
0&3&5
\end{pmatrix}
$$

és una matriu d'ordre $2\times3$. Té dues files i tres columnes. Alguns dels seus elements són

$$
a_{11}=2,
\qquad
a_{23}=5.
$$

!!! warning "Primer files, després columnes"
    En l'ordre $m\times n$, el primer nombre indica les files i el segon, les columnes. De la mateixa manera, a $a_{ij}$, el primer subíndex indica la fila i el segon, la columna.

## 2. Igualtat de matrius

!!! abstract "Definició: matrius iguals"
    Dues matrius són iguals si tenen el mateix ordre i tots els elements que ocupen la mateixa posició són iguals.

    Si

    $$
    A=(a_{ij})_{m\times n}
    \qquad\text{i}\qquad
    B=(b_{ij})_{p\times q},
    $$

    aleshores

    $$
    A=B
    \quad\Longleftrightarrow\quad
    m=p,\ n=q
    \quad\text{i}\quad
    a_{ij}=b_{ij}\ \text{per a tot }i,j.
    $$

    En particular, quan ja sabem que tenen el mateix ordre,

    $$
    (a_{ij})_{m\times n}=(b_{ij})_{m\times n}
    \quad\Longleftrightarrow\quad
    a_{ij}=b_{ij}\ \text{per a tot }i,j.
    $$

Per exemple, si

$$
\begin{pmatrix}
x&2\\
-1&y
\end{pmatrix}
=
\begin{pmatrix}
3&2\\
-1&5
\end{pmatrix}
$$

aleshores $x=3$ i $y=5$.

## 3. Tipus de matrius

!!! note "Subíndexs i ordre de les matrius"
    Quan volem indicar l'ordre d'una **matriu rectangular**, necessitem dos nombres: $A_{m\times n}$ representa una matriu amb $m$ files i $n$ columnes. Per exemple, una matriu amb $2$ files i $3$ columnes és

    $$
    A_{2\times3}=
    \begin{pmatrix}
    5&0&-2\\
    1&4&3
    \end{pmatrix}
    $$

    En una **matriu quadrada**, com que el nombre de files i de columnes coincideix, podem utilitzar un sol subíndex: $B_n$ representa una matriu d'ordre $n\times n$. Per exemple, una matriu amb $2$ files i $2$ columnes és d'ordre $2\times2$ i també en diem matriu quadrada d'ordre $2$:

    $$
    B_{2\times2}=B_2=
    \begin{pmatrix}
    1&-3\\
    2&6
    \end{pmatrix}
    $$

    Aquest mateix conveni s'utilitza en notacions com $O_n$ per a la matriu nul·la quadrada i $I_n$ per a la matriu identitat d'ordre $n$.

!!! abstract "Definició: diagonal principal"
    La **diagonal principal** d'una matriu quadrada $A_n$ està formada pels elements $a_{11},a_{22},\ldots,a_{nn}$ que van del cantó superior esquerre al cantó inferior dret. Per exemple, la diagonal principal de la matriu $B_2$ anterior està formada pels elements $1$ i $6$.

Les matrius es poden classificar segons la forma o segons els seus elements.

| Tipus | Característica | Exemple |
|---|---|---|
| Matriu fila | Té una sola fila. | ${F_{1\times3}=\begin{pmatrix}1&-2&3\end{pmatrix}}$ |
| Matriu columna | Té una sola columna. | ${C_{3\times1}=\begin{pmatrix}1\\-2\\3\end{pmatrix}}$ |
| Matriu rectangular | El nombre de files és diferent del nombre de columnes. | ${R_{2\times3}=\begin{pmatrix}1&0&2\\3&-1&4\end{pmatrix}}$ |
| Matriu quadrada | Té el mateix nombre de files que de columnes. | ${Q_2=\begin{pmatrix}1&2\\3&4\end{pmatrix}}$ |
| Matriu nul·la | Tots els elements són $0$. | ${O_2=\begin{pmatrix}0&0\\0&0\end{pmatrix}}$ |
| Matriu diagonal | És quadrada i tots els elements que no són a la diagonal principal són $0$. | ${D_2=\begin{pmatrix}2&0\\0&-1\end{pmatrix}}$ |
| Matriu escalar | És diagonal i tots els elements de la diagonal principal són iguals. | ${E_2=\begin{pmatrix}3&0\\0&3\end{pmatrix}}$ |
| Matriu identitat | És escalar i els elements de la diagonal principal són $1$. | ${I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}}$<br>${I_3=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}}$ |

### 3.1 Matrius triangulars

Una matriu quadrada és **triangular superior** si tots els elements situats per sota de la diagonal principal són zero:

$$
\begin{pmatrix}
2&-1&4\\
0&3&5\\
0&0&-2
\end{pmatrix}
$$

És **triangular inferior** si tots els elements situats per sobre de la diagonal principal són zero:

$$
\begin{pmatrix}
2&0&0\\
-1&3&0\\
4&5&-2
\end{pmatrix}
$$

## 4. Matriu transposada

!!! abstract "Definició: matriu transposada"
    La **matriu transposada** de $A$, que escrivim $A^t$, s'obté convertint les files d'$A$ en les columnes d'$A^t$.

    Algebraicament,

    $$
    A=(a_{ij})_{m\times n}
    \quad\Longrightarrow\quad
    A^t=(a_{ji})_{n\times m}.
    $$

Per tant, si $A$ és d'ordre $m\times n$, la seva transposada és d'ordre $n\times m$.

!!! note "Interpretació de la transposició"
    La transposició no modifica les dades: n'intercanvia l'organització. Si les files d'una matriu representen magatzems i les columnes representen productes, a la matriu transposada les files representen els productes i les columnes, els magatzems.

    Aquesta reorganització pot ser útil per presentar les dades des d'un altre punt de vista o per col·locar-les en l'ordre necessari abans d'un producte de matrius.

!!! example "Canviar el punt de vista de les dades"
    La matriu $Q$ indica les quantitats de tres productes que necessiten dos magatzems:

    $$
    Q=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{10}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{5}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{8}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\end{array}
    &
    \begin{pmatrix}
    10&5&8\\
    6&9&4
    \end{pmatrix}
    \end{array}
    $$

    En transposar-la, els productes passen a les files i els magatzems, a les columnes:

    $$
    Q^t=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{M_1}}{\hphantom{10}}&\overset{\displaystyle\mathclap{M_2}}{\hphantom{6}}\end{matrix}\\[0.5mm]
    \begin{array}{c}P_1\\P_2\\P_3\end{array}
    &
    \begin{pmatrix}
    10&6\\
    5&9\\
    8&4
    \end{pmatrix}
    \end{array}
    $$

    Per tant, $Q$ és d'ordre $2\times3$ i $Q^t$ és d'ordre $3\times2$.

!!! note "Matriu simètrica"
    Una matriu quadrada és **simètrica** si coincideix amb la seva transposada, és a dir, si $A=A^t$. Per exemple,

    $$
    \begin{pmatrix}
    2&-1\\
    -1&3
    \end{pmatrix}
    $$

    és simètrica.

## 5. Interpretació de les dades

Una matriu només és útil si sabem què representa cada fila i cada columna. Per exemple, una empresa pot registrar les unitats venudes de dos productes en tres botigues mitjançant

$$
V=
\begin{pmatrix}
20&15\\
12&18\\
25&10
\end{pmatrix}
$$

Si les files corresponen a les botigues $1$, $2$ i $3$, i les columnes als productes $A$ i $B$, l'element $v_{32}=10$ indica que la tercera botiga ha venut $10$ unitats del producte $B$.

!!! tip "Abans d'operar"
    Identifica sempre què representa cada fila, cada columna i cada unitat. Això permet interpretar correctament el resultat d'una operació matricial.
