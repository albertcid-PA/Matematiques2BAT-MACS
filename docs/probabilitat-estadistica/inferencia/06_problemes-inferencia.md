# Problemes d'inferència

En aquests problemes, la dificultat principal no és el càlcul, sinó reconèixer què es demana i interpretar bé el resultat.

## 1. Quina fórmula convé fer servir?

| Què es demana | Dades | Expressió |
|:---|:---|:---:|
| Probabilitat d'**un** valor de la variable | $\mu$ i $\sigma$ | $N(\mu,\sigma)$ |
| Probabilitat de la **mitjana** d'una mostra | $\mu$, $\sigma$ i $n$ | $N\left(\mu,\frac{\sigma}{\sqrt{n}}\right)$ |
| Interval per a la mitjana, $\sigma$ coneguda | $\bar{x}$ (o les dades), $\sigma$ i $n$ | $\bar{x}\pm z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}$ |
| Interval per a la mitjana, $\sigma$ desconeguda i mostra gran | $\bar{x}$, $s$ i $n$ | $\bar{x}\pm z_{\alpha/2}\,\frac{s}{\sqrt{n}}$ |
| Interval per a la proporció, mostra gran | $x$ i $n$ | $\hat{p}\pm z_{\alpha/2}\,\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}$ |
| Mida de la mostra | L'error màxim $E$ | Aïllem $n$ de la fórmula de l'error |

!!! tip "Procediment"
    1. **Decideix què estimes**: una mitjana o una proporció.
    2. **Escriu les dades** amb la seva lletra. Distingeix $\sigma$, de la població, de $s$, de la mostra.
    3. **Busca el valor crític** corresponent al nivell de confiança.
    4. **Calcula** l'interval o la mida de la mostra.
    5. **Respon amb una frase** que parli de la població i inclogui el nivell de confiança.

## 2. Una enquesta electoral

!!! example "Té la majoria?"
    En una enquesta a $1000$ votants triats a l'atzar, $520$ diuen que votaran a favor d'una proposta en un referèndum.

    **a)** Troba un interval de confiança del $95\,\%$ per a la proporció de vots a favor.

    **b)** Podem afirmar que la proposta s'aprovarà?

    **c)** Si el resultat de la mostra hagués estat el mateix, quantes persones hauríem d'haver enquestat perquè l'error màxim fos de $0{,}015$?

    **Resolució**

    **a)** La proporció de la mostra és $\hat{p}=\frac{520}{1000}=0{,}52$. Calculem l'error màxim:

    $$
    E=1{,}96\sqrt{\frac{0{,}52\cdot 0{,}48}{1000}}\approx 1{,}96\cdot 0{,}01580\approx 0{,}0310
    $$

    $$
    [0{,}52-0{,}0310;\,0{,}52+0{,}0310]=[0{,}4890;\,0{,}5510]
    $$

    Amb un nivell de confiança del $95\,\%$, la proporció de vots a favor és entre el $48{,}90\,\%$ i el $55{,}10\,\%$.

    **b)** **No.** L'interval conté valors més petits que $0{,}5$ i valors més grans. Encara que a la mostra hi hagi majoria a favor, les dades també són compatibles amb un resultat contrari.

    **c)** Aïllem $n$ amb $E=0{,}015$:

    $$
    n=\frac{1{,}96^2\cdot 0{,}52\cdot 0{,}48}{0{,}015^2}\approx 4261{,}6
    $$

    Caldria haver enquestat, com a mínim, $4262$ persones.

## 3. De l'interval a les dades

A vegades coneixem l'interval i hem de recuperar les dades amb què s'ha calculat. Només cal recordar que l'estimació puntual és al **centre** i que l'error és la **meitat de l'amplada**.

!!! example "Durada d'unes espelmes"
    La durada d'unes espelmes segueix una distribució normal de desviació típica $10$ hores. Amb una mostra aleatòria hem obtingut, per a la durada mitjana, l'interval de confiança del $95\,\%$ $[48{,}04;\,51{,}96]$, en hores.

    **a)** Quina era la mitjana de la mostra? Quin és l'error màxim?

    **b)** Quina era la mida de la mostra?

    **c)** Si amb la mateixa mostra volem un interval amb un error més petit, què hem de canviar?

    **Resolució**

    **a)** La mitjana de la mostra és el centre de l'interval i l'error, la meitat de l'amplada:

    $$
    \bar{x}=\frac{48{,}04+51{,}96}{2}=50
    \qquad\qquad
    E=\frac{51{,}96-48{,}04}{2}=1{,}96
    $$

    **b)** Substituïm a la fórmula de l'error:

    $$
    1{,}96=1{,}96\cdot\frac{10}{\sqrt{n}}
    \quad\Longrightarrow\quad
    \sqrt{n}=10
    \quad\Longrightarrow\quad
    n=100
    $$

    **c)** Amb la mateixa mostra, $n$ i $\sigma$ no canvien. Només podem reduir $z_{\alpha/2}$, és a dir, **acceptar un nivell de confiança més baix**.

!!! warning "Errors habituals"
    - Oblidar $\sqrt{n}$ i calcular un interval característic en lloc d'un de confiança.
    - Dividir entre $n$ en lloc de $\sqrt{n}$.
    - Dir que «el $95\,\%$ dels valors» són dins de l'interval de confiança.
    - Afirmar que un valor és cert perquè pertany a l'interval. Només hi és compatible.
    - Arrodonir la mida de la mostra cap avall.
