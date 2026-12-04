# Interval de confiança per a la mitjana

A la pàgina anterior coneixíem la població i preguntàvem què podia passar amb les mostres. Ara fem el camí contrari: tenim **una** mostra i volem saber com és la població.

## 1. Estimació puntual i estimació per intervals

!!! abstract "Estimació puntual"
    Fer una **estimació puntual** és aproximar un paràmetre de la població pel valor corresponent de la mostra:

    - la mitjana $\mu$, per la mitjana de la mostra $\bar{x}$;
    - la proporció $p$, per la proporció de la mostra $\hat{p}$;
    - la desviació típica $\sigma$, per la desviació típica de la mostra $s$.

L'estimació puntual és fàcil de calcular, però gairebé segur que no coincideix exactament amb el paràmetre i no ens diu si n'és a prop. Per això donem un interval al voltant de l'estimació, juntament amb la confiança que hi tenim.

!!! abstract "Interval de confiança"
    Un **interval de confiança** és un interval, calculat a partir d'una mostra, que esperem que contingui el paràmetre de la població. El **nivell de confiança**, $1-\alpha$, indica la proporció de mostres que donen un interval que el conté.

A cada nivell de confiança li correspon el **valor crític** $z_{\alpha/2}$ que ja coneixes dels [intervals característics](../distribucions/04_tipificacio.md#4-intervals-caracteristics):

| Nivell de confiança | $\alpha$ | $P(Z\leq z_{\alpha/2})=1-\frac{\alpha}{2}$ | $z_{\alpha/2}$ |
|:---:|:---:|:---:|:---:|
| $90\,\%$ | $0{,}1$ | $0{,}95$ | $1{,}645$ |
| $95\,\%$ | $0{,}05$ | $0{,}975$ | $1{,}96$ |
| $99\,\%$ | $0{,}01$ | $0{,}995$ | $2{,}58$ |

!!! note "El valor crític del 99 %"
    Amb la taula s'obté $2{,}575$. En aquest tema fem servir $2{,}58$, que és el valor que donen els enunciats de les PAU.

## 2. Construcció de l'interval

Suposem que $\bar{X}$ segueix una distribució normal amb desviació típica $\frac{\sigma}{\sqrt{n}}$. En el $95\,\%$ de les mostres, la distància entre $\bar{x}$ i $\mu$ és, com a màxim, de $1{,}96$ d'aquestes desviacions típiques. Per tant, si ens allunyem aquesta distància a banda i banda de $\bar{x}$, trobarem $\mu$ en el $95\,\%$ dels casos.

<figure markdown="span">
  ![Campana centrada en la mitjana de la mostra amb l'àrea central, 1 menys alfa, pintada entre els extrems x1 i x2, que corresponen als valors crítics negatiu i positiu](../../img/inferencia/fig_8_3_construccio_interval.svg?v=1){ width="520" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_3_construccio_interval.tex">Figura 8.3.</a></strong> Extrems de l'interval de confiança al voltant de la mitjana de la mostra.</figcaption>
</figure>

!!! example "Càrrega d'un cotxe elèctric"
    El temps que triga a carregar-se la bateria d'un model de cotxe elèctric en un punt de càrrega ràpida segueix una distribució normal de desviació típica $3$ minuts. En $9$ càrregues triades a l'atzar hem mesurat aquests temps, en minuts:

    $$
    41,\;38,\;44,\;40,\;43,\;39,\;45,\;42,\;37
    $$

    Troba un interval de confiança del $95\,\%$ per al temps mitjà de càrrega.

    **Resolució**

    Anomenem $X$: «temps de càrrega, en minuts». Sabem que $X\sim N(\mu,3)$, amb $\mu$ desconeguda.

    **1.** Calculem la mitjana de la mostra:

    $$
    \bar{x}=\frac{41+38+44+40+43+39+45+42+37}{9}=\frac{369}{9}=41
    $$

    **2.** Calculem la desviació típica de la mitjana mostral:

    $$
    \frac{\sigma}{\sqrt{n}}=\frac{3}{\sqrt{9}}=1
    $$

    **3.** Busquem el valor crític. Amb $1-\alpha=0{,}95$, tenim $\frac{\alpha}{2}=0{,}025$:

    $$
    P(Z\leq z_{\alpha/2})=0{,}975
    \quad\Longrightarrow\quad
    z_{\alpha/2}=1{,}96
    $$

    **4.** Calculem els extrems. Són els valors $x_1$ i $x_2$ que, en una $N(41,1)$, corresponen a $z=-1{,}96$ i a $z=1{,}96$:

    $$
    \begin{aligned}
    -1{,}96=\frac{x_1-41}{1}&\quad\Longrightarrow\quad x_1=41-1{,}96\cdot 1=39{,}04\\
    1{,}96=\frac{x_2-41}{1}&\quad\Longrightarrow\quad x_2=41+1{,}96\cdot 1=42{,}96
    \end{aligned}
    $$

    L'interval és $[39{,}04;\,42{,}96]$. Amb un nivell de confiança del $95\,\%$, el temps mitjà de càrrega és entre $39{,}04$ i $42{,}96$ minuts.

El quart pas sempre és igual: a la mitjana de la mostra li restem i li sumem el valor crític multiplicat per la desviació típica de la mitjana mostral. Això dona una fórmula:

!!! abstract "Interval per a la mitjana amb $\sigma$ coneguda"
    Si la població és normal, o la mostra és gran ($n\geq 30$), i coneixem la desviació típica $\sigma$ de la població,

    $$
    \left[\bar{x}-z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}\right]
    $$

!!! note "Com surt a les PAU"
    Els enunciats de les PAU anomenen $\gamma$ el nivell de confiança i $z_\gamma$ el valor crític. És la mateixa fórmula: $\gamma=1-\alpha$ i $z_\gamma=z_{\alpha/2}$.

## 3. Quan no coneixem la desviació típica

Si no coneixem $\mu$, el més habitual és que tampoc no coneguem $\sigma$. Amb una mostra gran, la podem substituir per la seva estimació puntual, la desviació típica $s$ de la mostra.

!!! abstract "Interval per a la mitjana amb $\sigma$ desconeguda"
    Si la mostra és gran ($n\geq 30$) i té desviació típica $s$,

    $$
    \left[\bar{x}-z_{\alpha/2}\,\frac{s}{\sqrt{n}},\;\bar{x}+z_{\alpha/2}\,\frac{s}{\sqrt{n}}\right]
    $$

!!! example "Preu del lloguer"
    En una ciutat hem triat a l'atzar $100$ pisos de lloguer. En aquesta mostra, el preu mensual té una mitjana de $780\,€$ i una desviació típica de $150\,€$.

    **a)** Troba un interval de confiança del $95\,\%$ per al preu mitjà del lloguer a la ciutat.

    **b)** Troba'n un del $99\,\%$ i compara'ls.

    **Resolució**

    Les dades són $n=100$, $\bar{x}=780$ i $s=150$. La desviació típica de la població és desconeguda, però la mostra és gran. La desviació típica de la mitjana mostral és

    $$
    \frac{s}{\sqrt{n}}=\frac{150}{\sqrt{100}}=15
    $$

    **a)** Amb $z_{\alpha/2}=1{,}96$,

    $$
    [780-1{,}96\cdot 15;\,780+1{,}96\cdot 15]=[780-29{,}4;\,780+29{,}4]=[750{,}6;\,809{,}4]
    $$

    Amb un nivell de confiança del $95\,\%$, el preu mitjà és entre $750{,}60$ i $809{,}40\,€$.

    **b)** Amb $z_{\alpha/2}=2{,}58$,

    $$
    [780-2{,}58\cdot 15;\,780+2{,}58\cdot 15]=[780-38{,}7;\,780+38{,}7]=[741{,}3;\,818{,}7]
    $$

    Els dos intervals tenen el centre en $780\,€$, però el del $99\,\%$ és més ample. Si volem més confiança, hem d'acceptar un interval menys precís.

## 4. Què vol dir «el 95 % de confiança»?

La mitjana $\mu$ és un valor fix. El que canvia d'una mostra a una altra és l'interval. Si repetíssim l'estudi amb moltes mostres, aproximadament el $95\,\%$ dels intervals contindria $\mu$ i la resta, no.

<figure markdown="span">
  ![Vint segments horitzontals amb el seu centre marcat i una línia vertical a la mitjana de la població; la línia travessa dinou segments i n'hi ha un, en vermell, que queda tot a la dreta](../../img/inferencia/fig_8_4_vint_intervals.svg?v=1){ width="520" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_4_vint_intervals.tex">Figura 8.4.</a></strong> Intervals de confiança del $95\,\%$ calculats amb $20$ mostres de la mateixa població. N'hi ha un que no conté $\mu$.</figcaption>
</figure>

!!! warning "Què no vol dir"
    En l'exemple del lloguer, l'interval **no** diu que el $95\,\%$ dels pisos tingui un preu entre $750{,}60$ i $809{,}40\,€$. Parla del preu **mitjà** de tota la ciutat, no del preu de cada pis. No el confonguis amb un interval característic:

    | | Interval característic | Interval de confiança |
    |:---|:---|:---|
    | Què coneixem | $\mu$ i $\sigma$ de la població | Una mostra |
    | Què conté | Una proporció dels **valors** de la variable | El **paràmetre** desconegut |
    | Extrems, per a la mitjana | $\mu\pm z_{\alpha/2}\,\sigma$ | $\bar{x}\pm z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}$ |

## 5. Decidir a partir d'un interval

Un interval de confiança serveix per valorar una afirmació sobre la mitjana.

!!! tip "Hi pertany o no?"
    - Si el valor afirmat **no pertany** a l'interval, podem dir, amb aquest nivell de confiança, que l'afirmació no és certa. Mirem si el valor queda per sobre o per sota.
    - Si el valor **pertany** a l'interval, les dades hi són compatibles i no podem dir que l'afirmació sigui falsa. Això no demostra que sigui certa.

!!! example "Què diu el fabricant?"
    En l'exemple de la càrrega del cotxe elèctric, l'interval del $95\,\%$ era $[39{,}04;\,42{,}96]$. Què podem dir si el fabricant afirma que el temps mitjà és de $40$ minuts? I si afirma que és de $35$?

    **Resolució**

    - $40$ pertany a l'interval. No podem dir que l'afirmació sigui falsa.
    - $35$ no pertany a l'interval. Amb un nivell de confiança del $95\,\%$, podem dir que no és certa: el temps mitjà és més gran.
