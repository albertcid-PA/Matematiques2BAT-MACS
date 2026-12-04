# Distribució binomial

La distribució binomial serveix per calcular probabilitats quan repetim diverses vegades un mateix experiment que només té dos resultats i volem saber **quantes vegades** en passa un.

## 1. Quan és binomial una variable?

Anomenem **èxit** el resultat que comptem i **fracàs**, el contrari. Són només noms: l'«èxit» pot ser que una peça sigui defectuosa.

!!! abstract "Distribució binomial"
    Una variable aleatòria $X$ segueix una **distribució binomial** si compta el nombre d'èxits d'un experiment que compleix aquestes condicions:

    1. es fa un nombre fix d'intents, $n$;
    2. cada intent només té dos resultats: èxit o fracàs;
    3. la probabilitat d'èxit, $p$, és la mateixa en tots els intents;
    4. els intents són independents.

    Ho escrivim $X\sim B(n,p)$. La probabilitat de fracàs és $q=1-p$.

| Variable $X$ | És binomial? |
|:---|:---|
| Nombre de cincs en llançar $10$ vegades un dau equilibrat | Sí: $X\sim B\left(10,\frac{1}{6}\right)$. |
| Nombre de llançaments fins que surt el primer cinc | No: el nombre d'intents no és fix. |
| Nombre de cors en treure $5$ cartes d'una baralla sense reemplaçament | No: la probabilitat canvia a cada extracció. |
| Suma dels punts de $10$ daus | No: no compta èxits. |

!!! note "Mostres d'una població gran"
    Si triem unes quantes persones d'una població molt gran, la probabilitat gairebé no canvia d'una elecció a la següent, encara que no repetim cap persona. En aquest cas també fem servir la binomial.

## 2. D'on surt la fórmula?

!!! example "Tres semàfors"
    Una ciclista passa cada dia per tres semàfors que funcionen de manera independent. Troba cadascun en verd amb probabilitat $0{,}6$. Quina és la probabilitat que en trobi exactament dos en verd?

    **Resolució**

    Anomenem $V$: «troba el semàfor en verd» i $X$: «nombre de semàfors que troba en verd». Es compleix que $X\sim B(3;\,0{,}6)$, amb $q=0{,}4$. Dibuixem l'arbre:

    <figure markdown="span">
      ![Diagrama d'arbre de tres etapes amb els tres camins que tenen dos semàfors en verd destacats](../../img/distribucions/fig_7_2_arbre_binomial.svg?v=1){ width="600" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_2_arbre_binomial.tex">Figura 7.2.</a></strong> Camins amb dos semàfors en verd.</figcaption>
    </figure>

    Hi ha **tres** camins amb dos semàfors en verd i tots tenen la mateixa probabilitat, perquè els factors són els mateixos en un ordre diferent:

    $$
    P(X=2)=3\cdot 0{,}6^2\cdot 0{,}4=0{,}432
    $$

El resultat té dues parts: el **nombre de camins** i la **probabilitat de cada camí**. Amb vint semàfors no podríem dibuixar l'arbre, però n'hi hauria prou de saber comptar els camins.

!!! abstract "Nombres combinatoris"
    El nombre de maneres de col·locar $x$ èxits en $n$ intents és el **nombre combinatori** «$n$ sobre $x$»:

    $$
    \binom{n}{x}=\frac{n!}{x!\,(n-x)!}
    $$

    on $n!=n\,(n-1)\cdots 2\cdot 1$ és el factorial d'$n$ i, per conveni, $0!=1$.

Per exemple, hi ha $10$ maneres de col·locar $2$ èxits en $5$ intents:

$$
\binom{5}{2}=\frac{5!}{2!\cdot 3!}=\frac{120}{2\cdot 6}=10
$$

!!! tip "Amb la calculadora"
    Els nombres combinatoris es calculen amb la tecla **nCr**. Per obtenir $\binom{5}{2}$, escriu `5 nCr 2`. Recorda també que

    $$
    \binom{n}{0}=1
    \qquad
    \binom{n}{1}=n
    \qquad
    \binom{n}{n}=1
    $$

## 3. Fórmula de la binomial

!!! abstract "Probabilitat d'obtenir $x$ èxits"
    Si $X\sim B(n,p)$ i $q=1-p$,

    $$
    P(X=x)=\binom{n}{x}\,p^x\,q^{n-x}
    \qquad
    x=0,1,2,\ldots,n
    $$

    Els exponents de $p$ i $q$ són el nombre d'èxits i el de fracassos, i sempre sumen $n$.

Quan la pregunta inclou més d'un valor, hem de decidir quins valors sumem:

| Expressió | Notació | Amb $n=8$ i $x=3$ |
|:---|:---:|:---|
| Exactament $x$ | $P(X=x)$ | Només el $3$ |
| Com a màxim $x$ | $P(X\leq x)$ | Del $0$ al $3$ |
| Menys de $x$ | $P(X<x)$ | Del $0$ al $2$ |
| Com a mínim $x$, almenys $x$ | $P(X\geq x)$ | Del $3$ al $8$ |
| Més de $x$ | $P(X>x)$ | Del $4$ al $8$ |

!!! example "Pagaments en efectiu"
    El $25\,\%$ dels clients d'una botiga paga en efectiu. Triem $8$ clients a l'atzar. Calcula la probabilitat que paguin en efectiu:

    **a)** exactament tres;

    **b)** almenys un;

    **c)** com a màxim dos;

    **d)** més de dos.

    **Resolució**

    Anomenem $X$: «nombre de clients, entre els $8$, que paguen en efectiu». Cada client paga en efectiu o no, amb la mateixa probabilitat i de manera independent. Per tant, $X\sim B(8;\,0{,}25)$, amb $p=0{,}25$ i $q=0{,}75$.

    **a)** Hi ha $3$ èxits i $5$ fracassos:

    $$
    P(X=3)=\binom{8}{3}\cdot 0{,}25^3\cdot 0{,}75^5=56\cdot 0{,}25^3\cdot 0{,}75^5\approx 0{,}2076
    $$

    **b)** El contrari d'«almenys un» és «cap»:

    $$
    P(X\geq 1)=1-P(X=0)=1-0{,}75^8\approx 1-0{,}1001=0{,}8999
    $$

    **c)** Sumem les probabilitats de $0$, $1$ i $2$:

    $$
    \begin{aligned}
    P(X\leq 2)&=P(X=0)+P(X=1)+P(X=2)\\
    &=0{,}75^8+8\cdot 0{,}25\cdot 0{,}75^7+28\cdot 0{,}25^2\cdot 0{,}75^6\\
    &\approx 0{,}6785
    \end{aligned}
    $$

    **d)** El contrari de «més de dos» és «com a màxim dos», que ja hem calculat:

    $$
    P(X>2)=1-P(X\leq 2)\approx 1-0{,}6785=0{,}3215
    $$

!!! tip "Tria el camí més curt"
    Abans de calcular, compta quants sumands té cada opció. Per obtenir $P(X>2)$ directament caldria sumar sis probabilitats; amb el contrari, només tres.

!!! warning "Els decimals intermedis"
    No arrodoneixis cada potència. Escriu tota l'expressió a la calculadora i arrodoneix només el resultat final.

## 4. Mitjana i desviació típica

La **mitjana** $\mu$ d'una variable aleatòria indica el valor al voltant del qual es concentren els resultats si repetim l'experiment moltes vegades. La **desviació típica** $\sigma$ indica si els resultats estan més o menys dispersos.

!!! abstract "Paràmetres de la binomial"
    Si $X\sim B(n,p)$ i $q=1-p$,

    $$
    \mu=n\,p
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}
    $$

La mitjana és raonable: si el $25\,\%$ dels clients paga en efectiu, de cada $8$ clients esperem que ho facin $8\cdot 0{,}25=2$.

<figure markdown="span">
  ![Tres diagrames de barres de distribucions binomials amb deu intents i probabilitats d'èxit 0,2, 0,5 i 0,8](../../img/distribucions/fig_7_3_parametres_binomial.svg?v=2){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_3_parametres_binomial.tex">Figura 7.3.</a></strong> Distribucions binomials amb $n=10$. Les barres més altes són al voltant de la mitjana.</figcaption>
</figure>

!!! example "Previsió de pagaments"
    Si la botiga de l'exemple anterior rep $1200$ clients en un mes, quants esperem que paguin en efectiu? Quina és la desviació típica?

    Ara $X\sim B(1200;\,0{,}25)$. Per tant,

    $$
    \mu=1200\cdot 0{,}25=300
    \qquad\qquad
    \sigma=\sqrt{1200\cdot 0{,}25\cdot 0{,}75}=\sqrt{225}=15
    $$

    Esperem que uns $300$ clients paguin en efectiu, amb una desviació típica de $15$ clients.
