(function () {
  "use strict";

  const EXAMPLES = {
    left: "AX=B",
    right: "XA=B",
    both: "AXB=C",
    factor: "AX-BX=C",
    combined: "AX-X+B=-C+D",
    parentheses: "A(X+B)=C",
    bothMembers: "AX+B=CX+D",
    scalar: "kX-X+B=-3C+D",
  };

  function theoryError(message, theory) {
    const error = new Error(message);
    error.theory = theory;
    return error;
  }

  function normalize(source) {
    return String(source).trim().replace(/\s+/g, "").replace(/[·⋅*]/g, "").replace(/−/g, "-");
  }

  // Nombres racionals per als coeficients numèrics.
  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y) [x, y] = [y, x % y];
    return x || 1;
  }

  function rational(numerator, denominator = 1) {
    if (denominator === 0) throw new Error("No es pot dividir per zero.");
    const sign = denominator < 0 ? -1 : 1;
    const divisor = gcd(numerator, denominator);
    return { n: (sign * numerator) / divisor, d: Math.abs(denominator) / divisor };
  }

  const ONE = rational(1);

  function rMul(a, b) { return rational(a.n * b.n, a.d * b.d); }
  function rAdd(a, b) { return rational(a.n * b.d + b.n * a.d, a.d * b.d); }
  function rInv(a) { return rational(a.d, a.n); }
  function rNeg(a) { return rational(-a.n, a.d); }
  function rIsOne(a) { return a.n === 1 && a.d === 1; }

  function parseDecimal(text) {
    const [integer, fraction = ""] = text.split(/[.,]/);
    return rational(Number(integer + fraction), 10 ** fraction.length);
  }

  function parseNumber(text) {
    const [numerator, denominator] = text.split("/");
    const value = parseDecimal(numerator);
    return denominator === undefined ? value : rMul(value, rInv(parseDecimal(denominator)));
  }

  function rationalTex(value) {
    const sign = value.n < 0 ? "-" : "";
    const magnitude = Math.abs(value.n);
    return value.d === 1 ? `${sign}${magnitude}` : `${sign}\\frac{${magnitude}}{${value.d}}`;
  }

  function rawTex(source) {
    return source
      .replace(/(\d+(?:[.,]\d+)?)\/(\d+(?:[.,]\d+)?)/g, (_, numerator, denominator) => `\\frac{${numerator.replace(",", "{,}")}}{${denominator.replace(",", "{,}")}}`)
      .replace(/(\d),(\d)/g, "$1{,}$2")
      .replace(/\^-1/g, "^{-1}")
      .replace(/\(/g, "\\left(")
      .replace(/\)/g, "\\right)");
  }

  function tokenize(source) {
    const tokens = [];
    let index = 0;
    while (index < source.length) {
      const character = source[index];
      if ("+-()".includes(character)) {
        tokens.push({ type: character, value: character });
        index += 1;
        continue;
      }
      if (source.slice(index, index + 3) === "^-1") {
        tokens.push({ type: "inverse", value: "^-1" });
        index += 3;
        continue;
      }
      if (/[A-Z]/.test(character)) {
        tokens.push({ type: "atom", kind: "matrix", value: character });
        index += 1;
        continue;
      }
      if (/[a-z]/.test(character)) {
        tokens.push({ type: "atom", kind: "scalar", value: character });
        index += 1;
        continue;
      }
      if (/\d/.test(character)) {
        const match = source.slice(index).match(/^\d+(?:[.,]\d+)?(?:\/\d+(?:[.,]\d+)?)?/);
        tokens.push({ type: "atom", kind: "number", value: match[0] });
        index += match[0].length;
        continue;
      }
      throw new Error(`El símbol «${character}» no està admès. Utilitza lletres, nombres, +, −, parèntesis i ^-1.`);
    }
    return tokens;
  }

  // Cada terme és coeficient numèric · escalars (minúscules) · producte ordenat de matrius.
  // Els escalars commuten amb tot; les matrius conserven l'ordre.
  function compareKeys(a, b) {
    if (a.key === b.key) return 0;
    return a.key < b.key ? -1 : 1;
  }

  function makeTerm(coef, scalars, matrices) {
    const remaining = scalars.slice();
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < remaining.length && !changed; i += 1) {
        const j = remaining.findIndex((other) => other.inverseOf && other.inverseOf.key === remaining[i].key);
        if (j !== -1) {
          remaining.splice(Math.max(i, j), 1);
          remaining.splice(Math.min(i, j), 1);
          changed = true;
        }
      }
    }
    return {
      coef,
      scalars: remaining.sort(compareKeys),
      matrices: matrices.filter((factor) => factor.key !== "I"),
    };
  }

  function matrixFactor(letter) {
    return {
      key: letter,
      tex: letter,
      containsX: letter === "X",
      simpleMatrix: /^[A-WYZ]$/.test(letter),
      inverseBaseTex: "",
    };
  }

  function invertScalar(scalar) {
    if (scalar.inverseOf) return scalar.inverseOf;
    return { key: `inv(${scalar.key})`, tex: `${scalar.tex}^{-1}`, inverseOf: scalar };
  }

  function invertMatrix(factor) {
    if (factor.inverseOf) return factor.inverseOf;
    const baseTex = factor.simpleMatrix ? factor.tex : `\\left(${factor.tex}\\right)`;
    return {
      key: `inv(${factor.key})`,
      tex: `${baseTex}^{-1}`,
      containsX: false,
      simpleMatrix: false,
      inverseBaseTex: baseTex,
      inverseOf: factor,
    };
  }

  function scalarsKey(term) {
    return term.scalars.map((scalar) => scalar.key).join("·");
  }

  function scalarsTex(term) {
    return term.scalars.map((scalar) => scalar.tex).join("");
  }

  function matricesKey(factors) {
    return factors.length ? factors.map((factor) => factor.key).join("·") : "I";
  }

  function matricesTex(factors) {
    return factors.map((factor) => factor.tex).join("");
  }

  function termKey(term) {
    return `${scalarsKey(term)}|${matricesKey(term.matrices)}`;
  }

  function matrixTermBody(term) {
    const matrices = matricesTex(term.matrices);
    return `${scalarsTex(term)}${matrices || "I"}`;
  }

  function multiplyPolynomials(left, right) {
    const result = [];
    left.forEach((leftTerm) => right.forEach((rightTerm) => {
      result.push(makeTerm(
        rMul(leftTerm.coef, rightTerm.coef),
        leftTerm.scalars.concat(rightTerm.scalars),
        leftTerm.matrices.concat(rightTerm.matrices),
      ));
    }));
    return result;
  }

  function negatePolynomial(polynomial) {
    return polynomial.map((term) => ({ ...term, coef: rNeg(term.coef) }));
  }

  function simplifyTerms(terms, keyFunction) {
    const entries = [];
    const positions = new Map();
    terms.forEach((term) => {
      const key = keyFunction(term);
      if (!positions.has(key)) {
        positions.set(key, entries.length);
        entries.push({ key, coefficient: rational(0), term });
      }
      const entry = entries[positions.get(key)];
      entry.coefficient = rAdd(entry.coefficient, term.coef);
    });
    return entries.filter((entry) => entry.coefficient.n !== 0);
  }

  function signedSumTex(entries, formatter) {
    if (!entries.length) return "0";
    return entries.map((entry, index) => {
      const negative = entry.coefficient.n < 0;
      const magnitude = rational(Math.abs(entry.coefficient.n), entry.coefficient.d);
      const body = formatter(entry.term);
      const coefficient = rIsOne(magnitude) && body ? "" : rationalTex(magnitude);
      const value = `${coefficient}${body}`;
      if (index === 0) return negative ? `-${value}` : value;
      return negative ? `-${value}` : `+${value}`;
    }).join("");
  }

  function polynomialEntries(polynomial) {
    return simplifyTerms(polynomial, termKey);
  }

  function polynomialTex(polynomial) {
    return signedSumTex(polynomialEntries(polynomial), matrixTermBody);
  }

  function polynomialContainsX(polynomial) {
    return polynomial.some((term) => term.matrices.some((factor) => factor.containsX));
  }

  function polynomialKey(polynomial) {
    return polynomialEntries(polynomial)
      .map((entry) => `${rationalTex(entry.coefficient)}:${entry.key}`)
      .sort()
      .join("|");
  }

  function parseExpression(source) {
    const tokens = tokenize(source);
    let position = 0;
    let expandedParentheses = false;

    function startsFactor(token) {
      return token && (token.type === "atom" || token.type === "(");
    }

    function inverseFactor(polynomial) {
      if (polynomialContainsX(polynomial)) {
        throw theoryError(
          "No es pot invertir una expressió que conté la incògnita X.",
          "En una equació lineal, X no pot aparèixer dins d'una matriu inversa.",
        );
      }
      const entries = polynomialEntries(polynomial);
      if (!entries.length) throw new Error("No es pot invertir una expressió nul·la.");
      const single = entries.length === 1 ? entries[0] : null;
      const scalarOnly = entries.every((entry) => !entry.term.matrices.length);

      if (single && single.term.matrices.length <= 1) {
        return [makeTerm(
          rInv(single.coefficient),
          single.term.scalars.map(invertScalar),
          single.term.matrices.map(invertMatrix),
        )];
      }
      if (scalarOnly) {
        const innerTex = signedSumTex(entries, scalarsTex);
        const base = { key: `(${polynomialKey(polynomial)})`, tex: `\\left(${innerTex}\\right)` };
        return [makeTerm(ONE, [invertScalar(base)], [])];
      }
      const innerTex = polynomialTex(polynomial);
      return [makeTerm(ONE, [], [{
        key: `inv(${polynomialKey(polynomial)})`,
        tex: `\\left(${innerTex}\\right)^{-1}`,
        containsX: false,
        simpleMatrix: false,
        inverseBaseTex: `\\left(${innerTex}\\right)`,
      }])];
    }

    function parseFactor() {
      const token = tokens[position];
      if (!token) throw new Error("L'expressió queda incompleta al final.");
      let polynomial;
      if (token.type === "atom") {
        position += 1;
        if (token.kind === "number") polynomial = [makeTerm(parseNumber(token.value), [], [])];
        else if (token.kind === "scalar") polynomial = [makeTerm(ONE, [{ key: token.value, tex: token.value }], [])];
        else polynomial = [makeTerm(ONE, [], [matrixFactor(token.value)])];
      } else if (token.type === "(") {
        position += 1;
        polynomial = parseSum();
        if (!tokens[position] || tokens[position].type !== ")") throw new Error("Revisa els parèntesis de l'equació.");
        position += 1;
        if (polynomialEntries(polynomial).length > 1) expandedParentheses = true;
      } else {
        throw new Error("Falta una matriu o una expressió després d'un signe.");
      }
      if (tokens[position] && tokens[position].type === "inverse") {
        position += 1;
        polynomial = inverseFactor(polynomial);
      }
      return polynomial;
    }

    function parseProduct() {
      if (!startsFactor(tokens[position])) throw new Error("Falta un terme a l'equació.");
      let polynomial = parseFactor();
      while (startsFactor(tokens[position])) polynomial = multiplyPolynomials(polynomial, parseFactor());
      return polynomial;
    }

    function parseSum() {
      let leadingSign = 1;
      while (tokens[position] && (tokens[position].type === "+" || tokens[position].type === "-")) {
        if (tokens[position].type === "-") leadingSign *= -1;
        position += 1;
      }
      let polynomial = parseProduct();
      if (leadingSign === -1) polynomial = negatePolynomial(polynomial);
      while (tokens[position] && (tokens[position].type === "+" || tokens[position].type === "-")) {
        const operator = tokens[position].type;
        position += 1;
        let next = parseProduct();
        if (operator === "-") next = negatePolynomial(next);
        polynomial = polynomial.concat(next);
      }
      return polynomial;
    }

    if (!tokens.length) throw new Error("Cal escriure els dos membres de l'equació.");
    const polynomial = parseSum();
    if (position !== tokens.length) {
      if (tokens[position].type === ")") throw new Error("Hi ha un parèntesi de tancament que no correspon a cap obertura.");
      throw new Error("No s'ha pogut interpretar tota l'expressió.");
    }
    return { polynomial, expandedParentheses };
  }

  function sequenceFactor(factors) {
    const identity = factors.length === 0;
    return {
      key: matricesKey(factors),
      tex: identity ? "I" : matricesTex(factors),
      identity,
      simple: factors.length === 1,
      inverseBaseTex: factors.length === 1 ? factors[0].inverseBaseTex : "",
    };
  }

  function combinedFactor(groups, side) {
    const entries = [];
    groups.forEach((group) => group.scalar.forEach((entry) => {
      entries.push({ coefficient: entry.coefficient, term: { scalars: entry.term.scalars, sequence: group[side] } });
    }));
    const tex = signedSumTex(entries, (term) => `${scalarsTex(term)}${term.sequence.tex}`);
    return { key: tex, tex, identity: false, simple: false, inverseBaseTex: "" };
  }

  function displayedFactor(factor) {
    if (factor.identity) return "";
    return factor.simple ? factor.tex : `\\left(${factor.tex}\\right)`;
  }

  function inverseOfFactor(factor) {
    if (factor.identity) return "";
    if (factor.inverseBaseTex) return factor.inverseBaseTex;
    return factor.simple ? `${factor.tex}^{-1}` : `\\left(${factor.tex}\\right)^{-1}`;
  }

  function constantSum(terms) {
    const entries = simplifyTerms(terms, termKey);
    return {
      entries,
      tex: signedSumTex(entries, matrixTermBody),
      needsParentheses: entries.length > 1 || (entries[0] && entries[0].coefficient.n < 0),
    };
  }

  // Coeficient escalar que acompanya X després de treure-la com a factor comú.
  function scalarInfo(entries) {
    const tex = signedSumTex(entries, scalarsTex);
    const numeric = entries.length === 1 && !entries[0].term.scalars.length;
    let prefix;
    if (numeric && rIsOne(entries[0].coefficient)) prefix = "";
    else if (numeric && entries[0].coefficient.n === -1 && entries[0].coefficient.d === 1) prefix = "-";
    else prefix = entries.length > 1 ? `\\left(${tex}\\right)` : tex;
    const positive = entries[0].coefficient.n < 0
      ? entries.map((entry) => ({ ...entry, coefficient: rNeg(entry.coefficient) }))
      : entries;
    const conditionTex = signedSumTex(positive, scalarsTex);
    return { entries, tex, conditionTex, numeric, prefix, value: numeric ? entries[0].coefficient : null };
  }

  function removeScalars(term, keys) {
    const remaining = term.scalars.slice();
    for (const key of keys) {
      const index = remaining.findIndex((scalar) => scalar.key === key);
      if (index === -1) return null;
      remaining.splice(index, 1);
    }
    return { ...term, scalars: remaining };
  }

  function rAbs(value) { return rational(Math.abs(value.n), value.d); }

  // Quocient c/s entre un nombre c i el coeficient escalar s: signe i valor absolut en TeX.
  function quotientTex(numerator, scalar) {
    if (scalar.numeric) {
      const total = rMul(numerator, rInv(scalar.value));
      const magnitude = rAbs(total);
      return { negative: total.n < 0, tex: rIsOne(magnitude) ? "" : rationalTex(magnitude) };
    }
    if (scalar.entries.length === 1) {
      const entry = scalar.entries[0];
      const total = rMul(numerator, rInv(entry.coefficient));
      const magnitude = rAbs(total);
      return {
        negative: total.n < 0,
        tex: `\\frac{${magnitude.n}}{${magnitude.d === 1 ? "" : magnitude.d}${scalarsTex(entry.term)}}`,
      };
    }
    const magnitude = rAbs(numerator);
    const denominator = magnitude.d === 1 ? scalar.conditionTex : `${magnitude.d}\\left(${scalar.conditionTex}\\right)`;
    return {
      negative: (numerator.n < 0) !== (scalar.entries[0].coefficient.n < 0),
      tex: `\\frac{${magnitude.n}}{${denominator}}`,
    };
  }

  function resultTex(scalar, leftFactor, rightFactor, constants) {
    if (constants.tex === "0") return "X=0";
    const leftInverse = inverseOfFactor(leftFactor);
    const rightInverse = inverseOfFactor(rightFactor);
    let entries = constants.entries;
    let negative = false;
    let factorTex = "";

    // Si totes les constants contenen les lletres del coeficient, les simplifiquem.
    if (!scalar.numeric && scalar.entries.length === 1) {
      const keys = scalar.entries[0].term.scalars.map((item) => item.key);
      const reduced = entries.map((entry) => removeScalars(entry.term, keys));
      if (reduced.every(Boolean)) {
        entries = entries.map((entry, index) => ({ ...entry, term: reduced[index] }));
        scalar = scalarInfo([{ coefficient: scalar.entries[0].coefficient, term: { scalars: [] } }]);
      }
    }

    if (entries.length === 1) {
      // Un sol terme: el seu coeficient numèric i l'invers de l'escalar formen un únic factor inicial.
      const quotient = quotientTex(entries[0].coefficient, scalar);
      negative = quotient.negative;
      factorTex = quotient.tex;
      entries = [{ ...entries[0], coefficient: ONE }];
    } else if (scalar.prefix === "-" && !leftInverse && !rightInverse) {
      entries = entries.map((entry) => ({ ...entry, coefficient: rNeg(entry.coefficient) }));
    } else if (scalar.prefix) {
      const quotient = quotientTex(ONE, scalar);
      negative = quotient.negative;
      factorTex = quotient.tex;
    }

    const sumTex = signedSumTex(entries, matrixTermBody);
    const needsParentheses = entries.length > 1 || entries[0].coefficient.n < 0;
    const wrapped = needsParentheses && (leftInverse || rightInverse || factorTex || negative)
      ? `\\left(${sumTex}\\right)`
      : sumTex;
    return `X=${negative ? "-" : ""}${factorTex}${leftInverse}${wrapped}${rightInverse}`;
  }

  function analyze(source) {
    const normalized = normalize(source);
    if (!normalized) throw new Error("Escriu una equació matricial abans de continuar.");
    const equalityParts = normalized.split("=");
    if (equalityParts.length !== 2 || !equalityParts[0] || !equalityParts[1]) {
      throw new Error("L'equació ha de contenir un únic signe igual amb dos membres complets.");
    }

    const leftAnalysis = parseExpression(equalityParts[0]);
    const rightAnalysis = parseExpression(equalityParts[1]);
    const leftTerms = leftAnalysis.polynomial;
    const rightTerms = rightAnalysis.polynomial;
    const parsedTerms = leftTerms.concat(rightTerms);
    const hasX = (term) => term.matrices.some((factor) => factor.key === "X");

    parsedTerms.forEach((term) => {
      const xCount = term.matrices.filter((factor) => factor.key === "X").length;
      if (xCount > 1) {
        throw theoryError(
          "La incògnita X apareix més d'una vegada en un mateix producte.",
          "Aquesta eina resol equacions lineals en X; no admet termes com X² o XAX.",
        );
      }
    });

    function makeXTerm(term, multiplier) {
      const position = term.matrices.findIndex((factor) => factor.key === "X");
      return {
        coef: rMul(term.coef, rational(multiplier)),
        scalars: term.scalars,
        left: sequenceFactor(term.matrices.slice(0, position)),
        right: sequenceFactor(term.matrices.slice(position + 1)),
      };
    }

    const xTerms = leftTerms.filter(hasX).map((term) => makeXTerm(term, 1))
      .concat(rightTerms.filter(hasX).map((term) => makeXTerm(term, -1)));
    if (!xTerms.length) throw new Error("L'equació no conté la incògnita X.");

    const constantTerms = rightTerms.filter((term) => !hasX(term))
      .concat(negatePolynomial(leftTerms.filter((term) => !hasX(term))));
    const constants = constantSum(constantTerms);

    // Agrupem els termes amb X que tenen els mateixos factors matricials a cada costat.
    const groups = [];
    const groupPositions = new Map();
    xTerms.forEach((term) => {
      const key = `${term.left.key}|${term.right.key}`;
      if (!groupPositions.has(key)) {
        groupPositions.set(key, groups.length);
        groups.push({ left: term.left, right: term.right, terms: [] });
      }
      groups[groupPositions.get(key)].terms.push(term);
    });
    groups.forEach((group) => { group.scalar = simplifyTerms(group.terms, scalarsKey); });
    const activeGroups = groups.filter((group) => group.scalar.length);
    if (!activeGroups.length) {
      throw theoryError(
        "Els termes que contenen X s'anul·len entre si.",
        "En aquest cas l'equació ja no determina X; caldria estudiar la igualtat que queda.",
      );
    }

    const commonRight = activeGroups.every((group) => group.right.key === activeGroups[0].right.key);
    const commonLeft = activeGroups.every((group) => group.left.key === activeGroups[0].left.key);
    let scalar;
    let leftFactor;
    let rightFactor;

    if (activeGroups.length === 1) {
      scalar = scalarInfo(activeGroups[0].scalar);
      leftFactor = activeGroups[0].left;
      rightFactor = activeGroups[0].right;
    } else if (commonRight) {
      scalar = scalarInfo([{ coefficient: ONE, term: { scalars: [] } }]);
      leftFactor = combinedFactor(activeGroups, "left");
      rightFactor = activeGroups[0].right;
    } else if (commonLeft) {
      scalar = scalarInfo([{ coefficient: ONE, term: { scalars: [] } }]);
      leftFactor = activeGroups[0].left;
      rightFactor = combinedFactor(activeGroups, "right");
    } else {
      throw theoryError(
        "No es pot treure X com a factor comú perquè ocupa posicions diferents.",
        "La multiplicació de matrius no és commutativa: només podem agrupar termes si X és un factor comú pel mateix costat.",
      );
    }

    const steps = [{
      title: "Escrivim l'equació",
      explanation: "Identifiquem els termes que contenen la matriu incògnita X. Les lletres minúscules i els nombres són coeficients escalars.",
      tex: `${rawTex(equalityParts[0])}=${rawTex(equalityParts[1])}`,
    }];

    if (leftAnalysis.expandedParentheses || rightAnalysis.expandedParentheses) {
      steps.push({
        title: "Desenvolupem els parèntesis",
        explanation: "Apliquem la propietat distributiva mantenint l'ordre dels factors matricials.",
        tex: `${polynomialTex(leftTerms)}=${polynomialTex(rightTerms)}`,
      });
    }

    const xEntries = simplifyTerms(xTerms, (term) => `${scalarsKey(term)}|${term.left.key}|${term.right.key}`);
    const xSumTex = signedSumTex(xEntries, (term) => `${scalarsTex(term)}${displayedFactor(term.left)}X${displayedFactor(term.right)}`);
    const gatheredTex = `${xSumTex}=${constants.tex}`;
    const previousTex = steps[steps.length - 1].tex;
    if (gatheredTex !== previousTex) {
      steps.push({
        title: "Reunim els termes",
        explanation: "Passem els termes amb X al primer membre i la resta al segon membre, canviant el signe quan travessen l'igual.",
        tex: gatheredTex,
      });
    }

    const factoredTex = `${scalar.prefix}${displayedFactor(leftFactor)}X${displayedFactor(rightFactor)}=${constants.tex}`;
    if (xEntries.length > 1 || factoredTex !== gatheredTex) {
      let factorExplanation;
      if (activeGroups.length === 1) {
        factorExplanation = "Els termes amb X tenen els mateixos factors matricials. Com que els escalars commuten amb les matrius, en sumem els coeficients.";
      } else {
        const side = commonRight ? "l'esquerra" : "la dreta";
        factorExplanation = `X ocupa la mateixa posició en tots els termes i la podem treure com a factor comú per ${side}.`;
      }
      steps.push({ title: "Traiem X com a factor comú", explanation: factorExplanation, tex: factoredTex });
    }

    const sentences = [];
    if (scalar.prefix === "-") {
      sentences.push("Canviem el signe dels dos membres.");
    } else if (scalar.prefix) {
      const inverse = quotientTex(ONE, scalar);
      const inverseTex = `${inverse.negative ? "-" : ""}${inverse.tex || "1"}`;
      const condition = scalar.numeric ? "" : `, suposant que $${scalar.conditionTex}\\neq 0$`;
      sentences.push(`Multipliquem els dos membres per $${inverseTex}$, l'invers del coeficient escalar${condition}.`);
    }
    if (!leftFactor.identity && !rightFactor.identity) {
      sentences.push("Multipliquem per la inversa del factor esquerre a l'esquerra i per la inversa del factor dret a la dreta.");
    } else if (!leftFactor.identity) {
      sentences.push("Multipliquem els dos membres per l'esquerra per la inversa del factor que acompanya X.");
    } else if (!rightFactor.identity) {
      sentences.push("Multipliquem els dos membres per la dreta per la inversa del factor que acompanya X.");
    }
    if (!leftFactor.identity || !rightFactor.identity) sentences.push("Suposem que les matrius que invertim són invertibles.");
    if (!sentences.length) sentences.push("La matriu X ja ha quedat aïllada.");

    steps.push({ title: "Aïllem X", explanation: sentences.join(" "), tex: `\\boxed{${resultTex(scalar, leftFactor, rightFactor, constants)}}` });
    return { normalized, steps };
  }

  function formula(tex) {
    return `<div class="fa-formula">\\[${tex}\\]</div>`;
  }

  function renderMath(element) {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(element, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true },
      ],
      throwOnError: false,
    });
  }

  function init(root) {
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";

    const expression = root.querySelector("#me-expression");
    const solveButton = root.querySelector("#me-solve");
    const resetButton = root.querySelector("#me-reset");
    const status = root.querySelector("#me-status");
    const message = root.querySelector("#me-message");
    const results = root.querySelector("#me-results");
    const stepList = root.querySelector("#me-step-list");
    const progress = root.querySelector("#me-progress");
    const nextButton = root.querySelector("#me-next");
    const showAllButton = root.querySelector("#me-show-all");
    const revealActions = root.querySelector("#me-reveal-actions");
    let analysis = null;
    let revealed = 0;

    function clearResult() {
      analysis = null;
      results.hidden = true;
      message.hidden = true;
      status.textContent = "";
    }

    function updateReveal() {
      const cards = Array.from(stepList.querySelectorAll(".dt-step-card"));
      cards.forEach((card, index) => { card.hidden = index >= revealed; });
      progress.textContent = `${revealed} de ${cards.length} passos`;
      const complete = revealed >= cards.length;
      nextButton.disabled = complete;
      nextButton.textContent = complete ? "Procediment complet" : "Mostra el pas següent";
      showAllButton.hidden = complete;
      revealActions.hidden = complete;
    }

    function present(nextAnalysis) {
      analysis = nextAnalysis;
      stepList.innerHTML = analysis.steps.map((item, index) => `<li class="dt-step-card"><p class="fa-step-number">Pas ${index + 1}</p><h3>${item.title}</h3><p class="dt-step-explanation">${item.explanation}</p>${formula(item.tex)}</li>`).join("");
      revealed = Math.min(1, analysis.steps.length);
      results.hidden = false;
      revealActions.hidden = false;
      renderMath(results);
      updateReveal();
      status.textContent = "Procediment preparat.";
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function showError(error) {
      message.replaceChildren();
      const summary = document.createElement("p");
      summary.textContent = error && error.message ? error.message : "No s'ha pogut aïllar X.";
      message.append(summary);
      if (error && error.theory) {
        const theory = document.createElement("p");
        const label = document.createElement("strong");
        label.textContent = "Recorda la teoria: ";
        theory.append(label, document.createTextNode(error.theory));
        message.append(theory);
      }
      message.hidden = false;
      status.textContent = "";
    }

    function solve() {
      message.hidden = true;
      results.hidden = true;
      solveButton.disabled = true;
      status.textContent = "Preparant el procediment…";
      window.setTimeout(() => {
        try { present(analyze(expression.value)); }
        catch (error) {
          analysis = null;
          showError(error);
        } finally {
          solveButton.disabled = false;
        }
      }, 20);
    }

    root.querySelectorAll("[data-me-example]").forEach((button) => button.addEventListener("click", () => {
      expression.value = EXAMPLES[button.dataset.meExample];
      clearResult();
      expression.focus();
    }));
    solveButton.addEventListener("click", solve);
    resetButton.addEventListener("click", () => {
      expression.value = EXAMPLES.combined;
      clearResult();
      expression.focus();
    });
    nextButton.addEventListener("click", () => {
      if (!analysis || revealed >= analysis.steps.length) return;
      revealed += 1;
      updateReveal();
      const current = stepList.querySelectorAll(".dt-step-card")[revealed - 1];
      if (current) current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    showAllButton.addEventListener("click", () => {
      if (!analysis) return;
      revealed = analysis.steps.length;
      updateReveal();
    });
    expression.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        solve();
      }
    });
  }

  window.MatrixEquationIsolator = { init, analyze };
  init(document.getElementById("matrix-equation-isolator"));
}());
