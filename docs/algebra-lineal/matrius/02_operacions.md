# Operacions amb matrius

Les operacions amb matrius tenen condicions pròpies. Abans de calcular, cal comprovar sempre si les dimensions són compatibles.

## 1. Suma i resta

!!! abstract "Condició per sumar o restar"
    Només podem sumar o restar matrius que tinguin el mateix ordre. L'operació es fa element a element.

    Si $A=(a_{ij})_{m\times n}$ i $B=(b_{ij})_{m\times n}$, aleshores

    $$
    A+B=(a_{ij}+b_{ij})_{m\times n},
    \qquad
    A-B=(a_{ij}-b_{ij})_{m\times n}.
    $$

Per exemple, si

$$
A=
\begin{pmatrix}
2&-1&0\\
3&4&-2
\end{pmatrix},
\qquad
B=
\begin{pmatrix}
1&5&-3\\
0&-2&6
\end{pmatrix},
$$

les dues matrius són d'ordre $2\times3$ i podem operar element a element:

$$
A+B=
\begin{pmatrix}
2+1&-1+5&0+(-3)\\
3+0&4+(-2)&-2+6
\end{pmatrix}
=
\begin{pmatrix}
3&4&-3\\
3&2&4
\end{pmatrix}
$$

$$
A-B=
\begin{pmatrix}
2-1&-1-5&0-(-3)\\
3-0&4-(-2)&-2-6
\end{pmatrix}
=
\begin{pmatrix}
1&-6&3\\
3&6&-8
\end{pmatrix}
$$

!!! note "Interpretació de la suma i la resta"
    La suma permet **agrupar dades de les mateixes categories** i la resta permet **comparar dues situacions** o calcular-ne la variació. El resultat conserva el significat de les files i les columnes de les matrius inicials.

    No n'hi ha prou que les dues matrius tinguin el mateix ordre: també han de representar les mateixes categories, en el mateix ordre i amb unitats compatibles.

!!! example "Quantitats en dos períodes"
    Les matrius $Q_1$ i $Q_2$ indiquen les unitats de tres productes que necessiten dos magatzems durant dos períodes diferents:

    $$
    Q_1=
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

    $$
    Q_2=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{12}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{11}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{9}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\end{array}
    &
    \begin{pmatrix}
    12&4&9\\
    5&11&6
    \end{pmatrix}
    \end{array}
    $$

    La suma dona les quantitats totals dels dos períodes:

    $$
    Q_1+Q_2=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{22}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{20}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{17}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\end{array}
    &
    \begin{pmatrix}
    22&9&17\\
    11&20&10
    \end{pmatrix}
    \end{array}
    $$

    La diferència $Q_2-Q_1$ mostra la variació del segon període respecte del primer:

    $$
    Q_2-Q_1=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{-1}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{-1}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{1}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\end{array}
    &
    \begin{pmatrix}
    2&-1&1\\
    -1&2&2
    \end{pmatrix}
    \end{array}
    $$

    Per exemple, el valor $-1$ de la primera fila indica que el magatzem $M_1$ necessita una unitat menys del producte $P_2$ en el segon període.

## 2. Producte d'una matriu per un nombre

Per multiplicar una matriu per un nombre real, multipliquem tots els seus elements per aquest nombre.

Si $A=(a_{ij})_{m\times n}$ i $\lambda\in\mathbb{R}$, aleshores

$$
\lambda A=(\lambda a_{ij})_{m\times n}.
$$

Per exemple,

$$
3\begin{pmatrix}
2&-1\\
0&4
\end{pmatrix}
=
\begin{pmatrix}
3\cdot2&3\cdot(-1)\\
3\cdot0&3\cdot4
\end{pmatrix}
=
\begin{pmatrix}
6&-3\\
0&12
\end{pmatrix}
$$

!!! note "Interpretació del factor"
    Multiplicar una matriu per un nombre significa aplicar el mateix factor a totes les dades. Per exemple, multiplicar per $1{,}10$ representa un augment del $10\,\%$, mentre que multiplicar per $0{,}80$ representa una reducció del $20\,\%$.

    Les files i les columnes mantenen el mateix significat; només canvien els valors dels elements.

!!! example "Duplicar les quantitats"
    Si volem cobrir dos períodes iguals al primer de l'exemple anterior, multipliquem $Q_1$ per $2$:

    $$
    2Q_1=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{20}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{10}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{16}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\end{array}
    &
    \begin{pmatrix}
    20&10&16\\
    12&18&8
    \end{pmatrix}
    \end{array}
    $$

    Totes les quantitats es dupliquen, però les files continuen representant els magatzems i les columnes, els productes.

## 3. Producte de matrius

!!! abstract "Condició per multiplicar"
    **Abans de multiplicar**, ens hem d'assegurar que el nombre de columnes de la primera matriu és igual al nombre de files de la segona. Si no coincideixen, el producte no es pot efectuar.

    Si $A$ és d'ordre $m\times n$ i $B$ és d'ordre $n\times p$, el producte $AB$ és d'ordre $m\times p$.

Cada element del producte s'obté multiplicant una fila de la primera matriu per una columna de la segona i sumant els resultats.

Algebraicament, si

$$
A=(a_{ij})_{m\times n},
\qquad
B=(b_{ij})_{n\times p},
$$

aleshores

$$
AB=C=(c_{ij})_{m\times p},
$$

on

$$
c_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\cdots+a_{in}b_{nj}
=\sum_{k=1}^{n}a_{ik}b_{kj}.
$$

Per exemple,

$$
A=
\begin{pmatrix}
1&2&-1\\
0&3&2
\end{pmatrix}_{2\times3},
\qquad
B=
\begin{pmatrix}
2&1\\
-1&0\\
3&2
\end{pmatrix}_{3\times2}
$$

El producte $AB$ existeix i és d'ordre $2\times2$:

$$
AB=
\begin{pmatrix}
1\cdot2+2\cdot(-1)+(-1)\cdot3&1\cdot1+2\cdot0+(-1)\cdot2\\
0\cdot2+3\cdot(-1)+2\cdot3&0\cdot1+3\cdot0+2\cdot2
\end{pmatrix}
=
\begin{pmatrix}
-3&-1\\
3&4
\end{pmatrix}
$$

!!! tip "Files per columnes"
    Per calcular l'element situat a la fila $i$ i la columna $j$ del producte, utilitza la fila $i$ de la primera matriu i la columna $j$ de la segona.

!!! note "Com s'interpreta el resultat?"
    Les **files del resultat** conserven el significat de les files de la primera matriu i les **columnes del resultat** conserven el significat de les columnes de la segona.

    Cada parella formada per una fila de la primera matriu i una columna de la segona produeix una casella del resultat. Les categories comunes —les columnes de la primera matriu i les files de la segona— són les que permeten relacionar les dades.

!!! example "Magatzems, productes i proveïdors"
    La matriu $Q$ indica les quantitats de tres productes que necessiten tres magatzems. Les etiquetes laterals identifiquen els magatzems i les superiors, els productes:

    $$
    Q=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{P_1}}{\hphantom{10}}&\overset{\displaystyle\mathclap{P_2}}{\hphantom{5}}&\overset{\displaystyle\mathclap{P_3}}{\hphantom{8}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\\M_3\end{array}
    &
    \begin{pmatrix}
    10&5&8\\
    6&9&4\\
    7&3&6
    \end{pmatrix}
    \end{array}
    $$

    La matriu $T$ recull les tarifes, és a dir, el preu unitari en euros de cada producte segons dos proveïdors. Les files corresponen als productes i les columnes, als proveïdors A i B:

    $$
    T=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{\text{A}}}{\hphantom{3}}&\overset{\displaystyle\mathclap{\text{B}}}{\hphantom{4}}\end{matrix}\\[0.5mm]
    \begin{array}{c}P_1\\P_2\\P_3\end{array}
    &
    \begin{pmatrix}
    3&4\\
    5&4\\
    4&5
    \end{pmatrix}
    \end{array}
    $$

    Volem saber quant costen, en total, els productes de cada magatzem amb cada proveïdor. Calculem $QT$: les files corresponen als magatzems $M_1$, $M_2$ i $M_3$, i les columnes indiquen el cost total, en euros, amb els proveïdors A i B:

    Cada casella s'obté multiplicant una fila de $Q$ per una columna de $T$ i sumant els resultats:

    $$
    QT=
    \begin{pmatrix}
    10\cdot3+5\cdot5+8\cdot4&10\cdot4+5\cdot4+8\cdot5\\
    6\cdot3+9\cdot5+4\cdot4&6\cdot4+9\cdot4+4\cdot5\\
    7\cdot3+3\cdot5+6\cdot4&7\cdot4+3\cdot4+6\cdot5
    \end{pmatrix}
    $$

    $$
    QT=
    \begin{array}{cc}
    &\begin{matrix}\overset{\displaystyle\mathclap{\text{A}}}{\hphantom{87}}&\overset{\displaystyle\mathclap{\text{B}}}{\hphantom{100}}\end{matrix}\\[0.5mm]
    \begin{array}{c}M_1\\M_2\\M_3\end{array}
    &
    \begin{pmatrix}
    87&100\\
    79&80\\
    60&70
    \end{pmatrix}
    \end{array}
    $$

    Per exemple, la casella de la fila $M_1$ i la columna B s'obté amb la fila de $M_1$ a $Q$ i la columna del proveïdor B a $T$: $10\cdot4+5\cdot4+8\cdot5=100$. Així, $100\,€$ és el cost total dels productes del magatzem $M_1$ si es compren al proveïdor B.

## 4. L'ordre dels factors és important

En general, el producte de matrius no és commutatiu:

$$
AB\neq BA.
$$

Fins i tot pot passar que $AB$ existeixi i $BA$ no existeixi. Quan existeixen tots dos productes, tampoc no han de coincidir. Per exemple, si

$$
A=\begin{pmatrix}1&1\\0&1\end{pmatrix}
\qquad
B=\begin{pmatrix}1&0\\1&1\end{pmatrix}
$$

obtenim

$$
AB=\begin{pmatrix}2&1\\1&1\end{pmatrix}
\qquad
BA=\begin{pmatrix}1&1\\1&2\end{pmatrix}
$$

Per tant, $AB\neq BA$.

## 5. Potències d'una matriu

Si $A$ és quadrada, podem definir

$$
A^2=A\cdot A
\qquad
A^3=A^2\cdot A
\qquad
A^4=A^3\cdot A
$$

Per conveni,

$$
A^0=I
$$

!!! note "Significat d'una potència"
    Una potència d'una matriu representa un producte repetit: $A^n$ no s'obté elevant cada element d'$A$ a $n$. Com que la matriu s'ha de poder multiplicar per ella mateixa, les potències només estan definides per a matrius quadrades.

!!! example "Exemple: càlcul successiu de les potències"
    Calculem $A^2$, $A^3$ i $A^4$, en què

    $$
    A=
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    $$

    Comencem per $A^2$:

    $$
    A^2=A\cdot A
    =
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&4\\
    0&1
    \end{pmatrix}
    $$

    Per calcular $A^3$, aprofitem el resultat anterior:

    $$
    A^3=A^2\cdot A
    =
    \begin{pmatrix}
    1&4\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&6\\
    0&1
    \end{pmatrix}
    $$

    De la mateixa manera,

    $$
    A^4=A^3\cdot A
    =
    \begin{pmatrix}
    1&6\\
    0&1
    \end{pmatrix}
    \begin{pmatrix}
    1&2\\
    0&1
    \end{pmatrix}
    =
    \begin{pmatrix}
    1&8\\
    0&1
    \end{pmatrix}
    $$

!!! note "Fixa-t'hi"
    En general, $A^n$ és el producte d'$A$ per ella mateixa $n$ vegades. Per calcular les potències successives, podem utilitzar

    $$
    A^n=A^{n-1}\cdot A
    $$

    En l'exemple anterior s'observa, per a $n=0,1,2,\ldots$, el patró

    $$
    A^n=
    \begin{pmatrix}
    1&2n\\
    0&1
    \end{pmatrix}
    $$

## 6. Càlcul d'elements desconeguts

Quan només ens demanen alguns elements desconeguts d'una matriu, no sempre cal efectuar tot el producte. Podem calcular únicament les posicions on apareixen les incògnites i igualar-les amb els elements corresponents de la matriu resultat.

!!! example "Exemple: càlcul només dels elements necessaris"
    **Enunciat**

    Considerem les matrius

    $$
    A=
    \begin{pmatrix}
    1&2\\
    0&-1\\
    3&1
    \end{pmatrix}
    \qquad
    X=
    \begin{pmatrix}
    x&1\\
    2&-1\\
    y&0
    \end{pmatrix}
    $$

    Determina els valors de $x$ i $y$ perquè es compleixi

    $$
    A^tX=
    \begin{pmatrix}
    7&1\\
    2&3
    \end{pmatrix}
    $$

    **Resolució**

    Primer transposem $A$:

    $$
    A^t=
    \begin{pmatrix}
    1&0&3\\
    2&-1&1
    \end{pmatrix}
    $$

    Com que $x$ i $y$ només apareixen a la primera columna de $X$, calculem únicament les posicions $(1,1)$ i $(2,1)$ de $A^tX$:

    $$
    (A^tX)_{11}
    =
    \begin{pmatrix}1&0&3\end{pmatrix}
    \begin{pmatrix}x\\2\\y\end{pmatrix}
    =x+3y
    $$

    $$
    (A^tX)_{21}
    =
    \begin{pmatrix}2&-1&1\end{pmatrix}
    \begin{pmatrix}x\\2\\y\end{pmatrix}
    =2x+y-2
    $$

    Igualem aquestes dues posicions amb els elements corresponents de la matriu resultat:

    $$
    \begin{cases}
    x+3y=7\\
    2x+y-2=2
    \end{cases}
    \quad\Longleftrightarrow\quad
    \begin{cases}
    x+3y=7\\
    2x+y=4
    \end{cases}
    $$

    Resolent el sistema, obtenim

    $$
    \boxed{x=1,\qquad y=2}
    $$

    Només hem calculat dues posicions del producte perquè eren les úniques necessàries per trobar les dues incògnites.

## 7. Propietats de les operacions

!!! note "Una primera idea de la matriu inversa"
    Amb matrius no podem dividir. En lloc de dividir, algunes matrius quadrades tenen una **matriu inversa**, que escrivim $A^{-1}$ i que compleix

    $$
    AA^{-1}=A^{-1}A=I.
    $$

    Fa un paper semblant al de l'invers d'un nombre: igual que $2\cdot\frac12=1$, el producte d'una matriu per la seva inversa és la matriu identitat. No totes les matrius quadrades en tenen. Com es calcula i quan existeix ho veurem a la pàgina [Matriu inversa](03_matriu-inversa.md).

Sempre que les dimensions permetin efectuar les operacions, es compleixen les propietats següents:

| Propietat | Suma | Producte per un nombre | Producte de matrius |
|---|---|---|---|
| **Commutativa** | $A+B=B+A$ | $\lambda A=A\lambda$ | No es compleix, en general:<br>$AB\neq BA$ |
| **Associativa** | $(A+B)+C$<br>${}=A+(B+C)$ | $\lambda(\mu A)=(\lambda\mu)A$ | $(AB)C=A(BC)$ |
| **Element neutre** | Matriu nul·la, $O$:<br>$A+O=O+A=A$ | Nombre $1$:<br>$1A=A1=A$ | Matriu identitat, $I$:<br>$AI=IA=A$ |
| **Oposada o inversa** | Matriu oposada:<br>$A+(-A)=O$ | — | Matriu inversa, si existeix:<br>$AA^{-1}=A^{-1}A=I$ |
| **Distributiva** | — | Respecte de la suma de matrius:<br>$\lambda(A+B)=\lambda A+\lambda B$<br>Respecte de la suma de nombres:<br>$(\lambda+\mu)A=\lambda A+\mu A$ | Respecte de la suma de matrius, per l'esquerra:<br>$A(B+C)=AB+AC$<br>Respecte de la suma de matrius, per la dreta:<br>$(A+B)C=AC+BC$ |

!!! warning "El producte no és commutatiu"
    No podem canviar l'ordre dels factors. Per exemple, si $A$ té inversa i volem aïllar $X$ de l'equació $AX=B$, hem de multiplicar tots dos membres per $A^{-1}$ pel mateix costat. Com que $A$ és a l'esquerra de $X$, multipliquem per l'esquerra.

    **Correcte:** $A^{-1}$ queda a l'esquerra de $B$.

    $$
    AX=B
    \quad\Longrightarrow\quad
    A^{-1}AX=A^{-1}B
    \quad\Longrightarrow\quad
    X=A^{-1}B
    $$

    **Incorrecte:** $A^{-1}$ queda a la dreta de $B$.

    $$
    AX=B
    \quad\Longrightarrow\quad
    \cancel{X=BA^{-1}}
    $$

    En general, $A^{-1}B\neq BA^{-1}$.
