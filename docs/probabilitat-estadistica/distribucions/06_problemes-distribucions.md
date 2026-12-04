# Problemes de distribucions

En aquests problemes, el primer pas és reconèixer quina distribució segueix la variable. Després, el càlcul és el mateix de les pàgines anteriors.

## 1. Quina distribució convé fer servir?

| Què diu l'enunciat | Distribució |
|:---|:---|
| Una taula amb els valors de la variable i les seves probabilitats | Variable discreta: suma les probabilitats que calguin |
| Es compten èxits en $n$ intents independents, amb una probabilitat $p$ coneguda | Binomial, $B(n,p)$ |
| Es compten èxits, $n$ és gran i s'haurien de sumar moltes probabilitats | Binomial aproximada per la normal, si es compleixen les condicions |
| Es mesura una quantitat que «segueix una distribució normal», amb $\mu$ i $\sigma$ | Normal, $N(\mu,\sigma)$: tipifica |

!!! tip "Procediment"
    1. **Defineix la variable**: què compta o què mesura.
    2. **Escriu la distribució** amb els seus paràmetres i justifica-la.
    3. **Escriu la probabilitat** que et demanen i comprova si els extrems hi entren.
    4. **Calcula** amb la fórmula, la taula o l'aproximació.
    5. **Respon amb una frase** i comprova que el resultat és raonable.

## 2. Normal i binomial en el mateix problema

Alguns problemes tenen dues parts: amb la normal es calcula la probabilitat que passi una cosa en **un** cas i, després, aquesta probabilitat és la $p$ d'una binomial que compta en **quants** casos passa.

!!! example "Espera en un servei telefònic"
    El temps d'espera per ser atès en un servei telefònic segueix una distribució normal de mitjana $6$ minuts i desviació típica $2$ minuts. Els temps d'espera de trucades diferents són independents.

    **a)** Quina és la probabilitat que una trucada esperi més de $9$ minuts?

    **b)** Fem $5$ trucades. Quina és la probabilitat que almenys una esperi més de $9$ minuts?

    **c)** Un dia es reben $500$ trucades. Quantes esperem que hagin d'esperar més de $9$ minuts?

    **d)** Quina és la probabilitat que, de les $500$, n'hi hagi més de $40$ que esperin més de $9$ minuts?

    **Resolució**

    **a)** Anomenem $X$: «temps d'espera d'una trucada, en minuts». Sabem que $X\sim N(6,2)$:

    $$
    P(X>9)=P\left(Z>\frac{9-6}{2}\right)=P(Z>1{,}5)=1-0{,}9332=0{,}0668
    $$

    **b)** Ara comptem trucades. Anomenem $Y$: «nombre de trucades, entre les $5$, que esperen més de $9$ minuts». La probabilitat d'èxit és la de l'apartat anterior, de manera que $Y\sim B(5;\,0{,}0668)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}9332^5\approx 1-0{,}7077=0{,}2923
    $$

    **c)** Si $W$ és el nombre de trucades, entre les $500$, que esperen més de $9$ minuts, $W\sim B(500;\,0{,}0668)$. La mitjana és

    $$
    \mu=500\cdot 0{,}0668=33{,}4
    $$

    Esperem que siguin unes $33$ trucades.

    **d)** Com que $500\geq 30$, $500\cdot 0{,}0668=33{,}4\geq 5$ i $500\cdot 0{,}9332=466{,}6\geq 5$, podem aproximar $W$ per una normal amb

    $$
    \sigma=\sqrt{500\cdot 0{,}0668\cdot 0{,}9332}\approx 5{,}583
    $$

    «Més de $40$» no inclou el $40$. Per tant, l'àrea comença a $40{,}5$:

    $$
    \begin{aligned}
    P(W>40)&\approx P(W'\geq 40{,}5)=P\left(Z\geq\frac{40{,}5-33{,}4}{5{,}583}\right)\\
    &\approx P(Z\geq 1{,}27)=1-0{,}8980=0{,}1020
    \end{aligned}
    $$

## 3. Una decisió amb la binomial

!!! example "Reserves d'un restaurant"
    Un restaurant té $57$ taules, però accepta $60$ reserves perquè sap per experiència que el $8\,\%$ de les reserves no es presenta. Suposem que les reserves són independents.

    **a)** Quina és la probabilitat que faltin taules?

    **b)** Podríem haver aproximat aquesta probabilitat amb la normal?

    **Resolució**

    **a)** Anomenem $X$: «nombre de reserves que no es presenten». Sabem que $X\sim B(60;\,0{,}08)$.

    Amb $60$ reserves i $57$ taules, han de fallar, com a mínim, $3$ reserves perquè hi hagi lloc per a tothom. Faltaran taules si en fallen $0$, $1$ o $2$:

    $$
    \begin{aligned}
    P(X\leq 2)&=P(X=0)+P(X=1)+P(X=2)\\
    &=0{,}92^{60}+60\cdot 0{,}08\cdot 0{,}92^{59}+1770\cdot 0{,}08^2\cdot 0{,}92^{58}\\
    &\approx 0{,}0067+0{,}0351+0{,}0899=0{,}1317
    \end{aligned}
    $$

    La probabilitat que faltin taules és, aproximadament, del $13{,}17\,\%$.

    **b)** No és recomanable, perquè $n\,p=60\cdot 0{,}08=4{,}8<5$ i no es compleixen totes les condicions. Tampoc no calia: encara que $n$ sigui gran, només hem hagut de sumar tres probabilitats.

!!! warning "Errors habituals"
    - Aplicar la binomial quan els intents no són independents o la probabilitat canvia.
    - Confondre «més de $3$» ($X\geq 4$) amb «almenys $3$» ($X\geq 3$) en una variable discreta.
    - Dividir entre $\sigma^2$, en lloc de $\sigma$, en tipificar.
    - Llegir la taula com si donés àrees a la dreta.
    - Aproximar una binomial per una normal sense comprovar les condicions.
