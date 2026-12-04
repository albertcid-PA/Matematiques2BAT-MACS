# Problemes PAU de probabilitat i estadística {.pdf-exercise-collection}

En aquesta pàgina tens problemes de probabilitat i estadística de les PAU de Matemàtiques Aplicades a les Ciències Socials de Catalunya. També n'hi ha de la prova model de 2025 i dels exemples publicats per a la PAU de 2024; cada enunciat n'indica la procedència. Al final dels temes 7 i 8 hi ha, a més, problemes propis marcats com a *problema d'entrenament de tipus PAU*, que no han sortit en cap prova. Resol cada activitat al quadern i desplega'n la solució només quan vulguis comprovar el procediment.

!!! tip "Què es valora"
    Als criteris de correcció d'aquests problemes hi ha punts per definir els esdeveniments o la variable i interpretar les dades, per plantejar la fórmula i per obtenir el resultat. Per això, no comencis pels càlculs: escriu què significa cada lletra i què et demanen. En els problemes de probabilitat, pots fer servir un diagrama d'arbre o una taula. En els d'estadística, escriu la distribució amb els seus paràmetres i acaba amb una frase que interpreti el resultat.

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
    \begin{aligned}
    P(F)&=P(A)\,P(F\mid A)+P(B)\,P(F\mid B)\\
    &=\frac{250}{425}\cdot\frac{180}{250}+\frac{175}{425}\cdot\frac{90}{175}=\frac{180}{425}+\frac{90}{425}=\frac{270}{425}
    \end{aligned}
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
    \begin{aligned}
    P(A)&=P(C_1)\,P(A\mid C_1)+P(C_2)\,P(A\mid C_2)\\
    &=0{,}7\cdot 0{,}6+0{,}3\cdot 0{,}85=0{,}42+0{,}255=0{,}675
    \end{aligned}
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
    \begin{aligned}
    P(R)&=P(L)\,P(R\mid L)+P(\overline{L})\,P(R\mid\overline{L})\\
    &=0{,}75\cdot 0{,}15+0{,}25\cdot 0{,}05=0{,}1125+0{,}0125=0{,}125
    \end{aligned}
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
    \begin{aligned}
    P(B_1)&=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)\\
    &=0{,}4\cdot 0{,}55+0{,}6\cdot 0{,}45=0{,}22+0{,}27=0{,}49
    \end{aligned}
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
    \begin{aligned}
    P(B_1)&=P(A_1)\,P(B_1\mid A_1)+P(A_2)\,P(B_1\mid A_2)\\
    &=0{,}6\cdot 0{,}75+0{,}4\cdot 0{,}5=0{,}45+0{,}2=0{,}65
    \end{aligned}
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

### Distribució binomial

**PAU.PE.12.**
**Components electrònics**

*(problema 3 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els components electrònics produïts per una determinada empresa són defectuosos amb una probabilitat de $0{,}01$. L'empresa ven els components en paquets de $10$ i es compromet a retornar els diners si el paquet conté $2$ o més components defectuosos.

- **a)** Calculeu la probabilitat que et retornin els diners si compres un paquet de components. *[1,25 punts]*
- **b)** Una persona ha comprat $3$ paquets de components, quina és la probabilitat que li retornin els diners de, com a mínim, un dels paquets? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.12"
    **Apartat a**

    Anomenem $X$: «nombre de components defectuosos d'un paquet». Cada component és defectuós o no, amb la mateixa probabilitat i de manera independent. Per tant, $X\sim B(10;\,0{,}01)$, amb $q=0{,}99$.

    Retornen els diners si $X\geq 2$. El contrari és que no n'hi hagi cap o que n'hi hagi un:

    $$
    \begin{aligned}
    P(X\geq 2)&=1-P(X=0)-P(X=1)\\
    &=1-0{,}99^{10}-10\cdot 0{,}01\cdot 0{,}99^9\\
    &\approx 1-0{,}9044-0{,}0914\approx 0{,}0043
    \end{aligned}
    $$

    La probabilitat que retornin els diners d'un paquet és, aproximadament, $0{,}0043$.

    **Apartat b**

    Ara comptem paquets. Anomenem $Y$: «nombre de paquets, entre els $3$, dels quals retornen els diners». Sabem que $Y\sim B(3;\,0{,}0043)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}9957^3\approx 0{,}0128
    $$

    La probabilitat que li retornin els diners de, com a mínim, un paquet és $0{,}0128$. Si no arrodonim el resultat de l'apartat **a)**, obtenim $0{,}0127$.

---

**PAU.PE.13.**
**Àrees de servei**

*(apartat b) de l'opció B de l'exercici 4 de la prova model de 2025, sèrie 0; 1,25 punts)*. Una pagesa contracta una empresa de conductors perquè li portin els tractors fins als pobles on han de treballar. Suposem que els conductors fan tot el trajecte a una velocitat constant.

- **b)** Suposem que durant el trajecte hi ha en total tres àrees de servei i, en cada una d'elles, el conductor decideix si s'atura a descansar una mica amb una probabilitat d'$\frac{1}{3}$, independentment de si s'ha aturat o no en les altres àrees. Calculeu quina és la probabilitat que no s'aturi cap vegada. Quina és la probabilitat que s'aturi exactament dues vegades? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.13"
    Anomenem $X$: «nombre d'àrees de servei on s'atura». Les decisions són independents i la probabilitat d'aturar-se és sempre $\frac{1}{3}$. Per tant, $X\sim B\left(3,\frac{1}{3}\right)$, amb $q=\frac{2}{3}$.

    La probabilitat que no s'aturi cap vegada és

    $$
    P(X=0)=\left(\frac{2}{3}\right)^3=\frac{8}{27}\approx 0{,}2963
    $$

    La probabilitat que s'aturi exactament dues vegades és

    $$
    P(X=2)=\binom{3}{2}\left(\frac{1}{3}\right)^2\cdot\frac{2}{3}=3\cdot\frac{1}{9}\cdot\frac{2}{3}=\frac{2}{9}\approx 0{,}2222
    $$

    **Una altra manera de resoldre-ho**

    Amb un arbre de tres etapes, només un camí no té cap aturada i n'hi ha tres que en tenen dues. Cadascun d'aquests tres té probabilitat $\frac{1}{3}\cdot\frac{1}{3}\cdot\frac{2}{3}=\frac{2}{27}$, i $3\cdot\frac{2}{27}=\frac{2}{9}$.

---

**PAU.PE.14.**
**Inscripcions a activitats**

*(apartat 4.1 de l'opció A de l'exercici 4 de la convocatòria extraordinària de 2026, sèrie 2; 1,5 punts)*. Tres amics —la Carme, el Saïd i el Martí— van crear fa uns anys una petita associació dedicada a la divulgació de les matemàtiques. En aquesta associació organitzen tallers per a famílies, visiten escoles i instituts d'arreu del país, i imparteixen seminaris en línia.

El curs passat van dur a terme un total de $240$ activitats, repartides en $96$ tallers familiars, $84$ xerrades en escoles o instituts i $60$ seminaris en línia. Els dos primers tipus d'activitats són presencials, mentre que els seminaris en línia, evidentment, no ho són.

- **4.1.** Aquest curs, durant una setmana concreta, el formulari d'inscripció del web de l'associació rep $15$ inscripcions independents, cadascuna de les quals correspon a un dels tres tipus d'activitats. Suposant que la distribució de les inscripcions es manté com el curs passat, calculeu la probabilitat que exactament $10$ de les $15$ inscripcions siguin per a activitats presencials. Determineu el nombre esperat d'inscripcions a activitats presencials d'aquella setmana. *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.14"
    La probabilitat que una inscripció sigui per a una activitat presencial és

    $$
    p=\frac{96+84}{240}=\frac{180}{240}=0{,}75
    $$

    Anomenem $X$: «nombre d'inscripcions, entre les $15$, per a activitats presencials». Com que les inscripcions són independents, $X\sim B(15;\,0{,}75)$, amb $q=0{,}25$.

    La probabilitat que n'hi hagi exactament $10$ és

    $$
    P(X=10)=\binom{15}{10}\cdot 0{,}75^{10}\cdot 0{,}25^5=3003\cdot 0{,}75^{10}\cdot 0{,}25^5\approx 0{,}1651
    $$

    El nombre esperat d'inscripcions és la mitjana de la variable:

    $$
    \mu=n\,p=15\cdot 0{,}75=11{,}25
    $$

    La probabilitat és $0{,}1651$ i esperem unes $11$ inscripcions a activitats presencials.

### Distribució normal i aproximació de la binomial

**PAU.PE.15.**
**Pes de les vaques**

*(apartat a) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1 punt)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **a)** Calculeu, de manera raonada, la probabilitat que si agafem a l'atzar una vaca frisona d'aquesta granja, el seu pes estigui entre $531$ i $629\,\text{kg}$. *[1 punt]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

??? example "Mostra la solució pas a pas del problema PAU.PE.15"
    Anomenem $X$: «pes d'una vaca, en quilograms». Sabem que $X\sim N(580,25)$. Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(531\leq X\leq 629)&=P\left(\frac{531-580}{25}\leq Z\leq\frac{629-580}{25}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    La probabilitat que el pes estigui entre $531$ i $629\,\text{kg}$ és $0{,}95$.

    L'apartat **b)** d'aquest exercici és el problema PAU.PE.22.

---

**PAU.PE.16.**
**Pàgines web eficients**

*(apartat 3.1 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.1.** Suposem que, cada vegada que seleccionem una pàgina web per a la mostra, aquesta pot ser eficient (o no ser-ho) amb una probabilitat $p=0{,}5$ i que el fet que una pàgina sigui eficient (o no) és independent del fet que la resta de pàgines ho siguin (o no). Considerem la variable aleatòria $X$, que compta el nombre de pàgines, d'entre les $2500$ de la mostra, que són eficients. Quina distribució té la variable $X$? Calculeu la probabilitat que com a molt $1299$ pàgines siguin eficients. Per a fer-ho, utilitzeu l'aproximació per la distribució normal sense fer la correcció per continuïtat. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí cal aquesta: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

??? example "Mostra la solució pas a pas del problema PAU.PE.16"
    $X$ compta els èxits de $2500$ intents independents amb la mateixa probabilitat. Per tant, segueix una distribució binomial: $X\sim B(2500;\,0{,}5)$.

    Com que $n\geq 30$ i $n\,p=n\,q=1250\geq 5$, la podem aproximar per una normal amb

    $$
    \mu=n\,p=1250
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}=\sqrt{2500\cdot 0{,}5\cdot 0{,}5}=\sqrt{625}=25
    $$

    És a dir, $X'\sim N(1250,25)$. Sense la correcció de continuïtat, tipifiquem directament $1299$:

    $$
    P(X\leq 1299)\approx P(X'\leq 1299)=P\left(Z\leq\frac{1299-1250}{25}\right)=P(Z\leq 1{,}96)
    $$

    Fora de l'interval de $-1{,}96$ a $1{,}96$ hi ha $1-0{,}95=0{,}05$ i, per simetria, la meitat és a la dreta:

    $$
    P(Z\leq 1{,}96)=1-\frac{0{,}05}{2}=0{,}975
    $$

    La probabilitat que, com a molt, $1299$ pàgines siguin eficients és $0{,}975$.

    L'apartat **3.2** d'aquest exercici és el problema PAU.PE.27.

### Problemes d'entrenament del tema 7

**PAU.PE.17.**
**Pots de melmelada**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una cooperativa envasa melmelada en dues línies. La línia A omple el $60\,\%$ dels pots i la línia B, la resta. El $2\,\%$ dels pots de la línia A i el $7\,\%$ dels de la línia B queden mal tancats.

- **a)** Triem un pot a l'atzar. Quina és la probabilitat que estigui mal tancat? Si està mal tancat, quina és la probabilitat que l'hagi omplert la línia B? *[1,25 punts]*
- **b)** Els pots de les dues línies es barregen i es venen en caixes de $20$. Suposem que els pots d'una caixa són independents. Una botiga retorna la caixa si hi troba dos pots mal tancats o més. Quina és la probabilitat que la retorni? De $500$ caixes, quantes esperem que es retornin? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.17"
    **Apartat a**

    Anomenem $A$: «el pot és de la línia A», $B$: «el pot és de la línia B» i $M$: «el pot està mal tancat». Les dades són

    $$
    P(A)=0{,}6
    \qquad
    P(B)=0{,}4
    \qquad
    P(M\mid A)=0{,}02
    \qquad
    P(M\mid B)=0{,}07
    $$

    Apliquem la probabilitat total:

    $$
    \begin{aligned}
    P(M)&=P(A)\,P(M\mid A)+P(B)\,P(M\mid B)\\
    &=0{,}6\cdot 0{,}02+0{,}4\cdot 0{,}07=0{,}012+0{,}028=0{,}04
    \end{aligned}
    $$

    I, després, el teorema de Bayes:

    $$
    P(B\mid M)=\frac{P(B)\,P(M\mid B)}{P(M)}=\frac{0{,}028}{0{,}04}=0{,}7
    $$

    La probabilitat que un pot estigui mal tancat és $0{,}04$. Si ho està, la probabilitat que sigui de la línia B és $0{,}7$.

    **Apartat b**

    Anomenem $X$: «nombre de pots mal tancats d'una caixa». Hi ha $20$ pots independents i la probabilitat que un estigui mal tancat és la de l'apartat anterior. Per tant, $X\sim B(20;\,0{,}04)$, amb $q=0{,}96$.

    El contrari de «dos o més» és «cap o un»:

    $$
    \begin{aligned}
    P(X\geq 2)&=1-P(X=0)-P(X=1)\\
    &=1-0{,}96^{20}-20\cdot 0{,}04\cdot 0{,}96^{19}\\
    &\approx 1-0{,}4420-0{,}3683=0{,}1897
    \end{aligned}
    $$

    La probabilitat que retorni una caixa és $0{,}1897$. De $500$ caixes, esperem que se'n retornin $500\cdot 0{,}1897\approx 94{,}9$, és a dir, unes $95$.

---

**PAU.PE.18.**
**Servei d'ambulàncies**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triguen les ambulàncies d'una comarca a arribar al lloc de l'avís segueix una distribució normal de mitjana $11$ minuts i desviació típica $3$ minuts. Els temps de serveis diferents són independents.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.

- **a)** Calcula la probabilitat que una ambulància trigui entre $5{,}12$ i $16{,}88$ minuts. Quina és la probabilitat que trigui més de $16{,}88$ minuts? *[1,25 punts]*
- **b)** Es considera que un servei arriba amb retard si triga més de $16{,}88$ minuts. Quina és la probabilitat que, de $10$ serveis, almenys un arribi amb retard? En un mes amb $400$ serveis, quants esperem que arribin amb retard? *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.18"
    **Apartat a**

    Anomenem $X$: «temps d'arribada, en minuts». Sabem que $X\sim N(11,3)$. Tipifiquem els dos extrems:

    $$
    \begin{aligned}
    P(5{,}12\leq X\leq 16{,}88)&=P\left(\frac{5{,}12-11}{3}\leq Z\leq\frac{16{,}88-11}{3}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    Fora d'aquest interval hi ha una probabilitat de $1-0{,}95=0{,}05$. Com que la normal és simètrica, la meitat és a la dreta:

    $$
    P(X>16{,}88)=P(Z>1{,}96)=\frac{0{,}05}{2}=0{,}025
    $$

    **Apartat b**

    Ara comptem serveis. Anomenem $Y$: «nombre de serveis, entre els $10$, que arriben amb retard». Són independents i la probabilitat de retard és $0{,}025$. Per tant, $Y\sim B(10;\,0{,}025)$:

    $$
    P(Y\geq 1)=1-P(Y=0)=1-0{,}975^{10}\approx 1-0{,}7763=0{,}2237
    $$

    La probabilitat que almenys un arribi amb retard és $0{,}2237$.

    Entre $400$ serveis, el nombre de retards segueix una $B(400;\,0{,}025)$ i la mitjana és $n\,p=400\cdot 0{,}025=10$. Esperem que arribin amb retard $10$ serveis.

---

**PAU.PE.19.**
**Lliuraments l'endemà**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Una empresa de paqueteria assegura que el $90\,\%$ dels paquets arriba l'endemà de la comanda. Una associació de consumidors vol comprovar-ho i fa el seguiment de $900$ paquets triats a l'atzar.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(Z\leq 2)=0{,}9772$.

- **a)** Suposem que l'empresa diu la veritat i que els lliuraments són independents. Anomenem $X$ el nombre de paquets, entre els $900$, que arriben l'endemà. Quina distribució té $X$? Calcula la probabilitat que n'arribin, com a molt, $792$. Fes servir l'aproximació per la distribució normal sense la correcció de continuïtat. *[1,5 punts]*
- **b)** En el seguiment, només han arribat l'endemà $792$ paquets. Quin percentatge representen? A partir del resultat de l'apartat anterior, raona si les dades fan dubtar de l'afirmació de l'empresa. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.19"
    **Apartat a**

    $X$ compta els èxits de $900$ intents independents, tots amb probabilitat $0{,}9$. Per tant, $X\sim B(900;\,0{,}9)$, amb $q=0{,}1$.

    Com que $n=900\geq 30$, $n\,p=810\geq 5$ i $n\,q=90\geq 5$, la podem aproximar per una normal amb

    $$
    \mu=n\,p=810
    \qquad\qquad
    \sigma=\sqrt{n\,p\,q}=\sqrt{900\cdot 0{,}9\cdot 0{,}1}=\sqrt{81}=9
    $$

    És a dir, $X'\sim N(810,9)$. Tipifiquem $792$ sense la correcció de continuïtat:

    $$
    \begin{aligned}
    P(X\leq 792)&\approx P(X'\leq 792)=P\left(Z\leq\frac{792-810}{9}\right)=P(Z\leq -2)\\
    &=1-P(Z\leq 2)=1-0{,}9772=0{,}0228
    \end{aligned}
    $$

    **Apartat b**

    Han arribat l'endemà

    $$
    \frac{792}{900}=0{,}88
    $$

    dels paquets, és a dir, el $88\,\%$.

    Si l'afirmació de l'empresa fos certa, només en un $2{,}28\,\%$ dels seguiments arribarien $792$ paquets o menys. És un resultat poc probable. Per tant, les dades **fan dubtar** de l'afirmació, encara que no demostren que sigui falsa: un resultat poc probable també pot passar per atzar.

## Tema 8. Inferència estadística

### Interval per a la mitjana amb desviació típica coneguda

**PAU.PE.20.**
**Envasos de iogurt**

*(problema 5 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Els envasos d'una marca determinada de iogurts indiquen que contenen de mitjana $150$ grams de iogurt. Hem comprat deu iogurts, n'hem pesat el contingut i hem obtingut les dades següents (en grams):

$$
148,\;149,\;147,\;146,\;149,\;146,\;149,\;148,\;149,\;149
$$

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes dels iogurts, suposant que el pes segueix una distribució normal amb una desviació típica de $3$ grams. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*
- **b)** A partir del resultat obtingut en l'apartat anterior podem afirmar que la informació que hi ha a l'etiqueta és errònia? Justifiqueu la resposta. *[1 punt]*

??? example "Mostra la solució pas a pas del problema PAU.PE.20"
    **Apartat a**

    Anomenem $X$: «pes del contingut d'un iogurt, en grams». Sabem que $X\sim N(\mu,3)$, amb $\mu$ desconeguda. Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{148+149+147+146+149+146+149+148+149+149}{10}=\frac{1480}{10}=148
    $$

    La mitjana mostral té desviació típica $\frac{\sigma}{\sqrt{n}}=\frac{3}{\sqrt{10}}\approx 0{,}9487$ i, per a un nivell de confiança del $95\,\%$, el valor crític és $1{,}96$:

    $$
    \left[148-1{,}96\cdot\frac{3}{\sqrt{10}},\;148+1{,}96\cdot\frac{3}{\sqrt{10}}\right]\approx[146{,}1406;\,149{,}8594]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del pes és entre $146{,}14$ i $149{,}86\,\text{g}$.

    **Apartat b**

    L'etiqueta diu que la mitjana és de $150\,\text{g}$, però $150$ **no pertany** a l'interval: és més gran que tots els seus valors. Per tant, amb un nivell de confiança del $95\,\%$, podem afirmar que la informació és errònia i que els envasos contenen, de mitjana, menys iogurt del que s'hi indica.

---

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

??? example "Mostra la solució pas a pas del problema PAU.PE.21"
    **Apartat a**

    Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{33+29+28+31+34+35+32+29+37+35}{10}=\frac{323}{10}=32{,}3
    $$

    Coneixem $\sigma=2$ i, per al $95\,\%$, $z_\gamma=1{,}96$. Substituïm a la fórmula:

    $$
    \left[32{,}3-1{,}96\cdot\frac{2}{\sqrt{10}},\;32{,}3+1{,}96\cdot\frac{2}{\sqrt{10}}\right]\approx[31{,}0604;\,33{,}5396]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del temps de trajecte és entre $31{,}06$ i $33{,}54$ minuts.

    **Apartat b**

    El valor que dona l'empresa, $30$ minuts, **no pertany** a l'interval. Amb un nivell de confiança del $95\,\%$, podem afirmar que la informació és errònia: de mitjana, el trajecte dura més de $30$ minuts.

---

**PAU.PE.22.**
**Canvi de farratge**

*(apartat b) de l'exercici 3 de la convocatòria ordinària de 2025, sèrie 1; 1,5 punts; l'apartat a) és el problema PAU.PE.15)*. Fa uns anys una granja de vaques frisones dedicada a la producció de llet va fer un estudi sobre el pes de les seves vaques i va arribar a la conclusió que aquesta variable seguia una distribució normal amb una mitjana de $580\,\text{kg}$ i una desviació típica de $25\,\text{kg}$.

- **b)** Creiem que un canvi en el tipus de farratge que es dona a les vaques n'ha modificat la mitjana del pes. Per a comprovar-ho, hem obtingut el pes d'una mostra de $10$ vaques de la granja escollides a l'atzar: $569$, $575$, $611$, $581$, $583$, $614$, $589$, $555$, $566$, $571$. Trobeu un interval de confiança del $95\,\%$ per a la mitjana del pes de les vaques, suposant que aquest pes segueix una distribució normal amb una desviació típica de $25\,\text{kg}$. A partir del resultat obtingut, podem afirmar que la mitjana del pes de les vaques ha canviat? Justifiqueu la resposta. *[1,5 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres normals amb la variància $\sigma^2$ coneguda) és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.22"
    Calculem la mitjana de la mostra, de mida $n=10$:

    $$
    \bar{x}=\frac{569+575+611+581+583+614+589+555+566+571}{10}=\frac{5814}{10}=581{,}4
    $$

    Amb $\sigma=25$ i $z_\gamma=1{,}96$,

    $$
    \left[581{,}4-1{,}96\cdot\frac{25}{\sqrt{10}},\;581{,}4+1{,}96\cdot\frac{25}{\sqrt{10}}\right]\approx[565{,}9048;\,596{,}8952]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana actual del pes és entre $565{,}90$ i $596{,}90\,\text{kg}$.

    La mitjana anterior, $580\,\text{kg}$, **pertany** a l'interval. Per tant, amb aquesta mostra **no podem afirmar** que la mitjana hagi canviat. Això no demostra que sigui exactament la mateixa: només que les dades són compatibles amb una mitjana de $580\,\text{kg}$.

---

**PAU.PE.23.**
**Paquets de pasta**

*(apartat b) de l'opció B de l'exercici 4 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; de l'enunciat comú només se'n reprodueix la part que fa referència a aquest apartat)*. Una fàbrica es dedica a elaborar pasta. […] Es fabrica i s'envasa la pasta. Posteriorment, es comprova que la pasta estigui ben feta i envasada correctament, i es verifica que els paquets pesin $500\,\text{g}$ de mitjana.

- **b)** En el control de qualitat, s'ha pres una mostra a l'atzar del pes en grams de $9$ paquets de pasta i s'han obtingut els valors següents: $501$, $506$, $497$, $495$, $503$, $491$, $512$, $505$, $499$. Construïu un interval de confiança del $95\,\%$ per a la mitjana del pes del paquet de pasta, suposant que aquest pes segueix una distribució normal amb una desviació típica de $4\,\text{g}$. A partir d'aquestes dades, raoneu breument si podem afirmar que l'etiqueta que diu que els paquets són de $500\,\text{g}$ és incorrecta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.22.

??? example "Mostra la solució pas a pas del problema PAU.PE.23"
    Calculem la mitjana de la mostra, de mida $n=9$:

    $$
    \bar{x}=\frac{501+506+497+495+503+491+512+505+499}{9}=\frac{4509}{9}=501
    $$

    Amb $\sigma=4$ i $z_\gamma=1{,}96$,

    $$
    \left[501-1{,}96\cdot\frac{4}{\sqrt{9}},\;501+1{,}96\cdot\frac{4}{\sqrt{9}}\right]\approx[498{,}3867;\,503{,}6133]
    $$

    Amb un nivell de confiança del $95\,\%$, la mitjana del pes és entre $498{,}39$ i $503{,}61\,\text{g}$. Com que $500\,\text{g}$ **pertany** a l'interval, **no podem afirmar** que l'etiqueta sigui incorrecta.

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

??? example "Mostra la solució pas a pas del problema PAU.PE.24"
    **Apartat a**

    Les dades són $n=175$, $\bar{x}=90$ i $s=7$. No coneixem la desviació típica de la població, però la mostra és gran i podem fer servir la de la mostra, $s$. Per al $95\,\%$, $z_\gamma=1{,}96$:

    $$
    \left[90-1{,}96\cdot\frac{7}{\sqrt{175}},\;90+1{,}96\cdot\frac{7}{\sqrt{175}}\right]\approx[88{,}9629;\,91{,}0371]
    $$

    **Apartat b**

    Per al $99\,\%$, l'únic que canvia és $z_\gamma=2{,}58$:

    $$
    \left[90-2{,}58\cdot\frac{7}{\sqrt{175}},\;90+2{,}58\cdot\frac{7}{\sqrt{175}}\right]\approx[88{,}6348;\,91{,}3652]
    $$

    Els dos intervals tenen el mateix centre, la mitjana de la mostra, però el del $99\,\%$ és **més ample**: per tenir més confiança que l'interval conté la mitjana de la població, cal incloure-hi més valors.

    El primer ens diu que, amb un nivell de confiança del $95\,\%$, el temps mitjà de tot l'alumnat és entre $88{,}96$ i $91{,}04$ minuts; el segon, que, amb un nivell de confiança del $99\,\%$, és entre $88{,}63$ i $91{,}37$ minuts. És a dir, si repetíssim l'estudi amb moltes mostres, aproximadament el $95\,\%$ dels intervals del primer tipus i el $99\,\%$ dels del segon contindrien el temps mitjà real.

---

**PAU.PE.25.**
**Despesa a la cafeteria**

*(problema 6 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Es vol saber la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria de l'institut. S'ha seleccionat una mostra de $250$ estudiants i se'ls ha demanat aquesta dada. En aquesta mostra hem obtingut una despesa mitjana de $5$ euros, amb una desviació típica d'$1{,}5$. Per resoldre aquest problema recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$.

- **a)** Construïu un interval de confiança del $95\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **b)** Construïu un interval de confiança del $99\,\%$ per a la mitjana d'euros que es gasta setmanalment l'alumnat a la cafeteria. *[1 punt]*
- **c)** Expliqueu perquè els dos intervals anteriors són diferents i quina informació ens dona exactament cada un d'ells. *[0,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.25"
    Les dades són $n=250$, $\bar{x}=5$ i $s=1{,}5$. Com que la mostra és gran, fem servir $s$ en lloc de la desviació típica de la població, que no coneixem.

    **Apartat a**

    Per al $95\,\%$, el valor crític és $1{,}96$:

    $$
    \left[5-1{,}96\cdot\frac{1{,}5}{\sqrt{250}},\;5+1{,}96\cdot\frac{1{,}5}{\sqrt{250}}\right]\approx[4{,}8141;\,5{,}1859]
    $$

    **Apartat b**

    Per al $99\,\%$, el valor crític és $2{,}58$:

    $$
    \left[5-2{,}58\cdot\frac{1{,}5}{\sqrt{250}},\;5+2{,}58\cdot\frac{1{,}5}{\sqrt{250}}\right]\approx[4{,}7552;\,5{,}2448]
    $$

    **Apartat c**

    Són diferents perquè el nivell de confiança és diferent. Si volem més confiança, l'interval ha de ser més ample. El primer indica que, amb un nivell de confiança del $95\,\%$, la despesa setmanal mitjana de tot l'alumnat és entre $4{,}81$ i $5{,}19\,€$; el segon, que, amb un nivell de confiança del $99\,\%$, és entre $4{,}76$ i $5{,}24\,€$.

---

**PAU.PE.26.**
**Temps al parc natural**

*(apartat b) de l'exercici 3 de la convocatòria extraordinària de 2025, sèrie 3; 1,25 punts; l'apartat a) és el problema PAU.PE.6)*. En un parc natural, els visitants hi poden accedir en cotxe, en bicicleta o a peu. Un cop dins del parc, els visitants poden fer una ruta guiada o bé visitar-lo pel seu compte.

- **b)** Volem fer un estudi del temps que passen de mitjana els visitants dins del parc. Hem preguntat a $100$ visitants quanta estona han estat dins del parc i hem obtingut una mitjana de $231$ minuts amb una desviació típica de $32$ minuts. Construïu un interval de confiança del $95\,\%$ per al temps mitjà que passen els visitants dins del parc. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen aquestes: si $Z\sim\text{normal}(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$; l'interval de confiança per a la mitjana amb un nivell de confiança $\gamma\in(0,1)$ (mostres grans amb la variància $\sigma^2$ desconeguda) és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.26"
    Les dades són $n=100$, $\bar{x}=231$ i $s=32$. La desviació típica de la població és desconeguda i la mostra és gran. Amb $z_\gamma=1{,}96$,

    $$
    \left[231-1{,}96\cdot\frac{32}{\sqrt{100}},\;231+1{,}96\cdot\frac{32}{\sqrt{100}}\right]=[224{,}728;\,237{,}272]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà que passen els visitants dins del parc és entre $224{,}73$ i $237{,}27$ minuts.

---

**PAU.PE.27.**
**Temps de càrrega**

*(apartat 3.2 de l'exercici 3 de la convocatòria ordinària de 2026, sèrie 1; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.16)*. Una empresa de telecomunicacions considera que una pàgina web és eficient si el seu temps de càrrega és inferior a $3$ segons. L'empresa afirma que almenys el $50\,\%$ de les pàgines web que gestiona són eficients. Per comprovar aquesta afirmació, seleccionem una mostra aleatòria de $n=2500$ pàgines web gestionades per aquesta empresa.

- **3.2.** En la mostra de $n=2500$ pàgines web, hem obtingut una mitjana mostral del temps de càrrega de $\bar{x}=2{,}95$ segons i una desviació típica mostral de $s=0{,}38$ segons. Construïu un interval de confiança del $95\,\%$ per al temps mitjà de càrrega de les pàgines web que gestiona l'empresa. A partir de l'interval obtingut, què podem dir sobre l'afirmació de l'empresa que almenys el $50\,\%$ de les pàgines web que gestiona són eficients? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.26.

??? example "Mostra la solució pas a pas del problema PAU.PE.27"
    La desviació típica de la població és desconeguda i la mostra és gran. Amb $z_\gamma=1{,}96$,

    $$
    \left[2{,}95-1{,}96\cdot\frac{0{,}38}{\sqrt{2500}},\;2{,}95+1{,}96\cdot\frac{0{,}38}{\sqrt{2500}}\right]\approx[2{,}9351;\,2{,}9649]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà de càrrega és entre $2{,}9351$ i $2{,}9649$ segons.

    Tots els valors de l'interval són **més petits que $3$ segons**. Si suposem que els temps de càrrega es distribueixen de manera simètrica, com en una normal, la meitat de les pàgines triga menys que la mitjana. Com que la mitjana és inferior a $3$ segons, **més de la meitat** de les pàgines triga menys de $3$ segons. Per tant, el resultat dona suport a l'afirmació de l'empresa.

    **Atenció:** l'interval parla de la **mitjana** del temps de càrrega. No diu que el $95\,\%$ de les pàgines trigui entre $2{,}9351$ i $2{,}9649$ segons, ni que el $95\,\%$ sigui eficient.

### Interval per a la proporció

**PAU.PE.28.**
**Parlar anglès**

*(problema 4 dels exemples de probabilitat i estadística per a la PAU de 2024; 2,5 punts)*. Volem conèixer el percentatge de persones que parlen anglès en una població determinada. Prenem una mostra aleatòria de $500$ persones de les quals resulta que $189$ parlen anglès.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que parlen anglès en aquella població. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que parlen anglès en aquella població. (Recordeu que si $Z$ segueix una distribució Normal$(0,1)$ la $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$.) *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.28"
    **Apartat a**

    L'estimació puntual és la proporció de la mostra:

    $$
    \hat{p}=\frac{189}{500}=0{,}378
    $$

    El percentatge estimat és del $37{,}8\,\%$.

    **Apartat b**

    Com que $n\geq 30$, $n\,\hat{p}=189\geq 5$ i $n(1-\hat{p})=311\geq 5$, la mostra és prou gran per aplicar la fórmula. La desviació típica de la proporció és

    $$
    \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}=\sqrt{\frac{0{,}378\cdot 0{,}622}{500}}\approx 0{,}02168
    $$

    Amb el valor crític $1{,}96$,

    $$
    [0{,}378-1{,}96\cdot 0{,}02168;\,0{,}378+1{,}96\cdot 0{,}02168]\approx[0{,}3355;\,0{,}4205]
    $$

    Amb un nivell de confiança del $95\,\%$, parla anglès entre el $33{,}55\,\%$ i el $42{,}05\,\%$ de la població.

---

**PAU.PE.29.**
**Poliesportiu municipal**

*(qüestió 6 de la convocatòria ordinària de 2024, sèrie 1; 2,5 punts; l'interval es torna a demanar a l'exercici 3 de la prova model de 2025, l'altre apartat del qual és el problema PAU.PE.4)*. Volem saber el percentatge de persones que estarien a favor de la construcció d'un poliesportiu municipal en una població determinada. Prenem una mostra aleatòria de $350$ persones, $218$ de les quals es manifesten a favor de la proposta i la resta, en contra.

- **a)** Doneu l'estimació puntual de la proporció i del percentatge de persones que estan a favor de la construcció del poliesportiu. *[1 punt]*
- **b)** Escriviu un interval de confiança del $95\,\%$ per al percentatge de persones que estan a favor de la construcció del poliesportiu en aquesta població. *[1,5 punts]*

Nota: Recordeu que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$. Recordeu també que, per a mostres grans, l'interval de confiança per a una proporció amb un nivell de confiança $\gamma\in(0,1)$ és donat per

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.29"
    **Apartat a**

    L'estimació puntual és la proporció de la mostra:

    $$
    \hat{p}=\frac{218}{350}\approx 0{,}6229
    $$

    El percentatge estimat és del $62{,}29\,\%$.

    **Apartat b**

    Calculem la desviació típica de la proporció, sense arrodonir $\hat{p}$ a la calculadora:

    $$
    \sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\approx\sqrt{\frac{0{,}6229\cdot 0{,}3771}{350}}\approx 0{,}02591
    $$

    Amb $z_\gamma=1{,}96$,

    $$
    [0{,}6229-1{,}96\cdot 0{,}02591;\,0{,}6229+1{,}96\cdot 0{,}02591]\approx[0{,}5721;\,0{,}6736]
    $$

    Amb un nivell de confiança del $95\,\%$, està a favor del poliesportiu entre el $57{,}21\,\%$ i el $67{,}36\,\%$ de la població. Segons com s'arrodoneixin els càlculs intermedis, l'última xifra pot variar.

---

**PAU.PE.30.**
**Revisió de bicicletes elèctriques**

*(apartat b) de l'exercici 2 de la convocatòria ordinària de 2025, sèrie 4; 1,25 punts; l'apartat a) és el problema PAU.PE.9)*. Una empresa fabrica bicicletes convencionals i elèctriques. El responsable de qualitat de l'empresa ha mirat l'historial de vendes i ha calculat que el $5\,\%$ de les bicicletes convencionals havien tingut algun tipus de problema que n'havia requerit una revisió postvenda. En el cas de les bicicletes elèctriques, aquest percentatge era del $15\,\%$. Actualment, el $25\,\%$ de la producció és de bicicletes convencionals i el $75\,\%$, de bicicletes elèctriques.

- **b)** El responsable de qualitat creu que la dada segons la qual un $15\,\%$ de bicicletes elèctriques tenen algun problema que requereix el servei postvenda ha quedat desfasada. Considera que actualment tant la tecnologia com els controls de qualitat previs han millorat molt i aquesta proporció ha disminuït. Per a comprovar-ho, pren una mostra de $100$ bicicletes elèctriques que ha venut en els darrers mesos i observa que només $8$ han requerit una revisió postvenda. A partir d'aquestes dades, trobeu un interval de confiança del $95\,\%$ per a la proporció de bicicletes elèctriques que tenen algun problema i requereixen una revisió postvenda. A partir del resultat obtingut, podem afirmar que aquesta proporció ha disminuït? *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

??? example "Mostra la solució pas a pas del problema PAU.PE.30"
    La proporció de la mostra és

    $$
    \hat{p}=\frac{8}{100}=0{,}08
    $$

    Amb $n=100$ i $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}08\cdot 0{,}92}{100}}\approx 1{,}96\cdot 0{,}02713\approx 0{,}0532
    $$

    $$
    [0{,}08-0{,}0532;\,0{,}08+0{,}0532]=[0{,}0268;\,0{,}1332]
    $$

    Amb un nivell de confiança del $95\,\%$, la proporció actual de bicicletes elèctriques que requereixen una revisió és entre el $2{,}68\,\%$ i el $13{,}32\,\%$.

    La proporció anterior, $0{,}15$, és **més gran que tots els valors** de l'interval. Per tant, amb aquest nivell de confiança, podem afirmar que la proporció **ha disminuït**.

---

**PAU.PE.31.**
**Nou mètode d'ensenyament**

*(apartat 3.2 de l'exercici 3 de la convocatòria extraordinària de 2026, sèrie 2; 1,25 punts; l'apartat 3.1 és el problema PAU.PE.5)*. En una assignatura d'un màster de dos anys, el $70\,\%$ dels estudiants són de primer curs i la resta són de segon curs. Segons dades de cursos anteriors, la probabilitat d'aprovar l'assignatura és del $60\,\%$ per als estudiants de primer curs i del $85\,\%$ per als de segon curs.

- **3.2.** El professor vol estimar la nova proporció d'estudiants que aproven l'assignatura després d'introduir un nou mètode d'ensenyament. Per fer-ho, selecciona una mostra aleatòria de $n=80$ estudiants i observa que $55$ d'ells han aprovat. Trobeu un interval de confiança del $95\,\%$ per a la proporció $p$ d'aprovats amb el nou mètode. L'interval obtingut permet afirmar que el nou mètode ha millorat la taxa d'aprovats respecte de la situació anterior? Raoneu la resposta. *[1,25 punts]*

De les fórmules que dona l'enunciat, aquí calen les mateixes que al problema PAU.PE.29.

??? example "Mostra la solució pas a pas del problema PAU.PE.31"
    La proporció de la mostra és

    $$
    \hat{p}=\frac{55}{80}=0{,}6875
    $$

    Amb $n=80$ i $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}6875\cdot 0{,}3125}{80}}\approx 1{,}96\cdot 0{,}05182\approx 0{,}1016
    $$

    $$
    [0{,}6875-0{,}1016;\,0{,}6875+0{,}1016]=[0{,}5859;\,0{,}7891]
    $$

    Amb un nivell de confiança del $95\,\%$, la proporció d'aprovats amb el nou mètode és entre el $58{,}59\,\%$ i el $78{,}91\,\%$.

    Per comparar-la amb la situació anterior, calculem la proporció d'aprovats que hi havia amb la probabilitat total:

    $$
    0{,}7\cdot 0{,}6+0{,}3\cdot 0{,}85=0{,}42+0{,}255=0{,}675
    $$

    Com que $0{,}675$ **pertany** a l'interval, **no podem afirmar** que el nou mètode hagi millorat la taxa d'aprovats. La proporció de la mostra és una mica més alta que l'anterior, però la diferència pot ser deguda a l'atzar de la mostra.

### Problemes d'entrenament del tema 8

**PAU.PE.32.**
**Transport universitari**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El $35\,\%$ dels estudiants d'un campus viu fora de la ciutat. Van al campus amb autobús el $80\,\%$ dels que viuen fora i el $20\,\%$ dels que viuen a la ciutat.

- **a)** Triem un estudiant a l'atzar. Quina és la probabilitat que vagi al campus amb autobús? Si hi va amb autobús, quina és la probabilitat que visqui fora de la ciutat? *[1,25 punts]*
- **b)** La universitat ha aconseguit que hi passin més autobusos. Uns mesos després, pregunta a $200$ estudiants triats a l'atzar com van al campus i $104$ responen que amb autobús. Troba un interval de confiança del $95\,\%$ per a la proporció actual d'estudiants que hi van amb autobús. Podem afirmar que aquesta proporció ha augmentat? Raona la resposta. *[1,25 punts]*

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la proporció (mostres grans) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\hat{p}-z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}},\;\hat{p}+z_\gamma\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}\right]
$$

??? example "Mostra la solució pas a pas del problema PAU.PE.32"
    **Apartat a**

    Anomenem $F$: «viu fora de la ciutat» i $A$: «va al campus amb autobús». Les dades són

    $$
    P(F)=0{,}35
    \qquad
    P(\overline{F})=0{,}65
    \qquad
    P(A\mid F)=0{,}8
    \qquad
    P(A\mid\overline{F})=0{,}2
    $$

    Apliquem la probabilitat total i el teorema de Bayes:

    $$
    \begin{aligned}
    P(A)&=P(F)\,P(A\mid F)+P(\overline{F})\,P(A\mid\overline{F})\\
    &=0{,}35\cdot 0{,}8+0{,}65\cdot 0{,}2=0{,}28+0{,}13=0{,}41
    \end{aligned}
    $$

    $$
    P(F\mid A)=\frac{P(F)\,P(A\mid F)}{P(A)}=\frac{0{,}28}{0{,}41}\approx 0{,}6829
    $$

    La probabilitat que hi vagi amb autobús és $0{,}41$. Si hi va amb autobús, la probabilitat que visqui fora és $0{,}6829$.

    **Apartat b**

    La proporció de la mostra és

    $$
    \hat{p}=\frac{104}{200}=0{,}52
    $$

    La mostra és gran, perquè $n\,\hat{p}=104\geq 5$ i $n(1-\hat{p})=96\geq 5$. Amb $z_\gamma=1{,}96$,

    $$
    1{,}96\sqrt{\frac{0{,}52\cdot 0{,}48}{200}}\approx 1{,}96\cdot 0{,}03533\approx 0{,}0692
    $$

    $$
    [0{,}52-0{,}0692;\,0{,}52+0{,}0692]=[0{,}4508;\,0{,}5892]
    $$

    Amb un nivell de confiança del $95\,\%$, va al campus amb autobús entre el $45{,}08\,\%$ i el $58{,}92\,\%$ dels estudiants.

    La proporció anterior és la de l'apartat **a)**, $0{,}41$, i és més petita que tots els valors de l'interval. Per tant, amb aquest nivell de confiança, **podem afirmar** que la proporció ha augmentat.

---

**PAU.PE.33.**
**Menjar a domicili**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. El temps que triga un restaurant a lliurar les comandes a domicili segueix una distribució normal de mitjana $28$ minuts i desviació típica $4$ minuts.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$, i que l'interval de confiança per a la mitjana (mostres normals amb la variància $\sigma^2$ coneguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{\sigma}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{\sigma}{\sqrt{n}}\right]
$$

- **a)** Calcula, de manera raonada, la probabilitat que una comanda trigui entre $20{,}16$ i $35{,}84$ minuts. *[1 punt]*
- **b)** El restaurant ha canviat el sistema de repartiment i ha mesurat el temps de $8$ comandes triades a l'atzar, en minuts: $25$, $23$, $28$, $24$, $26$, $22$, $27$, $25$. Suposem que el temps continua seguint una distribució normal de desviació típica $4$ minuts. Troba un interval de confiança del $95\,\%$ per al temps mitjà de lliurament. Podem afirmar que el temps mitjà ha disminuït? *[1,5 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.33"
    **Apartat a**

    Anomenem $X$: «temps de lliurament, en minuts». Sabem que $X\sim N(28,4)$. Tipifiquem els extrems:

    $$
    \begin{aligned}
    P(20{,}16\leq X\leq 35{,}84)&=P\left(\frac{20{,}16-28}{4}\leq Z\leq\frac{35{,}84-28}{4}\right)\\
    &=P(-1{,}96\leq Z\leq 1{,}96)=0{,}95
    \end{aligned}
    $$

    **Apartat b**

    Calculem la mitjana de la mostra, de mida $n=8$:

    $$
    \bar{x}=\frac{25+23+28+24+26+22+27+25}{8}=\frac{200}{8}=25
    $$

    La mostra és petita, però la població és normal i coneixem $\sigma=4$. Amb $z_\gamma=1{,}96$,

    $$
    \left[25-1{,}96\cdot\frac{4}{\sqrt{8}},\;25+1{,}96\cdot\frac{4}{\sqrt{8}}\right]\approx[22{,}2281;\,27{,}7719]
    $$

    Amb un nivell de confiança del $95\,\%$, el temps mitjà és entre $22{,}23$ i $27{,}77$ minuts.

    La mitjana anterior, $28$ minuts, és més gran que tots els valors de l'interval. Per tant, amb aquest nivell de confiança, **podem afirmar** que el temps mitjà ha disminuït.

    **Atenció:** els dos intervals són diferents. El de l'apartat **a)** conté el temps del $95\,\%$ de les **comandes** amb el sistema antic; el de l'apartat **b)** estima el temps **mitjà** amb el sistema nou.

---

**PAU.PE.34.**
**Residus de les llars**

*(problema d'entrenament de tipus PAU; 2,5 punts)*. Un ajuntament vol conèixer la quantitat mitjana de residus que genera una llar en una setmana. En una mostra aleatòria de $225$ llars, la mitjana ha estat de $8{,}4\,\text{kg}$, amb una desviació típica d'$1{,}8\,\text{kg}$.

Recorda que, si $Z$ segueix una distribució normal $(0,1)$, $P(-1{,}96\leq Z\leq 1{,}96)=0{,}95$ i $P(-2{,}58\leq Z\leq 2{,}58)=0{,}99$, i que l'interval de confiança per a la mitjana (mostres grans amb la variància $\sigma^2$ desconeguda) amb un nivell de confiança $\gamma\in(0,1)$ és

$$
\left[\bar{x}-z_\gamma\frac{s}{\sqrt{n}},\;\bar{x}+z_\gamma\frac{s}{\sqrt{n}}\right]
$$

- **a)** Construeix els intervals de confiança del $95\,\%$ i del $99\,\%$ per a la quantitat mitjana de residus per llar. Quin és més ample? Per què? *[1,25 punts]*
- **b)** Un informe afirma que la mitjana és de $8{,}6\,\text{kg}$. Amb un nivell de confiança del $95\,\%$, el podem desmentir? I si la mateixa mitjana i la mateixa desviació típica s'haguessin obtingut amb una mostra de $900$ llars? Raona les respostes. *[1,25 punts]*

??? example "Mostra la solució pas a pas del problema PAU.PE.34"
    **Apartat a**

    Les dades són $n=225$, $\bar{x}=8{,}4$ i $s=1{,}8$. No coneixem la desviació típica de la població, però la mostra és gran. Calculem

    $$
    \frac{s}{\sqrt{n}}=\frac{1{,}8}{\sqrt{225}}=\frac{1{,}8}{15}=0{,}12
    $$

    Per al $95\,\%$, $z_\gamma=1{,}96$:

    $$
    [8{,}4-1{,}96\cdot 0{,}12;\,8{,}4+1{,}96\cdot 0{,}12]=[8{,}1648;\,8{,}6352]
    $$

    Per al $99\,\%$, $z_\gamma=2{,}58$:

    $$
    [8{,}4-2{,}58\cdot 0{,}12;\,8{,}4+2{,}58\cdot 0{,}12]=[8{,}0904;\,8{,}7096]
    $$

    El del $99\,\%$ és més ample: per tenir més confiança que l'interval conté la mitjana de totes les llars, cal incloure-hi més valors.

    **Apartat b**

    Amb $225$ llars, $8{,}6$ **pertany** a l'interval del $95\,\%$, $[8{,}1648;\,8{,}6352]$. Les dades són compatibles amb l'informe i **no el podem desmentir**.

    Amb $900$ llars, l'interval del $95\,\%$ és

    $$
    \left[8{,}4-1{,}96\cdot\frac{1{,}8}{\sqrt{900}},\;8{,}4+1{,}96\cdot\frac{1{,}8}{\sqrt{900}}\right]=[8{,}2824;\,8{,}5176]
    $$

    Ara $8{,}6$ és més gran que tots els valors de l'interval. Amb un nivell de confiança del $95\,\%$, **podem desmentir** l'informe: la mitjana és més petita.

    La mostra és quatre vegades més gran i l'interval, la meitat d'ample. Amb una estimació més precisa, la mateixa diferència ja és suficient per descartar el valor de l'informe.
