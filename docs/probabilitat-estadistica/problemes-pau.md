# Problemes PAU de probabilitat i estadística {.pdf-exercise-collection}

En aquesta pàgina tens problemes de probabilitat de les PAU de Matemàtiques Aplicades a les Ciències Socials de Catalunya. També n'hi ha un de la prova model de 2025 i un dels exemples publicats per a la PAU de 2024; cada enunciat n'indica la procedència. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

!!! tip "Què es valora"
    Als criteris de correcció d'aquests problemes hi ha punts per definir els esdeveniments i interpretar les dades, per plantejar la fórmula i per obtenir el resultat. Per això, no comencis pels càlculs: escriu què significa cada lletra i quina probabilitat et demanen. Pots fer servir un diagrama d'arbre o una taula.

## Tema 6. Probabilitat i teorema de Bayes

### Unió i probabilitat condicionada

**PAU.PE.1.**
**Aficionats al cinema**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts)*. El Guiu i el Roc són uns grans aficionats al cinema i miren moltes pel·lícules de la plataforma a la qual estan subscrits. Els agrada tant que, si agafem una pel·lícula de la plataforma a l'atzar, la probabilitat que el Guiu l'hagi vista és de $0{,}5$, la probabilitat que el Roc l'hagi vista és de $0{,}6$ i la probabilitat que l'hagin vista tots dos és de $0{,}25$.

- **a)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que almenys un dels dos l'hagi vista. Calculeu també la probabilitat que l'hagi vista el Roc però no el Guiu. *[1,5 punts]*
- **b)** Si triem una pel·lícula a l'atzar, calculeu la probabilitat que el Guiu l'hagi vista si sabem que almenys un dels dos l'ha vista. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.1"
    Anomenem $G$: «el Guiu ha vist la pel·lícula» i $R$: «el Roc ha vist la pel·lícula». Les dades són

    $$
    P(G)=0{,}5
    \qquad
    P(R)=0{,}6
    \qquad
    P(G\cap R)=0{,}25
    $$

    **Apartat a**

    «Almenys un dels dos l'ha vista» és la unió:

    $$
    P(G\cup R)=P(G)+P(R)-P(G\cap R)=0{,}5+0{,}6-0{,}25=0{,}85
    $$

    «L'ha vista el Roc però no el Guiu» és $R\cap\overline{G}$:

    $$
    P(R\cap\overline{G})=P(R)-P(G\cap R)=0{,}6-0{,}25=0{,}35
    $$

    La probabilitat que almenys un dels dos l'hagi vista és $0{,}85$ i la probabilitat que l'hagi vista el Roc però no el Guiu és $0{,}35$.

    **Apartat b**

    La condició és $G\cup R$. Si el Guiu l'ha vista, segur que l'ha vista almenys un dels dos. Per tant, $G\cap(G\cup R)=G$:

    $$
    P(G\mid G\cup R)=\frac{P\big(G\cap(G\cup R)\big)}{P(G\cup R)}=\frac{P(G)}{P(G\cup R)}=\frac{0{,}5}{0{,}85}\approx 0{,}5882
    $$

    Si sabem que almenys un dels dos l'ha vista, la probabilitat que l'hagi vista el Guiu és $0{,}5882$.

    **Comprovació:** les quatre regions de la figura PAU.PE.1 sumen $0{,}25+0{,}25+0{,}35+0{,}15=1$.

    <figure markdown="span">
      ![Diagrama de Venn amb les probabilitats 0,25 només el Guiu, 0,25 tots dos, 0,35 només el Roc i 0,15 cap dels dos](../img/probabilitat/fig_pau_pe_1_aficionats_cinema.svg?v=1){ width="430" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_1_aficionats_cinema.tex">Figura PAU.PE.1.</a></strong> Probabilitat de cada regió.</figcaption>
    </figure>

---

**PAU.PE.2.**
**Dos programes antivirus**

*(problema 1 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Un ordinador personal té operatius dos programes antivirus $A1$ i $A2$ que actuen simultàniament i de forma independent. Davant la presència d'un virus, el programa $A1$ el detecta amb una probabilitat de $0{,}9$ i el programa $A2$ el detecta amb una probabilitat de $0{,}8$. Calculeu de forma raonada:

- **a)** La probabilitat que un virus qualsevol sigui detectat. *[1 punt]*
- **b)** La probabilitat que un virus sigui detectat pel programa $A1$ i no per $A2$. *[0,75 punts]*
- **c)** Si un virus ha estat detectat, quina és la probabilitat que l'hagi detectat l'antivirus $A1$? *[0,75 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.2"
    Anomenem $A_1$: «el programa $A1$ detecta el virus» i $A_2$: «el programa $A2$ detecta el virus». Sabem que $P(A_1)=0{,}9$, que $P(A_2)=0{,}8$ i que són **independents**.

    **Apartat a**

    El virus és detectat si el detecta almenys un dels dos programes, és a dir, si passa $A_1\cup A_2$. Com que són independents,

    $$
    P(A_1\cap A_2)=P(A_1)\,P(A_2)=0{,}9\cdot 0{,}8=0{,}72
    $$

    $$
    P(A_1\cup A_2)=P(A_1)+P(A_2)-P(A_1\cap A_2)=0{,}9+0{,}8-0{,}72=0{,}98
    $$

    La probabilitat que el virus sigui detectat és $0{,}98$.

    **Comprovació:** el contrari és que no el detecti cap dels dos, i $1-0{,}1\cdot 0{,}2=0{,}98$.

    **Apartat b**

    Si $A_1$ i $A_2$ són independents, també ho són $A_1$ i $\overline{A_2}$:

    $$
    P(A_1\cap\overline{A_2})=P(A_1)\,P(\overline{A_2})=0{,}9\cdot(1-0{,}8)=0{,}9\cdot 0{,}2=0{,}18
    $$

    La probabilitat que el detecti $A1$ i no $A2$ és $0{,}18$.

    **Apartat c**

    La condició és que el virus ha estat detectat, $A_1\cup A_2$. Com que $A_1\cap(A_1\cup A_2)=A_1$,

    $$
    P(A_1\mid A_1\cup A_2)=\frac{P(A_1)}{P(A_1\cup A_2)}=\frac{0{,}9}{0{,}98}\approx 0{,}9184
    $$

    Si el virus ha estat detectat, la probabilitat que l'hagi detectat $A1$ és $0{,}9184$.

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

??? example "Mostra la solució pas a pas del problema PAU.PE.3"
    Fem servir les lletres de la taula per anomenar els esdeveniments: $M$: «cursa un màster», $D$: «cursa un doctorat», $C$: «és de la Facultat de Ciències», $E$: «és de la Facultat d'Enginyeria» i $L$: «és de la Facultat de Lletres».

    **Opció A**

    Triem entre els $2000$ estudiants i n'hi ha $48$ que fan el doctorat a Lletres:

    $$
    P(D\cap L)=\frac{48}{2000}=0{,}024
    $$

    A la segona pregunta, ja sabem que l'estudiant cursa un màster. Ens fixem només en la columna $M$, que en té $533$:

    $$
    P(E\mid M)=\frac{178}{533}\approx 0{,}3340
    $$

    La probabilitat que sigui un estudiant de doctorat de Lletres és $0{,}024$. Si cursa un màster, la probabilitat que sigui d'Enginyeria és $0{,}3340$.

    **Opció B**

    Triem entre els $2000$ estudiants i n'hi ha $172$ que fan un màster a Ciències:

    $$
    P(M\cap C)=\frac{172}{2000}=0{,}086
    $$

    A la segona pregunta, ja sabem que l'estudiant és d'Enginyeria. Ens fixem només en la fila $E$, que en té $668$:

    $$
    P(M\mid E)=\frac{178}{668}\approx 0{,}2665
    $$

    La probabilitat que sigui un estudiant de màster de Ciències és $0{,}086$. Si és d'Enginyeria, la probabilitat que cursi un màster és $0{,}2665$.

    **Observació:** $P(E\mid M)$ i $P(M\mid E)$ tenen el mateix numerador, els $178$ estudiants de màster d'Enginyeria, però no el mateix denominador.

---

**PAU.PE.4.**
**Construcció d'un poliesportiu**

*(apartat b) de l'exercici 3 de la prova model de 2025, sèrie 0; 1,25 punts)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **b)** Al costat d'aquesta població hi ha dos pobles petits, que anomenarem A i B, que també es podrien beneficiar del poliesportiu. El poble A té en total $250$ habitants, dels quals $180$ estan a favor de la construcció i la resta en contra. El poble B té $175$ habitants dels quals $90$ estan a favor i la resta en contra. Escollim un individu a l'atzar d'entre tots els individus d'aquests dos pobles. Quina és la probabilitat que estigui a favor de la construcció del poliesportiu? Si sabem que aquest individu està a favor de la construcció del poliesportiu, quina és la probabilitat que sigui del poble A? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.4"
    L'apartat no fa servir les dades de la mostra de $350$ persones, que corresponen a l'altra població.

    Anomenem $A$: «és del poble A», $B$: «és del poble B» i $F$: «està a favor de la construcció». Com que coneixem el nombre d'habitants, fem una taula de contingència:

    | | $F$ | $\overline{F}$ | Total |
    |:---|:---:|:---:|:---:|
    | $A$ | $180$ | $70$ | $250$ |
    | $B$ | $90$ | $85$ | $175$ |
    | **Total** | $270$ | $155$ | $425$ |

    Estan a favor $270$ dels $425$ habitants:

    $$
    P(F)=\frac{270}{425}=\frac{54}{85}\approx 0{,}6353
    $$

    Si sabem que està a favor, ens fixem només en la columna $F$:

    $$
    P(A\mid F)=\frac{180}{270}=\frac{2}{3}\approx 0{,}6667
    $$

    La probabilitat que estigui a favor és $0{,}6353$. Si està a favor, la probabilitat que sigui del poble A és $0{,}6667$.

    **Una altra manera de resoldre-ho**

    Amb la probabilitat total i el teorema de Bayes obtenim els mateixos resultats:

    $$
    P(F)=P(A)\,P(F\mid A)+P(B)\,P(F\mid B)=\frac{250}{425}\cdot\frac{180}{250}+\frac{175}{425}\cdot\frac{90}{175}=\frac{180}{425}+\frac{90}{425}=\frac{270}{425}
    $$

    $$
    P(A\mid F)=\frac{P(A\cap F)}{P(F)}=\frac{180/425}{270/425}=\frac{180}{270}=\frac{2}{3}
    $$

### Probabilitat total i teorema de Bayes

**PAU.PE.5.**
**Assignatura d'un màster**

*(apartat 3.1 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.1.** Si escollim un estudiant a l'atzar, quina és la probabilitat que aprovi l'assignatura? Si sabem que un estudiant ha aprovat l'assignatura, quina és la probabilitat que sigui de primer curs? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.5"
    Anomenem $C_1$: «és de primer curs», $C_2$: «és de segon curs» i $A$: «aprova l'assignatura». Les dades són

    $$
    P(C_1)=0{,}7
    \qquad
    P(C_2)=1-0{,}7=0{,}3
    \qquad
    P(A\mid C_1)=0{,}6
    \qquad
    P(A\mid C_2)=0{,}85
    $$

    A la figura PAU.PE.2 les tenim organitzades en un diagrama d'arbre.

    <figure markdown="span">
      ![Diagrama d'arbre amb el curs dels estudiants i si aproven l'assignatura](../img/probabilitat/fig_pau_pe_2_assignatura_master.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_2_assignatura_master.tex">Figura PAU.PE.2.</a></strong> Camins que acaben en un aprovat.</figcaption>
    </figure>

    Apliquem la probabilitat total, és a dir, sumem els camins que acaben en $A$:

    $$
    P(A)=P(C_1)\,P(A\mid C_1)+P(C_2)\,P(A\mid C_2)=0{,}7\cdot 0{,}6+0{,}3\cdot 0{,}85=0{,}42+0{,}255=0{,}675
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C_1\mid A)=\frac{P(C_1\cap A)}{P(A)}=\frac{0{,}42}{0{,}675}\approx 0{,}6222
    $$

    La probabilitat que un estudiant aprovi és $0{,}675$. Si ha aprovat, la probabilitat que sigui de primer curs és $0{,}6222$.

---

**PAU.PE.6.**
**Visita a un parc natural**

*(apartat a) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **a)** Sabem que el $60\,\%$ dels visitants hi accedeixen en cotxe, el $15\,\%$ en bicicleta i el $25\,\%$ restant a peu. També sabem que dels que hi arriben en cotxe el $80\,\%$ fan la ruta guiada, mentre que dels que hi arriben en bicicleta la fan el $60\,\%$ i dels que hi arriben a peu només la fan el $30\,\%$.

    Si escollim un visitant a l'atzar, quina és la probabilitat que faci la ruta guiada? Si sabem que ha fet la ruta guiada, quina és la probabilitat que hagi accedit al parc en cotxe? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.6"
    Anomenem $C$: «hi accedeix en cotxe», $B$: «hi accedeix en bicicleta», $A$: «hi accedeix a peu» i $R$: «fa la ruta guiada». Les dades de la ruta guiada són percentatges de cada grup i, per tant, probabilitats condicionades:

    $$
    P(C)=0{,}6
    \qquad
    P(B)=0{,}15
    \qquad
    P(A)=0{,}25
    $$

    $$
    P(R\mid C)=0{,}8
    \qquad
    P(R\mid B)=0{,}6
    \qquad
    P(R\mid A)=0{,}3
    $$

    Les representem en el diagrama d'arbre de la figura PAU.PE.3.

    <figure markdown="span">
      ![Diagrama d'arbre amb la manera d'accedir al parc i si el visitant fa la ruta guiada](../img/probabilitat/fig_pau_pe_3_parc_natural.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_pau_pe_3_parc_natural.tex">Figura PAU.PE.3.</a></strong> Camins que acaben en la ruta guiada.</figcaption>
    </figure>

    Sumem els tres camins que acaben en $R$:

    $$
    \begin{aligned}
    P(R)&=P(C)\,P(R\mid C)+P(B)\,P(R\mid B)+P(A)\,P(R\mid A)\\
    &=0{,}6\cdot 0{,}8+0{,}15\cdot 0{,}6+0{,}25\cdot 0{,}3\\
    &=0{,}48+0{,}09+0{,}075=0{,}645
    \end{aligned}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C\mid R)=\frac{P(C\cap R)}{P(R)}=\frac{0{,}48}{0{,}645}\approx 0{,}7442
    $$

    La probabilitat que un visitant faci la ruta guiada és $0{,}645$. Si l'ha feta, la probabilitat que hagi accedit al parc en cotxe és $0{,}7442$.

---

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

??? example "Mostra la solució pas a pas del problema PAU.PE.7"
    Anomenem $C$: «el vehicle és de motor de combustió» i $D$: «el vehicle és defectuós». Aleshores, $\overline{C}$ és «el vehicle és elèctric». En totes dues opcions,

    $$
    P(D\mid C)=0{,}02
    \qquad
    P(D\mid\overline{C})=0{,}01
    $$

    **Opció A**

    Escrivim el nombre de vehicles en una matriu, amb les línies a les files i els tipus de vehicle a les columnes, i els preus en una matriu columna amb el mateix ordre. El producte dona els ingressos de cada línia:

    $$
    \begin{pmatrix}
    20&80\\
    30&100\\
    40&110
    \end{pmatrix}
    \begin{pmatrix}40\,000\\30\,000\end{pmatrix}
    =
    \begin{pmatrix}
    800\,000+2\,400\,000\\
    1\,200\,000+3\,000\,000\\
    1\,600\,000+3\,300\,000
    \end{pmatrix}
    =
    \begin{array}{cc}
    \begin{array}{c}L1\\L2\\L3\end{array}
    &
    \begin{pmatrix}3\,200\,000\\4\,200\,000\\4\,900\,000\end{pmatrix}
    \end{array}
    $$

    La línia $L1$ ingressarà $3\,200\,000\,€$; la $L2$, $4\,200\,000\,€$, i la $L3$, $4\,900\,000\,€$.

    Per calcular la probabilitat, comptem els vehicles de tota la fàbrica. N'hi ha $20+30+40=90$ d'elèctrics i $80+100+110=290$ de combustió, $380$ en total:

    $$
    P(C)=\frac{290}{380}
    \qquad
    P(\overline{C})=\frac{90}{380}
    $$

    Calculem la probabilitat total que sigui defectuós:

    $$
    P(D)=\frac{290}{380}\cdot 0{,}02+\frac{90}{380}\cdot 0{,}01=\frac{5{,}8}{380}+\frac{0{,}9}{380}=\frac{6{,}7}{380}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(C\mid D)=\frac{P(C\cap D)}{P(D)}=\frac{5{,}8/380}{6{,}7/380}=\frac{5{,}8}{6{,}7}\approx 0{,}8657
    $$

    Si el vehicle ha sortit defectuós, la probabilitat que sigui de motor de combustió és $0{,}8657$.

    **Opció B**

    Anomenem $x$ el nombre de cotxes elèctrics de la $L2$. Els $100$ cotxes de combustió són correctes:

    $$
    40\,000x+100\cdot 30\,000=3\,720\,000
    \quad\Longrightarrow\quad
    40\,000x=720\,000
    \quad\Longrightarrow\quad
    x=18
    $$

    A la $L2$ hi ha realment $18$ cotxes elèctrics. Per tant, hi ha $118$ vehicles i

    $$
    P(C)=\frac{100}{118}
    \qquad
    P(\overline{C})=\frac{18}{118}
    $$

    Calculem la probabilitat total que sigui defectuós:

    $$
    P(D)=\frac{100}{118}\cdot 0{,}02+\frac{18}{118}\cdot 0{,}01=\frac{2}{118}+\frac{0{,}18}{118}=\frac{2{,}18}{118}
    $$

    Apliquem el teorema de Bayes:

    $$
    P(\overline{C}\mid D)=\frac{P(\overline{C}\cap D)}{P(D)}=\frac{0{,}18/118}{2{,}18/118}=\frac{0{,}18}{2{,}18}\approx 0{,}0826
    $$

    Si el vehicle ha sortit defectuós, la probabilitat que sigui elèctric és $0{,}0826$.

    **Observació:** si s'arrodoneixen $P(C)$ i $P(\overline{C})$ a quatre decimals abans d'aplicar Bayes, surt $0{,}0825$. Per evitar aquesta diferència, convé treballar amb les fraccions.

---

**PAU.PE.8.**
**Inscripcions a un congrés**

*(opció A de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 1; 2,5 punts)*. Al Congrés Català d'Educació Matemàtica (C2EM), que se celebrarà a Lleida el proper mes de juliol, hi assistiran docents d'universitat, d'educació secundària i d'educació infantil i primària.

A hores d'ara, un $10\,\%$ dels docents inscrits són d'universitat, un $50\,\%$ són de secundària i la resta són d'infantil i primària. D'altra banda, un $40\,\%$ dels docents inscrits d'universitat, un $52\,\%$ dels docents inscrits de secundària i un $65\,\%$ dels docents inscrits d'infantil i primària són dones.

- **a)** Calculeu la probabilitat que una persona escollida a l'atzar d'entre tots els inscrits sigui una dona. Si d'entre totes les dones inscrites n'escollim una a l'atzar, quina probabilitat hi ha que sigui docent de secundària? *[1,25 punts]*
- **b)** Calculeu el nombre de docents que s'han inscrit al Congrés de cada nivell educatiu si sabem que en total hi ha $476$ dones inscrites. *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.8"
    Anomenem $D$: «és una dona», $U$: «és docent d'universitat», $S$: «és docent de secundària» i $I$: «és docent d'infantil i primària». Els docents d'infantil i primària són el $100\,\%-10\,\%-50\,\%=40\,\%$. Les dades són

    $$
    P(U)=0{,}1
    \qquad
    P(S)=0{,}5
    \qquad
    P(I)=0{,}4
    $$

    $$
    P(D\mid U)=0{,}4
    \qquad
    P(D\mid S)=0{,}52
    \qquad
    P(D\mid I)=0{,}65
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(D)&=P(U)\,P(D\mid U)+P(S)\,P(D\mid S)+P(I)\,P(D\mid I)\\
    &=0{,}1\cdot 0{,}4+0{,}5\cdot 0{,}52+0{,}4\cdot 0{,}65\\
    &=0{,}04+0{,}26+0{,}26=0{,}56
    \end{aligned}
    $$

    A la segona pregunta, triem només entre les dones. La condició és $D$ i apliquem el teorema de Bayes:

    $$
    P(S\mid D)=\frac{P(S\cap D)}{P(D)}=\frac{0{,}26}{0{,}56}\approx 0{,}4643
    $$

    La probabilitat que sigui una dona és $0{,}56$. Si triem una de les dones, la probabilitat que sigui docent de secundària és $0{,}4643$.

    **Apartat b**

    Anomenem $n$ el nombre total d'inscrits. Segons l'apartat anterior, el $56\,\%$ són dones:

    $$
    0{,}56n=476
    \quad\Longrightarrow\quad
    n=\frac{476}{0{,}56}=850
    $$

    Apliquem el percentatge de cada nivell educatiu:

    - universitat: $0{,}1\cdot 850=85$ docents;
    - secundària: $0{,}5\cdot 850=425$ docents;
    - infantil i primària: $0{,}4\cdot 850=340$ docents.

    **Comprovació:** el nombre de dones és $0{,}4\cdot 85+0{,}52\cdot 425+0{,}65\cdot 340=34+221+221=476$.

---

**PAU.PE.9.**
**Revisió de bicicletes**

*(apartat a) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **a)** Si escollim una bicicleta a l'atzar, quina és la probabilitat que tingui algun tipus de problema que requereixi una revisió postvenda? Si la bicicleta escollida a l'atzar presenta algun tipus de problema que requereixi una revisió postvenda, quina és la probabilitat que sigui elèctrica? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.9"
    Anomenem $L$: «la bicicleta és elèctrica» i $R$: «té un problema que requereix una revisió postvenda». Aleshores, $\overline{L}$ és «la bicicleta és convencional» i

    $$
    P(L)=0{,}75
    \qquad
    P(\overline{L})=0{,}25
    \qquad
    P(R\mid L)=0{,}15
    \qquad
    P(R\mid\overline{L})=0{,}05
    $$

    Apliquem la probabilitat total:

    $$
    P(R)=P(L)\,P(R\mid L)+P(\overline{L})\,P(R\mid\overline{L})=0{,}75\cdot 0{,}15+0{,}25\cdot 0{,}05=0{,}1125+0{,}0125=0{,}125
    $$

    Apliquem el teorema de Bayes:

    $$
    P(L\mid R)=\frac{P(L\cap R)}{P(R)}=\frac{0{,}1125}{0{,}125}=0{,}9
    $$

    La probabilitat que una bicicleta requereixi una revisió és $0{,}125$. Si la requereix, la probabilitat que sigui elèctrica és $0{,}9$.

    **Interpretació:** les bicicletes elèctriques són el $75\,\%$ de la producció, però el $90\,\%$ de les que requereixen una revisió, perquè tenen problemes més sovint.

---

**PAU.PE.10.**
**Abonats d'un centre esportiu**

*(qüestió 5 de la convocatòria extraordinària de 2024, sèrie 3; 2,5 punts)*. Un centre esportiu té dues zones: la zona de la piscina ($A1$) i la zona del gimnàs ($A2$). Els abonats han de triar a quina de les dues zones (només una) volen accedir i també si volen anar al centre esportiu en horari de matí (opció $B1$) o en horari de tarda (opció $B2$).

Si seleccionem un abonat del centre a l'atzar, sabem que la probabilitat que utilitzi la zona de la piscina és de $0{,}4$ i la probabilitat que utilitzi el gimnàs és de $0{,}6$. D'altra banda, la probabilitat que estigui abonat en horari de matí, si sabem que utilitza la zona de la piscina, és de $0{,}55$, mentre que la probabilitat que estigui abonat en horari de matí, si sabem que utilitza el gimnàs, és de $0{,}45$.

- **a)** Quina és la probabilitat que l'individu estigui abonat en horari de matí? *[1,25 punts]*
- **b)** Si sabem que està abonat en horari de matí, quina és la probabilitat que utilitzi la zona de piscina? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.10"
    Anomenem $A_1$: «utilitza la piscina», $A_2$: «utilitza el gimnàs» i $B_1$: «està abonat en horari de matí». Les dades són

    $$
    P(A_1)=0{,}4
    \qquad
    P(A_2)=0{,}6
    \qquad
    P(B_1\mid A_1)=0{,}55
    \qquad
    P(B_1\mid A_2)=0{,}45
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    P(B_1)=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)=0{,}4\cdot 0{,}55+0{,}6\cdot 0{,}45=0{,}22+0{,}27=0{,}49
    $$

    La probabilitat que estigui abonat en horari de matí és $0{,}49$.

    **Apartat b**

    Apliquem el teorema de Bayes:

    $$
    P(A_1\mid B_1)=\frac{P(A_1\cap B_1)}{P(B_1)}=\frac{0{,}22}{0{,}49}\approx 0{,}4490
    $$

    Si està abonat en horari de matí, la probabilitat que utilitzi la piscina és $0{,}4490$.

---

**PAU.PE.11.**
**Menú del dia i cafè**

*(qüestió 5 de la convocatòria ordinària de 2024, sèrie 5; 2,5 punts)*. En una cafeteria, al migdia, ofereixen la possibilitat d'escollir entre el menú del dia (opció $A1$) o un plat combinat (opció $A2$). Alguns clients també prenen cafè (opció $B1$) i d'altres no (opció $B2$). Si seleccionem un client de la cafeteria a l'atzar, la probabilitat que esculli el menú del dia és de $0{,}6$ i la probabilitat que esculli un plat combinat és de $0{,}4$. D'altra banda, la probabilitat que prengui cafè si escull el menú del dia és de $0{,}75$, mentre que la probabilitat que prengui cafè si escull un plat combinat és de $0{,}5$.

- **a)** Quina és la probabilitat que el client prengui cafè? *[1,25 punts]*
- **b)** Quina és la probabilitat que hagi escollit el menú del dia si sabem que ha pres cafè? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.11"
    Anomenem $A_1$: «escull el menú del dia», $A_2$: «escull un plat combinat» i $B_1$: «pren cafè». Les dades són

    $$
    P(A_1)=0{,}6
    \qquad
    P(A_2)=0{,}4
    \qquad
    P(B_1\mid A_1)=0{,}75
    \qquad
    P(B_1\mid A_2)=0{,}5
    $$

    **Apartat a**

    Apliquem la probabilitat total:

    $$
    P(B_1)=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)=0{,}6\cdot 0{,}75+0{,}4\cdot 0{,}5=0{,}45+0{,}2=0{,}65
    $$

    La probabilitat que el client prengui cafè és $0{,}65$.

    **Apartat b**

    Apliquem el teorema de Bayes:

    $$
    P(A_1\mid B_1)=\frac{P(A_1\cap B_1)}{P(B_1)}=\frac{0{,}45}{0{,}65}\approx 0{,}6923
    $$

    Si ha pres cafè, la probabilitat que hagi escollit el menú del dia és $0{,}6923$.

    **Una altra manera de resoldre-ho**

    De cada $100$ clients, $60$ escullen el menú i $40$, un plat combinat. Prenen cafè $0{,}75\cdot 60=45$ clients del menú i $0{,}5\cdot 40=20$ del plat combinat. En total, en prenen $65$ de cada $100$ i, d'aquests, $45$ han escollit el menú: $\frac{45}{65}\approx 0{,}6923$.

## Tema 7. Distribucions de probabilitat

!!! note "En preparació"
    Els problemes s'afegiran quan redactem aquest tema.

## Tema 8. Inferència estadística

!!! note "En preparació"
    Els problemes s'afegiran quan redactem aquest tema.
