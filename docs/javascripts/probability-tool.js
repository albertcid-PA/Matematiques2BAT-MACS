/* Resolutor de probabilitat: arbre i Bayes, taula de contingència i dos esdeveniments.
   Tots els càlculs es fan amb fraccions exactes; només s'arrodoneix en escriure el resultat. */
(function () {
  "use strict";

  const raw = String.raw;

  // ---------------------------------------------------------------------------
  // Nombres
  // ---------------------------------------------------------------------------

  function gcd(a, b) {
    let x = a < 0n ? -a : a;
    let y = b < 0n ? -b : b;
    while (y !== 0n) [x, y] = [y, x % y];
    return x;
  }

  class Fraction {
    constructor(numerator, denominator = 1n) {
      let n = BigInt(numerator);
      let d = BigInt(denominator);
      if (d === 0n) throw new Error("No es pot dividir entre zero.");
      if (d < 0n) { n = -n; d = -d; }
      const divisor = gcd(n, d) || 1n;
      this.n = n / divisor;
      this.d = d / divisor;
    }

    add(other) { return new Fraction(this.n * other.d + other.n * this.d, this.d * other.d); }
    sub(other) { return new Fraction(this.n * other.d - other.n * this.d, this.d * other.d); }
    mul(other) { return new Fraction(this.n * other.n, this.d * other.d); }
    div(other) { return new Fraction(this.n * other.d, this.d * other.n); }
    eq(other) { return this.n === other.n && this.d === other.d; }
    lt(other) { return this.n * other.d < other.n * this.d; }
    isZero() { return this.n === 0n; }
    isNegative() { return this.n < 0n; }
  }

  const ZERO = new Fraction(0n);
  const ONE = new Fraction(1n);

  function sum(values) {
    return values.reduce((total, value) => total.add(value), ZERO);
  }

  // Nombre de decimals d'una fracció amb desenvolupament decimal finit, o -1.
  function decimalPlaces(value) {
    let d = value.d;
    let twos = 0;
    let fives = 0;
    while (d % 2n === 0n) { d /= 2n; twos += 1; }
    while (d % 5n === 0n) { d /= 5n; fives += 1; }
    return d === 1n ? Math.max(twos, fives) : -1;
  }

  function decimalText(value, places) {
    const scale = 10n ** BigInt(places);
    const negative = value.n < 0n;
    const n = negative ? -value.n : value.n;
    const scaled = (2n * n * scale + value.d) / (2n * value.d);
    const digits = scaled.toString().padStart(places + 1, "0");
    const whole = digits.slice(0, digits.length - places);
    const fraction = places ? digits.slice(-places) : "";
    return `${negative ? "-" : ""}${whole}${fraction ? `,${fraction}` : ""}`;
  }

  const MAX_EXACT_PLACES = 8;

  function hasExactDecimal(value) {
    const places = decimalPlaces(value);
    return places >= 0 && places <= MAX_EXACT_PLACES;
  }

  // Text sense LaTeX, per als dibuixos i els missatges.
  function plain(value) {
    if (hasExactDecimal(value)) return decimalText(value, decimalPlaces(value));
    return `${value.n}/${value.d}`;
  }

  // Separa els milers a partir de cinc xifres, com als apunts.
  function groupTex(text) {
    const [whole, fraction] = text.split(",");
    const digits = whole.replace("-", "");
    const grouped = digits.length > 4 ? digits.replace(/\B(?=(\d{3})+$)/g, raw`\,`) : digits;
    return `${whole.startsWith("-") ? "-" : ""}${grouped}${fraction ? `{,}${fraction}` : ""}`;
  }

  function tex(value) {
    if (hasExactDecimal(value)) return groupTex(decimalText(value, decimalPlaces(value)));
    return raw`\frac{${value.n}}{${value.d}}`;
  }

  // Dins d'una fracció, les fraccions interiors s'escriuen amb barra.
  function texSmall(value) {
    return hasExactDecimal(value) ? tex(value) : `${value.n}/${value.d}`;
  }

  function approxTex(value) {
    return raw`\approx ${groupTex(decimalText(value, 4))}`;
  }

  // «=0,25» si és exacte; «≈0,6222» si cal arrodonir.
  function resultTex(value) {
    return hasExactDecimal(value) ? `=${tex(value)}` : approxTex(value);
  }

  // Com l'anterior, però conserva la fracció exacta perquè es farà servir després.
  function fullResultTex(value) {
    return hasExactDecimal(value) ? `=${tex(value)}` : `=${tex(value)}${approxTex(value)}`;
  }

  function parseDecimal(text) {
    const source = text.trim().replace(",", ".");
    if (!/^\d+(\.\d+)?$/.test(source)) return null;
    const [whole, fraction = ""] = source.split(".");
    return new Fraction(BigInt(whole + fraction), 10n ** BigInt(fraction.length));
  }

  // Accepta «0,4», «0.4», «2/5» i «40 %». Retorna null si el camp és buit.
  function parseNumber(text, label) {
    let source = String(text).trim();
    if (!source) return null;
    const invalid = () => new Error(`El valor «${String(text).trim()}» de ${label} no és vàlid. Escriu-lo com 0,4, 2/5 o 40 %.`);
    if (/^-/.test(source)) throw new Error(`El valor de ${label} no pot ser negatiu.`);
    let percentage = false;
    if (source.endsWith("%")) {
      percentage = true;
      source = source.slice(0, -1).trim();
    }
    const parts = source.split("/");
    if (parts.length > 2) throw invalid();
    const numbers = parts.map(parseDecimal);
    if (numbers.some((number) => number === null)) throw invalid();
    if (numbers.length === 2 && numbers[1].isZero()) throw new Error(`El denominador de ${label} no pot ser zero.`);
    let value = numbers.length === 2 ? numbers[0].div(numbers[1]) : numbers[0];
    if (percentage) value = value.div(new Fraction(100n));
    return value;
  }

  function parseProbability(text, label) {
    const value = parseNumber(text, label);
    if (value && ONE.lt(value)) {
      const typed = String(text).trim();
      const hint = /[%/]/.test(typed) ? "" : ` Si volies dir el ${typed} %, escriu «${typed} %».`;
      throw new Error(`${label} ha de ser un nombre entre 0 i 1.${hint}`);
    }
    return value;
  }

  // ---------------------------------------------------------------------------
  // Noms dels esdeveniments
  // ---------------------------------------------------------------------------

  // «A», «A1» o «no A» (contrari).
  function parseName(text) {
    const match = /^(no\s+)?([A-Za-zÀ-ÿ])(\d?)$/i.exec(String(text).trim());
    if (!match) return null;
    const base = match[2].toUpperCase() + match[3];
    return { base, negated: Boolean(match[1]) };
  }

  function requireName(text) {
    const name = parseName(text);
    if (!name) throw new Error(`El nom «${String(text).trim()}» no és vàlid. Fes servir una lletra (A), una lletra i una xifra (A1) o el contrari (no A).`);
    return name;
  }

  function baseTex(base) {
    return base.length > 1 ? `${base[0]}_${base[1]}` : base;
  }

  function nameTex(name) {
    return name.negated ? raw`\overline{${baseTex(name.base)}}` : baseTex(name.base);
  }

  function namePlain(name) {
    return name.negated ? `no ${name.base}` : name.base;
  }

  function opposite(name) {
    return { base: name.base, negated: !name.negated };
  }

  // Els noms d'un grup han de ser diferents. «A» i «no A» ja cobreixen tots els casos.
  function checkGroup(names, what) {
    const keys = names.map(namePlain);
    if (new Set(keys).size !== keys.length) throw new Error(`Hi ha noms repetits ${what}.`);
    const negated = names.find((name) => name.negated);
    if (!negated) return;
    if (names.length !== 2 || !names.some((name) => name.base === negated.base && !name.negated)) {
      throw new Error(`El nom «${namePlain(negated)}» només es pot fer servir si hi ha dues opcions, «${negated.base}» i «no ${negated.base}».`);
    }
  }

  const P = (content) => `P(${content})`;
  const both = (a, b) => raw`${nameTex(a)}\cap ${nameTex(b)}`;
  const given = (a, b) => raw`${nameTex(a)}\mid ${nameTex(b)}`;

  // ---------------------------------------------------------------------------
  // Dibuixos
  // ---------------------------------------------------------------------------

  // El nom d'un esdeveniment dins d'un SVG, centrat en (x, y).
  function svgName(name, x, y, className) {
    const size = 17;
    const hasIndex = name.base.length > 1;
    const letterWidth = size * 0.68;
    const width = letterWidth + (hasIndex ? size * 0.36 : 0);
    const left = x - width / 2;
    const index = hasIndex ? `<tspan dy="4" font-size="11" font-style="normal">${name.base[1]}</tspan>` : "";
    const bar = name.negated
      ? `<line class="${className} pb-bar" x1="${left + 1}" x2="${left + width + 1}" y1="${y - 9}" y2="${y - 9}"/>` : "";
    return `<text class="pb-name ${className}" x="${left}" y="${y + 5}">${name.base[0]}${index}</text>${bar}`;
  }

  function treeSvg(branches, result) {
    const rowHeight = 84;
    const top = 44;
    const height = top + rowHeight * branches.length;
    const middle = top + (rowHeight * branches.length) / 2;
    const contrary = opposite(result);
    const parts = [];
    const edge = (x1, y1, x2, y2, label) => {
      const dy = y2 - y1;
      const x = (x1 + x2) / 2;
      const y = (y1 + y2) / 2 + (dy > 0 ? 17 : -7);
      const offset = Math.abs(dy) > 40 ? -Math.min(20, Math.abs(dy) / 5) : 0;
      parts.push(`<line class="pb-edge" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`);
      parts.push(`<text class="pb-label" x="${x + offset}" y="${y}">${label}</text>`);
    };
    branches.forEach((branch, index) => {
      const y = top + rowHeight * (index + 0.5);
      edge(14, middle, 138, y, plain(branch.prior));
      parts.push(svgName(branch.name, 154, y, "pb-first"));
      [[result, branch.conditional, -21], [contrary, ONE.sub(branch.conditional), 21]].forEach(([name, probability, dy], leaf) => {
        edge(170, y + dy / 5, 298, y + dy, plain(probability));
        parts.push(svgName(name, 314, y + dy, "pb-second"));
        const path = branch.prior.mul(probability);
        parts.push(`<text class="pb-path${leaf === 0 ? " pb-path--main" : ""}" x="340" y="${y + dy + 5}">${plain(path)}</text>`);
      });
    });
    const label = `Diagrama d'arbre amb ${branches.length} orígens. ${branches.map((branch) => `${namePlain(branch.name)}: ${plain(branch.prior)}; ${namePlain(result)} si ${namePlain(branch.name)}: ${plain(branch.conditional)}`).join(". ")}.`;
    return `<div class="pb-drawing"><svg viewBox="0 0 440 ${height}" role="img" aria-label="${label}">
      <text class="pb-heading" x="154" y="20">Origen</text><text class="pb-heading" x="314" y="20">Resultat</text><text class="pb-heading pb-heading--start" x="362" y="20">Camí</text>
      ${parts.join("")}</svg></div>`;
  }

  function vennSvg(a, b, regions) {
    const label = `Diagrama de Venn. Només ${a.base}: ${plain(regions.onlyA)}; tots dos: ${plain(regions.both)}; només ${b.base}: ${plain(regions.onlyB)}; cap dels dos: ${plain(regions.none)}.`;
    return `<div class="pb-drawing pb-drawing--venn"><svg viewBox="0 0 440 270" role="img" aria-label="${label}">
      <rect class="pb-edge" x="4" y="4" width="432" height="262"/>
      <circle class="pb-circle pb-first" cx="165" cy="130" r="92"/>
      <circle class="pb-circle pb-second" cx="275" cy="130" r="92"/>
      ${svgName(a, 78, 48, "pb-first")}${svgName(b, 362, 48, "pb-second")}${svgName({ base: "E", negated: false }, 24, 246, "pb-muted")}
      <text class="pb-label" x="124" y="136">${plain(regions.onlyA)}</text>
      <text class="pb-label pb-both" x="220" y="136">${plain(regions.both)}</text>
      <text class="pb-label" x="316" y="136">${plain(regions.onlyB)}</text>
      <text class="pb-label" x="388" y="246">${plain(regions.none)}</text></svg></div>`;
  }

  // ---------------------------------------------------------------------------
  // Passos
  // ---------------------------------------------------------------------------

  const inline = (content) => raw`\(${content}\)`;
  const block = (content) => raw`<div class="fa-formula">\[${content}\]</div>`;
  const aligned = (lines) => block(raw`\begin{aligned}${lines.join(lines.some((line) => line.includes(raw`\frac`)) ? raw`\\[1.6ex]` : raw`\\[0.6ex]`)}\end{aligned}`);

  function step(title, ...content) {
    return { title, html: content.join("") };
  }

  const text = (content) => `<p class="dt-step-explanation">${content}</p>`;

  // Pestanya 1. Arbre, probabilitat total i teorema de Bayes.
  function solveTree(input) {
    const result = requireName(input.result);
    const names = input.branches.map((branch) => requireName(branch.name));
    checkGroup(names, "entre els orígens");
    if (names.some((name) => name.base === result.base)) throw new Error("El resultat i els orígens han de tenir noms diferents.");

    const priors = input.branches.map((branch, index) => parseProbability(branch.prior, `P(${namePlain(names[index])})`));
    const conditionals = input.branches.map((branch, index) => {
      const label = `P(${namePlain(result)} | ${namePlain(names[index])})`;
      const value = parseProbability(branch.conditional, label);
      if (!value) throw new Error(`Falta ${label}. És la probabilitat del resultat calculada només entre els casos d'aquest origen.`);
      return value;
    });
    const blanks = priors.map((value, index) => (value ? -1 : index)).filter((index) => index >= 0);
    if (blanks.length > 1) throw new Error("Només pots deixar en blanc la probabilitat d'un dels orígens.");
    const known = sum(priors.filter(Boolean));
    if (blanks.length && ONE.lt(known)) throw new Error(`Les probabilitats dels orígens ja sumen ${plain(known)} i no poden passar d'1.`);
    if (!blanks.length && !known.eq(ONE)) {
      throw new Error(`Les probabilitats dels orígens han de sumar 1 i sumen ${plain(known)}. Si no són exactes, escriu-les com a fracció.`);
    }
    const missing = blanks.length ? blanks[0] : -1;
    if (missing >= 0) priors[missing] = ONE.sub(known);

    const branches = names.map((name, index) => ({ name, prior: priors[index], conditional: conditionals[index] }));
    const contrary = opposite(result);
    const steps = [];

    const priorTex = branches.map((branch, index) => {
      if (index !== missing) return `${P(nameTex(branch.name))}=${tex(branch.prior)}`;
      const rest = branches.filter((_, other) => other !== index).map((other) => tex(other.prior)).join("-");
      return `${P(nameTex(branch.name))}=1-${rest}=${tex(branch.prior)}`;
    });
    const conditionalTex = branches.map((branch) => `${P(given(result, branch.name))}=${tex(branch.conditional)}`);
    steps.push(step(
      "Escrivim les dades",
      text(`Les probabilitats dels orígens sumen ${inline("1")}. Les altres són condicionades: es calculen només entre els casos de cada origen.`),
      block(priorTex.join(raw`\qquad `)),
      block(conditionalTex.join(raw`\qquad `)),
    ));

    steps.push(step(
      "Dibuixem l'arbre",
      text("Les branques que surten d'un mateix punt sumen <strong>1</strong>. La probabilitat de cada camí és el producte de les seves branques."),
      treeSvg(branches, result),
    ));

    const paths = branches.map((branch) => branch.prior.mul(branch.conditional));
    steps.push(step(
      `Calculem els camins que acaben en ${inline(nameTex(result))}`,
      text("Apliquem la regla del producte."),
      aligned(branches.map((branch, index) => raw`${P(both(branch.name, result))}&=${P(nameTex(branch.name))}\,${P(given(result, branch.name))}=${tex(branch.prior)}\cdot ${tex(branch.conditional)}=${tex(paths[index])}`)),
    ));

    const total = sum(paths);
    steps.push(step(
      "Probabilitat total",
      text(`Sumem tots els camins que acaben en ${inline(nameTex(result))}.`),
      aligned([
        `${P(nameTex(result))}&=${branches.map((branch) => P(both(branch.name, result))).join("+")}`,
        `&=${paths.map(tex).join("+")}${fullResultTex(total)}`,
      ]),
    ));

    const bayes = (event, eventTotal, eventPaths) => {
      const posteriors = eventPaths.map((path) => path.div(eventTotal));
      const exact = posteriors.every(hasExactDecimal);
      return step(
        `Teorema de Bayes si sabem que ha passat ${inline(nameTex(event))}`,
        text(`Dividim cada camí entre ${inline(P(nameTex(event)))}.`),
        aligned(branches.map((branch, index) => raw`${P(given(branch.name, event))}&=\frac{${P(both(branch.name, event))}}{${P(nameTex(event))}}=\frac{${texSmall(eventPaths[index])}}{${texSmall(eventTotal)}}${resultTex(posteriors[index])}`)),
        text(`<strong>Comprovació:</strong> aquestes probabilitats han de sumar ${inline("1")}${exact ? "" : ", llevat de la petita diferència que pot sortir en arrodonir"}.`),
      );
    };

    if (total.isZero()) {
      steps.push(step("Teorema de Bayes", text(`Com que ${inline(`${P(nameTex(result))}=0`)}, no es pot condicionar a ${inline(nameTex(result))}.`)));
    } else {
      steps.push(bayes(result, total, paths));
    }

    const contraryTotal = ONE.sub(total);
    const contraryPaths = branches.map((branch) => branch.prior.mul(ONE.sub(branch.conditional)));
    if (!contraryTotal.isZero()) {
      const contraryStep = bayes(contrary, contraryTotal, contraryPaths);
      contraryStep.html = text(`Primer calculem la probabilitat del contrari i els camins que hi acaben.`)
        + block(`${P(nameTex(contrary))}=1-${P(nameTex(result))}=1-${tex(total)}=${tex(contraryTotal)}`)
        + aligned(branches.map((branch, index) => raw`${P(both(branch.name, contrary))}&=${tex(branch.prior)}\cdot ${tex(ONE.sub(branch.conditional))}=${tex(contraryPaths[index])}`))
        + contraryStep.html;
      steps.push(contraryStep);
    }
    return { steps, values: { total, posteriors: total.isZero() ? null : paths.map((path) => path.div(total)) } };
  }

  // Pestanya 2. Taula de contingència. L'última fila i l'última columna són els totals.
  function completeTable(cells) {
    const rows = cells.length;
    const columns = cells[0].length;
    const table = cells.map((row) => row.slice());
    const operations = [];
    const lines = [];
    for (let r = 0; r < rows; r += 1) lines.push(Array.from({ length: columns }, (_, c) => [r, c]));
    for (let c = 0; c < columns; c += 1) lines.push(Array.from({ length: rows }, (_, r) => [r, c]));

    const at = ([r, c]) => table[r][c];
    let progress = true;
    while (progress) {
      progress = false;
      for (const line of lines) {
        const empty = line.filter((position) => !at(position));
        if (empty.length !== 1) continue;
        const target = empty[0];
        const total = line[line.length - 1];
        const inner = line.slice(0, -1);
        let value;
        let expression;
        if (target === total) {
          value = sum(inner.map(at));
          expression = inner.map((position) => tex(at(position))).join("+");
        } else {
          const others = inner.filter((position) => position !== target);
          value = at(total).sub(sum(others.map(at)));
          expression = [total, ...others].map((position) => tex(at(position))).join("-");
        }
        table[target[0]][target[1]] = value;
        operations.push({ row: target[0], column: target[1], value, expression });
        progress = true;
      }
    }
    const complete = table.every((row) => row.every(Boolean));
    const wrong = complete ? lines.find((line) => !sum(line.slice(0, -1).map(at)).eq(at(line[line.length - 1]))) : null;
    return { table, operations, complete, wrong };
  }

  function solveTable(input) {
    const rowNames = input.rows.map(requireName);
    const columnNames = input.columns.map(requireName);
    checkGroup(rowNames, "a les files");
    checkGroup(columnNames, "a les columnes");
    if (rowNames.some((row) => columnNames.some((column) => column.base === row.base))) {
      throw new Error("Les files i les columnes han de tenir noms diferents.");
    }
    const rowTotal = rowNames.length;
    const columnTotal = columnNames.length;
    const cellText = (r, c, format) => {
      if (r === rowTotal && c === columnTotal) return "Total general";
      if (c === columnTotal) return `Total de la fila ${format(rowNames[r])}`;
      if (r === rowTotal) return `Total de la columna ${format(columnNames[c])}`;
      return `${format(rowNames[r])} i ${format(columnNames[c])}`;
    };
    const cells = input.cells.map((row, r) => row.map((value, c) => {
      if (/%/.test(value)) throw new Error("A la taula, escriu els percentatges sense el signe % i posa 100 al total general.");
      return parseNumber(value, `la casella «${cellText(r, c, namePlain)}»`);
    }));

    const { table, operations, complete, wrong } = completeTable(cells);
    const negative = operations.find((operation) => operation.value.isNegative());
    if (negative) {
      throw new Error(`Les dades no són compatibles: a la casella «${cellText(negative.row, negative.column, namePlain)}» sortiria ${plain(negative.value)}.`);
    }
    if (!complete) throw new Error("Falten dades per completar la taula. Omple més caselles o algun dels totals.");
    if (wrong) {
      const [r, c] = wrong[wrong.length - 1];
      throw new Error(`Les dades no són compatibles: la suma no coincideix amb la casella «${cellText(r, c, namePlain)}».`);
    }
    const all = table[rowTotal][columnTotal];
    if (all.isZero()) throw new Error("El total general no pot ser zero.");

    const steps = [];
    const added = new Set(operations.map((operation) => `${operation.row},${operation.column}`));
    const head = `<tr><th></th>${columnNames.map((name) => `<th>${inline(nameTex(name))}</th>`).join("")}<th>Total</th></tr>`;
    const body = table.map((row, r) => {
      const label = r === rowTotal ? "Total" : inline(nameTex(rowNames[r]));
      return `<tr><th>${label}</th>${row.map((value, c) => `<td${added.has(`${r},${c}`) ? ' class="pb-added"' : ""}>${inline(tex(value))}</td>`).join("")}</tr>`;
    }).join("");
    const tableHtml = `<div class="fa-table-scroll pb-result-table"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
    const mathName = (name) => inline(nameTex(name));
    steps.push(operations.length
      ? step(
        "Completem la taula",
        text("En cada fila i en cada columna, les caselles han de sumar el total."),
        `<ul class="pb-operations">${operations.map((operation) => `<li>${cellText(operation.row, operation.column, mathName)}: ${inline(`${operation.expression}=${tex(operation.value)}`)}</li>`).join("")}</ul>`,
        tableHtml,
      )
      : step("Comprovem la taula", text("La taula és completa, i les files i les columnes sumen els totals."), tableHtml));

    const r = Number(input.selectedRow) || 0;
    const c = Number(input.selectedColumn) || 0;
    const a = rowNames[r];
    const b = columnNames[c];
    const cell = table[r][c];
    const totalA = table[r][columnTotal];
    const totalB = table[rowTotal][c];
    const ratio = (n, d) => raw`\frac{${texSmall(n)}}{${texSmall(d)}}${resultTex(n.div(d))}`;

    steps.push(step(
      "Probabilitats sobre el total",
      text(`Triem entre tots els casos. El denominador és el total general, ${inline(tex(all))}.`),
      aligned([
        `${P(nameTex(a))}&=${ratio(totalA, all)}`,
        `${P(nameTex(b))}&=${ratio(totalB, all)}`,
        `${P(both(a, b))}&=${ratio(cell, all)}`,
      ]),
    ));

    const union = totalA.add(totalB).sub(cell);
    steps.push(step(
      "Probabilitat de la unió",
      text(`Sumem els dos totals i restem la casella comuna, perquè s'ha comptat dues vegades.`),
      block(raw`${P(raw`${nameTex(a)}\cup ${nameTex(b)}`)}=\frac{${tex(totalA)}+${tex(totalB)}-${tex(cell)}}{${tex(all)}}=${ratio(union, all)}`),
    ));

    const conditionalLines = [];
    if (!totalA.isZero()) {
      conditionalLines.push(
        text(`Si sabem que ha passat ${inline(nameTex(a))}, ens fixem només en la <strong>fila</strong> ${inline(nameTex(a))}:`),
        block(`${P(given(b, a))}=${ratio(cell, totalA)}`),
      );
    }
    if (!totalB.isZero()) {
      conditionalLines.push(
        text(`Si sabem que ha passat ${inline(nameTex(b))}, ens fixem només en la <strong>columna</strong> ${inline(nameTex(b))}:`),
        block(`${P(given(a, b))}=${ratio(cell, totalB)}`),
      );
    }
    if (conditionalLines.length) steps.push(step("Probabilitats condicionades", ...conditionalLines));

    const pA = totalA.div(all);
    const pB = totalB.div(all);
    const pBoth = cell.div(all);
    if (!pA.isZero() && !pB.isZero()) steps.push(independenceStep(a, b, pA, pB, pBoth));
    return { steps, values: { table, pA, pB, pBoth, union: union.div(all) } };
  }

  function independenceStep(a, b, pA, pB, pBoth) {
    const product = pA.mul(pB);
    const independent = product.eq(pBoth);
    return step(
      "Estudiem la independència",
      text(`Comparem ${inline(P(both(a, b)))} amb el producte ${inline(raw`${P(nameTex(a))}\,${P(nameTex(b))}`)}.`),
      aligned([
        raw`${P(nameTex(a))}\,${P(nameTex(b))}&=${tex(pA)}\cdot ${tex(pB)}${fullResultTex(product)}`,
        `${P(both(a, b))}&${fullResultTex(pBoth)}`,
      ]),
      text(independent
        ? `Són iguals. Per tant, ${inline(nameTex(a))} i ${inline(nameTex(b))} són <strong>independents</strong>.`
        : `Són diferents. Per tant, ${inline(nameTex(a))} i ${inline(nameTex(b))} són <strong>dependents</strong>.`),
    );
  }

  // Pestanya 3. Dos esdeveniments.
  // Cada dada es representa amb una clau; «n» vol dir contrari i «g», condicionada.
  const QUANTITIES = {
    A: (a) => a,
    B: (a, b) => b,
    AB: (a, b) => raw`${a}\cap ${b}`,
    AuB: (a, b) => raw`${a}\cup ${b}`,
    nA: (a) => raw`\overline{${a}}`,
    nB: (a, b) => raw`\overline{${b}}`,
    AnB: (a, b) => raw`${a}\cap\overline{${b}}`,
    BnA: (a, b) => raw`\overline{${a}}\cap ${b}`,
    nAnB: (a, b) => raw`\overline{${a}}\cap\overline{${b}}`,
    nAunB: (a, b) => raw`\overline{${a}}\cup\overline{${b}}`,
    AgB: (a, b) => raw`${a}\mid ${b}`,
    BgA: (a, b) => raw`${b}\mid ${a}`,
    AgnB: (a, b) => raw`${a}\mid\overline{${b}}`,
    BgnA: (a, b) => raw`${b}\mid\overline{${a}}`,
  };

  const QUANTITY_TEXT = {
    A: "P(A)", B: "P(B)", AB: "P(A i B)", AuB: "P(A o B)", nA: "P(no A)", nB: "P(no B)",
    AnB: "P(A i no B)", BnA: "P(no A i B)", nAnB: "P(no A i no B)", nAunB: "P(no A o no B)",
    AgB: "P(A | B)", BgA: "P(B | A)", AgnB: "P(A | no B)", BgnA: "P(B | no A)",
  };

  // Una regla: [resultat, dades necessàries, expressió, condició]. L'expressió és una llista amb
  // l'operació i les claus, i serveix tant per calcular com per escriure la fórmula.
  const RULES = [
    ["AB", [], ["const", 0], "incompatible"],
    ["AB", ["A", "BgA"], ["mul", "A", "BgA"]],
    ["AB", ["B", "AgB"], ["mul", "B", "AgB"]],
    ["AB", ["A", "B"], ["mul", "A", "B"], "independent"],
    ["AB", ["A", "B", "AuB"], ["lin", "+A", "+B", "-AuB"]],
    ["AB", ["nAunB"], ["lin", "1", "-nAunB"]],
    ["AB", ["A", "AnB"], ["lin", "+A", "-AnB"]],
    ["AB", ["B", "BnA"], ["lin", "+B", "-BnA"]],
    ["A", ["nA"], ["lin", "1", "-nA"]],
    ["A", ["AgB"], ["same", "AgB"], "independent"],
    ["A", ["AB", "BgA"], ["div", "AB", "BgA"]],
    ["A", ["AB", "AnB"], ["lin", "+AB", "+AnB"]],
    ["A", ["AuB", "AB", "B"], ["lin", "+AuB", "+AB", "-B"]],
    ["A", ["AuB", "BnA"], ["lin", "+AuB", "-BnA"]],
    ["A", ["AB", "B"], ["div", "AB", "B"], "independent"],
    ["A", ["AuB", "B"], ["indep", "AuB", "B"], "independent"],
    ["B", ["nB"], ["lin", "1", "-nB"]],
    ["B", ["BgA"], ["same", "BgA"], "independent"],
    ["B", ["AB", "AgB"], ["div", "AB", "AgB"]],
    ["B", ["AB", "BnA"], ["lin", "+AB", "+BnA"]],
    ["B", ["AuB", "AB", "A"], ["lin", "+AuB", "+AB", "-A"]],
    ["B", ["AuB", "AnB"], ["lin", "+AuB", "-AnB"]],
    ["B", ["AB", "A"], ["div", "AB", "A"], "independent"],
    ["B", ["AuB", "A"], ["indep", "AuB", "A"], "independent"],
    ["nA", ["A"], ["lin", "1", "-A"]],
    ["nA", ["BnA", "BgnA"], ["div", "BnA", "BgnA"]],
    ["nA", ["BnA", "nAnB"], ["lin", "+BnA", "+nAnB"]],
    ["nB", ["B"], ["lin", "1", "-B"]],
    ["nB", ["AnB", "AgnB"], ["div", "AnB", "AgnB"]],
    ["nB", ["AnB", "nAnB"], ["lin", "+AnB", "+nAnB"]],
    ["AuB", ["nAnB"], ["lin", "1", "-nAnB"]],
    ["AuB", ["A", "B", "AB"], ["lin", "+A", "+B", "-AB"]],
    ["AuB", ["A", "BnA"], ["lin", "+A", "+BnA"]],
    ["AuB", ["B", "AnB"], ["lin", "+B", "+AnB"]],
    ["nAnB", ["AuB"], ["lin", "1", "-AuB"]],
    ["nAnB", ["nA", "BnA"], ["lin", "+nA", "-BnA"]],
    ["nAnB", ["nB", "AnB"], ["lin", "+nB", "-AnB"]],
    ["AnB", ["A", "AB"], ["lin", "+A", "-AB"]],
    ["AnB", ["nB", "AgnB"], ["mul", "nB", "AgnB"]],
    ["AnB", ["AuB", "B"], ["lin", "+AuB", "-B"]],
    ["AnB", ["nB", "nAnB"], ["lin", "+nB", "-nAnB"]],
    ["BnA", ["B", "AB"], ["lin", "+B", "-AB"]],
    ["BnA", ["nA", "BgnA"], ["mul", "nA", "BgnA"]],
    ["BnA", ["AuB", "A"], ["lin", "+AuB", "-A"]],
    ["BnA", ["nA", "nAnB"], ["lin", "+nA", "-nAnB"]],
    ["nAunB", ["AB"], ["lin", "1", "-AB"]],
    ["AgB", ["AB", "B"], ["div", "AB", "B"]],
    ["BgA", ["AB", "A"], ["div", "AB", "A"]],
    ["AgnB", ["AnB", "nB"], ["div", "AnB", "nB"]],
    ["BgnA", ["BnA", "nA"], ["div", "BnA", "nA"]],
  ];

  function evaluate(expression, values) {
    const [kind, ...args] = expression;
    if (kind === "const") return new Fraction(args[0]);
    if (kind === "same") return values[args[0]];
    if (kind === "mul") return values[args[0]].mul(values[args[1]]);
    if (kind === "div") return values[args[1]].isZero() ? null : values[args[0]].div(values[args[1]]);
    if (kind === "indep") {
      const rest = ONE.sub(values[args[1]]);
      return rest.isZero() ? null : values[args[0]].sub(values[args[1]]).div(rest);
    }
    return args.reduce((total, term) => {
      if (term === "1") return total.add(ONE);
      const value = values[term.slice(1)];
      return term[0] === "-" ? total.sub(value) : total.add(value);
    }, ZERO);
  }

  function expressionTex(expression, symbol, number) {
    const [kind, ...args] = expression;
    if (kind === "const") return "";
    if (kind === "same") return symbol(args[0]);
    if (kind === "mul") return number ? raw`${symbol(args[0])}\cdot ${symbol(args[1])}` : raw`${symbol(args[0])}\,${symbol(args[1])}`;
    const small = number || symbol;
    if (kind === "div") return raw`\frac{${small(args[0])}}{${small(args[1])}}`;
    if (kind === "indep") return raw`\frac{${small(args[0])}-${small(args[1])}}{1-${small(args[1])}}`;
    return args.map((term, index) => {
      if (term === "1") return "1";
      const sign = term[0] === "-" ? "-" : index ? "+" : "";
      return sign + symbol(term.slice(1));
    }).join("");
  }

  function deduce(givenValues, conditions) {
    const values = { ...givenValues };
    const origin = {};
    let progress = true;
    while (progress) {
      progress = false;
      const found = {};
      RULES.forEach((rule) => {
        const [target, needs, expression, condition] = rule;
        if (values[target] || found[target]) return;
        if (condition && !conditions[condition]) return;
        if (needs.some((key) => !values[key])) return;
        const value = evaluate(expression, values);
        if (value) found[target] = { value, rule };
      });
      Object.entries(found).forEach(([key, item]) => {
        values[key] = item.value;
        origin[key] = item.rule;
        progress = true;
      });
    }
    return { values, origin };
  }

  function solveEvents(input) {
    const a = requireName(input.nameA);
    const b = requireName(input.nameB);
    if (a.negated || b.negated) throw new Error("Anomena els dos esdeveniments amb una lletra. Els contraris ja surten a la llista de dades.");
    if (a.base === b.base) throw new Error("Els dos esdeveniments han de tenir noms diferents.");
    const label = (key) => QUANTITY_TEXT[key].replace(/[AB]/g, (letter) => (letter === "A" ? a.base : b.base));
    const symbol = (key) => P(QUANTITIES[key](nameTex(a), nameTex(b)));

    const data = {};
    Object.keys(QUANTITIES).forEach((key) => {
      const value = parseProbability(input.values[key] || "", label(key));
      if (value) data[key] = value;
    });
    const conditions = { independent: Boolean(input.independent), incompatible: Boolean(input.incompatible) };
    if (!Object.keys(data).length) throw new Error("Escriu les probabilitats que coneixes.");

    const { values, origin } = deduce(data, conditions);
    const core = ["A", "B", "AB"];
    const missing = core.filter((key) => !values[key]);
    if (missing.length) {
      throw new Error(`Amb aquestes dades i les propietats dels apunts no es pot trobar ${missing.map(label).join(" ni ")}. Revisa si et falta alguna dada o si algun percentatge és una probabilitat condicionada.`);
    }

    // Recalculem tot a partir del nucli i ho comparem amb les dades.
    const pA = values.A;
    const pB = values.B;
    const pBoth = values.AB;
    const regions = {
      onlyA: pA.sub(pBoth),
      both: pBoth,
      onlyB: pB.sub(pBoth),
      none: ONE.sub(pA.add(pB).sub(pBoth)),
    };
    const regionKeys = { onlyA: "AnB", both: "AB", onlyB: "BnA", none: "nAnB" };
    const badRegion = Object.keys(regions).find((key) => regions[key].isNegative());
    if (badRegion) {
      throw new Error(`Les dades no són compatibles: ${label(regionKeys[badRegion])} sortiria negativa (${plain(regions[badRegion])}).`);
    }
    const check = deduce({ A: pA, B: pB, AB: pBoth }, {}).values;
    const badData = Object.keys(data).find((key) => check[key] && !check[key].eq(data[key]));
    if (badData) {
      throw new Error(`Les dades no són compatibles: amb les altres, ${label(badData)} hauria de ser ${plain(check[badData])} i has escrit ${plain(data[badData])}.`);
    }
    const impossible = Object.keys(data).find((key) => !check[key]);
    if (impossible) throw new Error(`Les dades no són compatibles: no es pot calcular ${label(impossible)} perquè la condició té probabilitat 0.`);
    if (conditions.independent && !pA.mul(pB).eq(pBoth)) throw new Error("Amb aquestes dades, els esdeveniments no són independents.");
    if (conditions.incompatible && !pBoth.isZero()) throw new Error("Amb aquestes dades, els esdeveniments no són incompatibles.");

    const steps = [];
    const shown = new Set(Object.keys(data));
    const conditionText = [
      conditions.independent ? `${inline(nameTex(a))} i ${inline(nameTex(b))} són independents` : "",
      conditions.incompatible ? `${inline(nameTex(a))} i ${inline(nameTex(b))} són incompatibles` : "",
    ].filter(Boolean);
    steps.push(step(
      "Escrivim les dades",
      block(Object.keys(data).map((key) => `${symbol(key)}=${tex(data[key])}`).join(raw`\qquad `)),
      conditionText.length ? text(`També sabem que ${conditionText.join(" i que ")}.`) : "",
    ));

    const ruleLine = (key, rule, lookup) => {
      const [, , expression] = rule;
      if (expression[0] === "const") return `${symbol(key)}&=0`;
      const numeric = expression[0] === "same" ? "" : `=${expressionTex(expression, (item) => tex(lookup[item]), (item) => texSmall(lookup[item]))}`;
      return `${symbol(key)}&=${expressionTex(expression, symbol)}${numeric}${/g/.test(key) ? resultTex(lookup[key]) : fullResultTex(lookup[key])}`;
    };
    const ruleNote = (rule) => {
      const [, , expression, condition] = rule;
      if (condition === "incompatible") return "Com que són incompatibles, no poden passar alhora:";
      if (condition !== "independent") return "";
      if (expression[0] === "same") return "Com que són independents, la condició no canvia la probabilitat:";
      const product = raw`${symbol("AB")}=${symbol("A")}\,${symbol("B")}`;
      if (expression[0] === "indep") {
        return `Com que són independents, ${inline(raw`${symbol("AuB")}=${symbol("A")}+${symbol("B")}-${symbol("A")}\,${symbol("B")}`)}. Aïllem la probabilitat que falta:`;
      }
      return `Com que són independents, ${inline(product)}:`;
    };

    const chain = [];
    const visit = (key) => {
      if (shown.has(key)) return;
      origin[key][1].forEach(visit);
      if (shown.has(key)) return;
      shown.add(key);
      chain.push(key);
    };
    core.forEach(visit);
    if (chain.length) {
      steps.push(step(
        `Trobem ${inline(symbol("A"))}, ${inline(symbol("B"))} i ${inline(symbol("AB"))}`,
        text("Amb aquestes tres probabilitats es poden calcular totes les altres."),
        ...chain.map((key) => {
          const note = ruleNote(origin[key]);
          return (note ? text(note) : "") + block(ruleLine(key, origin[key], values).replace("&", ""));
        }),
      ));
    }

    steps.push(step(
      "Dibuixem el diagrama",
      text(`Comencem per la part comuna. La resta de cada cercle és el que falta per arribar a ${inline(symbol("A"))} i a ${inline(symbol("B"))}. Les quatre regions sumen ${inline("1")}.`),
      vennSvg(a, b, regions),
    ));

    const canonical = (key) => RULES.find((rule) => rule[0] === key && !rule[3]
      && rule[1].every((need) => ["A", "B", "AB", "AuB", "AnB", "BnA", "nA", "nB"].includes(need)));
    const linesFor = (keys) => keys.filter((key) => !shown.has(key) && check[key]).map((key) => {
      shown.add(key);
      return ruleLine(key, canonical(key), check);
    });
    const operations = linesFor(["nA", "nB", "AuB", "AnB", "BnA", "nAnB", "nAunB"]);
    if (operations.length) {
      steps.push(step(
        "Contraris, unió i regions",
        text("Apliquem les propietats de la probabilitat i les lleis de De Morgan."),
        aligned(operations),
      ));
    }
    const conditionals = linesFor(["AgB", "BgA", "AgnB", "BgnA"]);
    if (conditionals.length) {
      steps.push(step(
        "Probabilitats condicionades",
        text("El que ja sabem que ha passat va a la dreta de la barra i al denominador."),
        aligned(conditionals),
      ));
    }

    const union = check.AuB;
    if (!union.isZero()) {
      const unionTex = QUANTITIES.AuB(nameTex(a), nameTex(b));
      const line = (key) => raw`P(${nameTex(key === "A" ? a : b)}\mid ${unionTex})&=\frac{${symbol(key)}}{${symbol("AuB")}}=\frac{${texSmall(check[key])}}{${texSmall(union)}}${resultTex(check[key].div(union))}`;
      steps.push(step(
        "Si sabem que n'ha passat almenys un",
        text(`La condició és la unió. Si ha passat ${inline(nameTex(a))}, segur que ha passat la unió, i el mateix amb ${inline(nameTex(b))}. Per això al numerador només queda la probabilitat de l'esdeveniment.`),
        aligned([line("A"), line("B")]),
      ));
    }

    const compatible = text(pBoth.isZero()
      ? `Com que ${inline(`${symbol("AB")}=0`)}, ${inline(nameTex(a))} i ${inline(nameTex(b))} són <strong>incompatibles</strong>.`
      : `Com que ${inline(raw`${symbol("AB")}\neq 0`)}, ${inline(nameTex(a))} i ${inline(nameTex(b))} són <strong>compatibles</strong>.`);
    if (!pA.isZero() && !pB.isZero()) {
      const last = independenceStep(a, b, pA, pB, pBoth);
      steps.push(step("Compatibilitat i independència", compatible, last.html));
    } else {
      steps.push(step("Compatibilitat", compatible));
    }
    return { steps, values: check };
  }

  // ---------------------------------------------------------------------------
  // Interfície
  // ---------------------------------------------------------------------------

  const EXAMPLES = {
    tree: [
      { label: "Tres orígens", result: "R", branches: [["A", "50 %", "4 %"], ["B", "30 %", "10 %"], ["C", "20 %", "15 %"]] },
      { label: "Un grup i la resta", result: "B", branches: [["A", "70 %", "0,6"], ["no A", "", "0,85"]] },
      { label: "Amb fraccions", result: "C", branches: [["L", "50/80", "40 %"], ["F", "30/80", "90 %"]] },
    ],
    table: [
      { label: "Nombre de persones", rows: ["J", "no J"], columns: ["D", "no D"], cells: [["54", "", "90"], ["", "66", ""], ["", "", "200"]] },
      { label: "Percentatges", rows: ["F", "no F"], columns: ["S", "no S"], cells: [["21", "", "60"], ["", "", ""], ["30", "", "100"]] },
      { label: "Tres files i tres columnes", rows: ["C", "E", "L"], columns: ["G", "M", "D"], cells: [["450", "172", "41", ""], ["445", "178", "45", ""], ["438", "183", "48", ""], ["", "", "", ""]] },
    ],
    events: [
      { label: "Amb la intersecció", nameA: "C", nameB: "T", values: { A: "0,45", B: "0,3", AB: "0,15" } },
      { label: "Amb contraris", nameA: "A", nameB: "B", values: { A: "0,55", nB: "0,6", nAnB: "0,25" } },
      { label: "Independents", nameA: "A", nameB: "B", independent: true, values: { A: "0,5", AuB: "0,7" } },
    ],
  };

  const EVENT_GROUPS = [
    ["Les més habituals", ["A", "B", "AB", "AuB"]],
    ["Contraris i regions", ["nA", "nB", "AnB", "BnA", "nAnB", "nAunB"]],
    ["Condicionades", ["AgB", "BgA", "AgnB", "BgnA"]],
  ];

  function renderMath(element) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(element, {
      delimiters: [
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
      throwOnError: false,
    });
  }

  function setMath(element, content) {
    element.textContent = inline(content);
    renderMath(element);
  }

  function escapeAttribute(value) {
    return String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function field(attributes, value, label, placeholder = "") {
    return `<input type="text" autocomplete="off" spellcheck="false" ${attributes} value="${escapeAttribute(value)}" aria-label="${escapeAttribute(label)}" placeholder="${escapeAttribute(placeholder)}">`;
  }

  function init(root) {
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";

    root.insertAdjacentHTML("afterbegin", `
      <div class="fa-mode-tabs" role="tablist" aria-label="Manera de resoldre">
        <button class="fa-mode-tab" type="button" role="tab" data-pb-mode="tree">Arbre i Bayes</button>
        <button class="fa-mode-tab" type="button" role="tab" data-pb-mode="table">Taula de contingència</button>
        <button class="fa-mode-tab" type="button" role="tab" data-pb-mode="events">Dos esdeveniments</button>
      </div>
      <div class="fa-input-card">
        <div data-pb-panel></div>
        <div class="fa-example-row" aria-label="Exemples"><span>Prova:</span><span class="pb-examples" data-pb-examples></span></div>
        <div class="fa-actions">
          <button class="fa-primary" type="button" data-pb-solve>Resol pas a pas</button>
          <button type="button" data-pb-clear>Buida les dades</button>
          <span class="fa-status" role="status" aria-live="polite" data-pb-status></span>
        </div>
      </div>`);
    root.insertAdjacentHTML("beforeend", `
      <section class="fa-results" data-pb-results hidden>
        <div class="fa-result-heading">
          <div><p class="fa-eyebrow">Procediment obtingut</p><h2>Resolució</h2></div>
          <span class="dt-progress" data-pb-progress></span>
        </div>
        <ol class="dt-step-list" data-pb-steps></ol>
        <div class="fa-actions dt-reveal-actions" data-pb-reveal>
          <button class="fa-primary" type="button" data-pb-next>Mostra el pas següent</button>
          <button type="button" data-pb-all>Mostra tots els passos</button>
        </div>
      </section>`);

    const find = (selector) => root.querySelector(selector);
    const panel = find("[data-pb-panel]");
    const examples = find("[data-pb-examples]");
    const message = find(".fa-message");
    const status = find("[data-pb-status]");
    const results = find("[data-pb-results]");
    const stepList = find("[data-pb-steps]");
    const progress = find("[data-pb-progress]");
    const reveal = find("[data-pb-reveal]");
    const tabs = Array.from(root.querySelectorAll("[data-pb-mode]"));

    const copy = (value) => JSON.parse(JSON.stringify(value));
    const state = {};
    let mode = "tree";
    let revealed = 0;

    function loadExample(target, example) {
      const data = copy(example);
      if (target === "tree") {
        state.tree = { result: data.result, branches: data.branches.map(([name, prior, conditional]) => ({ name, prior, conditional })) };
      } else if (target === "table") {
        state.table = { rows: data.rows, columns: data.columns, cells: data.cells, selectedRow: 0, selectedColumn: 0 };
      } else {
        state.events = { nameA: data.nameA, nameB: data.nameB, values: data.values, independent: Boolean(data.independent), incompatible: false };
      }
    }
    Object.keys(EXAMPLES).forEach((key) => loadExample(key, EXAMPLES[key][0]));

    function hideResults() {
      results.hidden = true;
      message.hidden = true;
      status.textContent = "";
    }

    const safeTex = (value) => {
      const name = parseName(value);
      return name ? nameTex(name) : raw`\text{?}`;
    };

    function sizeSelect(attribute, value, label) {
      return `<label class="pb-size">${label} <select ${attribute}>${[2, 3, 4].map((size) => `<option value="${size}"${size === value ? " selected" : ""}>${size}</option>`).join("")}</select></label>`;
    }

    // ----- Arbre -----
    function drawTree() {
      const data = state.tree;
      panel.innerHTML = `
        <p class="fa-label">Escriu l'origen, la seva probabilitat i la probabilitat del resultat en cada origen</p>
        <div class="pb-options">${sizeSelect("data-tree-size", data.branches.length, "Nombre d'orígens")}
          <label class="pb-size">Nom del resultat ${field('class="pb-name-input" data-tree-result', data.result, "Nom del resultat")}</label></div>
        <div class="pb-branches">${data.branches.map((branch, index) => `
          <div class="pb-branch">
            <label><span>Origen</span>${field(`data-branch="${index}" data-key="name"`, branch.name, `Nom de l'origen ${index + 1}`)}</label>
            <label><span data-prior-label="${index}"></span>${field(`data-branch="${index}" data-key="prior"`, branch.prior, `Probabilitat de l'origen ${index + 1}`)}</label>
            <label><span data-conditional-label="${index}"></span>${field(`data-branch="${index}" data-key="conditional"`, branch.conditional, `Probabilitat del resultat si passa l'origen ${index + 1}`)}</label>
          </div>`).join("")}</div>
        <p class="fa-help">Pots escriure <code>0,4</code>, <code>40 %</code> o <code>2/5</code>. Si deixes en blanc la probabilitat d'un origen, es calcularà perquè totes sumin 1. Per al contrari, escriu <code>no A</code>.</p>`;
      labelTree();
    }

    function labelTree() {
      const data = state.tree;
      data.branches.forEach((branch, index) => {
        setMath(panel.querySelector(`[data-prior-label="${index}"]`), P(safeTex(branch.name)));
        setMath(panel.querySelector(`[data-conditional-label="${index}"]`), P(raw`${safeTex(data.result)}\mid ${safeTex(branch.name)}`));
      });
    }

    function resizeTree(size) {
      const { branches, result } = state.tree;
      while (branches.length > size) branches.pop();
      if (size > 2) branches.forEach((branch) => { branch.name = branch.name.replace(/^no\s+/i, ""); });
      while (branches.length < size) branches.push({ name: "", prior: "", conditional: "" });
      fixNames(branches.map((branch) => branch.name), [result]).forEach((name, index) => { branches[index].name = name; });
    }

    // Omple els noms buits o repetits amb lletres que encara no s'han fet servir.
    function fixNames(names, others) {
      const used = new Set(others.map((name) => (parseName(name) || { base: "" }).base));
      return names.map((name) => {
        const parsed = parseName(name);
        if (parsed && !used.has(parsed.base)) {
          used.add(parsed.base);
          return name;
        }
        const letter = Array.from("ABCDFGHKLMNPQRSTUVX").find((item) => !used.has(item));
        used.add(letter);
        return letter;
      });
    }

    // ----- Taula -----
    function drawTable() {
      const data = state.table;
      const header = data.columns.map((name, c) => `<th>${field(`class="pb-name-input" data-column-name="${c}"`, name, `Nom de la columna ${c + 1}`)}</th>`).join("");
      const rowLabel = (r) => (r < data.rows.length ? `fila ${r + 1}` : "fila dels totals");
      const columnLabel = (c) => (c < data.columns.length ? `columna ${c + 1}` : "columna dels totals");
      const body = data.cells.map((row, r) => `<tr><th>${r < data.rows.length ? field(`class="pb-name-input" data-row-name="${r}"`, data.rows[r], `Nom de la fila ${r + 1}`) : "Total"}</th>${row.map((value, c) => `<td>${field(`inputmode="decimal" data-cell="${r},${c}"`, value, `Casella de la ${rowLabel(r)} i la ${columnLabel(c)}`)}</td>`).join("")}</tr>`).join("");
      panel.innerHTML = `
        <p class="fa-label">Escriu les dades que coneixes i deixa la resta de caselles en blanc</p>
        <div class="pb-options">${sizeSelect("data-table-rows", data.rows.length, "Files")}${sizeSelect("data-table-columns", data.columns.length, "Columnes")}</div>
        <div class="pb-table-entry"><table><thead><tr><th></th>${header}<th>Total</th></tr></thead><tbody>${body}</tbody></table></div>
        <div class="pb-options pb-choice"><span>Calcula les probabilitats de</span>
          <select data-select-row aria-label="Fila"></select><span>i</span><select data-select-column aria-label="Columna"></select></div>
        <p class="fa-help">Si l'enunciat dona percentatges sobre el total, posa <code>100</code> al total general i escriu-los sense el signe %. Per al contrari, escriu <code>no A</code>.</p>`;
      labelTable();
    }

    function labelTable() {
      const data = state.table;
      const fill = (select, names, selected) => {
        select.innerHTML = names.map((name, index) => `<option value="${index}"${index === selected ? " selected" : ""}>${escapeAttribute(name.trim() || "?")}</option>`).join("");
      };
      fill(panel.querySelector("[data-select-row]"), data.rows, data.selectedRow);
      fill(panel.querySelector("[data-select-column]"), data.columns, data.selectedColumn);
    }

    function resizeTable(rows, columns) {
      const data = state.table;
      const inner = (r, c) => (r < data.rows.length && c < data.columns.length ? data.cells[r][c] : "");
      const cells = Array.from({ length: rows + 1 }, (_, r) => Array.from({ length: columns + 1 }, (__, c) => (r < rows && c < columns ? inner(r, c) : "")));
      const resizeNames = (names, size, others) => {
        if (names.length === size) return names;
        const next = Array.from({ length: size }, (_, index) => names[index] || "");
        return fixNames(size > 2 ? next.map((name) => name.replace(/^no\s+/i, "")) : next, others);
      };
      const rowNames = resizeNames(data.rows, rows, data.columns);
      const columnNames = resizeNames(data.columns, columns, rowNames);
      state.table = { rows: rowNames, columns: columnNames, cells, selectedRow: 0, selectedColumn: 0 };
    }

    // ----- Dos esdeveniments -----
    function drawEvents() {
      const data = state.events;
      panel.innerHTML = `
        <p class="fa-label">Escriu les probabilitats que coneixes i deixa la resta en blanc</p>
        <div class="pb-options">
          <label class="pb-size">Primer esdeveniment ${field('class="pb-name-input" data-event-name="nameA"', data.nameA, "Nom del primer esdeveniment")}</label>
          <label class="pb-size">Segon esdeveniment ${field('class="pb-name-input" data-event-name="nameB"', data.nameB, "Nom del segon esdeveniment")}</label>
        </div>
        ${EVENT_GROUPS.map(([title, keys]) => `<fieldset class="pb-group"><legend>${title}</legend><div class="pb-event-grid">${keys.map((key) => `<label><span data-event-label="${key}"></span>${field(`data-event-value="${key}"`, data.values[key] || "", QUANTITY_TEXT[key])}</label>`).join("")}</div></fieldset>`).join("")}
        <div class="pb-options">
          <label class="pb-check"><input type="checkbox" data-event-condition="independent"${data.independent ? " checked" : ""}> Són independents</label>
          <label class="pb-check"><input type="checkbox" data-event-condition="incompatible"${data.incompatible ? " checked" : ""}> Són incompatibles</label>
        </div>
        <p class="fa-help">Pots escriure <code>0,4</code>, <code>40 %</code> o <code>2/5</code>. Normalment calen tres dades, o dues si saps que són independents o incompatibles.</p>`;
      labelEvents();
    }

    function labelEvents() {
      const a = safeTex(state.events.nameA);
      const b = safeTex(state.events.nameB);
      Object.keys(QUANTITIES).forEach((key) => setMath(panel.querySelector(`[data-event-label="${key}"]`), P(QUANTITIES[key](a, b))));
    }

    const VIEWS = {
      tree: { draw: drawTree, solve: solveTree },
      table: { draw: drawTable, solve: solveTable },
      events: { draw: drawEvents, solve: solveEvents },
    };

    function draw() {
      tabs.forEach((tab) => {
        const active = tab.dataset.pbMode === mode;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      examples.innerHTML = EXAMPLES[mode].map((example, index) => `<button type="button" data-pb-example="${index}">${example.label}</button>`).join("");
      VIEWS[mode].draw();
      hideResults();
    }

    function clear() {
      if (mode === "tree") state.tree.branches.forEach((branch) => { branch.prior = ""; branch.conditional = ""; });
      else if (mode === "table") state.table.cells = state.table.cells.map((row) => row.map(() => ""));
      else Object.assign(state.events, { values: {}, independent: false, incompatible: false });
      draw();
    }

    function updateSteps() {
      const cards = Array.from(stepList.children);
      cards.forEach((card, index) => { card.hidden = index >= revealed; });
      progress.textContent = `${revealed} de ${cards.length} passos`;
      reveal.hidden = revealed >= cards.length;
    }

    function solve() {
      hideResults();
      try {
        const { steps } = VIEWS[mode].solve(state[mode]);
        stepList.innerHTML = steps.map((item, index) => `<li class="dt-step-card"><p class="fa-step-number">Pas ${index + 1}</p><h3>${item.title}</h3>${item.html}</li>`).join("");
        revealed = 1;
        results.hidden = false;
        renderMath(stepList);
        updateSteps();
        status.textContent = "Resolució preparada.";
        results.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (error) {
        message.textContent = error && error.message ? error.message : "No s'ha pogut resoldre el problema.";
        message.hidden = false;
      }
    }

    tabs.forEach((tab) => tab.addEventListener("click", () => { mode = tab.dataset.pbMode; draw(); }));
    examples.addEventListener("click", (event) => {
      const button = event.target.closest("[data-pb-example]");
      if (!button) return;
      loadExample(mode, EXAMPLES[mode][Number(button.dataset.pbExample)]);
      draw();
    });

    panel.addEventListener("input", (event) => {
      const { target } = event;
      const { dataset, value } = target;
      hideResults();
      if (dataset.branch !== undefined) {
        state.tree.branches[Number(dataset.branch)][dataset.key] = value;
        if (dataset.key === "name") labelTree();
      } else if (dataset.treeResult !== undefined) {
        state.tree.result = value;
        labelTree();
      } else if (dataset.cell !== undefined) {
        const [r, c] = dataset.cell.split(",").map(Number);
        state.table.cells[r][c] = value;
      } else if (dataset.rowName !== undefined) {
        state.table.rows[Number(dataset.rowName)] = value;
        labelTable();
      } else if (dataset.columnName !== undefined) {
        state.table.columns[Number(dataset.columnName)] = value;
        labelTable();
      } else if (dataset.eventName !== undefined) {
        state.events[dataset.eventName] = value;
        labelEvents();
      } else if (dataset.eventValue !== undefined) {
        state.events.values[dataset.eventValue] = value;
      } else if (dataset.eventCondition !== undefined) {
        state.events[dataset.eventCondition] = target.checked;
      } else if (dataset.selectRow !== undefined) {
        state.table.selectedRow = Number(value);
      } else if (dataset.selectColumn !== undefined) {
        state.table.selectedColumn = Number(value);
      } else if (dataset.treeSize !== undefined) {
        resizeTree(Number(value));
        draw();
      } else if (dataset.tableRows !== undefined) {
        resizeTable(Number(value), state.table.columns.length);
        draw();
      } else if (dataset.tableColumns !== undefined) {
        resizeTable(state.table.rows.length, Number(value));
        draw();
      }
    });
    panel.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.target.matches('input[type="text"]')) solve();
    });

    find("[data-pb-solve]").addEventListener("click", solve);
    find("[data-pb-clear]").addEventListener("click", clear);
    find("[data-pb-next]").addEventListener("click", () => {
      revealed += 1;
      updateSteps();
      stepList.children[revealed - 1].scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    find("[data-pb-all]").addEventListener("click", () => {
      revealed = stepList.children.length;
      updateSteps();
    });

    draw();
  }

  window.ProbabilityTool = { init, solveTree, solveTable, solveEvents, plain };
}());
