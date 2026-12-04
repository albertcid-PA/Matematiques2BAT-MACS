# Població, mostra i mostreig

Per saber quant temps dormen els adolescents d'un país o quina proporció de bateries surt defectuosa d'una fàbrica, gairebé mai no podem estudiar tots els casos: seria massa car, massa lent o, en el cas de les bateries, caldria gastar-les totes. N'estudiem només una part i, a partir dels resultats, traiem conclusions sobre el conjunt. Això és la **inferència estadística**.

## 1. Població i mostra

!!! abstract "Població i mostra"
    - La **població** és el conjunt de tots els individus o elements que volem estudiar.
    - Una **mostra** és una part de la població. El nombre d'elements que té és la **mida de la mostra**, $n$.

!!! example "Hores de son"
    En un institut de $850$ alumnes volem saber quantes hores dormen de mitjana. Preguntem a $60$ alumnes triats a l'atzar i obtenim una mitjana de $7{,}4$ hores.

    - La població és el conjunt dels $850$ alumnes de l'institut.
    - La mostra són els $60$ alumnes a qui hem preguntat. La seva mida és $n=60$.
    - Coneixem la mitjana de la mostra, $7{,}4$ hores. La mitjana dels $850$ alumnes continua sent desconeguda.

Cal distingir els valors que descriuen la població dels que hem calculat amb la mostra:

| Mesura | A la població | A la mostra |
|:---|:---:|:---:|
| Mitjana | $\mu$ | $\bar{x}$ |
| Desviació típica | $\sigma$ | $s$ |
| Proporció | $p$ | $\hat{p}$ |

!!! note "Paràmetres i estadístics"
    Els valors de la població s'anomenen **paràmetres**: són fixos, però normalment no els coneixem. Els de la mostra s'anomenen **estadístics**: els coneixem, però canvien si triem una altra mostra.

## 2. Mostres representatives

Perquè les conclusions siguin vàlides, la mostra ha de ser **representativa**, és a dir, ha de reflectir les característiques de la població. Si no ho és, diem que està **esbiaixada**.

!!! warning "Una mostra gran pot ser dolenta"
    Si volem saber quant esport fa la població d'una ciutat i fem l'enquesta a la porta d'un gimnàs, el resultat serà massa alt, encara que preguntem a milers de persones. Una mostra esbiaixada no s'arregla fent-la més gran.

La millor manera d'evitar el biaix és triar els elements **a l'atzar**.

## 3. Tipus de mostreig

El **mostreig** és la manera de triar la mostra.

| Tipus | Com es fa | Exemple amb els $850$ alumnes |
|:---|:---|:---|
| **Aleatori simple** | Tots els elements tenen la mateixa probabilitat de ser triats. | Numerem els alumnes i en sortegem $60$. |
| **Sistemàtic** | Ordenem la població, triem el primer element a l'atzar i, després, un de cada $k$. | Fem una llista i triem un alumne de cada $14$. |
| **Estratificat** | Dividim la població en grups homogenis, els **estrats**, i fem un mostreig aleatori a cadascun. | Triem alumnes de cada curs, en proporció al nombre d'alumnes que té. |
| **De conveniència** | Triem els elements més accessibles. No és aleatori. | Preguntem als alumnes de la nostra classe. |

<figure markdown="span">
  ![Quatre quadres amb els mateixos punts: en el primer, els triats estan repartits a l'atzar; en el segon, un de cada cinc; en el tercer, hi ha triats de cada una de les tres franges; en el quart, els triats són tots junts en un racó](../../img/inferencia/fig_8_1_tipus_mostreig.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_1_tipus_mostreig.tex">Figura 8.1.</a></strong> Elements triats segons el tipus de mostreig.</figcaption>
</figure>

!!! example "Mostreig estratificat"
    Una empresa té $400$ treballadors: $240$ de producció, $100$ d'oficines i $60$ de vendes. Volem una mostra estratificada de $40$ treballadors. Quants n'hem de triar de cada secció?

    **Resolució**

    La mostra és una part de la població:

    $$
    \frac{40}{400}=0{,}1
    $$

    Triem la mateixa part de cada estrat:

    | Secció | Treballadors | Mostra |
    |:---|:---:|:---:|
    | Producció | $240$ | $240\cdot 0{,}1=24$ |
    | Oficines | $100$ | $100\cdot 0{,}1=10$ |
    | Vendes | $60$ | $60\cdot 0{,}1=6$ |
    | **Total** | $400$ | $40$ |

    Dins de cada secció, triem els treballadors a l'atzar.

!!! note "El mostreig d'aquest tema"
    A partir d'ara suposarem sempre que les mostres són **aleatòries**. Les fórmules de les pàgines següents només són vàlides en aquest cas.
