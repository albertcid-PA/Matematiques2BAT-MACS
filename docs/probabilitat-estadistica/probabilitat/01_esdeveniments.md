# Esdeveniments

Abans de calcular cap probabilitat, hem de saber què pot passar i escriure amb precisió allò que ens demanen. En aquest apartat posem nom als resultats d'un experiment i aprenem a combinar-los.

## 1. Experiments aleatoris i espai mostral

!!! abstract "Definicions"
    - Un **experiment aleatori** és aquell del qual coneixem els resultats possibles, però no podem predir quin sortirà.
    - L'**espai mostral**, $E$, és el conjunt de tots els resultats possibles.
    - Un **esdeveniment** és qualsevol conjunt de resultats de l'espai mostral. El designem amb una lletra majúscula: $A$, $B$, $C$...

Un esdeveniment **passa** quan el resultat de l'experiment és un dels seus elements. N'hi ha dos d'especials:

- l'**esdeveniment segur**, $E$, que passa sempre;
- l'**esdeveniment impossible**, $\varnothing$, que no passa mai.

!!! example "El mateix experiment, dos espais mostrals"
    Llancem dues monedes i indiquem amb $c$ la cara i amb $+$ la creu.

    - Si anotem què surt a cada moneda, $E=\{(c,c),(c,+),(+,c),(+,+)\}$.
    - Si només comptem el nombre de cares, $E=\{0,1,2\}$.

    L'espai mostral depèn d'allò que observem. En el primer cas, l'esdeveniment $A$: «surt exactament una cara» és $A=\{(c,+),(+,c)\}$.

!!! note "Altres noms"
    En alguns textos, els esdeveniments s'anomenen **successos** i l'espai mostral s'escriu $\Omega$.

## 2. Operacions amb esdeveniments

A partir de dos esdeveniments $A$ i $B$ en podem formar d'altres. La part pintada de cada diagrama representa els resultats de l'esdeveniment indicat.

<figure markdown="span">
  ![Quatre diagrames de Venn amb la unió, la intersecció, el contrari i la diferència de dos esdeveniments](../../img/probabilitat/fig_6_1_operacions_esdeveniments.svg?v=1){ width="620" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_1_operacions_esdeveniments.tex">Figura 6.1.</a></strong> Operacions amb esdeveniments.</figcaption>
</figure>

| Operació | Es llegeix | Passa quan... |
|:---|:---|:---|
| $A\cup B$ | $A$ o $B$ | passa almenys un dels dos |
| $A\cap B$ | $A$ i $B$ | passen tots dos alhora |
| $\overline{A}$ | contrari d'$A$, no $A$ | no passa $A$ |
| $A-B=A\cap\overline{B}$ | $A$ però no $B$ | passa $A$ i no passa $B$ |

!!! example "Operacions en el llançament d'un dau"
    Llancem un dau de sis cares i considerem els esdeveniments $A$: «surt un nombre parell» i $B$: «surt un nombre més gran que $3$». Troba $A\cup B$, $A\cap B$, $\overline{A}$ i $A-B$.

    **Resolució**

    Escrivim els elements de cada esdeveniment:

    $$
    E=\{1,2,3,4,5,6\}
    \qquad
    A=\{2,4,6\}
    \qquad
    B=\{4,5,6\}
    $$

    Fem les operacions:

    - $A\cup B=\{2,4,5,6\}$: surt un nombre parell o més gran que $3$.
    - $A\cap B=\{4,6\}$: surt un nombre parell i més gran que $3$.
    - $\overline{A}=\{1,3,5\}$: surt un nombre senar.
    - $A-B=\{2\}$: surt un nombre parell que no és més gran que $3$.

!!! warning "La «o» de la unió no exclou"
    $A\cup B$ també inclou els resultats en què passen tots dos esdeveniments. Si volem que en passi **només un**, hem d'escriure $(A\cap\overline{B})\cup(\overline{A}\cap B)$.

## 3. Lleis de De Morgan

Les lleis de De Morgan relacionen el contrari d'una unió o d'una intersecció amb els contraris de cada esdeveniment.

!!! abstract "Lleis de De Morgan"
    $$
    \overline{A\cup B}=\overline{A}\cap\overline{B}
    \qquad\qquad
    \overline{A\cap B}=\overline{A}\cup\overline{B}
    $$

<figure markdown="span">
  ![Dos diagrames de Venn: en el primer hi ha pintat l'exterior de la unió; en el segon, tot menys la intersecció](../../img/probabilitat/fig_6_2_lleis_morgan.svg?v=1){ width="620" }
  <figcaption><strong><a href="https://github.com/albertcid-PA/Matematiques2BAT-MACS/blob/main/figures/tikz/probabilitat/fig_6_2_lleis_morgan.tex">Figura 6.2.</a></strong> Interpretació gràfica de les lleis de De Morgan.</figcaption>
</figure>

En el llenguatge habitual són dues idees senzilles:

- el contrari de «passa almenys un» és «**no en passa cap**»;
- el contrari de «passen tots dos» és «**almenys un no passa**».

!!! example "Comprovació amb el dau"
    Amb $A=\{2,4,6\}$ i $B=\{4,5,6\}$, tenim $\overline{A}=\{1,3,5\}$ i $\overline{B}=\{1,2,3\}$.

    $$
    \overline{A\cup B}=\{1,3\}=\overline{A}\cap\overline{B}
    $$

    $$
    \overline{A\cap B}=\{1,2,3,5\}=\overline{A}\cup\overline{B}
    $$

## 4. Esdeveniments compatibles i incompatibles

!!! abstract "Definició"
    - $A$ i $B$ són **incompatibles** si no poden passar alhora: $A\cap B=\varnothing$.
    - $A$ i $B$ són **compatibles** si poden passar alhora: $A\cap B\neq\varnothing$.

En el llançament d'un dau, «surt un $2$» i «surt un nombre senar» són incompatibles. En canvi, «surt un nombre parell» i «surt un nombre més gran que $3$» són compatibles, perquè poden sortir el $4$ i el $6$.

!!! warning "Incompatible no vol dir contrari"
    Un esdeveniment i el seu contrari són sempre incompatibles, però dos esdeveniments incompatibles no han de ser contraris. «Surt un $2$» i «surt un nombre senar» són incompatibles i, si surt un $4$, no en passa cap dels dos.

## 5. De l'enunciat a la notació

En un problema, els esdeveniments venen descrits amb paraules. Aquestes són les expressions més habituals:

| Expressió de l'enunciat | Notació |
|:---|:---:|
| Passa $A$ o $B$; passa algun dels dos; passa almenys un dels dos | $A\cup B$ |
| Passen $A$ i $B$; passen tots dos | $A\cap B$ |
| No passa $A$ | $\overline{A}$ |
| Passa $A$ però no $B$; passa només $A$ | $A\cap\overline{B}$ |
| No passa ni $A$ ni $B$; no en passa cap | $\overline{A}\cap\overline{B}=\overline{A\cup B}$ |
| No passen tots dos; almenys un no passa | $\overline{A}\cup\overline{B}=\overline{A\cap B}$ |
| Passa exactament un dels dos | $(A\cap\overline{B})\cup(\overline{A}\cap B)$ |

!!! example "Dos serveis d'un hotel"
    Triem a l'atzar un client d'un hotel i considerem els esdeveniments $G$: «fa servir el gimnàs» i $S$: «fa servir la sauna».

    - «Fa servir algun dels dos serveis»: $G\cup S$.
    - «Fa servir el gimnàs, però no la sauna»: $G\cap\overline{S}$.
    - «No fa servir cap dels dos serveis»: $\overline{G}\cap\overline{S}=\overline{G\cup S}$.

!!! tip "Defineix sempre els esdeveniments"
    Comença cada problema escrivint què representa cada lletra: «$G$: el client fa servir el gimnàs». Sense aquesta frase, expressions com $P(G\cap S)$ no tenen cap significat per a qui llegeix la resolució.
