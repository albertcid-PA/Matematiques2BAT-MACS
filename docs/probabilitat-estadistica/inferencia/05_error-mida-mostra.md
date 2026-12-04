# Error màxim i mida de la mostra

Quan les notícies publiquen una enquesta, sovint hi afegeixen una frase com aquesta: «marge d'error de $\pm 3$ punts, amb un nivell de confiança del $95\,\%$». En aquesta pàgina veurem com es calcula aquest marge i quantes persones cal enquestar per aconseguir-lo.

## 1. Error màxim

Els extrems d'un interval de confiança s'obtenen restant i sumant la mateixa quantitat a l'estimació puntual. Aquesta quantitat és la distància més gran que, amb la confiança triada, esperem que hi hagi entre l'estimació i el paràmetre.

!!! abstract "Error màxim"
    L'**error màxim** $E$ és la meitat de l'amplada de l'interval de confiança:

    $$
    \begin{array}{ll}
    \text{Per a la mitjana:} & E=z_{\alpha/2}\,\dfrac{\sigma}{\sqrt{n}}\\[4mm]
    \text{Per a la proporció:} & E=z_{\alpha/2}\,\sqrt{\dfrac{\hat{p}(1-\hat{p})}{n}}
    \end{array}
    $$

    L'interval és, doncs, $[\bar{x}-E,\;\bar{x}+E]$ o $[\hat{p}-E,\;\hat{p}+E]$.

L'error depèn de tres coses:

- del **nivell de confiança**: si augmenta, $z_{\alpha/2}$ és més gran i l'error també;
- de la **mida de la mostra**: si augmenta $n$, l'error disminueix;
- de la **dispersió** de la població: si els valors són molt diferents entre ells, l'error és més gran.

<figure markdown="span">
  ![Dos grups d'intervals amb el mateix centre: a l'esquerra, els del 90, 95 i 99 per cent, cada vegada més amples; a la dreta, els de mostres de mida 50, 200 i 800, cada un la meitat d'ample que l'anterior](../../img/inferencia/fig_8_5_amplada_intervals.svg?v=1){ width="600" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_5_amplada_intervals.tex">Figura 8.5.</a></strong> Efecte del nivell de confiança i de la mida de la mostra en l'amplada de l'interval.</figcaption>
</figure>

!!! warning "El doble de mostra no és la meitat d'error"
    La mida de la mostra és dins d'una arrel quadrada. Per reduir l'error a la meitat, cal multiplicar $n$ per $4$, no per $2$.

## 2. Mida de la mostra per estimar una mitjana

Si decidim abans de fer l'estudi quin error acceptem, podem calcular quants elements hem de triar. Només cal aïllar $n$ de la fórmula de l'error:

$$
E=z_{\alpha/2}\,\frac{\sigma}{\sqrt{n}}
\quad\Longrightarrow\quad
\sqrt{n}=\frac{z_{\alpha/2}\,\sigma}{E}
\quad\Longrightarrow\quad
n=\left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2
$$

!!! warning "Arrodoneix sempre cap amunt"
    $n$ és un nombre d'elements. Si el càlcul dona $138{,}3$, amb $138$ elements l'error encara seria una mica massa gran: en calen $139$.

!!! example "Temps de desplaçament"
    Volem estimar el temps mitjà que triguen els treballadors d'un polígon industrial a arribar a la feina, amb un error màxim de $2$ minuts i un nivell de confiança del $95\,\%$. Per estudis anteriors sabem que la desviació típica és de $12$ minuts. Quants treballadors hem de triar?

    **Resolució**

    Amb $z_{\alpha/2}=1{,}96$, $\sigma=12$ i $E=2$,

    $$
    n=\left(\frac{1{,}96\cdot 12}{2}\right)^2=11{,}76^2\approx 138{,}3
    $$

    Hem de triar, com a mínim, **$139$ treballadors**.

## 3. Mida de la mostra per estimar una proporció

Aïllem $n$ de la mateixa manera:

$$
E=z_{\alpha/2}\,\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}
\quad\Longrightarrow\quad
E^2=z_{\alpha/2}^2\,\frac{\hat{p}(1-\hat{p})}{n}
\quad\Longrightarrow\quad
n=\frac{z_{\alpha/2}^2\,\hat{p}(1-\hat{p})}{E^2}
$$

La fórmula necessita $\hat{p}$, però encara no hem fet l'enquesta. Hi ha dues possibilitats:

- si tenim una estimació d'un estudi anterior, la fem servir;
- si no en tenim cap, prenem $\hat{p}=0{,}5$, el **cas més desfavorable**.

!!! note "Per què el cas més desfavorable és 0,5?"
    L'expressió $\hat{p}(1-\hat{p})=\hat{p}-\hat{p}^2$ és una funció de segon grau que té el màxim en $\hat{p}=0{,}5$, on val $0{,}25$. Qualsevol altra proporció dona un valor més petit. Per tant, la mostra calculada amb $0{,}5$ és suficient sigui quina sigui la proporció real.

!!! example "Una segona enquesta"
    Volem fer una nova enquesta sobre les plaques solars amb un error màxim de $3$ punts percentuals i un nivell de confiança del $95\,\%$. Quantes llars hem d'enquestar:

    **a)** si fem servir la proporció de la primera enquesta, $\hat{p}=0{,}35$?

    **b)** si no tenim cap estimació anterior?

    **Resolució**

    Tres punts percentuals són $E=0{,}03$.

    **a)** Substituïm $\hat{p}=0{,}35$:

    $$
    n=\frac{1{,}96^2\cdot 0{,}35\cdot 0{,}65}{0{,}03^2}\approx 971{,}07
    $$

    Cal enquestar, com a mínim, **$972$ llars**.

    **b)** Prenem el cas més desfavorable, $\hat{p}=0{,}5$:

    $$
    n=\frac{1{,}96^2\cdot 0{,}5\cdot 0{,}5}{0{,}03^2}\approx 1067{,}1
    $$

    Cal enquestar, com a mínim, **$1068$ llars**. Moltes enquestes tenen una mida semblant a aquesta.

!!! warning "L'error, també en tant per u"
    Si l'enunciat demana un error del $3\,\%$, a la fórmula hi va $0{,}03$. Comprova sempre que el resultat és raonable: una mostra de menys d'una persona indica que has fet servir percentatges.
