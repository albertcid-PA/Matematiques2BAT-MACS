# Resolutor de probabilitat

!!! abstract "Tres maneres de resoldre"
    Escriu les dades d'un exercici i l'eina el resoldrà amb un **diagrama d'arbre**, una **taula de contingència** o un **diagrama de Venn**, amb la mateixa notació que els apunts.

    Pots mostrar els passos d'un en un per comparar-los amb el teu procediment.

<div id="probability-tool" class="fa-tool pb-tool" data-tool-url="../../../javascripts/probability-tool.js?v=1">
  <noscript>
    <p class="fa-message fa-message--error">Cal activar el JavaScript del navegador per utilitzar aquesta eina.</p>
  </noscript>
  <div class="fa-message" role="alert" hidden></div>
</div>

## Quina pestanya has de triar?

| Dades de l'enunciat | Pestanya |
|:--|:--|
| Percentatges de cada grup, o un experiment en dues etapes | Arbre i Bayes |
| Nombres o percentatges sobre el total, classificats segons dues característiques | Taula de contingència |
| Probabilitats com $P(A)$, $P(B)$, $P(A\cap B)$, $P(A\cup B)$ o $P(A\mid B)$ | Dos esdeveniments |

!!! tip "La feina important és traduir l'enunciat"
    L'eina no llegeix el problema. Abans de fer-la servir, escriu en paper què significa cada lletra i decideix si cada dada és una intersecció o una probabilitat condicionada. Si tens dubtes, repassa [Problemes de probabilitat](../probabilitat/06_problemes-probabilitat.md).

!!! note "Criteri de càlcul"
    L'eina fa tots els càlculs de manera exacta i només arrodoneix a quatre decimals quan escriu un resultat. Si tu arrodoneixes abans, l'última xifra pot ser diferent.

!!! warning "Abast de l'eina"
    - L'arbre té dues etapes: un origen, amb entre dues i quatre opcions, i un resultat que passa o no passa.
    - La taula admet entre dues i quatre files i columnes.
    - A la pestanya «Dos esdeveniments» cal que les dades permetin trobar $P(A)$, $P(B)$ i $P(A\cap B)$ amb les propietats dels apunts.
