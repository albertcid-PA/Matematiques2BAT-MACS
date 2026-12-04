# Variables aleatòries

Molts experiments aleatoris acaben en un nombre, o bé ens interessa associar un nombre a cada resultat: quantes cares surten, quants minuts esperem, quant pesa un paquet. Així podem descriure tot l'experiment amb una taula, un gràfic o una fórmula.

## 1. Què és una variable aleatòria?

!!! abstract "Variable aleatòria"
    Una **variable aleatòria** assigna un nombre a cada resultat d'un experiment aleatori. La representem amb una lletra majúscula, com $X$, i els valors que pot prendre, amb la minúscula, $x$.

Hi ha dos tipus de variables aleatòries:

| Tipus | Valors que pot prendre | Exemples |
|:---|:---|:---|
| **Discreta** | Valors aïllats, que es poden escriure en una llista | Nombre de fills, de trucades en una hora, de respostes encertades |
| **Contínua** | Qualsevol valor d'un interval | Alçada, pes, temps d'espera, consum d'aigua |

!!! tip "Comptar o mesurar"
    En general, les variables discretes s'obtenen **comptant** i les contínues, **mesurant**.

!!! note "Defineix sempre la variable"
    Abans de calcular, escriu què compta o què mesura $X$ i, si cal, en quines unitats. Per exemple, $X$: «nombre de cares que surten» o $X$: «temps d'espera, en minuts».

## 2. Funció de probabilitat d'una variable discreta

!!! abstract "Funció de probabilitat"
    La **funció de probabilitat** d'una variable aleatòria discreta $X$ assigna a cada valor $x$ la probabilitat que la variable el prengui:

    $$
    f(x)=P(X=x)
    $$

    Compleix dues condicions:

    - cada probabilitat és entre $0$ i $1$: $0\leq f(x)\leq 1$;
    - la **suma de totes les probabilitats és $1$**.

Normalment la presentem en una taula i la representem amb un diagrama de barres.

!!! example "Tres monedes"
    Llancem tres monedes equilibrades i anomenem $X$: «nombre de cares que surten». Escriu-ne la funció de probabilitat.

    **Resolució**

    Si $C$ és cara i $+$ és creu, hi ha $8$ resultats equiprobables. Els agrupem segons el nombre de cares:

    | Valor de $X$ | Resultats | Probabilitat |
    |:---:|:---|:---:|
    | $0$ | $+{+}+$ | $\frac{1}{8}$ |
    | $1$ | $C{+}+$, $+C+$, $+{+}C$ | $\frac{3}{8}$ |
    | $2$ | $CC+$, $C{+}C$, $+CC$ | $\frac{3}{8}$ |
    | $3$ | $CCC$ | $\frac{1}{8}$ |

    La funció de probabilitat és:

    | $x$ | $0$ | $1$ | $2$ | $3$ |
    |:---|:---:|:---:|:---:|:---:|
    | $f(x)=P(X=x)$ | $0{,}125$ | $0{,}375$ | $0{,}375$ | $0{,}125$ |

    Comprovem que $0{,}125+0{,}375+0{,}375+0{,}125=1$.

## 3. Funció de distribució

!!! abstract "Funció de distribució"
    La **funció de distribució** d'una variable aleatòria $X$ dona la probabilitat acumulada fins a cada valor $x$, aquest inclòs:

    $$
    F(x)=P(X\leq x)
    $$

En una variable discreta, s'obté sumant les probabilitats de tots els valors més petits o iguals que $x$. En l'exemple de les tres monedes:

| $x$ | $0$ | $1$ | $2$ | $3$ |
|:---|:---:|:---:|:---:|:---:|
| $f(x)=P(X=x)$ | $0{,}125$ | $0{,}375$ | $0{,}375$ | $0{,}125$ |
| $F(x)=P(X\leq x)$ | $0{,}125$ | $0{,}5$ | $0{,}875$ | $1$ |

Entre dos valors consecutius, $F$ és constant, perquè no s'hi afegeix cap probabilitat. Per exemple, $F(1{,}5)=P(X\leq 1{,}5)=P(X\leq 1)=0{,}5$. Per això la gràfica té forma d'escala:

$$
F(x)=
\begin{cases}
0 & \text{si } x<0\\
0{,}125 & \text{si } 0\leq x<1\\
0{,}5 & \text{si } 1\leq x<2\\
0{,}875 & \text{si } 2\leq x<3\\
1 & \text{si } x\geq 3
\end{cases}
$$

<figure markdown="span">
  ![Diagrama de barres de la funció de probabilitat i gràfica en forma d'escala de la funció de distribució del nombre de cares en llançar tres monedes](../../img/distribucions/fig_7_1_variable_discreta.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_1_variable_discreta.tex">Figura 7.1.</a></strong> Funció de probabilitat i funció de distribució del nombre de cares en llançar tres monedes.</figcaption>
</figure>

## 4. Càlcul de probabilitats amb una taula

!!! example "Avaries d'un ascensor"
    El nombre d'avaries mensuals d'un ascensor, $X$, té la funció de probabilitat següent:

    | $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
    |:---|:---:|:---:|:---:|:---:|:---:|
    | $P(X=x)$ | $0{,}45$ | $0{,}3$ | $0{,}15$ | $k$ | $0{,}02$ |

    **a)** Calcula el valor de $k$.

    **b)** Quina és la probabilitat que en un mes hi hagi, com a mínim, dues avaries?

    **c)** Quina és la probabilitat que n'hi hagi, com a màxim, tres?

    **d)** Si sabem que hi ha hagut alguna avaria, quina és la probabilitat que només n'hi hagi hagut una?

    **Resolució**

    **a)** La suma de totes les probabilitats és $1$:

    $$
    0{,}45+0{,}3+0{,}15+k+0{,}02=1
    \quad\Longrightarrow\quad
    k=1-0{,}92=0{,}08
    $$

    **b)** Sumem les probabilitats de $2$, $3$ i $4$ avaries:

    $$
    P(X\geq 2)=0{,}15+0{,}08+0{,}02=0{,}25
    $$

    **c)** L'únic valor que no ens interessa és $4$. Fem servir el contrari:

    $$
    P(X\leq 3)=1-P(X=4)=1-0{,}02=0{,}98
    $$

    **d)** És una probabilitat condicionada. «Hi ha hagut alguna avaria» és $X\geq 1$:

    $$
    P(X=1\mid X\geq 1)=\frac{P(X=1)}{P(X\geq 1)}=\frac{0{,}3}{1-0{,}45}=\frac{0{,}3}{0{,}55}\approx 0{,}5455
    $$

!!! warning "En una variable discreta, la igualtat compta"
    $P(X\leq 2)$ i $P(X<2)$ són diferents, perquè la primera inclou $P(X=2)$ i la segona no. En l'exemple, $P(X\leq 2)=0{,}9$ i $P(X<2)=0{,}75$.
