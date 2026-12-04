# Interval de confiança per a la proporció

Moltes enquestes no mesuren una quantitat, sinó que compten quantes persones responen d'una manera determinada. En aquest cas volem estimar la **proporció** $p$ de la població.

## 1. Estimació puntual

!!! abstract "Proporció de la mostra"
    Si $x$ dels $n$ elements de la mostra tenen la característica que estudiem, l'estimació puntual de la proporció és

    $$
    \hat{p}=\frac{x}{n}
    $$

Per expressar-la com a percentatge, la multipliquem per $100$.

## 2. Construcció de l'interval

Sabem que, amb mostres grans, la proporció mostral segueix aproximadament una normal amb desviació típica $\sqrt{\frac{p\,q}{n}}$. Com que $p$ és justament el que no coneixem, la substituïm per $\hat{p}$. La resta del procediment és el mateix que amb la mitjana.

!!! example "Plaques solars"
    Hem preguntat a $240$ llars d'una comarca, triades a l'atzar, si tenen plaques solars. N'hi ha $84$ que sí. Troba un interval de confiança del $95\,\%$ per a la proporció de llars de la comarca que en tenen.

    **Resolució**

    **1.** Calculem la proporció de la mostra:

    $$
    \hat{p}=\frac{84}{240}=0{,}35
    \qquad\qquad
    1-\hat{p}=0{,}65
    $$

    **2.** Comprovem que la mostra és prou gran:

    $$
    n=240\geq 30
    \qquad
    n\,\hat{p}=84\geq 5
    \qquad
    n(1-\hat{p})=156\geq 5
    $$

    **3.** Calculem la desviació típica de la proporció mostral:

    $$
    \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}=\sqrt{\frac{0{,}35\cdot 0{,}65}{240}}\approx 0{,}03079
    $$

    **4.** Calculem els extrems amb $z_{\alpha/2}=1{,}96$. Són els valors que, en una $N(0{,}35;\,0{,}03079)$, corresponen a $z=-1{,}96$ i a $z=1{,}96$:

    $$
    \begin{aligned}
    -1{,}96=\frac{p_1-0{,}35}{0{,}03079}&\quad\Longrightarrow\quad p_1=0{,}35-1{,}96\cdot 0{,}03079\approx 0{,}2897\\
    1{,}96=\frac{p_2-0{,}35}{0{,}03079}&\quad\Longrightarrow\quad p_2=0{,}35+1{,}96\cdot 0{,}03079\approx 0{,}4103
    \end{aligned}
    $$

    L'interval és $[0{,}2897;\,0{,}4103]$. Amb un nivell de confiança del $95\,\%$, té plaques solars entre el $28{,}97\,\%$ i el $41{,}03\,\%$ de les llars de la comarca.

!!! abstract "Interval per a la proporció"
    Si la mostra és gran ($n\geq 30$, $n\,\hat{p}\geq 5$ i $n(1-\hat{p})\geq 5$),

    $$
    \left[\hat{p}-z_{\alpha/2}\,\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_{\alpha/2}\,\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
    $$

!!! warning "Treballa amb la proporció, no amb el percentatge"
    A la fórmula, $\hat{p}$ és un nombre entre $0$ i $1$. Si hi poses $35$ en lloc de $0{,}35$, $1-\hat{p}$ surt negatiu. Passa els extrems a percentatge només al final.

!!! tip "No arrodoneixis massa aviat"
    Les desviacions típiques de les proporcions són nombres petits. Conserva-hi, com a mínim, quatre xifres significatives, o escriu tota l'expressió a la calculadora i arrodoneix només els extrems.

## 3. Decidir a partir de l'interval

!!! example "Ha augmentat la proporció?"
    En un estudi de fa cinc anys, el $24\,\%$ de les llars de la comarca tenia plaques solars. Amb l'interval de l'exemple anterior, $[0{,}2897;\,0{,}4103]$:

    **a)** Podem afirmar que la proporció ha augmentat?

    **b)** L'ajuntament més gran de la comarca diu que el $40\,\%$ de les llars en té. Les dades ho desmenteixen?

    **Resolució**

    **a)** **Sí.** La proporció antiga, $0{,}24$, és més petita que tots els valors de l'interval. Amb un nivell de confiança del $95\,\%$, podem afirmar que la proporció actual és més gran.

    **b)** **No.** $0{,}4$ pertany a l'interval. Les dades són compatibles amb aquesta proporció, encara que no la demostren.
