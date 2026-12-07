// Avís temporal: el bloc de probabilitat i estadística encara està en revisió.
// Quan el professor l'hagi revisat, elimina aquest fitxer i la seva línia a
// `extra_javascript` de zensical.toml.
(function () {
  "use strict";

  var BLOC = "/probabilitat-estadistica/";
  // Les eines ja porten el seu avís; les pàgines temporals `__pdf-` s'imprimeixen
  // als reculls en PDF i no l'han de dur.
  var EXCLOSOS = ["/probabilitat-estadistica/eines/", "/__pdf-"];

  function afegeixAvis() {
    var ruta = window.location.pathname;
    if (ruta.indexOf(BLOC) === -1) return;
    for (var i = 0; i < EXCLOSOS.length; i++) {
      if (ruta.indexOf(EXCLOSOS[i]) !== -1) return;
    }
    var titol = document.querySelector(".md-content__inner h1");
    if (!titol || document.querySelector(".avis-en-revisio")) return;

    var avis = document.createElement("div");
    avis.className = "admonition warning avis-en-revisio";
    avis.innerHTML =
      '<p class="admonition-title">En construcció</p>' +
      "<p>Aquest bloc encara s'està revisant. Hi pot haver errades i els " +
      "continguts, els exercicis i els PDF poden canviar.</p>";
    titol.insertAdjacentElement("afterend", avis);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", afegeixAvis, { once: true });
  } else {
    afegeixAvis();
  }
})();
