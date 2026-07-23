import { Chapter } from '../types';

export const chapter3: Chapter = {
  id: 3,
  title: "Equações",
  sections: [
    {
      title: "3.1 Equação do 1º Grau",
      content: [
        "Uma **equação do 1º grau** (ou linear) na incógnita $x$ tem a forma geral:",
        "$ax + b = 0$, com $a \\neq 0$",
        "**Solução:** $x = -\\frac{b}{a}$",
        "**Propriedades das Equações:**",
        "• Podemos adicionar ou subtrair o mesmo valor em ambos os membros",
        "• Podemos multiplicar ou dividir ambos os membros pelo mesmo valor não-nulo",
        "**Equações Equivalentes:** Duas equações são equivalentes se possuem o mesmo conjunto solução.",
        "**Equação Literal:** Contém outras letras além da incógnita (parâmetros).",
        "**Exemplo:** Resolver $3x - 7 = 2x + 5$",
        "$3x - 2x = 5 + 7$",
        "$x = 12$",
        "**Sistemas de Equações Lineares:**",
        "Um sistema de duas equações e duas incógnitas:",
        "$\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases}$",
        "**Métodos de Resolução:**",
        "• Substituição",
        "• Adição (eliminação)",
        "• Comparação",
        "• Regra de Cramer (usando determinantes)"
      ]
    },
    {
      title: "3.2 Equação do 2º Grau",
      content: [
        "Uma **equação do 2º grau** na incógnita $x$ tem a forma geral:",
        "$ax^2 + bx + c = 0$, com $a \\neq 0$",
        "**Fórmula de Bhaskara:**",
        "$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$, onde $\\Delta = b^2 - 4ac$",
        "**Análise do Discriminante:**",
        "• $\\Delta > 0$: duas raízes reais e distintas",
        "• $\\Delta = 0$: uma raiz real (dupla ou de multiplicidade 2)",
        "• $\\Delta < 0$: nenhuma raiz real (duas raízes complexas conjugadas)",
        "**Relações de Girard (Soma e Produto):**",
        "Se $x_1$ e $x_2$ são as raízes, então:",
        "• $x_1 + x_2 = -\\frac{b}{a}$",
        "• $x_1 \\cdot x_2 = \\frac{c}{a}$",
        "**Forma Fatorada:** $ax^2 + bx + c = a(x - x_1)(x - x_2)$",
        "**Equações Incompletas:**",
        "• $ax^2 + bx = 0 \\Rightarrow x(ax + b) = 0 \\Rightarrow x = 0$ ou $x = -\\frac{b}{a}$",
        "• $ax^2 + c = 0 \\Rightarrow x^2 = -\\frac{c}{a} \\Rightarrow x = \\pm\\sqrt{-\\frac{c}{a}}$ (se $-\\frac{c}{a} \\geq 0$)",
        "• $ax^2 = 0 \\Rightarrow x = 0$ (raiz dupla)",
        "**Equações Biquadradas:** $ax^4 + bx^2 + c = 0$",
        "Fazemos $y = x^2$, resolvemos $ay^2 + by + c = 0$ e depois voltamos para $x$."
      ]
    },
    {
      title: "3.3 Equações Exponenciais",
      content: [
        "**Equações exponenciais** são aquelas em que a incógnita aparece no expoente.",
        "**Propriedade Fundamental:**",
        "$a^{f(x)} = a^{g(x)} \\Leftrightarrow f(x) = g(x)$ (para $a > 0$ e $a \\neq 1$)",
        "**Estratégias de Resolução:**",
        "**1. Redução à mesma base:**",
        "Exemplo: $8^x = 32$",
        "$(2^3)^x = 2^5 \\Rightarrow 2^{3x} = 2^5 \\Rightarrow 3x = 5 \\Rightarrow x = \\frac{5}{3}$",
        "**2. Equações do tipo $a^{2x} + a^x + c = 0$:**",
        "Substituímos $y = a^x$ e resolvemos a equação do 2º grau.",
        "Exemplo: $4^x - 5 \\cdot 2^x + 4 = 0$",
        "$(2^2)^x - 5 \\cdot 2^x + 4 = 0$",
        "$(2^x)^2 - 5 \\cdot 2^x + 4 = 0$",
        "Fazendo $y = 2^x$: $y^2 - 5y + 4 = 0 \\Rightarrow y = 1$ ou $y = 4$",
        "$2^x = 1 \\Rightarrow x = 0$ ou $2^x = 4 \\Rightarrow x = 2$",
        "**3. Aplicação de logaritmos:**",
        "Quando não é possível reduzir à mesma base.",
        "Exemplo: $3^x = 5$",
        "$\\log 3^x = \\log 5 \\Rightarrow x \\log 3 = \\log 5 \\Rightarrow x = \\frac{\\log 5}{\\log 3}$"
      ]
    },
    {
      title: "3.4 Equações Logarítmicas",
      content: [
        "**Equações logarítmicas** são aquelas em que a incógnita aparece no logaritmando ou na base.",
        "**Condições de Existência:**",
        "Para $\\log_a b$: $a > 0$, $a \\neq 1$ e $b > 0$",
        "**Propriedade Fundamental:**",
        "$\\log_a f(x) = \\log_a g(x) \\Leftrightarrow f(x) = g(x)$ (com $f(x) > 0$ e $g(x) > 0$)",
        "**Estratégias de Resolução:**",
        "**1. Aplicação da definição:**",
        "$\\log_a x = b \\Leftrightarrow x = a^b$",
        "Exemplo: $\\log_2 x = 5 \\Rightarrow x = 2^5 = 32$",
        "**2. Uso das propriedades:**",
        "• $\\log_a (xy) = \\log_a x + \\log_a y$",
        "• $\\log_a \\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$",
        "• $\\log_a x^n = n \\cdot \\log_a x$",
        "**3. Equações com logaritmos de ambos os lados:**",
        "Exemplo: $\\log_3(2x - 1) = \\log_3(x + 4)$",
        "$2x - 1 = x + 4 \\Rightarrow x = 5$",
        "Verificação: $2(5) - 1 = 9 > 0$ ✓ e $5 + 4 = 9 > 0$ ✓",
        "**4. Mudança de variável:**",
        "Exemplo: $(\\log x)^2 - 3\\log x + 2 = 0$",
        "Fazendo $y = \\log x$: $y^2 - 3y + 2 = 0 \\Rightarrow y = 1$ ou $y = 2$",
        "$\\log x = 1 \\Rightarrow x = 10$ ou $\\log x = 2 \\Rightarrow x = 100$",
        "**ATENÇÃO:** Sempre verificar se as soluções satisfazem as condições de existência!"
      ]
    },
    {
      title: "3.5 Equações Trigonométricas",
      content: [
        "**Equações trigonométricas** são aquelas que envolvem funções trigonométricas da incógnita.",
        "**Equações Fundamentais:**",
        "**1. $\\sin x = k$ (com $|k| \\leq 1$)**",
        "Se $\\sin \\alpha = k$, então:",
        "$x = \\alpha + 2k\\pi$ ou $x = (\\pi - \\alpha) + 2k\\pi$, $k \\in \\mathbb{Z}$",
        "Forma compacta: $x = (-1)^n \\alpha + n\\pi$, $n \\in \\mathbb{Z}$",
        "**2. $\\cos x = k$ (com $|k| \\leq 1$)**",
        "Se $\\cos \\alpha = k$, então:",
        "$x = \\pm \\alpha + 2k\\pi$, $k \\in \\mathbb{Z}$",
        "**3. $\\tan x = k$ (para qualquer $k \\in \\mathbb{R}$)**",
        "Se $\\tan \\alpha = k$, então:",
        "$x = \\alpha + k\\pi$, $k \\in \\mathbb{Z}$",
        "**Valores Notáveis:**",
        "| Ângulo | $\\sin$ | $\\cos$ | $\\tan$ |",
        "|--------|--------|--------|--------|",
        "| $0$ | $0$ | $1$ | $0$ |",
        "| $\\frac{\\pi}{6}$ | $\\frac{1}{2}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{\\sqrt{3}}{3}$ |",
        "| $\\frac{\\pi}{4}$ | $\\frac{\\sqrt{2}}{2}$ | $\\frac{\\sqrt{2}}{2}$ | $1$ |",
        "| $\\frac{\\pi}{3}$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{2}$ | $\\sqrt{3}$ |",
        "| $\\frac{\\pi}{2}$ | $1$ | $0$ | $\\nexists$ |",
        "**Identidades Úteis:**",
        "• $\\sin^2 x + \\cos^2 x = 1$",
        "• $\\sin 2x = 2\\sin x \\cos x$",
        "• $\\cos 2x = \\cos^2 x - \\sin^2 x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1$"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Equação do 1º Grau com Frações",
      problem: "Resolva a equação $\\frac{2x-1}{3} - \\frac{x+2}{4} = \\frac{x}{6}$",
      solution: [
        "MMC(3, 4, 6) = 12. Multiplicando toda a equação por 12:",
        "$12 \\cdot \\frac{2x-1}{3} - 12 \\cdot \\frac{x+2}{4} = 12 \\cdot \\frac{x}{6}$",
        "$4(2x-1) - 3(x+2) = 2x$",
        "$8x - 4 - 3x - 6 = 2x$",
        "$5x - 10 = 2x$",
        "$3x = 10$",
        "$x = \\frac{10}{3}$"
      ]
    },
    {
      id: 2,
      title: "Equação do 2º Grau - Fórmula de Bhaskara",
      problem: "Resolva $2x^2 - 7x + 3 = 0$",
      solution: [
        "Identificando: $a = 2$, $b = -7$, $c = 3$",
        "$\\Delta = (-7)^2 - 4(2)(3) = 49 - 24 = 25$",
        "$x = \\frac{-(-7) \\pm \\sqrt{25}}{2(2)} = \\frac{7 \\pm 5}{4}$",
        "$x_1 = \\frac{7 + 5}{4} = \\frac{12}{4} = 3$",
        "$x_2 = \\frac{7 - 5}{4} = \\frac{2}{4} = \\frac{1}{2}$",
        "$S = \\left\\{\\frac{1}{2}, 3\\right\\}$"
      ]
    },
    {
      id: 3,
      title: "Equação Exponencial",
      problem: "Resolva $9^x - 10 \\cdot 3^x + 9 = 0$",
      solution: [
        "Note que $9^x = (3^2)^x = (3^x)^2$",
        "Fazendo $y = 3^x$ (com $y > 0$):",
        "$y^2 - 10y + 9 = 0$",
        "$(y - 1)(y - 9) = 0$",
        "$y = 1$ ou $y = 9$",
        "Para $y = 1$: $3^x = 1 = 3^0 \\Rightarrow x = 0$",
        "Para $y = 9$: $3^x = 9 = 3^2 \\Rightarrow x = 2$",
        "$S = \\{0, 2\\}$"
      ]
    },
    {
      id: 4,
      title: "Equação Logarítmica",
      problem: "Resolva $\\log_2(x-1) + \\log_2(x+1) = 3$",
      solution: [
        "Condições de existência: $x - 1 > 0$ e $x + 1 > 0 \\Rightarrow x > 1$",
        "Usando a propriedade do produto:",
        "$\\log_2[(x-1)(x+1)] = 3$",
        "$\\log_2(x^2 - 1) = 3$",
        "Aplicando a definição:",
        "$x^2 - 1 = 2^3 = 8$",
        "$x^2 = 9$",
        "$x = \\pm 3$",
        "Verificando: $x = 3 > 1$ ✓ ; $x = -3 < 1$ ✗",
        "$S = \\{3\\}$"
      ]
    },
    {
      id: 5,
      title: "Equação Trigonométrica",
      problem: "Resolva $2\\sin^2 x - \\sin x - 1 = 0$ para $x \\in [0, 2\\pi]$",
      solution: [
        "Fazendo $y = \\sin x$:",
        "$2y^2 - y - 1 = 0$",
        "$\\Delta = 1 + 8 = 9$",
        "$y = \\frac{1 \\pm 3}{4}$",
        "$y_1 = 1$ ou $y_2 = -\\frac{1}{2}$",
        "Para $\\sin x = 1$: $x = \\frac{\\pi}{2}$",
        "Para $\\sin x = -\\frac{1}{2}$: $x = \\frac{7\\pi}{6}$ ou $x = \\frac{11\\pi}{6}$",
        "$S = \\left\\{\\frac{\\pi}{2}, \\frac{7\\pi}{6}, \\frac{11\\pi}{6}\\right\\}$"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "A solução da equação $5x - 3 = 2x + 9$ é:",
      options: ["$x = 4$", "$x = 2$", "$x = 6$", "$x = 3$", "$x = 12$"],
      correctAnswer: 0,
      explanation: "$5x - 2x = 9 + 3 \\Rightarrow 3x = 12 \\Rightarrow x = 4$",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "As raízes da equação $x^2 - 5x + 6 = 0$ são:",
      options: ["2 e 3", "1 e 6", "-2 e -3", "2 e -3", "-2 e 3"],
      correctAnswer: 0,
      explanation: "$(x-2)(x-3) = 0 \\Rightarrow x = 2$ ou $x = 3$",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "Se $2^{x+1} = 16$, então $x$ é:",
      options: ["3", "4", "2", "5", "8"],
      correctAnswer: 0,
      explanation: "$2^{x+1} = 2^4 \\Rightarrow x + 1 = 4 \\Rightarrow x = 3$",
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "Se $\\log_5 x = 2$, então $x$ é:",
      options: ["25", "10", "32", "5", "2"],
      correctAnswer: 0,
      explanation: "$\\log_5 x = 2 \\Rightarrow x = 5^2 = 25$",
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "A equação $\\cos x = \\frac{1}{2}$, para $x \\in [0, 2\\pi]$, tem soluções:",
      options: ["$\\frac{\\pi}{3}$ e $\\frac{5\\pi}{3}$", "$\\frac{\\pi}{6}$ e $\\frac{5\\pi}{6}$", "$\\frac{\\pi}{4}$ e $\\frac{3\\pi}{4}$", "$\\frac{\\pi}{3}$ e $\\frac{2\\pi}{3}$", "$\\frac{\\pi}{6}$ e $\\frac{11\\pi}{6}$"],
      correctAnswer: 0,
      explanation: "$\\cos x = \\frac{1}{2}$ quando $x = \\frac{\\pi}{3}$ (1º quadrante) ou $x = \\frac{5\\pi}{3}$ (4º quadrante)",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "A solução da equação $\\frac{x}{2} + \\frac{x}{3} = 5$ é:",
      options: ["$x = 6$", "$x = 5$", "$x = 10$", "$x = 3$", "$x = 15$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "O produto das raízes da equação $2x^2 - 6x + 4 = 0$ é:",
      options: ["2", "3", "-2", "4", "-3"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A soma das raízes da equação $x^2 + 4x - 5 = 0$ é:",
      options: ["-4", "4", "5", "-5", "1"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "A equação $x^2 - 6x + 9 = 0$ tem:",
      options: ["uma raiz dupla igual a 3", "duas raízes distintas", "nenhuma raiz real", "raízes 3 e -3", "raízes 1 e 9"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "Se $3^{2x} = 27$, então $x$ é:",
      options: ["$\\frac{3}{2}$", "3", "$\\frac{2}{3}$", "9", "2"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "A solução de $5^{x-1} = 125$ é:",
      options: ["$x = 4$", "$x = 3$", "$x = 2$", "$x = 5$", "$x = 6$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 7,
      question: "Se $4^x + 4^x = 8$, então $x$ é:",
      options: ["$\\frac{3}{2}$", "1", "2", "$\\frac{1}{2}$", "3"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "A solução de $\\log_3(2x + 1) = 2$ é:",
      options: ["$x = 4$", "$x = 5$", "$x = 3$", "$x = 8$", "$x = 2$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "Se $\\log x + \\log 4 = 2$, então $x$ é:",
      options: ["25", "50", "100", "10", "4"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 10,
      question: "A equação $\\sin x = 0$, para $x \\in [0, 2\\pi]$, tem quantas soluções?",
      options: ["3", "2", "1", "4", "infinitas"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 11,
      question: "Se $\\tan x = 1$ e $x \\in [0, \\pi]$, então $x$ é:",
      options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\frac{3\\pi}{4}$", "$\\pi$", "$\\frac{\\pi}{6}$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 12,
      question: "As soluções da equação $x^4 - 5x^2 + 4 = 0$ são:",
      options: ["$\\pm 1$ e $\\pm 2$", "$\\pm 1$ e $\\pm 4$", "$1$ e $4$", "$\\pm 2$ e $\\pm 3$", "$\\pm 1$ apenas"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 13,
      question: "Se $2 \\cdot 4^x - 9 \\cdot 2^x + 4 = 0$, uma das soluções é:",
      options: ["$x = 2$", "$x = 1$", "$x = 0$", "$x = 3$", "$x = 4$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 14,
      question: "A equação $\\log_2 x = \\log_2 3 + \\log_2 5$ tem solução:",
      options: ["$x = 15$", "$x = 8$", "$x = 2$", "$x = 125$", "$x = 6$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 15,
      question: "Se $(\\log_2 x)^2 = 4$, então o produto das soluções é:",
      options: ["1", "4", "16", "$\\frac{1}{4}$", "2"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 16,
      question: "A equação $2\\cos^2 x - 1 = 0$ para $x \\in [0, 2\\pi]$ tem soluções:",
      options: ["$\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$", "$\\frac{\\pi}{3}, \\frac{2\\pi}{3}$", "$0, \\pi, 2\\pi$", "$\\frac{\\pi}{6}, \\frac{5\\pi}{6}$", "$\\frac{\\pi}{2}, \\frac{3\\pi}{2}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 17,
      question: "Quantas raízes reais tem a equação $x^2 + 2x + 5 = 0$?",
      options: ["nenhuma", "uma", "duas", "três", "infinitas"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 18,
      question: "Se $m$ é raiz de $x^2 - 3x + 2 = 0$, então $m^2 - 3m$ vale:",
      options: ["-2", "2", "0", "3", "-3"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 19,
      question: "A equação $e^{2x} - 3e^x + 2 = 0$ tem solução $x$ igual a:",
      options: ["$0$ ou $\\ln 2$", "$1$ ou $2$", "$\\ln 3$ apenas", "$e$ ou $e^2$", "$-1$ ou $1$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 20,
      question: "Se $\\sin x = \\cos x$, com $x \\in [0, 2\\pi]$, então $x$ pode ser:",
      options: ["$\\frac{\\pi}{4}$ ou $\\frac{5\\pi}{4}$", "$0$ ou $\\pi$", "$\\frac{\\pi}{2}$ ou $\\frac{3\\pi}{2}$", "$\\frac{\\pi}{3}$ ou $\\frac{4\\pi}{3}$", "$\\frac{\\pi}{6}$ ou $\\frac{7\\pi}{6}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 21,
      question: "O valor de $x$ que satisfaz $\\log_4 x + \\log_4 (x-6) = 2$ é:",
      options: ["8", "6", "4", "10", "2"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 22,
      question: "Se $5^x = 7$, então $5^{2x}$ é igual a:",
      options: ["49", "14", "35", "25", "12"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 23,
      question: "A equação $|x^2 - 4| = 5$ tem como soluções:",
      options: ["$\\pm 3$ e $\\pm 1$", "$\\pm 3$ apenas", "$\\pm 1$ apenas", "$3$ e $-1$", "$\\pm 9$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 24,
      question: "Se $\\log_a 2 = x$ e $\\log_a 3 = y$, então $\\log_a 12$ é:",
      options: ["$2x + y$", "$x + 2y$", "$xy$", "$x + y + 1$", "$2xy$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 25,
      question: "A equação $\\sin 2x = 1$ para $x \\in [0, 2\\pi]$ tem soluções:",
      options: ["$\\frac{\\pi}{4}$ e $\\frac{5\\pi}{4}$", "$\\frac{\\pi}{2}$ apenas", "$0$ e $\\pi$", "$\\frac{\\pi}{4}$ apenas", "$\\frac{\\pi}{2}$ e $\\frac{3\\pi}{2}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    }
  ]
};
