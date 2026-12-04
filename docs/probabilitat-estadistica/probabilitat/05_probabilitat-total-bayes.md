# Probabilitat total i teorema de Bayes

Molts experiments tenen dues etapes: primer se'n decideix l'origen (una empresa, una urna, un grup de persones) i després observem un resultat. Ens podem fer dues preguntes:

- quina és la probabilitat del resultat, sense saber-ne l'origen? (**probabilitat total**);
- si ja coneixem el resultat, quina és la probabilitat de cada origen? (**teorema de Bayes**).

## 1. Teorema de la probabilitat total

!!! abstract "Probabilitat total"
    Suposem que $A_1,A_2,\ldots,A_n$ són incompatibles dos a dos i que sempre en passa un. Aleshores, per a qualsevol esdeveniment $B$,

    $$
    P(B)=P(A_1)\,P(B\mid A_1)+P(A_2)\,P(B\mid A_2)+\cdots+P(A_n)\,P(B\mid A_n)
    $$

En un diagrama d'arbre, cada sumand és un dels camins que acaben en $B$. Per tant, la probabilitat total és **la suma de tots els camins que porten al resultat**.

!!! example "Tres empreses de repartiment"
    Una botiga en línia treballa amb tres empreses de repartiment. L'empresa $A$ porta el $50\,\%$ dels paquets; la $B$, el $30\,\%$, i la $C$, el $20\,\%$. Arriben amb retard el $4\,\%$ dels paquets de l'empresa $A$, el $10\,\%$ dels de la $B$ i el $15\,\%$ dels de la $C$. Triem un paquet a l'atzar. Quina és la probabilitat que arribi amb retard?

    **Resolució**

    Anomenem $A$, $B$ i $C$ els esdeveniments «el paquet el porta l'empresa $A$», «el porta la $B$» i «el porta la $C$» i $R$: «el paquet arriba amb retard». Escrivim les dades de l'enunciat:

    $$
    P(A)=0{,}5
    \qquad
    P(B)=0{,}3
    \qquad
    P(C)=0{,}2
    $$

    $$
    P(R\mid A)=0{,}04
    \qquad
    P(R\mid B)=0{,}1
    \qquad
    P(R\mid C)=0{,}15
    $$

    Dibuixem l'arbre i calculem els camins que acaben en $R$:

    <figure markdown="span">
      ![Diagrama d'arbre amb tres empreses i els paquets que arriben amb retard o sense](../../img/probabilitat/fig_6_6_probabilitat_total.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_6_probabilitat_total.tex">Figura 6.6.</a></strong> Camins que acaben en un retard.</figcaption>
    </figure>

    Sumem els tres camins:

    $$
    \begin{aligned}
    P(R)&=P(A)\,P(R\mid A)+P(B)\,P(R\mid B)+P(C)\,P(R\mid C)\\
    &=0{,}5\cdot 0{,}04+0{,}3\cdot 0{,}1+0{,}2\cdot 0{,}15\\
    &=0{,}02+0{,}03+0{,}03=0{,}08
    \end{aligned}
    $$

    El $8\,\%$ dels paquets arriba amb retard.

!!! tip "Comprova si el resultat és raonable"
    La probabilitat total sempre queda entre la més petita i la més gran de les probabilitats condicionades. En l'exemple, $0{,}08$ és entre $0{,}04$ i $0{,}15$.

## 2. Teorema de Bayes

Ara girem la pregunta: ja sabem que ha passat $B$ i volem la probabilitat que l'origen hagi estat un $A_i$ concret. És una probabilitat condicionada en què el numerador és **un** camí i el denominador, la probabilitat total.

!!! abstract "Teorema de Bayes"
    En les mateixes condicions que en la probabilitat total, i si $P(B)\neq 0$,

    $$
    P(A_i\mid B)=\frac{P(A_i\cap B)}{P(B)}=\frac{P(A_i)\,P(B\mid A_i)}{P(B)}
    $$

    En el diagrama d'arbre,

    $$
    P(A_i\mid B)=\frac{\text{camí que passa per } A_i \text{ i acaba en } B}{\text{suma de tots els camins que acaben en } B}
    $$

!!! example "De quina empresa és el paquet?"
    En l'exemple anterior, un client es queixa perquè el seu paquet ha arribat amb retard.

    **a)** Quina és la probabilitat que l'hagi portat l'empresa $A$? I la $B$? I la $C$?

    **b)** Si un altre paquet ha arribat puntual, quina és la probabilitat que l'hagi portat l'empresa $A$?

    **Resolució**

    **a)** Sabem que ha passat $R$ i hem calculat que $P(R)=0{,}08$. Dividim cada camí entre aquest total:

    $$
    P(A\mid R)=\frac{P(A\cap R)}{P(R)}=\frac{0{,}02}{0{,}08}=0{,}25
    $$

    $$
    P(B\mid R)=\frac{P(B\cap R)}{P(R)}=\frac{0{,}03}{0{,}08}=0{,}375
    $$

    $$
    P(C\mid R)=\frac{P(C\cap R)}{P(R)}=\frac{0{,}03}{0{,}08}=0{,}375
    $$

    Comprovem que sumen $1$, perquè segur que l'ha portat una de les tres empreses: $0{,}25+0{,}375+0{,}375=1$.

    **b)** Ara la condició és $\overline{R}$, amb $P(\overline{R})=1-0{,}08=0{,}92$:

    $$
    P(A\mid\overline{R})=\frac{P(A)\,P(\overline{R}\mid A)}{P(\overline{R})}=\frac{0{,}5\cdot 0{,}96}{0{,}92}=\frac{0{,}48}{0{,}92}\approx 0{,}5217
    $$

La probabilitat que el paquet sigui de l'empresa $A$ era $0{,}5$ abans de saber res. Quan sabem que ha arribat tard, baixa a $0{,}25$; quan sabem que ha arribat puntual, puja fins a $0{,}5217$. El teorema de Bayes **actualitza** una probabilitat amb una informació nova:

- $P(A)$ és la probabilitat **a priori**, abans de conèixer el resultat;
- $P(A\mid R)$ és la probabilitat **a posteriori**, quan ja el coneixem.

!!! note "Com es reconeix un problema de Bayes"
    L'enunciat dona probabilitats en un sentit, com $P(R\mid A)$, i la pregunta va en el sentit contrari, $P(A\mid R)$. Sovint apareixen expressions com «si sabem que ha arribat tard, quina és la probabilitat que **provingui** de...».

## 3. La segona etapa depèn de la primera

En alguns experiments, la primera etapa modifica la composició de la segona. Abans d'escriure les probabilitats de les branques, hem de tornar a comptar què hi ha en cada cas.

!!! example "Una bola que canvia d'urna"
    L'urna I conté $4$ boles blanques i $2$ de negres. L'urna II conté $3$ boles blanques i $5$ de negres. Traiem a l'atzar una bola de l'urna I, la posem a l'urna II i, després, traiem una bola de l'urna II.

    **a)** Quina és la probabilitat que la segona bola sigui blanca?

    **b)** Si la segona bola és blanca, quina és la probabilitat que la primera també ho fos?

    **Resolució**

    Anomenem $B_1$ i $N_1$ els esdeveniments «la primera bola és blanca» i «la primera bola és negra», i $B_2$ i $N_2$, els corresponents a la segona bola. Quan traiem la segona bola, l'urna II en té $9$:

    | Bola que hem passat | Blanques a l'urna II | Negres a l'urna II |
    |:---|:---:|:---:|
    | Blanca | $4$ | $5$ |
    | Negra | $3$ | $6$ |

    Amb aquesta informació completem l'arbre:

    <figure markdown="span">
      ![Diagrama d'arbre de l'extracció d'una bola de l'urna I i, després, d'una bola de l'urna II](../../img/probabilitat/fig_6_7_dues_urnes.svg?v=1){ width="540" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_7_dues_urnes.tex">Figura 6.7.</a></strong> Extracció de la segona urna després de passar-hi una bola.</figcaption>
    </figure>

    **a)** Sumem els dos camins que acaben en $B_2$:

    $$
    P(B_2)=\frac{4}{6}\cdot\frac{4}{9}+\frac{2}{6}\cdot\frac{3}{9}=\frac{16}{54}+\frac{6}{54}=\frac{22}{54}=\frac{11}{27}\approx 0{,}4074
    $$

    **b)** Apliquem el teorema de Bayes:

    $$
    P(B_1\mid B_2)=\frac{P(B_1\cap B_2)}{P(B_2)}=\frac{16/54}{22/54}=\frac{16}{22}=\frac{8}{11}\approx 0{,}7273
    $$

!!! tip "No simplifiquis massa aviat"
    Si deixes tots els camins amb el mateix denominador, en el quocient de Bayes els denominadors s'anul·len i només cal dividir els numeradors.

## 4. Interpretació d'un test diagnòstic

Un test pot donar positiu en una persona sana (**fals positiu**) o negatiu en una persona malalta (**fals negatiu**). El teorema de Bayes permet interpretar què significa realment un resultat positiu.

!!! example "Un resultat positiu"
    El $2\,\%$ d'una població té una malaltia. Un test dona positiu en el $95\,\%$ de les persones malaltes i en el $4\,\%$ de les persones sanes. Si el test d'una persona triada a l'atzar ha donat positiu, quina és la probabilitat que estigui malalta?

    **Resolució**

    Anomenem $M$: «la persona té la malaltia» i $T$: «el test dona positiu».

    <figure markdown="span">
      ![Diagrama d'arbre amb les persones malaltes i sanes i el resultat del test](../../img/probabilitat/fig_6_8_test_diagnostic.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_8_test_diagnostic.tex">Figura 6.8.</a></strong> Camins que acaben en un resultat positiu.</figcaption>
    </figure>

    Calculem la probabilitat total d'un resultat positiu:

    $$
    P(T)=0{,}02\cdot 0{,}95+0{,}98\cdot 0{,}04=0{,}019+0{,}0392=0{,}0582
    $$

    Apliquem el teorema de Bayes:

    $$
    P(M\mid T)=\frac{P(M\cap T)}{P(T)}=\frac{0{,}019}{0{,}0582}\approx 0{,}3265
    $$

    Tot i que el test detecta el $95\,\%$ dels malalts, només prop d'un terç dels positius correspon a persones malaltes.

Per entendre aquest resultat, imaginem $10\,000$ persones:

| | Positiu | Negatiu | Total |
|:---|:---:|:---:|:---:|
| Malaltes | $190$ | $10$ | $200$ |
| Sanes | $392$ | $9408$ | $9800$ |
| **Total** | $582$ | $9418$ | $10\,000$ |

Hi ha tantes persones sanes que, encara que el test s'hi equivoqui poques vegades, els $392$ falsos positius superen els $190$ positius correctes. La probabilitat buscada és $\frac{190}{582}\approx 0{,}3265$, el mateix resultat d'abans.

!!! warning "No confonguis els dos sentits"
    $P(T\mid M)=0{,}95$ és la probabilitat que el test doni positiu si la persona està malalta. $P(M\mid T)\approx 0{,}3265$ és la probabilitat que la persona estigui malalta si el test ha donat positiu. Són preguntes diferents i tenen respostes molt diferents.
