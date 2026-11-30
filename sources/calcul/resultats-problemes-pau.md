# Resultats dels problemes PAU de càlcul {.pdf-exercise-collection}

Comprova els resultats després d'haver resolt cada problema i d'haver-ne justificat el procediment.

## Estudi i interpretació d'una funció

**PAU.C.1. Evolució dels seguidors d'un divulgador**

- **a)** $f(0)=700$ seguidors i $f(10)=3.200$ seguidors.
- **b)** Creix a $(0,3)$ i $(5,10)$ i decreix a $(3,5)$. Té un màxim relatiu a $(3,1.240)$ i un mínim relatiu a $(5,1.200)$.
- **c)** La gràfica parteix de $(0,700)$, puja fins al màxim relatiu, baixa lleugerament fins al mínim i torna a créixer fins a $(10,3.200)$.
- **d)** La pèrdua de seguidors comença a la setmana $3$ i el creixement es recupera a la setmana $5$.
- **e)** El màxim absolut del període és de $3.200$ seguidors i s'assoleix a la setmana $10$.

<figure markdown="span" class="pau-solution-figure">
  ![Evolució dels seguidors amb els extrems relatius assenyalats](../img/calcul/fig_pau_c_1_seguidors_divulgador.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_1_seguidors_divulgador.tex">Figura PAU.C.1.</a></strong> Evolució del nombre de seguidors.</figcaption>
</figure>

**PAU.C.2. Microorganismes en una mostra**

- **a)** $k=5$.
- **b)** El màxim s'assoleix al cap de $3$ hores: $f(3)=7{,}5$ desenes, és a dir, $75$ microorganismes.
- **c)** $\displaystyle\lim_{x\to+\infty}f(x)=5$: a llarg termini, la mostra tendeix a estabilitzar-se en $50$ microorganismes.
- **d)** La gràfica parteix de $(0,5)$, creix fins a $(3,7{,}5)$ i després decreix acostant-se a l'asímptota horitzontal $y=5$.

<figure markdown="span" class="pau-solution-figure">
  ![Evolució dels microorganismes i asímptota horitzontal](../img/calcul/fig_pau_c_2_microorganismes.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_2_microorganismes.tex">Figura PAU.C.2.</a></strong> Evolució del nombre de microorganismes.</figcaption>
</figure>

**PAU.C.3. Visitants d'una exposició**

- **a)** $f(1)=80$ desenes: $800$ visitants.
- **b)** $f(4)=80$ i la taxa de variació mitjana entre les setmanes $1$ i $4$ és $0$ desenes de visitants per setmana. Els valors inicial i final coincideixen, encara que entremig hi ha variació.
- **c)** Creix a $[1,2)$ i decreix a $(2,+\infty)$.
- **d)** La màxima afluència es produeix la setmana $2$: $f(2)=120$ desenes, és a dir, $1.200$ visitants.

**PAU.C.4. Evolució dels clients d'una empresa**

- **a)** $C(0)=2{,}8$ milers i $C(1)=2{,}5$ milers de clients.
- **b)** Deixa de perdre clients al cap de $2$ anys, quan en té $C(2)=2$ milers.
- **c)** $C'(t)<0$ si $0<t<2$ i $C'(t)>0$ si $t>2$; per tant, $t=2$ és un mínim.
- **d)** Recupera el nombre inicial de clients al cap de $4$ anys.
- **e)** $\displaystyle\lim_{t\to+\infty}C(t)=3$: a llarg termini tendeix a $3.000$ clients.

## Funcions exponencials i logarítmiques

**PAU.C.5. Impacte d'una campanya publicitària**

- **a)** $D(0)=30$ centenars: $3.000$ descàrregues diàries.
- **b)** Creix a $[0,1)$ i decreix a $(1,+\infty)$.
- **c)** El màxim s'assoleix al cap d'un mes: $D(1)=20+20e^{-1/2}\approx32{,}13$ centenars, unes $3.213$ descàrregues diàries.
- **d)** A llarg termini es mantenen $20$ centenars, és a dir, $2.000$ descàrregues diàries.
- **e)** La gràfica parteix de $(0,30)$, arriba al màxim quan $t=1$ i després decreix acostant-se a l'asímptota horitzontal $y=20$.

<figure markdown="span" class="pau-solution-figure">
  ![Impacte de la campanya publicitària i asímptota horitzontal](../img/calcul/fig_pau_c_3_campanya_publicitaria.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_3_campanya_publicitaria.tex">Figura PAU.C.3.</a></strong> Evolució de les descàrregues diàries.</figcaption>
</figure>

**PAU.C.6. Cost mitjà de producció**

- **a)** Cal que $x>0$ perquè $\ln x$ estigui definit i perquè la producció sigui positiva. $C(1)=21\,€$ per unitat.
- **b)** Decreix a $(0,4)$ i creix a $(4,+\infty)$.
- **c)** Cal fabricar $400$ unitats. El cost mitjà mínim és $C(4)=24-4\ln4\approx18{,}45\,€$ per unitat.
- **d)** No és possible assolir un cost mitjà inferior a $18\,€$, ja que el mínim és aproximadament $18{,}45\,€$.
- **e)** $C(x)\to+\infty$ quan $x\to0^+$ i quan $x\to+\infty$. La gràfica baixa fins al mínim $(4,24-4\ln4)$ i després torna a pujar.

<figure markdown="span" class="pau-solution-figure">
  ![Cost mitjà de producció amb el mínim assenyalat](../img/calcul/fig_pau_c_4_cost_mitja.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_4_cost_mitja.tex">Figura PAU.C.4.</a></strong> Cost mitjà segons la producció.</figcaption>
</figure>

## Modelització i optimització

**PAU.C.7. Reserves d'un hotel**

- **a)** $I(x)=(80-x)(100+2x)=-2x^2+60x+8.000$, amb $0\leq x\leq80$.
- **b)** Cal aplicar un descompte de $15\,€$: el preu serà de $65\,€$, hi haurà $130$ reserves i els ingressos màxims seran de $8.450\,€$.

**PAU.C.8. Contractació de venedors**

- **a)** $I(x)=(10+x)(5.400-180x)=-180x^2+3.600x+54.000$, amb $x\in\{0,1,\ldots,30\}$.
- **b)** Cal contractar $10$ venedors nous, de manera que la botiga en tindrà $20$. Els ingressos màxims seran de $72.000\,€$ mensuals.

**PAU.C.9. Venda de motxilles**

- **a)** $B(x)=(80-x)(40+2x)-800-20(40+2x)=-2x^2+80x+1.600$.
- **b)** Cal reduir el preu en $20\,€$. El preu serà de $60\,€$, es vendran $80$ motxilles i el benefici màxim serà de $2.400\,€$.

**PAU.C.10. Demanda d'un accessori tecnològic**

- **a)** $I(p)=p(500-10p-p^2)=-p^3-10p^2+500p$.
- **b)** Els ingressos són màxims quan $p=10\,€$.
- **c)** La demanda és de $300$ unitats i els ingressos màxims són de $3.000\,€$ setmanals.
- **d)** $\displaystyle E(p)=\frac{p(10+2p)}{500-10p-p^2}$; $E(5)=\frac4{17}\approx0{,}235$ i $E(10)=1$.

## Comparació de dos models

**PAU.C.11. Tarifes de dues companyies de taxi**

- **a)** $f(x)=20+0{,}4x$.
- **b)** Per $10\,\text{km}$, $f(10)=24\,€$ i $g(10)=12\,€$; per $80\,\text{km}$, $f(80)=52\,€$ i $g(80)=82\,€$.
- **c)** $g(0)=10\,€$: la companyia B cobra un cost fix de $10\,€$.
- **d)** Les dues tarifes coincideixen per a un trajecte de $50\,\text{km}$, amb un preu de $40\,€$.
- **e)** La diferència màxima es produeix als $15\,\text{km}$ i és de $12{,}25\,€$; en aquest punt, la companyia B és la més barata.

**PAU.C.12. Impressió d'un llibre**

- **a)** Amb $500$ exemplars, $M_A(5)=18\,€$ i $M_B(5)=4{,}25\,€$: és més econòmica B. Amb $4.000$ exemplars, $M_A(40)=4\,€$ i $M_B(40)\approx5{,}13\,€$: és més econòmica A.
- **b)** $\displaystyle\lim_{x\to0^+}M_A(x)=+\infty$ i $\displaystyle\lim_{x\to+\infty}M_A(x)=2$. En tirades molt petites, el cost de preparació es reparteix entre pocs exemplars i el cost per exemplar es dispara; en tirades molt grans, s'acosta a $2\,€$, però sempre és més gran. No pot costar menys de $2\,€$.
- **c)** El cost per exemplar de B és mínim amb $1.000$ exemplars ($x=10$) i és de $4\,€$.
- **d)** Les dues impremtes coincideixen amb $3.000$ exemplars ($x=30$), amb un cost de $\frac{14}{3}\approx4{,}67\,€$ per exemplar.
- **e)** Amb menys de $3.000$ exemplars convé la impremta B; amb més de $3.000$, la impremta A.

**PAU.C.13. Ingressos i costos d'un fabricant d'altaveus**

- **a)** Amb $500$ altaveus, $I(5)=41{,}25$ i $C(5)=31{,}5$: benefici de $9.750\,€$. Amb $2.000$ altaveus, $I(20)=120$ i $C(20)=129$: pèrdues de $9.000\,€$. Només hi ha beneficis en el primer cas.
- **b)** $C(0)=9$: l'empresa té uns costos fixos de $9.000\,€$ mensuals. Si no ven cap altaveu, perd $9.000\,€$.
- **c)** Els ingressos i els costos coincideixen amb $200$ i amb $1.800$ altaveus. Hi ha beneficis si en ven més de $200$ i menys de $1.800$.
- **d)** El benefici és màxim amb $1.000$ altaveus ($x=10$) i és de $16.000\,€$ mensuals.
- **e)** Els ingressos són màxims amb $3.000$ altaveus ($x=30$) i són de $135.000\,€$, però llavors l'empresa perd $84.000\,€$. A partir de $1.000$ altaveus, els costos augmenten més de pressa que els ingressos.

<figure markdown="span" class="pau-solution-figure">
  ![A dalt, gràfiques dels ingressos i dels costos amb els punts de tall i el màxim dels ingressos; a sota, gràfica del benefici amb els zeros i el màxim](../img/calcul/fig_pau_c_5_ingressos_costos.svg?v=1){ width="620" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_5_ingressos_costos.tex">Figura PAU.C.5.</a></strong> A dalt, ingressos i costos mensuals; a sota, benefici $B(x)=I(x)-C(x)$. A la zona ombrejada, entre $200$ i $1.800$ altaveus, els ingressos superen els costos.</figcaption>
</figure>

## Funcions a trossos

**PAU.C.14. Tarifa d'una empresa de paqueteria**

- **a)** Un paquet de $9{,}5\,\text{kg}$ costa $120\,€$ i un de $13\,\text{kg}$, $173\,€$.
- **b)**

$$
P(x)=
\begin{cases}
30, & 0<x\leq2,\\
12x+6, & 2<x<11,\\
15x-22, & 11\leq x\leq25.
\end{cases}
$$

- **c)** És contínua a $x=2$. A $x=11$ hi ha una discontinuïtat de salt finit: el límit per l'esquerra és $138\,€$ i $P(11)=143\,€$.
- **d)** La gràfica és constant fins a $2\,\text{kg}$, després és una recta de pendent $12$ i, a partir del salt de $x=11$, una recta de pendent $15$.
- **e)** El paquet pesa $\displaystyle\frac{184}{15}\approx12{,}27\,\text{kg}$, valor que pertany al tercer tram.

<figure markdown="span" class="pau-solution-figure">
  ![Tarifa de paqueteria amb la discontinuïtat de salt finit](../img/calcul/fig_pau_c_6_tarifa_paqueteria.svg?v=4){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_6_tarifa_paqueteria.tex">Figura PAU.C.6.</a></strong> Tarifa de l'empresa de paqueteria.</figcaption>
</figure>

**PAU.C.15. Cost de neteja d'una empresa**

- **a)** $C(0)=10$, $C(10)=20$ i $C(20)=10$ centenars d'euros: $1.000\,€$, $2.000\,€$ i $1.000\,€$, respectivament.
- **b)** $C(10)=20$ i $\displaystyle\lim_{t\to10^+}C(t)=20$; és contínua a $t=10$.
- **c)** Creix de $t=0$ a $t=14$ i decreix de $t=14$ a $t=20$.
- **d)** El cost màxim es produeix al cap de $14$ anys i és de $28$ centenars d'euros, és a dir, $2.800\,€$.

<figure markdown="span" class="pau-solution-figure">
  ![Cost de neteja amb el màxim assenyalat](../img/calcul/fig_pau_c_7_cost_neteja.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_7_cost_neteja.tex">Figura PAU.C.7.</a></strong> Evolució del cost de neteja.</figcaption>
</figure>

**PAU.C.16. Evolució del preu d'un producte**

- **a)** $P(2)=40$ i $\displaystyle\lim_{t\to2^+}P(t)=40$; és contínua a $t=2$.
- **b)** Creix a $[0,2]$ i decreix a $(2,10]$.
- **c)** El preu màxim és de $40\,€$ i s'assoleix al cap de $2$ anys.
- **d)** La taxa de variació mitjana durant els darrers cinc anys és $\displaystyle\frac{P(10)-P(5)}{5}=-4\,€$ per any.
- **e)** La gràfica uneix el tram parabòlic de $(0,0)$ a $(2,40)$ amb el tram lineal decreixent de $(2,40)$ a $(10,8)$.

<figure markdown="span" class="pau-solution-figure">
  ![Evolució del preu del producte amb el màxim assenyalat](../img/calcul/fig_pau_c_8_preu_producte.svg?v=3){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/calcul/fig_pau_c_8_preu_producte.tex">Figura PAU.C.8.</a></strong> Evolució del preu del producte.</figcaption>
</figure>

## Costos de transport

**PAU.C.17. Trasllat d'un tractor**

- **a)** El viatge dura $7{,}5$ hores i costa $423{,}75\,€$.
- **b)** $C(x)=G(x)\cdot\frac{300}{x}\cdot1{,}96+\frac{300}{x}\cdot14{,}70=\frac{7\,350}{x}+6x$.
- **c)** El cost és mínim a $35\,\text{km/h}$ i val $420\,€$.
