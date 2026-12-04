# Tipificació de la variable

Les taules només serveixen per a la normal estàndard, $N(0,1)$. Per calcular probabilitats amb qualsevol altra normal, primer hem de transformar-la en una $N(0,1)$.

## 1. Què és tipificar?

!!! abstract "Tipificació"
    Si $X\sim N(\mu,\sigma)$, la variable

    $$
    Z=\frac{X-\mu}{\sigma}
    $$

    segueix una distribució $N(0,1)$. Aquest canvi s'anomena **tipificar** la variable.

El valor $z$ indica **a quantes desviacions típiques de la mitjana** es troba $x$. Si $z$ és positiu, $x$ és més gran que la mitjana; si és negatiu, més petit.

<figure markdown="span">
  ![Dues campanes amb la mateixa àrea pintada: la de la variable X, amb mitjana 9 i valor 12, i la de la variable Z, amb mitjana 0 i valor 1,2](../../img/distribucions/fig_7_8_tipificacio.svg?v=2){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_8_tipificacio.tex">Figura 7.8.</a></strong> En tipificar, canvia l'escala de l'eix, però l'àrea és la mateixa.</figcaption>
</figure>

!!! example "Comparació de dues notes"
    La Laia ha tret un $7{,}4$ en una prova de matemàtiques, en què les notes del grup segueixen una $N(6;\,1{,}4)$, i un $8{,}1$ en una d'anglès, en què segueixen una $N(7{,}5;\,0{,}8)$. En quina de les dues proves ha tingut un resultat millor respecte del grup?

    **Resolució**

    Tipifiquem les dues notes:

    $$
    z_{\text{mat}}=\frac{7{,}4-6}{1{,}4}=1
    \qquad\qquad
    z_{\text{ang}}=\frac{8{,}1-7{,}5}{0{,}8}=0{,}75
    $$

    En matemàtiques és a $1$ desviació típica per sobre de la mitjana i, en anglès, a $0{,}75$. Encara que la nota d'anglès és més alta, el resultat de matemàtiques és millor **respecte del grup**.

## 2. Càlcul de probabilitats

!!! tip "Procediment"
    1. Defineix la variable i escriu-ne la distribució, $X\sim N(\mu,\sigma)$.
    2. Escriu la probabilitat que et demanen.
    3. Tipifica els valors i arrodoneix-los a dues xifres decimals.
    4. Dibuixa la campana, decideix quin cas és i consulta la taula.
    5. Respon amb una frase.

!!! example "Consum d'aigua"
    El consum mensual d'aigua dels habitatges d'un municipi segueix una distribució normal de mitjana $9\,\text{m}^3$ i desviació típica $2{,}5\,\text{m}^3$. Triem un habitatge a l'atzar.

    **a)** Quina és la probabilitat que consumeixi menys de $12\,\text{m}^3$?

    **b)** Quina és la probabilitat que consumeixi més de $7\,\text{m}^3$?

    **c)** Quina és la probabilitat que consumeixi entre $6$ i $10\,\text{m}^3$?

    **d)** Al municipi hi ha $2000$ habitatges. Quants esperem que consumeixin més de $14\,\text{m}^3$?

    **Resolució**

    Anomenem $X$: «consum mensual d'un habitatge, en $\text{m}^3$». Sabem que $X\sim N(9;\,2{,}5)$.

    **a)** Tipifiquem i consultem la taula:

    $$
    P(X<12)=P\left(Z<\frac{12-9}{2{,}5}\right)=P(Z<1{,}2)=0{,}8849
    $$

    **b)** El valor tipificat és negatiu. Apliquem la simetria:

    $$
    P(X>7)=P\left(Z>\frac{7-9}{2{,}5}\right)=P(Z>-0{,}8)=P(Z<0{,}8)=0{,}7881
    $$

    **c)** Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(6<X<10)&=P\left(\frac{6-9}{2{,}5}<Z<\frac{10-9}{2{,}5}\right)=P(-1{,}2<Z<0{,}4)\\
    &=P(Z<0{,}4)-P(Z<-1{,}2)\\
    &=P(Z<0{,}4)-\big(1-P(Z<1{,}2)\big)\\
    &=0{,}6554-(1-0{,}8849)=0{,}5403
    \end{aligned}
    $$

    **d)** Calculem primer la probabilitat que un habitatge consumeixi més de $14\,\text{m}^3$:

    $$
    P(X>14)=P\left(Z>\frac{14-9}{2{,}5}\right)=P(Z>2)=1-0{,}9772=0{,}0228
    $$

    Esperem que siguin $2000\cdot 0{,}0228=45{,}6$, és a dir, uns $46$ habitatges.

!!! note "Probabilitat i percentatge"
    Si la probabilitat que un habitatge consumeixi menys de $12\,\text{m}^3$ és $0{,}8849$, podem dir que aproximadament el $88{,}49\,\%$ dels habitatges consumeix menys de $12\,\text{m}^3$.

## 3. Del percentatge al valor de la variable

Si coneixem la probabilitat i volem el valor de $X$, seguim el camí contrari: trobem $z$ a la taula i aïllem $x$ de la fórmula de la tipificació.

$$
z=\frac{x-\mu}{\sigma}
\quad\Longrightarrow\quad
x=\mu+z\,\sigma
$$

!!! example "Trams de consum"
    Amb les dades de l'exemple anterior, l'ajuntament vol premiar el $10\,\%$ d'habitatges que menys aigua consumeix i aplicar un recàrrec al $20\,\%$ que més en consumeix.

    **a)** A partir de quin consum s'aplicarà el recàrrec?

    **b)** Fins a quin consum es donarà el premi?

    **Resolució**

    **a)** Busquem el valor $x$ que deixa el $20\,\%$ dels habitatges a la dreta i, per tant, el $80\,\%$ a l'esquerra:

    $$
    P(X\leq x)=0{,}8
    \quad\Longrightarrow\quad
    P(Z\leq z)=0{,}8
    \quad\Longrightarrow\quad
    z\approx 0{,}84
    $$

    $$
    x=9+0{,}84\cdot 2{,}5=11{,}1
    $$

    El recàrrec s'aplicarà als consums superiors a $11{,}1\,\text{m}^3$.

    **b)** Busquem el valor $x$ que deixa el $10\,\%$ a l'esquerra. Com que és menys de la meitat, $z$ és negatiu:

    $$
    P(Z\leq z)=0{,}1
    \quad\Longrightarrow\quad
    P(Z\leq -z)=0{,}9
    \quad\Longrightarrow\quad
    -z\approx 1{,}28
    \quad\Longrightarrow\quad
    z\approx -1{,}28
    $$

    $$
    x=9-1{,}28\cdot 2{,}5=5{,}8
    $$

    Rebran el premi els habitatges que consumeixin menys de $5{,}8\,\text{m}^3$.

!!! warning "El signe de $z$"
    Si el valor que busques és més petit que la mitjana, $z$ ha de ser negatiu. Comprova al final que $x$ és al costat correcte de la mitjana.

## 4. Intervals característics

Un **interval característic** és un interval centrat en la mitjana $\mu$ que conté una proporció determinada dels valors de la variable. Si hi volem una proporció $1-\alpha$, a fora hi queda $\alpha$, repartida en dues parts iguals: $\frac{\alpha}{2}$ a cada costat.

<figure markdown="span">
  ![Campana amb l'àrea central pintada, que val 1 menys alfa, i les dues cues, que valen alfa mitjos](../../img/distribucions/fig_7_9_interval_caracteristic.svg?v=1){ width="480" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_9_interval_caracteristic.tex">Figura 7.9.</a></strong> Interval característic i valor crític.</figcaption>
</figure>

!!! abstract "Interval característic"
    El **valor crític** $z_{\alpha/2}$ és el que deixa una àrea $\frac{\alpha}{2}$ a la dreta:

    $$
    P(Z\leq z_{\alpha/2})=1-\frac{\alpha}{2}
    $$

    Si $X\sim N(\mu,\sigma)$, l'interval característic corresponent a la proporció $1-\alpha$ és

    $$
    \left(\mu-z_{\alpha/2}\,\sigma,\;\mu+z_{\alpha/2}\,\sigma\right)
    $$

Els valors crítics més habituals són els de la taula següent. El primer i el tercer queden al mig de dos valors de la taula de la normal; a les PAU, $2{,}575$ s'arrodoneix a $2{,}58$.

| Proporció $1-\alpha$ | $\alpha$ | $1-\frac{\alpha}{2}$ | $z_{\alpha/2}$ |
|:---:|:---:|:---:|:---:|
| $0{,}9$ | $0{,}1$ | $0{,}95$ | $1{,}645$ |
| $0{,}95$ | $0{,}05$ | $0{,}975$ | $1{,}96$ |
| $0{,}99$ | $0{,}01$ | $0{,}995$ | $2{,}575$ |

!!! example "Consum habitual"
    Entre quins valors, centrats en la mitjana, es troba el consum del $95\,\%$ dels habitatges de l'exemple?

    **Resolució**

    La proporció és $1-\alpha=0{,}95$. Per tant, $\alpha=0{,}05$ i a cada costat queda $\frac{\alpha}{2}=0{,}025$. Busquem el valor crític:

    $$
    P(Z\leq z_{\alpha/2})=1-0{,}025=0{,}975
    \quad\Longrightarrow\quad
    z_{\alpha/2}=1{,}96
    $$

    Calculem els extrems de l'interval:

    $$
    9-1{,}96\cdot 2{,}5=4{,}1
    \qquad\qquad
    9+1{,}96\cdot 2{,}5=13{,}9
    $$

    El $95\,\%$ dels habitatges consumeix entre $4{,}1$ i $13{,}9\,\text{m}^3$ al mes.

!!! note "Interval característic i interval de confiança"
    En un interval característic coneixem $\mu$ i busquem on són els valors de la variable. En el tema d'inferència farem servir els mateixos valors crítics per construir **intervals de confiança**, que serveixen per estimar una $\mu$ desconeguda a partir d'una mostra.

## 5. Quan no tenim la taula

A les PAU de 2025 i 2026, l'enunciat no dona la taula sencera, sinó només les probabilitats que calen, d'intervals centrats en el $0$. Hem de relacionar-les amb el que ens demanen.

!!! example "Paquets de cafè"
    El pes dels paquets de cafè que omple una màquina segueix una distribució normal de mitjana $250\,\text{g}$ i desviació típica $4\,\text{g}$. Sabem que, si $Z\sim N(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Calcula la probabilitat que un paquet pesi:

    **a)** entre $242{,}16$ i $257{,}84\,\text{g}$;

    **b)** més de $257{,}84\,\text{g}$.

    **Resolució**

    Anomenem $X$: «pes d'un paquet, en grams». Sabem que $X\sim N(250,4)$.

    **a)** Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(242{,}16\leq X\leq 257{,}84)&=P\left(\frac{242{,}16-250}{4}\leq Z\leq\frac{257{,}84-250}{4}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    **b)** Fora de l'interval hi queda $1-0{,}95=0{,}05$. Per simetria, la meitat és a la dreta:

    $$
    P(X>257{,}84)=P(Z>1{,}96)=\frac{0{,}05}{2}=0{,}025
    $$
