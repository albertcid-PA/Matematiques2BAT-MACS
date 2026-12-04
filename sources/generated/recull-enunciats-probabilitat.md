# Recull d'enunciats de probabilitat i estadística {.pdf-exercise-collection}

---

## Tema 6. Probabilitat i teorema de Bayes

### Esdeveniments

**6.1.**
Escriu l'espai mostral de cada experiment:

**a)** Llancem una moneda i, després, un dau de quatre cares numerades de l'$1$ al $4$.

**b)** En una bossa hi ha una bola vermella, una de blava i una de groga. En traiem dues, l'una després de l'altra i sense reemplaçament, i anotem els colors en ordre.

**c)** Traiem dues boles alhora de la mateixa bossa i anotem quin color s'hi ha quedat.

**6.2.**
En una caixa hi ha deu fitxes numerades de l'$1$ al $10$. En traiem una i considerem els esdeveniments $A$: «múltiple de $3$», $B$: «nombre senar» i $C$: «nombre més petit que $4$».

**a)** Escriu els elements d'$A$, $B$ i $C$.

**b)** Troba $A\cup B$, $A\cap B$, $B-C$ i $\overline{A}\cap C$.

**c)** Comprova que $\overline{A\cup B}=\overline{A}\cap\overline{B}$.

**d)** Són compatibles $A$ i $C$? Escriu un esdeveniment que sigui incompatible amb $A$ però que no en sigui el contrari.

**6.3.**
Triem a l'atzar un client d'una cafeteria i considerem els esdeveniments $N$: «demana un entrepà» i $S$: «demana un suc». Escriu amb la notació d'esdeveniments:

**a)** Demana un entrepà i un suc.

**b)** Demana un suc, però no un entrepà.

**c)** No demana cap de les dues coses.

**d)** Demana almenys una de les dues coses.

**e)** Demana només una de les dues coses.

**f)** No demana totes dues coses alhora: en pot demanar una o cap.

Entre aquests apartats hi ha dues parelles d'esdeveniments contraris. Quines són?

**6.4.**
Digues si cada afirmació és certa o falsa i justifica-ho. Si és falsa, posa'n un contraexemple amb el llançament d'un dau de sis cares.

**a)** Si dos esdeveniments són contraris, són incompatibles.

**b)** Si dos esdeveniments són incompatibles, són contraris.

**c)** Si $A$ i $B$ són compatibles, $A$ i $\overline{B}$ són incompatibles.

### Càlcul de probabilitats

**6.5.**
Una empresa ha preguntat a $800$ treballadors com van a la feina:

| Transport | Autobús | Tren | Cotxe | Bicicleta |
|:---|:---:|:---:|:---:|:---:|
| Treballadors | $336$ | $184$ | $200$ | $80$ |

**a)** Estima la probabilitat que un treballador triat a l'atzar faci servir cada mitjà de transport.

**b)** Estima la probabilitat que vagi a la feina en transport públic i la probabilitat que no hi vagi en bicicleta.

**c)** Si l'empresa té $1500$ treballadors, quants s'espera que hi vagin en tren?

**d)** Els cinc primers treballadors que han arribat avui hi han anat en cotxe. Podem afirmar que és més probable que el sisè hi hagi anat en un altre mitjà, «per compensar»? Suposa que cada treballador tria el transport independentment dels altres.

**6.6.**
De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}45$, $P(\overline{B})=0{,}7$ i $P(A\cup B)=0{,}6$. Calcula:

**a)** $P(B)$

**b)** $P(A\cap B)$

**c)** $P(A\cap\overline{B})$

**d)** $P(\overline{A}\cap\overline{B})$

**e)** $P(\overline{A}\cup\overline{B})$

Són compatibles $A$ i $B$?

**6.7.**
De dos esdeveniments $A$ i $B$ sabem que

$$
P(\overline{A})=\frac{5}{8}
\qquad
P(B)=\frac{1}{2}
\qquad
P(\overline{A}\cup\overline{B})=\frac{3}{4}
$$

**a)** Calcula $P(A\cap B)$ i $P(A\cup B)$.

**b)** Calcula la probabilitat que passi $B$ però no $A$.

**c)** Calcula la probabilitat que passi exactament un dels dos.

**6.8.**
Quatre projectes, $A$, $B$, $C$ i $D$, opten a un premi que només pot guanyar un d'ells. El projecte $A$ té el triple de probabilitat de guanyar que el $B$, el $C$ en té el doble que el $B$, i l'$A$ i el $D$ en tenen la mateixa.

**a)** Calcula la probabilitat que guanyi cada projecte.

**b)** Calcula la probabilitat que guanyi $B$ o $C$.

**c)** Calcula la probabilitat que no guanyi $A$.

**6.9.**
Llancem dos daus de sis cares i ens fixem en el **més gran** dels dos resultats. Si surten iguals, anotem aquest valor.

**a)** Fes una taula amb tots els casos.

**b)** Calcula la probabilitat que el resultat més gran sigui $4$.

**c)** Calcula la probabilitat que el resultat més gran sigui com a màxim $3$.

**d)** Quin valor és el més probable?

### Probabilitat condicionada i independència

**6.10.**
Una baralla de $40$ cartes té quatre colls (oros, copes, espases i bastos) i tres figures a cada coll (sota, cavall i rei). Traiem una carta i considerem els esdeveniments $R$: «és un rei», $F$: «és una figura» i $C$: «és de copes».

**a)** Calcula $P(R)$, $P(R\mid F)$ i $P(F\mid R)$.

**b)** Calcula $P(R\mid C)$.

**c)** Són independents $R$ i $F$? I $R$ i $C$?

**6.11.**
Una empresa té $250$ treballadors repartits en dos torns, matí ($M$) i tarda ($T$). Alguns han fet un curs de formació ($F$).

**a)** Copia i completa la taula.

| | $F$ | $\overline{F}$ | Total |
|:---|:---:|:---:|:---:|
| $M$ | $84$ | | $140$ |
| $T$ | | | |
| **Total** | $125$ | | $250$ |

Triem un treballador a l'atzar. Calcula la probabilitat que:

**b)** sigui del torn de matí i hagi fet el curs;

**c)** hagi fet el curs, si sabem que és del torn de matí;

**d)** sigui del torn de matí, si sabem que ha fet el curs;

**e)** no hagi fet el curs, si sabem que és del torn de tarda.

**f)** Són independents els esdeveniments $M$ i $F$?

**6.12.**
El $55\,\%$ dels habitants d'una ciutat està subscrit a una plataforma de vídeo, el $35\,\%$ està subscrit a un diari digital i el $20\,\%$ està subscrit a tots dos serveis. Triem un habitant a l'atzar.

**a)** Si està subscrit a una plataforma de vídeo, quina és la probabilitat que també ho estigui a un diari digital?

**b)** Si està subscrit a un diari digital, quina és la probabilitat que també ho estigui a una plataforma de vídeo?

**c)** Quina és la probabilitat que no estigui subscrit a cap dels dos serveis?

**d)** Si no està subscrit a cap plataforma de vídeo, quina és la probabilitat que ho estigui a un diari digital?

**6.13.**
De dos esdeveniments $A$ i $B$ sabem que $P(A)=0{,}6$, $P(B)=0{,}4$ i $P(A\cup B)=0{,}72$.

**a)** Són independents?

**b)** Calcula $P(A\mid B)$ i $P(\overline{A}\mid B)$.

**c)** Calcula $P(A\mid\overline{B})$.

**6.14.**
Sabem que $P(A)=0{,}25$ i $P(A\cup B)=0{,}7$. Calcula $P(B)$ en cada cas:

**a)** $A$ i $B$ són incompatibles.

**b)** $A$ i $B$ són independents.

**c)** $P(A\mid B)=0{,}1$.

**6.15.**
El $70\,\%$ dels clients d'una botiga té targeta de fidelització. El $45\,\%$ dels que en tenen compra per internet i, entre els que no en tenen, hi compra el $20\,\%$. Triem un client a l'atzar.

**a)** Escriu les tres dades de l'enunciat amb la notació de probabilitat.

**b)** Calcula la probabilitat que tingui targeta i compri per internet.

**c)** Calcula la probabilitat que no tingui targeta ni compri per internet.

### Experiments compostos

**6.16.**
Un qüestionari té quatre preguntes de cert o fals. Una persona les respon totes a l'atzar. Calcula la probabilitat que:

**a)** les encerti totes;

**b)** n'encerti almenys una;

**c)** n'encerti exactament una.

**6.17.**
En una capsa hi ha $5$ targetes vermelles, $4$ de blaves i $3$ de verdes. En traiem dues a l'atzar. Calcula la probabilitat de cada esdeveniment, primer amb reemplaçament i després sense:

**a)** Totes dues són vermelles.

**b)** Una és vermella i l'altra, blava.

**c)** Almenys una és verda.

**d)** Totes dues són del mateix color.

**6.18.**
En un lot de $15$ bateries n'hi ha $3$ de defectuoses. Un tècnic en tria tres alhora per revisar-les. Calcula la probabilitat que:

**a)** cap sigui defectuosa;

**b)** almenys una sigui defectuosa;

**c)** totes tres siguin defectuoses.

**6.19.**
Per anar a la feina, en Pol agafa un tren i l'Aina, un autobús. El tren arriba puntual amb probabilitat $0{,}9$ i l'autobús, amb probabilitat $0{,}85$. Suposem que la puntualitat de l'un no depèn de la de l'altre. Calcula la probabilitat que:

**a)** tots dos arribin puntuals;

**b)** almenys un arribi puntual;

**c)** només un arribi puntual;

**d)** el tren hagi arribat puntual, si sabem que almenys un dels dos ho ha fet.

**6.20.**
Una entitat envia correus per captar socis. La probabilitat que una persona obri el correu és $0{,}25$, independentment de les altres.

**a)** Si s'envia el correu a $4$ persones, quina és la probabilitat que almenys una l'obri?

**b)** A quantes persones cal enviar-lo, com a mínim, perquè la probabilitat que almenys una l'obri sigui més gran que $0{,}9$? Prova diferents valors amb la calculadora.

### Probabilitat total i teorema de Bayes

**6.21.**
Tenim dues bosses de caramels. La bossa $A$ en conté $5$ de maduixa i $3$ de llimona, i la bossa $B$, $2$ de maduixa i $6$ de llimona. Llancem una moneda: si surt cara, traiem un caramel de la bossa $A$; si surt creu, de la $B$.

**a)** Dibuixa el diagrama d'arbre.

**b)** Quina és la probabilitat que el caramel sigui de maduixa?

**c)** Si el caramel és de maduixa, quina és la probabilitat que sigui de la bossa $A$?

**d)** Si el caramel és de llimona, quina és la probabilitat que hagi sortit creu?

**6.22.**
Un viver compra el $40\,\%$ de les llavors al proveïdor $A$, el $35\,\%$ al $B$ i la resta al $C$. Germina el $90\,\%$ de les llavors d'$A$, el $80\,\%$ de les de $B$ i el $60\,\%$ de les de $C$.

**a)** Quina és la probabilitat que una llavor triada a l'atzar germini?

**b)** Si el viver sembra $2000$ llavors, quantes s'espera que germinin?

**c)** Si una llavor ha germinat, quina és la probabilitat que sigui del proveïdor $A$?

**d)** Si una llavor no ha germinat, de quin proveïdor és més probable que sigui?

**6.23.**
Al calaix I hi ha $5$ retoladors blaus i $3$ de vermells. Al calaix II n'hi ha $4$ de blaus i $2$ de vermells. Passem a l'atzar un retolador del calaix I al calaix II i, després, en traiem un del calaix II. Calcula la probabilitat que:

**a)** el segon retolador sigui vermell;

**b)** tots dos retoladors siguin del mateix color;

**c)** el primer fos blau, si sabem que el segon és vermell.

**6.24.**
El $30\,\%$ de les pomes que arriben a una cooperativa té algun defecte. Una màquina amb càmera aparta el $92\,\%$ de les pomes defectuoses, però també el $3\,\%$ de les bones. Triem una poma a l'atzar.

**a)** Quina és la probabilitat que la màquina l'aparti?

**b)** Si la màquina l'ha apartada, quina és la probabilitat que fos bona?

**c)** Si la màquina no l'ha apartada, quina és la probabilitat que sigui defectuosa?

**d)** Interpreta els resultats dels apartats **b** i **c**: quins dos errors comet la màquina i quina conseqüència té cada un?

**6.25.**
Tenim dos lots de $10$ peces. El lot $A$ té $2$ peces defectuoses i el lot $B$ en té $5$. Triem un lot a l'atzar i en traiem dues peces alhora. Totes dues són defectuoses. Quina és la probabilitat que el lot triat sigui el $B$?

### Problemes de probabilitat

**6.26.**
Un centre cívic té $150$ persones inscrites als seus tallers: $90$ hi van entre setmana i la resta, els dissabtes. Cada persona fa un sol taller. De les que hi van entre setmana, una tercera part fa ceràmica, la meitat fa fotografia i la resta fa teatre. De les que hi van els dissabtes, el $25\,\%$ fa ceràmica, el $60\,\%$ fa fotografia i la resta fa teatre.

**a)** Organitza les dades en un diagrama d'arbre o en una taula de contingència.

**b)** Quina és la probabilitat que una persona inscrita, triada a l'atzar, faci teatre?

**c)** Si una persona fa teatre, quina és la probabilitat que hi vagi entre setmana?

**d)** Si una persona hi va els dissabtes, quina és la probabilitat que **no** faci ceràmica?

**e)** Triem tres persones diferents a l'atzar. Quina és la probabilitat que totes tres hi vagin els dissabtes?

**6.27.**
El $40\,\%$ dels visitants d'un museu hi va entre setmana i la resta, el cap de setmana. Està satisfet de la visita el $70\,\%$ dels visitants d'entre setmana. Globalment, n'està el $64\,\%$ dels visitants.

**a)** Quin percentatge dels visitants de cap de setmana està satisfet?

**b)** Si un visitant no està satisfet, quina és la probabilitat que hagi visitat el museu el cap de setmana?

**c)** Són independents estar satisfet i visitar el museu el cap de setmana?

**6.28.**
Una de cada cinc vegades, la Marta va a classe a peu; la resta de vegades hi va amb autobús. Quan hi va a peu arriba tard el $30\,\%$ dels dies i, quan hi va amb autobús, el $10\,\%$. Avui ha arribat tard. Què és més probable, que hi hagi anat a peu o amb autobús? Explica per què el resultat pot sorprendre.

**6.29.**
En un supermercat, el $30\,\%$ dels clients compra pa ($A$), el $40\,\%$ compra llet ($L$) i el $25\,\%$ compra totes dues coses. Un alumne ha fet aquestes afirmacions:

1. «Les dades són incorrectes, perquè $P(A\cap L)$ hauria de ser $0{,}3\cdot 0{,}4=0{,}12$.»
2. «La probabilitat que un client compri pa o llet és $0{,}3+0{,}4=0{,}7$.»
3. «Com que $P(A\mid L)=0{,}625$, la probabilitat que compri pa si no compra llet és $1-0{,}625=0{,}375$.»

Explica l'error de cada afirmació i corregeix-la.

## Tema 7. Distribucions de probabilitat

Quan calgui, fes servir la [taula de la distribució normal estàndard](https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/distribucions/07_taula-normal/).

### Variables aleatòries

**7.1.**
Indica si cada variable aleatòria és discreta o contínua i justifica-ho:

**a)** Nombre de missatges que rep una persona en un dia.

**b)** Temps que triga un autobús a fer la seva ruta.

**c)** Nombre de gols que es marquen en un partit.

**d)** Quantitat de pluja que cau en un mes, en litres per metre quadrat.

**e)** Nombre de vegades que cal llançar un dau fins que surt un sis.

**7.2.**
Una ruleta té quatre sectors iguals numerats de l'$1$ al $4$. La fem girar dues vegades i anomenem $X$: «el nombre més gran dels dos que han sortit». Si surt dues vegades el mateix nombre, $X$ és aquest nombre.

**a)** Escriu la funció de probabilitat de $X$ i representa-la en un diagrama de barres.

**b)** Escriu la funció de distribució i representa-la.

**c)** Calcula $P(X\leq 2)$ i $P(X>2)$.

**7.3.**
El nombre de cafès que pren en un dia un treballador d'una empresa, $X$, té la funció de probabilitat següent:

| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|:---:|
| $P(X=x)$ | $0{,}12$ | $0{,}28$ | $2k$ | $k$ | $0{,}15$ |

**a)** Calcula $k$.

**b)** Triem un treballador a l'atzar. Quina és la probabilitat que prengui, com a mínim, tres cafès?

**c)** Quina és la probabilitat que en prengui menys de tres?

**d)** Si sabem que pren cafè, quina és la probabilitat que en prengui quatre?

**7.4.**
D'una variable aleatòria discreta $X$, que pren els valors $1$, $2$, $3$ i $4$, en coneixem la funció de distribució:

| $x$ | $1$ | $2$ | $3$ | $4$ |
|:---|:---:|:---:|:---:|:---:|
| $F(x)$ | $0{,}2$ | $0{,}55$ | $0{,}85$ | $1$ |

**a)** Troba la funció de probabilitat.

**b)** Calcula $P(2\leq X\leq 3)$ i $F(2{,}7)$.

**c)** Un company diu que una altra variable té $F(1)=0{,}3$, $F(2)=0{,}6$, $F(3)=0{,}5$ i $F(4)=1$. Per què no és possible?

### Distribució binomial

**7.5.**
Explica si cada variable segueix una distribució binomial. Si és així, escriu-ne els paràmetres.

**a)** Una fàbrica produeix cada dia milers de piles i el $2\,\%$ són defectuoses. Triem $20$ piles a l'atzar i $X$ compta les defectuoses.

**b)** En un grup de $10$ persones n'hi ha $4$ que parlen francès. Triem $3$ persones diferents i $X$ compta les que parlen francès.

**c)** Llancem un dau equilibrat $12$ vegades i $X$ compta els resultats múltiples de $3$.

**d)** Un comercial truca a clients fins que aconsegueix una venda i $X$ compta les trucades que ha fet.

**7.6.**
Sigui $X\sim B(6;\,0{,}35)$. Calcula:

**a)** $P(X=2)$

**b)** $P(X\geq 1)$

**c)** $P(X\leq 2)$

**d)** $P(X>4)$

**7.7.**
Un qüestionari té $8$ preguntes amb $3$ respostes possibles cadascuna, de les quals només una és correcta. Una persona que no en sap cap respon a l'atzar.

**a)** Quina és la probabilitat que encerti exactament tres preguntes?

**b)** Quina és la probabilitat que n'encerti, com a mínim, la meitat?

**c)** Quantes esperem que n'encerti?

**7.8.**
Un planter sembra les llavors en safates de $12$ compartiments, amb una llavor a cadascun. Cada llavor germina amb probabilitat $0{,}9$, independentment de les altres. Una safata es posa a la venda si hi han germinat, com a mínim, $10$ llavors.

**a)** Quina és la probabilitat que en una safata germinin totes les llavors?

**b)** Quina és la probabilitat que una safata es posi a la venda?

**c)** Si se sembren $4$ safates, quina és la probabilitat que se'n puguin vendre exactament $3$?

**7.9.**
Una variable binomial té mitjana $12$ i desviació típica $3$. Troba'n els paràmetres $n$ i $p$.

**7.10.**
Cada vegada que la Júlia truca a un concurs de ràdio, la probabilitat que entri en antena és $0{,}2$, independentment de les altres trucades.

**a)** Quina és la probabilitat que entri en antena, com a mínim, una vegada si fa $5$ trucades?

**b)** Quantes trucades ha de fer, com a mínim, perquè aquesta probabilitat superi el $95\,\%$?

**7.11.**
La figura mostra els diagrames de barres de tres distribucions binomials amb $n=8$.

<figure markdown="span">
  ![Tres diagrames de barres: en A les barres més altes són al 5 i al 6; en B, a l'1 i al 2; en C, la barra més alta és al 4 i el diagrama és simètric](../../img/distribucions/fig_7_13_tres_binomials.svg?v=1){ width="680" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_13_tres_binomials.tex">Figura 7.13.</a></strong> Distribucions de l'exercici 7.11.</figcaption>
</figure>

**a)** Relaciona cada diagrama amb la seva distribució: $B(8;\,0{,}2)$, $B(8;\,0{,}5)$ i $B(8;\,0{,}7)$. Justifica-ho.

**b)** Calcula la mitjana de cadascuna. Ha de ser un dels valors que pot prendre la variable?

**c)** Quina de les tres té la desviació típica més gran?

### Distribució normal

**7.12.**
Sigui $Z\sim N(0,1)$. Dibuixa l'àrea corresponent i calcula:

**a)** $P(Z\leq 1{,}36)$

**b)** $P(Z\geq 0{,}75)$

**c)** $P(Z\leq -1{,}12)$

**d)** $P(Z\geq -0{,}4)$

**e)** $P(0{,}5\leq Z\leq 1{,}25)$

**f)** $P(-1{,}5\leq Z\leq 0{,}28)$

**7.13.**
Sigui $Z\sim N(0,1)$. Troba el valor de $z$ en cada cas:

**a)** $P(Z\leq z)=0{,}85$

**b)** $P(Z\geq z)=0{,}6$

**c)** $P(-z\leq Z\leq z)=0{,}6$

**7.14.**
La figura mostra les campanes de tres variables normals, $A$, $B$ i $C$.

<figure markdown="span">
  ![Tres campanes: A té el màxim en 10 i és estreta i alta; B té el màxim en 10 i és ampla i baixa; C té el màxim en 14 i la mateixa forma que B](../../img/distribucions/fig_7_14_tres_normals.svg?v=1){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/distribucions/fig_7_14_tres_normals.tex">Figura 7.14.</a></strong> Distribucions de l'exercici 7.14.</figcaption>
</figure>

**a)** Les distribucions són $N(10,1)$, $N(10,2)$ i $N(14,2)$. Quina correspon a cada campana?

**b)** Sense fer cap càlcul, compara $P(A>10)$ i $P(B>10)$.

**c)** Ordena de més petita a més gran les probabilitats $P(A>12)$, $P(B>12)$ i $P(C>12)$. Comprova-ho després amb la taula.

**7.15.**
En un examen, un alumne ha escrit aquestes afirmacions. Digues si cadascuna és certa o falsa i corregeix les falses.

1. «$P(Z\leq -0{,}6)=-0{,}7257$, perquè $P(Z\leq 0{,}6)=0{,}7257$.»
2. «$P(Z\geq 1{,}4)=0{,}9192$, perquè és el valor que surt a la taula.»
3. «Si $X$ és normal, $P(X<20)=P(X\leq 20)$.»
4. «Si una variable normal té mitjana $30$ i variància $16$, escrivim $X\sim N(30,16)$.»

### Tipificació de la variable

**7.16.**
El temps que triguen els participants d'una cursa popular segueix una distribució normal de mitjana $52$ minuts i desviació típica $6$ minuts. Triem un participant a l'atzar. Calcula la probabilitat que hagi trigat:

**a)** menys de $45$ minuts;

**b)** més d'una hora;

**c)** entre $50$ i $55$ minuts.

**d)** Si hi han participat $1200$ persones, quantes esperem que hagin trigat menys de $40$ minuts?

**7.17.**
La durada de la bateria d'un model d'ordinador portàtil segueix una distribució normal de mitjana $14$ hores i desviació típica $1{,}5$ hores.

**a)** El fabricant vol anunciar una durada que superin el $90\,\%$ de les bateries. Quina ha d'anunciar?

**b)** Quina durada superen només el $25\,\%$ de les bateries?

**7.18.**
Una màquina omple ampolles d'oli. El volum segueix una distribució normal de mitjana $1005\,\text{ml}$ i el $2{,}28\,\%$ de les ampolles conté menys de $1000\,\text{ml}$.

**a)** Troba la desviació típica.

**b)** La màquina es desajusta i la desviació típica passa a ser de $4\,\text{ml}$. A quina mitjana s'ha de regular perquè el percentatge d'ampolles amb menys de $1000\,\text{ml}$ continuï sent el $2{,}28\,\%$?

**7.19.**
El temps que passen els clients en un restaurant segueix una distribució normal. El $84{,}13\,\%$ hi passa menys de $50$ minuts i només el $2{,}28\,\%$ hi passa menys de $35$ minuts. Calcula'n la mitjana i la desviació típica.

**7.20.**
La longitud de les barres de pa d'un forn segueix una distribució normal de mitjana $55\,\text{cm}$ i desviació típica $2\,\text{cm}$.

**a)** Troba l'interval característic corresponent al $90\,\%$ de les barres.

**b)** Troba el corresponent al $99\,\%$. Per què és més ample?

**c)** És estrany que una barra faci $61\,\text{cm}$?

**7.21.**
La temperatura de les neveres d'un supermercat segueix una distribució normal de mitjana $4\,^\circ\text{C}$ i desviació típica $0{,}5\,^\circ\text{C}$. Sense fer servir la taula, a partir de $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, calcula la probabilitat que una nevera estigui:

**a)** entre $3{,}02$ i $4{,}98\,^\circ\text{C}$;

**b)** per sota de $3{,}02\,^\circ\text{C}$;

**c)** entre $4$ i $4{,}98\,^\circ\text{C}$;

**d)** per sota de $4{,}98\,^\circ\text{C}$.

### Aproximació de la binomial per la normal

**7.22.**
Indica si cada distribució es pot aproximar per una normal. En cas afirmatiu, escriu la normal corresponent.

**a)** $B(20;\,0{,}5)$

**b)** $B(200;\,0{,}01)$

**c)** $B(50;\,0{,}3)$

**d)** $B(80;\,0{,}95)$

**7.23.**
Llancem un dau equilibrat $180$ vegades i anomenem $X$: «nombre de sisos que surten». Amb l'aproximació per la normal i la correcció de continuïtat, calcula la probabilitat que surtin:

**a)** $35$ sisos o més;

**b)** menys de $25$ sisos;

**c)** entre $25$ i $40$ sisos, tots dos inclosos;

**d)** exactament $30$ sisos.

**7.24.**
Una botiga en línia envia un butlletí a $10\,000$ persones. Suposem que cadascuna l'obre amb probabilitat $0{,}5$, independentment de les altres. Anomenem $X$: «nombre de persones que obren el butlletí».

**a)** Quina distribució segueix $X$? Per quina normal la podem aproximar?

**b)** Sense fer la correcció de continuïtat i a partir de $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, calcula la probabilitat que l'obrin, com a màxim, $5098$ persones.

**c)** Repeteix el càlcul amb la correcció de continuïtat i la taula. Per què els resultats gairebé no es diferencien?

### Problemes de distribucions

**7.25.**
L'alçada dels plançons d'un viver segueix una distribució normal de mitjana $60\,\text{cm}$ i desviació típica $8\,\text{cm}$. Els que fan més de $70\,\text{cm}$ es venen com a «extra».

**a)** Quina és la probabilitat que un plançó sigui «extra»?

**b)** Triem $6$ plançons a l'atzar. Quina és la probabilitat que n'hi hagi, com a mínim, un d'«extra»?

**c)** En una comanda de $800$ plançons, quants esperem que siguin «extra»? Quina és la probabilitat que n'hi hagi menys de $75$?

**7.26.**
Una fusteria necessita llistons d'entre $495$ i $510\,\text{mm}$. Té dues màquines: la longitud dels llistons que talla la primera segueix una $N(500,4)$ i la dels que talla la segona, una $N(502,6)$, en mil·límetres. Quina de les dues li convé fer servir?

**7.27.**
Troba l'error de cada resolució i corregeix-la.

1. «Una de cada deu trucades d'una centraleta és una equivocació. La probabilitat que, de $20$ trucades, n'hi hagi almenys dues d'equivocades és $1-P(X=2)$.»
2. «Si $X\sim B(400;\,0{,}2)$, l'aproximem per $N(80,8)$ i $P(X>90)\approx P(X'\geq 89{,}5)$.»
3. «El pes d'uns paquets segueix una distribució normal de mitjana $70\,\text{g}$ i variància $25\,\text{g}^2$. Per tant, $P(X>80)=P\left(Z>\frac{80-70}{25}\right)=P(Z>0{,}4)=0{,}3446$.»

**7.28.**
En una capsa hi ha dues monedes: una d'equilibrada i una de trucada, en què la probabilitat de treure cara és $0{,}8$. En triem una a l'atzar, la llancem $5$ vegades i surten $4$ cares.

**a)** Quina és la probabilitat de treure $4$ cares en $5$ llançaments amb cada moneda?

**b)** Quina és la probabilitat que hàgim triat la moneda trucada?

## Tema 8. Inferència estadística

En aquests exercicis fem servir els valors crítics $1{,}645$ per al $90\,\%$ de confiança, $1{,}96$ per al $95\,\%$ i $2{,}58$ per al $99\,\%$. Per a les altres probabilitats, consulta la [taula de la distribució normal estàndard](https://albertcid-pa.github.io/Matematiques2BAT-MACS/probabilitat-estadistica/distribucions/07_taula-normal/).

### Població, mostra i mostreig

**8.1.**
Indica quina és la població, quina és la mostra i quin tipus de mostreig s'ha fet en cada cas:

**a)** Per controlar la qualitat dels $5000$ llums que fabrica en un dia, una empresa en tria el primer a l'atzar i, a partir d'aquest, un de cada $100$.

**b)** Una comarca té $12$ municipis. Per conèixer l'opinió dels seus habitants, es trien a l'atzar persones de cada municipi, en proporció a la població que té.

**c)** Una alumna vol saber quants llibres llegeixen els joves de la seva ciutat i ho pregunta als companys de l'equip de bàsquet.

**d)** D'una llista amb els $640$ socis d'un club, un ordinador en tria $50$ a l'atzar.

**8.2.**
Explica per què cada mostra pot estar esbiaixada i proposa una manera millor de triar-la:

**a)** Per estimar el temps mitjà que els habitants d'una ciutat triguen a arribar a la feina, es pregunta a $500$ persones en una estació de tren.

**b)** Una botiga vol conèixer la satisfacció dels seus clients i analitza les ressenyes que han deixat al web.

**8.3.**
Un centre educatiu té $450$ alumnes d'ESO, $180$ de batxillerat i $120$ de cicles formatius. Volem triar una mostra de $50$ alumnes.

**a)** Quants n'hem de triar de cada etapa si fem un mostreig estratificat proporcional?

**b)** Si fem un mostreig sistemàtic amb la llista de tots els alumnes, cada quants n'hem de triar un? Si el primer és el número $7$, quins són els dos següents? I l'últim?

### Distribució de la mitjana i de la proporció mostrals

**8.4.**
El pes de les taronges d'una finca segueix una distribució normal de mitjana $210\,\text{g}$ i desviació típica $30\,\text{g}$.

**a)** Quina és la probabilitat que una taronja pesi menys de $200\,\text{g}$?

**b)** Quina és la probabilitat que la mitjana dels pesos de $9$ taronges triades a l'atzar sigui inferior a $200\,\text{g}$?

**c)** Quina és la probabilitat que aquesta mitjana sigui entre $200$ i $220\,\text{g}$?

**8.5.**
La durada de les trucades a un servei d'atenció al client té una mitjana de $8$ minuts i una desviació típica de $5$ minuts, però no segueix una distribució normal.

**a)** Quina és la probabilitat que la durada mitjana de $100$ trucades triades a l'atzar superi els $9$ minuts?

**b)** Quina és la probabilitat que les $100$ trucades durin, entre totes, menys de $750$ minuts?

**c)** Podem calcular de la mateixa manera la probabilitat que la durada mitjana de $10$ trucades superi els $9$ minuts?

**8.6.**
El $10\,\%$ de la població és esquerrana. Triem $225$ persones a l'atzar.

**a)** Quina distribució segueix, aproximadament, la proporció de persones esquerranes de la mostra?

**b)** Quina és la probabilitat que aquesta proporció superi el $13\,\%$?

**c)** Quina és la probabilitat que sigui entre el $8$ i el $12\,\%$?

**8.7.**
La puntuació en un videojoc segueix una distribució normal de mitjana desconeguda $\mu$ i desviació típica $15$ punts. Volem estimar $\mu$ amb la mitjana d'una mostra.

**a)** Quina és la probabilitat que la mitjana de $9$ partides es diferenciï de $\mu$ en menys de $5$ punts?

**b)** I la de $36$ partides? Interpreta el resultat.

### Interval de confiança per a la mitjana

**8.8.**
Les pulsacions en repòs dels esportistes d'una federació segueixen una distribució normal de desviació típica $8$ pulsacions per minut. En una mostra de $16$ esportistes, la mitjana és de $72$ pulsacions per minut. Troba l'interval de confiança per a la mitjana de tota la federació:

**a)** del $90\,\%$;

**b)** del $95\,\%$;

**c)** del $99\,\%$.

**d)** Què passa amb l'amplada quan augmenta el nivell de confiança?

**8.9.**
Una guia turística diu que el preu mitjà del menú del migdia en una ciutat és de $14\,€$. En $9$ restaurants triats a l'atzar, els preus, en euros, són:

$$
14{,}5;\;13;\;15{,}5;\;16;\;14;\;15;\;13{,}5;\;16{,}5;\;17
$$

Suposem que el preu segueix una distribució normal de desviació típica $1{,}5\,€$.

**a)** Troba un interval de confiança del $95\,\%$ per al preu mitjà.

**b)** Podem afirmar que la dada de la guia és incorrecta?

**8.10.**
En una mostra aleatòria de $144$ adults d'una ciutat, la mitjana d'hores de son és de $6{,}8$ hores, amb una desviació típica d'$1{,}2$ hores. Un organisme de salut recomana dormir $7$ hores.

**a)** Troba un interval de confiança del $95\,\%$ per al temps mitjà de son dels adults de la ciutat. Podem afirmar que dormen, de mitjana, menys del que es recomana?

**b)** Repeteix l'exercici amb un nivell de confiança del $99\,\%$.

**c)** Per què la conclusió no és la mateixa?

**8.11.**
L'alçada de les plantes d'un hivernacle segueix una distribució normal de mitjana $80\,\text{cm}$ i desviació típica $5\,\text{cm}$.

**a)** Entre quins valors, centrats en la mitjana, hi ha l'alçada del $95\,\%$ de les plantes?

**b)** Canviem l'adob i triem a l'atzar $25$ plantes de la collita nova. Fan $82\,\text{cm}$ de mitjana. Suposant que la desviació típica és la mateixa, troba un interval de confiança del $95\,\%$ per a la nova mitjana.

**c)** Explica la diferència entre els dos intervals.

**d)** Podem afirmar que l'alçada mitjana ha canviat?

**8.12.**
A partir d'una mostra de $200$ famílies, s'ha obtingut que l'interval de confiança del $95\,\%$ per a la despesa mitjana mensual en electricitat és $[61;\,67]$, en euros. Digues si cada afirmació és certa o falsa i justifica-ho:

1. «El $95\,\%$ de les famílies gasta entre $61$ i $67\,€$ al mes.»
2. «La despesa mitjana de les $200$ famílies de la mostra és de $64\,€$.»
3. «Si repetim l'estudi amb moltes mostres, aproximadament el $95\,\%$ dels intervals contindrà la despesa mitjana real.»
4. «Amb les mateixes dades, l'interval del $99\,\%$ podria ser $[62;\,66]$.»
5. «Com que $65$ pertany a l'interval, hem demostrat que la despesa mitjana és de $65\,€$.»

**8.13.**
Tres marques de piles anuncien que duren $50$ hores de mitjana. La figura mostra els intervals de confiança del $95\,\%$ per a la durada mitjana de cadascuna, calculats amb una mostra de cada marca.

<figure markdown="span">
  ![Tres intervals sobre un eix d'hores: el de la marca A va de 46 a 49, el de la marca B va de 48 a 53 i el de la marca C va de 51 a 55; una línia vertical discontínua marca les 50 hores](../../img/inferencia/fig_8_6_tres_marques.svg?v=1){ width="560" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/inferencia/fig_8_6_tres_marques.tex">Figura 8.6.</a></strong> Intervals de confiança de l'exercici 8.13.</figcaption>
</figure>

**a)** Quina era la durada mitjana de les piles de cada mostra?

**b)** Què podem dir de l'anunci de cada marca?

**c)** Si la desviació típica és la mateixa per a totes tres, en quina s'ha fet servir la mostra més gran?

### Interval de confiança per a la proporció

**8.14.**
En una mostra aleatòria de $400$ persones d'una ciutat, $128$ fan servir la bicicleta per desplaçar-se.

**a)** Dona una estimació puntual de la proporció de persones de la ciutat que fan servir la bicicleta.

**b)** Troba un interval de confiança del $95\,\%$ per a aquesta proporció.

**c)** Troba'n un del $90\,\%$.

**8.15.**
Un proveïdor assegura que només el $5\,\%$ dels seus components és defectuós.

**a)** En una mostra aleatòria de $300$ components n'hem trobat $24$ de defectuosos. Troba un interval de confiança del $95\,\%$ per a la proporció de components defectuosos. Podem afirmar que el proveïdor s'equivoca?

**b)** Repetim el control amb $600$ components i en trobem $48$ de defectuosos. Què podem dir ara?

**c)** La proporció de les dues mostres és la mateixa. Per què la conclusió és diferent?

**8.16.**
En una prova pilot amb $40$ usuaris d'una aplicació, $3$ han tingut un error en instal·lar-la. Un informe dona l'interval de confiança del $95\,\%$ $[-0{,}0066;\,0{,}1566]$ per a la proporció d'usuaris que tindran l'error.

**a)** Quin valor de l'interval indica que alguna cosa no va bé?

**b)** Quina condició no s'ha comprovat?

### Error màxim i mida de la mostra

**8.17.**
Volem estimar la despesa setmanal mitjana en alimentació de les famílies d'un municipi. Per estudis anteriors sabem que la desviació típica és de $25\,€$.

**a)** Quantes famílies cal enquestar perquè l'error màxim sigui de $4\,€$, amb un nivell de confiança del $95\,\%$?

**b)** I perquè sigui de $2\,€$, amb el mateix nivell de confiança? Compara-ho amb el resultat anterior.

**c)** I perquè sigui de $4\,€$, amb un nivell de confiança del $99\,\%$?

**8.18.**
Volem estimar la proporció de joves d'una ciutat que fan voluntariat, amb un error màxim de $4$ punts percentuals i un nivell de confiança del $95\,\%$.

**a)** Quants joves cal enquestar si no tenim cap informació prèvia?

**b)** I si un estudi anterior va donar una proporció del $20\,\%$?

**8.19.**
La fitxa tècnica d'una enquesta diu: «$1200$ entrevistes; nivell de confiança del $95\,\%$; $\hat{p}=0{,}5$; error màxim de $\pm 2{,}83\,\%$».

**a)** Comprova que l'error és correcte.

**b)** L'enquesta també dona els resultats dels $300$ entrevistats més joves. Quin és l'error màxim en aquest grup, en les mateixes condicions? Quina relació té amb l'anterior?

**8.20.**
Amb una mostra de $100$ peces, d'una població normal amb desviació típica $20\,\text{g}$, s'ha estimat el pes mitjà amb un error màxim de $3{,}4\,\text{g}$.

**a)** Quin és el valor crític que s'ha fet servir?

**b)** Quin és el nivell de confiança?

### Problemes d'inferència

**8.21.**
A cada cabina d'un telefèric hi caben $8$ persones i el pes màxim permès és de $600\,\text{kg}$. El pes dels passatgers segueix una distribució normal de mitjana $70\,\text{kg}$ i desviació típica $12\,\text{kg}$. Triem $8$ passatgers a l'atzar.

**a)** Quina és la probabilitat que superin el pes màxim?

**b)** Un company ha calculat $P(X>75)$ amb $X\sim N(70,12)$ i ha obtingut $0{,}3372$. Quin error ha comès?

**8.22.**
Amb una enquesta s'ha obtingut que l'interval de confiança del $95\,\%$ per a la proporció de veïns que volen més zones verdes és $[0{,}42;\,0{,}50]$.

**a)** Quina és la proporció de la mostra? I l'error màxim?

**b)** Quantes persones es van enquestar, aproximadament?

**c)** L'ajuntament diu que la meitat dels veïns vol més zones verdes. L'enquesta ho desmenteix?

**8.23.**
Una botiga en línia ha enquestat $200$ clients triats a l'atzar. La valoració mitjana del servei és de $7{,}6$ punts sobre $10$, amb una desviació típica d'$1{,}5$ punts, i $150$ clients diuen que recomanarien la botiga.

**a)** Troba un interval de confiança del $95\,\%$ per a la valoració mitjana de tots els clients.

**b)** Troba un interval de confiança del $95\,\%$ per a la proporció de clients que recomanarien la botiga.

**c)** La botiga anuncia: «Els nostres clients ens valoren amb un $8$ de mitjana i el $80\,\%$ ens recomana». Què n'opines?

**8.24.**
Troba l'error de cada resolució i corregeix-la.

1. «En una mostra de $64$ bosses, el pes mitjà és de $500\,\text{g}$. Si $\sigma=16\,\text{g}$, l'interval del $95\,\%$ és $[500-1{,}96\cdot 16;\,500+1{,}96\cdot 16]=[468{,}64;\,531{,}36]$.»
2. «El $60\,\%$ d'una mostra de $150$ persones té mascota. L'interval del $95\,\%$ és $60\pm 1{,}96\sqrt{\frac{60\cdot(1-60)}{150}}$ i la calculadora dona error.»
3. «Per estimar una mitjana amb $\sigma=10$ i un error màxim d'$1{,}5$, al $95\,\%$ de confiança, $n=\left(\frac{1{,}96\cdot 10}{1{,}5}\right)^2\approx 170{,}7$. Per tant, calen $170$ persones.»

<div class="pdf-page-break"></div>

## Problemes PAU

Són problemes de les PAU de Matemàtiques Aplicades a les Ciències Socials de Catalunya, de la prova model de 2025 i dels exemples publicats per a la PAU de 2024. Cada enunciat n'indica la procedència. També hi ha problemes propis, marcats com a *problema d'entrenament de tipus PAU*, que no han sortit en cap prova.

!!! tip "Què es valora"
    Als criteris de correcció d'aquests problemes hi ha punts per definir els esdeveniments o la variable i interpretar les dades, per plantejar la fórmula i per obtenir el resultat. Per això, no comencis pels càlculs: escriu què significa cada lletra i què et demanen. En els problemes de probabilitat, pots fer servir un diagrama d'arbre o una taula. En els d'estadística, escriu la distribució amb els seus paràmetres i acaba amb una frase que interpreti el resultat.

### Unió i probabilitat condicionada

**PAU.PE.1.**
**Aficionats al cinema**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts)*. El Guiu i el Roc són uns grans aficionats al cinema i miren moltes pel·lícules de la plataforma a la qual estan subscrits. Els agrada tant que, si agafem una pel·lícula de la plataforma a l'atzar, la probabilitat que el Guiu l'hagi vista és de $0{,}5$, la probabilitat que el Roc l'hagi vista és de $0{,}6$ i la probabilitat que l'hagin vista tots dos és de $0{,}25$.

- **a)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que almenys un dels dos l'hagi vista. Calculeu també la probabilitat que l'hagi vista el Roc però no el Guiu. *[1,5 punts]*
- **b)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que el Guiu l'hagi vista si sabem que almenys un dels dos l'ha vista. *[1 punt]*

**PAU.PE.2.**
**Dos programes antivirus**

*(problema 1 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Un ordinador personal té operatius dos programes antivirus $A1$ i $A2$ que actuen simultàniament i de forma independent. Davant la presència d'un virus, el programa $A1$ el detecta amb una probabilitat de $0{,}9$ i el programa $A2$ el detecta amb una probabilitat de $0{,}8$. Calculeu de forma raonada:

- **a)** La probabilitat que un virus qualsevol sigui detectat. *[1 punt]*
- **b)** La probabilitat que un virus sigui detectat pel programa $A1$ i no per $A2$. *[0,75 punts]*
- **c)** Si un virus ha estat detectat, quina és la probabilitat que l'hagi detectat l'antivirus $A1$? *[0,75 punts]*

### Taules de contingència

**PAU.PE.3.**
**Estudiants d'una universitat**

*(apartats 4.1 de les opcions A i B de l'exercici 4 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts cada opció)*. La taula següent recull el nombre d'estudiants de grau (G), màster (M) i doctorat (D) matriculats a les tres facultats —Ciències (C), Enginyeria (E) i Lletres (L)— d'una petita universitat.

| Facultat | Grau (G) | Màster (M) | Doctorat (D) | Total |
|:--|:--|:--|:--|:--|
| Ciències (C) | $450$ | $172$ | $41$ | $663$ |
| Enginyeria (E) | $445$ | $178$ | $45$ | $668$ |
| Lletres (L) | $438$ | $183$ | $48$ | $669$ |
| Total | $1333$ | $533$ | $134$ | $2000$ |

**Opció A**

- **4.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que sigui un estudiant de doctorat de la Facultat de Lletres? Si escollim a l'atzar un estudiant que cursa un màster, quina és la probabilitat que estudiï a la Facultat d'Enginyeria? *[1,25 punts]*

**Opció B**

- **4.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que sigui un estudiant de màster de la Facultat de Ciències? Si escollim a l'atzar un estudiant de la Facultat d'Enginyeria, quina és la probabilitat que cursi un màster? *[1,25 punts]*

**PAU.PE.4.**
**Construcció d'un poliesportiu**

*(apartat b) de l'exercici 3 de la prova model de 2025, sèrie 0; 1,25 punts)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **b)** Al costat d'aquesta població hi ha dos pobles petits, que anomenarem A i B, que també es podrien beneficiar del poliesportiu. El poble A té en total $250$ habitants, dels quals $180$ estan a favor de la construcció i la resta en contra. El poble B té $175$ habitants dels quals $90$ estan a favor i la resta en contra. Escollim un individu a l'atzar d'entre tots els individus d'aquests dos pobles. Quina és la probabilitat que estigui a favor de la construcció del poliesportiu? Si sabem que aquest individu està a favor de la construcció del poliesportiu, quina és la probabilitat que sigui del poble A? *[1,25 punts]*

### Probabilitat total i teorema de Bayes

**PAU.PE.5.**
**Assignatura d'un màster**

*(apartat 3.1 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que aprovi l'assignatura? Si sabem que un estudiant ha aprovat l'assignatura, quina és la probabilitat que sigui de primer curs? *[1,25 punts]*

**PAU.PE.6.**
**Visita a un parc natural**

*(apartat a) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **a)** Sabem que el $60\,\%$ dels visitants hi accedeixen en cotxe, el $15\,\%$ en bicicleta i el $25\,\%$ restant a peu. També sabem que dels que hi arriben en cotxe el $80\,\%$ fan la ruta guiada, mentre que dels que hi arriben en bicicleta la fan el $60\,\%$ i dels que hi arriben a peu només la fan el $30\,\%$.

    Si escollim un visitant a l'atzar, quina és la probabilitat que faci la ruta guiada? Si sabem que ha fet la ruta guiada, quina és la probabilitat que hagi accedit al parc en cotxe? *[1,25 punts]*

**PAU.PE.7.**
**Fàbrica de cotxes**

*(apartats a) de les opcions A i B de l'exercici 4 de la convocatòria extraordinària de 2025, sèrie 3; 1,5 punts cada opció)*. Una empresa fabrica cotxes elèctrics i cotxes de motor de combustió. L'empresa té tres línies de fabricació: $L1$, $L2$ i $L3$. La taula següent mostra el nombre de vehicles de cada tipus que hi ha en aquest moment en cada línia. D'altra banda, sabem que el preu de venda dels vehicles elèctrics és de $40\,000\,€$ i el preu de venda dels vehicles de motor de combustió és de $30\,000\,€$.

| | Cotxes elèctrics | Cotxes de motor de combustió |
|:--|:--|:--|
| $L1$ | $20$ | $80$ |
| $L2$ | $30$ | $100$ |
| $L3$ | $40$ | $110$ |

El cost mitjà de manteniment i consum per cada $100\,\text{km}$ és d'$1\,€$ per als vehicles elèctrics i de $6\,€$ per als de motor de combustió.

El $2\,\%$ de la producció de vehicles de motor de combustió surt de l'empresa amb algun defecte, mentre que només l'$1\,\%$ dels vehicles elèctrics surt amb alguna tara.

**Opció A**

- **a)** Obteniu, mitjançant un producte de matrius, la matriu que expressa els ingressos per cada línia un cop s'hagin venut tots els cotxes.

    Si escollim a l'atzar un dels vehicles que hi ha ara a la fàbrica, quina és la probabilitat que sigui de motor de combustió si sabem que ha sortit defectuós? *[1,5 punts]*

**Opció B**

- **a)** Hi ha hagut una errada en el recompte de vehicles elèctrics de la $L2$. El valor $30$ de la taula de l'enunciat és erroni, però sabem que si es venguessin tots els vehicles de la $L2$, els ingressos d'aquesta línia serien de $3\,720\,000\,€$. Quants cotxes elèctrics hi ha realment a la $L2$?

    Si escollim a l'atzar un dels vehicles que hi ha ara a la $L2$, quina és la probabilitat que sigui de motor elèctric, si sabem que ha sortit defectuós? *[1,5 punts]*

**PAU.PE.8.**
**Inscripcions a un congrés**

*(opció A de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 1; 2,5 punts)*. Al Congrés Català d'Educació Matemàtica (C2EM), que se celebrarà a Lleida el proper mes de juliol, hi assistiran docents d'universitat, d'educació secundària i d'educació infantil i primària.

A hores d'ara, un $10\,\%$ dels docents inscrits són d'universitat, un $50\,\%$ són de secundària i la resta són d'infantil i primària. D'altra banda, un $40\,\%$ dels docents inscrits d'universitat, un $52\,\%$ dels docents inscrits de secundària i un $65\,\%$ dels docents inscrits d'infantil i primària són dones.

- **a)** Calculeu la probabilitat que una persona escollida a l'atzar d'entre tots els inscrits sigui una dona. Si d'entre totes les dones inscrites n'escollim una a l'atzar, quina probabilitat hi ha que sigui docent de secundària? *[1,25 punts]*
- **b)** Calculeu el nombre de docents que s'han inscrit al Congrés de cada nivell educatiu si sabem que en total hi ha $476$ dones inscrites. *[1,25 punts]*

**PAU.PE.9.**
**Revisió de bicicletes**

*(apartat a) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **a)** Si escollim una bicicleta a l'atzar, quina és la probabilitat que tingui algun tipus de problema que requereixi una revisió postvenda? Si la bicicleta escollida a l'atzar presenta algun tipus de problema que requereixi una revisió postvenda, quina és la probabilitat que sigui elèctrica? *[1,25 punts]*

**PAU.PE.10.**
**Abonats d'un centre esportiu**

*(qüestió 5 de la convocatòria extraordinària de 2024, sèrie 3; 2,5 punts)*. Un centre esportiu té dues zones: la zona de la piscina ($A1$) i la zona del gimnàs ($A2$). Els abonats han de triar a quina de les dues zones (només una) volen accedir i també si volen anar al centre esportiu en horari de matí (opció $B1$) o en horari de tarda (opció $B2$).

Si seleccionem un abonat del centre a l'atzar, sabem que la probabilitat que utilitzi la zona de la piscina és de $0{,}4$ i la probabilitat que utilitzi el gimnàs és de $0{,}6$. D'altra banda, la probabilitat que estigui abonat en horari de matí, si sabem que utilitza la zona de la piscina, és de $0{,}55$, mentre que la probabilitat que estigui abonat en horari de matí, si sabem que utilitza el gimnàs, és de $0{,}45$.

- **a)** Quina és la probabilitat que l'individu estigui abonat en horari de matí? *[1,25 punts]*
- **b)** Si sabem que està abonat en horari de matí, quina és la probabilitat que utilitzi la zona de piscina? *[1,25 punts]*

**PAU.PE.11.**
**Menú del dia i cafè**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 5; 2,5 punts)*. En una cafeteria, al migdia, ofereixen la possibilitat d'escollir entre el menú del dia (opció $A1$) o un plat combinat (opció $A2$). Alguns clients també prenen cafè (opció $B1$) i d'altres no (opció $B2$). Si seleccionem un client de la cafeteria a l'atzar, la probabilitat que esculli el menú del dia és de $0{,}6$ i la probabilitat que esculli un plat combinat és de $0{,}4$. D'altra banda, la probabilitat que prengui cafè si escull el menú del dia és de $0{,}75$, mentre que la probabilitat que prengui cafè si escull un plat combinat és de $0{,}5$.

- **a)** Quina és la probabilitat que el client prengui cafè? *[1,25 punts]*
- **b)** Quina és la probabilitat que hagi escollit el menú del dia si sabem que ha pres cafè? *[1,25 punts]*

### Distribució binomial

**PAU.PE.12.**
**Components electrònics**

*(problema 3 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els components electrònics produïts per una determinada empresa són defectuosos amb una probabilitat de $0{,}01$. L'empresa ven els components en paquets de $10$ i es compromet a retornar els diners si el paquet conté $2$ o més components defectuosos.

- **a)** Calculeu la probabilitat que et retornin els diners si compres un paquet de components. *[1,25 punts]*
- **b)** Una persona ha comprat $3$ paquets de components, quina és la probabilitat que li retornin els diners de, com a mínim, un dels paquets? *[1,25 punts]*

**PAU.PE.13.**
**Àrees de servei**

*(apartat b) de l'opció B de l'exercici 4 de la prova model de 2025, sèrie 0; 1,25 punts)*. Una pagesa contracta una empresa de conductors perquè li portin els tractors fins als pobles on han de treballar. Suposem que els conductors fan tot el trajecte a una velocitat constant.

- **b)** Suposem que durant el trajecte hi ha en total tres àrees de servei i, en cada una d'elles, el conductor decideix si s'atura a descansar una mica amb una probabilitat d'$\frac{1}{3}$, independentment de si s'ha aturat o no en les altres àrees. Calculeu quina és la probabilitat que no s'aturi cap vegada. Quina és la probabilitat que s'aturi exactament dues vegades? *[1,25 punts]*

**PAU.PE.14.**
**Inscripcions a activitats**

*(apartat 4.1 de l'opció A de l'exercici 4 de la convocatòria extraordinària de 2026, sèrie 2; 1,5 punts)*. Tres amics —la Carme, el Saïd i el Martí— van crear fa uns anys una petita associació dedicada a la divulgació de les matemàtiques. En aquesta associació organitzen tallers per a famílies, visiten escoles i instituts d'arreu del país, i imparteixen seminaris en línia.

El curs passat van dur a terme un total de $240$ activitats, repartides en $96$ tallers familiars, $84$ xerrades en escoles o instituts i $60$ seminaris en línia. Els dos primers tipus d'activitats són presencials, mentre que els seminaris en línia, evidentment, no ho són.

- **4.1.** Aquest curs, durant una setmana concreta, el formulari d'inscripció del web de l'associació rep $15$ inscripcions independents, cadascuna de les quals correspon a un dels tres tipus d'activitats. Suposant que la distribució de les inscripcions es manté com el curs passat, calculeu la probabilitat que exactament $10$ de les $15$ inscripcions siguin per a activitats presencials. Determineu el nombre esperat d'inscripcions a activitats presencials d'aquella setmana. *[1,5 punts]*

### Distribució normal i aproximació de la binomial

**PAU.PE.15.**
**Pes de les vaques**

*(apartat a) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1 punt)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **a)** Calculeu, de manera raonada, la probabilitat que si agafem a l'atzar una vaca frisona d'aquesta granja, el seu pes estigui entre $531$ i $629\,\text{kg}$. *[1 punt]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

**PAU.PE.16.**
**Pàgines web eficients**

*(apartat 3.1 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.1.** Suposem que, cada vegada que seleccionem una pàgina web per a la mostra, aquesta pot ser eficient (o no ser-ho) amb una probabilitat $p=0{,}5$ i que el fet que una pàgina sigui eficient (o no) és independent del fet que la resta de pàgines ho siguin (o no). Considerem la variable aleatòria $X$, que compta el nombre de pàgines, d'entre les $2500$ de la mostra, que són eficients. Quina distribució té la variable $X$? Calculeu la probabilitat que com a molt $1299$ pàgines siguin eficients. Per a fer-ho, utilitzeu l'aproximació per la distribució normal sense fer la correcció per continuïtat. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

### Problemes d'entrenament de distribucions

**PAU.PE.17.**
**Pots de melmelada**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una cooperativa envasa melmelada en dues línies. La línia A omple el $60\,\%$ dels pots i la línia B, la resta. El $2\,\%$ dels pots de la línia A i el $7\,\%$ dels de la línia B queden mal tancats.

- **a)** Triem un pot a l'atzar. Quina és la probabilitat que estigui mal tancat? Si està mal tancat, quina és la probabilitat que l'hagi omplert la línia B? *[1,25 punts]*
- **b)** Els pots de les dues línies es barregen i es venen en caixes de $20$. Suposem que els pots d'una caixa són independents. Una botiga retorna la caixa si hi troba dos pots mal tancats o més. Quina és la probabilitat que la retorni? De $500$ caixes, quantes esperem que es retornin? *[1,25 punts]*

**PAU.PE.18.**
**Servei d'ambulàncies**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triguen les ambulàncies d'una comarca a arribar al lloc de l'avís segueix una distribució normal de mitjana $11$ minuts i desviació típica $3$ minuts. Els temps de serveis diferents són independents.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

- **a)** Calcula la probabilitat que una ambulància trigui entre $5{,}12$ i $16{,}88$ minuts. Quina és la probabilitat que trigui més de $16{,}88$ minuts? *[1,25 punts]*
- **b)** Es considera que un servei arriba amb retard si triga més de $16{,}88$ minuts. Quina és la probabilitat que, de $10$ serveis, almenys un arribi amb retard? En un mes amb $400$ serveis, quants esperem que arribin amb retard? *[1,25 punts]*

**PAU.PE.19.**
**Lliuraments l'endemà**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una empresa de paqueteria assegura que el $90\,\%$ dels paquets arriba l'endemà de la comanda. Una associació de consumidors vol comprovar-ho i fa el seguiment de $900$ paquets triats a l'atzar.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(Z\leq 2)=0{,}9772$.

- **a)** Suposem que l'empresa diu la veritat i que els lliuraments són independents. Anomenem $X$ el nombre de paquets, entre els $900$, que arriben l'endemà. Quina distribució té $X$? Calcula la probabilitat que n'arribin, com a molt, $792$. Fes servir l'aproximació per la distribució normal sense la correcció de continuïtat. *[1,5 punts]*
- **b)** En el seguiment, només han arribat l'endemà $792$ paquets. Quin percentatge representen? A partir del resultat de l'apartat anterior, raona si les dades fan dubtar de l'afirmació de l'empresa. *[1 punt]*

### Interval per a la mitjana amb desviació típica coneguda

**PAU.PE.20.**
**Envasos de iogurt**

*(problema 5 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els envasos d'una marca determinada de iogurts indiquen que contenen de mitjana $150$ grams de iogurt. Hem comprat deu iogurts, n'hem pesat el contingut i hem obtingut les dades següents (en grams):

$$
148,\;149,\;147,\;146,\;149,\;146,\;149,\;148,\;149,\;149
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes dels iogurts, suposant que el pes segueix una distribució normal amb una desviació típica de $3$ grams. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*
- **b)** A partir del resultat obtingut en l'apartat anterior podem afirmar que la informació que hi ha a l'etiqueta és errònia? Justifiqueu la resposta. *[1 punt]*

**PAU.PE.21.**
**Autobusos a l'aeroport**

*(qüestió 6 de la convocatòria extraordinària de 2024, sèrie 3; 2,5 punts)*. Una empresa d'autobusos afirma que fa el trajecte entre l'aeroport i el centre de la ciutat en $30$ minuts. Hem obtingut una mostra del temps, en minuts, que ha trigat en $10$ trajectes escollits a l'atzar:

$$
33,\;29,\;28,\;31,\;34,\;35,\;32,\;29,\;37,\;35
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana del temps de trajecte, suposant que aquest temps segueix una distribució normal amb una desviació típica de $2$ minuts. *[1,5 punts]*
- **b)** A partir del resultat obtingut en l'apartat anterior, podem afirmar que la informació que proporciona l'empresa d'autobusos és errònia? Justifiqueu la resposta. *[1 punt]*

Nota: Recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Recordeu també que l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ quan la variància $\sigma^2$ és coneguda és donat per

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

**PAU.PE.22.**
**Canvi de farratge**

*(apartat b) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1,5 punts; l'apartat a) és el problema PAU.PE.15)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **b)** Creiem que un canvi en el tipus de farratge que es dona a les vaques n'ha modificat la mitjana del pes. Per a comprovar-ho, hem obtingut el pes d'una mostra de $10$ vaques de la granja escollides a l'atzar: $569$, $575$, $611$, $581$, $583$, $614$, $589$, $555$, $566$, $571$. Trobeu un interval de confiança del $95\,\%$ per a la mitjana del pes de les vaques, suposant que aquest pes segueix una distribució normal amb una desviació típica de $25\,\text{kg}$. A partir del resultat obtingut, podem afirmar que la mitjana del pes de les vaques ha canviat? Justifiqueu la resposta. *[1,5 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres normals amb la variància $\sigma^2$ coneguda) és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

**PAU.PE.23.**
**Paquets de pasta**

*(apartat b) de l'opció B de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; de l'enunciat comú només se'n reprodueix la part que fa referència a aquest apartat)*. Una fàbrica es dedica a elaborar pasta. […] Es fabrica i s'envasa la pasta. Posteriorment, es comprova que la pasta estigui ben feta i envasada correctament, i es verifica que els paquets pesin $500\,\text{g}$ de mitjana.

- **b)** En el control de qualitat, s'ha pres una mostra a l'atzar del pes en grams de $9$ paquets de pasta i s'han obtingut els valors següents: $501$, $506$, $497$, $495$, $503$, $491$, $512$, $505$, $499$. Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes del paquet de pasta, suposant que aquest pes segueix una distribució normal amb una desviació típica de $4\,\text{g}$. A partir d'aquestes dades, raoneu breument si podem afirmar que l'etiqueta que diu que els paquets són de $500\,\text{g}$ és incorrecta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.22.

### Interval per a la mitjana amb desviació típica desconeguda

**PAU.PE.24.**
**Temps a una xarxa social**

*(qüestió 6 de la convocatòria ordinària de 2024, sèrie 5; 2,5 punts)*. Es vol saber el temps mitjà, en minuts, que l'alumnat d'un institut passa diàriament connectat a una xarxa social determinada. S'ha seleccionat una mostra de $175$ estudiants i se'ls ha demanat aquesta dada. En aquesta mostra s'ha obtingut una mitjana de $90$ minuts, amb una desviació típica de $7$ minuts.

Nota: Per a resoldre aquest problema, recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$. Recordeu també que l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ quan la variància $\sigma^2$ és desconeguda i la mostra és gran és donat per

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per al temps mitjà que l'alumnat passa diàriament connectat a aquesta xarxa social. *[1 punt]*
- **b)** Construïu un interval de confiança del $99\,\%$ per al temps mitjà que l'alumnat passa diàriament connectat a aquesta xarxa social. Expliqueu per què aquest interval i el de l'apartat anterior són diferents i quina informació ens dona exactament cada un. *[1,5 punts]*

**PAU.PE.25.**
**Despesa a la cafeteria**

*(problema 6 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Es vol saber la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria de l'institut. S'ha seleccionat una mostra de $250$ estudiants i se'ls ha demanat aquesta dada. En aquesta mostra hem obtingut una despesa mitjana de $5$ euros, amb una desviació típica d'$1{,}5$. Per resoldre aquest problema recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$.

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **b)** Construïu un interval de confiança del $99\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **c)** Expliqueu perquè els dos intervals anteriors són diferents i quina informació ens dona exactament cada un d'ells. *[0,5 punts]*

**PAU.PE.26.**
**Temps al parc natural**

*(apartat b) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts; l'apartat a) és el problema PAU.PE.6)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **b)** Volem fer un estudi del temps que passen de mitjana els visitants dins del parc. Hem preguntat a $100$ visitants quanta estona han estat dins del parc i hem obtingut una mitjana de $231$ minuts amb una desviació típica de $32$ minuts. Construïu un interval de confiança del $95\,\%$ per al temps mitjà que passen els visitants dins del parc. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres grans amb la variància $\sigma^2$ desconeguda) és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

**PAU.PE.27.**
**Temps de càrrega**

*(apartat 3.2 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.16)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.2.** En la mostra de $n=2500$ pàgines web, hem obtingut una mitjana mostral del temps de càrrega de $\bar{x}=2{,}95$ segons i una desviació típica mostral de $s=0{,}38$ segons. Construïu un interval de confiança del $95\,\%$ per al temps mitjà de càrrega de les pàgines web que gestiona l'empresa. A partir de l'interval obtingut, què podem dir sobre l'afirmació de l'empresa que almenys el $50\,\%$ de les pàgines web que gestiona són eficients? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.26.

### Interval per a la proporció

**PAU.PE.28.**
**Parlar anglès**

*(problema 4 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Volem conèixer el percentatge de persones que parlen anglès en una població determinada. Prenem una mostra aleatòria de $500$ persones de les quals resulta que $189$ parlen anglès.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que parlen anglès en aquella població. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que parlen anglès en aquella població. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*

**PAU.PE.29.**
**Poliesportiu municipal**

*(qüestió 6 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts; l'interval es torna a demanar a l'exercici 3 de la prova model de 2025, l'altre apartat del qual és el problema PAU.PE.4)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que estan a favor de la construcció del poliesportiu. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que estan a favor de la construcció del poliesportiu en aquesta població. *[1,5 punts]*

Nota: Recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Recordeu també que, per a mostres grans, l'interval de confiança per a una proporció amb un nivell de confiança $\gamma\in(0,1)$ és donat per

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

**PAU.PE.30.**
**Revisió de bicicletes elèctriques**

*(apartat b) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; l'apartat a) és el problema PAU.PE.9)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **b)** El responsable de qualitat creu que la dada segons la qual un $15\,\%$ de bicicletes elèctriques tenen algun problema que requereix el servei postvenda ha quedat desfasada. Considera que actualment tant la tecnologia com els controls de qualitat previs han millorat molt i aquesta proporció ha disminuït. Per a comprovar-ho, pren una mostra de $100$ bicicletes elèctriques que ha venut en els darrers mesos i observa que només $8$ han requerit una revisió postvenda. A partir d'aquestes dades, trobeu un interval de confiança del $95\,\%$ per a la proporció de bicicletes elèctriques que tenen algun problema i requereixen una revisió postvenda. A partir del resultat obtingut, podem afirmar que aquesta proporció ha disminuït? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

**PAU.PE.31.**
**Nou mètode d'ensenyament**

*(apartat 3.2 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.5)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.2.** El professor vol estimar la nova proporció d'estudiants que aproven l'assignatura després d'introduir un nou mètode d'ensenyament. Per fer-ho, selecciona una mostra aleatòria de $n=80$ estudiants i observa que $55$ d'ells han aprovat. Trobeu un interval de confiança del $95\,\%$ per a la proporció $p$ d'aprovats amb el nou mètode. L'interval obtingut permet afirmar que el nou mètode ha millorat la taxa d'aprovats respecte de la situació anterior? Raoneu la resposta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

### Problemes d'entrenament d'inferència

**PAU.PE.32.**
**Transport universitari**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El $35\,\%$ dels estudiants d'un campus viu fora de la ciutat. Van al campus amb autobús el $80\,\%$ dels que viuen fora i el $20\,\%$ dels que viuen a la ciutat.

- **a)** Triem un estudiant a l'atzar. Quina és la probabilitat que vagi al campus amb autobús? Si hi va amb autobús, quina és la probabilitat que visqui fora de la ciutat? *[1,25 punts]*
- **b)** La universitat ha aconseguit que hi passin més autobusos. Uns mesos després, pregunta a $200$ estudiants triats a l'atzar com van al campus i $104$ responen que amb autobús. Troba un interval de confiança del $95\,\%$ per a la proporció actual d'estudiants que hi van amb autobús. Podem afirmar que aquesta proporció ha augmentat? Raona la resposta. *[1,25 punts]*

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la proporció (mostres grans) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

**PAU.PE.33.**
**Menjar a domicili**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triga un restaurant a lliurar les comandes a domicili segueix una distribució normal de mitjana $28$ minuts i desviació típica $4$ minuts.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la mitjana (mostres normals amb la variància $\sigma^2$ coneguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

- **a)** Calcula, de manera raonada, la probabilitat que una comanda trigui entre $20{,}16$ i $35{,}84$ minuts. *[1 punt]*
- **b)** El restaurant ha canviat el sistema de repartiment i ha mesurat el temps de $8$ comandes triades a l'atzar, en minuts: $25$, $23$, $28$, $24$, $26$, $22$, $27$, $25$. Suposem que el temps continua seguint una distribució normal de desviació típica $4$ minuts. Troba un interval de confiança del $95\,\%$ per al temps mitjà de lliurament. Podem afirmar que el temps mitjà ha disminuït? *[1,5 punts]*

**PAU.PE.34.**
**Residus de les llars**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Un ajuntament vol conèixer la quantitat mitjana de residus que genera una llar en una setmana. En una mostra aleatòria de $225$ llars, la mitjana ha estat de $8{,}4\,\text{kg}$, amb una desviació típica d'$1{,}8\,\text{kg}$.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$, i que l'interval de confiança per a la mitjana (mostres grans amb la variància $\sigma^2$ desconeguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

- **a)** Construeix els intervals de confiança del $95\,\%$ i del $99\,\%$ per a la quantitat mitjana de residus per llar. Quin és més ample? Per què? *[1,25 punts]*
- **b)** Un informe afirma que la mitjana és de $8{,}6\,\text{kg}$. Amb un nivell de confiança del $95\,\%$, el podem desmentir? I si la mateixa mitjana i la mateixa desviació típica s'haguessin obtingut amb una mostra de $900$ llars? Raona les respostes. *[1,25 punts]*

!!! note "Recursos per continuar practicant"

    **PAU de Catalunya**

    - [Examenselectivitat — Matemàtiques CC.SS.](https://examenselectivitat.cat/selectivitat/Matem%C3%A0tiques%20CC.SS./): problemes classificats per temes.
    - [Selecat](https://www.selecat.cat/): exàmens classificats per anys i convocatòries.
    - [Canal Universitats](https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/matematiques-aplicades-cc/): models d'examen i criteris de correcció oficials.

    **Proves d'altres comunitats**

    - [Toomates](https://www.toomates.net/): recopilatoris de proves PAU de diferents comunitats.
    - [Exámenes de PAU](https://www.examenesdepau.com/): cercador de proves per comunitat, assignatura, any i convocatòria.

    Les proves d'altres comunitats són útils per practicar, però els continguts, l'estructura i els criteris de correcció poden diferir dels de les PAU de Catalunya.
