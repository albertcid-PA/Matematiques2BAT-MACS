# Distribució de la mitjana i de la proporció mostrals

Si dues persones trien mostres diferents de la mateixa població, obtindran mitjanes diferents. Per tant, la mitjana d'una mostra triada a l'atzar és també una **variable aleatòria** i podem estudiar-ne la distribució.

## 1. Distribució de la mitjana mostral

Anomenem $\bar{X}$ la variable que assigna a cada mostra de mida $n$ la seva mitjana. Si imaginem totes les mostres possibles:

- les mitjanes es reparteixen **al voltant de la mitjana de la població**, $\mu$;
- estan **menys disperses** que els valors individuals, perquè en una mateixa mostra els valors alts es compensen amb els baixos;
- com més gran és la mostra, menys dispersió hi ha.

!!! abstract "Distribució de la mitjana mostral"
    Si $X\sim N(\mu,\sigma)$, la mitjana de les mostres aleatòries de mida $n$ segueix la distribució

    $$
    \bar{X}\sim N\left(\mu,\frac{\sigma}{\sqrt{n}}\right)
    $$

<figure markdown="span">
  ![Tres campanes amb la mateixa mitjana: la de la població, baixa i ampla; la de les mitjanes de mostres de mida 4, més estreta, i la de mida 16, encara més estreta i alta](../../img/inferencia/fig_8_2_mitjana_mostral.svg?v=1){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_2_mitjana_mostral.tex">Figura 8.2.</a></strong> Distribució d'una població i de les mitjanes de les seves mostres.</figcaption>
</figure>

!!! warning "Un individu o una mitjana?"
    Abans de tipificar, pensa si l'enunciat parla d'**un** element o de la **mitjana** d'una mostra. En el primer cas, divideix entre $\sigma$; en el segon, entre $\frac{\sigma}{\sqrt{n}}$.

!!! example "Pes de les maletes"
    El pes de les maletes facturades en un vol segueix una distribució normal de mitjana $18\,\text{kg}$ i desviació típica $4\,\text{kg}$.

    **a)** Quina és la probabilitat que una maleta pesi més de $20\,\text{kg}$?

    **b)** Triem $16$ maletes a l'atzar. Quina és la probabilitat que la mitjana dels seus pesos superi els $20\,\text{kg}$?

    **c)** Quina és la probabilitat que les $16$ maletes pesin, entre totes, més de $300\,\text{kg}$?

    **Resolució**

    **a)** Anomenem $X$: «pes d'una maleta, en quilograms». Sabem que $X\sim N(18,4)$:

    $$
    P(X>20)=P\left(Z>\frac{20-18}{4}\right)=P(Z>0{,}5)=1-0{,}6915=0{,}3085
    $$

    **b)** Ara la variable és la mitjana $\bar{X}$ de mostres de mida $n=16$. La seva desviació típica és

    $$
    \frac{\sigma}{\sqrt{n}}=\frac{4}{\sqrt{16}}=1
    $$

    Per tant, $\bar{X}\sim N(18,1)$:

    $$
    P(\bar{X}>20)=P\left(Z>\frac{20-18}{1}\right)=P(Z>2)=1-0{,}9772=0{,}0228
    $$

    És molt menys probable que en l'apartat anterior: trobar una maleta de més de $20\,\text{kg}$ és habitual, però que ho sigui la mitjana de setze no ho és.

    **c)** Si el total supera els $300\,\text{kg}$, la mitjana supera $\frac{300}{16}=18{,}75\,\text{kg}$:

    $$
    P(\bar{X}>18{,}75)=P\left(Z>\frac{18{,}75-18}{1}\right)=P(Z>0{,}75)=1-0{,}7734=0{,}2266
    $$

## 2. I si la població no és normal?

!!! abstract "Teorema central del límit"
    Si una població té mitjana $\mu$ i desviació típica $\sigma$, encara que **no sigui normal**, la mitjana de les mostres de mida gran ($n\geq 30$) segueix aproximadament la distribució

    $$
    \bar{X}\sim N\left(\mu,\frac{\sigma}{\sqrt{n}}\right)
    $$

Aquest resultat explica per què la distribució normal és tan important: amb mostres prou grans la podem fer servir sense conèixer la distribució de la població.

| La població… | Mida de la mostra | Podem fer servir $N\left(\mu,\frac{\sigma}{\sqrt{n}}\right)$? |
|:---|:---:|:---|
| és normal | Qualsevol | Sí |
| no és normal o no ho sabem | $n\geq 30$ | Sí, aproximadament |
| no és normal o no ho sabem | $n<30$ | No |

!!! example "Despesa en un supermercat"
    La despesa dels clients d'un supermercat té una mitjana de $35\,€$ i una desviació típica de $24\,€$, i no segueix una distribució normal. Triem $64$ clients a l'atzar. Quina és la probabilitat que la despesa mitjana sigui inferior a $32\,€$?

    **Resolució**

    Com que $64\geq 30$, la mitjana mostral segueix aproximadament una normal:

    $$
    \bar{X}\sim N\left(35,\frac{24}{\sqrt{64}}\right)=N(35,3)
    $$

    $$
    P(\bar{X}<32)=P\left(Z<\frac{32-35}{3}\right)=P(Z<-1)=1-0{,}8413=0{,}1587
    $$

    En canvi, no podríem calcular amb la normal la probabilitat que **un** client gasti menys de $32\,€$, perquè la despesa individual no és normal.

## 3. Distribució de la proporció mostral

Sovint no volem estudiar una mitjana, sinó la **proporció** d'elements que tenen una característica: persones que fan servir el transport públic, peces defectuoses o vots a un partit.

Si a la població la proporció és $p$ i triem mostres de mida $n$, el nombre d'elements amb la característica segueix una binomial $B(n,p)$. La proporció de cada mostra s'obté dividint aquest nombre entre $n$. Amb mostres grans, aproximem la binomial per la normal.

!!! abstract "Distribució de la proporció mostral"
    Anomenem $\hat{P}$ la variable que assigna a cada mostra la seva proporció. Si $n\geq 30$, $n\,p\geq 5$ i $n\,q\geq 5$, amb $q=1-p$, segueix aproximadament la distribució

    $$
    \hat{P}\sim N\left(p,\sqrt{\frac{p\,q}{n}}\right)
    $$

!!! example "Llars amb gos"
    En una comarca, el $30\,\%$ de les llars té gos. Triem $84$ llars a l'atzar. Quina és la probabilitat que en tingui més del $36\,\%$ de la mostra?

    **Resolució**

    Tenim $n=84\geq 30$, $n\,p=25{,}2\geq 5$ i $n\,q=58{,}8\geq 5$. Calculem la desviació típica:

    $$
    \sqrt{\frac{p\,q}{n}}=\sqrt{\frac{0{,}3\cdot 0{,}7}{84}}=\sqrt{0{,}0025}=0{,}05
    $$

    Per tant, $\hat{P}\sim N(0{,}3;\,0{,}05)$:

    $$
    P(\hat{P}>0{,}36)=P\left(Z>\frac{0{,}36-0{,}3}{0{,}05}\right)=P(Z>1{,}2)=1-0{,}8849=0{,}1151
    $$

!!! note "La correcció de continuïtat"
    Amb proporcions i mostres grans, no s'acostuma a aplicar la correcció de continuïtat. En aquest tema no la farem servir.
