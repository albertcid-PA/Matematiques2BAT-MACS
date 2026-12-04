# Distribució normal

La distribució normal és el model més habitual per a les variables contínues. Descriu de manera aproximada moltes mesures: l'alçada d'una població, el pes d'un producte envasat o els errors d'un aparell de mesura.

## 1. Probabilitat en una variable contínua

Una variable contínua pot prendre infinits valors. Per això no en podem fer una llista amb la probabilitat de cada valor: calculem la probabilitat que la variable sigui **dins d'un interval**.

!!! abstract "Funció de densitat"
    La **funció de densitat** d'una variable aleatòria contínua $X$ és una funció $f(x)\geq 0$ que compleix:

    - l'àrea total entre la corba i l'eix horitzontal és $1$;
    - la probabilitat que $X$ sigui entre $a$ i $b$ és l'**àrea sota la corba** entre $a$ i $b$.

<figure markdown="span">
  ![Corba de densitat amb l'àrea entre a i b pintada](../../img/distribucions/fig_7_4_area_densitat.svg?v=1){ width="460" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_4_area_densitat.tex">Figura 7.4.</a></strong> En una variable contínua, la probabilitat és una àrea.</figcaption>
</figure>

Sobre un sol valor no hi ha àrea. Per tant, $P(X=a)=0$ i no importa si incloem els extrems de l'interval:

$$
P(a\leq X\leq b)=P(a<X<b)
\qquad\qquad
P(X\leq a)=P(X<a)
$$

!!! warning "Discreta i contínua no funcionen igual"
    En una variable discreta, com una binomial, $P(X\leq 5)$ i $P(X<5)$ són diferents. En una de contínua, com una normal, són iguals.

## 2. Distribució normal

!!! abstract "Distribució normal"
    Escrivim $X\sim N(\mu,\sigma)$ quan $X$ segueix una **distribució normal** de mitjana $\mu$ i desviació típica $\sigma$. La seva funció de densitat és l'anomenada **campana de Gauss**:

    - és simètrica respecte de $x=\mu$, on té el màxim;
    - la mitjana, la mediana i la moda coincideixen;
    - l'eix horitzontal n'és una asímptota;
    - l'àrea total és $1$ i a cada costat de la mitjana n'hi ha $0{,}5$.

Els dos paràmetres determinen la campana: $\mu$ n'indica la **posició** i $\sigma$, l'**amplada**. Si $\sigma$ és més gran, els valors estan més dispersos i la corba és més ampla i més baixa, perquè l'àrea total continua sent $1$.

<figure markdown="span">
  ![Dos gràfics: tres campanes amb la mateixa desviació típica i mitjanes diferents, i tres campanes amb la mateixa mitjana i desviacions típiques diferents](../../img/distribucions/fig_7_5_parametres_normal.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_5_parametres_normal.tex">Figura 7.5.</a></strong> Efecte de la mitjana i de la desviació típica en la distribució normal.</figcaption>
</figure>

!!! warning "El segon paràmetre és la desviació típica"
    En aquests apunts, a $N(\mu,\sigma)$ el segon nombre és la desviació típica. Si l'enunciat dona la variància $\sigma^2$, n'has de fer l'arrel quadrada.

!!! note "Com es reparteixen els valors"
    En qualsevol distribució normal, aproximadament el $68\,\%$ dels valors és a menys d'una desviació típica de la mitjana; el $95\,\%$, a menys de dues, i el $99{,}7\,\%$, a menys de tres. Aquests percentatges ajuden a comprovar si un resultat és raonable.

## 3. Distribució normal estàndard i taula

La distribució normal de mitjana $0$ i desviació típica $1$ s'anomena **normal estàndard** i la seva variable s'escriu $Z$:

$$
Z\sim N(0,1)
$$

Les àrees sota aquesta corba estan calculades en una [taula](07_taula-normal.md). Per a cada valor $z\geq 0$, la taula dona $P(Z\leq z)$, és a dir, l'àrea que hi ha **a l'esquerra** de $z$.

!!! example "Com es llegeix la taula"
    Busquem $P(Z\leq 1{,}47)$:

    1. Separem $1{,}47$ en $1{,}4$ i $0{,}07$.
    2. Busquem la **fila** de $1{,}4$, amb les unitats i les dècimes.
    3. Busquem la **columna** de $0{,}07$, amb les centèsimes.
    4. La probabilitat és a la intersecció: $P(Z\leq 1{,}47)=0{,}9292$.

    <figure markdown="span">
      ![Fragment de la taula de la normal amb la fila 1,4 i la columna 0,07 destacades, i campana amb l'àrea a l'esquerra d'1,47 pintada](../../img/distribucions/fig_7_6_lectura_taula.svg?v=1){ width="680" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_6_lectura_taula.tex">Figura 7.6.</a></strong> Lectura de $P(Z\leq 1{,}47)$ a la taula.</figcaption>
    </figure>

## 4. Altres àrees

La taula només dona àrees a l'esquerra de valors positius. Les altres es dedueixen de dues idees: l'àrea total és $1$ i la corba és simètrica respecte del $0$.

<figure markdown="span">
  ![Tres igualtats entre àrees de la campana: a la dreta d'un valor positiu, a la dreta d'un valor negatiu i a l'esquerra d'un valor negatiu](../../img/distribucions/fig_7_7_casos_normal.svg?v=1){ width="620" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_7_casos_normal.tex">Figura 7.7.</a></strong> Àrees que no es llegeixen directament a la taula.</figcaption>
</figure>

!!! abstract "Casos possibles"
    Si $z\geq 0$:

    | Àrea | Com es calcula |
    |:---|:---|
    | A l'esquerra d'un valor positiu | $P(Z\leq z)$: directament a la taula |
    | A la dreta d'un valor positiu | $P(Z\geq z)=1-P(Z\leq z)$ |
    | A la dreta d'un valor negatiu | $P(Z\geq -z)=P(Z\leq z)$ |
    | A l'esquerra d'un valor negatiu | $P(Z\leq -z)=1-P(Z\leq z)$ |
    | Entre dos valors qualssevol | $P(z_1\leq Z\leq z_2)=P(Z\leq z_2)-P(Z\leq z_1)$ |

!!! example "Càlcul de probabilitats amb la normal estàndard"
    Calcula:

    **a)** $P(Z\geq 0{,}62)$

    **b)** $P(Z\geq -1{,}3)$

    **c)** $P(Z\leq -0{,}85)$

    **d)** $P(-0{,}5\leq Z\leq 1{,}8)$

    **Resolució**

    **a)** És l'àrea a la dreta d'un valor positiu:

    $$
    P(Z\geq 0{,}62)=1-P(Z\leq 0{,}62)=1-0{,}7324=0{,}2676
    $$

    **b)** És l'àrea a la dreta d'un valor negatiu. Per simetria,

    $$
    P(Z\geq -1{,}3)=P(Z\leq 1{,}3)=0{,}9032
    $$

    **c)** És l'àrea a l'esquerra d'un valor negatiu:

    $$
    P(Z\leq -0{,}85)=1-P(Z\leq 0{,}85)=1-0{,}8023=0{,}1977
    $$

    **d)** A l'àrea que hi ha fins a $1{,}8$ li restem la que hi ha fins a $-0{,}5$:

    $$
    \begin{aligned}
    P(-0{,}5\leq Z\leq 1{,}8)&=P(Z\leq 1{,}8)-P(Z\leq -0{,}5)\\
    &=P(Z\leq 1{,}8)-\big(1-P(Z\leq 0{,}5)\big)\\
    &=0{,}9641-(1-0{,}6915)=0{,}6556
    \end{aligned}
    $$

!!! tip "Dibuixa sempre la campana"
    Marca-hi el valor i pinta l'àrea. Si ocupa més de la meitat de la campana, la probabilitat ha de ser més gran que $0{,}5$; si n'ocupa menys, més petita. Així detectaràs de seguida si has oblidat restar d'$1$.

## 5. De la probabilitat al valor de $z$

A vegades coneixem la probabilitat i volem trobar $z$. Llegim la taula al revés: busquem la probabilitat **a l'interior** i mirem a quina fila i a quina columna correspon. Si no hi surt exactament, prenem el valor més proper.

!!! example "Lectura inversa de la taula"
    Troba el valor de $z$ en cada cas:

    **a)** $P(Z\leq z)=0{,}9$

    **b)** $P(Z\geq z)=0{,}25$

    **c)** $P(Z\leq z)=0{,}2$

    **Resolució**

    **a)** El valor més proper a $0{,}9$ és $0{,}8997$, a la fila $1{,}2$ i la columna $0{,}08$. Per tant, $z\approx 1{,}28$.

    **b)** La taula dona àrees a l'esquerra. Passem al contrari:

    $$
    P(Z\leq z)=1-0{,}25=0{,}75
    $$

    El valor més proper és $0{,}7486$. Per tant, $z\approx 0{,}67$.

    **c)** L'àrea a l'esquerra és més petita que $0{,}5$, de manera que $z$ és **negatiu**. Per simetria,

    $$
    P(Z\leq -z)=1-0{,}2=0{,}8
    $$

    El valor més proper és $0{,}7995$. Per tant, $-z\approx 0{,}84$ i $z\approx -0{,}84$.
