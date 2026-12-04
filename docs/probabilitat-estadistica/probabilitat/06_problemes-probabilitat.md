# Problemes de probabilitat

En els problemes contextualitzats, la part més important és traduir l'enunciat: definir els esdeveniments i reconèixer quina probabilitat representa cada dada. Després, cal triar l'eina que organitzi millor la informació.

## 1. Passos per resoldre un problema

!!! tip "Procediment"
    1. **Defineix els esdeveniments** amb una lletra i una frase.
    2. **Escriu les dades** amb la notació adequada i distingeix les que són condicionades.
    3. **Organitza la informació** en un diagrama de Venn, una taula de contingència o un diagrama d'arbre.
    4. **Escriu què et demanen** amb la mateixa notació.
    5. **Indica la fórmula, substitueix i calcula.**
    6. **Respon amb una frase** i comprova que el resultat és raonable.

## 2. Interpretació de les dades

La dificultat més habitual és distingir una intersecció d'una probabilitat condicionada. Cal preguntar-se **sobre quin conjunt** es calcula el percentatge.

Triem un alumne a l'atzar i anomenem $A$: «fa atletisme» i $M$: «estudia música».

| Expressió de l'enunciat | Sobre qui es calcula? | Notació |
|:---|:---|:---:|
| El $40\,\%$ dels alumnes fa atletisme. | Tots els alumnes | $P(A)=0{,}4$ |
| El $10\,\%$ dels alumnes fa atletisme i estudia música. | Tots els alumnes | $P(A\cap M)=0{,}1$ |
| El $25\,\%$ dels alumnes que fan atletisme estudia música. | Els que fan atletisme | $P(M\mid A)=0{,}25$ |
| Entre els que no fan atletisme, el $30\,\%$ estudia música. | Els que no fan atletisme | $P(M\mid\overline{A})=0{,}3$ |
| Si un alumne estudia música, la probabilitat que faci atletisme... | Els que estudien música | $P(A\mid M)$ |

!!! note "Expressions que indiquen una condició"
    «Si sabem que», «si resulta que», «sabent que», «entre els que», «dels que» i «d'aquests» acostumen a introduir una probabilitat condicionada.

## 3. Quina eina convé fer servir?

| Dades de l'enunciat | Eina recomanada |
|:---|:---|
| $P(A)$, $P(B)$ i $P(A\cap B)$ o $P(A\cup B)$ | Diagrama de Venn i propietats de la probabilitat |
| Nombres o percentatges de persones o objectes classificats segons dues característiques | Taula de contingència |
| Un experiment per etapes, o percentatges de cada grup | Diagrama d'arbre |
| Dos llançaments amb tots els resultats equiprobables | Taula de doble entrada i regla de Laplace |

Sovint un mateix problema es pot resoldre amb més d'una eina. Tria la que et resulti més clara.

## 4. Problema amb dos esdeveniments compatibles

!!! example "Abonaments d'un centre cultural"
    El $45\,\%$ dels socis d'un centre cultural està abonat al cicle de cinema, el $30\,\%$ està abonat al de teatre i el $15\,\%$ està abonat a tots dos. Triem un soci a l'atzar.

    **a)** Quina és la probabilitat que estigui abonat a algun dels dos cicles?

    **b)** Quina és la probabilitat que estigui abonat al teatre, però no al cinema?

    **c)** Si sabem que està abonat a algun dels dos cicles, quina és la probabilitat que ho estigui al de cinema?

    **d)** Són independents els esdeveniments «estar abonat al cinema» i «estar abonat al teatre»?

    **Resolució**

    Anomenem $C$: «està abonat al cicle de cinema» i $T$: «està abonat al cicle de teatre». Sabem que

    $$
    P(C)=0{,}45
    \qquad
    P(T)=0{,}3
    \qquad
    P(C\cap T)=0{,}15
    $$

    **a)** Ens demanen la probabilitat de la unió:

    $$
    P(C\cup T)=P(C)+P(T)-P(C\cap T)=0{,}45+0{,}3-0{,}15=0{,}6
    $$

    **b)** A la probabilitat de $T$ li traiem la part comuna:

    $$
    P(T\cap\overline{C})=P(T)-P(C\cap T)=0{,}3-0{,}15=0{,}15
    $$

    **c)** La condició és $C\cup T$:

    $$
    P(C\mid C\cup T)=\frac{P\big(C\cap(C\cup T)\big)}{P(C\cup T)}
    $$

    Tots els socis abonats al cinema estan abonats a algun dels dos cicles, és a dir, $C\cap(C\cup T)=C$. Per tant,

    $$
    P(C\mid C\cup T)=\frac{P(C)}{P(C\cup T)}=\frac{0{,}45}{0{,}6}=0{,}75
    $$

    **d)** Comparem la probabilitat de la intersecció amb el producte:

    $$
    P(C)\,P(T)=0{,}45\cdot 0{,}3=0{,}135\neq 0{,}15=P(C\cap T)
    $$

    Els esdeveniments són **dependents**.

## 5. Problema amb dos grups

!!! example "Concert d'una escola de música"
    Una escola de música té $80$ alumnes: $50$ de grau elemental i $30$ de grau professional. Participa en el concert de Nadal el $40\,\%$ dels alumnes de grau elemental i el $90\,\%$ dels de grau professional.

    **a)** Quina és la probabilitat que un alumne triat a l'atzar participi en el concert?

    **b)** Si un alumne participa en el concert, quina és la probabilitat que sigui de grau professional?

    **c)** Triem dos alumnes de l'escola a l'atzar. Quina és la probabilitat que tots dos siguin de grau professional?

    **Resolució**

    Anomenem $L$: «és de grau elemental», $F$: «és de grau professional» i $C$: «participa en el concert». Les dades són

    $$
    P(L)=\frac{50}{80}
    \qquad
    P(F)=\frac{30}{80}
    \qquad
    P(C\mid L)=0{,}4
    \qquad
    P(C\mid F)=0{,}9
    $$

    <figure markdown="span">
      ![Diagrama d'arbre amb el grau dels alumnes i la participació en el concert](../../img/probabilitat/fig_6_9_escola_musica.svg?v=1){ width="560" }
      <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_9_escola_musica.tex">Figura 6.9.</a></strong> Alumnes que participen en el concert.</figcaption>
    </figure>

    **a)** Apliquem la probabilitat total:

    $$
    P(C)=P(L)\,P(C\mid L)+P(F)\,P(C\mid F)=\frac{50}{80}\cdot 0{,}4+\frac{30}{80}\cdot 0{,}9=0{,}25+0{,}3375=0{,}5875
    $$

    **b)** Apliquem el teorema de Bayes:

    $$
    P(F\mid C)=\frac{P(F)\,P(C\mid F)}{P(C)}=\frac{0{,}3375}{0{,}5875}\approx 0{,}5745
    $$

    **c)** Els dos alumnes són diferents. Per tant, l'extracció és sense reemplaçament:

    $$
    P(F_1\cap F_2)=\frac{30}{80}\cdot\frac{29}{79}=\frac{870}{6320}\approx 0{,}1377
    $$

    **Una altra manera de resoldre els apartats a i b**

    Com que coneixem el nombre d'alumnes, podem construir la taula de contingència. Participen en el concert $0{,}4\cdot 50=20$ alumnes de grau elemental i $0{,}9\cdot 30=27$ de grau professional:

    | | $C$ | $\overline{C}$ | Total |
    |:---|:---:|:---:|:---:|
    | $L$ | $20$ | $30$ | $50$ |
    | $F$ | $27$ | $3$ | $30$ |
    | **Total** | $47$ | $33$ | $80$ |

    $$
    P(C)=\frac{47}{80}=0{,}5875
    \qquad
    P(F\mid C)=\frac{27}{47}\approx 0{,}5745
    $$

## 6. Comprovació del resultat

Abans de donar un problema per acabat, comprova:

- que totes les probabilitats són entre $0$ i $1$;
- que les branques que surten d'un mateix punt de l'arbre sumen $1$;
- que els totals de la taula quadren per files i per columnes;
- que $P(A\cap B)$ no és més gran que $P(A)$ ni que $P(B)$;
- que la resposta contesta exactament la pregunta, amb una frase.

!!! warning "Arrodoneix només al final"
    Treballa amb fraccions o amb tots els decimals de la calculadora i arrodoneix el resultat final a quatre decimals. Si arrodoneixes els resultats intermedis, l'error es pot acumular.
