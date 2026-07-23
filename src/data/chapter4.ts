import { Chapter } from '../types';

export const chapter4: Chapter = {
  id: 4,
  title: "Limites",
  sections: [
    {
      title: "4.1 Noção Intuitiva de Limite",
      content: [
        "O conceito de **limite** descreve o comportamento de uma função quando a variável independente se aproxima de um determinado valor.",
        "**Notação:** $\\lim_{x \\to a} f(x) = L$",
        "Lê-se: \"o limite de $f(x)$ quando $x$ tende a $a$ é igual a $L$\".",
        "**Interpretação:** Conforme $x$ se aproxima de $a$ (sem necessariamente atingi-lo), os valores de $f(x)$ se aproximam de $L$.",
        "**Definição Formal (Épsilon-Delta):**",
        "$\\lim_{x \\to a} f(x) = L$ se, para todo $\\varepsilon > 0$, existe $\\delta > 0$ tal que:",
        "$0 < |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon$",
        "**Observação Importante:** O limite de $f(x)$ quando $x \\to a$ independe do valor de $f(a)$. O que importa é o comportamento de $f$ nas vizinhanças de $a$.",
        "**Limites Laterais:**",
        "• **Limite à esquerda:** $\\lim_{x \\to a^-} f(x) = L^-$ (quando $x$ se aproxima de $a$ por valores menores que $a$)",
        "• **Limite à direita:** $\\lim_{x \\to a^+} f(x) = L^+$ (quando $x$ se aproxima de $a$ por valores maiores que $a$)",
        "**Teorema:** $\\lim_{x \\to a} f(x) = L$ existe se, e somente se, $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$"
      ]
    },
    {
      title: "4.2 Propriedades dos Limites",
      content: [
        "Sejam $\\lim_{x \\to a} f(x) = L$ e $\\lim_{x \\to a} g(x) = M$. Então:",
        "**1. Limite de uma Constante:**",
        "$\\lim_{x \\to a} c = c$",
        "**2. Limite da Identidade:**",
        "$\\lim_{x \\to a} x = a$",
        "**3. Soma/Diferença:**",
        "$\\lim_{x \\to a} [f(x) \\pm g(x)] = L \\pm M$",
        "**4. Produto:**",
        "$\\lim_{x \\to a} [f(x) \\cdot g(x)] = L \\cdot M$",
        "**5. Constante vezes função:**",
        "$\\lim_{x \\to a} [c \\cdot f(x)] = c \\cdot L$",
        "**6. Quociente:**",
        "$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{L}{M}$, se $M \\neq 0$",
        "**7. Potência:**",
        "$\\lim_{x \\to a} [f(x)]^n = L^n$",
        "**8. Raiz:**",
        "$\\lim_{x \\to a} \\sqrt[n]{f(x)} = \\sqrt[n]{L}$ (com restrições para $n$ par)",
        "**9. Composição:**",
        "Se $\\lim_{x \\to a} g(x) = L$ e $f$ é contínua em $L$, então:",
        "$\\lim_{x \\to a} f(g(x)) = f(L)$"
      ]
    },
    {
      title: "4.3 Indeterminações",
      content: [
        "Quando a aplicação direta das propriedades resulta em expressões sem sentido, temos uma **indeterminação**.",
        "**Principais Formas Indeterminadas:**",
        "• $\\frac{0}{0}$ — a mais comum",
        "• $\\frac{\\infty}{\\infty}$",
        "• $0 \\cdot \\infty$",
        "• $\\infty - \\infty$",
        "• $0^0$",
        "• $1^\\infty$",
        "• $\\infty^0$",
        "**Técnicas para Resolver Indeterminações:**",
        "**1. Fatoração:** Útil para $\\frac{0}{0}$ em funções polinomiais.",
        "Exemplo: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x-2)(x+2)}{x-2} = \\lim_{x \\to 2} (x+2) = 4$",
        "**2. Racionalização:** Útil quando há radicais.",
        "**3. Mudança de variável:** Substitui-se $x$ por outra expressão.",
        "**4. Regra de L'Hôpital:** Para $\\frac{0}{0}$ ou $\\frac{\\infty}{\\infty}$:",
        "$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$ (se o limite do lado direito existir)",
        "**5. Limites Fundamentais:** Uso de limites conhecidos."
      ]
    },
    {
      title: "4.4 Limites Fundamentais",
      content: [
        "**Limite Trigonométrico Fundamental:**",
        "$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ (com $x$ em radianos)",
        "**Consequências:**",
        "• $\\lim_{x \\to 0} \\frac{x}{\\sin x} = 1$",
        "• $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$",
        "• $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$",
        "• $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x} = 0$",
        "**Limite Exponencial Fundamental:**",
        "$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e \\approx 2,71828...$",
        "**Variações:**",
        "• $\\lim_{x \\to 0} (1 + x)^{\\frac{1}{x}} = e$",
        "• $\\lim_{x \\to \\infty} \\left(1 + \\frac{k}{x}\\right)^x = e^k$",
        "• $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$",
        "• $\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1$",
        "• $\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a$"
      ]
    },
    {
      title: "4.5 Limites no Infinito e Limites Infinitos",
      content: [
        "**Limites no Infinito:** Comportamento de $f(x)$ quando $x \\to \\pm\\infty$.",
        "**Resultados Básicos:**",
        "• $\\lim_{x \\to +\\infty} \\frac{1}{x^n} = 0$ (para $n > 0$)",
        "• $\\lim_{x \\to +\\infty} x^n = +\\infty$ (para $n > 0$)",
        "• $\\lim_{x \\to +\\infty} a^x = +\\infty$ se $a > 1$; $= 0$ se $0 < a < 1$",
        "**Funções Racionais:** Para $\\frac{P(x)}{Q(x)}$ quando $x \\to \\pm\\infty$:",
        "• Se $\\text{grau}(P) < \\text{grau}(Q)$: limite = 0",
        "• Se $\\text{grau}(P) = \\text{grau}(Q)$: limite = razão dos coeficientes líderes",
        "• Se $\\text{grau}(P) > \\text{grau}(Q)$: limite = $\\pm\\infty$",
        "**Limites Infinitos:** Quando $f(x) \\to \\pm\\infty$.",
        "Exemplo: $\\lim_{x \\to 0^+} \\frac{1}{x} = +\\infty$ e $\\lim_{x \\to 0^-} \\frac{1}{x} = -\\infty$",
        "**Assíntotas:**",
        "• **Vertical:** $x = a$ é assíntota vertical se $\\lim_{x \\to a} f(x) = \\pm\\infty$",
        "• **Horizontal:** $y = b$ é assíntota horizontal se $\\lim_{x \\to \\pm\\infty} f(x) = b$"
      ]
    },
    {
      title: "4.6 Continuidade",
      content: [
        "Uma função $f$ é **contínua** em $x = a$ se:",
        "1. $f(a)$ está definido",
        "2. $\\lim_{x \\to a} f(x)$ existe",
        "3. $\\lim_{x \\to a} f(x) = f(a)$",
        "**Tipos de Descontinuidade:**",
        "• **Removível:** O limite existe, mas $f(a)$ não existe ou $f(a) \\neq \\lim f(x)$",
        "• **Salto:** Os limites laterais existem mas são diferentes",
        "• **Essencial (infinita):** Pelo menos um limite lateral é infinito",
        "**Funções Contínuas:**",
        "• Polinômios são contínuos em todo $\\mathbb{R}$",
        "• Funções racionais são contínuas em seu domínio",
        "• Funções trigonométricas, exponenciais e logarítmicas são contínuas em seus domínios",
        "**Teoremas Importantes:**",
        "• **Teorema do Valor Intermediário:** Se $f$ é contínua em $[a, b]$ e $k$ está entre $f(a)$ e $f(b)$, existe $c \\in ]a, b[$ tal que $f(c) = k$.",
        "• **Teorema de Weierstrass:** Se $f$ é contínua em $[a, b]$, então $f$ atinge máximo e mínimo nesse intervalo."
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Limite por Fatoração",
      problem: "Calcule $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$",
      solution: [
        "Substituindo diretamente: $\\frac{9 - 9}{3 - 3} = \\frac{0}{0}$ (indeterminação)",
        "Fatorando o numerador:",
        "$\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} \\frac{(x-3)(x+3)}{x - 3}$",
        "Simplificando (para $x \\neq 3$):",
        "$= \\lim_{x \\to 3} (x + 3) = 3 + 3 = 6$"
      ]
    },
    {
      id: 2,
      title: "Limite por Racionalização",
      problem: "Calcule $\\lim_{x \\to 0} \\frac{\\sqrt{x+4} - 2}{x}$",
      solution: [
        "Temos $\\frac{0}{0}$. Multiplicamos pelo conjugado:",
        "$\\lim_{x \\to 0} \\frac{\\sqrt{x+4} - 2}{x} \\cdot \\frac{\\sqrt{x+4} + 2}{\\sqrt{x+4} + 2}$",
        "$= \\lim_{x \\to 0} \\frac{(x+4) - 4}{x(\\sqrt{x+4} + 2)}$",
        "$= \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+4} + 2)}$",
        "$= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x+4} + 2}$",
        "$= \\frac{1}{\\sqrt{4} + 2} = \\frac{1}{4}$"
      ]
    },
    {
      id: 3,
      title: "Limite Trigonométrico",
      problem: "Calcule $\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$",
      solution: [
        "Multiplicamos e dividimos por 3:",
        "$\\lim_{x \\to 0} \\frac{\\sin(3x)}{x} = \\lim_{x \\to 0} \\frac{\\sin(3x)}{3x} \\cdot 3$",
        "Fazendo $u = 3x$, quando $x \\to 0$, temos $u \\to 0$:",
        "$= 3 \\cdot \\lim_{u \\to 0} \\frac{\\sin u}{u} = 3 \\cdot 1 = 3$"
      ]
    },
    {
      id: 4,
      title: "Limite Exponencial",
      problem: "Calcule $\\lim_{x \\to +\\infty} \\left(1 + \\frac{2}{x}\\right)^x$",
      solution: [
        "Reescrevemos usando o limite fundamental:",
        "$\\lim_{x \\to +\\infty} \\left(1 + \\frac{2}{x}\\right)^x$",
        "Fazendo $u = \\frac{x}{2}$, então $x = 2u$ e quando $x \\to \\infty$, $u \\to \\infty$:",
        "$= \\lim_{u \\to +\\infty} \\left(1 + \\frac{1}{u}\\right)^{2u}$",
        "$= \\lim_{u \\to +\\infty} \\left[\\left(1 + \\frac{1}{u}\\right)^u\\right]^2$",
        "$= e^2$"
      ]
    },
    {
      id: 5,
      title: "Limite no Infinito",
      problem: "Calcule $\\lim_{x \\to +\\infty} \\frac{3x^2 - 2x + 1}{5x^2 + x - 4}$",
      solution: [
        "Os graus do numerador e denominador são iguais (ambos 2).",
        "Dividimos todos os termos por $x^2$:",
        "$\\lim_{x \\to +\\infty} \\frac{3 - \\frac{2}{x} + \\frac{1}{x^2}}{5 + \\frac{1}{x} - \\frac{4}{x^2}}$",
        "Quando $x \\to +\\infty$: $\\frac{2}{x} \\to 0$, $\\frac{1}{x} \\to 0$, etc.",
        "$= \\frac{3 - 0 + 0}{5 + 0 - 0} = \\frac{3}{5}$"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "O limite $\\lim_{x \\to 2} (3x + 1)$ é igual a:",
      options: ["7", "5", "6", "8", "3"],
      correctAnswer: 0,
      explanation: "Substituição direta: $3(2) + 1 = 7$",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "$\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$ é igual a:",
      options: ["2", "0", "1", "indefinido", "$\\infty$"],
      correctAnswer: 0,
      explanation: "$\\frac{(x-1)(x+1)}{x-1} = x + 1 \\to 2$",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "$\\lim_{x \\to 0} \\frac{\\sin 5x}{x}$ é igual a:",
      options: ["5", "1", "0", "$\\frac{1}{5}$", "indefinido"],
      correctAnswer: 0,
      explanation: "$= 5 \\cdot \\lim_{x \\to 0} \\frac{\\sin 5x}{5x} = 5 \\cdot 1 = 5$",
      difficulty: "médio"
    },
    {
      id: 4,
      question: "$\\lim_{x \\to +\\infty} \\frac{2x + 3}{x - 1}$ é igual a:",
      options: ["2", "3", "$\\infty$", "0", "-1"],
      correctAnswer: 0,
      explanation: "Graus iguais, limite = razão dos coeficientes líderes = $\\frac{2}{1} = 2$",
      difficulty: "médio"
    },
    {
      id: 5,
      question: "Se $\\lim_{x \\to a^-} f(x) = 3$ e $\\lim_{x \\to a^+} f(x) = 5$, então $\\lim_{x \\to a} f(x)$:",
      options: ["não existe", "é 3", "é 5", "é 4", "é 8"],
      correctAnswer: 0,
      explanation: "Como os limites laterais são diferentes, o limite bilateral não existe.",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "$\\lim_{x \\to 3} (x^2 - 2x + 1)$ é igual a:",
      options: ["4", "6", "2", "10", "1"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "$\\lim_{x \\to 4} \\frac{x^2 - 16}{x - 4}$ é igual a:",
      options: ["8", "4", "0", "16", "indefinido"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "$\\lim_{x \\to 0} \\frac{x^2 + 3x}{x}$ é igual a:",
      options: ["3", "0", "1", "indefinido", "$\\infty$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "$\\lim_{x \\to 2} \\frac{x^3 - 8}{x - 2}$ é igual a:",
      options: ["12", "8", "6", "4", "24"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 5,
      question: "$\\lim_{x \\to 0} \\frac{\\sin 2x}{\\sin 3x}$ é igual a:",
      options: ["$\\frac{2}{3}$", "$\\frac{3}{2}$", "1", "0", "6"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "$\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$ é igual a:",
      options: ["$\\frac{1}{2}$", "0", "1", "2", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 7,
      question: "$\\lim_{x \\to +\\infty} \\frac{5x^3 + 2x}{3x^3 - x^2}$ é igual a:",
      options: ["$\\frac{5}{3}$", "5", "$\\frac{2}{3}$", "$\\infty$", "0"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "$\\lim_{x \\to +\\infty} \\frac{x + 1}{x^2 + 1}$ é igual a:",
      options: ["0", "1", "$\\infty$", "$\\frac{1}{2}$", "indefinido"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "$\\lim_{x \\to 0} \\frac{\\sqrt{1+x} - 1}{x}$ é igual a:",
      options: ["$\\frac{1}{2}$", "1", "0", "2", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 10,
      question: "$\\lim_{x \\to +\\infty} \\left(1 + \\frac{3}{x}\\right)^x$ é igual a:",
      options: ["$e^3$", "3", "$e$", "1", "$\\infty$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 11,
      question: "$\\lim_{x \\to 0^+} \\frac{1}{x}$ é igual a:",
      options: ["$+\\infty$", "$-\\infty$", "0", "1", "indefinido"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 12,
      question: "$\\lim_{x \\to 0} \\frac{\\tan x}{x}$ é igual a:",
      options: ["1", "0", "$\\infty$", "$\\frac{1}{2}$", "indefinido"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 13,
      question: "$\\lim_{x \\to -\\infty} \\frac{2x}{x + 5}$ é igual a:",
      options: ["2", "-2", "0", "$\\infty$", "-$\\infty$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 14,
      question: "$\\lim_{x \\to 0} \\frac{e^x - 1}{x}$ é igual a:",
      options: ["1", "$e$", "0", "$\\infty$", "$\\frac{1}{e}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 15,
      question: "$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x}$ é igual a:",
      options: ["0", "1", "$\\infty$", "$e$", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 16,
      question: "Se $f(x) = \\frac{|x|}{x}$, então $\\lim_{x \\to 0} f(x)$:",
      options: ["não existe", "é 1", "é -1", "é 0", "é $\\infty$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 17,
      question: "$\\lim_{x \\to 1} \\frac{\\sqrt{x} - 1}{x - 1}$ é igual a:",
      options: ["$\\frac{1}{2}$", "1", "2", "0", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 18,
      question: "$\\lim_{x \\to 0} \\frac{\\sin^2 x}{x^2}$ é igual a:",
      options: ["1", "0", "2", "$\\frac{1}{2}$", "indefinido"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 19,
      question: "$\\lim_{x \\to +\\infty} (\\sqrt{x^2 + x} - x)$ é igual a:",
      options: ["$\\frac{1}{2}$", "0", "1", "$\\infty$", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 20,
      question: "A função $f(x) = \\frac{x^2 - 4}{x - 2}$ é contínua em $x = 2$?",
      options: ["Não, tem descontinuidade removível", "Sim", "Não, tem salto", "Não, tem descontinuidade essencial", "Depende"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 21,
      question: "$\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x}$ é igual a:",
      options: ["1", "0", "$e$", "$\\infty$", "$\\frac{1}{e}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 22,
      question: "$\\lim_{x \\to 0} x \\cdot \\sin\\left(\\frac{1}{x}\\right)$ é igual a:",
      options: ["0", "1", "indefinido", "$\\infty$", "-1"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 23,
      question: "$\\lim_{x \\to \\pi} \\frac{\\sin x}{x - \\pi}$ é igual a:",
      options: ["-1", "1", "0", "$\\pi$", "indefinido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 24,
      question: "$\\lim_{x \\to +\\infty} \\left(\\frac{x + 2}{x - 1}\\right)^x$ é igual a:",
      options: ["$e^3$", "$e$", "1", "$e^2$", "$\\infty$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 25,
      question: "A função $f(x) = \\frac{1}{x^2}$ tem assíntota vertical em:",
      options: ["$x = 0$", "$x = 1$", "$y = 0$", "não tem", "$x = -1$"],
      correctAnswer: 0,
      difficulty: "fácil"
    }
  ]
};
