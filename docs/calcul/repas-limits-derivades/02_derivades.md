# Repàs de derivades

En aquest apartat recordarem les derivades de les funcions elementals i les regles que permeten derivar operacions i composicions de funcions. Cada regla va seguida dels exemples treballats a classe.

## 1. Definició de derivada

!!! abstract "Definició: derivada en un punt"
    La **taxa de variació mitjana** d'una funció $f$ entre $x=a$ i $x=a+h$ és

    $$
    \frac{f(a+h)-f(a)}{h}.
    $$

    Quan fem que $h$ s'apropi a zero, si el límit existeix, anomenem **derivada de $f$ en el punt $a$** el valor

    $$
    \boxed{f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}}.
    $$

    La derivada $f'(a)$ representa la **taxa de variació instantània** de la funció en $a$ i coincideix amb el pendent de la recta tangent a la gràfica en aquest punt.

Geomètricament, la taxa de variació mitjana és el pendent de la recta secant que passa pels punts $A=(a,f(a))$ i $B=(a+h,f(a+h))$. Quan $h$ s'apropa a zero, el punt $B$ s'apropa a $A$ i la recta secant s'apropa a la recta tangent.

<figure markdown="span">
  ![Interpretació geomètrica de la derivada mitjançant una recta secant que s'apropa a la tangent](../../img/calcul/fig_1_11_definicio_derivada.svg?v=6){ width="720" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_1_11_definicio_derivada.tex">Figura 1.11.</a></strong> Definició de derivada.</figcaption>
</figure>

### Interpretació de la derivada en un context

Quan una funció descriu una magnitud real, com un nombre de persones, un benefici o una temperatura, la derivada indica com de pressa canvia aquesta magnitud.

!!! abstract "Definició: ritme de variació"
    Si una magnitud $f(t)$ depèn d'una variable $t$, la derivada $f'(a)$ indica **a quin ritme varia $f$ en l'instant $t=a$**: quant augmenta o disminueix $f$ per cada unitat de $t$ en aquell moment.

    - Les unitats de $f'(a)$ són les **unitats de $f$ per unitat de $t$**: persones per hora, euros per unitat produïda, graus per minut...
    - Si $f'(a)>0$, la magnitud **augmenta** a un ritme de $f'(a)$ unitats per unitat de $t$.
    - Si $f'(a)<0$, la magnitud **disminueix** a un ritme de $|f'(a)|$ unitats per unitat de $t$.
    - Si $f'(a)=0$, en aquell instant la magnitud ni augmenta ni disminueix.

    Les preguntes «a quin ritme augmenta...», «amb quina rapidesa disminueix...» o «a quina velocitat creix...» en un instant concret es responen calculant $f'(a)$.

!!! warning "Errors habituals"
    - No confonguis $f(a)$, que indica **quant val** la magnitud en l'instant $a$, amb $f'(a)$, que indica **com de pressa canvia** en aquest instant.
    - Escriu sempre les unitats i tingues en compte l'escala de la funció. Si $f$ s'expressa en milers de persones, $f'(a)=6$ vol dir que augmenta a un ritme de $6\,000$ persones per unitat de temps.
    - El ritme en un instant no és la taxa de variació mitjana, que mesura el canvi mitjà entre dos instants.

!!! example "Exemple"
    El nombre d'usuaris connectats a una plataforma de vídeo, en milers, $t$ hores després de les $16$ h, ve donat per

    $$
    U(t)=-t^2+8t+2,\qquad 0\leq t\leq8.
    $$

    Volem saber quants usuaris hi ha i a quin ritme varia el nombre d'usuaris a les $17$ h ($t=1$) i a les $22$ h ($t=6$).

    Calculem la derivada:

    $$
    U'(t)=-2t+8.
    $$

    **A les $17$ h.**

    $$
    U(1)=-1+8+2=9,\qquad U'(1)=-2+8=6.
    $$

    Hi ha $9\,000$ usuaris connectats i el nombre d'usuaris **augmenta** a un ritme de $6\,000$ usuaris per hora.

    **A les $22$ h.**

    $$
    U(6)=-36+48+2=14,\qquad U'(6)=-12+8=-4.
    $$

    Hi ha $14\,000$ usuaris connectats i el nombre d'usuaris **disminueix** a un ritme de $4\,000$ usuaris per hora.

    **Comparació amb la taxa de variació mitjana.** Entre $t=1$ i $t=6$,

    $$
    \frac{U(6)-U(1)}{6-1}=\frac{14-9}{5}=1.
    $$

    De mitjana, entre les $17$ h i les $22$ h el nombre d'usuaris augmenta $1\,000$ usuaris per hora, tot i que a les $22$ h ja disminueix. La taxa de variació mitjana resumeix un interval; la derivada descriu un instant.

## 2. Derivades de funcions elementals

### Funció constant

!!! abstract "Definició: funció constant"
    Si $f(x)=k$, on $k$ és una constant, aleshores

    $$
    f'(x)=0.
    $$

!!! example "Exemple"
    Si $f(x)=5$, aleshores

    $$
    f'(x)=0.
    $$

### Funció potència

!!! abstract "Definició: funció potència"
    Si $f(x)=x^n$, aleshores

    $$
    f'(x)=nx^{n-1}.
    $$

!!! example "Exemples"
    **Potència amb exponent natural**

    $$
    f(x)=x^5 \quad\longrightarrow\quad f'(x)=5x^4.
    $$

    **Potència amb exponent enter negatiu**

    $$
    f(x)=\frac{1}{x^5}=x^{-5}
    \quad\longrightarrow\quad
    f'(x)=-5x^{-6}=-\frac{5}{x^6}.
    $$

    **Potència amb exponent fraccionari**

    $$
    f(x)=\sqrt{x^3}=x^{\frac32}
    \quad\longrightarrow\quad
    f'(x)=\frac32x^{\frac12}
    =\frac32\sqrt{x}
    =\frac{3\sqrt{x}}{2}.
    $$

### Funció exponencial

!!! abstract "Definició: funció exponencial"
    Si $f(x)=a^x$, aleshores

    $$
    f'(x)=\ln(a)\,a^x.
    $$

!!! example "Exemples"
    $$
    f(x)=5^x
    \quad\longrightarrow\quad
    f'(x)=\ln(5)\,5^x.
    $$

    En el cas particular de la funció exponencial de base $e$,

    $$
    f(x)=e^x
    \quad\longrightarrow\quad
    f'(x)=\ln(e)\,e^x=1\cdot e^x=e^x.
    $$

### Funció logarítmica

!!! abstract "Definició: funció logarítmica"
    Si $f(x)=\log_a(x)$, aleshores

    $$
    f'(x)=\frac{1}{\ln(a)}\cdot\frac{1}{x}.
    $$

!!! example "Exemples"
    $$
    f(x)=\log_3(x)
    \quad\longrightarrow\quad
    f'(x)=\frac{1}{\ln(3)}\cdot\frac{1}{x}.
    $$

    En el cas particular del logaritme neperià,

    $$
    f(x)=\ln(x)
    \quad\longrightarrow\quad
    f'(x)=\frac{1}{x}.
    $$

## 3. Derivades d'operacions entre funcions

### Suma i resta

!!! abstract "Regla de derivació: suma i resta"
    Si $h(x)=u(x)\pm v(x)$, aleshores

    $$
    h'(x)=u'(x)\pm v'(x).
    $$

!!! example "Exemple"
    Calculem la derivada de

    $$
    f(x)=x^4+\ln(x).
    $$

    Apliquem la regla de la suma:

    $$
    f'(x)=(x^4)'+(\ln x)'=4x^3+\frac{1}{x}.
    $$

### Multiplicació per una constant

!!! abstract "Regla de derivació: multiplicació per una constant"
    Si $h(x)=k\,u(x)$, aleshores

    $$
    h'(x)=k\,u'(x).
    $$

!!! example "Exemple"
    Calculem la derivada de

    $$
    f(x)=6x^4.
    $$

    La constant es manté i derivem la potència:

    $$
    f'(x)=6(x^4)'=6\cdot4x^3=24x^3.
    $$

### Producte

!!! abstract "Regla de derivació: producte"
    Si $h(x)=u(x)v(x)$, aleshores

    $$
    h'(x)=u'(x)v(x)+u(x)v'(x).
    $$

!!! example "Exemple"
    Calculem la derivada de

    $$
    f(x)=x^3 4^x.
    $$

    Apliquem la regla del producte:

    $$
    \begin{aligned}
    f'(x)
      &=(x^3)'4^x+x^3(4^x)'\\
      &=3x^2 4^x+x^3\ln(4)4^x\\
      &=3x^2 4^x+\ln(4)x^3 4^x.
    \end{aligned}
    $$

    !!! note
        Ens agrada sempre posar les constants al davant.

### Divisió

!!! abstract "Regla de derivació: divisió"
    Si

    $$
    h(x)=\frac{u(x)}{v(x)},
    $$

    aleshores

    $$
    h'(x)=\frac{u'(x)v(x)-u(x)v'(x)}{v^2(x)}.
    $$

!!! example "Exemple"
    Calculem la derivada de

    $$
    f(x)=\frac{x^3}{4^x}.
    $$

    Apliquem la regla de la divisió:

    $$
    \begin{aligned}
    f'(x)
      &=\frac{(x^3)'4^x-x^3(4^x)'}{(4^x)^2}\\
      &=\frac{3x^2 4^x-x^3\ln(4)4^x}{(4^x)^2}.
    \end{aligned}
    $$

    Ens agrada sempre posar les constants al davant i deixar l'expressió tan simplificada com sigui possible:

    $$
    \begin{aligned}
    f'(x)
      &=\frac{3x^2 4^x-\ln(4)x^3 4^x}{4^{2x}}\\
      &=\frac{3x^2 4^x}{4^{2x}}-\frac{\ln(4)x^3 4^x}{4^{2x}}\\
      &=\frac{3x^2}{4^x}-\frac{\ln(4)x^3}{4^x}.
    \end{aligned}
    $$

## 4. Composició: regla de la cadena

!!! abstract "Regla de derivació: composició"
    Si $h(x)=u(v(x))$, aleshores

    $$
    h'(x)=u'(v(x))v'(x).
    $$

    També podem escriure la composició com $u(v(x))=(u\circ v)(x)$.

!!! example "Exemple 1"
    Calculem la derivada de

    $$
    h(x)=2^{x^2+3}.
    $$

    Prenem

    $$
    u(x)=2^x \quad\longrightarrow\quad u'(x)=\ln(2)2^x
    $$

    i

    $$
    v(x)=x^2+3 \quad\longrightarrow\quad v'(x)=2x.
    $$

    Apliquem la regla de la cadena:

    $$
    \begin{aligned}
    h'(x)
      &=\ln(2)2^{x^2+3}(x^2+3)'\\
      &=\ln(2)2^{x^2+3}\cdot2x.
    \end{aligned}
    $$

!!! example "Exemple 2"
    Calculem la derivada de

    $$
    h(x)=\ln\sqrt{4x^2+1}.
    $$

    Per calcular $h(x)$ a partir de $x$ fem tres operacions, l'una dins de l'altra:

    $$
    x
    \;\longrightarrow\;
    4x^2+1
    \;\longrightarrow\;
    \sqrt{4x^2+1}
    \;\longrightarrow\;
    \ln\sqrt{4x^2+1}.
    $$

    Per tant, haurem d'aplicar la regla de la cadena dues vegades. Comencem per la funció de fora, el logaritme. Prenem

    $$
    u(x)=\ln(x) \quad\longrightarrow\quad u'(x)=\frac{1}{x}
    $$

    i

    $$
    v(x)=\sqrt{4x^2+1},
    $$

    de manera que $h(x)=u(v(x))$. Apliquem la regla de la cadena:

    $$
    \begin{aligned}
    h'(x)
      &=u'(v(x))\,v'(x)\\
      &=\frac{1}{\sqrt{4x^2+1}}\left(\sqrt{4x^2+1}\right)'.
    \end{aligned}
    $$

    Ara cal derivar $v(x)=\sqrt{4x^2+1}$, que també és una composició: l'arrel quadrada d'un polinomi. Com que $\sqrt{x}=x^{\frac12}$, la derivada de l'arrel és

    $$
    \left(\sqrt{x}\right)'=\frac12x^{-\frac12}=\frac{1}{2\sqrt{x}}.
    $$

    Hi tornem a aplicar la regla de la cadena: derivem l'arrel sense canviar-ne l'interior i multipliquem per la derivada de l'interior:

    $$
    \begin{aligned}
    \left(\sqrt{4x^2+1}\right)'
      &=\frac{1}{2\sqrt{4x^2+1}}\,(4x^2+1)'\\
      &=\frac{1}{2\sqrt{4x^2+1}}\cdot8x\\
      &=\frac{4x}{\sqrt{4x^2+1}}.
    \end{aligned}
    $$

    Substituïm aquest resultat a $h'(x)$ i simplifiquem, tenint en compte que el quadrat d'una arrel quadrada és el radicand:

    $$
    \begin{aligned}
    h'(x)
      &=\frac{1}{\sqrt{4x^2+1}}\cdot\frac{4x}{\sqrt{4x^2+1}}\\
      &=\frac{4x}{\left(\sqrt{4x^2+1}\right)^2}\\
      &=\frac{4x}{4x^2+1}.
    \end{aligned}
    $$

    !!! tip "Diverses composicions"
        Quan hi ha diverses composicions, derivem de fora cap a dins. Cada operació aporta un factor, en què l'interior es manté igual:

        $$
        h'(x)=
        \underbrace{\frac{1}{\sqrt{4x^2+1}}}_{\text{logaritme}}
        \cdot
        \underbrace{\frac{1}{2\sqrt{4x^2+1}}}_{\text{arrel}}
        \cdot
        \underbrace{8x}_{\text{polinomi}}.
        $$
