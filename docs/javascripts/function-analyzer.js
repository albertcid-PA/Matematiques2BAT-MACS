(function () {
  "use strict";

  const EPS = 1e-8;
  const ROOT_EPS = 1e-6;
  const MAX_ABS_BREAKS = 6;
  const ALLOWED_FUNCTIONS = new Set(["abs", "sqrt", "cbrt", "root", "exp", "log"]);
  const COLORS = ["#3f51b5", "#2e9d5b", "#d97706"];
  const ASYMPTOTE_COLOR = "#d32f2f";
  const POINT_COLORS = {
    xIntercept: "#526cfe",
    yIntercept: "#6b7280",
    bothIntercepts: "#374151",
    maximum: "#d32f2f",
    minimum: "#d97706",
    removable: "#d32f2f",
    angular: "#2e9d5b",
  };

  function normalizeDecimalCommas(value) {
    const frames = [];
    let result = "";
    for (let index = 0; index < value.length; index += 1) {
      const character = value[index];
      if (character === "(") {
        const functionMatch = result.trimEnd().match(/([a-zA-Z]+)$/);
        frames.push(functionMatch ? functionMatch[1].toLowerCase() : "");
        result += character;
        continue;
      }
      if (character === ")") {
        frames.pop();
        result += character;
        continue;
      }
      if (character === ",") {
        const previous = value[index - 1] || "";
        const next = value[index + 1] || "";
        const currentFunction = frames[frames.length - 1] || "";
        const isFunctionSeparator = currentFunction === "log" || currentFunction === "root" || currentFunction === "nroot";
        result += /\d/.test(previous) && /\d/.test(next) && !isFunctionSeparator ? "." : ",";
        continue;
      }
      result += character;
    }
    return result;
  }

  function normalizeExpression(value) {
    return normalizeDecimalCommas(String(value || "").trim())
      .replace(/[−–—]/g, "-")
      .replace(/[·×]/g, "*")
      .replace(/\bnroot\s*\(/gi, "root(")
      .replace(/\bln\s*\(/gi, "log(")
      .replace(/\bln\s+([a-zA-Z0-9.]+)/gi, "log($1)")
      .replace(/\be\s*\^/g, "e^");
  }

  function unwrapParentheses(node) {
    let current = node;
    while (current && current.isParenthesisNode) current = current.content;
    return current;
  }

  function constantInteger(node) {
    const current = unwrapParentheses(node);
    if (!current) return null;
    if (current.isOperatorNode && current.isUnary() && ["+", "-"].includes(current.op)) {
      const value = constantInteger(current.args[0]);
      if (value === null) return null;
      return current.op === "-" ? -value : value;
    }
    if (!current.isConstantNode) return null;
    const value = Number(current.value);
    return Number.isInteger(value) ? value : null;
  }

  function constantRationalData(node) {
    const current = unwrapParentheses(node);
    if (!current) return null;
    const integer = constantInteger(current);
    if (integer !== null) return { numerator: integer, denominator: 1 };
    if (current.isOperatorNode && current.op === "/") {
      const numerator = constantInteger(current.args[0]);
      const denominator = constantInteger(current.args[1]);
      if (numerator === null || denominator === null || denominator === 0) return null;
      const sign = denominator < 0 ? -1 : 1;
      const divisor = greatestCommonInteger([numerator, denominator]);
      return {
        numerator: sign * numerator / divisor,
        denominator: Math.abs(denominator) / divisor,
      };
    }
    return null;
  }

  function rationalTex(rational) {
    if (rational.denominator === 1) return String(rational.numerator);
    const sign = rational.numerator < 0 ? "-" : "";
    return `${sign}\\frac{${Math.abs(rational.numerator)}}{${rational.denominator}}`;
  }

  function rootIndexFromPower(node) {
    if (!node || !node.isOperatorNode || node.op !== "^" || node.args.length !== 2) return null;
    const exponent = unwrapParentheses(node.args[1]);
    if (!exponent || !exponent.isOperatorNode || exponent.op !== "/") return null;
    const numerator = unwrapParentheses(exponent.args[0]);
    const denominator = constantInteger(exponent.args[1]);
    if (!numerator || !numerator.isConstantNode || Number(numerator.value) !== 1) return null;
    return denominator && denominator >= 2 ? denominator : null;
  }

  function normalizeRootPowers(node) {
    return node.transform(function (child) {
      const index = rootIndexFromPower(child);
      if (!index) return child;
      return new math.FunctionNode("root", [new math.ConstantNode(index), child.args[0]]);
    });
  }

  function radicalParts(node) {
    const name = nodeFunctionName(node);
    if (name === "sqrt") return { index: 2, radicand: node.args[0] };
    if (name === "cbrt") return { index: 3, radicand: node.args[0] };
    if (name !== "root" || !node.args || node.args.length !== 2) return null;
    const index = constantInteger(node.args[0]);
    return index && index >= 2 ? { index, radicand: node.args[1] } : null;
  }

  function realRoot(index, value) {
    const n = Number(index);
    const radicand = Number(value);
    if (!Number.isInteger(n) || n < 2 || !Number.isFinite(radicand)) return NaN;
    if (radicand < 0 && n % 2 === 0) return NaN;
    if (radicand < 0) return -Math.pow(-radicand, 1 / n);
    return Math.pow(radicand, 1 / n);
  }

  function assertMath() {
    if (!window.math) {
      throw new Error("No s'ha pogut carregar el motor matemàtic. Recarrega la pàgina i torna-ho a provar.");
    }
  }

  // El derivador admet coeficients literals (a, b, k...): una sola lletra, diferent de x i de e,
  // que es tracta com una constant. L'analitzador continua treballant només amb x.
  let allowParameters = false;

  function isParameterName(name) {
    return /^[a-zA-Z]$/.test(name) && name !== "x" && name !== "e";
  }

  function validateNode(node) {
    node.traverse(function (child) {
      if (child.isSymbolNode && allowParameters && isParameterName(child.name)) return;
      if (child.isSymbolNode && allowParameters && /^[a-zA-Z]{2,}$/.test(child.name) && !ALLOWED_FUNCTIONS.has(child.name) && child.name !== "pi") {
        throw new Error(`No s'ha pogut interpretar «${child.name}». Cada coeficient és una sola lletra i el producte s'escriu amb *: per exemple, a*x.`);
      }
      if (child.isSymbolNode && !["x", "e", "pi", ...ALLOWED_FUNCTIONS].includes(child.name)) {
        throw new Error(`El símbol «${child.name}» no està admès. Utilitza només la variable x.`);
      }
      if (child.isFunctionNode) {
        const name = child.fn && child.fn.name;
        if (!ALLOWED_FUNCTIONS.has(name)) {
          throw new Error(`La funció «${name || child.toString()}» queda fora de l'abast de l'analitzador.`);
        }
        if (name === "log" && ![1, 2].includes(child.args.length)) {
          throw new Error("Escriu el logaritme com ln(x) o log(x,base). ");
        }
        if (name === "root") {
          const index = child.args.length === 2 ? constantInteger(child.args[0]) : null;
          if (!index || index < 2) {
            throw new Error("Escriu l'arrel com root(índex,radicand), amb un índex enter més gran o igual que 2.");
          }
        }
      }
      if (child.isOperatorNode && !["+", "-", "*", "/", "^"].includes(child.op)) {
        throw new Error(`L'operador «${child.op}» no està admès.`);
      }
      if (child.isAssignmentNode || child.isAccessorNode || child.isArrayNode || child.isObjectNode) {
        throw new Error("L'entrada no és una funció d'una variable admesa.");
      }
    });
  }

  function parseExpression(value) {
    assertMath();
    const normalized = normalizeExpression(value);
    if (!normalized) throw new Error("Escriu una funció abans de començar l'estudi.");
    let node;
    try {
      node = normalizeRootPowers(math.parse(normalized));
    } catch (error) {
      throw new Error("No s'ha pogut interpretar l'expressió. Comprova els parèntesis i els signes d'operació.");
    }
    validateNode(node);
    return { normalized, node };
  }

  function simplifyNode(node) {
    try {
      return math.simplify(node);
    } catch (_error) {
      return node;
    }
  }

  function isSymbolicConstantNode(node) {
    return (node.isFunctionNode && !dependsOnX(node))
      || (node.isSymbolNode && (node.name === "pi" || node.name === "e"));
  }

  function containsSymbolicConstant(node) {
    return containsNode(node, isSymbolicConstantNode);
  }

  function simpleRationalNode(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return null;
    for (let denominator = 1; denominator <= 12; denominator += 1) {
      const numerator = Math.round(value * denominator);
      if (Math.abs(value * denominator - numerator) < 1e-10) {
        return math.parse(denominator === 1 ? `${numerator}` : `${numerator}/${denominator}`);
      }
    }
    return null;
  }

  // math.simplify i math.derivative substitueixen ln(2), pi o sqrt(3) pel seu valor
  // decimal. Per mantenir el resultat exacte, aquestes constants (i les bases numèriques
  // de les exponencials, que generen ln(a) en derivar) es canvien temporalment per
  // símbols auxiliars, que després es restitueixen.
  function protectSymbolicConstants(node, options) {
    const protectedNodes = [];
    const placeholder = (original) => {
      const key = original.toString();
      let index = protectedNodes.findIndex((candidate) => candidate.toString() === key);
      if (index < 0) {
        index = protectedNodes.length;
        protectedNodes.push(original);
      }
      return new math.SymbolNode(`kconst${index}`);
    };
    const callback = function (child) {
      if (child.isOperatorNode && child.op === "^" && dependsOnX(child.args[1])) {
        const base = unwrapParentheses(child.args[0]);
        if (!dependsOnX(base) && !(base.isSymbolNode && base.name === "e")) {
          return new math.OperatorNode("^", "pow", [placeholder(base), child.args[1].transform(callback)]);
        }
      }
      if (nodeFunctionName(child) === "log" && child.args.length === 2 && dependsOnX(child.args[0])
        && !dependsOnX(child.args[1])) {
        return new math.FunctionNode(child.fn, [child.args[0].transform(callback), placeholder(child.args[1])]);
      }
      if (!isSymbolicConstantNode(child)) return child;
      if (child.isSymbolNode && !(options && options.protectSymbols)) return child;
      let value;
      try {
        value = child.compile().evaluate({ root: realRoot });
      } catch (_error) {
        value = NaN;
      }
      return simpleRationalNode(value) || placeholder(child);
    };
    const tree = node.transform(callback);
    const restore = (result) => result.transform(function (child) {
      if (!child.isSymbolNode || !/^kconst\d+$/.test(child.name)) return child;
      const original = protectedNodes[Number(child.name.slice(6))].cloneDeep();
      return original.isOperatorNode ? new math.ParenthesisNode(original) : original;
    });
    return { tree, restore };
  }

  function simplifyExactNode(node) {
    try {
      const protection = protectSymbolicConstants(node, { protectSymbols: true });
      return protection.restore(simplifyNode(protection.tree));
    } catch (_error) {
      return simplifyNode(node);
    }
  }

  function derivativeNode(node) {
    try {
      const protection = protectSymbolicConstants(node);
      const derivative = containsNode(node, (child) => nodeFunctionName(child) === "root")
        ? simplifyNode(derivativeWithRealRoots(protection.tree))
        : math.derivative(protection.tree, "x");
      return protection.restore(derivative);
    } catch (_error) {
      return null;
    }
  }

  function safeCompile(node) {
    const compiled = node.compile();
    return function (x) {
      try {
        const value = compiled.evaluate({ x, root: realRoot });
        if (typeof value === "number" && Number.isFinite(value)) return value;
        if (value && typeof value.re === "number" && Math.abs(value.im || 0) < EPS && Number.isFinite(value.re)) {
          return value.re;
        }
      } catch (_error) {
        return NaN;
      }
      return NaN;
    };
  }

  function containsNode(node, predicate) {
    let found = false;
    node.traverse(function (child) {
      if (predicate(child)) found = true;
    });
    return found;
  }

  function nodeFunctionName(node) {
    return node && node.isFunctionNode && node.fn ? node.fn.name : "";
  }

  function parsedOperation(expression) {
    return math.parse(expression);
  }

  function derivativeWithRealRoots(node) {
    const current = unwrapParentheses(node);
    if (current.isConstantNode) return new math.ConstantNode(0);
    if (current.isSymbolNode) return new math.ConstantNode(current.name === "x" ? 1 : 0);

    if (current.isOperatorNode) {
      const args = current.args;
      if (current.isUnary()) {
        const derivative = derivativeWithRealRoots(args[0]);
        return current.op === "-" ? parsedOperation(`-(${derivative.toString()})`) : derivative;
      }
      const left = args[0];
      const right = args[1];
      const leftDerivative = derivativeWithRealRoots(left);
      const rightDerivative = derivativeWithRealRoots(right);
      if (current.op === "+" || current.op === "-") {
        return parsedOperation(`(${leftDerivative.toString()})${current.op}(${rightDerivative.toString()})`);
      }
      if (current.op === "*") {
        return parsedOperation(`(${leftDerivative.toString()})*(${right.toString()})+(${left.toString()})*(${rightDerivative.toString()})`);
      }
      if (current.op === "/") {
        return parsedOperation(`(((${leftDerivative.toString()})*(${right.toString()}))-(( ${left.toString()} )*(${rightDerivative.toString()})))/((${right.toString()})^2)`);
      }
      if (current.op === "^") {
        const exponent = unwrapParentheses(right);
        if (exponent && exponent.isConstantNode) {
          return parsedOperation(`(${right.toString()})*(${left.toString()})^((${right.toString()})-1)*(${leftDerivative.toString()})`);
        }
        return parsedOperation(`(${current.toString()})*((${rightDerivative.toString()})*log(${left.toString()})+(${right.toString()})*(${leftDerivative.toString()})/(${left.toString()}))`);
      }
    }

    if (current.isFunctionNode) {
      const radical = radicalParts(current);
      if (radical && nodeFunctionName(current) === "root") {
        const innerDerivative = derivativeWithRealRoots(radical.radicand);
        return parsedOperation(`(${innerDerivative.toString()})/(${radical.index}*root(${radical.index},${radical.radicand.toString()})^${radical.index - 1})`);
      }
      const inner = current.args[0];
      const innerDerivative = derivativeWithRealRoots(inner);
      const name = nodeFunctionName(current);
      if (name === "sqrt") return parsedOperation(`(${innerDerivative.toString()})/(2*sqrt(${inner.toString()}))`);
      if (name === "cbrt") return parsedOperation(`(${innerDerivative.toString()})/(3*cbrt(${inner.toString()})^2)`);
      if (name === "exp") return parsedOperation(`exp(${inner.toString()})*(${innerDerivative.toString()})`);
      if (name === "log") {
        if (current.args.length === 1) return parsedOperation(`(${innerDerivative.toString()})/(${inner.toString()})`);
        return parsedOperation(`(${innerDerivative.toString()})/((${inner.toString()})*log(${current.args[1].toString()}))`);
      }
      if (name === "abs") return parsedOperation(`(${inner.toString()})/abs(${inner.toString()})*(${innerDerivative.toString()})`);
    }

    return math.derivative(current, "x");
  }

  function classifyNode(node) {
    if (containsNode(node, (n) => nodeFunctionName(n) === "abs")) return "amb valor absolut";
    const fraction = fractionParts(node);
    if (fraction && polynomialCoefficients(fraction.numerator) && polynomialCoefficients(fraction.denominator)) return "racional";
    if (polynomialCoefficients(node)) return "polinòmica";
    if (containsNode(node, (n) => Boolean(radicalParts(n)))) return "irracional";
    if (containsNode(node, (n) => nodeFunctionName(n) === "log")) return "logarítmica o combinada amb logaritmes";
    if (containsNode(node, (n) => nodeFunctionName(n) === "exp") || containsNode(node, isExponentialPower)) {
      return "exponencial o combinada amb exponencials";
    }
    return "combinada";
  }

  function isExponentialPower(node) {
    if (!node || !node.isOperatorNode || node.op !== "^") return false;
    const base = unwrapParentheses(node.args[0]);
    if (base.isSymbolNode && base.name === "e") return true;
    if (base.isConstantNode) return Number(base.value) > 0;
    if (dependsOnX(base) || !dependsOnX(node.args[1])) return false;
    try {
      const value = base.compile().evaluate({ root: realRoot });
      return typeof value === "number" && value > 0;
    } catch (_error) {
      return false;
    }
  }

  function trimPolynomial(coefficients) {
    if (!coefficients) return null;
    const result = coefficients.slice();
    while (result.length > 1 && Math.abs(result[result.length - 1]) < EPS) result.pop();
    return result;
  }

  function addPolynomials(a, b, sign) {
    const length = Math.max(a.length, b.length);
    const result = Array(length).fill(0);
    for (let i = 0; i < length; i += 1) result[i] = (a[i] || 0) + sign * (b[i] || 0);
    return trimPolynomial(result);
  }

  function multiplyPolynomials(a, b) {
    if (a.length + b.length - 2 > 8) return null;
    const result = Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i += 1) {
      for (let j = 0; j < b.length; j += 1) result[i + j] += a[i] * b[j];
    }
    return trimPolynomial(result);
  }

  function polynomialPower(base, exponent) {
    if (!Number.isInteger(exponent) || exponent < 0 || exponent > 8) return null;
    let result = [1];
    for (let i = 0; i < exponent; i += 1) {
      result = multiplyPolynomials(result, base);
      if (!result) return null;
    }
    return result;
  }

  function polynomialCoefficients(node) {
    if (!node) return null;
    if (node.isParenthesisNode) return polynomialCoefficients(node.content);
    if (node.isConstantNode) {
      const value = Number(node.value);
      return Number.isFinite(value) ? [value] : null;
    }
    if (node.isSymbolNode) {
      if (node.name === "x") return [0, 1];
      if (node.name === "e") return [Math.E];
      if (node.name === "pi") return [Math.PI];
      return null;
    }
    if (!node.isOperatorNode) return null;
    if (node.isUnary()) {
      const value = polynomialCoefficients(node.args[0]);
      if (!value) return null;
      return node.op === "-" ? value.map((coefficient) => -coefficient) : value;
    }
    const left = polynomialCoefficients(node.args[0]);
    const right = polynomialCoefficients(node.args[1]);
    if (node.op === "+" || node.op === "-") {
      return left && right ? addPolynomials(left, right, node.op === "+" ? 1 : -1) : null;
    }
    if (node.op === "*") return left && right ? multiplyPolynomials(left, right) : null;
    if (node.op === "/") {
      if (!left || !right || right.length !== 1 || Math.abs(right[0]) < EPS) return null;
      return left.map((coefficient) => coefficient / right[0]);
    }
    if (node.op === "^") {
      if (!left || !node.args[1].isConstantNode) return null;
      return polynomialPower(left, Number(node.args[1].value));
    }
    return null;
  }

  function evaluatePolynomial(coefficients, x) {
    let result = 0;
    for (let i = coefficients.length - 1; i >= 0; i -= 1) result = result * x + coefficients[i];
    return result;
  }

  function derivativePolynomial(coefficients) {
    if (coefficients.length <= 1) return [0];
    return coefficients.slice(1).map((coefficient, index) => coefficient * (index + 1));
  }

  function bisectFunction(fn, left, right) {
    let a = left;
    let b = right;
    let fa = fn(a);
    let fb = fn(b);
    if (!Number.isFinite(fa) || !Number.isFinite(fb)) return NaN;
    for (let i = 0; i < 80; i += 1) {
      const middle = (a + b) / 2;
      const fm = fn(middle);
      if (!Number.isFinite(fm)) return NaN;
      if (Math.abs(fm) < 1e-11 || Math.abs(b - a) < 1e-10) return middle;
      if (fa * fm <= 0) {
        b = middle;
        fb = fm;
      } else {
        a = middle;
        fa = fm;
      }
    }
    return (a + b) / 2;
  }

  function uniqueNumbers(values, tolerance) {
    return values
      .filter(Number.isFinite)
      .sort((a, b) => a - b)
      .filter((value, index, array) => index === 0 || Math.abs(value - array[index - 1]) > (tolerance || 1e-5));
  }

  function polynomialRealRoots(coefficients) {
    const p = trimPolynomial(coefficients);
    const degree = p.length - 1;
    if (degree <= 0) return [];
    if (degree === 1) return [-p[0] / p[1]];
    if (degree === 2) {
      const [c, b, a] = p;
      const radicand = b * b - 4 * a * c;
      if (radicand < -EPS) return [];
      if (Math.abs(radicand) < EPS) return [-b / (2 * a)];
      const root = Math.sqrt(radicand);
      return uniqueNumbers([(-b - root) / (2 * a), (-b + root) / (2 * a)]);
    }
    const leading = Math.abs(p[degree]);
    const bound = 1 + Math.max(...p.slice(0, degree).map((value) => Math.abs(value) / leading));
    const critical = polynomialRealRoots(derivativePolynomial(p)).filter((x) => x > -bound && x < bound);
    const partitions = [-bound, ...critical, bound];
    const roots = [];
    critical.forEach((x) => {
      if (Math.abs(evaluatePolynomial(p, x)) < 1e-6) roots.push(x);
    });
    for (let i = 0; i < partitions.length - 1; i += 1) {
      const a = partitions[i];
      const b = partitions[i + 1];
      const fa = evaluatePolynomial(p, a);
      const fb = evaluatePolynomial(p, b);
      if (fa * fb < 0) roots.push(bisectFunction((x) => evaluatePolynomial(p, x), a, b));
      if (Math.abs(fa) < 1e-7) roots.push(a);
      if (Math.abs(fb) < 1e-7) roots.push(b);
    }
    return uniqueNumbers(roots);
  }

  function findRootsNumeric(node, range) {
    const polynomial = polynomialCoefficients(node);
    if (polynomial) return polynomialRealRoots(polynomial);
    const fn = safeCompile(node);
    const min = range && Number.isFinite(range.min) ? range.min : -50;
    const max = range && Number.isFinite(range.max) ? range.max : 50;
    const steps = 2400;
    const roots = [];
    const sampled = [];
    for (let i = 0; i <= steps; i += 1) {
      const x = min + ((max - min) * i) / steps;
      const y = fn(x);
      sampled.push({ x, y });
      if (i > 0 && Number.isFinite(y)) {
        const previous = sampled[i - 1];
        if (Number.isFinite(previous.y) && previous.y * y < 0) {
          const root = bisectFunction(fn, previous.x, x);
          if (Number.isFinite(root) && Math.abs(fn(root)) < 1e-4) roots.push(root);
        }
      }
    }
    for (let i = 1; i < sampled.length - 1; i += 1) {
      const previous = sampled[i - 1];
      const current = sampled[i];
      const next = sampled[i + 1];
      if (![previous.y, current.y, next.y].every(Number.isFinite)) continue;
      const currentAbs = Math.abs(current.y);
      if (currentAbs < 1e-8 && currentAbs <= Math.abs(previous.y) * 0.2 && currentAbs <= Math.abs(next.y) * 0.2) roots.push(current.x);
    }
    return uniqueNumbers(roots, 2e-3);
  }

  function fractionParts(node) {
    let current = node;
    while (current && current.isParenthesisNode) current = current.content;
    if (current && current.isOperatorNode && current.op === "/") {
      return { numerator: current.args[0], denominator: current.args[1] };
    }
    return null;
  }

  function collectConstraints(node) {
    const constraints = [];
    node.traverse(function (child) {
      if (child.isOperatorNode && child.op === "/") {
        constraints.push({ kind: "nonzero", node: child.args[1], source: "denominador" });
      }
      const name = nodeFunctionName(child);
      if (name === "log") constraints.push({ kind: "positive", node: child.args[0], source: "logaritme" });
      const radical = radicalParts(child);
      if (radical && radical.index % 2 === 0) constraints.push({ kind: "nonnegative", node: radical.radicand, source: "arrel d'índex parell" });
    });
    const seen = new Set();
    return constraints.filter((constraint) => {
      const key = `${constraint.kind}:${constraint.node.toString()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function constraintBoundaries(constraints) {
    const values = [];
    constraints.forEach((constraint) => values.push(...findRootsNumeric(constraint.node)));
    return uniqueNumbers(values);
  }

  function satisfiesConstraints(x, constraints, atBoundary) {
    return constraints.every((constraint) => {
      const value = safeCompile(constraint.node)(x);
      if (!Number.isFinite(value)) return false;
      if (constraint.kind === "nonzero") return Math.abs(value) > (atBoundary ? 1e-10 : 1e-7);
      if (constraint.kind === "positive") return value > (atBoundary ? 1e-10 : 1e-7);
      return value >= (atBoundary ? -1e-9 : -1e-7);
    });
  }

  function intervalContains(interval, x, atBoundary) {
    const lowerOk = x > interval.lower + EPS || (Math.abs(x - interval.lower) <= EPS && interval.lowerClosed && atBoundary);
    const upperOk = x < interval.upper - EPS || (Math.abs(x - interval.upper) <= EPS && interval.upperClosed && atBoundary);
    return lowerOk && upperOk;
  }

  function chooseSample(left, right) {
    if (!Number.isFinite(left) && !Number.isFinite(right)) return 0;
    if (!Number.isFinite(left)) return right - Math.max(1, Math.abs(right) * 0.25 + 1);
    if (!Number.isFinite(right)) return left + Math.max(1, Math.abs(left) * 0.25 + 1);
    return (left + right) / 2;
  }

  function domainIntervalsForBranch(branch) {
    const boundaries = uniqueNumbers([
      ...constraintBoundaries(branch.constraints),
      ...(Number.isFinite(branch.interval.lower) ? [branch.interval.lower] : []),
      ...(Number.isFinite(branch.interval.upper) ? [branch.interval.upper] : []),
    ]);
    const cuts = [-Infinity, ...boundaries, Infinity];
    const intervals = [];
    for (let i = 0; i < cuts.length - 1; i += 1) {
      const left = cuts[i];
      const right = cuts[i + 1];
      const sample = chooseSample(left, right);
      if (!intervalContains(branch.interval, sample, false) || !satisfiesConstraints(sample, branch.constraints, false)) continue;
      const lowerClosed = Number.isFinite(left) && intervalContains(branch.interval, left, true) && satisfiesConstraints(left, branch.constraints, true);
      const upperClosed = Number.isFinite(right) && intervalContains(branch.interval, right, true) && satisfiesConstraints(right, branch.constraints, true);
      intervals.push({ lower: left, upper: right, lowerClosed, upperClosed });
    }
    return intervals;
  }

  function mergeIntervals(intervals) {
    const sorted = intervals.slice().sort((a, b) => a.lower - b.lower || a.upper - b.upper);
    const merged = [];
    sorted.forEach((interval) => {
      const previous = merged[merged.length - 1];
      if (previous && (interval.lower < previous.upper - EPS || (Math.abs(interval.lower - previous.upper) < EPS && (previous.upperClosed || interval.lowerClosed)))) {
        if (interval.upper > previous.upper) {
          previous.upper = interval.upper;
          previous.upperClosed = interval.upperClosed;
        } else if (Math.abs(interval.upper - previous.upper) < EPS) {
          previous.upperClosed = previous.upperClosed || interval.upperClosed;
        }
      } else {
        merged.push({ ...interval });
      }
    });
    return merged;
  }

  function texNumber(value, approximate) {
    if (!Number.isFinite(value)) return value < 0 ? "-\\infty" : "+\\infty";
    if (Math.abs(value) < 5e-10) return "0";
    if (Math.abs(value - Math.round(value)) < 1e-9) return String(Math.round(value));
    for (let denominator = 2; denominator <= 24; denominator += 1) {
      const numerator = Math.round(value * denominator);
      if (Math.abs(value - numerator / denominator) < 1e-8) {
        const sign = numerator < 0 ? "-" : "";
        return `${sign}\\frac{${Math.abs(numerator)}}{${denominator}}`;
      }
    }
    const rounded = Number(value.toPrecision(5));
    return `${approximate === false ? "" : "\\approx "}${String(rounded).replace(".", "{,}")}`;
  }

  function texInterval(interval) {
    const left = interval.lowerClosed ? "[" : "(";
    const right = interval.upperClosed ? "]" : ")";
    return `${left}${texNumber(interval.lower, false)},${texNumber(interval.upper, false)}${right}`;
  }

  // Agrupa els intervals separats només per un punt aïllat i escriu cada grup com
  // un interval menys aquests punts. Els buits reals es mantenen com a unió.
  function texDomain(intervals) {
    if (!intervals.length) return "\\varnothing";
    const groups = [];
    intervals.forEach((interval) => {
      const last = groups[groups.length - 1];
      const touches = last
        && Number.isFinite(interval.lower)
        && Math.abs(last.upper - interval.lower) <= EPS
        && !last.upperClosed
        && !interval.lowerClosed;
      if (touches) {
        last.holes.push(interval.lower);
        last.upper = interval.upper;
        last.upperClosed = interval.upperClosed;
      } else {
        groups.push({ ...interval, holes: [] });
      }
    });
    const parts = groups.map((group) => {
      const whole = group.lower === -Infinity && group.upper === Infinity;
      const base = whole ? "\\mathbb{R}" : texInterval(group);
      if (!group.holes.length) return base;
      const holes = `\\{${group.holes.map((value) => texNumber(value)).join(",")}\\}`;
      return groups.length > 1 ? `\\left(${base}\\setminus${holes}\\right)` : `${base}\\setminus${holes}`;
    });
    return parts.join("\\cup");
  }

  // Com als apunts, el punt de multiplicació només es manté quan el factor següent comença per una
  // xifra (2·3, x^3·4^x), perquè no es confongui amb un nombre de més xifres. Davant d'una lletra,
  // d'una funció o d'un parèntesi s'omet: 3x, ax, 2\ln(x), x^2(x+1). Després d'un grup (un exponent,
  // una fracció o un parèntesi) es deixa un espai fi perquè els factors no quedin enganxats.
  const COMPACT_NEXT_FACTOR = String.raw`(?=\{?\s*(?:[A-Za-z]|\\(?:ln|log|sqrt|frac|left[(|]|pi(?![A-Za-z]))))`;
  const COMPACT_AFTER_SYMBOL = new RegExp(String.raw`(?<![\\A-Za-z])(\d|[A-Za-z])\s*\\cdot\s*${COMPACT_NEXT_FACTOR}`, "g");
  const COMPACT_AFTER_GROUP = new RegExp(String.raw`(\}|\\right[)|])\s*\\cdot\s*${COMPACT_NEXT_FACTOR}`, "g");

  function compactProducts(tex) {
    return String(tex)
      .replace(COMPACT_AFTER_SYMBOL, "$1")
      .replace(COMPACT_AFTER_GROUP, "$1\\,");
  }

  function toTex(node, parenthesis) {
    try {
      const handler = {
        root: function (current, options) {
          return `\\sqrt[${current.args[0].toTex(options)}]{${current.args[1].toTex(options)}}`;
        },
        exp: function (current, options) {
          return `e^{${current.args[0].toTex(options)}}`;
        },
        log: function (current, options) {
          const argument = current.args[0].toTex(options);
          if (current.args.length === 1) return `\\ln\\left(${argument}\\right)`;
          return `\\log_{${current.args[1].toTex(options)}}\\left(${argument}\\right)`;
        },
        abs: function (current, options) {
          return `\\left|${current.args[0].toTex(options)}\\right|`;
        },
      };
      return compactProducts(node.toTex({ parenthesis: parenthesis || "keep", implicit: "show", handler })
        // mathjs escriu en rodona les lletres que coincideixen amb unitats (b, m, g...).
        .replace(/\\mathrm\{([A-Za-z])\}/g, "$1"))
        .replace(/(\d)\.(\d)/g, "$1{,}$2")
        .replace(/\\cdot(?=[A-Za-z])/g, "\\cdot ");
    } catch (_error) {
      return node.toString();
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formula(tex, display) {
    return display === false ? `\\(${tex}\\)` : `<div class="fa-formula">\\[${tex}\\]</div>`;
  }

  function formatPoint(x, y) {
    return `(${texNumber(x, false)},${texNumber(y)})`;
  }

  function syntheticDivision(coefficients, root) {
    const descending = coefficients.slice().reverse();
    const bottom = [descending[0]];
    const products = [];
    for (let i = 1; i < descending.length; i += 1) {
      products.push(bottom[i - 1] * root);
      bottom.push(descending[i] + products[i - 1]);
    }
    return { descending, products, bottom };
  }

  function divisors(integer) {
    const n = Math.abs(Math.round(integer));
    if (n === 0) return [0];
    const result = [];
    for (let i = 1; i <= Math.sqrt(n); i += 1) {
      if (n % i === 0) result.push(i, n / i);
    }
    return uniqueNumbers(result, 0);
  }

  function rationalRootCandidate(coefficients) {
    if (!coefficients.every((value) => Math.abs(value - Math.round(value)) < EPS)) return null;
    const constant = coefficients[0];
    const leading = coefficients[coefficients.length - 1];
    const candidates = [];
    divisors(constant).forEach((p) => {
      divisors(leading).forEach((q) => {
        if (q !== 0) candidates.push(p / q, -p / q);
      });
    });
    return uniqueNumbers(candidates).find((x) => Math.abs(evaluatePolynomial(coefficients, x)) < 1e-7) ?? null;
  }

  function signedTexNumber(value) {
    const tex = texNumber(value, false);
    return value < 0 ? `(${tex})` : tex;
  }

  function rootFactorTex(root) {
    if (Math.abs(root) < EPS) return "x";
    return root > 0 ? `(x-${texNumber(root, false)})` : `(x+${texNumber(-root, false)})`;
  }

  function dividePolynomialByRoot(coefficients, root) {
    const division = syntheticDivision(coefficients, root);
    if (Math.abs(division.bottom[division.bottom.length - 1]) > 1e-6) return null;
    return trimPolynomial(division.bottom.slice(0, -1).reverse());
  }

  function removeRootMultiplicity(coefficients, root) {
    let reduced = trimPolynomial(coefficients);
    let multiplicity = 0;
    while (reduced.length > 1) {
      const quotient = dividePolynomialByRoot(reduced, root);
      if (!quotient) break;
      reduced = quotient;
      multiplicity += 1;
    }
    return { multiplicity, reduced };
  }

  function linearEquationExplanation(coefficients) {
    const [b, a] = coefficients;
    const root = -b / a;
    const steps = Math.abs(a - 1) < EPS
      ? `${polynomialToTex(coefficients)}=0\\;\\Longrightarrow\\;x=${texNumber(root)}`
      : `${polynomialToTex(coefficients)}=0\\;\\Longrightarrow\\;${polynomialToTex([0, a])}=${texNumber(-b, false)}\\;\\Longrightarrow\\;x=${texNumber(root)}`;
    return `<p>És una equació de primer grau. Aïllem la incògnita:</p>${formula(steps)}`;
  }

  function quadraticEquationExplanation(coefficients) {
    const [c, b, a] = coefficients;
    const radicand = b * b - 4 * a * c;
    let html = `<p>És una equació de segon grau, amb ${formula(`a=${texNumber(a, false)},\\quad b=${texNumber(b, false)},\\quad c=${texNumber(c, false)}`, false)}. Apliquem directament la fórmula general:</p>`;
    html += formula(`x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}=\\frac{${texNumber(-b, false)}\\pm\\sqrt{${signedTexNumber(b)}^2-4\\cdot${signedTexNumber(a)}\\cdot${signedTexNumber(c)}}}{${texNumber(2 * a, false)}}`);
    if (radicand < -EPS) return `${html}<p>El nombre que queda dins de l'arrel és ${formula(texNumber(radicand), false)}. Com que no té arrel quadrada real, l'equació no té solucions reals.</p>`;
    html += formula(`x=\\frac{${texNumber(-b, false)}\\pm\\sqrt{${texNumber(radicand, false)}}}{${texNumber(2 * a, false)}}`);
    if (Math.abs(radicand) < EPS) {
      const root = -b / (2 * a);
      return `${html}<p>Hi ha una única solució, que és doble:</p>${formula(`x=${texNumber(root)}`)}`;
    }
    const squareRoot = Math.sqrt(radicand);
    const root1 = (-b - squareRoot) / (2 * a);
    const root2 = (-b + squareRoot) / (2 * a);
    return `${html}<p>Separem els dos signes:</p>${formula(`x_1=${texNumber(root1)},\\qquad x_2=${texNumber(root2)}`)}`;
  }

  function polynomialEquationExplanation(coefficients, label) {
    const normalized = trimPolynomial(coefficients);
    const degree = normalized.length - 1;
    if (degree <= 0) return "";
    if (degree === 1) return linearEquationExplanation(normalized);
    if (degree === 2) return quadraticEquationExplanation(normalized);

    const ruffiniRoot = rationalRootCandidate(normalized);
    if (ruffiniRoot === null) {
      const roots = polynomialRealRoots(normalized);
      return roots.length
        ? `<p>No hi ha cap arrel racional que permeti aplicar Ruffini directament. Amb els mètodes algebraics del curs no es pot continuar la factorització; els zeros ${roots.map((root) => formula(`x\\simeq${texNumber(root)}`, false)).join(", ")} són aproximacions numèriques.</p>`
        : "<p>No hi ha cap arrel racional per aplicar Ruffini ni cap solució real.</p>";
    }

    const division = syntheticDivision(normalized, ruffiniRoot);
    const quotient = trimPolynomial(division.bottom.slice(0, -1).reverse());
    let html = `<p>Provem els divisors del terme independent. Com que ${formula(`${label}(${texNumber(ruffiniRoot, false)})=0`, false)}, ${formula(`${rootFactorTex(ruffiniRoot)}=0`, false)} és un factor i apliquem <strong>Ruffini</strong> amb ${formula(`x=${texNumber(ruffiniRoot, false)}`, false)}.</p>`;
    const top = division.descending.map((value) => `<td>${formula(texNumber(value, false), false)}</td>`).join("");
    const products = [`<td></td>`, ...division.products.map((value) => `<td>${formula(texNumber(value, false), false)}</td>`)].join("");
    const bottom = division.bottom.map((value) => `<td>${formula(texNumber(value, false), false)}</td>`).join("");
    html += `<div class="fa-table-scroll"><table class="fa-ruffini"><tbody><tr><th></th>${top}</tr><tr><th>${formula(texNumber(ruffiniRoot, false), false)}</th>${products}</tr><tr><th></th>${bottom}</tr></tbody></table></div>`;
    html += `<p>El residu és ${formula("0", false)} i el quocient és ${formula(`Q(x)=${polynomialToTex(quotient)}`, false)}. Per tant:</p>`;
    html += formula(`${label}(x)=${rootFactorTex(ruffiniRoot)}\\,(${polynomialToTex(quotient)})`);
    html += `<p>Ja tenim la solució ${formula(`x=${texNumber(ruffiniRoot)}`, false)}. Ara resolem ${formula(`${polynomialToTex(quotient)}=0`, false)}:</p>`;
    return html + polynomialEquationExplanation(quotient, "Q");
  }

  function makeBranch(node, interval, label) {
    const simplified = simplifyNode(node);
    const derivative = derivativeNode(simplified);
    const fn = safeCompile(simplified);
    const symbolicDerivativeFn = derivative ? safeCompile(derivative) : function () { return NaN; };
    const derivativeFn = function (x) {
      const symbolic = symbolicDerivativeFn(x);
      if (Number.isFinite(symbolic)) return symbolic;
      const h = 1e-5 * Math.max(1, Math.abs(x));
      const left = fn(x - h);
      const right = fn(x + h);
      return Number.isFinite(left) && Number.isFinite(right) ? (right - left) / (2 * h) : NaN;
    };
    return {
      node: simplified,
      tex: toTex(simplified),
      fn,
      derivative,
      derivativeFn,
      constraints: collectConstraints(simplified),
      interval,
      label: label || "",
    };
  }

  function allRealInterval() {
    return { lower: -Infinity, upper: Infinity, lowerClosed: false, upperClosed: false };
  }

  function branchContains(branch, x, atBoundary) {
    return intervalContains(branch.interval, x, atBoundary) && satisfiesConstraints(x, branch.constraints, atBoundary);
  }

  function evaluateModel(model, x) {
    for (const branch of model.branches) {
      if (branchContains(branch, x, true)) return branch.fn(x);
    }
    return NaN;
  }

  function derivativeAt(model, x) {
    for (const branch of model.branches) {
      if (branchContains(branch, x, false)) return branch.derivativeFn(x);
    }
    return NaN;
  }

  function makeStandardModel(value) {
    const parsed = parseExpression(value);
    if (containsNode(parsed.node, (n) => nodeFunctionName(n) === "abs")) {
      return makeAbsoluteModel(value);
    }
    const branch = makeBranch(parsed.node, allRealInterval());
    return {
      mode: "standard",
      type: classifyNode(parsed.node),
      sourceNode: parsed.node,
      sourceTex: toTex(parsed.node),
      branches: [branch],
      preliminary: "",
      joins: [],
    };
  }

  function makePiecewiseModel(config) {
    const count = config.count;
    const a = Number(config.break1);
    const b = Number(config.break2);
    if (!Number.isFinite(a) || (count === 3 && !Number.isFinite(b))) {
      throw new Error("Els punts de canvi han de ser nombres reals.");
    }
    if (count === 3 && !(a < b)) throw new Error("El segon punt de canvi ha de ser més gran que el primer.");
    const parsed = config.expressions.slice(0, count).map(parseExpression);
    const intervals = piecewiseIntervals(config);
    const branches = parsed.map((entry, index) => makeBranch(entry.node, intervals[index], `f_${index + 1}`));
    const joins = count === 2 ? [a] : [a, b];
    return {
      mode: "piecewise",
      type: `definida a trossos (${count} trams)`,
      sourceNode: null,
      sourceTex: piecewiseTex(branches),
      branches,
      preliminary: "",
      joins,
    };
  }

  function piecewiseIntervals(config) {
    const a = Number(config.break1);
    const b = Number(config.break2);
    const firstRight = config.owner1 === "right";
    const secondRight = config.owner2 === "right";
    return config.count === 2
      ? [
          { lower: -Infinity, upper: a, lowerClosed: false, upperClosed: !firstRight },
          { lower: a, upper: Infinity, lowerClosed: firstRight, upperClosed: false },
        ]
      : [
          { lower: -Infinity, upper: a, lowerClosed: false, upperClosed: !firstRight },
          { lower: a, upper: b, lowerClosed: firstRight, upperClosed: !secondRight },
          { lower: b, upper: Infinity, lowerClosed: secondRight, upperClosed: false },
        ];
  }

  function collectAbsoluteArguments(node) {
    const entries = [];
    const seen = new Set();
    node.traverse(function (child) {
      if (nodeFunctionName(child) !== "abs") return;
      const argument = child.args[0];
      const key = argument.toString();
      if (!seen.has(key)) {
        seen.add(key);
        entries.push({ key, node: argument, fn: safeCompile(argument), tex: toTex(argument) });
      }
    });
    return entries;
  }

  function replaceAbsoluteValues(node, argumentsList, sample) {
    const signs = new Map(argumentsList.map((entry) => [entry.key, entry.fn(sample) >= 0 ? 1 : -1]));
    return simplifyNode(node.transform(function (child) {
      if (nodeFunctionName(child) !== "abs") return child;
      const argument = child.args[0];
      const sign = signs.get(argument.toString()) || 1;
      return sign > 0 ? argument.cloneDeep() : math.parse(`-(${argument.toString()})`);
    }));
  }

  function intervalConditionTex(interval) {
    if (interval.lower === -Infinity && interval.upper === Infinity) return "x\\in\\mathbb{R}";
    if (interval.lower === -Infinity) return `x${interval.upperClosed ? "\\leq" : "<"}${texNumber(interval.upper, false)}`;
    if (interval.upper === Infinity) return `x${interval.lowerClosed ? "\\geq" : ">"}${texNumber(interval.lower, false)}`;
    return `${texNumber(interval.lower, false)}${interval.lowerClosed ? "\\leq " : "<"}x${interval.upperClosed ? "\\leq" : "<"}${texNumber(interval.upper, false)}`;
  }

  function piecewiseTex(branches) {
    const rows = branches.map((branch) => `${branch.tex},& ${intervalConditionTex(branch.interval)}`);
    return `\\begin{cases}${rows.join("\\\\[3pt]")}\\end{cases}`;
  }

  function makeAbsoluteModel(value) {
    const parsed = parseExpression(value);
    const absoluteArguments = collectAbsoluteArguments(parsed.node);
    if (!absoluteArguments.length) throw new Error("Aquesta expressió no conté cap valor absolut. Escriu-lo amb abs(...). ");
    const breakpoints = uniqueNumbers(absoluteArguments.flatMap((entry) => findRootsNumeric(entry.node)));
    if (breakpoints.length > MAX_ABS_BREAKS) {
      throw new Error("La funció genera massa canvis d'expressió per als casos treballats als apunts.");
    }
    const cuts = [-Infinity, ...breakpoints, Infinity];
    const branches = [];
    const signRows = [];
    for (let i = 0; i < cuts.length - 1; i += 1) {
      const lower = cuts[i];
      const upper = cuts[i + 1];
      const sample = chooseSample(lower, upper);
      const transformed = replaceAbsoluteValues(parsed.node, absoluteArguments, sample);
      const interval = {
        lower,
        upper,
        lowerClosed: i > 0,
        upperClosed: i === cuts.length - 2,
      };
      branches.push(makeBranch(transformed, interval, `f_${i + 1}`));
      signRows.push({ lower, upper, sample, signs: absoluteArguments.map((entry) => entry.fn(sample) >= 0 ? "+" : "-") });
    }
    const headers = signRows.map((row) => `<th>${formula(texInterval({ lower: row.lower, upper: row.upper, lowerClosed: false, upperClosed: false }), false)}</th>`).join("");
    const rows = absoluteArguments.map((entry, index) => {
      const cells = signRows.map((row) => `<td>${row.signs[index]}</td>`).join("");
      return `<tr><th>${formula(entry.tex, false)}</th>${cells}</tr>`;
    }).join("");
    const transformedRow = branches.map((branch) => `<td>${formula(branch.tex, false)}</td>`).join("");
    const preliminary = `
      <div class="fa-preliminary-card">
        <p class="fa-step-number">Pas previ obligatori</p>
        <h3>Transformació a funció definida a trossos</h3>
        <p>Igualem a zero ${absoluteArguments.length === 1 ? "l'expressió interior" : "les expressions interiors"} dels valors absoluts. Els punts de canvi són ${breakpoints.length ? breakpoints.map((x) => formula(`x=${texNumber(x)}`, false)).join(", ") : "cap"}.</p>
        <div class="fa-table-scroll"><table><thead><tr><th>Expressió</th>${headers}</tr></thead><tbody>${rows}<tr><th>Expressió de $f$</th>${transformedRow}</tr></tbody></table></div>
        <p>Substituïm cada valor absolut per l'expressió interior quan és positiva i pel seu oposat quan és negativa. Així obtenim:</p>
        ${formula(`f(x)=${piecewiseTex(branches)}`)}
      </div>`;
    return {
      mode: "absolute",
      type: "amb valor absolut",
      sourceNode: parsed.node,
      sourceTex: toTex(parsed.node),
      branches,
      preliminary,
      joins: breakpoints,
      absoluteArguments,
    };
  }

  function globalDomain(model) {
    return mergeIntervals(model.branches.flatMap(domainIntervalsForBranch));
  }

  function rootsForBranch(branch) {
    let rootNode = branch.node;
    const fraction = fractionParts(branch.node);
    if (fraction) rootNode = fraction.numerator;
    const functionName = nodeFunctionName(branch.node);
    const radical = radicalParts(branch.node);
    if (radical) rootNode = radical.radicand;
    if (functionName === "log") rootNode = math.parse(`(${branch.node.args[0].toString()})-1`);
    return findRootsNumeric(rootNode).filter((x) => branchContains(branch, x, true) && Math.abs(branch.fn(x)) < 1e-4);
  }

  function modelRoots(model) {
    return uniqueNumbers(model.branches.flatMap(rootsForBranch));
  }

  function oneSidedValue(model, point, side) {
    const scales = [1e-2, 1e-3, 1e-4, 1e-5];
    const values = scales.map((scale) => evaluateModel(model, point + side * scale * Math.max(1, Math.abs(point))));
    const finite = values.filter(Number.isFinite);
    if (!finite.length) return { kind: "absent", value: NaN };
    const last = finite[finite.length - 1];
    if (Math.abs(last) > 1e5 || (finite.length >= 3 && Math.abs(last) > 20 * Math.abs(finite[finite.length - 3]) && Math.abs(last) > 100)) {
      return { kind: "infinite", value: Math.sign(last) * Infinity };
    }
    if (finite.length >= 4) {
      const differences = finite.slice(1).map((value, index) => value - finite[index]);
      const sameDirection = differences.every((difference) => Math.sign(difference) === Math.sign(differences[0]));
      const notConverging = Math.abs(differences[2]) > 0.6 * Math.abs(differences[1])
        && Math.abs(differences[1]) > 0.6 * Math.abs(differences[0]);
      if (sameDirection && notConverging && Math.abs(last) > 8) return { kind: "infinite", value: Math.sign(last) * Infinity };
    }
    const previous = finite.length > 1 ? finite[finite.length - 2] : last;
    const extrapolated = (10 * last - previous) / 9;
    return { kind: "finite", value: extrapolated };
  }

  function sameLimit(a, b) {
    if (a.kind !== b.kind) return false;
    if (a.kind === "absent") return false;
    if (a.kind === "infinite") return a.value === b.value;
    return Math.abs(a.value - b.value) < 2e-3 * Math.max(1, Math.abs(a.value), Math.abs(b.value));
  }

  function limitTex(result) {
    if (result.kind === "absent") return "\\text{no correspon}";
    return texNumber(result.value);
  }

  function analyzeSpecialPoints(model) {
    const constraintPoints = uniqueNumbers(model.branches.flatMap((branch) => constraintBoundaries(branch.constraints).filter((x) => intervalContains(branch.interval, x, true))));
    const allPoints = uniqueNumbers([...constraintPoints, ...model.joins]);
    return allPoints.map((x) => {
      const isJoin = model.joins.some((join) => Math.abs(join - x) < ROOT_EPS);
      const left = isJoin ? oneSidedValueAtJoin(model, x, -1) : oneSidedValue(model, x, -1);
      const right = isJoin ? oneSidedValueAtJoin(model, x, 1) : oneSidedValue(model, x, 1);
      const value = evaluateModel(model, x);
      let type = "extrem del domini";
      if (left.kind === "infinite" || right.kind === "infinite") type = "asímptota vertical";
      else if (left.kind === "finite" && right.kind === "finite") {
        if (sameLimit(left, right)) {
          type = Number.isFinite(value) && Math.abs(value - left.value) < 2e-3 ? (isJoin ? "unió contínua" : "punt regular") : "discontinuïtat evitable";
        } else type = "discontinuïtat de salt finit";
      }
      return { x, left, right, value, type, isJoin };
    });
  }

  function branchBesideJoin(model, point, side) {
    return model.branches.find((branch) => {
      const boundary = side < 0 ? branch.interval.upper : branch.interval.lower;
      return Number.isFinite(boundary) && Math.abs(boundary - point) < ROOT_EPS;
    }) || null;
  }

  function oneSidedValueAtJoin(model, point, side) {
    const branch = branchBesideJoin(model, point, side);
    if (!branch) return { kind: "absent", value: NaN };
    const direct = branch.fn(point);
    if (Number.isFinite(direct)) return { kind: "finite", value: direct };
    if (direct === Infinity || direct === -Infinity) return { kind: "infinite", value: direct };
    return oneSidedValue(model, point, side);
  }

  function oneSidedDerivativeAtJoin(model, point, side) {
    const branch = branchBesideJoin(model, point, side);
    if (!branch || !branch.derivative) return { kind: "absent", value: NaN, branch };

    const symbolicDerivativeFn = safeCompile(branch.derivative);
    const direct = symbolicDerivativeFn(point);
    if (Number.isFinite(direct)) return { kind: "finite", value: direct, branch };
    if (direct === Infinity || direct === -Infinity) return { kind: "infinite", value: direct, branch };

    const scale = Math.max(1, Math.abs(point));
    const pointValue = branch.fn(point);
    if (!Number.isFinite(pointValue)) return { kind: "absent", value: NaN, branch };
    const values = [1e-2, 1e-3, 1e-4, 1e-5, 1e-6]
      .map((distance) => {
        const increment = side * distance * scale;
        const nearbyValue = branch.fn(point + increment);
        return Number.isFinite(nearbyValue) ? (nearbyValue - pointValue) / increment : NaN;
      })
      .filter(Number.isFinite);
    if (!values.length) return { kind: "absent", value: NaN, branch };

    const last = values[values.length - 1];
    const previous = values.length > 1 ? values[values.length - 2] : last;
    const growing = Math.abs(last) > 2 * Math.max(1, Math.abs(previous));
    if (Math.abs(last) > 100 && growing) {
      return { kind: "infinite", value: Math.sign(last) * Infinity, branch };
    }
    return { kind: "finite", value: last, branch };
  }

  function sameFiniteDerivative(left, right) {
    return left.kind === "finite"
      && right.kind === "finite"
      && Math.abs(left.value - right.value) < 1e-6 * Math.max(1, Math.abs(left.value), Math.abs(right.value));
  }

  function analyzeJoinDerivatives(model, specialPoints) {
    return model.joins.map((x) => {
      const point = specialPoints.find((entry) => Math.abs(entry.x - x) < ROOT_EPS);
      const continuous = Boolean(point && point.type === "unió contínua");
      if (!continuous) {
        return {
          x,
          point,
          continuous: false,
          left: { kind: "absent", value: NaN, branch: branchBesideJoin(model, x, -1) },
          right: { kind: "absent", value: NaN, branch: branchBesideJoin(model, x, 1) },
          type: "no derivable",
          derivative: NaN,
          reason: "La funció no és contínua en el punt d'unió.",
        };
      }

      const left = oneSidedDerivativeAtJoin(model, x, -1);
      const right = oneSidedDerivativeAtJoin(model, x, 1);
      if (sameFiniteDerivative(left, right)) {
        return {
          x,
          point,
          continuous: true,
          left,
          right,
          type: "derivable",
          derivative: (left.value + right.value) / 2,
          reason: "Les dues derivades laterals són finites i coincideixen.",
        };
      }
      if (left.kind === "finite" && right.kind === "finite") {
        return {
          x,
          point,
          continuous: true,
          left,
          right,
          type: "punt angulós",
          derivative: NaN,
          reason: "Les dues derivades laterals són finites, però no coincideixen.",
        };
      }
      if (left.kind === "infinite" && right.kind === "infinite") {
        const sameDirection = left.value === right.value;
        return {
          x,
          point,
          continuous: true,
          left,
          right,
          type: sameDirection ? "tangent vertical" : "cúspide",
          derivative: NaN,
          reason: sameDirection
            ? "Les dues derivades laterals són infinites amb el mateix signe."
            : "Les dues derivades laterals són infinites amb signes contraris.",
        };
      }
      return {
        x,
        point,
        continuous: true,
        left,
        right,
        type: "no derivable",
        derivative: NaN,
        reason: "Les derivades laterals no són totes dues finites i iguals.",
      };
    });
  }

  function asymptoticPolynomial(coefficients, side) {
    const degree = coefficients.length - 1;
    if (degree === 0) return { kind: "finite", value: coefficients[0], method: "constant" };
    const leading = coefficients[degree];
    const sign = Math.sign(leading) * (side < 0 && degree % 2 ? -1 : 1);
    return { kind: "infinite", value: sign * Infinity, method: `term:${leading}:${degree}` };
  }

  function polynomialLongDivision(numerator, denominator) {
    let n = numerator.slice();
    const d = trimPolynomial(denominator);
    const quotient = Array(Math.max(1, n.length - d.length + 1)).fill(0);
    while (n.length >= d.length && n.some((value) => Math.abs(value) > EPS)) {
      const degreeDifference = n.length - d.length;
      const factor = n[n.length - 1] / d[d.length - 1];
      quotient[degreeDifference] = factor;
      for (let i = 0; i < d.length; i += 1) n[i + degreeDifference] -= factor * d[i];
      n = trimPolynomial(n);
    }
    return { quotient: trimPolynomial(quotient), remainder: trimPolynomial(n) };
  }

  function polynomialToTex(coefficients) {
    const terms = [];
    for (let degree = coefficients.length - 1; degree >= 0; degree -= 1) {
      const coefficient = coefficients[degree];
      if (Math.abs(coefficient) < EPS) continue;
      const sign = coefficient < 0 ? "-" : "+";
      const absolute = Math.abs(coefficient);
      const coefficientTex = degree > 0 && Math.abs(absolute - 1) < EPS ? "" : texNumber(absolute, false);
      const variable = degree === 0 ? "" : degree === 1 ? "x" : `x^{${degree}}`;
      terms.push({ sign, text: `${coefficientTex}${variable}` });
    }
    if (!terms.length) return "0";
    return terms.map((term, index) => `${index === 0 && term.sign === "+" ? "" : term.sign}${term.text}`).join("");
  }

  function unwrapParentheses(node) {
    let current = node;
    while (current && current.isParenthesisNode) current = current.content;
    return current;
  }

  function additiveTerms(node, sign) {
    const current = unwrapParentheses(node);
    const currentSign = sign === undefined ? 1 : sign;
    if (current && current.isOperatorNode && current.isUnary()) {
      return additiveTerms(current.args[0], current.op === "-" ? -currentSign : currentSign);
    }
    if (current && current.isOperatorNode && current.op === "+") {
      return [...additiveTerms(current.args[0], currentSign), ...additiveTerms(current.args[1], currentSign)];
    }
    if (current && current.isOperatorNode && current.op === "-") {
      return [...additiveTerms(current.args[0], currentSign), ...additiveTerms(current.args[1], -currentSign)];
    }
    return [{ node: current, sign: currentSign }];
  }

  function multiplicativeFactors(node, sign) {
    const current = unwrapParentheses(node);
    const currentSign = sign === undefined ? 1 : sign;
    if (current && current.isOperatorNode && current.isUnary()) {
      return multiplicativeFactors(current.args[0], current.op === "-" ? -currentSign : currentSign);
    }
    if (current && current.isOperatorNode && current.op === "*") {
      const left = multiplicativeFactors(current.args[0], currentSign);
      const right = multiplicativeFactors(current.args[1], 1);
      return { sign: left.sign * right.sign, factors: [...left.factors, ...right.factors] };
    }
    return { sign: currentSign, factors: [current] };
  }

  function exponentialScale(node) {
    const current = unwrapParentheses(node);
    let base;
    let exponent;
    if (nodeFunctionName(current) === "exp") {
      base = Math.E;
      exponent = current.args[0];
    } else if (isExponentialPower(current)) {
      const baseNode = current.args[0];
      base = baseNode.isSymbolNode && baseNode.name === "e" ? Math.E : Number(baseNode.value);
      exponent = current.args[1];
    } else return null;
    if (!Number.isFinite(base) || base <= 0) return null;
    const exponentPolynomial = polynomialCoefficients(exponent);
    if (!exponentPolynomial || exponentPolynomial.length > 2) return null;
    const constant = exponentPolynomial[0] || 0;
    const linear = exponentPolynomial[1] || 0;
    return {
      coefficient: Math.pow(base, constant),
      rate: linear * Math.log(base),
    };
  }

  function polynomialScale(node) {
    const current = unwrapParentheses(node);
    if (current && current.isOperatorNode && current.op === "^") {
      const base = unwrapParentheses(current.args[0]);
      const exponent = current.args[1];
      const value = exponent && exponent.isConstantNode ? Number(exponent.value) : NaN;
      if (base && base.isSymbolNode && base.name === "x" && Number.isInteger(value) && value >= 0) {
        return { coefficient: 1, degree: value };
      }
    }
    const polynomial = polynomialCoefficients(current);
    if (!polynomial) return null;
    const degree = polynomial.length - 1;
    return { coefficient: polynomial[degree], degree };
  }

  function asymptoticTermData(term, side) {
    const product = multiplicativeFactors(term.node);
    let coefficient = term.sign * product.sign;
    let rate = 0;
    let degree = 0;
    for (const factor of product.factors) {
      const exponential = exponentialScale(factor);
      if (exponential) {
        coefficient *= exponential.coefficient;
        rate += exponential.rate;
        continue;
      }
      const polynomial = polynomialScale(factor);
      if (!polynomial) return null;
      coefficient *= polynomial.coefficient;
      degree += polynomial.degree;
    }
    if (side < 0 && degree % 2) coefficient *= -1;
    return { ...term, coefficient, rate, degree };
  }

  function compareAsymptoticScale(first, second, side) {
    const rateDifference = side * (first.rate - second.rate);
    if (Math.abs(rateDifference) > EPS) return Math.sign(rateDifference);
    return Math.sign(first.degree - second.degree);
  }

  function termsToTex(terms) {
    return terms.map((term, index) => {
      const tex = toTex(term.node);
      if (index === 0) return term.sign < 0 ? `-${tex}` : tex;
      return `${term.sign < 0 ? "-" : "+"}${tex}`;
    }).join("");
  }

  function asymptoticExpressionData(node, side) {
    const data = additiveTerms(node).map((term) => asymptoticTermData(term, side));
    if (!data.length || data.some((term) => !term)) return null;
    const ordered = data.slice().sort((first, second) => compareAsymptoticScale(second, first, side));
    while (ordered.length) {
      const reference = ordered[0];
      const selected = ordered.filter((term) => compareAsymptoticScale(term, reference, side) === 0);
      const coefficient = selected.reduce((total, term) => total + term.coefficient, 0);
      if (Math.abs(coefficient) > EPS) {
        return {
          coefficient,
          rate: reference.rate,
          degree: reference.degree,
          tex: termsToTex(selected),
        };
      }
      ordered.splice(0, selected.length);
    }
    return null;
  }

  function simplifiedFractionInfinityData(fraction, side) {
    const numerator = asymptoticExpressionData(fraction.numerator, side);
    const denominator = asymptoticExpressionData(fraction.denominator, side);
    if (!numerator || !denominator) return null;
    const comparison = compareAsymptoticScale(numerator, denominator, side);
    if (comparison < 0) return { kind: "finite", value: 0, numerator, denominator, comparison };
    if (comparison > 0) {
      const sign = Math.sign(numerator.coefficient / denominator.coefficient);
      return { kind: "infinite", value: sign * Infinity, numerator, denominator, comparison };
    }
    return {
      kind: "finite",
      value: numerator.coefficient / denominator.coefficient,
      numerator,
      denominator,
      comparison,
    };
  }

  function simplifiedExpressionInfinityData(node, side) {
    const expression = asymptoticExpressionData(node, side);
    if (!expression) return null;
    const exponentialDirection = side * expression.rate;
    if (exponentialDirection > EPS) {
      return { kind: "infinite", value: Math.sign(expression.coefficient) * Infinity, expression };
    }
    if (exponentialDirection < -EPS) return { kind: "finite", value: 0, expression };
    if (expression.degree > 0) {
      return { kind: "infinite", value: Math.sign(expression.coefficient) * Infinity, expression };
    }
    return { kind: "finite", value: expression.coefficient, expression };
  }

  function infinityBehaviorForBranch(branch, side) {
    const polynomial = polynomialCoefficients(branch.node);
    if (polynomial) return asymptoticPolynomial(polynomial, side);
    const fraction = fractionParts(branch.node);
    if (fraction) {
      const numerator = polynomialCoefficients(fraction.numerator);
      const denominator = polynomialCoefficients(fraction.denominator);
      if (numerator && denominator) {
        const nDegree = numerator.length - 1;
        const dDegree = denominator.length - 1;
        if (nDegree < dDegree) return { kind: "finite", value: 0, method: "rational-order" };
        if (nDegree === dDegree) return { kind: "finite", value: numerator[nDegree] / denominator[dDegree], method: "rational-order" };
        const division = polynomialLongDivision(numerator, denominator);
        const leadingBehavior = asymptoticPolynomial(division.quotient, side);
        return { ...leadingBehavior, method: "division", quotient: division.quotient };
      }
      const simplifiedFraction = simplifiedFractionInfinityData(fraction, side);
      if (simplifiedFraction) return { ...simplifiedFraction, method: "simplified-fraction" };
    }
    const simplifiedExpression = simplifiedExpressionInfinityData(branch.node, side);
    if (simplifiedExpression) return { ...simplifiedExpression, method: "simplified-expression" };
    const samples = [10, 30, 100, 300, 1000, 10000, 1000000].map((magnitude) => branch.fn(side * magnitude)).filter(Number.isFinite);
    if (!samples.length) return { kind: "absent", value: NaN, method: "numeric" };
    const last = samples[samples.length - 1];
    if (Math.abs(last) < 1e-5) return { kind: "finite", value: 0, method: "numeric" };
    if (Math.abs(last) > 1e7) return { kind: "infinite", value: Math.sign(last) * Infinity, method: "numeric" };
    if (samples.length >= 4) {
      const tail = samples.slice(-4);
      const variation = Math.max(...tail) - Math.min(...tail);
      if (variation < 1e-4 * Math.max(1, Math.abs(last))) return { kind: "finite", value: last, method: "numeric" };
      const monotone = tail.every((value, index) => index === 0 || value >= tail[index - 1]) || tail.every((value, index) => index === 0 || value <= tail[index - 1]);
      if (monotone && Math.abs(last) > Math.abs(tail[0]) + 1) return { kind: "infinite", value: Math.sign(last) * Infinity, method: "numeric" };
    }
    return { kind: "finite", value: last, method: "numeric-approx" };
  }

  function infinityBehavior(model, side) {
    const branch = side < 0 ? model.branches[0] : model.branches[model.branches.length - 1];
    if (side < 0 && branch.interval.lower !== -Infinity) return { kind: "absent", value: NaN };
    if (side > 0 && branch.interval.upper !== Infinity) return { kind: "absent", value: NaN };
    return infinityBehaviorForBranch(branch, side);
  }

  function criticalPointsForBranch(branch) {
    if (!branch.derivative) return [];
    const zeros = findRootsNumeric(branch.derivative);
    const singularities = derivativeSingularitiesForBranch(branch);
    return uniqueNumbers([...zeros, ...singularities])
      .filter((x) => branchContains(branch, x, true))
      .filter((x) => singularities.some((point) => Math.abs(point - x) < ROOT_EPS) || !Number.isFinite(branch.derivativeFn(x)) || Math.abs(branch.derivativeFn(x)) < 1e-4);
  }

  function derivativeSingularitiesForBranch(branch) {
    const singularities = [];
    branch.node.traverse(function (node) {
      const radical = radicalParts(node);
      if (radical && radical.index % 2 === 1) singularities.push(...findRootsNumeric(radical.radicand));
    });
    return uniqueNumbers(singularities).filter((x) => branchContains(branch, x, true));
  }

  function allDerivativeSingularities(model) {
    return uniqueNumbers(model.branches.flatMap(derivativeSingularitiesForBranch));
  }

  function allCriticalPoints(model) {
    return uniqueNumbers(model.branches.flatMap(criticalPointsForBranch));
  }

  function finiteDomainBoundaries(model) {
    return uniqueNumbers(globalDomain(model).flatMap((interval) => [interval.lower, interval.upper]).filter(Number.isFinite));
  }

  function signSymbol(value) {
    if (!Number.isFinite(value)) return "\\text{no existeix}";
    if (Math.abs(value) < 1e-7) return "0";
    return value > 0 ? "+" : "-";
  }

  function behaviorWord(derivative) {
    if (!Number.isFinite(derivative)) return "fora del domini";
    if (derivative > 0) return "creix";
    if (derivative < 0) return "decreix";
    return "constant";
  }

  function intervalLabel(left, right) {
    return `(${texNumber(left, false)},${texNumber(right, false)})`;
  }

  function analyzeMonotonicity(model, specialPoints, criticalPoints, derivativeSingularities, joinDerivativeStudies) {
    const cuts = uniqueNumbers([...finiteDomainBoundaries(model), ...model.joins, ...criticalPoints, ...specialPoints.map((point) => point.x)]);
    const extended = [-Infinity, ...cuts, Infinity];
    const intervalInfo = [];
    for (let i = 0; i < extended.length - 1; i += 1) {
      const left = extended[i];
      const right = extended[i + 1];
      const sample = chooseSample(left, right);
      const value = evaluateModel(model, sample);
      const derivative = derivativeAt(model, sample);
      intervalInfo.push({ left, right, sample, allowed: Number.isFinite(value) && Number.isFinite(derivative), derivative });
    }
    const columns = [];
    intervalInfo.forEach((interval, index) => {
      if (interval.allowed) columns.push({ kind: "interval", ...interval });
      if (index >= cuts.length) return;
      const x = cuts[index];
      const before = intervalInfo[index];
      const after = intervalInfo[index + 1];
      const special = specialPoints.find((point) => Math.abs(point.x - x) < ROOT_EPS);
      const isCritical = criticalPoints.some((point) => Math.abs(point - x) < ROOT_EPS);
      const isDerivativeSingularity = derivativeSingularities.some((point) => Math.abs(point - x) < ROOT_EPS);
      const isJoin = model.joins.some((point) => Math.abs(point - x) < ROOT_EPS);
      const joinStudy = joinDerivativeStudies.find((study) => Math.abs(study.x - x) < ROOT_EPS);
      if (!special && !isCritical && !isJoin && !Number.isFinite(evaluateModel(model, x))) return;
      let classification = special && special.type !== "punt regular" ? special.type : "punt important";
      const leftSign = before && before.allowed ? Math.sign(before.derivative) : 0;
      const rightSign = after && after.allowed ? Math.sign(after.derivative) : 0;
      const y = evaluateModel(model, x);
      const isContinuousPoint = !special || special.type === "punt regular" || special.type === "unió contínua" || special.type === "extrem del domini";
      const isMaximum = (leftSign > 0 && rightSign <= 0) || (leftSign >= 0 && rightSign < 0);
      const isMinimum = (leftSign < 0 && rightSign >= 0) || (leftSign <= 0 && rightSign > 0);
      if (Number.isFinite(y) && isContinuousPoint && isMaximum) classification = `màxim ${formatPoint(x, y)}`;
      else if (Number.isFinite(y) && isContinuousPoint && isMinimum) classification = `mínim ${formatPoint(x, y)}`;
      else if (joinStudy && joinStudy.type === "punt angulós") classification = "punt angulós sense extrem";
      else if (joinStudy && joinStudy.type === "cúspide") classification = "cúspide sense extrem";
      else if (joinStudy && joinStudy.type === "tangent vertical") classification = "tangent vertical sense extrem";
      else if (joinStudy && joinStudy.type === "derivable") classification = "punt d'unió derivable sense extrem";
      else if (isJoin && (!special || special.type === "unió contínua")) classification = "punt d'unió no derivable sense extrem";
      else if (isDerivativeSingularity) classification = "punt no derivable sense extrem";
      else if (isCritical && (!special || special.type === "punt regular")) classification = "punt estacionari sense extrem";
      const pointDerivative = joinStudy && joinStudy.type === "derivable"
        ? joinStudy.derivative
        : isJoin || isDerivativeSingularity ? NaN : derivativeAt(model, x);
      columns.push({ kind: "point", x, classification, special, derivative: pointDerivative });
    });
    return { cuts, intervals: intervalInfo, columns };
  }

  function createAnalysis(model) {
    const domain = globalDomain(model);
    const roots = modelRoots(model);
    const specialPoints = analyzeSpecialPoints(model);
    const joinDerivativeStudies = analyzeJoinDerivatives(model, specialPoints);
    const criticalPoints = allCriticalPoints(model);
    const derivativeSingularities = allDerivativeSingularities(model);
    const monotonicity = analyzeMonotonicity(model, specialPoints, criticalPoints, derivativeSingularities, joinDerivativeStudies);
    const minusInfinity = infinityBehavior(model, -1);
    const plusInfinity = infinityBehavior(model, 1);
    return { model, domain, roots, specialPoints, joinDerivativeStudies, criticalPoints, derivativeSingularities, monotonicity, minusInfinity, plusInfinity };
  }

  function domainConditionHtml(model) {
    const constraints = [];
    model.branches.forEach((branch) => {
      branch.constraints.forEach((constraint) => {
        const relation = constraint.kind === "positive" ? ">0" : constraint.kind === "nonnegative" ? "\\geq0" : "\\neq0";
        let detail = "";
        if (constraint.kind === "nonzero" && model.branches.length > 1) {
          const zeros = findRootsNumeric(constraint.node);
          const condition = formula(intervalConditionTex(branch.interval), false);
          const inside = zeros.filter((x) => intervalContains(branch.interval, x, true));
          const outside = zeros.filter((x) => !intervalContains(branch.interval, x, true));
          const list = (values) => values.map((x) => formula(`x=${texNumber(x)}`, false)).join(", ");
          if (inside.length) {
            detail += ` El denominador s'anul·la en ${list(inside)}, que ${inside.length === 1 ? "és" : "són"} dins del tram ${condition}: ${inside.length === 1 ? "aquest punt no pertany" : "aquests punts no pertanyen"} al domini.`;
          }
          if (outside.length) {
            detail += ` ${inside.length ? "També s'anul·la" : "El denominador s'anul·la"} en ${list(outside)}, però ${outside.length === 1 ? "queda" : "queden"} fora del tram ${condition}: no afecta el domini.`;
          }
        }
        constraints.push(`<li>${constraint.source === "denominador" ? "El denominador" : constraint.source === "logaritme" ? "L'argument del logaritme" : "El radicand"} ha de complir ${formula(`${toTex(constraint.node)}${relation}`, false)}.${detail}</li>`);
      });
    });
    if (!constraints.length) {
      if (model.mode === "piecewise" || model.mode === "absolute") return "<p>Cada expressió és definida dins del seu tram; cal respectar-ne els intervals.</p>";
      return `<p>Una funció ${escapeHtml(model.type)} d'aquest tipus no imposa cap restricció addicional.</p>`;
    }
    return `<ul>${constraints.join("")}</ul>`;
  }

  function polynomialRationalParts(model) {
    if (model.mode !== "standard" || model.branches.length !== 1) return null;
    const fraction = fractionParts(model.branches[0].node);
    if (!fraction) return null;
    const numerator = polynomialCoefficients(fraction.numerator);
    const denominator = polynomialCoefficients(fraction.denominator);
    if (!numerator || !denominator) return null;
    return { fraction, numerator, denominator };
  }

  function excludedRealSetTex(values) {
    if (!values.length) return "\\mathbb{R}";
    return `\\mathbb{R}\\setminus\\{${values.map((value) => texNumber(value)).join(",")}\\}`;
  }

  function buildStep1(analysis) {
    const rational = polynomialRationalParts(analysis.model);
    if (!rational) return `${domainConditionHtml(analysis.model)}${formula(`D_f=${texDomain(analysis.domain)}`)}`;

    const excluded = polynomialRealRoots(rational.denominator);
    let html = `<p>En una funció racional, el denominador no pot ser zero. Per tant, busquem els valors que anul·len el denominador:</p>`;
    html += formula(`${toTex(rational.fraction.denominator)}=0`);
    html += polynomialEquationExplanation(rational.denominator, "Q");
    if (excluded.length) {
      html += `<p>Aquests valors no pertanyen al domini. Així, el domini és el conjunt de tots els nombres reals menys els que converteixen el denominador en zero:</p>`;
    } else {
      html += `<p>El denominador no s'anul·la per a cap nombre real; per tant, el domini és tot ${formula("\\mathbb{R}", false)}.</p>`;
    }
    return `${html}${formula(`D_f=${excludedRealSetTex(excluded)}`)}`;
  }

  function buildStep2(analysis) {
    const y = evaluateModel(analysis.model, 0);
    if (!Number.isFinite(y)) return `<p>Com que ${formula(`0\\notin D_f`, false)}, la funció no talla l'eix d'ordenades.</p>`;
    const branch = analysis.model.branches.find((candidate) => branchContains(candidate, 0, true));
    const expression = analysis.model.sourceNode || branch.node;
    const substituted = expression.transform(function (node) {
      return node.isSymbolNode && node.name === "x" ? new math.ConstantNode(0) : node;
    });
    const simplified = simplifyNode(substituted);
    let lastExpression = toTex(substituted);
    const calculation = [`f(0)=${lastExpression}`];
    if (simplified.toString() !== substituted.toString()) {
      lastExpression = toTex(simplified);
      calculation.push(lastExpression);
    }
    const result = texNumber(y);
    const simplifiedPolynomial = polynomialCoefficients(simplified);
    const exactConstant = simplifiedPolynomial && simplifiedPolynomial.length === 1 && Math.abs(simplifiedPolynomial[0] - y) < EPS;
    if (!exactConstant && lastExpression !== result) calculation.push(result);
    return `<p>Per calcular ${formula("f(0)", false)}, canviem cada ${formula("x", false)} de l'expressió per ${formula("0", false)}:</p>${formula(calculation.join("="))}<p>El tall amb l'eix $Y$ és ${formula(formatPoint(0, y), false)}.</p>`;
  }

  function rootListHtml(roots) {
    if (!roots.length) return "<p>La funció no té cap zero real dins del domini.</p>";
    return `<p>Els talls amb l'eix $X$ són ${roots.map((x) => formula(`(${texNumber(x)},0)`, false)).join(", ")}.</p>`;
  }

  function nonconstantPolynomialFactor(node) {
    const coefficients = polynomialCoefficients(node);
    if (coefficients && coefficients.length > 1) return { node, coefficients };
    if (node && node.isOperatorNode && node.op === "*") {
      for (const argument of node.args) {
        const factor = nonconstantPolynomialFactor(argument);
        if (factor) return factor;
      }
    }
    return null;
  }

  function buildStep3(analysis) {
    const model = analysis.model;
    let html = `<p>Imposem ${formula("f(x)=0", false)} i conservem només les solucions que pertanyen al domini i al tram corresponent.</p>`;
    if (model.mode === "standard") {
      const node = model.branches[0].node;
      const fraction = fractionParts(node);
      const polynomial = polynomialCoefficients(fraction ? fraction.numerator : node);
      if (fraction) html += `<p>Una fracció és zero quan el numerador és zero i el denominador no ho és. Resolem ${formula(`${toTex(fraction.numerator)}=0`, false)}.</p>`;
      const functionName = nodeFunctionName(node);
      const radical = radicalParts(node);
      if (functionName === "exp" || isExponentialPower(node)) {
        html += "<p>Una exponencial és estrictament positiva. Per tant, no pot ser igual a zero.</p>";
      } else if (functionName === "log") {
        html += `<p>Utilitzem que ${formula("\\log_a(u)=0\\Longleftrightarrow u=1", false)} i resolem ${formula(`${toTex(node.args[0])}=1`, false)} dins del domini.</p>`;
        const argument = polynomialCoefficients(node.args[0]);
        if (argument) {
          const equation = argument.slice();
          equation[0] -= 1;
          html += polynomialEquationExplanation(equation, "P");
        }
      } else if (radical) {
        html += `<p>Una arrel és zero quan ho és el radicand. Resolem ${formula(`${toTex(radical.radicand)}=0`, false)}.</p>`;
        const radicand = polynomialCoefficients(radical.radicand);
        if (radicand) html += polynomialEquationExplanation(radicand, "P");
      } else if (polynomial) {
        html += polynomialEquationExplanation(polynomial, fraction ? "P" : "f");
        if (fraction) {
          const algebraicRoots = polynomialRealRoots(polynomial);
          const discarded = algebraicRoots.filter((root) => !model.branches.some((branch) => branchContains(branch, root, false)));
          if (discarded.length) {
            html += `<p>Cal comprovar les solucions en el denominador. ${discarded.map((root) => `${formula(`x=${texNumber(root)}`, false)} s'ha de descartar perquè anul·la el denominador`).join("; ")}.</p>`;
          }
        }
      } else {
        const factor = nonconstantPolynomialFactor(node);
        if (factor && containsNode(node, (entry) => nodeFunctionName(entry) === "exp")) {
          html += `<p>El factor exponencial és sempre positiu. Per tant, els zeros provenen de ${formula(`${toTex(factor.node)}=0`, false)}.</p>`;
          html += polynomialEquationExplanation(factor.coefficients, "P");
        }
      }
    } else {
      html += `<p>Resolem l'equació de cada expressió i descartem qualsevol solució que no pertanyi al seu interval.</p>`;
    }
    html += rootListHtml(analysis.roots);
    return html;
  }

  function limitLine(point) {
    return `${formula(`\\lim_{x\\to ${texNumber(point.x, false)}^-}f(x)=${limitTex(point.left)}`, false)} i ${formula(`\\lim_{x\\to ${texNumber(point.x, false)}^+}f(x)=${limitTex(point.right)}`, false)}`;
  }

  function factorPowerTex(root, multiplicity) {
    if (multiplicity <= 0) return "";
    const factor = rootFactorTex(root);
    return multiplicity === 1 ? factor : `${factor}^{${multiplicity}}`;
  }

  function divideByRootTimes(coefficients, root, times) {
    let result = trimPolynomial(coefficients);
    for (let i = 0; i < times; i += 1) result = dividePolynomialByRoot(result, root) || result;
    return result;
  }

  function signedZeroTex(value) {
    return value < 0 ? "0^-" : "0^+";
  }

  function verticalLimitWork(numerator, denominator, point) {
    const x = point.x;
    const h = 1e-5 * Math.max(1, Math.abs(x));
    const numeratorAtPoint = evaluatePolynomial(numerator, x);
    const denominatorLeft = evaluatePolynomial(denominator, x - h);
    const denominatorRight = evaluatePolynomial(denominator, x + h);
    return `<p>Estudiem el signe del denominador a cada costat de ${formula(`x=${texNumber(x)}`, false)}:</p>`
      + formula(`\\lim_{x\\to ${texNumber(x, false)}^-}f(x)=\\frac{${texNumber(numeratorAtPoint, false)}}{${signedZeroTex(denominatorLeft)}}=${limitTex(point.left)}`)
      + formula(`\\lim_{x\\to ${texNumber(x, false)}^+}f(x)=\\frac{${texNumber(numeratorAtPoint, false)}}{${signedZeroTex(denominatorRight)}}=${limitTex(point.right)}`);
  }

  function rationalSpecialPointExplanation(rational, point) {
    const x = point.x;
    const numeratorValue = evaluatePolynomial(rational.numerator, x);
    const denominatorValue = evaluatePolynomial(rational.denominator, x);
    let html = `<h4>Candidat ${formula(`x=${texNumber(x)}`, false)}</h4>`;
    html += `<p>Substituïm el valor al numerador i al denominador:</p>`;
    html += formula(`P(${texNumber(x, false)})=${texNumber(numeratorValue, false)},\\qquad Q(${texNumber(x, false)})=${texNumber(denominatorValue, false)}`);

    if (Math.abs(numeratorValue) > 1e-6) {
      html += `<p>Obtenim una expressió del tipus ${formula(`\\frac{${texNumber(numeratorValue, false)}}{0}`, false)}. No és una indeterminació: cal calcular els dos límits laterals.</p>`;
      html += verticalLimitWork(rational.numerator, rational.denominator, point);
      return `${html}<p>Per tant, ${formula(`x=${texNumber(x)}`, false)} és una <strong>asímptota vertical</strong>.</p>`;
    }

    html += `<p>Obtenim la indeterminació ${formula("\\frac{0}{0}", false)}. Factoritzem numerador i denominador per trobar el factor comú.</p>`;
    const numeratorFactors = removeRootMultiplicity(rational.numerator, x);
    const denominatorFactors = removeRootMultiplicity(rational.denominator, x);
    const commonMultiplicity = Math.min(numeratorFactors.multiplicity, denominatorFactors.multiplicity);
    const numeratorCancelled = divideByRootTimes(rational.numerator, x, commonMultiplicity);
    const denominatorCancelled = divideByRootTimes(rational.denominator, x, commonMultiplicity);
    html += formula(`P(x)=${factorPowerTex(x, numeratorFactors.multiplicity)}\\,(${polynomialToTex(numeratorFactors.reduced)}),\\qquad Q(x)=${factorPowerTex(x, denominatorFactors.multiplicity)}\\,(${polynomialToTex(denominatorFactors.reduced)})`);
    html += `<p>Simplifiquem ${commonMultiplicity === 1 ? "el factor comú" : `els ${commonMultiplicity} factors comuns`} només per calcular el límit, mantenint la restricció ${formula(`x\\ne${texNumber(x)}`, false)}:</p>`;
    html += formula(`f(x)=\\frac{${polynomialToTex(numeratorCancelled)}}{${polynomialToTex(denominatorCancelled)}},\\qquad x\\ne${texNumber(x, false)}`);

    const reducedDenominatorValue = evaluatePolynomial(denominatorCancelled, x);
    if (Math.abs(reducedDenominatorValue) > 1e-7) {
      const limit = evaluatePolynomial(numeratorCancelled, x) / reducedDenominatorValue;
      html += formula(`\\lim_{x\\to ${texNumber(x, false)}}f(x)=\\frac{${texNumber(evaluatePolynomial(numeratorCancelled, x), false)}}{${texNumber(reducedDenominatorValue, false)}}=${texNumber(limit)}`);
      return `${html}<p>El límit és finit, però el punt no pertany al domini. Per tant, hi ha una <strong>discontinuïtat evitable</strong> (un forat) a ${formula(formatPoint(x, limit), false)}.</p>`;
    }

    html += `<p>Després de simplificar encara queda el denominador igual a zero. Per tant, estudiem els límits laterals de l'expressió reduïda.</p>`;
    html += verticalLimitWork(numeratorCancelled, denominatorCancelled, point);
    return `${html}<p>Per tant, ${formula(`x=${texNumber(x)}`, false)} és una <strong>asímptota vertical</strong>.</p>`;
  }

  function buildStep4(analysis) {
    const candidates = analysis.specialPoints.filter((point) => !point.isJoin || point.type === "asímptota vertical" || point.type === "discontinuïtat evitable");
    if (!candidates.length) return "<p>No hi ha punts exclosos del domini que calgui estudiar en aquest pas.</p>";
    const rational = polynomialRationalParts(analysis.model);
    if (rational) return `<p>Partim dels valors exclosos del domini i estudiem cada cas algebraicament.</p>${candidates.map((point) => rationalSpecialPointExplanation(rational, point)).join("")}`;
    const items = candidates.map((point) => `<li>En ${formula(`x=${texNumber(point.x)}`, false)}, ${limitLine(point)}. Per tant, és una <strong>${escapeHtml(point.type)}</strong>.</li>`).join("");
    return `<p>Calculem els límits laterals dels punts candidats:</p><ul>${items}</ul>`;
  }

  function buildStep5(analysis) {
    if (!analysis.model.joins.length) return "<p>La funció no té punts d'unió on calgui comparar la continuïtat i les derivades laterals.</p>";
    const studies = analysis.joinDerivativeStudies.map((study) => {
      const point = study.point;
      if (!point) return "";
      const xTex = texNumber(study.x, false);
      const valueTex = Number.isFinite(point.value)
        ? `f(${xTex})=${texNumber(point.value)}`
        : `f(${xTex})\\text{ no existeix}`;
      let html = `<h4>Estudi en ${formula(`x=${xTex}`, false)}</h4>`;
      html += "<p><strong>1. Continuïtat.</strong> Calculem els dos límits laterals i el valor de la funció:</p>";
      const continuityRows = [
        `\\lim_{x\\to ${xTex}^-}f(x)&=${limitTex(point.left)}`,
        `\\lim_{x\\to ${xTex}^+}f(x)&=${limitTex(point.right)}`,
        `${valueTex}`,
      ];
      html += formula(`\\begin{aligned}${continuityRows.join("\\\\")}\\end{aligned}`);
      if (!study.continuous) {
        html += `<p>Com que no es compleixen les condicions de continuïtat, la funció <strong>no és derivable</strong> en ${formula(`x=${xTex}`, false)}. No cal calcular les derivades laterals.</p>`;
        return html;
      }

      html += `<p>Els dos límits laterals coincideixen amb ${formula(`f(${xTex})`, false)}; per tant, la funció és <strong>contínua</strong> en ${formula(`x=${xTex}`, false)}.</p>`;
      html += "<p><strong>2. Derivabilitat.</strong> Derivem els dos trams i comparem les derivades laterals:</p>";
      const leftLabel = study.left.branch && study.left.branch.label ? study.left.branch.label : "f_1";
      const rightLabel = study.right.branch && study.right.branch.label ? study.right.branch.label : "f_2";
      const leftDerivative = study.left.branch ? displayedDerivativeTex(study.left.branch) : "\\text{no disponible}";
      const rightDerivative = study.right.branch ? displayedDerivativeTex(study.right.branch) : "\\text{no disponible}";
      const derivativeRows = [
        `${leftLabel}'(x)&=${leftDerivative},& f'(${xTex}^-)&=${leftLabel}'(${xTex})=${limitTex(study.left)}`,
        `${rightLabel}'(x)&=${rightDerivative},& f'(${xTex}^+)&=${rightLabel}'(${xTex})=${limitTex(study.right)}`,
      ];
      html += formula(`\\begin{aligned}${derivativeRows.join("\\\\")}\\end{aligned}`);

      if (study.type === "derivable") {
        html += `<p>Les derivades laterals són finites i coincideixen. Per tant, la funció <strong>és derivable</strong> en ${formula(`x=${xTex}`, false)} i ${formula(`f'(${xTex})=${texNumber(study.derivative)}`, false)}.</p>`;
      } else if (study.type === "punt angulós") {
        html += `<p>Les derivades laterals són finites, però no coincideixen. Per tant, la funció <strong>no és derivable</strong> en ${formula(`x=${xTex}`, false)} i la gràfica té un <strong>punt angulós</strong>.</p>`;
      } else if (study.type === "cúspide") {
        html += `<p>Les derivades laterals són infinites i tenen signes contraris. Per tant, la funció <strong>no és derivable</strong> en ${formula(`x=${xTex}`, false)} i la gràfica té una <strong>cúspide</strong>.</p>`;
      } else if (study.type === "tangent vertical") {
        html += `<p>Les derivades laterals són infinites amb el mateix signe. Per tant, la funció <strong>no és derivable</strong> en ${formula(`x=${xTex}`, false)} i la gràfica té una <strong>tangent vertical</strong>.</p>`;
      } else {
        html += `<p>${escapeHtml(study.reason)} Per tant, la funció <strong>no és derivable</strong> en ${formula(`x=${xTex}`, false)}.</p>`;
      }
      return html;
    }).join("");
    return `<p>Seguim l'ordre dels apunts: primer comprovem la continuïtat i només si la funció és contínua comparem ${formula("f'(a^-)", false)} i ${formula("f'(a^+)", false)}.</p>${studies}`;
  }

  function rationalInfinityExplanation(result, side, numerator, denominator, fraction) {
    const destination = side < 0 ? "-\\infty" : "+\\infty";
    const numeratorDegree = numerator.length - 1;
    const denominatorDegree = denominator.length - 1;
    const numeratorLeading = numerator[numeratorDegree];
    const denominatorLeading = denominator[denominatorDegree];
    const numeratorTerm = polynomialToTex([...Array(numeratorDegree).fill(0), numeratorLeading]);
    const denominatorTerm = polynomialToTex([...Array(denominatorDegree).fill(0), denominatorLeading]);
    const original = `\\frac{${toTex(fraction.numerator)}}{${toTex(fraction.denominator)}}`;
    let steps = `\\lim_{x\\to${destination}}${original}=\\lim_{x\\to${destination}}\\frac{${numeratorTerm}}{${denominatorTerm}}`;
    let html = "";

    if (numeratorDegree < denominatorDegree) {
      const difference = denominatorDegree - numeratorDegree;
      const remainingDenominator = polynomialToTex([...Array(difference).fill(0), denominatorLeading]);
      steps += `=\\lim_{x\\to${destination}}\\frac{${texNumber(numeratorLeading, false)}}{${remainingDenominator}}=0`;
      html += formula(steps);
    } else if (numeratorDegree === denominatorDegree) {
      steps += `=\\frac{${texNumber(numeratorLeading, false)}}{${texNumber(denominatorLeading, false)}}=${texNumber(numeratorLeading / denominatorLeading)}`;
      html += formula(steps);
    } else {
      const difference = numeratorDegree - denominatorDegree;
      const quotientLeading = numeratorLeading / denominatorLeading;
      const simplifiedTerm = polynomialToTex([...Array(difference).fill(0), quotientLeading]);
      steps += `=\\lim_{x\\to${destination}}${simplifiedTerm}=${limitTex(result)}`;
      html += formula(steps);
      if (difference === 1) {
        const division = polynomialLongDivision(numerator, denominator);
        html += `<p>Per trobar l'asímptota obliqua, fem la divisió de polinomis:</p>`;
        html += formula(`${polynomialToTex(numerator)}=(${polynomialToTex(denominator)})\\,(${polynomialToTex(division.quotient)})+(${polynomialToTex(division.remainder)})`);
        html += formula(`${original}=${polynomialToTex(division.quotient)}+\\frac{${polynomialToTex(division.remainder)}}{${polynomialToTex(denominator)}}`);
        html += `<p>L'asímptota obliqua és ${formula(`y=${polynomialToTex(division.quotient)}`, false)}.</p>`;
      }
    }
    return html;
  }

  function simplifiedFractionInfinityExplanation(result, side, fraction) {
    const destination = side < 0 ? "-\\infty" : "+\\infty";
    const data = simplifiedFractionInfinityData(fraction, side);
    if (!data) return "";
    const original = `\\frac{${toTex(fraction.numerator)}}{${toTex(fraction.denominator)}}`;
    let steps = `\\lim_{x\\to${destination}}${original}=\\lim_{x\\to${destination}}\\frac{${data.numerator.tex}}{${data.denominator.tex}}`;
    if (data.comparison === 0) {
      steps += `=\\frac{${texNumber(data.numerator.coefficient, false)}}{${texNumber(data.denominator.coefficient, false)}}=${limitTex(result)}`;
    } else steps += `=${limitTex(result)}`;
    return formula(steps);
  }

  function infinityExplanation(result, side, branch) {
    const destination = side < 0 ? "-\\infty" : "+\\infty";
    const fraction = fractionParts(branch.node);
    if (fraction) {
      const numerator = polynomialCoefficients(fraction.numerator);
      const denominator = polynomialCoefficients(fraction.denominator);
      if (numerator && denominator) return rationalInfinityExplanation(result, side, numerator, denominator, fraction);
      const simplifiedFraction = simplifiedFractionInfinityExplanation(result, side, fraction);
      if (simplifiedFraction) return simplifiedFraction;
    }
    const polynomial = polynomialCoefficients(branch.node);
    if (polynomial && polynomial.length > 1) {
      const degree = polynomial.length - 1;
      const leadingTerm = `${texNumber(polynomial[degree], false)}x^{${degree}}`;
      return formula(`\\lim_{x\\to${destination}}f(x)=\\lim_{x\\to${destination}}(${toTex(branch.node)})=\\lim_{x\\to${destination}}${leadingTerm}=${limitTex(result)}`);
    }
    if (result.method === "simplified-expression" && result.expression) {
      return formula(`\\lim_{x\\to${destination}}f(x)=\\lim_{x\\to${destination}}(${toTex(branch.node)})=\\lim_{x\\to${destination}}${result.expression.tex}=${limitTex(result)}`);
    }
    let method = "";
    if (result.method && result.method.startsWith("term:")) {
      const [, coefficient, degree] = result.method.split(":");
      method = formula(`\\lim_{x\\to${destination}}f(x)=\\lim_{x\\to${destination}}${texNumber(Number(coefficient), false)}x^{${degree}}=${limitTex(result)}`);
    } else if (result.method === "division" && result.quotient) {
      method = formula(`\\lim_{x\\to${destination}}f(x)=\\lim_{x\\to${destination}}(${polynomialToTex(result.quotient)})=${limitTex(result)}`);
    } else if (result.method && result.method.startsWith("numeric")) {
      method = "<p>El resultat s'ha estimat amb valors progressivament més grans en valor absolut i és orientatiu.</p>";
    }
    const conclusion = result.kind === "absent"
      ? `<p>No hi ha cap branca del domini quan ${formula(`x\\to${destination}`, false)}.</p>`
      : `<p>${formula(`\\lim_{x\\to${destination}} f(x)=${limitTex(result)}`)}${result.kind === "finite" ? `La funció convergeix a ${formula(texNumber(result.value), false)}.` : "La funció té una branca infinita."}</p>`;
    return `${method}${conclusion}`;
  }

  function buildStep6(analysis) {
    const first = analysis.model.branches[0];
    const last = analysis.model.branches[analysis.model.branches.length - 1];
    return `<h4>Quan ${formula("x\\to-\\infty", false)}</h4>${infinityExplanation(analysis.minusInfinity, -1, first)}<h4>Quan ${formula("x\\to+\\infty", false)}</h4>${infinityExplanation(analysis.plusInfinity, 1, last)}`;
  }

  function polynomialDerivativeCalculationTex(coefficients) {
    const terms = [];
    for (let degree = coefficients.length - 1; degree >= 1; degree -= 1) {
      const coefficient = coefficients[degree];
      if (Math.abs(coefficient) < EPS) continue;
      const sign = coefficient < 0 ? "-" : "+";
      const absolute = Math.abs(coefficient);
      const coefficientTex = Math.abs(absolute - 1) < EPS ? "" : `${texNumber(absolute, false)}\\cdot`;
      const variable = degree === 1 ? "" : degree === 2 ? "x" : `x^{${degree - 1}}`;
      terms.push({ sign, text: `${coefficientTex}${degree}${variable}` });
    }
    if (!terms.length) return "0";
    return terms.map((term, index) => `${index === 0 && term.sign === "+" ? "" : term.sign}${term.text}`).join("");
  }

  function dependsOnX(node) {
    return containsNode(node, (child) => child.isSymbolNode && child.name === "x");
  }

  function isDirectPolynomialSyntax(node) {
    const current = unwrapParentheses(node);
    if (!current) return false;
    if (current.isConstantNode) return true;
    if (current.isSymbolNode) return current.name === "x";
    if (!current.isOperatorNode) return false;
    if (current.isUnary()) return isDirectPolynomialSyntax(current.args[0]);
    if (current.op === "+" || current.op === "-") {
      return current.args.every(isDirectPolynomialSyntax);
    }
    if (current.op === "*") {
      return current.args.every(isDirectPolynomialSyntax) && !current.args.every(dependsOnX);
    }
    if (current.op === "/") {
      return isDirectPolynomialSyntax(current.args[0]) && !dependsOnX(current.args[1]);
    }
    if (current.op === "^") {
      const exponent = constantInteger(current.args[1]);
      const base = unwrapParentheses(current.args[0]);
      return Boolean(base && base.isSymbolNode && base.name === "x" && exponent !== null && exponent >= 0);
    }
    return false;
  }

  function derivativePrimeTex(node) {
    return `\\left(${toTex(node)}\\right)'`;
  }

  function derivativeFactorTex(node) {
    const current = unwrapParentheses(node);
    if (current && current.isOperatorNode && ["+", "-"].includes(current.op)) {
      return `\\left(${toTex(current)}\\right)`;
    }
    return toTex(current || node);
  }

  function derivativeProductTex(parts) {
    const factors = parts.filter(Boolean).filter((factor) => factor !== "1");
    if (!factors.length) return parts.some((factor) => factor === "1") ? "1" : "";
    if (factors[0] === "-1" && factors.length > 1) return `-${factors.slice(1).join("\\,")}`;
    return factors.join("\\,");
  }

  function powerBaseTex(node) {
    const current = unwrapParentheses(node);
    if (current.isSymbolNode || (current.isConstantNode && Number(current.value) >= 0)) return toTex(current);
    return `\\left(${toTex(current)}\\right)`;
  }

  function isVariableX(node) {
    const current = unwrapParentheses(node);
    return Boolean(current && current.isSymbolNode && current.name === "x");
  }

  function texNeedsFactorGroup(tex, isFirstFactor) {
    if (!tex) return false;
    let depth = 0;
    for (let index = 0; index < tex.length; index += 1) {
      if (tex.startsWith("\\left", index)) {
        depth += 1;
        index += 5;
        continue;
      }
      if (tex.startsWith("\\right", index)) {
        depth -= 1;
        index += 6;
        continue;
      }
      const character = tex[index];
      if ("{([".includes(character)) depth += 1;
      else if ("})]".includes(character)) depth -= 1;
      else if (depth === 0 && (character === "+" || character === "-") && (index > 0 || !isFirstFactor)) {
        return true;
      }
    }
    return false;
  }

  function derivativeFactorResultTex(tex, isFirstFactor) {
    return texNeedsFactorGroup(tex, isFirstFactor) ? `\\left(${tex}\\right)` : tex;
  }

  function derivativeExpansion(node, depth, expanded) {
    const current = unwrapParentheses(node);
    // Amb «expanded», només es deriven els nodes del conjunt; la resta queden indicats.
    const keepIndicated = expanded ? !expanded.has(current) : depth <= 0;
    if (keepIndicated) return { tex: derivativePrimeTex(current), hasPrime: true, pending: [current] };
    if (!dependsOnX(current)) {
      return { tex: "0", hasPrime: false, pending: [] };
    }
    if (current.isSymbolNode && current.name === "x") return { tex: "1", hasPrime: false, pending: [] };

    const polynomial = polynomialCoefficients(current);
    if (polynomial && isDirectPolynomialSyntax(current)) {
      return { tex: polynomialToTex(derivativePolynomial(polynomial)), hasPrime: false, pending: [] };
    }

    const noDerivative = { tex: "", hasPrime: false, pending: [] };
    const combine = (tex, ...parts) => ({
      tex,
      hasPrime: parts.some((part) => part.hasPrime),
      pending: parts.flatMap((part) => part.pending),
    });

    if (current.isOperatorNode) {
      if (current.isUnary()) {
        const child = derivativeExpansion(current.args[0], depth - 1, expanded);
        return combine(current.op === "-" ? `-${derivativeFactorResultTex(child.tex, false)}` : child.tex, child);
      }

      const [left, right] = current.args;
      if (current.op === "+" || current.op === "-") {
        const leftDerivative = derivativeExpansion(left, depth - 1, expanded);
        const rightDerivative = derivativeExpansion(right, depth - 1, expanded);
        const rightTex = derivativeFactorResultTex(rightDerivative.tex, current.op === "+");
        let tex = `${leftDerivative.tex}${current.op}${rightTex}`;
        if (rightDerivative.tex === "0") tex = leftDerivative.tex;
        else if (leftDerivative.tex === "0") tex = current.op === "-" ? `-${rightTex}` : rightDerivative.tex;
        return combine(tex, leftDerivative, rightDerivative);
      }

      if (current.op === "*") {
        const leftDepends = dependsOnX(left);
        const rightDepends = dependsOnX(right);
        if (!leftDepends || !rightDepends) {
          const constant = leftDepends ? right : left;
          const variable = leftDepends ? left : right;
          const variableDerivative = derivativeExpansion(variable, depth - 1, expanded);
          return combine(
            derivativeProductTex([derivativeFactorTex(constant), derivativeFactorResultTex(variableDerivative.tex, false)]),
            variableDerivative,
          );
        }
        const leftDerivative = derivativeExpansion(left, depth - 1, expanded);
        const rightDerivative = derivativeExpansion(right, depth - 1, expanded);
        const firstTerm = leftDerivative.tex === "1"
          ? toTex(unwrapParentheses(right))
          : derivativeProductTex([derivativeFactorResultTex(leftDerivative.tex, true), derivativeFactorTex(right)]);
        const secondTerm = rightDerivative.tex === "1"
          ? toTex(unwrapParentheses(left))
          : derivativeProductTex([derivativeFactorTex(left), derivativeFactorResultTex(rightDerivative.tex, false)]);
        return combine(`${firstTerm}+${secondTerm}`, leftDerivative, rightDerivative);
      }

      if (current.op === "/") {
        if (!dependsOnX(right)) {
          const numeratorDerivative = derivativeExpansion(left, depth - 1, expanded);
          const tex = numeratorDerivative.tex.startsWith("\\frac")
            ? derivativeProductTex([`\\frac{1}{${toTex(right)}}`, numeratorDerivative.tex])
            : `\\frac{${numeratorDerivative.tex}}{${toTex(right)}}`;
          return combine(tex, numeratorDerivative);
        }
        const numeratorDerivative = derivativeExpansion(left, depth - 1, expanded);
        const denominatorDerivative = derivativeExpansion(right, depth - 1, expanded);
        return combine(
          `\\frac{${derivativeProductTex([derivativeFactorResultTex(numeratorDerivative.tex, true), derivativeFactorTex(right)])}-${derivativeProductTex([derivativeFactorTex(left), derivativeFactorResultTex(denominatorDerivative.tex, false)])}}{${powerBaseTex(right)}^2}`,
          numeratorDerivative,
          denominatorDerivative,
        );
      }

      if (current.op === "^") {
        if (isExponentialPower(current)) {
          const exponent = current.args[1];
          const exponentDerivative = isVariableX(exponent)
            ? noDerivative
            : derivativeExpansion(exponent, depth - 1, expanded);
          const base = unwrapParentheses(current.args[0]);
          const exponential = base.isSymbolNode && base.name === "e"
            ? `e^{${toTex(exponent)}}`
            : derivativeProductTex([`\\ln\\left(${toTex(base)}\\right)`, `${powerBaseTex(base)}^{${toTex(exponent)}}`]);
          return combine(
            derivativeProductTex([exponential, derivativeFactorResultTex(exponentDerivative.tex, false)]),
            exponentDerivative,
          );
        }
        const exponent = constantInteger(right);
        if (exponent !== null) {
          if (exponent === 0) return { tex: "0", hasPrime: false, pending: [] };
          const baseDerivative = isVariableX(left)
            ? noDerivative
            : derivativeExpansion(left, depth - 1, expanded);
          let power = "";
          if (exponent === 2) power = derivativeFactorTex(left);
          else if (exponent !== 1) power = `${powerBaseTex(left)}^{${exponent - 1}}`;
          return combine(
            derivativeProductTex([texNumber(exponent, false), power, derivativeFactorResultTex(baseDerivative.tex, false)]),
            baseDerivative,
          );
        }
        const rationalExponent = constantRationalData(right);
        if (rationalExponent) {
          if (rationalExponent.numerator === 0) return { tex: "0", hasPrime: false, pending: [] };
          const baseDerivative = isVariableX(left)
            ? noDerivative
            : derivativeExpansion(left, depth - 1, expanded);
          const differenceNumerator = rationalExponent.numerator - rationalExponent.denominator;
          const divisor = greatestCommonInteger([differenceNumerator, rationalExponent.denominator]);
          const reducedExponent = {
            numerator: differenceNumerator / divisor,
            denominator: rationalExponent.denominator / divisor,
          };
          const power = reducedExponent.numerator === 0
            ? ""
            : `${powerBaseTex(left)}^{${rationalTex(reducedExponent)}}`;
          return combine(
            derivativeProductTex([rationalTex(rationalExponent), power, derivativeFactorResultTex(baseDerivative.tex, false)]),
            baseDerivative,
          );
        }
      }
    }

    const functionName = nodeFunctionName(current);
    if (functionName && current.args && current.args.length) {
      const radical = radicalParts(current);
      const inner = radical ? radical.radicand : current.args[0];
      const innerDerivative = isVariableX(inner)
        ? noDerivative
        : derivativeExpansion(inner, depth - 1, expanded);
      const innerFactor = derivativeFactorResultTex(innerDerivative.tex, false);
      if (radical) {
        const radicalTex = toTex(current);
        const denominator = radical.index === 2
          ? `2\\sqrt{${toTex(inner)}}`
          : `${radical.index}\\left(${radicalTex}\\right)^{${radical.index - 1}}`;
        return combine(derivativeProductTex([`\\frac{1}{${denominator}}`, innerFactor]), innerDerivative);
      }
      if (functionName === "log") {
        const coefficient = current.args.length > 1
          ? `\\frac{1}{\\ln\\left(${toTex(current.args[1])}\\right)}\\,`
          : "";
        return combine(
          derivativeProductTex([`${coefficient}\\frac{1}{${derivativeFactorTex(inner)}}`, innerFactor]),
          innerDerivative,
        );
      }
      if (functionName === "exp") {
        return combine(derivativeProductTex([`e^{${toTex(inner)}}`, innerFactor]), innerDerivative);
      }
      if (functionName === "abs") {
        return combine(
          derivativeProductTex([`\\frac{${toTex(inner)}}{\\left|${toTex(inner)}\\right|}`, innerFactor]),
          innerDerivative,
        );
      }
    }

    const derivative = derivativeNode(current);
    return derivative
      ? { tex: toTex(derivative), hasPrime: false, pending: [] }
      : { tex: derivativePrimeTex(current), hasPrime: true, pending: [current] };
  }

  function derivativeCalculationSteps(node) {
    const steps = [];
    for (let depth = 1; depth <= 10; depth += 1) {
      const expansion = derivativeExpansion(node, depth);
      if (!steps.includes(expansion.tex)) steps.push(expansion.tex);
      if (!expansion.hasPrime) break;
    }
    return steps;
  }

  function derivativeExpansionStages(node) {
    const stages = [];
    for (let depth = 1; depth <= 10; depth += 1) {
      const expansion = derivativeExpansion(node, depth);
      if (!stages.some((stage) => stage.tex === expansion.tex)) stages.push({ ...expansion, depth });
      if (!expansion.hasPrime) break;
    }
    return stages;
  }

  function derivativeStudyStep(title, explanation, tex, rule) {
    return { title, explanation, tex, rule: rule || "Simplificació algebraica" };
  }

  function uniqueRuleLabels(labels) {
    return labels.filter((label, index) => labels.indexOf(label) === index);
  }

  function immediateDerivativeRules(node) {
    const current = unwrapParentheses(node);
    const polynomial = polynomialCoefficients(current);
    if (polynomial && isDirectPolynomialSyntax(current)) return ["Derivació terme a terme"];
    if (current.isConstantNode || (current.isSymbolNode && current.name !== "x")) return ["Derivada d’una constant"];
    if (isVariableX(current)) return ["Derivada de x"];
    if (current.isOperatorNode) {
      if (current.isUnary()) return ["Multiplicació per una constant"];
      const [left, right] = current.args;
      if (current.op === "+" || current.op === "-") return ["Regla de la suma o la resta"];
      if (current.op === "*") {
        return [current.args.every(dependsOnX) ? "Regla del producte" : "Multiplicació per una constant"];
      }
      if (current.op === "/") return [dependsOnX(right) ? "Regla de la divisió" : "Multiplicació per una constant"];
      if (current.op === "^") {
        if (isExponentialPower(current)) {
          return uniqueRuleLabels(["Derivada d’una funció exponencial", ...(!isVariableX(right) ? ["Regla de la cadena"] : [])]);
        }
        return uniqueRuleLabels(["Derivada d’una potència", ...(!isVariableX(left) ? ["Regla de la cadena"] : [])]);
      }
    }
    const name = nodeFunctionName(current);
    if (name && current.args && current.args.length) {
      const radical = radicalParts(current);
      const inner = radical ? radical.radicand : current.args[0];
      const mainRule = radical
        ? "Derivada d’una arrel"
        : name === "log"
          ? "Derivada d’un logaritme"
          : name === "exp"
            ? "Derivada de l’exponencial neperiana"
            : "Regla de derivació corresponent";
      return uniqueRuleLabels([mainRule, ...(!isVariableX(inner) ? ["Regla de la cadena"] : [])]);
    }
    return ["Regla de derivació corresponent"];
  }

  function derivativeRulesAtDepth(node, depth) {
    const current = unwrapParentheses(node);
    const polynomial = polynomialCoefficients(current);
    if (polynomial && isDirectPolynomialSyntax(current)) return depth === 1 ? immediateDerivativeRules(current) : [];
    if (depth <= 1) return immediateDerivativeRules(current);
    if (current.isOperatorNode) {
      if (current.isUnary()) return derivativeRulesAtDepth(current.args[0], depth - 1);
      const [left, right] = current.args;
      if (current.op === "+" || current.op === "-") {
        return uniqueRuleLabels([
          ...derivativeRulesAtDepth(left, depth - 1),
          ...derivativeRulesAtDepth(right, depth - 1),
        ]);
      }
      if (current.op === "*") {
        return uniqueRuleLabels(current.args
          .filter(dependsOnX)
          .flatMap((argument) => derivativeRulesAtDepth(argument, depth - 1)));
      }
      if (current.op === "/") {
        return uniqueRuleLabels([
          ...derivativeRulesAtDepth(left, depth - 1),
          ...(dependsOnX(right) ? derivativeRulesAtDepth(right, depth - 1) : []),
        ]);
      }
      if (current.op === "^") {
        const inner = isExponentialPower(current) ? right : left;
        return isVariableX(inner) ? [] : derivativeRulesAtDepth(inner, depth - 1);
      }
    }
    const name = nodeFunctionName(current);
    if (name && current.args && current.args.length) {
      const radical = radicalParts(current);
      const inner = radical ? radical.radicand : current.args[0];
      return isVariableX(inner) ? [] : derivativeRulesAtDepth(inner, depth - 1);
    }
    return [];
  }

  function compositionOuterData(node) {
    const current = unwrapParentheses(node);
    if (!current) return null;
    if (current.isOperatorNode && current.op === "^") {
      if (isExponentialPower(current)) {
        const base = unwrapParentheses(current.args[0]);
        const baseTex = toTex(base);
        const powerTex = powerBaseTex(base);
        const outerTex = base.isSymbolNode && base.name === "e" ? "e^x" : `${powerTex}^x`;
        const derivativeTex = base.isSymbolNode && base.name === "e"
          ? "e^x"
          : `\\ln\\left(${baseTex}\\right)${powerTex}^x`;
        return { inner: current.args[1], outerTex, derivativeTex };
      }
      const exponent = constantInteger(current.args[1]);
      if (exponent !== null) {
        const power = exponent === 1 ? "" : `x^{${exponent - 1}}`;
        return { inner: current.args[0], outerTex: `x^{${exponent}}`, derivativeTex: `${exponent}${power}` };
      }
      const rationalExponent = constantRationalData(current.args[1]);
      if (rationalExponent) {
        const differenceNumerator = rationalExponent.numerator - rationalExponent.denominator;
        const divisor = greatestCommonInteger([differenceNumerator, rationalExponent.denominator]);
        const reducedExponent = {
          numerator: differenceNumerator / divisor,
          denominator: rationalExponent.denominator / divisor,
        };
        const power = reducedExponent.numerator === 0 ? "" : `x^{${rationalTex(reducedExponent)}}`;
        return {
          inner: current.args[0],
          outerTex: `x^{${rationalTex(rationalExponent)}}`,
          derivativeTex: `${rationalTex(rationalExponent)}${power}`,
        };
      }
    }
    const name = nodeFunctionName(current);
    if (!name || !current.args || !current.args.length) return null;
    const radical = radicalParts(current);
    if (radical) {
      const rootTex = radical.index === 2 ? "\\sqrt{x}" : `\\sqrt[${radical.index}]{x}`;
      const denominator = radical.index === 2
        ? "2\\sqrt{x}"
        : `${radical.index}\\left(\\sqrt[${radical.index}]{x}\\right)^{${radical.index - 1}}`;
      return { inner: radical.radicand, outerTex: rootTex, derivativeTex: `\\frac{1}{${denominator}}` };
    }
    if (name === "log") {
      if (current.args.length > 1) {
        const baseTex = toTex(current.args[1]);
        return {
          inner: current.args[0],
          outerTex: `\\log_{${baseTex}}(x)`,
          derivativeTex: `\\frac{1}{\\ln\\left(${baseTex}\\right)}\\cdot\\frac{1}{x}`,
        };
      }
      return { inner: current.args[0], outerTex: "\\ln(x)", derivativeTex: "\\frac{1}{x}" };
    }
    if (name === "exp") return { inner: current.args[0], outerTex: "e^x", derivativeTex: "e^x" };
    return null;
  }

  function derivativeMethodStudyStep(node, options) {
    const current = unwrapParentheses(node);
    const polynomial = polynomialCoefficients(current);
    if (polynomial && isDirectPolynomialSyntax(current)) {
      return derivativeStudyStep(
        "Recordem les derivades elementals",
        "Derivem terme a terme. Multipliquem pel grau, restem una unitat a l’exponent i recordem que la derivada d’una constant és zero.",
        "(ax^n)'=a\\cdot n x^{n-1},\\qquad c'=0",
        "Derivada d’una potència i derivada d’una constant",
      );
    }

    if (current.isOperatorNode && !current.isUnary()) {
      const [left, right] = current.args;
      if (current.op === "+" || current.op === "-") {
        const sign = current.op === "+" ? "+" : "-";
        return derivativeStudyStep(
          "Identifiquem una suma o una resta",
          "Derivem cadascun dels termes per separat i conservem el signe que els uneix.",
          `\\begin{aligned}h(x)&=${toTex(current)}=u(x)${sign}v(x),&h'(x)&=u'(x)${sign}v'(x)\\\\u(x)&=${toTex(left)},&v(x)&=${toTex(right)}\\end{aligned}`,
          "Regla de la suma o la resta",
        );
      }
      if (current.op === "*") {
        const leftDepends = dependsOnX(left);
        const rightDepends = dependsOnX(right);
        if (!leftDepends || !rightDepends) {
          const constant = leftDepends ? right : left;
          const variable = leftDepends ? left : right;
          return derivativeStudyStep(
            "Identifiquem la multiplicació per una constant",
            "La constant es conserva i derivem només la funció que depèn de x.",
            `\\begin{aligned}h(x)&=${toTex(current)}=k\\,u(x),&h'(x)&=k\\,u'(x)\\\\k&=${toTex(constant)},&u(x)&=${toTex(variable)}\\end{aligned}`,
            "Multiplicació per una constant",
          );
        }
        return derivativeStudyStep(
          "Identifiquem els dos factors",
          "Com que tots dos factors depenen de x, apliquem la regla del producte.",
          `\\begin{aligned}h(x)&=${toTex(current)}=u(x)\\,v(x),&h'(x)&=u'(x)\\,v(x)+u(x)\\,v'(x)\\\\u(x)&=${toTex(left)},&v(x)&=${toTex(right)}\\end{aligned}`,
          "Regla del producte",
        );
      }
      if (current.op === "/") {
        if (!dependsOnX(right)) {
          return derivativeStudyStep(
            "Identifiquem una divisió per una constant",
            "El denominador constant es conserva i derivem el numerador.",
            `\\begin{aligned}h(x)&=${toTex(current)}=\\frac{u(x)}{k},&h'(x)&=\\frac{u'(x)}{k}\\\\u(x)&=${toTex(left)},&k&=${toTex(right)}\\end{aligned}`,
            "Multiplicació per una constant",
          );
        }
        return derivativeStudyStep(
          "Identifiquem el numerador i el denominador",
          "Apliquem la regla de la divisió. El quadrat del denominador afecta tota la fracció.",
          `\\begin{aligned}h(x)&=${toTex(current)}=\\frac{u(x)}{v(x)},&h'(x)&=\\frac{u'(x)\\,v(x)-u(x)\\,v'(x)}{v^2(x)}\\\\u(x)&=${toTex(left)},&v(x)&=${toTex(right)}\\end{aligned}`,
          "Regla de la divisió",
        );
      }
    }

    const composition = compositionOuterData(current);
    if (composition) {
      if (isVariableX(composition.inner)) {
        return derivativeStudyStep(
          "Recordem la derivada elemental",
          "La funció interior és x i la seva derivada és 1.",
          `f(x)=${composition.outerTex}\\quad\\longrightarrow\\quad f'(x)=${composition.derivativeTex}`,
          immediateDerivativeRules(current).join(" + "),
        );
      }
      const nested = Boolean(options && options.nested);
      return derivativeStudyStep(
        nested ? "Identifiquem una nova composició" : "Identifiquem la funció exterior i la interior",
        nested
          ? "La derivada que ha quedat indicada és la d’una altra funció composta. Com als apunts, l’escrivim com \\(h(x)=u(v(x))\\) i tornem a aplicar la regla de la cadena."
          : "Tal com als apunts, escrivim la composició com \\(h(x)=u(v(x))\\). Derivem la funció exterior sense canviar la interior i multipliquem per la derivada de la funció interior.",
        `\\begin{aligned}h(x)&=${toTex(current)}=u(v(x)),&h'(x)&=u'(v(x))\\,v'(x)\\\\u(x)&=${composition.outerTex},&u'(x)&=${composition.derivativeTex}\\\\v(x)&=${toTex(composition.inner)}\\end{aligned}`,
        "Regla de la cadena",
      );
    }

    return derivativeStudyStep(
      "Identifiquem les regles necessàries",
      "Derivem primer l’operació exterior i mantenim indicades les derivades interiors fins que les calculem.",
      `f(x)=${toTex(current)}`,
      immediateDerivativeRules(current).join(" + "),
    );
  }

  function greatestCommonInteger(values) {
    const integers = values
      .filter((value) => Math.abs(value) > EPS)
      .map((value) => Math.abs(value));
    if (!integers.length || integers.some((value) => !Number.isInteger(value))) return 1;
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    return integers.reduce((result, value) => gcd(result, value));
  }

  function flatFractionParts(node) {
    const fraction = fractionParts(node);
    if (!fraction) return null;
    const inner = flatFractionParts(fraction.numerator);
    if (!inner) return fraction;
    return {
      numerator: inner.numerator,
      denominator: new math.OperatorNode("*", "multiply", [inner.denominator, fraction.denominator]),
    };
  }

  function productFactors(node) {
    const current = unwrapParentheses(node);
    if (current && current.isOperatorNode && current.op === "*" && current.args.length === 2) {
      return [...productFactors(current.args[0]), ...productFactors(current.args[1])];
    }
    return [current];
  }

  function reducedSymbolicNumerator(node, denominatorFactor) {
    const factors = productFactors(node);
    const numericFactors = factors.filter((factor) => factor.isConstantNode);
    const otherFactors = factors.filter((factor) => !factor.isConstantNode);
    const coefficient = numericFactors.reduce((product, factor) => product * Number(factor.value), 1);
    const divisor = Number.isInteger(coefficient) && Number.isInteger(denominatorFactor)
      ? greatestCommonInteger([coefficient, denominatorFactor])
      : 1;
    if (divisor <= 1 || !otherFactors.length) return null;
    const reducedCoefficient = coefficient / divisor;
    const parts = otherFactors.map((factor) => derivativeFactorTex(factor));
    if (reducedCoefficient === -1) parts[0] = `-${parts[0]}`;
    else if (reducedCoefficient !== 1) parts.unshift(texNumber(reducedCoefficient, false));
    return { numeratorTex: parts.join("\\,"), denominatorFactor: denominatorFactor / divisor, reduced: true };
  }

  function reducedPolynomialNumerator(node, denominatorFactor) {
    if (containsSymbolicConstant(node)) {
      return reducedSymbolicNumerator(node, denominatorFactor)
        || { numeratorTex: toTex(node), denominatorFactor, reduced: false };
    }
    const coefficients = polynomialCoefficients(node);
    if (!coefficients || !Number.isInteger(denominatorFactor)) {
      return { numeratorTex: toTex(node), denominatorFactor, reduced: false };
    }
    const divisor = greatestCommonInteger([...coefficients, denominatorFactor]);
    if (divisor <= 1) return { numeratorTex: polynomialToTex(coefficients), denominatorFactor, reduced: false };
    return {
      numeratorTex: polynomialToTex(coefficients.map((coefficient) => coefficient / divisor)),
      denominatorFactor: denominatorFactor / divisor,
      reduced: true,
    };
  }

  function groupedFactorTex(node, hasLeadingFactor) {
    const current = unwrapParentheses(node);
    const tex = cleanDerivativeTex(current);
    if (hasLeadingFactor && current.isOperatorNode && ["+", "-"].includes(current.op)) {
      return `\\left(${tex}\\right)`;
    }
    return tex;
  }

  function cleanDerivativeTex(node) {
    const polynomial = containsSymbolicConstant(node) ? null : polynomialCoefficients(node);
    return polynomial ? polynomialToTex(polynomial) : toTex(node);
  }

  function denominatorProductTex(numericFactor, factors) {
    const parts = [];
    if (numericFactor !== 1) parts.push(String(numericFactor));
    parts.push(...factors.filter(Boolean));
    return parts.join("\\,");
  }

  function simpleExponentialData(node) {
    const current = unwrapParentheses(node);
    if (current.isOperatorNode && current.op === "^" && isExponentialPower(current) && isVariableX(current.args[1])) {
      const base = unwrapParentheses(current.args[0]);
      const baseTex = toTex(base);
      const powerTex = powerBaseTex(base);
      const isNatural = base.isSymbolNode && base.name === "e";
      return {
        tex: toTex(current),
        squareTex: isNatural ? "e^{2x}" : `${powerTex}^{2x}`,
        derivativeConstantTex: isNatural ? "" : `\\ln\\left(${baseTex}\\right)`,
      };
    }
    if (nodeFunctionName(current) === "exp" && isVariableX(current.args[0])) {
      return { tex: toTex(current), squareTex: "e^{2x}", derivativeConstantTex: "" };
    }
    return null;
  }

  function logRadicalSimplification(node) {
    const current = unwrapParentheses(node);
    if (nodeFunctionName(current) !== "log") return null;
    const radicalNode = unwrapParentheses(current.args[0]);
    const radical = radicalParts(radicalNode);
    if (!radical) return null;
    const innerDerivative = derivativeNode(radical.radicand);
    if (!innerDerivative) return null;
    const index = radical.index;
    const rootTex = toTex(radicalNode);
    const baseLogTex = current.args.length > 1 ? `\\ln\\left(${toTex(current.args[1])}\\right)` : "";
    const derivativeFraction = flatFractionParts(innerDerivative);
    const derivativeNumerator = derivativeFraction ? derivativeFraction.numerator : innerDerivative;
    const derivativeDenominatorTex = derivativeFraction
      ? groupedFactorTex(derivativeFraction.denominator, true)
      : "";
    const numeratorTex = cleanDerivativeTex(derivativeNumerator);
    const rootDenominator = denominatorProductTex(index, [baseLogTex, derivativeDenominatorTex, `\\left(${rootTex}\\right)^{${index}}`]);
    const radicandTex = groupedFactorTex(radical.radicand, true);
    const exactDenominator = denominatorProductTex(index, [baseLogTex, derivativeDenominatorTex, radicandTex]);
    const reduced = reducedPolynomialNumerator(derivativeNumerator, index);
    const reducedRadicandTex = groupedFactorTex(
      radical.radicand,
      Boolean(reduced.denominatorFactor !== 1 || baseLogTex || derivativeDenominatorTex),
    );
    const reducedDenominator = denominatorProductTex(reduced.denominatorFactor, [baseLogTex, derivativeDenominatorTex, reducedRadicandTex]);
    const steps = [
      derivativeStudyStep(
        "Multipliquem les fraccions",
        "Agrupem el numerador i sumem els exponents de la mateixa arrel en el denominador.",
        `f'(x)=\\frac{${numeratorTex}}{${rootDenominator}}`,
      ),
      derivativeStudyStep(
        "Eliminem la potència de l’arrel",
        `Utilitzem la identitat exacta \\(\\left(\\sqrt[n]{u}\\right)^n=u\\).`,
        `f'(x)=\\frac{${numeratorTex}}{${exactDenominator}}`,
      ),
    ];
    if (reduced.reduced) {
      steps.push(derivativeStudyStep(
        "Simplifiquem el factor numèric comú",
        "Dividim el numerador i el factor numèric del denominador pel mateix nombre.",
        `f'(x)=\\frac{${reduced.numeratorTex}}{${reducedDenominator}}`,
      ));
    }
    return { steps, finalTex: reduced.reduced ? `\\frac{${reduced.numeratorTex}}{${reducedDenominator}}` : `\\frac{${numeratorTex}}{${exactDenominator}}` };
  }

  function directRadicalSimplification(node) {
    const current = unwrapParentheses(node);
    const radical = radicalParts(current);
    if (!radical) return null;
    const innerDerivative = derivativeNode(radical.radicand);
    if (!innerDerivative) return null;
    const index = radical.index;
    const rootTex = toTex(current);
    const powerTex = index === 2 ? rootTex : `\\left(${rootTex}\\right)^{${index - 1}}`;
    const derivativeFraction = flatFractionParts(innerDerivative);
    const derivativeNumerator = derivativeFraction ? derivativeFraction.numerator : innerDerivative;
    const derivativeDenominatorTex = derivativeFraction
      ? groupedFactorTex(derivativeFraction.denominator, true)
      : "";
    const numeratorTex = cleanDerivativeTex(derivativeNumerator);
    const firstDenominator = denominatorProductTex(index, [derivativeDenominatorTex, powerTex]);
    const reduced = reducedPolynomialNumerator(derivativeNumerator, index);
    const reducedDenominator = denominatorProductTex(reduced.denominatorFactor, [derivativeDenominatorTex, powerTex]);
    const steps = [derivativeStudyStep(
      "Multipliquem els factors",
      derivativeFraction
        ? "Multipliquem les fraccions: agrupem els numeradors i els denominadors en una sola fracció."
        : "Col·loquem la derivada de la funció interior al numerador de la fracció.",
      `f'(x)=\\frac{${numeratorTex}}{${firstDenominator}}`,
    )];
    if (reduced.reduced) {
      steps.push(derivativeStudyStep(
        "Simplifiquem el factor numèric comú",
        "Dividim el numerador i el factor numèric del denominador pel mateix nombre.",
        `f'(x)=\\frac{${reduced.numeratorTex}}{${reducedDenominator}}`,
      ));
    }
    return { steps, finalTex: reduced.reduced ? `\\frac{${reduced.numeratorTex}}{${reducedDenominator}}` : `\\frac{${numeratorTex}}{${firstDenominator}}` };
  }

  function logarithmSimplification(node) {
    const current = unwrapParentheses(node);
    if (nodeFunctionName(current) !== "log" || isVariableX(current.args[0])) return null;
    if (radicalParts(unwrapParentheses(current.args[0]))) return null;
    const inner = current.args[0];
    const innerDerivative = derivativeNode(inner);
    if (!innerDerivative) return null;
    const baseLogTex = current.args.length > 1 ? `\\ln\\left(${toTex(current.args[1])}\\right)` : "";
    const derivativeFraction = flatFractionParts(innerDerivative);
    if (!derivativeFraction && !isDirectPolynomialSyntax(inner)) return null;
    // Un monomi com 2x o x^3 permet simplificar: se n'ocupa la simplificació general.
    const innerPolynomial = derivativeFraction ? null : polynomialCoefficients(inner);
    if (innerPolynomial && innerPolynomial.filter((coefficient) => Math.abs(coefficient) > EPS).length === 1) return null;
    const derivativeNumerator = derivativeFraction ? derivativeFraction.numerator : innerDerivative;
    const derivativeDenominatorTex = derivativeFraction
      ? groupedFactorTex(derivativeFraction.denominator, true)
      : "";
    const denominator = denominatorProductTex(1, [
      baseLogTex,
      derivativeDenominatorTex,
      groupedFactorTex(inner, Boolean(baseLogTex || derivativeDenominatorTex)),
    ]);
    const finalTex = `\\frac{${cleanDerivativeTex(derivativeNumerator)}}{${denominator}}`;
    return {
      steps: [derivativeStudyStep(
        "Multipliquem les fraccions",
        derivativeFraction
          ? "Agrupem els numeradors i els denominadors en una sola fracció; l’argument del logaritme també queda al denominador."
          : "La derivada de la funció interior queda al numerador i l’argument del logaritme queda al denominador.",
        `f'(x)=${finalTex}`,
      )],
      finalTex,
    };
  }

  function logExponentialSimplification(node) {
    const current = unwrapParentheses(node);
    if (nodeFunctionName(current) !== "log") return null;
    const exponentialNode = unwrapParentheses(current.args[0]);
    let base = null;
    let exponent = null;
    if (exponentialNode.isOperatorNode && exponentialNode.op === "^" && isExponentialPower(exponentialNode)) {
      base = unwrapParentheses(exponentialNode.args[0]);
      exponent = exponentialNode.args[1];
    } else if (nodeFunctionName(exponentialNode) === "exp") {
      exponent = exponentialNode.args[0];
    } else {
      return null;
    }
    const isNatural = !base || (base.isSymbolNode && base.name === "e");
    const exponentialTex = toTex(exponentialNode);
    const exponentDerivative = isVariableX(exponent) ? null : derivativeNode(exponent);
    if (!isVariableX(exponent) && !exponentDerivative) return null;
    const exponentDerivativeTex = exponentDerivative ? cleanDerivativeTex(exponentDerivative) : "";
    const numeratorFactors = [
      isNatural ? "" : `\\ln\\left(${toTex(base)}\\right)`,
      exponentialTex,
      derivativeFactorResultTex(exponentDerivativeTex, false),
    ];
    const logBaseTex = current.args.length > 1 ? `\\ln\\left(${toTex(current.args[1])}\\right)` : "";
    const denominatorFactors = [logBaseTex, exponentialTex];
    const constantNumerator = isNatural ? "" : `\\ln\\left(${toTex(base)}\\right)`;
    const constantTex = logBaseTex
      ? `\\frac{${constantNumerator || "1"}}{${logBaseTex}}`
      : constantNumerator;
    let finalTex = exponentDerivativeTex || "1";
    if (constantTex) {
      finalTex = exponentDerivativeTex
        ? derivativeProductTex([constantTex, derivativeFactorResultTex(exponentDerivativeTex, false)])
        : constantTex;
    }
    return {
      steps: [
        derivativeStudyStep(
          "Multipliquem les fraccions",
          "Agrupem tots els factors en una sola fracció.",
          `f'(x)=\\frac{${derivativeProductTex(numeratorFactors)}}{${derivativeProductTex(denominatorFactors)}}`,
        ),
        derivativeStudyStep(
          "Simplifiquem la potència",
          `La potència \\(${exponentialTex}\\) apareix al numerador i al denominador, i la podem simplificar.`,
          `f'(x)=${finalTex}`,
        ),
      ],
      finalTex,
    };
  }

  function exponentialProductSimplification(node) {
    const current = unwrapParentheses(node);
    if (!current.isOperatorNode || current.op !== "*") return null;
    const leftExponential = simpleExponentialData(current.args[0]);
    const rightExponential = simpleExponentialData(current.args[1]);
    const exponential = leftExponential || rightExponential;
    if (!exponential) return null;
    const other = leftExponential ? current.args[1] : current.args[0];
    const otherDerivative = derivativeNode(other);
    if (!otherDerivative) return null;
    const firstTerm = derivativeProductTex([cleanDerivativeTex(otherDerivative), exponential.tex]);
    const secondTerm = derivativeProductTex([exponential.derivativeConstantTex, derivativeFactorTex(other), exponential.tex]);
    const finalTex = `${firstTerm}+${secondTerm}`;
    return {
      steps: [derivativeStudyStep(
        "Ordenem els factors",
        "Col·loquem les constants al davant de cada terme, tal com es fa als apunts.",
        `f'(x)=${finalTex}`,
      )],
      finalTex,
    };
  }

  function exponentialQuotientSimplification(node) {
    const current = unwrapParentheses(node);
    if (!current.isOperatorNode || current.op !== "/") return null;
    const exponential = simpleExponentialData(current.args[1]);
    if (!exponential) return null;
    const numerator = current.args[0];
    const numeratorDerivative = derivativeNode(numerator);
    if (!numeratorDerivative) return null;
    const numeratorTex = derivativeFactorTex(numerator);
    const numeratorDerivativeTex = derivativeFactorTex(numeratorDerivative);
    const firstProduct = derivativeProductTex([numeratorDerivativeTex, exponential.tex]);
    const secondProduct = derivativeProductTex([exponential.derivativeConstantTex, numeratorTex, exponential.tex]);
    const firstFraction = `\\frac{${firstProduct}}{${exponential.squareTex}}`;
    const secondFractionNumerator = derivativeProductTex([exponential.derivativeConstantTex, numeratorTex, exponential.tex]);
    const secondFraction = `\\frac{${secondFractionNumerator}}{${exponential.squareTex}}`;
    const reducedFirst = `\\frac{${cleanDerivativeTex(numeratorDerivative)}}{${exponential.tex}}`;
    const reducedSecondNumerator = derivativeProductTex([exponential.derivativeConstantTex, derivativeFactorTex(numerator)]);
    const reducedSecond = `\\frac{${reducedSecondNumerator}}{${exponential.tex}}`;
    const orderedTex = `\\frac{${firstProduct}-${secondProduct}}{${exponential.squareTex}}`;
    const splitTex = `${firstFraction}-${secondFraction}`;
    const finalTex = `${reducedFirst}-${reducedSecond}`;
    return {
      steps: [
        derivativeStudyStep(
          "Simplifiquem la potència del denominador",
          "Ordenem les constants al davant i utilitzem la propietat de les potències amb la mateixa base.",
          `f'(x)=${orderedTex}`,
        ),
        derivativeStudyStep(
          "Separem els dos termes",
          "Dividim cadascun dels termes del numerador pel mateix denominador.",
          `f'(x)=${splitTex}`,
        ),
        derivativeStudyStep(
          "Simplifiquem els factors comuns",
          `En cada fracció simplifiquem una potència: \\(a^x/a^{2x}=1/a^x\\).`,
          `f'(x)=${finalTex}`,
        ),
      ],
      finalTex,
    };
  }

  // Simplificació general: escrivim la derivada com una suma de productes de factors
  // (nombres, potències de x, polinomis i funcions), els agrupem en una sola fracció
  // i simplifiquem els factors comuns.
  function gsRat(numerator, denominator) {
    let n = numerator;
    let d = denominator === undefined ? 1 : denominator;
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return { n: 0, d: 1 };
    const divisor = greatestCommonInteger([n, d]);
    return { n: n / divisor, d: d / divisor };
  }

  function gsRatAdd(a, b) {
    return gsRat(a.n * b.d + b.n * a.d, a.d * b.d);
  }

  function gsRatMul(a, b) {
    return gsRat(a.n * b.n, a.d * b.d);
  }

  function gsIntegerPower(value, exponent) {
    const power = Math.pow(Math.abs(value), Math.abs(exponent));
    const sign = value < 0 && Math.abs(exponent) % 2 === 1 ? -1 : 1;
    return exponent >= 0 ? gsRat(sign * power, 1) : gsRat(sign, power);
  }

  function gsPrettyNode(node) {
    const negativePower = (current) => {
      const unwrapped = unwrapParentheses(current);
      if (!unwrapped || !unwrapped.isOperatorNode || unwrapped.op !== "^" || isExponentialPower(unwrapped)) return null;
      const exponent = constantInteger(unwrapped.args[1]);
      if (exponent === null || exponent >= 0) return null;
      return exponent === -1
        ? unwrapped.args[0]
        : new math.OperatorNode("^", "pow", [unwrapped.args[0], new math.ConstantNode(-exponent)]);
    };
    return node.transform(function (child) {
      if (child.isOperatorNode && child.op === "*" && child.args.length === 2) {
        const denominator = negativePower(child.args[1]);
        if (denominator) {
          const numerator = constantInteger(child.args[0]) === 1 ? new math.ConstantNode(1) : gsPrettyNode(child.args[0]);
          return new math.OperatorNode("/", "divide", [numerator, gsPrettyNode(denominator)]);
        }
      }
      const denominator = negativePower(child);
      if (denominator) return new math.OperatorNode("/", "divide", [new math.ConstantNode(1), gsPrettyNode(denominator)]);
      return child;
    });
  }

  function gsEntry(key, tex, exp, options) {
    return { key, tex, exp, order: 4, ...(options || {}) };
  }

  function gsPolynomialEntries(entries, coefficients, exp) {
    const nonZero = coefficients
      .map((coefficient, degree) => ({ coefficient, degree }))
      .filter((term) => Math.abs(term.coefficient) > EPS);
    if (!nonZero.length) return false;
    const integerCoefficients = nonZero.every((term) => Number.isInteger(term.coefficient));
    if (nonZero.length === 1) {
      const { coefficient, degree } = nonZero[0];
      if (!integerCoefficients) return false;
      if (coefficient !== 1) {
        if (exp.d !== 1) return false;
        entries.push({ numeric: coefficient, exp: exp.n });
      }
      if (degree > 0) entries.push(gsEntry("x", "x", gsRatMul(exp, gsRat(degree)), { order: 2, isX: true }));
      return true;
    }
    let reduced = coefficients;
    if (integerCoefficients && exp.d === 1) {
      const leading = nonZero[nonZero.length - 1].coefficient;
      const content = greatestCommonInteger(nonZero.map((term) => term.coefficient)) * (leading < 0 ? -1 : 1);
      if (content !== 1) {
        entries.push({ numeric: content, exp: exp.n });
        reduced = coefficients.map((coefficient) => coefficient / content);
      }
    }
    const trimmed = trimPolynomial(reduced);
    entries.push(gsEntry(`poly:${trimmed.join(",")}`, polynomialToTex(trimmed), exp, { order: 3, isSum: true }));
    return true;
  }

  function gsAddBase(entries, node, exp) {
    const current = unwrapParentheses(node);
    if (!current || exp.n === 0) return true;
    const integer = constantInteger(current);
    if (integer !== null) {
      if (integer === 1) return true;
      if (integer === 0 || exp.d !== 1) return false;
      entries.push({ numeric: integer, exp: exp.n });
      return true;
    }
    if (isVariableX(current)) {
      entries.push(gsEntry("x", "x", exp, { order: 2, isX: true }));
      return true;
    }
    if (current.isOperatorNode) {
      if (current.isUnary()) {
        if (current.op !== "-") return gsAddBase(entries, current.args[0], exp);
        if (exp.d !== 1) return false;
        if (Math.abs(exp.n) % 2 === 1) entries.push({ numeric: -1, exp: 1 });
        return gsAddBase(entries, current.args[0], exp);
      }
      if (current.op === "*") {
        return gsAddBase(entries, current.args[0], exp) && gsAddBase(entries, current.args[1], exp);
      }
      if (current.op === "/") {
        return gsAddBase(entries, current.args[0], exp) && gsAddBase(entries, current.args[1], gsRat(-exp.n, exp.d));
      }
      if (current.op === "^" && !isExponentialPower(current)) {
        const exponent = constantRationalData(current.args[1]);
        if (exponent) return gsAddBase(entries, current.args[0], gsRatMul(exp, gsRat(exponent.numerator, exponent.denominator)));
      }
    }
    const radical = radicalParts(current);
    if (radical) {
      const inner = [];
      if (gsAddBase(inner, radical.radicand, gsRat(1, radical.index)) && inner.length && inner.every((entry) => entry.isX)) {
        inner.forEach((entry) => entries.push({ ...entry, exp: gsRatMul(entry.exp, exp) }));
        return true;
      }
      entries.push(gsEntry(current.toString(), toTex(gsPrettyNode(current)), exp, { radical }));
      return true;
    }
    if (current.isOperatorNode && ["+", "-"].includes(current.op)) {
      const polynomial = containsSymbolicConstant(current) ? null : polynomialCoefficients(current);
      if (polynomial) return gsPolynomialEntries(entries, polynomial, exp);
      entries.push(gsEntry(current.toString(), toTex(gsPrettyNode(current)), exp, { isSum: true }));
      return true;
    }
    entries.push(gsEntry(current.toString(), toTex(gsPrettyNode(current)), exp, { order: dependsOnX(current) ? 4 : 1 }));
    return true;
  }

  function gsTermWith(term, node, exp) {
    const entries = term.entries.slice();
    return gsAddBase(entries, node, exp) ? { entries } : null;
  }

  function gsMapTerms(terms, mapper) {
    if (!terms) return null;
    const result = terms.map(mapper);
    return result.every(Boolean) ? result : null;
  }

  function gsDerivative(node) {
    const current = unwrapParentheses(node);
    if (!current || !dependsOnX(current)) return null;
    if (isVariableX(current)) return [{ entries: [] }];
    const one = gsRat(1);
    if (isDirectPolynomialSyntax(current) && !containsSymbolicConstant(current)) {
      const polynomial = polynomialCoefficients(current);
      if (!polynomial) return null;
      const entries = [];
      return gsPolynomialEntries(entries, trimPolynomial(derivativePolynomial(polynomial)), one) ? [{ entries }] : null;
    }
    const innerTerms = (inner) => (isVariableX(inner) ? [{ entries: [] }] : gsDerivative(inner));
    if (current.isOperatorNode) {
      if (current.isUnary()) {
        const terms = gsDerivative(current.args[0]);
        if (current.op !== "-") return terms;
        return gsMapTerms(terms, (term) => ({ entries: [...term.entries, { numeric: -1, exp: 1 }] }));
      }
      const [left, right] = current.args;
      const leftDepends = dependsOnX(left);
      const rightDepends = dependsOnX(right);
      if (current.op === "+" || current.op === "-") {
        const leftTerms = leftDepends ? gsDerivative(left) : [];
        let rightTerms = rightDepends ? gsDerivative(right) : [];
        if (!leftTerms || !rightTerms) return null;
        if (current.op === "-") rightTerms = rightTerms.map((term) => ({ entries: [...term.entries, { numeric: -1, exp: 1 }] }));
        return [...leftTerms, ...rightTerms];
      }
      if (current.op === "*") {
        if (!leftDepends || !rightDepends) {
          const constant = leftDepends ? right : left;
          const variable = leftDepends ? left : right;
          return gsMapTerms(gsDerivative(variable), (term) => gsTermWith(term, constant, one));
        }
        const first = gsMapTerms(gsDerivative(left), (term) => gsTermWith(term, right, one));
        const second = gsMapTerms(gsDerivative(right), (term) => gsTermWith(term, left, one));
        return first && second ? [...first, ...second] : null;
      }
      if (current.op === "/") {
        if (!rightDepends) return gsMapTerms(gsDerivative(left), (term) => gsTermWith(term, right, gsRat(-1)));
        if (!leftDepends) {
          return gsMapTerms(gsDerivative(right), (term) => {
            const withConstant = gsTermWith({ entries: [...term.entries, { numeric: -1, exp: 1 }] }, left, one);
            return withConstant ? gsTermWith(withConstant, right, gsRat(-2)) : null;
          });
        }
        return null;
      }
      if (current.op === "^") {
        if (isExponentialPower(current)) {
          const base = unwrapParentheses(left);
          const isNatural = base.isSymbolNode && base.name === "e";
          return gsMapTerms(innerTerms(right), (term) => {
            const entries = term.entries.slice();
            if (!isNatural) entries.push(gsEntry(`ln:${base.toString()}`, `\\ln\\left(${toTex(base)}\\right)`, one, { order: 1 }));
            entries.push(gsEntry(current.toString(), toTex(gsPrettyNode(current)), one));
            return { entries };
          });
        }
        const exponent = constantRationalData(right);
        if (!exponent || exponent.numerator === 0) return null;
        return gsMapTerms(innerTerms(left), (term) => {
          const entries = [...term.entries, { numeric: exponent.numerator, exp: 1 }];
          if (exponent.denominator !== 1) entries.push({ numeric: exponent.denominator, exp: -1 });
          return gsAddBase(entries, left, gsRat(exponent.numerator - exponent.denominator, exponent.denominator))
            ? { entries }
            : null;
        });
      }
      return null;
    }
    const functionName = nodeFunctionName(current);
    if (!functionName || !current.args || !current.args.length) return null;
    const radical = radicalParts(current);
    if (radical) {
      return gsMapTerms(innerTerms(radical.radicand), (term) => {
        const entries = [...term.entries, { numeric: radical.index, exp: -1 }];
        return gsAddBase(entries, current, gsRat(1 - radical.index)) ? { entries } : null;
      });
    }
    if (functionName === "log") {
      const inner = current.args[0];
      return gsMapTerms(innerTerms(inner), (term) => {
        const entries = term.entries.slice();
        if (current.args.length > 1) {
          const base = current.args[1];
          entries.push(gsEntry(`ln:${base.toString()}`, `\\ln\\left(${toTex(base)}\\right)`, gsRat(-1), { order: 1 }));
        }
        return gsAddBase(entries, inner, gsRat(-1)) ? { entries } : null;
      });
    }
    if (functionName === "exp") {
      return gsMapTerms(innerTerms(current.args[0]), (term) => ({
        entries: [...term.entries, gsEntry(current.toString(), toTex(gsPrettyNode(current)), one)],
      }));
    }
    return null;
  }

  function gsMergeTerm(term) {
    let coefficient = gsRat(1);
    const merged = new Map();
    const add = (entry) => {
      if (entry.numeric !== undefined) {
        coefficient = gsRatMul(coefficient, gsIntegerPower(entry.numeric, entry.exp));
        return;
      }
      const existing = merged.get(entry.key);
      if (existing) existing.exp = gsRatAdd(existing.exp, entry.exp);
      else merged.set(entry.key, { ...entry });
    };
    term.entries.forEach(add);
    // Identitat exacta: (arrel n-èsima de u)^n = u.
    for (let pass = 0; pass < 3; pass += 1) {
      let changed = false;
      for (const [key, entry] of [...merged.entries()]) {
        if (!entry.radical || entry.exp.d !== 1 || entry.exp.n === 0 || entry.exp.n % entry.radical.index !== 0) continue;
        const extra = [];
        if (!gsAddBase(extra, entry.radical.radicand, gsRat(entry.exp.n / entry.radical.index))) continue;
        merged.delete(key);
        extra.forEach(add);
        changed = true;
      }
      if (!changed) break;
    }
    return {
      coefficient,
      entries: [...merged.values()].filter((entry) => entry.exp.n !== 0),
    };
  }

  function gsPowerTex(entry, exp, alone) {
    if (exp.d !== 1) {
      if (entry.isX) {
        const radicand = exp.n === 1 ? "x" : `x^{${exp.n}}`;
        return exp.d === 2 ? `\\sqrt{${radicand}}` : `\\sqrt[${exp.d}]{${radicand}}`;
      }
      return `\\left(${entry.tex}\\right)^{\\frac{${exp.n}}{${exp.d}}}`;
    }
    if (exp.n === 1) return entry.isSum && !alone ? `\\left(${entry.tex}\\right)` : entry.tex;
    return `${entry.isX ? "x" : `\\left(${entry.tex}\\right)`}^{${exp.n}}`;
  }

  function gsSideTex(number, entries) {
    const parts = [];
    if (number !== 1) parts.push(String(number));
    const sorted = entries
      .map((entry, index) => ({ entry, index }))
      .sort((a, b) => a.entry.order - b.entry.order || a.index - b.index)
      .map((item) => item.entry);
    const alone = parts.length + sorted.length === 1;
    sorted.forEach((entry) => parts.push(gsPowerTex(entry, entry.sideExp, alone)));
    if (!parts.length) return "1";
    return parts.reduce((tex, part, index) => {
      if (index === 0) return part;
      return /^\d+$/.test(parts[index - 1]) ? `${tex}${part}` : `${tex}\\,${part}`;
    }, "");
  }

  function gsTermTex(sign, numeratorNumber, denominatorNumber, entries) {
    const numeratorEntries = entries.filter((entry) => entry.exp.n > 0).map((entry) => ({ ...entry, sideExp: entry.exp }));
    const denominatorEntries = entries
      .filter((entry) => entry.exp.n < 0)
      .map((entry) => ({ ...entry, sideExp: gsRat(-entry.exp.n, entry.exp.d) }));
    const numeratorTex = gsSideTex(numeratorNumber, numeratorEntries);
    const tex = denominatorNumber === 1 && !denominatorEntries.length
      ? numeratorTex
      : `\\frac{${numeratorTex}}{${gsSideTex(denominatorNumber, denominatorEntries)}}`;
    return `${sign < 0 ? "-" : ""}${tex}`;
  }

  function gsGroupedTermTex(term) {
    let sign = 1;
    let numeratorNumber = 1;
    let denominatorNumber = 1;
    const entries = [];
    term.entries.forEach((entry) => {
      if (entry.numeric === undefined) {
        entries.push(entry);
        return;
      }
      if (entry.numeric < 0 && Math.abs(entry.exp) % 2 === 1) sign = -sign;
      const power = Math.pow(Math.abs(entry.numeric), Math.abs(entry.exp));
      if (entry.exp > 0) numeratorNumber *= power;
      else denominatorNumber *= power;
    });
    return gsTermTex(sign, numeratorNumber, denominatorNumber, entries);
  }

  function gsMergedTermTex(term) {
    const { coefficient, entries } = term;
    return gsTermTex(coefficient.n < 0 ? -1 : 1, Math.abs(coefficient.n), coefficient.d, entries);
  }

  function gsSumTex(termTexs) {
    return termTexs.reduce((tex, termTex, index) => {
      if (index === 0) return termTex;
      return termTex.startsWith("-") ? `${tex}${termTex}` : `${tex}+${termTex}`;
    }, "");
  }

  function gsBracedGroup(tex, start) {
    let depth = 0;
    for (let index = start; index < tex.length; index += 1) {
      if (tex[index] === "{") depth += 1;
      else if (tex[index] === "}") {
        depth -= 1;
        if (depth === 0) return { content: tex.slice(start + 1, index), end: index + 1 };
      }
    }
    return null;
  }

  // Detecta resultats que encara no estan simplificats: una fracció dins d'una altra,
  // potències d'exponent negatiu o factors multiplicats per zero.
  function isUnsimplifiedDerivativeTex(tex) {
    if (!tex) return false;
    // També un factor numèric al final d'un terme: les constants van al davant.
    if (/\^\{-|\^\{\\frac\{-|(^|[{(+\-=])0\\,|\\,\d+(?=$|[+\-}])/.test(tex)) return true;
    for (let index = tex.indexOf("\\frac{"); index !== -1; index = tex.indexOf("\\frac{", index + 1)) {
      const numerator = gsBracedGroup(tex, index + 5);
      const denominator = numerator && gsBracedGroup(tex, numerator.end);
      if (!denominator) break;
      if (numerator.content.includes("\\frac") || denominator.content.includes("\\frac")) return true;
    }
    return false;
  }

  function genericDerivativeSimplification(node, force) {
    let terms;
    try {
      terms = gsDerivative(node);
    } catch (_error) {
      return null;
    }
    if (!terms || !terms.length) return null;
    const merged = terms.map(gsMergeTerm);
    if (merged.some((term) => term.coefficient.n === 0)) return null;
    const before = terms.reduce((total, term) => total + term.entries.length, 0);
    const after = merged.reduce(
      (total, term) => total + term.entries.length + (term.coefficient.n === 1 && term.coefficient.d === 1 ? 0 : 1),
      0,
    );
    // Només la fem servir quan realment simplifica alguna cosa.
    if (!force && after >= before) return null;
    const groupedTex = gsSumTex(terms.map(gsGroupedTermTex));
    const finalTex = gsSumTex(merged.map(gsMergedTermTex));
    const severalTerms = terms.length > 1;
    const steps = [];
    if (groupedTex !== finalTex) {
      steps.push(derivativeStudyStep(
        severalTerms ? "Agrupem els factors de cada terme" : "Agrupem els factors en una sola fracció",
        severalTerms
          ? "En cada terme escrivim les potències d’exponent negatiu com a fraccions i multipliquem els factors: els numeradors van al numerador i els denominadors, al denominador."
          : "Escrivim les potències d’exponent negatiu com a fraccions i multipliquem tots els factors: els numeradors van al numerador i els denominadors, al denominador.",
        `f'(x)=${groupedTex}`,
      ));
    }
    steps.push(derivativeStudyStep(
      groupedTex !== finalTex ? "Simplifiquem els factors comuns" : "Simplifiquem el resultat",
      "Simplifiquem els nombres i les potències de la mateixa base que apareixen al numerador i al denominador.",
      `f'(x)=${finalTex}`,
    ));
    return { steps, finalTex };
  }

  function derivativeSimplificationStudy(node, fallbackFinalTex) {
    const special = logRadicalSimplification(node)
      || directRadicalSimplification(node)
      || logExponentialSimplification(node)
      || logarithmSimplification(node)
      || exponentialQuotientSimplification(node)
      || exponentialProductSimplification(node);
    if (special && !isUnsimplifiedDerivativeTex(special.finalTex)) return special;
    const generic = genericDerivativeSimplification(
      node,
      special ? true : isUnsimplifiedDerivativeTex(fallbackFinalTex),
    );
    if (generic) return generic;
    if (special) return special;
    return { steps: [], finalTex: fallbackFinalTex };
  }

  // Simplificació final amb coeficients literals. L'expressió es reescriu com una fracció:
  // el numerador és una suma de monomis (coeficient racional per potències de x, de les lletres
  // i de funcions com e^{kx} o \sqrt{...}) i el denominador, una llista de polinomis amb exponent.
  // Així es poden ajuntar termes semblants i operar el numerador sense desenvolupar el denominador.
  function hasParameters(node) {
    return containsNode(node, (child) => child.isSymbolNode && isParameterName(child.name));
  }

  function parameterRational(value) {
    if (Number.isInteger(value)) return gsRat(value, 1);
    for (let denominator = 2; denominator <= 1000; denominator += 1) {
      const numerator = Math.round(value * denominator);
      if (Math.abs(numerator / denominator - value) < 1e-10) return gsRat(numerator, denominator);
    }
    throw new Error("Coeficient no racional");
  }

  function createParameterAlgebra() {
    const atoms = new Map();

    function atom(key, tex, kind) {
      if (!atoms.has(key)) atoms.set(key, { key, tex, kind });
      return key;
    }

    const monomialKey = (factors) => Array.from(factors.entries())
      .filter(([, exponent]) => exponent !== 0)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([key, exponent]) => `${key}^${exponent}`)
      .join("*");

    function poly(terms) {
      const result = new Map();
      terms.forEach((term) => {
        const factors = new Map(Array.from(term.factors.entries()).filter(([, exponent]) => exponent !== 0));
        const key = monomialKey(factors);
        const previous = result.get(key);
        const coefficient = previous ? gsRatAdd(previous.coefficient, term.coefficient) : term.coefficient;
        if (coefficient.n === 0) result.delete(key);
        else result.set(key, { coefficient, factors });
      });
      return result;
    }

    const constantPoly = (rational) => poly([{ coefficient: rational, factors: new Map() }]);
    const atomPoly = (key) => poly([{ coefficient: gsRat(1, 1), factors: new Map([[key, 1]]) }]);
    const polyTerms = (p) => Array.from(p.values());
    const polyAdd = (p, q, sign) => poly([
      ...polyTerms(p),
      ...polyTerms(q).map((term) => ({ ...term, coefficient: gsRatMul(term.coefficient, gsRat(sign || 1, 1)) })),
    ]);

    function polyMul(p, q) {
      const terms = [];
      polyTerms(p).forEach((left) => polyTerms(q).forEach((right) => {
        const factors = new Map(left.factors);
        right.factors.forEach((exponent, key) => factors.set(key, (factors.get(key) || 0) + exponent));
        terms.push({ coefficient: gsRatMul(left.coefficient, right.coefficient), factors });
      }));
      return poly(terms);
    }

    const polyKey = (p) => Array.from(p.entries())
      .map(([key, term]) => `${term.coefficient.n}/${term.coefficient.d}:${key}`)
      .sort()
      .join("+");

    // Fracció: numerador `num` i denominador com a factors { key, poly, power }.
    // `asFactor` recorda una potència sense desenvolupar, per si acaba al denominador.
    const fraction = (num, den, asFactor) => ({ num, den: den || [], asFactor: asFactor || null });

    function denominatorProduct(factors) {
      return factors.reduce((product, factor) => {
        let result = product;
        for (let index = 0; index < factor.power; index += 1) result = polyMul(result, factor.poly);
        return result;
      }, constantPoly(gsRat(1, 1)));
    }

    function mergeDenominators(first, second) {
      const merged = new Map();
      [...first, ...second].forEach((factor) => {
        const previous = merged.get(factor.key);
        merged.set(factor.key, previous ? { ...previous, power: previous.power + factor.power } : { ...factor });
      });
      return Array.from(merged.values());
    }

    function add(left, right, sign) {
      const keys = new Map();
      [...left.den, ...right.den].forEach((factor) => {
        const previous = keys.get(factor.key);
        if (!previous || previous.power < factor.power) keys.set(factor.key, factor);
      });
      const common = Array.from(keys.values());
      const missing = (den) => common.map((factor) => {
        const own = den.find((item) => item.key === factor.key);
        return { ...factor, power: factor.power - (own ? own.power : 0) };
      }).filter((factor) => factor.power > 0);
      const leftNum = polyMul(left.num, denominatorProduct(missing(left.den)));
      const rightNum = polyMul(right.num, denominatorProduct(missing(right.den)));
      return fraction(polyAdd(leftNum, rightNum, sign), common);
    }

    const multiply = (left, right) => fraction(polyMul(left.num, right.num), mergeDenominators(left.den, right.den));

    function invertMonomial(p) {
      const [term] = polyTerms(p);
      const factors = new Map(Array.from(term.factors.entries()).map(([key, exponent]) => [key, -exponent]));
      return poly([{ coefficient: gsRat(term.coefficient.d, term.coefficient.n), factors }]);
    }

    function divide(left, right) {
      const rightTerms = polyTerms(right.num);
      if (!rightTerms.length) throw new Error("Divisió per zero");
      const numerator = polyMul(left.num, denominatorProduct(right.den));
      if (right.asFactor) return fraction(numerator, mergeDenominators(left.den, [right.asFactor]));
      if (rightTerms.length === 1) return fraction(polyMul(numerator, invertMonomial(right.num)), left.den);
      return fraction(numerator, mergeDenominators(left.den, [{ key: polyKey(right.num), poly: right.num, power: 1 }]));
    }

    function power(base, exponent) {
      if (exponent === 0) return fraction(constantPoly(gsRat(1, 1)));
      if (exponent < 0) return divide(fraction(constantPoly(gsRat(1, 1))), power(base, -exponent));
      let result = base;
      for (let index = 1; index < exponent; index += 1) result = multiply(result, base);
      if (!base.den.length && polyTerms(base.num).length > 1) {
        result = { ...result, asFactor: { key: polyKey(base.num), poly: base.num, power: exponent } };
      }
      return result;
    }

    return { atoms, atom, poly, constantPoly, atomPoly, polyTerms, polyKey, fraction, add, multiply, divide, power };
  }

  function parameterExpressionTex(rootNode) {
    const algebra = createParameterAlgebra();
    const { atoms, atom, constantPoly, atomPoly, polyTerms, fraction } = algebra;

    function opaque(key, tex, dependsOnVariable) {
      return fraction(atomPoly(atom(key, tex, dependsOnVariable ? "function" : "constant-function")));
    }

    function convert(node) {
      const current = unwrapParentheses(node);
      if (current.isConstantNode) return fraction(constantPoly(parameterRational(Number(current.value))));
      if (current.isSymbolNode) {
        if (current.name === "x") return fraction(atomPoly(atom("x", "x", "x")));
        if (current.name === "e") return fraction(atomPoly(atom("~e", "e", "constant")));
        if (current.name === "pi") return fraction(atomPoly(atom("~pi", "\\pi", "constant")));
        return fraction(atomPoly(atom(current.name, current.name, "parameter")));
      }
      if (current.isOperatorNode) {
        if (current.isUnary()) {
          const inner = convert(current.args[0]);
          return current.op === "-" ? algebra.multiply(fraction(constantPoly(gsRat(-1, 1))), inner) : inner;
        }
        const [left, right] = current.args;
        if (current.op === "+" || current.op === "-") {
          return current.args.slice(1).reduce(
            (sum, argument) => algebra.add(sum, convert(argument), current.op === "-" ? -1 : 1),
            convert(left),
          );
        }
        if (current.op === "*") return current.args.slice(1).reduce((product, argument) => algebra.multiply(product, convert(argument)), convert(left));
        if (current.op === "/") return algebra.divide(convert(left), convert(right));
        if (current.op === "^") {
          const exponent = constantInteger(right);
          if (exponent !== null && !dependsOnX(right) && !hasParameters(right)) return algebra.power(convert(left), exponent);
          const base = unwrapParentheses(left);
          // Exponent fraccionari p/q: arrel d'índex q elevada a p (x^{-1/2} és 1/\sqrt{x}).
          if (!dependsOnX(right) && !hasParameters(right) && !containsNode(right, (child) => child.isSymbolNode)) {
            const value = Number(math.evaluate(right.toString()));
            const rational = Number.isFinite(value) ? parameterRational(value) : null;
            if (rational && rational.d > 1) {
              const radicand = format(left);
              const tex = rational.d === 2 ? `\\sqrt{${radicand}}` : `\\sqrt[${rational.d}]{${radicand}}`;
              return algebra.power(opaque(`root${rational.d}(${radicand})`, tex, dependsOnX(left)), rational.n);
            }
          }
          const baseTex = base.isSymbolNode || base.isConstantNode ? format(left) : `\\left(${format(left)}\\right)`;
          const tex = `${baseTex}^{${format(right)}}`;
          return opaque(`pow(${tex})`, tex, dependsOnX(current));
        }
      }
      if (current.isFunctionNode) {
        const name = nodeFunctionName(current);
        const variable = dependsOnX(current);
        if (name === "sqrt") return opaque(`sqrt(${format(current.args[0])})`, `\\sqrt{${format(current.args[0])}}`, variable);
        if (name === "cbrt") return opaque(`root3(${format(current.args[0])})`, `\\sqrt[3]{${format(current.args[0])}}`, variable);
        if (name === "root") {
          const tex = `\\sqrt[${format(current.args[0])}]{${format(current.args[1])}}`;
          return opaque(`root(${tex})`, tex, variable);
        }
        if (name === "exp") return opaque(`pow(e^${format(current.args[0])})`, `e^{${format(current.args[0])}}`, variable);
        if (name === "abs") return opaque(`abs(${format(current.args[0])})`, `\\left|${format(current.args[0])}\\right|`, variable);
        if (name === "log") {
          const tex = current.args.length > 1
            ? `\\log_{${format(current.args[1])}}\\left(${format(current.args[0])}\\right)`
            : `\\ln\\left(${format(current.args[0])}\\right)`;
          return opaque(`log(${tex})`, tex, variable);
        }
      }
      throw new Error("Expressió no admesa per a la simplificació amb paràmetres");
    }

    // Ordre dins d'un monomi: coeficient, lletres, potència de x, funcions de x i constants com ln(a).
    const kindOrder = { constant: 0, parameter: 1, x: 2, function: 3, "constant-function": 4 };

    function factorTex(entries) {
      const sorted = entries.slice().sort(([a], [b]) => {
        const left = atoms.get(a);
        const right = atoms.get(b);
        return (kindOrder[left.kind] - kindOrder[right.kind]) || (a < b ? -1 : a > b ? 1 : 0);
      });
      let tex = "";
      sorted.forEach(([key, exponent]) => {
        const info = atoms.get(key);
        let piece = info.tex;
        if (exponent !== 1) {
          const simple = /^[A-Za-z]$|^\\pi$/.test(info.tex);
          piece = `${simple ? info.tex : `\\left(${info.tex}\\right)`}^{${exponent}}`;
        }
        const needsSpace = tex && (info.kind === "function" || info.kind === "constant-function" || /^\\/.test(piece));
        tex += needsSpace ? `\\,${piece}` : piece;
      });
      return tex;
    }

    // Grau en x, per ordenar els termes de més gran a més petit.
    const xDegree = (term) => term.factors.get("x") || 0;

    function termTex(term, first) {
      const positive = Array.from(term.factors.entries()).filter(([, exponent]) => exponent > 0);
      const negative = Array.from(term.factors.entries()).filter(([, exponent]) => exponent < 0).map(([key, exponent]) => [key, -exponent]);
      const sign = term.coefficient.n < 0 ? "-" : (first ? "" : "+");
      const numeratorValue = Math.abs(term.coefficient.n);
      const numeratorFactors = factorTex(positive);
      const denominatorFactors = factorTex(negative);
      const denominatorValue = term.coefficient.d;
      const numeratorTex = numeratorFactors
        ? `${numeratorValue === 1 ? "" : numeratorValue}${numeratorFactors}`
        : String(numeratorValue);
      if (!denominatorFactors && denominatorValue === 1) return `${sign}${numeratorTex}`;
      const denominatorTex = `${denominatorValue === 1 ? "" : denominatorValue}${denominatorFactors}`;
      return `${sign}\\frac{${numeratorTex}}{${denominatorTex}}`;
    }

    function sortedTerms(p) {
      return polyTerms(p).sort((a, b) => (xDegree(b) - xDegree(a))
        || (monomialSize(b) - monomialSize(a)));
    }

    function monomialSize(term) {
      return Array.from(term.factors.values()).reduce((total, exponent) => total + Math.abs(exponent), 0);
    }

    function sumTex(p) {
      const terms = sortedTerms(p);
      if (!terms.length) return "0";
      return terms.map((term, index) => termTex(term, index === 0)).join("");
    }

    // Traiem factor comú quan tots els termes comparteixen una funció de x, com e^{ax}.
    function factoredNumeratorTex(p) {
      const terms = sortedTerms(p);
      if (terms.length < 2) return { tex: sumTex(p), grouped: false };
      const common = new Map();
      Array.from(terms[0].factors.entries()).forEach(([key, exponent]) => {
        if (exponent <= 0) return;
        const minimum = Math.min(...terms.map((term) => Math.max(0, term.factors.get(key) || 0)));
        if (minimum > 0) common.set(key, minimum);
      });
      const hasFunction = Array.from(common.keys()).some((key) => atoms.get(key).kind === "function");
      if (!hasFunction) return { tex: sumTex(p), grouped: false };
      const rest = algebra.poly(terms.map((term) => {
        const factors = new Map(term.factors);
        common.forEach((exponent, key) => factors.set(key, factors.get(key) - exponent));
        return { coefficient: term.coefficient, factors };
      }));
      return { tex: `${factorTex(Array.from(common.entries()))}\\left(${sumTex(rest)}\\right)`, grouped: true };
    }

    function denominatorFactorTex(factor, alone) {
      const tex = sumTex(factor.poly);
      if (factor.power === 1) return alone ? tex : `\\left(${tex}\\right)`;
      return `\\left(${tex}\\right)^{${factor.power}}`;
    }

    // Si tots els termes tenen una mateixa funció de x al denominador (per exemple e^{x/a}),
    // els escrivim en una sola fracció amb el denominador comú.
    function commonDenominatorTex(p) {
      const terms = sortedTerms(p);
      if (terms.length < 2) return null;
      const sharedFunction = Array.from(terms[0].factors.entries()).some(([key, exponent]) => exponent < 0
        && atoms.get(key).kind === "function"
        && terms.every((term) => (term.factors.get(key) || 0) < 0));
      if (!sharedFunction) return null;
      const denominator = new Map();
      let denominatorValue = 1;
      terms.forEach((term) => {
        term.factors.forEach((exponent, key) => {
          if (exponent < 0) denominator.set(key, Math.max(denominator.get(key) || 0, -exponent));
        });
        denominatorValue = denominatorValue * term.coefficient.d / greatestCommonInteger([denominatorValue, term.coefficient.d]);
      });
      const numerator = algebra.poly(terms.map((term) => {
        const factors = new Map(term.factors);
        denominator.forEach((exponent, key) => factors.set(key, (factors.get(key) || 0) + exponent));
        return { coefficient: gsRatMul(term.coefficient, gsRat(denominatorValue, 1)), factors };
      }));
      const denominatorTex = `${denominatorValue === 1 ? "" : denominatorValue}${factorTex(Array.from(denominator.entries()))}`;
      return `\\frac{${sumTex(numerator)}}{${denominatorTex}}`;
    }

    function format(node) {
      const value = convert(node);
      if (!value.den.length) return commonDenominatorTex(value.num) || factoredNumeratorTex(value.num).tex;
      const alone = value.den.length === 1;
      const denominator = value.den.map((factor) => denominatorFactorTex(factor, alone)).join("\\,");
      return `\\frac{${sumTex(value.num)}}{${denominator}}`;
    }

    return format(rootNode);
  }

  function parameterSimplificationStudy(node, fallbackFinalTex) {
    try {
      const derivative = derivativeNode(node);
      if (!derivative) throw new Error("Sense derivada");
      const finalTex = parameterExpressionTex(derivative);
      return {
        steps: [derivativeStudyStep(
          "Simplifiquem el resultat",
          "Les lletres són constants. Fem les operacions, ajuntem els termes semblants i escrivim cada terme amb el coeficient al davant.",
          `f'(x)=${finalTex}`,
        )],
        finalTex,
      };
    } catch (_error) {
      return derivativeSimplificationStudy(node, fallbackFinalTex);
    }
  }

  function detailedDerivativeStudy(node, fallbackFinalTex) {
    const polynomial = polynomialCoefficients(node);
    const steps = [derivativeMethodStudyStep(node)];
    if (polynomial && isDirectPolynomialSyntax(node)) {
      const calculation = polynomialDerivativeCalculationTex(polynomial);
      const finalTex = polynomialToTex(derivativePolynomial(polynomial));
      steps.push(derivativeStudyStep(
        "Derivem terme a terme",
        "Apliquem la regla de la potència a cada terme; el terme independent deriva a zero.",
        `f'(x)=${calculation}`,
        "Derivació terme a terme",
      ));
      if (calculation !== finalTex) {
        steps.push(derivativeStudyStep(
          "Fem les multiplicacions",
          "Calculem els coeficients i escrivim el resultat final ordenat.",
          `f'(x)=${finalTex}`,
          "Simplificació algebraica",
        ));
      }
      return { steps, finalTex };
    }

    // Apliquem les regles d'una en una: cada composició (o operació) que queda indicada
    // s'identifica i es deriva en passos propis, abans de passar a la següent.
    const root = unwrapParentheses(node);
    const expanded = new Set([root]);
    const isImmediate = (pendingNode) => !derivativeExpansion(pendingNode, 0, new Set([pendingNode])).hasPrime;
    const isChain = (current) => {
      const composition = compositionOuterData(current);
      return Boolean(composition && !isVariableX(composition.inner));
    };
    let currentExpansion = derivativeExpansion(node, 0, expanded);
    steps.push(derivativeStudyStep(
      isChain(root) ? "Apliquem la regla de la cadena" : "Apliquem la regla a la funció",
      isChain(root)
        ? "Derivem la funció exterior sense canviar la interior i multipliquem per la derivada de la funció interior, que de moment deixem indicada."
        : "Escrivim la regla amb les funcions concretes i mantenim indicades les derivades que encara hem de calcular.",
      `f'(x)=${currentExpansion.tex}`,
      immediateDerivativeRules(root).join(" + "),
    ));
    for (let guard = 0; currentExpansion.hasPrime && guard < 40; guard += 1) {
      const pending = currentExpansion.pending;
      let batch;
      if (isImmediate(pending[0])) {
        batch = [];
        for (const pendingNode of pending) {
          if (!isImmediate(pendingNode)) break;
          if (!batch.includes(pendingNode)) batch.push(pendingNode);
        }
      } else {
        batch = [pending[0]];
        steps.push(derivativeMethodStudyStep(pending[0], { nested: true }));
      }
      batch.forEach((pendingNode) => expanded.add(pendingNode));
      const nextExpansion = derivativeExpansion(node, 0, expanded);
      let title;
      let explanation;
      if (!isImmediate(batch[0]) && isChain(batch[0])) {
        const localTex = derivativeExpansion(batch[0], 0, new Set([batch[0]])).tex;
        title = "Apliquem la regla de la cadena";
        explanation = `Derivem la funció exterior sense canviar la interior i multipliquem per la derivada de la interior, que deixem indicada: \\(h'(x)=${localTex}\\). Substituïm aquest resultat a l’expressió.`;
      } else if (!isImmediate(batch[0])) {
        title = "Apliquem la regla a la derivada indicada";
        explanation = "Substituïm la derivada indicada per la regla que acabem d’identificar.";
      } else if (nextExpansion.hasPrime) {
        title = "Calculem les derivades immediates";
        explanation = "Calculem les derivades que ja són elementals i deixem indicades les que encara corresponen a una funció composta.";
      } else {
        title = "Calculem les derivades indicades";
        explanation = "Substituïm les últimes derivades elementals que quedaven pendents.";
      }
      const rules = uniqueRuleLabels(batch.flatMap((pendingNode) => immediateDerivativeRules(pendingNode)));
      steps.push(derivativeStudyStep(title, explanation, `f'(x)=${nextExpansion.tex}`, rules.join(" + ")));
      currentExpansion = nextExpansion;
    }

    const simplification = allowParameters && hasParameters(node)
      ? parameterSimplificationStudy(node, fallbackFinalTex)
      : derivativeSimplificationStudy(node, fallbackFinalTex);
    steps.push(...simplification.steps);
    const lastExpression = steps.length ? steps[steps.length - 1].tex : "";
    const finalEquation = `f'(x)=${simplification.finalTex}`;
    if (!simplification.steps.length && lastExpression !== finalEquation) {
      steps.push(derivativeStudyStep(
        "Simplifiquem el resultat",
        "Agrupem els factors i fem només les simplificacions algebraiques exactes.",
        finalEquation,
      ));
    }
    return { steps, finalTex: simplification.finalTex };
  }

  function keepsSymbolicDerivativeConstants(node) {
    return containsNode(node, (current) => {
      if (nodeFunctionName(current) === "log" && current.args.length > 1) return true;
      if (!isExponentialPower(current)) return false;
      const base = unwrapParentheses(current.args[0]);
      return !(base.isSymbolNode && base.name === "e");
    });
  }

  function simplifyExactRadicalPowers(node) {
    let current = node;
    for (let pass = 0; pass < 3; pass += 1) {
      current = simplifyExactNode(current).transform(function (child) {
        const unwrapped = unwrapParentheses(child);
        if (!unwrapped || !unwrapped.isOperatorNode || unwrapped.op !== "^") return child;
        const radical = radicalParts(unwrapParentheses(unwrapped.args[0]));
        const exponent = constantInteger(unwrapped.args[1]);
        return radical && exponent === radical.index ? radical.radicand : child;
      });
    }
    return simplifyExactNode(current);
  }

  function directRadicalDerivativeTex(node) {
    const radical = radicalParts(unwrapParentheses(node));
    if (!radical) return "";
    const innerDerivative = derivativeNode(radical.radicand);
    if (!innerDerivative) return "";
    const radicalTex = toTex(unwrapParentheses(node));
    const denominator = radical.index === 2
      ? `2\\sqrt{${toTex(radical.radicand)}}`
      : `${radical.index}\\left(${radicalTex}\\right)^{${radical.index - 1}}`;
    return `\\frac{${toTex(innerDerivative)}}{${denominator}}`;
  }

  function displayedDerivativeTex(branch, steps) {
    const rationalData = rationalDerivativeData(branch);
    if (rationalData) return rationalDerivativeTex(rationalData);
    if (!branch.derivative) return "\\text{no disponible}";
    const calculationSteps = steps || derivativeCalculationSteps(branch.node);
    const current = unwrapParentheses(branch.node);
    const ruleExpansionIsFinal = current.isOperatorNode && (
      current.op === "+"
      || current.op === "-"
      || (current.op === "*" && current.args.every(dependsOnX))
    );
    if ((keepsSymbolicDerivativeConstants(branch.node) || ruleExpansionIsFinal) && calculationSteps.length) {
      return calculationSteps[calculationSteps.length - 1];
    }
    const directRadical = directRadicalDerivativeTex(current);
    if (directRadical) return directRadical;
    const simplifiedTex = toTex(simplifyExactRadicalPowers(branch.derivative));
    // Una fracció dins d'una altra no és una simplificació: conservem l'últim pas.
    if (/\\frac\{\\frac/.test(simplifiedTex) && calculationSteps.length) {
      return calculationSteps[calculationSteps.length - 1];
    }
    return simplifiedTex;
  }

  function derivativeAlignedTex(steps) {
    if (!steps.length) return "f'(x)=\\text{no disponible}";
    return `\\begin{aligned}f'(x)&=${steps[0]}${steps.slice(1).map((step) => `\\\\&=${step}`).join("")}\\end{aligned}`;
  }

  function derivativeRuleLabels(node, labels) {
    const result = labels || [];
    const add = (label) => { if (!result.includes(label)) result.push(label); };
    const current = unwrapParentheses(node);
    const polynomial = polynomialCoefficients(current);
    if (polynomial && isDirectPolynomialSyntax(current)) {
      add("Derivació terme a terme");
      return result;
    }

    if (current.isOperatorNode) {
      if (current.isUnary()) {
        derivativeRuleLabels(current.args[0], result);
        return result;
      }
      const [left, right] = current.args;
      if (current.op === "+" || current.op === "-") {
        add("Regla de la suma o la resta");
        derivativeRuleLabels(left, result);
        derivativeRuleLabels(right, result);
      } else if (current.op === "*") {
        const variableArguments = current.args.filter(dependsOnX);
        add(variableArguments.length === 2 ? "Regla del producte" : "Multiplicació per una constant");
        variableArguments.forEach((argument) => derivativeRuleLabels(argument, result));
      } else if (current.op === "/") {
        add(dependsOnX(right) ? "Regla de la divisió" : "Multiplicació per una constant");
        derivativeRuleLabels(left, result);
        if (dependsOnX(right)) derivativeRuleLabels(right, result);
      } else if (current.op === "^") {
        if (isExponentialPower(current)) {
          if (!isVariableX(right)) add("Regla de la cadena");
          add("Derivada d'una exponencial");
          if (!isVariableX(right)) derivativeRuleLabels(right, result);
        } else {
          if (!isVariableX(left)) add("Regla de la cadena");
          add("Derivada d'una potència");
          if (!isVariableX(left)) derivativeRuleLabels(left, result);
        }
      }
      return result;
    }

    const functionName = nodeFunctionName(current);
    if (functionName && current.args && current.args.length) {
      const radical = radicalParts(current);
      const inner = radical ? radical.radicand : current.args[0];
      if (!isVariableX(inner)) add("Regla de la cadena");
      if (radical) add("Derivada d'una arrel");
      else if (functionName === "log") add("Derivada d'un logaritme");
      else if (functionName === "exp") add("Derivada de l'exponencial neperiana");
      if (!isVariableX(inner)) derivativeRuleLabels(inner, result);
      return result;
    }

    add("Regla de derivació corresponent");
    return result;
  }

  function variablePowerExponent(node) {
    const current = unwrapParentheses(node);
    if (isVariableX(current)) return 1;
    if (!current.isOperatorNode || current.op !== "^") return null;
    if (!isVariableX(current.args[0])) return null;
    const exponent = constantInteger(current.args[1]);
    return exponent !== null && exponent > 0 ? exponent : null;
  }

  function reducedRational(numerator, denominator) {
    const divisor = greatestCommonInteger([numerator, denominator]);
    return { numerator: numerator / divisor, denominator: denominator / divisor };
  }

  function normalizedRational(numerator, denominator) {
    if (!denominator) return null;
    const sign = denominator < 0 ? -1 : 1;
    const divisor = greatestCommonInteger([numerator, denominator]);
    return {
      numerator: sign * numerator / divisor,
      denominator: Math.abs(denominator) / divisor,
    };
  }

  function multiplyRationals(left, right) {
    return normalizedRational(
      left.numerator * right.numerator,
      left.denominator * right.denominator,
    );
  }

  function divideRationals(left, right) {
    if (!right || right.numerator === 0) return null;
    return normalizedRational(
      left.numerator * right.denominator,
      left.denominator * right.numerator,
    );
  }

  function exactPolynomialTerms(node) {
    const terms = additiveTerms(node);
    const result = [];
    for (const term of terms) {
      const product = multiplicativeFactors(term.node);
      let coefficient = { numerator: term.sign * product.sign, denominator: 1 };
      let degree = 0;
      for (const factor of product.factors) {
        const rational = constantRationalData(factor);
        if (rational) {
          coefficient = multiplyRationals(coefficient, rational);
          continue;
        }
        const exponent = variablePowerExponent(factor);
        if (exponent !== null) {
          degree += exponent;
          continue;
        }
        return null;
      }
      result.push({ coefficient, degree });
    }
    return result;
  }

  function dividedPolynomialSource(terms, divisor) {
    const parts = [];
    terms.forEach((term) => {
      const coefficient = divideRationals(term.coefficient, divisor);
      if (!coefficient || coefficient.numerator === 0) return;
      const negative = coefficient.numerator < 0;
      const magnitude = {
        numerator: Math.abs(coefficient.numerator),
        denominator: coefficient.denominator,
      };
      const coefficientSource = magnitude.denominator === 1
        ? String(magnitude.numerator)
        : `(${magnitude.numerator}/${magnitude.denominator})`;
      const variableSource = term.degree === 0 ? "" : term.degree === 1 ? "x" : `x^${term.degree}`;
      const body = variableSource && magnitude.numerator === magnitude.denominator
        ? variableSource
        : variableSource ? `${coefficientSource}*${variableSource}` : coefficientSource;
      const sign = negative ? "-" : "+";
      parts.push(`${parts.length === 0 && sign === "+" ? "" : sign}${body}`);
    });
    return parts.join("") || "0";
  }

  function rationalPowerTex(baseTex, exponent) {
    if (exponent.numerator === exponent.denominator) return baseTex;
    return `${baseTex}^{${rationalTex(exponent)}}`;
  }

  function rationalPowerDerivativeTerm(baseTex, exponent, negative) {
    const difference = reducedRational(exponent.numerator - exponent.denominator, exponent.denominator);
    const coefficient = rationalTex(exponent);
    const power = difference.numerator === 0 ? "" : rationalPowerTex(baseTex, difference);
    return `${negative ? "-" : ""}${coefficient}${power ? `\\,${power}` : ""}`;
  }

  function evenRadicalPowerStudy(node) {
    const current = unwrapParentheses(node);
    const radical = radicalParts(current);
    if (!radical || radical.index % 2 !== 0) return null;
    const radicandExponent = variablePowerExponent(radical.radicand);
    if (radicandExponent === null || radicandExponent % 2 !== 0) return null;
    const exponent = reducedRational(radicandExponent, radical.index);
    const exponentValue = exponent.numerator / exponent.denominator;
    const rawExponent = { numerator: radicandExponent, denominator: radical.index };
    const absolutePower = rationalPowerTex("\\left|x\\right|", exponent);
    const negativePower = rationalPowerTex("(-x)", exponent);
    const positivePower = rationalPowerTex("x", exponent);
    const negativeDerivative = rationalPowerDerivativeTerm("(-x)", exponent, true);
    const positiveDerivative = rationalPowerDerivativeTerm("x", exponent, false);
    const steps = [
      derivativeStudyStep(
        "Pas previ: transformem l’arrel en una potència",
        `Com que ${formula(`x^{${radicandExponent}}\\geq0`, false)} per a tot ${formula("x\\in\\mathbb{R}", false)}, el domini és tot ${formula("\\mathbb{R}", false)}. No podem imposar ${formula("x\\geq0", false)} i necessitem el valor absolut per conservar també la branca ${formula("x<0", false)}.`,
        `\\begin{aligned}x&\\in\\mathbb{R},\\\\f(x)&=${toTex(current)}=\\left|x\\right|^{${rationalTex(rawExponent)}}=${absolutePower}\\end{aligned}`,
        "Propietats de les potències",
      ),
      derivativeStudyStep(
        "Transformem el valor absolut en una funció a trossos",
        "Escrivim una expressió sense valor absolut a cada costat de zero.",
        `f(x)=\\begin{cases}${negativePower},&x<0\\\\0,&x=0\\\\${positivePower},&x>0\\end{cases}`,
        "Transformació del valor absolut",
      ),
      derivativeStudyStep(
        "Derivem els dos trams",
        "A l’esquerra també apliquem la regla de la cadena perquè la funció interior és -x.",
        `\\begin{aligned}x<0:\\quad f'(x)&=${rationalTex(exponent)}\\,${rationalPowerTex("(-x)", reducedRational(exponent.numerator - exponent.denominator, exponent.denominator))}\\cdot(-1)=${negativeDerivative}\\\\x>0:\\quad f'(x)&=${positiveDerivative}\\end{aligned}`,
        "Derivada d’una potència + regla de la cadena",
      ),
    ];
    let zeroDerivativeTex = "\\text{no existeix}";
    if (exponentValue > 1) {
      zeroDerivativeTex = "0";
      steps.push(derivativeStudyStep(
        "Estudiem la derivada en x=0",
        "Com que l’exponent és més gran que 1, el quocient incremental tendeix a zero pels dos costats.",
        `f'(0)=\\lim_{h\\to0}\\frac{|h|^{${rationalTex(exponent)}}}{h}=0`,
        "Definició de derivada en un punt",
      ));
    } else {
      steps.push(derivativeStudyStep(
        "Estudiem la derivada en x=0",
        "Les derivades laterals no coincideixen o no són finites; per tant, la funció no és derivable en zero.",
        "f'(0)=\\text{no existeix}",
        "Derivades laterals",
      ));
    }
    const finalTex = `\\begin{cases}${negativeDerivative},&x<0\\\\${zeroDerivativeTex},&x=0\\\\${positiveDerivative},&x>0\\end{cases}`;
    steps.push(derivativeStudyStep(
      "Escrivim la derivada completa",
      "Reunim les derivades dels dos trams i el resultat obtingut en zero.",
      `f'(x)=${finalTex}`,
      "Derivació d’una funció a trossos",
    ));
    return {
      derivativeTex: finalTex,
      rules: [
        "Propietats de les potències",
        "Transformació del valor absolut",
        "Derivada d’una potència",
        "Regla de la cadena",
        "Derivació d’una funció a trossos",
      ],
      steps,
    };
  }

  function derivativeFriendlyTransformation(node) {
    let changedDivision = false;
    let changedConstantDivision = false;
    let changedRadical = false;
    const nonnegativeRadicalPowers = [];
    const transformed = node.transform(function (child) {
      const current = unwrapParentheses(child);
      if (current.isOperatorNode && current.op === "/" && !dependsOnX(current.args[1])) {
        const divisor = constantRationalData(current.args[1]);
        const polynomialTerms = exactPolynomialTerms(current.args[0]);
        if (divisor && divisor.numerator !== 0 && polynomialTerms && polynomialTerms.some((term) => term.degree > 0)) {
          const transformedSource = dividedPolynomialSource(polynomialTerms, divisor);
          if (transformedSource) {
            changedConstantDivision = true;
            return math.parse(transformedSource);
          }
        }
      }
      if (current.isOperatorNode && current.op === "/" && !dependsOnX(current.args[0])) {
        const denominatorExponent = variablePowerExponent(current.args[1]);
        if (denominatorExponent !== null) {
          changedDivision = true;
          const numerator = unwrapParentheses(current.args[0]);
          const numeratorSource = numerator.isConstantNode || numerator.isSymbolNode
            ? numerator.toString()
            : `(${numerator.toString()})`;
          return math.parse(`${numeratorSource}*x^-${denominatorExponent}`);
        }
      }
      const radical = radicalParts(current);
      if (radical) {
        const radicandExponent = variablePowerExponent(radical.radicand);
        const needsAbsoluteValue = radical.index % 2 === 0 && radicandExponent !== null && radicandExponent % 2 === 0;
        if (radicandExponent !== null && !needsAbsoluteValue) {
          changedRadical = true;
          if (radical.index % 2 === 0) {
            nonnegativeRadicalPowers.push({ index: radical.index, exponent: radicandExponent });
          }
          return math.parse(`x^(${radicandExponent}/${radical.index})`);
        }
      }
      return child;
    });
    if (!changedDivision && !changedConstantDivision && !changedRadical) return { node, steps: [] };
    const explanations = [];
    if (changedDivision) explanations.push("transformem les divisions per una potència de x amb la propietat 1/x^n=x^{-n}");
    if (changedConstantDivision) explanations.push(`passem la divisió per una constant al coeficient de cada terme amb la propietat ${formula("\\frac{ax^n}{b}=\\frac{a}{b}x^n", false)}`);
    if (changedRadical) explanations.push("escrivim cada arrel d’una potència com una potència d’exponent fraccionari");
    let domainExplanation = "";
    let domainTex = "";
    if (nonnegativeRadicalPowers.length) {
      const conditions = nonnegativeRadicalPowers
        .filter((item, index, items) => items.findIndex((other) => other.index === item.index && other.exponent === item.exponent) === index)
        .map((item) => `${formula(`x^{${item.exponent}}\\geq0\\Longleftrightarrow x\\geq0`, false)}`);
      domainExplanation = ` Com que l’índex és parell i l’exponent de x dins del radical és senar, la condició ${conditions.join(" i ")} forma part del domini. En aquest domini x no és negativa; per això podem escriure la potència fraccionària sense valor absolut.`;
      domainTex = "x\\geq0,\\qquad ";
    }
    const preparationTitle = changedRadical && !changedDivision && !changedConstantDivision
      ? "Pas previ: transformem el radical en una potència"
      : "Pas previ: preparem la forma algebraica";
    const preparationExplanation = changedRadical && !changedDivision && !changedConstantDivision
      ? `Encara no derivem. Primer ${explanations[0]} i deixem tota la funció escrita amb la nova potència.${domainExplanation}`
      : `Encara no derivem. Primer ${explanations.join(" i ")} i deixem la funció preparada.${domainExplanation}`;
    const preparationRule = changedConstantDivision
      ? (changedDivision || changedRadical ? "Propietats de les potències i de les fraccions" : "Propietats de les fraccions")
      : "Propietats de les potències";
    return {
      node: transformed,
      steps: [derivativeStudyStep(
        preparationTitle,
        preparationExplanation,
        `${domainTex}f(x)=${toTex(node)}=${toTex(transformed)}`,
        preparationRule,
      )],
    };
  }

  // Funcions que són una suma de termes a·x^n amb n enter o fraccionari, escrits amb
  // divisions, potències negatives o arrels: es reescriuen com a suma de potències i
  // es deriven terme a terme, com un polinomi.
  function signedRationalConstant(node) {
    const current = unwrapParentheses(node);
    if (current && current.isOperatorNode && current.isUnary() && ["+", "-"].includes(current.op)) {
      const inner = signedRationalConstant(current.args[0]);
      if (!inner) return null;
      return current.op === "-" ? { numerator: -inner.numerator, denominator: inner.denominator } : inner;
    }
    return constantRationalData(current);
  }

  function addRationals(left, right) {
    return normalizedRational(
      left.numerator * right.denominator + right.numerator * left.denominator,
      left.denominator * right.denominator,
    );
  }

  function powerTermData(node, flags) {
    const current = unwrapParentheses(node);
    if (!current) return null;
    const constant = signedRationalConstant(current);
    if (constant) return { coefficient: constant, exponent: { numerator: 0, denominator: 1 } };
    if (isVariableX(current)) return { coefficient: { numerator: 1, denominator: 1 }, exponent: { numerator: 1, denominator: 1 } };
    if (current.isOperatorNode && current.isUnary() && current.op === "-") {
      const inner = powerTermData(current.args[0], flags);
      if (!inner) return null;
      return { ...inner, coefficient: { numerator: -inner.coefficient.numerator, denominator: inner.coefficient.denominator } };
    }
    if (current.isOperatorNode && current.op === "^") {
      if (!isVariableX(current.args[0])) return null;
      const exponent = signedRationalConstant(current.args[1]);
      if (!exponent) return null;
      if (exponent.numerator < 0) flags.negative = true;
      if (exponent.denominator !== 1) flags.fractional = true;
      return { coefficient: { numerator: 1, denominator: 1 }, exponent };
    }
    const radical = radicalParts(current);
    if (radical) {
      const inner = powerTermData(radical.radicand, flags);
      if (!inner || inner.coefficient.numerator !== 1 || inner.coefficient.denominator !== 1) return null;
      if (inner.exponent.denominator !== 1 || inner.exponent.numerator <= 0) return null;
      const exponentNumerator = inner.exponent.numerator;
      if (radical.index % 2 === 0) {
        if (exponentNumerator % 2 === 0) return null;
        flags.evenRoot = true;
      }
      flags.radical = true;
      return { coefficient: inner.coefficient, exponent: normalizedRational(exponentNumerator, radical.index) };
    }
    if (current.isOperatorNode && (current.op === "*" || current.op === "/") && current.args.length === 2) {
      const left = powerTermData(current.args[0], flags);
      const right = powerTermData(current.args[1], flags);
      if (!left || !right) return null;
      if (current.op === "*") {
        return {
          coefficient: multiplyRationals(left.coefficient, right.coefficient),
          exponent: addRationals(left.exponent, right.exponent),
        };
      }
      if (right.coefficient.numerator === 0) return null;
      if (right.exponent.numerator !== 0) flags.divisionByPower = true;
      else if (left.exponent.numerator !== 0) flags.constantDivision = true;
      return {
        coefficient: divideRationals(left.coefficient, right.coefficient),
        exponent: addRationals(left.exponent, { numerator: -right.exponent.numerator, denominator: right.exponent.denominator }),
      };
    }
    return null;
  }

  function powerVariableTex(exponent) {
    if (exponent.numerator === 0) return "";
    if (exponent.numerator === 1 && exponent.denominator === 1) return "x";
    return `x^{${rationalTex(exponent)}}`;
  }

  function signedTermTex(isFirst, negative, body) {
    if (negative) return `-${body}`;
    return isFirst ? body : `+${body}`;
  }

  function powerMonomialTex(coefficient, exponent) {
    const magnitude = { numerator: Math.abs(coefficient.numerator), denominator: coefficient.denominator };
    const variable = powerVariableTex(exponent);
    const unit = magnitude.numerator === 1 && magnitude.denominator === 1;
    if (!variable) return rationalTex(magnitude);
    return unit ? variable : `${rationalTex(magnitude)}\\,${variable}`;
  }

  function powerSumTex(terms) {
    const visible = terms.filter((term) => term.coefficient.numerator !== 0);
    if (!visible.length) return "0";
    return visible
      .map((term, index) => signedTermTex(index === 0, term.coefficient.numerator < 0, powerMonomialTex(term.coefficient, term.exponent)))
      .join("");
  }

  function radicalPowerTex(exponent) {
    // exponent > 0
    if (exponent.denominator === 1) return powerVariableTex(exponent);
    const power = exponent.numerator === 1 ? "x" : `x^{${exponent.numerator}}`;
    return exponent.denominator === 2 ? `\\sqrt{${power}}` : `\\sqrt[${exponent.denominator}]{${power}}`;
  }

  function positiveExponentTermTex(coefficient, exponent) {
    const magnitude = { numerator: Math.abs(coefficient.numerator), denominator: coefficient.denominator };
    if (exponent.numerator >= 0) {
      const variable = exponent.numerator === 0 ? "" : radicalPowerTex(exponent);
      if (!variable) return rationalTex(magnitude);
      if (magnitude.numerator === 1 && magnitude.denominator === 1) return variable;
      if (magnitude.denominator === 1) return `${magnitude.numerator}\\,${variable}`;
      return `\\frac{${magnitude.numerator === 1 ? "" : magnitude.numerator}${variable}}{${magnitude.denominator}}`;
    }
    const positive = { numerator: -exponent.numerator, denominator: exponent.denominator };
    const denominator = `${magnitude.denominator === 1 ? "" : magnitude.denominator}${radicalPowerTex(positive)}`;
    return `\\frac{${magnitude.numerator}}{${denominator}}`;
  }

  function powerSumDerivativeStudy(node) {
    const flags = {};
    const terms = additiveTerms(node).map((term) => {
      const data = powerTermData(term.node, flags);
      if (!data) return null;
      return {
        coefficient: { numerator: term.sign * data.coefficient.numerator, denominator: data.coefficient.denominator },
        exponent: data.exponent,
      };
    });
    if (!terms.length || terms.some((term) => !term)) return null;
    const needsRewriting = terms.some((term) => term.exponent.numerator < 0 || term.exponent.denominator !== 1);
    if (!needsRewriting) return null;

    const properties = [];
    if (flags.constantDivision) properties.push(formula("\\frac{a\\,x^n}{b}=\\frac{a}{b}\\,x^n", false));
    if (flags.divisionByPower || flags.negative) properties.push(formula("\\frac{a}{x^n}=a\\,x^{-n}", false));
    if (flags.radical || flags.fractional) properties.push(formula("\\sqrt[k]{x^m}=x^{\\frac{m}{k}}", false));
    const propertyList = properties.length > 1
      ? `${properties.slice(0, -1).join(", ")} i ${properties[properties.length - 1]}`
      : properties.join("");
    let domainExplanation = "";
    let domainTex = "";
    if (flags.evenRoot) {
      const strict = terms.some((term) => term.exponent.numerator < 0);
      domainTex = strict ? "x>0,\\qquad " : "x\\geq0,\\qquad ";
      domainExplanation = strict
        ? ` Hi ha una arrel d’índex parell, que demana ${formula("x\\geq0", false)}, i una potència de ${formula("x", false)} al denominador, que demana ${formula("x\\neq0", false)}: treballem amb ${formula("x>0", false)}.`
        : ` Hi ha una arrel d’índex parell, que demana ${formula("x\\geq0", false)}: en aquest domini podem escriure la potència fraccionària sense valor absolut.`;
    }
    const rewrittenTex = powerSumTex(terms);
    const sourceTex = toTex(node);
    const steps = [];
    steps.push(derivativeStudyStep(
      "Pas previ: escrivim la funció com una suma de potències",
      `Encara no derivem. Escrivim cada terme en la forma ${formula("a\\,x^n", false)} amb ${properties.length > 1 ? "les propietats" : "la propietat"} ${propertyList}. Així la funció queda com un polinomi amb exponents enters o fraccionaris i la podem derivar terme a terme.${domainExplanation}`,
      `${domainTex}f(x)=${sourceTex}=${rewrittenTex}`,
      "Propietats de les potències",
    ));
    steps.push(derivativeStudyStep(
      "Recordem les derivades elementals",
      "Derivem terme a terme. La regla de la potència també val quan l’exponent és negatiu o fraccionari: multipliquem per l’exponent i hi restem una unitat. La derivada d’una constant és zero.",
      "(a\\,x^n)'=a\\cdot n\\,x^{n-1},\\qquad c'=0",
      "Derivada d’una potència i derivada d’una constant",
    ));

    const derivedTerms = terms.filter((term) => term.coefficient.numerator !== 0 && term.exponent.numerator !== 0);
    const calculation = derivedTerms.map((term, index) => {
      const magnitude = { numerator: Math.abs(term.coefficient.numerator), denominator: term.coefficient.denominator };
      const unit = magnitude.numerator === 1 && magnitude.denominator === 1;
      const exponentTex = term.exponent.numerator < 0 ? `\\left(${rationalTex(term.exponent)}\\right)` : rationalTex(term.exponent);
      const newExponent = addRationals(term.exponent, { numerator: -1, denominator: 1 });
      const variable = powerVariableTex(newExponent);
      const body = `${unit ? "" : `${rationalTex(magnitude)}\\cdot`}${exponentTex}${variable ? `\\,${variable}` : ""}`;
      return signedTermTex(index === 0, term.coefficient.numerator < 0, body);
    }).join("") || "0";
    steps.push(derivativeStudyStep(
      "Derivem terme a terme",
      "Apliquem la regla a cada terme i conservem els signes. Els termes constants tenen derivada zero.",
      `f'(x)=${calculation}`,
      "Derivada d’una potència",
    ));

    const resultTerms = derivedTerms.map((term) => ({
      coefficient: multiplyRationals(term.coefficient, term.exponent),
      exponent: addRationals(term.exponent, { numerator: -1, denominator: 1 }),
    }));
    const productTex = powerSumTex(resultTerms);
    if (productTex !== calculation) {
      steps.push(derivativeStudyStep(
        "Fem les multiplicacions",
        "Multipliquem els coeficients i calculem els nous exponents.",
        `f'(x)=${productTex}`,
        "Simplificació algebraica",
      ));
    }
    let finalTex = productTex;
    if (resultTerms.some((term) => term.exponent.numerator < 0 || term.exponent.denominator !== 1)) {
      finalTex = resultTerms
        .filter((term) => term.coefficient.numerator !== 0)
        .map((term, index) => signedTermTex(index === 0, term.coefficient.numerator < 0, positiveExponentTermTex(term.coefficient, term.exponent)))
        .join("") || "0";
      steps.push(derivativeStudyStep(
        "Tornem a escriure el resultat",
        `Desfem el pas previ: les potències d’exponent negatiu passen al denominador amb ${formula("x^{-n}=\\frac{1}{x^n}", false)} i les d’exponent fraccionari tornen a ser arrels amb ${formula("x^{\\frac{m}{k}}=\\sqrt[k]{x^m}", false)}.`,
        `f'(x)=${finalTex}`,
        "Propietats de les potències",
      ));
    }
    return {
      sourceTex,
      derivativeTex: finalTex,
      rules: ["Propietats de les potències", "Derivació terme a terme"],
      steps,
    };
  }

  function deriveExpressionStudy(value, options) {
    const previous = allowParameters;
    allowParameters = Boolean(options && options.parameters);
    try {
      return deriveExpressionStudyCore(value);
    } finally {
      allowParameters = previous;
    }
  }

  function deriveExpressionStudyCore(value) {
    const parsed = parseExpression(value);
    if (containsNode(parsed.node, (current) => nodeFunctionName(current) === "abs")) {
      throw new Error("Per derivar una funció amb valor absolut, transforma-la primer en una funció a trossos i deriva cada tram.");
    }
    const sourceNode = simplifyExactNode(parsed.node);
    const evenRadicalStudy = evenRadicalPowerStudy(sourceNode);
    if (evenRadicalStudy) {
      return {
        sourceTex: toTex(sourceNode),
        derivativeTex: evenRadicalStudy.derivativeTex,
        rules: evenRadicalStudy.rules,
        steps: evenRadicalStudy.steps,
      };
    }
    const powerSumStudy = powerSumDerivativeStudy(parsed.node);
    if (powerSumStudy) return powerSumStudy;
    const preparation = derivativeFriendlyTransformation(parsed.node);
    const node = preparation.steps.length ? preparation.node : sourceNode;
    const derivative = derivativeNode(node);
    if (!derivative) throw new Error("No s'ha pogut calcular la derivada amb les regles admeses.");
    const branch = { node, derivative };
    const calculationSteps = derivativeCalculationSteps(node);
    const displayedDerivative = displayedDerivativeTex(branch, calculationSteps);
    const study = detailedDerivativeStudy(node, displayedDerivative);
    return {
      sourceTex: toTex(sourceNode),
      derivativeTex: study.finalTex,
      rules: uniqueRuleLabels([
        ...(preparation.steps.length ? [preparation.steps[0].rule] : []),
        ...derivativeRuleLabels(node),
      ]),
      steps: [...preparation.steps, ...study.steps],
    };
  }

  function rationalDerivativeData(branch) {
    const fraction = fractionParts(branch.node);
    if (!fraction) return null;
    const numerator = polynomialCoefficients(fraction.numerator);
    const denominator = polynomialCoefficients(fraction.denominator);
    if (!numerator || !denominator) return null;
    const numeratorDerivative = derivativePolynomial(numerator);
    const denominatorDerivative = derivativePolynomial(denominator);
    const derivativeNumerator = trimPolynomial(addPolynomials(
      multiplyPolynomials(numeratorDerivative, denominator),
      multiplyPolynomials(numerator, denominatorDerivative),
      -1,
    ));
    return { fraction, numerator, denominator, numeratorDerivative, denominatorDerivative, derivativeNumerator };
  }

  function rationalDerivativeTex(data) {
    const nonZero = data.denominator
      .map((coefficient, degree) => ({ coefficient, degree }))
      .filter((term) => Math.abs(term.coefficient) > EPS);
    const denominatorTex = nonZero.length === 1 && Math.abs(nonZero[0].coefficient - 1) < EPS
      ? `x^{${2 * nonZero[0].degree}}`
      : `(${polynomialToTex(data.denominator)})^2`;
    return `\\frac{${polynomialToTex(data.derivativeNumerator)}}{${denominatorTex}}`;
  }

  function derivativeProcedureHtml(branch, index, branchCount) {
    const title = branchCount > 1 ? `Tram ${index + 1}` : "Càlcul de la derivada";
    let html = `<h4>${title}</h4>`;
    const polynomial = polynomialCoefficients(branch.node);
    if (polynomial && isDirectPolynomialSyntax(branch.node)) {
      html += `<p>Derivem terme a terme amb ${formula(`(ax^n)'=a\\cdot n x^{n-1}`, false)} i ${formula(`c'=0`, false)}:</p>`;
      const calculation = polynomialDerivativeCalculationTex(polynomial);
      const finalDerivative = displayedDerivativeTex(branch);
      const steps = calculation === finalDerivative ? [calculation] : [calculation, finalDerivative];
      return `${html}${formula(derivativeAlignedTex(steps))}`;
    }

    const fraction = fractionParts(branch.node);
    const current = unwrapParentheses(branch.node);
    if (fraction && dependsOnX(fraction.denominator)) {
      html += "<p>Apliquem la regla de la divisió directament sobre el numerador i el denominador:</p>";
    } else if (current.isOperatorNode && current.op === "*" && current.args.every(dependsOnX)) {
      html += "<p>Apliquem la regla del producte directament sobre els dos factors:</p>";
    } else if ((nodeFunctionName(current) || (current.isOperatorNode && current.op === "^")) && dependsOnX(current)) {
      html += "<p>Apliquem la regla de la cadena i mantenim indicada la derivada de la funció interior fins al pas següent:</p>";
    } else {
      html += "<p>Apliquem les regles de derivació corresponents i substituïm les derivades indicades pas a pas:</p>";
    }

    const steps = derivativeCalculationSteps(branch.node);
    const finalDerivative = displayedDerivativeTex(branch, steps);
    if (steps[steps.length - 1] !== finalDerivative) steps.push(finalDerivative);
    return `${html}${formula(derivativeAlignedTex(steps))}`;
  }

  function derivativeIntervalsForBranch(analysis, branch) {
    const intervals = domainIntervalsForBranch(branch).map((interval) => ({ ...interval }));
    analysis.model.joins.forEach((join) => {
      const study = analysis.joinDerivativeStudies.find((entry) => Math.abs(entry.x - join) < ROOT_EPS);
      const derivativeExists = Boolean(study && study.type === "derivable");
      intervals.forEach((interval) => {
        if (Number.isFinite(interval.lower) && Math.abs(interval.lower - join) < ROOT_EPS) {
          interval.lowerClosed = derivativeExists && branch.interval.lowerClosed;
        }
        if (Number.isFinite(interval.upper) && Math.abs(interval.upper - join) < ROOT_EPS) {
          interval.upperClosed = derivativeExists && branch.interval.upperClosed;
        }
      });
    });
    return intervals;
  }

  function derivativeSummaryHtml(analysis) {
    if (analysis.model.branches.length === 1) {
      const branch = analysis.model.branches[0];
      const interval = derivativeIntervalsForBranch(analysis, branch).map(texInterval).join("\\cup");
      return `<h4>Derivada final i domini</h4><p>${formula(`f'(x)=${displayedDerivativeTex(branch)}`, false)} per a ${formula(`x\\in${interval}`, false)}.</p>`;
    }

    const rows = analysis.model.branches.map((branch) => {
      const interval = derivativeIntervalsForBranch(analysis, branch).map(texInterval).join("\\cup") || "\\varnothing";
      return `${displayedDerivativeTex(branch)}, & x\\in${interval}`;
    });
    return `<h4>Funció derivada</h4><p>La derivada conserva el mateix nombre de trams que la funció original:</p>${formula(`f'(x)=\\begin{cases}${rows.join("\\\\[4pt]")}\\end{cases}`)}<p>No afegim casos nous per als punts d'unió. Cada punt ${formula("x=a", false)} queda inclòs en un dels trams només si la funció és contínua i, després d'avaluar les expressions corresponents, es compleix ${formula("f'(a^-)=f'(a^+)", false)}.</p>`;
  }

  function buildStep7(analysis) {
    const procedures = analysis.model.branches.map((branch, index) => derivativeProcedureHtml(branch, index, analysis.model.branches.length)).join("");
    const methods = [];
    const seenMethods = new Set();
    analysis.model.branches.forEach((branch) => {
      if (!branch.derivative) return;
      if (keepsSymbolicDerivativeConstants(branch.node)) return;
      const rationalData = rationalDerivativeData(branch);
      if (rationalData && rationalData.derivativeNumerator.length > 1) {
        const key = rationalData.derivativeNumerator.join(":");
        if (seenMethods.has(key)) return;
        seenMethods.add(key);
        methods.push(`<p>Una fracció és zero quan ho és el numerador i el denominador no ho és. Per trobar els punts estacionaris resolem ${formula(`${polynomialToTex(rationalData.derivativeNumerator)}=0`, false)}.</p>`);
        methods.push(polynomialEquationExplanation(rationalData.derivativeNumerator, "P'"));
        const discarded = polynomialRealRoots(rationalData.derivativeNumerator).filter((root) => !branchContains(branch, root, false));
        if (discarded.length) methods.push(`<p>Descartem ${discarded.map((root) => formula(`x=${texNumber(root)}`, false)).join(", ")} perquè no pertany al domini de la funció.</p>`);
        return;
      }
      const fraction = fractionParts(branch.derivative);
      const equationNode = fraction ? fraction.numerator : branch.derivative;
      const directCoefficients = polynomialCoefficients(equationNode);
      const factor = directCoefficients && directCoefficients.length > 1
        ? { node: equationNode, coefficients: directCoefficients }
        : containsNode(equationNode, (entry) => nodeFunctionName(entry) === "exp")
          ? nonconstantPolynomialFactor(equationNode)
          : null;
      if (!factor || seenMethods.has(factor.node.toString())) return;
      seenMethods.add(factor.node.toString());
      if (fraction) methods.push(`<p>Com que el denominador de la derivada no pot fer que una fracció sigui zero, resolem ${formula(`${toTex(equationNode)}=0`, false)}.</p>`);
      else if (containsNode(branch.derivative, (entry) => nodeFunctionName(entry) === "exp") && factor.node.toString() !== branch.derivative.toString()) {
        methods.push(`<p>El factor exponencial és sempre positiu; per tant, resolem ${formula(`${toTex(factor.node)}=0`, false)}.</p>`);
      }
      methods.push(polynomialEquationExplanation(factor.coefficients, "f'"));
    });
    const candidates = uniqueNumbers([...analysis.criticalPoints, ...analysis.model.joins, ...finiteDomainBoundaries(analysis.model)]);
    const candidateText = candidates.length
      ? candidates.map((x) => formula(`x=${texNumber(x)}`, false)).join(", ")
      : "cap";
    return `<p>Derivem cada expressió dins del seu interval, indicant la regla utilitzada i les substitucions:</p>${procedures}${derivativeSummaryHtml(analysis)}${methods.join("")}<p>Resolem ${formula("f'(x)=0", false)} i afegim els punts on la derivada no existeix, els extrems del domini i els punts d'unió. Els candidats són: ${candidateText}.</p>`;
  }

  function buildStep8(analysis) {
    const columns = analysis.monotonicity.columns;
    if (!columns.length) return "<p>No s'ha pogut construir una taula de monotonia amb els casos admesos.</p>";
    const header = columns.map((column) => `<th>${column.kind === "interval" ? formula(intervalLabel(column.left, column.right), false) : formula(texNumber(column.x), false)}</th>`).join("");
    const tests = columns.map((column) => `<td>${column.kind === "interval" ? formula(`x=${texNumber(column.sample)}`, false) : "—"}</td>`).join("");
    const derivatives = columns.map((column) => `<td>${column.kind === "interval" ? formula(`f'(${texNumber(column.sample)})=${texNumber(column.derivative)}`, false) : Number.isFinite(column.derivative) ? formula(texNumber(column.derivative), false) : "no existeix"}</td>`).join("");
    const signs = columns.map((column) => `<td>${column.kind === "interval" ? formula(signSymbol(column.derivative), false) : Number.isFinite(column.derivative) ? formula(signSymbol(column.derivative), false) : "no existeix"}</td>`).join("");
    const behavior = columns.map((column) => `<td>${column.kind === "interval" ? behaviorWord(column.derivative) : escapeHtml(column.classification)}</td>`).join("");
    return `<p>Situem tots els punts importants en columnes pròpies i estudiem el signe de la derivada en cada interval.</p><div class="fa-table-scroll"><table><thead><tr><th>Valor de $x$</th>${header}</tr></thead><tbody><tr><th>Valor de prova</th>${tests}</tr><tr><th>Càlcul de la derivada</th>${derivatives}</tr><tr><th>Signe de $f'$</th>${signs}</tr><tr><th>Comportament de $f$</th>${behavior}</tr></tbody></table></div>`;
  }

  const STEP_BUILDERS = [
    ["Domini", buildStep1],
    ["Tall amb l'eix d'ordenades", buildStep2],
    ["Talls amb l'eix d'abscisses", buildStep3],
    ["Asímptotes verticals i discontinuïtats evitables", buildStep4],
    ["Continuïtat i derivabilitat als punts d'unió", buildStep5],
    ["Comportament a l'infinit", buildStep6],
    ["Candidats a extrem relatiu", buildStep7],
    ["Taula de monotonia", buildStep8],
  ];

  function renderSteps(analysis, container) {
    container.innerHTML = STEP_BUILDERS.map(([title, builder], index) => `
      <details class="fa-step" ${index < 3 ? "open" : ""}>
        <summary><span class="fa-step-number">Pas ${index + 1}</span> <span class="fa-step-title">${escapeHtml(title)}</span></summary>
        <div class="fa-step-body">${builder(analysis)}</div>
      </details>`).join("");
  }

  function quantile(sorted, proportion) {
    if (!sorted.length) return 0;
    const index = (sorted.length - 1) * proportion;
    const lower = Math.floor(index);
    const upper = Math.ceil(index);
    if (lower === upper) return sorted[lower];
    return sorted[lower] * (upper - index) + sorted[upper] * (index - lower);
  }

  function niceStep(span, targetLines) {
    const rough = span / targetLines;
    const power = Math.pow(10, Math.floor(Math.log10(rough)));
    const scaled = rough / power;
    const factor = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
    return factor * power;
  }

  function graphExtrema(analysis) {
    return analysis.monotonicity.columns
      .filter((column) => column.kind === "point" && /^(màxim|mínim)/.test(column.classification))
      .map((column) => ({ x: column.x, y: evaluateModel(analysis.model, column.x), label: column.classification }))
      .filter((point) => Number.isFinite(point.y));
  }

  function graphHorizontalAsymptotes(analysis) {
    return uniqueNumbers([analysis.minusInfinity, analysis.plusInfinity]
      .filter((limit) => limit.kind === "finite" && Number.isFinite(limit.value))
      .map((limit) => limit.value));
  }

  function graphCriticalPoints(analysis) {
    return uniqueNumbers([...analysis.criticalPoints, ...finiteDomainBoundaries(analysis.model)])
      .map((x) => ({ x, y: evaluateModel(analysis.model, x) }))
      .filter((point) => Number.isFinite(point.y));
  }

  function graphMarkedPoints(analysis) {
    const points = [];
    function add(point) {
      if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) return;
      const existing = points.find((entry) => Math.abs(entry.x - point.x) < ROOT_EPS && Math.abs(entry.y - point.y) < ROOT_EPS);
      if (existing) {
        if (!existing.labels.includes(point.label)) existing.labels.push(point.label);
        if (!point.open) {
          existing.open = false;
          existing.color = point.color;
        }
        return;
      }
      points.push({ ...point, labels: [point.label] });
    }

    analysis.roots.forEach((x) => add({ x, y: 0, label: "Tall amb l'eix X", color: POINT_COLORS.xIntercept, open: false }));
    const yIntercept = evaluateModel(analysis.model, 0);
    if (Number.isFinite(yIntercept)) add({ x: 0, y: yIntercept, label: "Tall amb l'eix Y", color: POINT_COLORS.yIntercept, open: false });
    graphExtrema(analysis).forEach((point) => add({
      ...point,
      color: point.label.startsWith("màxim") ? POINT_COLORS.maximum : POINT_COLORS.minimum,
      open: false,
    }));
    analysis.specialPoints.filter((point) => point.type === "discontinuïtat evitable").forEach((point) => {
      const finiteSide = point.left.kind === "finite" ? point.left.value : point.right.value;
      add({ x: point.x, y: finiteSide, label: "Discontinuïtat evitable", color: POINT_COLORS.removable, open: true });
    });
    if (analysis.model.joins.length) {
      analysis.model.joins.forEach((join) => {
        analysis.model.branches.forEach((branch, index) => {
          if (Math.abs(branch.interval.lower - join) >= EPS && Math.abs(branch.interval.upper - join) >= EPS) return;
          const y = branch.fn(join);
          const closed = (Math.abs(branch.interval.lower - join) < EPS && branch.interval.lowerClosed)
            || (Math.abs(branch.interval.upper - join) < EPS && branch.interval.upperClosed);
          add({ x: join, y, label: `Punt d'unió · Tram ${index + 1}`, color: COLORS[index % COLORS.length], open: !closed });
        });
      });
    }
    analysis.joinDerivativeStudies.filter((study) => study.type === "punt angulós").forEach((study) => {
      const y = evaluateModel(analysis.model, study.x);
      add({ x: study.x, y, label: "Punt angulós", color: POINT_COLORS.angular, open: false });
    });
    return points.map((point) => {
      const axisX = point.labels.includes("Tall amb l'eix X");
      const axisY = point.labels.includes("Tall amb l'eix Y");
      const maximum = point.labels.some((label) => label.startsWith("màxim"));
      const minimum = point.labels.some((label) => label.startsWith("mínim"));
      const removable = point.labels.includes("Discontinuïtat evitable");
      const angular = point.labels.includes("Punt angulós");
      let kind = "join";
      let color = point.color;
      if (angular) {
        kind = "angular";
        color = POINT_COLORS.angular;
      } else if (maximum) {
        kind = "maximum";
        color = POINT_COLORS.maximum;
      } else if (minimum) {
        kind = "minimum";
        color = POINT_COLORS.minimum;
      } else if (removable) {
        kind = "removable";
        color = POINT_COLORS.removable;
      } else if (axisX && axisY) {
        kind = "both-intercepts";
        color = POINT_COLORS.bothIntercepts;
      } else if (axisX) {
        kind = "x-intercept";
        color = POINT_COLORS.xIntercept;
      } else if (axisY) {
        kind = "y-intercept";
        color = POINT_COLORS.yIntercept;
      }
      const otherLabels = point.labels.filter((label) => label !== "Tall amb l'eix X" && label !== "Tall amb l'eix Y");
      const axisLabel = axisX && axisY ? "Tall amb els eixos X i Y" : axisX ? "Tall amb l'eix X" : axisY ? "Tall amb l'eix Y" : "";
      const label = [axisLabel, ...otherLabels].filter(Boolean).join(" · ");
      return { ...point, color, kind, label };
    });
  }

  function graphCoordinateText(value) {
    if (!Number.isFinite(value)) return "";
    const absolute = Math.abs(value);
    if (absolute >= 1e5 || (absolute > 0 && absolute < 1e-3)) {
      return value.toExponential(3).replace(".", ",");
    }
    const normalized = absolute < 5e-10 ? 0 : Number(value.toFixed(3));
    return String(normalized).replace(".", ",");
  }

  function clearGraphTracking(canvas) {
    const overlay = canvas.parentElement.querySelector("#fa-graph-overlay");
    const tooltip = canvas.parentElement.querySelector("#fa-graph-tooltip");
    if (overlay) {
      const context = overlay.getContext("2d");
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, overlay.width, overlay.height);
    }
    if (tooltip) tooltip.hidden = true;
  }

  function trackGraphPoint(canvas, event) {
    const state = canvas._functionAnalyzerGraph;
    if (!state) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const pointerX = (event.clientX - rect.left) * state.width / rect.width;
    const pointerY = (event.clientY - rect.top) * state.height / rect.height;
    const { margin, plotWidth, plotHeight } = state;
    if (pointerX < margin.left || pointerX > margin.left + plotWidth || pointerY < margin.top || pointerY > margin.top + plotHeight) {
      clearGraphTracking(canvas);
      return;
    }

    const x = state.xMin + ((pointerX - margin.left) / plotWidth) * (state.xMax - state.xMin);
    let nearest = null;
    state.markedPoints.forEach((point) => {
      if (point.x < state.xMin || point.x > state.xMax || point.y < state.yMin || point.y > state.yMax) return;
      const pointX = margin.left + ((point.x - state.xMin) / (state.xMax - state.xMin)) * plotWidth;
      const pointY = margin.top + ((state.yMax - point.y) / (state.yMax - state.yMin)) * plotHeight;
      const distance = Math.hypot(pointerX - pointX, pointerY - pointY);
      if (!nearest || distance < nearest.distance) nearest = { ...point, pointX, pointY, distance, marked: true };
    });

    const touchInteraction = event.pointerType === "touch";
    const markerThreshold = (touchInteraction ? 28 : 18) * state.width / rect.width;
    if (!nearest || nearest.distance > markerThreshold) {
      nearest = null;
      state.analysis.model.branches.forEach((branch, branchIndex) => {
        if (!branchContains(branch, x, true)) return;
        const y = branch.fn(x);
        if (!Number.isFinite(y) || y < state.yMin || y > state.yMax) return;
        const pointY = margin.top + ((state.yMax - y) / (state.yMax - state.yMin)) * plotHeight;
        const distance = Math.abs(pointerY - pointY);
        if (!nearest || distance < nearest.distance) {
          nearest = { x, y, pointX: pointerX, pointY, branchIndex, color: COLORS[branchIndex % COLORS.length], distance, marked: false };
        }
      });
    }

    if (!nearest) {
      clearGraphTracking(canvas);
      return;
    }

    const overlay = canvas.parentElement.querySelector("#fa-graph-overlay");
    const tooltip = canvas.parentElement.querySelector("#fa-graph-tooltip");
    if (!overlay || !tooltip) return;
    const context = overlay.getContext("2d");
    context.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    context.clearRect(0, 0, state.width, state.height);
    context.save();
    context.beginPath();
    context.rect(margin.left, margin.top, plotWidth, plotHeight);
    context.clip();
    context.strokeStyle = "rgba(0, 0, 0, 0.42)";
    context.lineWidth = 1;
    context.setLineDash([4, 4]);
    context.beginPath();
    context.moveTo(nearest.pointX, margin.top);
    context.lineTo(nearest.pointX, margin.top + plotHeight);
    context.moveTo(margin.left, nearest.pointY);
    context.lineTo(margin.left + plotWidth, nearest.pointY);
    context.stroke();
    context.setLineDash([]);
    context.beginPath();
    context.arc(nearest.pointX, nearest.pointY, 3.5, 0, Math.PI * 2);
    context.fillStyle = nearest.color || COLORS[0];
    context.strokeStyle = "#ffffff";
    context.lineWidth = 1.25;
    context.fill();
    context.stroke();
    context.restore();

    const branchLabel = !nearest.marked && state.analysis.model.branches.length > 1 ? `Tram ${nearest.branchIndex + 1}` : "";
    const pointLabel = nearest.marked ? nearest.label : branchLabel;
    tooltip.textContent = `${pointLabel ? `${pointLabel} · ` : ""}x = ${graphCoordinateText(nearest.x)} · y = ${graphCoordinateText(nearest.y)}`;
    tooltip.hidden = false;
    const pointCssX = nearest.pointX * rect.width / state.width;
    const pointCssY = nearest.pointY * rect.height / state.height;
    const gap = 12;
    let left = pointCssX + gap;
    let top = pointCssY - tooltip.offsetHeight - gap;
    if (left + tooltip.offsetWidth > rect.width - 8) left = pointCssX - tooltip.offsetWidth - gap;
    if (top < 8) top = pointCssY + gap;
    tooltip.style.left = `${Math.max(8, left)}px`;
    tooltip.style.top = `${Math.min(rect.height - tooltip.offsetHeight - 8, top)}px`;
  }

  function drawGraph(analysis, canvas, xMin, xMax, yWindow) {
    if (!(xMin < xMax)) throw new Error("El valor mínim de x ha de ser menor que el màxim.");
    const wrapper = canvas.parentElement;
    const width = Math.max(480, Math.round(wrapper.clientWidth || 900));
    const height = Math.round(width * 9 / 16);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    const overlay = wrapper.querySelector("#fa-graph-overlay");
    if (overlay) {
      overlay.width = Math.round(width * dpr);
      overlay.height = Math.round(height * dpr);
      overlay.style.width = "100%";
      overlay.style.height = "100%";
    }
    clearGraphTracking(canvas);
    const context = canvas.getContext("2d");
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const sampleCount = Math.max(900, Math.round(width * 1.5));
    let yMin = Number(yWindow && yWindow.yMin);
    let yMax = Number(yWindow && yWindow.yMax);
    if (!(Number.isFinite(yMin) && Number.isFinite(yMax) && yMin < yMax)) {
      const samples = [];
      for (let i = 0; i <= sampleCount; i += 1) {
        const x = xMin + ((xMax - xMin) * i) / sampleCount;
        const y = evaluateModel(analysis.model, x);
        if (Number.isFinite(y) && Math.abs(y) < 1e8) samples.push({ x, y });
      }
      const yValues = samples.map((sample) => sample.y).sort((a, b) => a - b);
      yMin = quantile(yValues, 0.03);
      yMax = quantile(yValues, 0.97);
      const highlighted = [
        ...graphMarkedPoints(analysis),
        ...graphCriticalPoints(analysis),
        ...graphHorizontalAsymptotes(analysis).map((y) => ({ x: (xMin + xMax) / 2, y })),
      ].filter((point) => Number.isFinite(point.y) && point.x >= xMin && point.x <= xMax);
      const focusValues = highlighted.map((point) => point.y);
      const focusMin = focusValues.length ? Math.min(...focusValues) : NaN;
      const focusMax = focusValues.length ? Math.max(...focusValues) : NaN;
      const focusSpan = focusMax - focusMin;
      const sampledSpan = yMax - yMin;
      if (Number.isFinite(focusSpan) && focusSpan > 1e-7 && sampledSpan > focusSpan * 12) {
        const focusPadding = focusSpan * 0.35;
        yMin = focusMin - focusPadding;
        yMax = focusMax + focusPadding;
      } else {
        highlighted.forEach((point) => {
          yMin = Math.min(yMin, point.y);
          yMax = Math.max(yMax, point.y);
        });
      }
      if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) {
        yMin = -5;
        yMax = 5;
      }
      if (Math.abs(yMax - yMin) < 1e-6) {
        yMin -= 1;
        yMax += 1;
      }
      const yPadding = (yMax - yMin) * 0.12;
      yMin -= yPadding;
      yMax += yPadding;
      if (yMin > 0 && yMin < 0.2 * yMax) yMin = 0;
      if (yMax < 0 && yMax > 0.2 * yMin) yMax = 0;
    }

    const margin = { left: 58, right: 20, top: 20, bottom: 42 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const mapX = (x) => margin.left + ((x - xMin) / (xMax - xMin)) * plotWidth;
    const mapY = (y) => margin.top + ((yMax - y) / (yMax - yMin)) * plotHeight;

    const graphStyles = window.getComputedStyle(canvas);
    const graphGrid = graphStyles.getPropertyValue("--graph-grid").trim() || "#d9d9d9";
    context.save();
    context.beginPath();
    context.rect(margin.left, margin.top, plotWidth, plotHeight);
    context.clip();

    const xStep = niceStep(xMax - xMin, 10);
    const yStep = niceStep(yMax - yMin, 8);
    context.lineWidth = 1;
    context.strokeStyle = graphGrid;
    context.fillStyle = "#374151";
    context.font = "12px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "top";
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + EPS; x += xStep) {
      const px = mapX(x);
      context.beginPath();
      context.moveTo(px, margin.top);
      context.lineTo(px, margin.top + plotHeight);
      context.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + EPS; y += yStep) {
      const py = mapY(y);
      context.beginPath();
      context.moveTo(margin.left, py);
      context.lineTo(margin.left + plotWidth, py);
      context.stroke();
    }

    context.strokeStyle = "#737373";
    context.fillStyle = "#737373";
    context.lineWidth = 1.4;
    const axisY = yMin <= 0 && yMax >= 0 ? mapY(0) : margin.top + plotHeight;
    const axisX = xMin <= 0 && xMax >= 0 ? mapX(0) : margin.left;
    context.beginPath();
    context.moveTo(margin.left, axisY);
    context.lineTo(margin.left + plotWidth, axisY);
    context.moveTo(axisX, margin.top);
    context.lineTo(axisX, margin.top + plotHeight);
    context.stroke();

    analysis.specialPoints.filter((point) => point.type === "asímptota vertical" && point.x >= xMin && point.x <= xMax).forEach((point) => {
      const px = mapX(point.x);
      context.save();
      context.setLineDash([7, 5]);
      context.strokeStyle = ASYMPTOTE_COLOR;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(px, margin.top);
      context.lineTo(px, margin.top + plotHeight);
      context.stroke();
      context.restore();
    });

    const horizontalAsymptotes = graphHorizontalAsymptotes(analysis);
    horizontalAsymptotes.filter((y) => y >= yMin && y <= yMax).forEach((y) => {
      const py = mapY(y);
      context.save();
      context.setLineDash([7, 5]);
      context.strokeStyle = ASYMPTOTE_COLOR;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(margin.left, py);
      context.lineTo(margin.left + plotWidth, py);
      context.stroke();
      context.restore();
    });

    analysis.model.branches.forEach((branch, branchIndex) => {
      context.strokeStyle = COLORS[branchIndex % COLORS.length];
      context.lineWidth = 2.6;
      context.lineJoin = "round";
      context.lineCap = "round";
      context.beginPath();
      let drawing = false;
      let previousPy = NaN;
      for (let i = 0; i <= sampleCount; i += 1) {
        const x = xMin + ((xMax - xMin) * i) / sampleCount;
        if (!branchContains(branch, x, false)) {
          drawing = false;
          continue;
        }
        const y = branch.fn(x);
        const px = mapX(x);
        const py = mapY(y);
        if (!Number.isFinite(y) || py < margin.top - plotHeight * 3 || py > margin.top + plotHeight * 4 || (drawing && Math.abs(py - previousPy) > plotHeight * 0.65)) {
          drawing = false;
          continue;
        }
        if (!drawing) {
          context.moveTo(px, py);
          drawing = true;
        } else context.lineTo(px, py);
        previousPy = py;
      }
      context.stroke();
    });

    context.restore();

    context.fillStyle = "#374151";
    context.font = "12px system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "top";
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + EPS; x += xStep) {
      if (Math.abs(x) < EPS) continue;
      context.fillText(String(Number(x.toPrecision(4))).replace(".", ","), mapX(x), margin.top + plotHeight + 7);
    }
    context.textAlign = "right";
    context.textBaseline = "middle";
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + EPS; y += yStep) {
      if (Math.abs(y) < EPS) continue;
      context.fillText(String(Number(y.toPrecision(4))).replace(".", ","), margin.left - 8, mapY(y));
    }
    context.font = "italic 14px Georgia, serif";
    context.textAlign = "right";
    context.fillText("x", margin.left + plotWidth, Math.min(height - 10, axisY + 17));
    context.textAlign = "left";
    context.fillText("y", Math.max(6, axisX + 8), margin.top + 10);

    function drawPoint(point, color, open) {
      if (point.x < xMin || point.x > xMax || point.y < yMin || point.y > yMax || !Number.isFinite(point.y)) return;
      context.beginPath();
      context.arc(mapX(point.x), mapY(point.y), 4.5, 0, Math.PI * 2);
      context.fillStyle = open ? "#ffffff" : color;
      context.strokeStyle = color;
      context.lineWidth = 2;
      context.fill();
      context.stroke();
    }

    const markedPoints = graphMarkedPoints(analysis);
    markedPoints.forEach((point) => drawPoint(point, point.color, point.open));
    canvas.dataset.xMin = String(xMin);
    canvas.dataset.xMax = String(xMax);
    canvas.dataset.yMin = String(yMin);
    canvas.dataset.yMax = String(yMax);
    canvas.dataset.horizontalAsymptotes = horizontalAsymptotes.join(",");
    canvas._functionAnalyzerGraph = {
      analysis,
      xMin,
      xMax,
      yMin,
      yMax,
      margin,
      plotWidth,
      plotHeight,
      width,
      height,
      dpr,
      markedPoints,
      horizontalAsymptotes,
    };
    return canvas._functionAnalyzerGraph;
  }

  function renderLegend(analysis, container) {
    const items = analysis.model.branches.map((branch, index) => `<span class="fa-legend-item" style="--legend-color:${COLORS[index % COLORS.length]}">${analysis.model.branches.length > 1 ? `Tram ${index + 1}: ` : ""}${formula(`y=${branch.tex}`, false)}</span>`);
    if (analysis.specialPoints.some((point) => point.type === "asímptota vertical")) items.push(`<span class="fa-legend-item" style="--legend-color:${ASYMPTOTE_COLOR}">Asímptota vertical</span>`);
    graphHorizontalAsymptotes(analysis).forEach((y) => items.push(`<span class="fa-legend-item" style="--legend-color:${ASYMPTOTE_COLOR}">Asímptota horitzontal ${formula(`y=${texNumber(y)}`, false)}</span>`));
    const markedPoints = graphMarkedPoints(analysis);
    [
      ["x-intercept", "Tall amb l'eix X", POINT_COLORS.xIntercept],
      ["y-intercept", "Tall amb l'eix Y", POINT_COLORS.yIntercept],
      ["both-intercepts", "Tall amb els eixos X i Y", POINT_COLORS.bothIntercepts],
      ["maximum", "Màxim relatiu", POINT_COLORS.maximum],
      ["minimum", "Mínim relatiu", POINT_COLORS.minimum],
      ["removable", "Discontinuïtat evitable", POINT_COLORS.removable],
      ["angular", "Punt angulós", POINT_COLORS.angular],
    ].forEach(([kind, label, color]) => {
      if (markedPoints.some((point) => point.kind === kind)) items.push(`<span class="fa-legend-item fa-legend-item--point${kind === "removable" ? " fa-legend-item--open" : ""}" style="--legend-color:${color}">${label}</span>`);
    });
    container.innerHTML = items.join("");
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

  function initialGraphXWindow(analysis) {
    const defaultWindow = { xMin: -10, xMax: 10 };
    const relevant = [
      ...analysis.roots,
      ...analysis.model.joins,
      ...analysis.specialPoints.map((point) => point.x),
      ...analysis.criticalPoints,
      ...finiteDomainBoundaries(analysis.model),
    ].filter(Number.isFinite);
    if (!relevant.length) return defaultWindow;
    const fitPiecewiseWindow = analysis.model.mode === "piecewise";
    if (!fitPiecewiseWindow && relevant.every((x) => x >= defaultWindow.xMin && x <= defaultWindow.xMax)) return defaultWindow;
    const minimum = Math.min(...relevant);
    const maximum = Math.max(...relevant);
    const center = (minimum + maximum) / 2;
    const minimumSpan = fitPiecewiseWindow ? 8 : 20;
    const span = Math.max(minimumSpan, (maximum - minimum) * 1.4 + 4);
    return { xMin: center - span / 2, xMax: center + span / 2 };
  }

  // Vista prèvia en notació matemàtica de l'expressió que s'escriu, abans d'analitzar-la.
  // Treu els parèntesis sobrers; el punt de multiplicació ja el compacta `toTex`.
  function previewNodeTex(node) {
    return toTex(node, "auto");
  }

  function expressionPreviewTex(value, options) {
    if (!String(value || "").trim()) return "";
    const previous = allowParameters;
    allowParameters = Boolean(options && options.parameters);
    try {
      return previewNodeTex(parseExpression(value).node);
    } finally {
      allowParameters = previous;
    }
  }

  function piecewisePreviewTex(config) {
    const count = config.count;
    const a = Number(config.break1);
    const b = Number(config.break2);
    if (String(config.break1).trim() === "" || !Number.isFinite(a) || (count === 3 && (String(config.break2).trim() === "" || !Number.isFinite(b)))) {
      throw new Error("Els punts de canvi han de ser nombres reals.");
    }
    if (count === 3 && !(a < b)) throw new Error("El segon punt de canvi ha de ser més gran que el primer.");
    const intervals = piecewiseIntervals(config);
    const rows = config.expressions.slice(0, count).map((expression, index) => {
      if (!String(expression || "").trim()) throw new Error(`Falta l'expressió del tram ${index + 1}.`);
      let tex;
      try {
        tex = previewNodeTex(parseExpression(expression).node);
      } catch (error) {
        throw new Error(`Tram ${index + 1}: ${error.message}`);
      }
      return `${tex},& ${intervalConditionTex(intervals[index])}`;
    });
    return `\\begin{dcases}${rows.join("\\\\[3pt]")}\\end{dcases}`;
  }

  function renderPreviewMath(element, tex) {
    if (window.katex && typeof window.katex.render === "function") {
      window.katex.render(tex, element, { displayMode: true, throwOnError: false });
      return;
    }
    element.textContent = `\\[${tex}\\]`;
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(element, { delimiters: [{ left: "\\[", right: "\\]", display: true }], throwOnError: false });
    }
  }

  // Crea la vista prèvia després de `anchor` i l'actualitza cada vegada que canvia una de les entrades.
  // Retorna la funció d'actualització, perquè es pugui cridar quan l'entrada es modifica des del codi.
  // Amb `noteOnly`, el camp ja es veu en notació matemàtica i només cal avisar dels errors.
  function bindLivePreview(anchor, inputs, buildTex, options) {
    if (!anchor) return function () {};
    const noteOnly = Boolean(options && options.noteOnly);
    const container = document.createElement("div");
    container.className = noteOnly ? "fa-live-preview is-note-only" : "fa-live-preview";
    container.setAttribute("aria-live", "polite");
    container.innerHTML = '<span class="fa-live-preview-label">Vista prèvia</span><div class="fa-live-preview-math"></div><p class="fa-live-preview-note" hidden></p>';
    anchor.insertAdjacentElement("afterend", container);
    const mathElement = container.querySelector(".fa-live-preview-math");
    const note = container.querySelector(".fa-live-preview-note");
    let hasFormula = false;
    let timer = null;

    function update() {
      window.clearTimeout(timer);
      let tex = "";
      let problem = "";
      try {
        tex = buildTex();
      } catch (error) {
        problem = error && error.message ? error.message : "Expressió incompleta.";
      }
      if (noteOnly) {
        container.hidden = !problem;
        note.textContent = problem;
        note.hidden = !problem;
        return;
      }
      if (problem) {
        container.classList.toggle("is-stale", hasFormula);
        note.textContent = hasFormula ? `Expressió incompleta o no vàlida: ${problem}` : problem;
        note.hidden = false;
        return;
      }
      container.classList.remove("is-stale");
      if (!tex) {
        mathElement.innerHTML = "";
        hasFormula = false;
        note.textContent = "Escriu una funció per veure-la en notació matemàtica.";
        note.hidden = false;
        return;
      }
      renderPreviewMath(mathElement, tex);
      hasFormula = true;
      note.hidden = true;
    }

    function schedule() {
      window.clearTimeout(timer);
      // En el camp matemàtic els errors apareixen mentre s'omplen les caselles: esperem una mica més.
      timer = window.setTimeout(update, noteOnly ? 700 : 120);
    }

    inputs.filter(Boolean).forEach((input) => {
      input.addEventListener("input", schedule);
      input.addEventListener("change", schedule);
    });
    update();
    return update;
  }

  // Entrada en notació matemàtica (MathLive). El camp matemàtic escriu LaTeX; aquí el traduïm a la
  // sintaxi que entén el motor, amb els parèntesis mínims perquè els passos de l'estudi quedin nets.
  // Cada fragment porta la prioritat: 0 suma, 1 producte o quocient, 2 signe, 3 potència, 4 àtom.
  const INCOMPLETE_INPUT = "Expressió incompleta: omple totes les caselles.";
  const LATEX_SKIPPED_COMMANDS = new Set([",", ";", ":", "!", " ", "quad", "qquad", "displaystyle", "textstyle", "left", "right", "mleft", "mright", "bigl", "bigr", "Bigl", "Bigr", "big", "Big"]);
  const LATEX_BAR_COMMANDS = new Set(["vert", "lvert", "rvert", "mid", "|"]);

  function latexTokens(latex) {
    const source = String(latex || "");
    const tokens = [];
    let index = 0;
    while (index < source.length) {
      const character = source[index];
      if (/\s|~/.test(character)) {
        index += 1;
        continue;
      }
      if (character === "\\") {
        const match = source.slice(index + 1).match(/^([A-Za-z]+|.)/);
        if (!match) break;
        index += 1 + match[1].length;
        const name = match[1];
        if (["left", "right", "mleft", "mright", "bigl", "bigr", "Bigl", "Bigr", "big", "Big"].includes(name) && source[index] === ".") {
          index += 1;
          continue;
        }
        if (LATEX_SKIPPED_COMMANDS.has(name)) continue;
        if (LATEX_BAR_COMMANDS.has(name)) tokens.push({ type: "bar" });
        else if (name === "{" || name === "}") tokens.push({ type: "sym", value: name === "{" ? "(" : ")" });
        else tokens.push({ type: "cmd", value: name });
        continue;
      }
      const number = source.slice(index).match(/^\d+(?:(?:\.|\{,\}|,)\d+)?/);
      if (number) {
        tokens.push({ type: "num", value: number[0].replace(/\{,\}|,/, ".") });
        index += number[0].length;
        continue;
      }
      if (/[A-Za-z]/.test(character)) tokens.push({ type: "letter", value: character });
      else if (character === "|") tokens.push({ type: "bar" });
      else tokens.push({ type: "sym", value: character });
      index += 1;
    }
    return tokens;
  }

  function latexToExpression(latex) {
    if (!String(latex || "").trim()) return "";
    const tokens = latexTokens(latex);
    let position = 0;
    const peek = () => tokens[position];
    const isSym = (token, value) => Boolean(token && token.type === "sym" && token.value === value);
    const isCmd = (token, names) => Boolean(token && token.type === "cmd" && names.includes(token.value));
    const wrap = (fragment, minimum) => (fragment.p >= minimum ? fragment.s : `(${fragment.s})`);

    function expectSym(value) {
      if (!isSym(peek(), value)) throw new Error(INCOMPLETE_INPUT);
      position += 1;
    }

    function readName() {
      expectSym("{");
      let name = "";
      while (peek() && !isSym(peek(), "}")) {
        const token = tokens[position];
        name += token.value || "";
        position += 1;
      }
      expectSym("}");
      return name;
    }

    function parseSequence(isStop) {
      const parts = [];
      let pendingFactor = false;
      let hasSum = false;
      let hasProduct = false;
      let leadingSign = false;
      let factors = 0;
      let lastFragment = null;
      while (position < tokens.length && !isStop(peek())) {
        const token = peek();
        if (isSym(token, "+") || isSym(token, "-")) {
          if (!parts.length) leadingSign = true;
          else if (!["+", "-", "*", "/"].includes(parts[parts.length - 1])) hasSum = true;
          parts.push(token.value);
          position += 1;
          pendingFactor = false;
          continue;
        }
        if (isSym(token, "*") || isCmd(token, ["cdot", "times", "ast"])) {
          parts.push("*");
          hasProduct = true;
          position += 1;
          pendingFactor = false;
          continue;
        }
        if (isSym(token, "/") || isCmd(token, ["div"])) {
          parts.push("/");
          hasProduct = true;
          position += 1;
          pendingFactor = false;
          continue;
        }
        let fragment = parsePostfix(parseAtom());
        if (pendingFactor) {
          parts.push("*");
          hasProduct = true;
        }
        if (fragment.p < 1 && (pendingFactor || hasProduct)) fragment = { s: `(${fragment.s})`, p: 4 };
        if (fragment.p < 3 && parts[parts.length - 1] === "/") fragment = { s: `(${fragment.s})`, p: 4 };
        parts.push(fragment.s);
        factors += 1;
        lastFragment = fragment;
        pendingFactor = true;
      }
      if (!parts.length || ["+", "-", "*", "/"].includes(parts[parts.length - 1])) throw new Error(INCOMPLETE_INPUT);
      let precedence;
      if (hasSum) precedence = 0;
      else if (hasProduct) precedence = 1;
      else if (leadingSign) precedence = 2;
      else precedence = factors === 1 ? lastFragment.p : 1;
      return { s: parts.join(""), p: precedence };
    }

    function parseGroup() {
      expectSym("{");
      if (isSym(peek(), "}")) throw new Error(INCOMPLETE_INPUT);
      const inner = parseSequence((token) => isSym(token, "}"));
      expectSym("}");
      return inner;
    }

    function parseArgument() {
      if (isSym(peek(), "{")) return parseGroup();
      if (!peek()) throw new Error(INCOMPLETE_INPUT);
      return parseAtom();
    }

    function parsePostfix(base) {
      let fragment = base;
      while (isSym(peek(), "^")) {
        position += 1;
        const exponent = parseArgument();
        fragment = { s: `${wrap(fragment, 4)}^${wrap(exponent, 2)}`, p: 3 };
      }
      if (isSym(peek(), "_") || isSym(peek(), "'")) {
        throw new Error("Els subíndexs i les primes no formen part d'una funció d'una variable.");
      }
      return fragment;
    }

    function parseFunctionArgument() {
      const token = peek();
      if (!token) throw new Error(INCOMPLETE_INPUT);
      if (isSym(token, "(") || isSym(token, "[")) {
        const close = token.value === "(" ? ")" : "]";
        position += 1;
        if (isSym(peek(), close)) throw new Error(INCOMPLETE_INPUT);
        const inner = parseSequence((current) => isSym(current, close));
        expectSym(close);
        return inner.s;
      }
      if (isSym(token, "{")) return parseGroup().s;
      return parsePostfix(parseAtom()).s;
    }

    function applyFunction(name) {
      let power = null;
      let base = null;
      if (name === "log" && isSym(peek(), "_")) {
        position += 1;
        base = parseArgument().s;
      }
      if (isSym(peek(), "^")) {
        position += 1;
        power = parseArgument();
      }
      const argument = parseFunctionArgument();
      let call;
      if (name === "ln") call = `log(${argument})`;
      else if (name === "log") call = `log(${argument},${base || 10})`;
      else if (name === "exp") call = `exp(${argument})`;
      else if (name === "abs") call = `abs(${argument})`;
      else if (name === "sqrt") call = `sqrt(${argument})`;
      else throw new Error(`La funció «${name}» queda fora de l'abast de l'eina.`);
      return power ? { s: `${call}^${wrap(power, 2)}`, p: 3 } : { s: call, p: 4 };
    }

    function parseAtom() {
      const token = peek();
      if (!token) throw new Error(INCOMPLETE_INPUT);
      if (token.type === "num") {
        position += 1;
        return { s: token.value, p: 4 };
      }
      if (token.type === "letter") {
        position += 1;
        return { s: token.value, p: 4 };
      }
      if (token.type === "bar") {
        position += 1;
        if (peek() && peek().type === "bar") throw new Error(INCOMPLETE_INPUT);
        const inner = parseSequence((current) => current.type === "bar");
        if (!peek()) throw new Error(INCOMPLETE_INPUT);
        position += 1;
        return { s: `abs(${inner.s})`, p: 4 };
      }
      if (isSym(token, "(") || isSym(token, "[")) {
        const close = token.value === "(" ? ")" : "]";
        position += 1;
        if (isSym(peek(), close)) throw new Error(INCOMPLETE_INPUT);
        const inner = parseSequence((current) => isSym(current, close));
        expectSym(close);
        return { s: `(${inner.s})`, p: 4 };
      }
      if (isSym(token, "{")) {
        const inner = parseGroup();
        return inner.p >= 3 ? inner : { s: `(${inner.s})`, p: 4 };
      }
      if (token.type === "cmd") {
        position += 1;
        const name = token.value;
        if (name === "pi") return { s: "pi", p: 4 };
        if (name === "exponentialE") return { s: "e", p: 4 };
        if (name === "placeholder") throw new Error(INCOMPLETE_INPUT);
        if (["frac", "dfrac", "tfrac", "cfrac"].includes(name)) {
          const numerator = parseArgument();
          const denominator = parseArgument();
          return { s: `${wrap(numerator, 1)}/${wrap(denominator, 3)}`, p: 1 };
        }
        if (name === "sqrt") {
          if (isSym(peek(), "[")) {
            position += 1;
            if (isSym(peek(), "]")) throw new Error(INCOMPLETE_INPUT);
            const rootIndex = parseSequence((current) => isSym(current, "]"));
            expectSym("]");
            const radicand = parseArgument();
            return rootIndex.s === "2"
              ? { s: `sqrt(${radicand.s})`, p: 4 }
              : { s: `root(${rootIndex.s},${radicand.s})`, p: 4 };
          }
          return { s: `sqrt(${parseArgument().s})`, p: 4 };
        }
        if (["ln", "log", "exp"].includes(name)) return applyFunction(name);
        if (name === "lg") return applyFunction("log");
        if (["mathrm", "operatorname", "text", "mathit", "textrm", "mathbf"].includes(name)) {
          const word = readName().trim();
          if (word === "e") return { s: "e", p: 4 };
          if (["ln", "log", "exp", "abs", "sqrt"].includes(word)) return applyFunction(word);
          throw new Error(`No es pot interpretar «${word}».`);
        }
        throw new Error(`No es pot interpretar l'ordre «\\${name}».`);
      }
      throw new Error(`No es pot interpretar el símbol «${token.value}».`);
    }

    const result = parseSequence(() => false);
    if (position < tokens.length) throw new Error("Revisa els parèntesis: n'hi ha algun sense parella.");
    return result.s;
  }

  // Traducció inversa per mostrar al camp matemàtic els exemples i les expressions escrites com a text.
  function expressionToLatex(value) {
    if (!String(value || "").trim()) return "";
    try {
      return expressionPreviewTex(value, { parameters: true })
        // Treu les claus de {x}^{2}, però deixa un espai si davant hi ha una ordre: \cdot e^{x}, no \cdote^{x}.
        .replace(/(\\[A-Za-z]+)?\{\s*([A-Za-z0-9]+)\s*\}(?=\^)/g, (_match, command, base) => (command ? `${command} ${base}` : base))
        .replace(/\{\s+/g, "{")
        .replace(/\s+/g, " ");
    } catch (_error) {
      return "";
    }
  }

  // Plantilles comunes del teclat virtual i del teclat físic. #0 és la selecció (o una casella buida)
  // i #? una casella: així una funció es pot posar dins d'una altra.
  const MATH_TEMPLATES = {
    paren: "\\left(#0\\right)",
    abs: "\\left|#0\\right|",
    sqrt: "\\sqrt{#0}",
    root: "\\sqrt[#?]{#0}",
    ln: "\\ln\\left(#0\\right)",
    log: "\\log_{#?}\\left(#0\\right)",
    exp: "e^{#?}",
  };

  // Teclat de calculadora científica compartit per tots els camps matemàtics de la pàgina.
  let mathKeyboardConfigured = false;

  function configureMathKeyboard() {
    if (mathKeyboardConfigured) return;
    mathKeyboardConfigured = true;
    const Field = window.customElements.get("math-field");
    try {
      Field.decimalSeparator = ",";
      Field.soundsDirectory = null;
    } catch (_error) {
      // Les opcions globals són opcionals.
    }
    const keyboard = window.mathVirtualKeyboard;
    if (!keyboard) return;
    const key = (latex, tooltip, extra) => ({ latex, tooltip, ...(extra || {}) });
    keyboard.layouts = [{
      label: "f(x)",
      tooltip: "Funcions",
      // Quatre files de nou tecles: x i e, el bloc numèric, les quatre operacions en una columna,
      // les funcions i la navegació. Cada funció deixa una casella on se'n pot niar una altra.
      rows: [
        [
          key("x", "Variable x"), "7", "8", "9",
          key("\\frac{a}{b}", "Fracció", { insert: "\\frac{#@}{#?}" }),
          key("(", "Parèntesis", { insert: MATH_TEMPLATES.paren }), key(")", "Tanca parèntesi"),
          // Després del quadrat, el cursor surt de l'exponent per continuar escrivint.
          key("a^{2}", "Al quadrat", { command: ["insert", "#@^{2}", { selectionMode: "after" }] }),
          "[backspace]",
        ],
        [
          key("e", "Nombre e"), "4", "5", "6",
          key("\\cdot", "Multiplica"),
          // A les tecles de funció es mostra una forma curta (`latex`) i s'insereix la plantilla (`insert`).
          key("a^{b}", "Potència: base i exponent", { insert: "#@^{#?}" }),
          key("e^{x}", "Exponencial de base e", { insert: MATH_TEMPLATES.exp }),
          key("\\sqrt{x}", "Arrel quadrada", { insert: MATH_TEMPLATES.sqrt }),
          key("\\sqrt[n]{x}", "Arrel d'índex n", { insert: MATH_TEMPLATES.root }),
        ],
        [
          "[left]", "1", "2", "3",
          key("-", "Resta"),
          key("|x|", "Valor absolut", { insert: MATH_TEMPLATES.abs }),
          key("\\ln", "Logaritme neperià", { insert: MATH_TEMPLATES.ln }),
          key("\\log_{b}", "Logaritme en base b", { insert: MATH_TEMPLATES.log }),
          "[right]",
        ],
        [
          "[hide-keyboard]", "0", { label: ",", insert: "{,}", tooltip: "Coma decimal" }, "[separator]",
          key("+", "Suma"),
          "[separator]", "[separator]", "[separator]",
          "[return]",
        ],
      ],
    }];
  }

  // Substitueix un camp de text per un camp matemàtic. El camp de text queda amagat i sincronitzat,
  // de manera que la resta del codi el continua llegint i modificant igual que abans.
  function enhanceMathInput(input, options) {
    const settings = options || {};
    if (!input || input.dataset.mathField === "true") return null;
    if (!window.customElements || !window.customElements.get("math-field")) return null;
    configureMathKeyboard();
    let field;
    try {
      const Field = window.customElements.get("math-field");
      field = new Field();
    } catch (_error) {
      return null;
    }
    field.className = "fa-math-field";
    field.setAttribute("aria-label", settings.label || "Funció");
    // MathLive reinicia les opcions en afegir el camp a la pàgina: cal configurar-lo després.
    input.insertAdjacentElement("afterend", field);
    try {
      field.mathVirtualKeyboardPolicy = "auto";
      field.smartFence = true;
      // Les mateixes plantilles que el teclat virtual: en escriure el nom, apareixen les caselles.
      field.inlineShortcuts = {
        ...(field.inlineShortcuts || {}),
        sqrt: MATH_TEMPLATES.sqrt.replace("#0", "#?"),
        root: MATH_TEMPLATES.root.replace("#0", "#?"),
        nroot: MATH_TEMPLATES.root.replace("#0", "#?"),
        cbrt: "\\sqrt[3]{#?}",
        abs: MATH_TEMPLATES.abs.replace("#0", "#?"),
        ln: MATH_TEMPLATES.ln.replace("#0", "#?"),
        log: MATH_TEMPLATES.log.replace("#0", "#?"),
        exp: MATH_TEMPLATES.exp,
      };
      field.menuItems = [];
    } catch (_error) {
      // Algunes opcions poden no existir en versions futures de MathLive.
    }
    input.hidden = true;
    input.dataset.mathField = "true";
    const descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
    let syncing = false;
    const writeInput = (value) => {
      syncing = true;
      descriptor.set.call(input, value);
      syncing = false;
    };
    Object.defineProperty(input, "value", {
      configurable: true,
      get() { return descriptor.get.call(input); },
      set(value) {
        descriptor.set.call(input, value);
        if (syncing) return;
        delete input.dataset.mathError;
        field.setValue(expressionToLatex(value), { silenceNotifications: true });
      },
    });
    field.setValue(expressionToLatex(descriptor.get.call(input)), { silenceNotifications: true });
    field.addEventListener("input", function () {
      const latex = field.getValue("latex");
      try {
        writeInput(latexToExpression(latex));
        delete input.dataset.mathError;
      } catch (error) {
        writeInput(latex);
        input.dataset.mathError = error.message;
      }
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    // En obrir un parèntesi o un valor absolut amb el teclat físic, es posa també el de tancar,
    // amb una casella al mig, igual que al teclat virtual. Cal capturar la tecla abans que MathLive.
    field.addEventListener("keydown", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const template = event.key === "(" ? MATH_TEMPLATES.paren : (event.key === "|" ? MATH_TEMPLATES.abs : null);
      if (!template) return;
      event.preventDefault();
      event.stopPropagation();
      field.executeCommand(["insert", template, { selectionMode: "placeholder" }]);
    }, true);
    field.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && typeof settings.onEnter === "function") {
        event.preventDefault();
        settings.onEnter();
      }
    });
    if (settings.labelElement) {
      settings.labelElement.addEventListener("click", function (event) {
        event.preventDefault();
        field.focus();
      });
    }
    return field;
  }

  function assertMathInput(input, prefix) {
    if (input && input.dataset.mathError) throw new Error(`${prefix || ""}${input.dataset.mathError}`);
  }

  function inputPreviewTex(input, options) {
    assertMathInput(input);
    return expressionPreviewTex(input.value, options);
  }

  function initTool(root) {
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";
    const tabs = Array.from(root.querySelectorAll(".fa-mode-tab"));
    const panels = Array.from(root.querySelectorAll(".fa-mode-panel"));
    const status = root.querySelector("#fa-status");
    const message = root.querySelector("#fa-message");
    const results = root.querySelector("#fa-results");
    const preliminary = root.querySelector("#fa-preliminary");
    const steps = root.querySelector("#fa-steps");
    const canvas = root.querySelector("#fa-graph");
    const legend = root.querySelector("#fa-legend");
    const fitGraphButton = root.querySelector("#fa-fit-graph");
    const zoomInButton = root.querySelector("#fa-zoom-in");
    const zoomOutButton = root.querySelector("#fa-zoom-out");
    let activeMode = "standard";
    let currentAnalysis = null;
    let graphView = { xMin: -10, xMax: 10, yMin: null, yMax: null };
    let graphDrag = null;
    const graphTouches = new Map();
    let touchGesture = null;

    function setMode(mode) {
      activeMode = mode;
      tabs.forEach((tab) => {
        const active = tab.dataset.mode === mode;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => { panel.hidden = panel.id !== `fa-panel-${mode}`; });
      message.hidden = true;
    }

    tabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));

    const standardInput = root.querySelector("#fa-expression");
    const absoluteInput = root.querySelector("#fa-absolute-expression");
    const pieceInputs = ["#fa-piece-1", "#fa-piece-2", "#fa-piece-3"].map((selector) => root.querySelector(selector));
    const labelFor = (input) => root.querySelector(`label[for="${input.id}"]`);
    const mathFields = [standardInput, absoluteInput, ...pieceInputs].map((input, index) => enhanceMathInput(input, {
      label: index === 0 || index === 1 ? "Funció f(x)" : `Tram ${index - 1} de la funció`,
      labelElement: labelFor(input),
      onEnter: () => analyze(),
    }));
    const hasMathFields = mathFields.some(Boolean);
    root.querySelectorAll("[data-math-field-help]").forEach((help) => { help.hidden = !hasMathFields; });
    if (hasMathFields) root.querySelectorAll("#fa-syntax-help").forEach((help) => { help.hidden = true; });
    const updateStandardPreview = bindLivePreview(
      root.querySelector("#fa-panel-standard .fa-input-row"),
      [standardInput],
      () => { const tex = inputPreviewTex(standardInput); return tex && `f(x)=${tex}`; },
      { noteOnly: Boolean(mathFields[0]) },
    );
    const updateAbsolutePreview = bindLivePreview(
      root.querySelector("#fa-panel-absolute .fa-input-row"),
      [absoluteInput],
      () => { const tex = inputPreviewTex(absoluteInput); return tex && `f(x)=${tex}`; },
      { noteOnly: Boolean(mathFields[1]) },
    );
    let updatePiecewisePreview = function () {};

    root.querySelectorAll("[data-example]").forEach((button) => button.addEventListener("click", () => {
      standardInput.value = button.dataset.example;
      updateStandardPreview();
    }));
    root.querySelectorAll("[data-absolute-example]").forEach((button) => button.addEventListener("click", () => {
      absoluteInput.value = button.dataset.absoluteExample;
      updateAbsolutePreview();
    }));

    const pieceExamples = {
      "exercise-a": { count: 2, expressions: ["-x^2+4*x+1", "x^2-2*x+3"], break1: 1, owner1: "right" },
      "exercise-c": { count: 2, expressions: ["3^x", "3/x"], break1: 1, owner1: "left" },
      "quadratic-rational": { count: 2, expressions: ["x^2-5", "(x+3)/(x-2)"], break1: 1, owner1: "right" },
      three: { count: 3, expressions: ["x^2-5", "(x+3)/(x-2)", "2*x"], break1: 1, break2: 3, owner1: "right", owner2: "right" },
    };

    function updatePieceCount(count) {
      const third = root.querySelector(".fa-third-piece");
      third.hidden = Number(count) !== 3;
    }

    root.querySelectorAll('input[name="fa-piece-count"]').forEach((radio) => radio.addEventListener("change", () => updatePieceCount(radio.value)));
    root.querySelectorAll("[data-piece-example]").forEach((button) => button.addEventListener("click", () => {
      const example = pieceExamples[button.dataset.pieceExample];
      root.querySelector(`input[name="fa-piece-count"][value="${example.count}"]`).checked = true;
      updatePieceCount(example.count);
      root.querySelector("#fa-piece-1").value = example.expressions[0];
      root.querySelector("#fa-piece-2").value = example.expressions[1];
      root.querySelector("#fa-piece-3").value = example.expressions[2] || "";
      root.querySelector("#fa-break-1").value = example.break1;
      root.querySelector("#fa-owner-1").value = example.owner1;
      if (example.count === 3) {
        root.querySelector("#fa-break-2").value = example.break2;
        root.querySelector("#fa-owner-2").value = example.owner2;
      }
      updatePiecewisePreview();
    }));

    function readPiecewiseConfig() {
      const count = Number(root.querySelector('input[name="fa-piece-count"]:checked').value);
      return {
        count,
        expressions: [root.querySelector("#fa-piece-1").value, root.querySelector("#fa-piece-2").value, root.querySelector("#fa-piece-3").value],
        break1: root.querySelector("#fa-break-1").value,
        break2: root.querySelector("#fa-break-2").value,
        owner1: root.querySelector("#fa-owner-1").value,
        owner2: root.querySelector("#fa-owner-2").value,
      };
    }

    updatePiecewisePreview = bindLivePreview(
      root.querySelector(".fa-piece-grid"),
      Array.from(root.querySelectorAll("#fa-panel-piecewise input, #fa-panel-piecewise select")),
      () => {
        const config = readPiecewiseConfig();
        pieceInputs.slice(0, config.count).forEach((input, index) => assertMathInput(input, `Tram ${index + 1}: `));
        return `f(x)=${piecewisePreviewTex(config)}`;
      },
    );

    function redraw() {
      if (!currentAnalysis) return;
      const state = drawGraph(currentAnalysis, canvas, graphView.xMin, graphView.xMax, graphView);
      graphView = { xMin: state.xMin, xMax: state.xMax, yMin: state.yMin, yMax: state.yMax };
    }

    function scaledInterval(minimum, maximum, focus, factor, minSpan, maxSpan) {
      const currentSpan = maximum - minimum;
      const nextSpan = Math.min(maxSpan, Math.max(minSpan, currentSpan * factor));
      const effectiveFactor = nextSpan / currentSpan;
      return {
        minimum: focus - (focus - minimum) * effectiveFactor,
        maximum: focus + (maximum - focus) * effectiveFactor,
      };
    }

    function zoomGraph(factor, focus) {
      const state = canvas._functionAnalyzerGraph;
      if (!currentAnalysis || !state) return;
      const focusX = focus && Number.isFinite(focus.x) ? focus.x : (state.xMin + state.xMax) / 2;
      const focusY = focus && Number.isFinite(focus.y) ? focus.y : (state.yMin + state.yMax) / 2;
      const horizontal = scaledInterval(state.xMin, state.xMax, focusX, factor, 1e-4, 1e7);
      const vertical = scaledInterval(state.yMin, state.yMax, focusY, factor, 1e-4, 1e9);
      graphView = {
        xMin: horizontal.minimum,
        xMax: horizontal.maximum,
        yMin: vertical.minimum,
        yMax: vertical.maximum,
      };
      redraw();
      message.hidden = true;
    }

    function graphPointFromEvent(event, state) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const pointerX = (event.clientX - rect.left) * state.width / rect.width;
      const pointerY = (event.clientY - rect.top) * state.height / rect.height;
      if (pointerX < state.margin.left || pointerX > state.margin.left + state.plotWidth || pointerY < state.margin.top || pointerY > state.margin.top + state.plotHeight) return null;
      return {
        x: state.xMin + ((pointerX - state.margin.left) / state.plotWidth) * (state.xMax - state.xMin),
        y: state.yMax - ((pointerY - state.margin.top) / state.plotHeight) * (state.yMax - state.yMin),
      };
    }

    function captureGraphPointer(event) {
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch (_error) {
        // Alguns navegadors antics no permeten capturar punters tàctils sintètics.
      }
    }

    function releaseGraphPointer(event) {
      try {
        if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
      } catch (_error) {
        // La captura ja pot haver acabat si el sistema ha cancel·lat el gest.
      }
    }

    function graphTouchMetrics() {
      const touches = Array.from(graphTouches.values()).slice(0, 2);
      if (touches.length < 2) return null;
      return {
        centerX: (touches[0].clientX + touches[1].clientX) / 2,
        centerY: (touches[0].clientY + touches[1].clientY) / 2,
        distance: Math.max(1, Math.hypot(touches[1].clientX - touches[0].clientX, touches[1].clientY - touches[0].clientY)),
      };
    }

    function rememberGraphTouch(event) {
      graphTouches.set(event.pointerId, {
        pointerId: event.pointerId,
        pointerType: "touch",
        clientX: event.clientX,
        clientY: event.clientY,
      });
    }

    function startGraphDrag(event) {
      if (!currentAnalysis || !canvas._functionAnalyzerGraph || event.button !== 0) return;
      event.preventDefault();
      graphDrag = { pointerId: event.pointerId, clientX: event.clientX, clientY: event.clientY };
      captureGraphPointer(event);
      canvas.classList.add("is-dragging");
      clearGraphTracking(canvas);
    }

    function startGraphInteraction(event) {
      if (!currentAnalysis || !canvas._functionAnalyzerGraph || event.button !== 0) return;
      if (event.pointerType !== "touch") {
        startGraphDrag(event);
        return;
      }
      event.preventDefault();
      rememberGraphTouch(event);
      captureGraphPointer(event);
      if (graphTouches.size === 1) {
        touchGesture = null;
        canvas.classList.add("is-tracking");
        trackGraphPoint(canvas, event);
        return;
      }
      touchGesture = graphTouchMetrics();
      canvas.classList.remove("is-tracking");
      canvas.classList.add("is-dragging");
      clearGraphTracking(canvas);
    }

    function moveGraphTouch(event) {
      if (!graphTouches.has(event.pointerId)) return false;
      event.preventDefault();
      rememberGraphTouch(event);
      if (graphTouches.size === 1) {
        touchGesture = null;
        canvas.classList.remove("is-dragging");
        canvas.classList.add("is-tracking");
        trackGraphPoint(canvas, event);
        return true;
      }

      const nextGesture = graphTouchMetrics();
      const state = canvas._functionAnalyzerGraph;
      const rect = canvas.getBoundingClientRect();
      if (!nextGesture || !state || !rect.width || !rect.height) return true;
      if (!touchGesture) {
        touchGesture = nextGesture;
        return true;
      }

      const focus = graphPointFromEvent({ clientX: touchGesture.centerX, clientY: touchGesture.centerY }, state);
      if (!focus) {
        touchGesture = nextGesture;
        return true;
      }
      const factor = Math.min(2, Math.max(0.5, touchGesture.distance / nextGesture.distance));
      const horizontal = scaledInterval(state.xMin, state.xMax, focus.x, factor, 1e-4, 1e7);
      const vertical = scaledInterval(state.yMin, state.yMax, focus.y, factor, 1e-4, 1e9);
      const cssPlotWidth = state.plotWidth * rect.width / state.width;
      const cssPlotHeight = state.plotHeight * rect.height / state.height;
      const deltaX = nextGesture.centerX - touchGesture.centerX;
      const deltaY = nextGesture.centerY - touchGesture.centerY;
      const xShift = -deltaX * (horizontal.maximum - horizontal.minimum) / cssPlotWidth;
      const yShift = deltaY * (vertical.maximum - vertical.minimum) / cssPlotHeight;
      graphView = {
        xMin: horizontal.minimum + xShift,
        xMax: horizontal.maximum + xShift,
        yMin: vertical.minimum + yShift,
        yMax: vertical.maximum + yShift,
      };
      touchGesture = nextGesture;
      redraw();
      return true;
    }

    function moveGraph(event) {
      if (event.pointerType === "touch" && moveGraphTouch(event)) return;
      if (!graphDrag || graphDrag.pointerId !== event.pointerId) {
        trackGraphPoint(canvas, event);
        return;
      }
      event.preventDefault();
      const state = canvas._functionAnalyzerGraph;
      const rect = canvas.getBoundingClientRect();
      if (!state || !rect.width || !rect.height) return;
      const deltaX = (event.clientX - graphDrag.clientX) * state.width / rect.width;
      const deltaY = (event.clientY - graphDrag.clientY) * state.height / rect.height;
      graphDrag.clientX = event.clientX;
      graphDrag.clientY = event.clientY;
      const xShift = -deltaX * (state.xMax - state.xMin) / state.plotWidth;
      const yShift = deltaY * (state.yMax - state.yMin) / state.plotHeight;
      graphView = {
        xMin: state.xMin + xShift,
        xMax: state.xMax + xShift,
        yMin: state.yMin + yShift,
        yMax: state.yMax + yShift,
      };
      redraw();
    }

    function endGraphDrag(event) {
      if (!graphDrag || graphDrag.pointerId !== event.pointerId) return;
      graphDrag = null;
      releaseGraphPointer(event);
      canvas.classList.remove("is-dragging");
    }

    function endGraphInteraction(event, cancelled) {
      if (event.pointerType !== "touch" || !graphTouches.has(event.pointerId)) {
        endGraphDrag(event);
        return;
      }
      graphTouches.delete(event.pointerId);
      releaseGraphPointer(event);
      if (graphTouches.size >= 2) {
        touchGesture = graphTouchMetrics();
        return;
      }
      canvas.classList.remove("is-dragging");
      touchGesture = null;
      if (graphTouches.size === 1 && !cancelled) {
        const remainingTouch = Array.from(graphTouches.values())[0];
        canvas.classList.add("is-tracking");
        trackGraphPoint(canvas, remainingTouch);
        return;
      }
      canvas.classList.remove("is-tracking");
      if (cancelled) clearGraphTracking(canvas);
    }

    function analyze() {
      status.textContent = "Calculant…";
      root.querySelector("#fa-analyze").disabled = true;
      message.hidden = true;
      results.hidden = true;
      window.setTimeout(function () {
        try {
          let model;
          if (activeMode === "standard") {
            assertMathInput(standardInput);
            model = makeStandardModel(standardInput.value);
          } else if (activeMode === "piecewise") {
            const config = readPiecewiseConfig();
            pieceInputs.slice(0, config.count).forEach((input, index) => assertMathInput(input, `Tram ${index + 1}: `));
            model = makePiecewiseModel(config);
          } else {
            assertMathInput(absoluteInput);
            model = makeAbsoluteModel(absoluteInput.value);
          }
          currentAnalysis = createAnalysis(model);
          graphView = { ...initialGraphXWindow(currentAnalysis), yMin: null, yMax: null };
          root.querySelector("#fa-result-title").innerHTML = `Estudi de ${formula(`f(x)=${model.sourceTex}`, false)}`;
          preliminary.innerHTML = model.preliminary;
          renderSteps(currentAnalysis, steps);
          root.querySelector("#fa-expand-all").textContent = "Desplega tots els passos";
          renderLegend(currentAnalysis, legend);
          results.hidden = false;
          renderMath(results);
          redraw();
          status.textContent = "Estudi completat.";
          results.scrollIntoView({ behavior: "smooth", block: "start" });
        } catch (error) {
          currentAnalysis = null;
          message.textContent = error && error.message ? error.message : "No s'ha pogut completar l'estudi.";
          message.hidden = false;
          status.textContent = "";
        } finally {
          root.querySelector("#fa-analyze").disabled = false;
        }
      }, 20);
    }

    root.querySelector("#fa-analyze").addEventListener("click", analyze);
    fitGraphButton.addEventListener("click", function () {
      if (!currentAnalysis) return;
      graphView = { ...initialGraphXWindow(currentAnalysis), yMin: null, yMax: null };
      redraw();
      message.hidden = true;
    });
    zoomInButton.addEventListener("click", () => zoomGraph(0.7));
    zoomOutButton.addEventListener("click", () => zoomGraph(1.4));
    canvas.addEventListener("wheel", function (event) {
      const state = canvas._functionAnalyzerGraph;
      if (!currentAnalysis || !state) return;
      const focus = graphPointFromEvent(event, state);
      if (!focus) return;
      event.preventDefault();
      zoomGraph(event.deltaY < 0 ? 0.84 : 1.19, focus);
    }, { passive: false });
    canvas.addEventListener("pointerdown", startGraphInteraction);
    canvas.addEventListener("pointermove", moveGraph);
    canvas.addEventListener("pointerup", (event) => endGraphInteraction(event, false));
    canvas.addEventListener("pointercancel", (event) => endGraphInteraction(event, true));
    canvas.addEventListener("lostpointercapture", function (event) {
      if (event.pointerType === "touch" && graphTouches.has(event.pointerId)) {
        graphTouches.delete(event.pointerId);
        touchGesture = graphTouchMetrics();
      } else if (graphDrag && graphDrag.pointerId === event.pointerId) graphDrag = null;
      if (!graphDrag && graphTouches.size < 2) canvas.classList.remove("is-dragging");
    });
    canvas.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch" && !graphDrag) clearGraphTracking(canvas);
    });
    root.querySelector("#fa-expand-all").addEventListener("click", function (event) {
      const details = Array.from(root.querySelectorAll(".fa-step"));
      const shouldOpen = details.some((detail) => !detail.open);
      details.forEach((detail) => { detail.open = shouldOpen; });
      event.currentTarget.textContent = shouldOpen ? "Plega tots els passos" : "Desplega tots els passos";
    });
    root.querySelector("#fa-reset").addEventListener("click", function () {
      root.querySelector("#fa-expression").value = "x^3-3*x^2-9*x+27";
      root.querySelector("#fa-absolute-expression").value = "abs(x^2+2*x-3)";
      root.querySelector('input[name="fa-piece-count"][value="2"]').checked = true;
      updatePieceCount(2);
      root.querySelector("[data-piece-example='exercise-a']").click();
      updateStandardPreview();
      updateAbsolutePreview();
      graphView = { xMin: -10, xMax: 10, yMin: null, yMax: null };
      graphDrag = null;
      graphTouches.clear();
      touchGesture = null;
      canvas.classList.remove("is-dragging", "is-tracking");
      results.hidden = true;
      message.hidden = true;
      status.textContent = "";
      currentAnalysis = null;
      canvas._functionAnalyzerGraph = null;
      clearGraphTracking(canvas);
      setMode("standard");
    });
    root.querySelectorAll('input[type="text"]').forEach((input) => input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") analyze();
    }));
    let resizeTimer;
    window.addEventListener("resize", function () {
      if (!currentAnalysis) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(redraw, 120);
    });
    const themeObserver = new MutationObserver(function () {
      if (currentAnalysis) redraw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
  }

  const publicApi = {
    normalizeExpression,
    parseExpression,
    deriveExpressionStudy,
    polynomialCoefficients,
    polynomialRealRoots,
    makeStandardModel,
    makePiecewiseModel,
    makeAbsoluteModel,
    createAnalysis,
    expressionPreviewTex,
    bindLivePreview,
    latexToExpression,
    expressionToLatex,
    enhanceMathInput,
    assertMathInput,
    inputPreviewTex,
  };
  window.FunctionAnalyzer = publicApi;
  initTool(document.getElementById("function-analyzer"));
}());
