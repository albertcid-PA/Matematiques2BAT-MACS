# Aproximació de la binomial per la normal

Quan el nombre d'intents és gran, la fórmula de la binomial obliga a sumar moltes probabilitats. En aquests casos, podem substituir la binomial per una normal amb la mateixa mitjana i la mateixa desviació típica.

## 1. Quan es pot aproximar?

Si representem una binomial amb molts intents, el diagrama de barres s'assembla molt a una campana de Gauss.

<figure markdown="span">
  ![Diagrama de barres d'una binomial amb quaranta intents i probabilitat d'èxit 0,4, amb la campana de la normal corresponent dibuixada a sobre](../../img/distribucions/fig_7_10_aproximacio_binomial.svg?v=2){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_10_aproximacio_binomial.tex">Figura 7.10.</a></strong> La binomial $B(40;\,0{,}4)$ i la normal de la mateixa mitjana i desviació típica.</figcaption>
</figure>

!!! abstract "Teorema de De Moivre-Laplace"
    Si $X\sim B(n,p)$ i es compleixen les tres condicions

    $$
    n\geq 30
    \qquad
    n\,p\geq 5
    \qquad
    n\,q\geq 5
    $$

    podem aproximar $X$ per una variable normal $X'$ amb la mateixa mitjana i la mateixa desviació típica:

    $$
    X'\sim N\left(n\,p,\sqrt{n\,p\,q}\right)
    $$

!!! warning "Comprova les tres condicions"
    Que $n$ sigui gran no és suficient. Amb $n=100$ i $p=0{,}02$, tenim $n\,p=2<5$: la majoria de les probabilitats es concentren a prop del $0$, la distribució no és simètrica i l'aproximació no és bona.

## 2. Correcció de continuïtat

La binomial és discreta i la normal, contínua. En una normal, la probabilitat d'un sol valor és $0$; per això, a cada valor enter $x$ li fem correspondre l'interval que va de $x-0{,}5$ a $x+0{,}5$.

<figure markdown="span">
  ![Barres d'amplada 1 centrades en els enters del 13 al 19, amb les que van fins al 18 pintades i la campana a sobre; l'àrea pintada acaba en 18,5](../../img/distribucions/fig_7_11_correccio_continuitat.svg?v=2){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_11_correccio_continuitat.tex">Figura 7.11.</a></strong> Per incloure tota la barra del $18$, l'àrea de la normal ha d'arribar fins a $18{,}5$.</figcaption>
</figure>

!!! abstract "Correcció de continuïtat"
    Si $X$ és la binomial, $X'$ és la normal que l'aproxima i $a$ i $b$ són enters:

    | Binomial | Normal |
    |:---|:---|
    | $P(X=a)$ | $P(a-0{,}5\leq X'\leq a+0{,}5)$ |
    | $P(X\leq a)$ | $P(X'\leq a+0{,}5)$ |
    | $P(X<a)$ | $P(X'\leq a-0{,}5)$ |
    | $P(X\geq a)$ | $P(X'\geq a-0{,}5)$ |
    | $P(X>a)$ | $P(X'\geq a+0{,}5)$ |
    | $P(a\leq X\leq b)$ | $P(a-0{,}5\leq X'\leq b+0{,}5)$ |

!!! tip "No cal memoritzar la taula"
    Pensa quins valors enters hi has d'incloure. Si el valor $a$ **hi entra**, agafa tota la seva barra, mitja unitat més enllà; si **no hi entra**, deixa-la fora sencera.

## 3. Càlcul amb l'aproximació

!!! example "Usuaris d'una biblioteca"
    El $40\,\%$ dels usuaris d'una xarxa de biblioteques té menys de $30$ anys. Triem $150$ usuaris a l'atzar. Calcula la probabilitat que tinguin menys de $30$ anys:

    **a)** com a màxim $66$ usuaris;

    **b)** entre $55$ i $70$ usuaris, tots dos inclosos.

    **Resolució**

    Anomenem $X$: «nombre d'usuaris, entre els $150$, que tenen menys de $30$ anys». Sabem que $X\sim B(150;\,0{,}4)$.

    Comprovem si la podem aproximar:

    $$
    n=150\geq 30
    \qquad
    n\,p=150\cdot 0{,}4=60\geq 5
    \qquad
    n\,q=150\cdot 0{,}6=90\geq 5
    $$

    Es compleixen les tres condicions. Calculem els paràmetres de la normal:

    $$
    \mu=n\,p=60
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}=\sqrt{150\cdot 0{,}4\cdot 0{,}6}=\sqrt{36}=6
    $$

    Per tant, aproximem $X$ per $X'\sim N(60,6)$.

    **a)** El $66$ hi entra. Apliquem la correcció i tipifiquem:

    $$
    P(X\leq 66)\approx P(X'\leq 66{,}5)=P\left(Z\leq\frac{66{,}5-60}{6}\right)\approx P(Z\leq 1{,}08)=0{,}8599
    $$

    **b)** El $55$ i el $70$ també hi entren:

    $$
    \begin{aligned}
    P(55\leq X\leq 70)&\approx P(54{,}5\leq X'\leq 70{,}5)\\
    &=P\left(\frac{54{,}5-60}{6}\leq Z\leq\frac{70{,}5-60}{6}\right)\\
    &\approx P(-0{,}92\leq Z\leq 1{,}75)\\
    &=P(Z\leq 1{,}75)-\big(1-P(Z\leq 0{,}92)\big)\\
    &=0{,}9599-(1-0{,}8212)=0{,}7811
    \end{aligned}
    $$

## 4. Amb correcció o sense?

Alguns enunciats demanen explícitament que l'aproximació es faci **sense la correcció de continuïtat**, com el de la PAU ordinària de 2026. Aleshores tipifiquem directament els valors de la binomial. En l'apartat **a)** de l'exemple:

$$
P(X\leq 66)\approx P(X'\leq 66)=P\left(Z\leq\frac{66-60}{6}\right)=P(Z\leq 1)=0{,}8413
$$

Comparem els resultats amb els valors de la binomial, obtinguts amb l'ordinador:

| Probabilitat | Binomial | Normal amb correcció | Normal sense correcció |
|:---|:---:|:---:|:---:|
| $P(X\leq 66)$ | $0{,}8605$ | $0{,}8599$ | $0{,}8413$ |
| $P(55\leq X\leq 70)$ | $0{,}7792$ | $0{,}7811$ | $0{,}7492$ |

Amb la correcció, el resultat s'acosta més al valor de la binomial. Si l'enunciat no diu el contrari, aplica-la.

!!! warning "Un sol valor"
    Per aproximar $P(X=60)$ la correcció és imprescindible: sense, obtindríem $P(X'=60)=0$.
