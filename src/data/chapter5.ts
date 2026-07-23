import { Chapter } from '../types';

export const chapter5: Chapter = {
  id: 5,
  title: "Derivadas",
  sections: [
    {
      title: "5.1 Conceito de Derivada",
      content: [
        "A **derivada** de uma função $f$ em um ponto $x = a$ mede a **taxa de variação instantânea** de $f$ nesse ponto.",
        "**Definição por Limites:**",
        "$f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$",
        "Forma alternativa:",
        "$f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$",
        "**Notações para Derivada:**",
        "• $f'(x)$ — notação de Lagrange",
        "• $\\frac{df}{dx}$ ou $\\frac{dy}{dx}$ — notação de Leibniz",
        "• $Df(x)$ — notação de operador",
        "• $\\dot{y}$ — notação de Newton (para derivadas em relação ao tempo)",
        "**Interpretação Geométrica:**",
        "A derivada $f'(a)$ representa o **coeficiente angular da reta tangente** ao gráfico de $f$ no ponto $(a, f(a))$.",
        "Equação da reta tangente: $y - f(a) = f'(a)(x - a)$",
        "**Interpretação Física:**",
        "Se $s(t)$ representa a posição de um objeto no tempo $t$:",
        "• $v(t) = s'(t)$ é a **velocidade instantânea**",
        "• $a(t) = v'(t) = s''(t)$ é a **aceleração**",
        "**Derivabilidade e Continuidade:**",
        "Se $f$ é derivável em $a$, então $f$ é contínua em $a$. (A recíproca é falsa!)"
      ]
    },
    {
      title: "5.2 Regras de Derivação",
      content: [
        "**Derivadas Básicas:**",
        "• $(c)' = 0$ (constante)",
        "• $(x)' = 1$",
        "• $(x^n)' = n \\cdot x^{n-1}$ (regra da potência)",
        "• $(e^x)' = e^x$",
        "• $(a^x)' = a^x \\cdot \\ln a$",
        "• $(\\ln x)' = \\frac{1}{x}$",
        "• $(\\log_a x)' = \\frac{1}{x \\ln a}$",
        "**Derivadas Trigonométricas:**",
        "• $(\\sin x)' = \\cos x$",
        "• $(\\cos x)' = -\\sin x$",
        "• $(\\tan x)' = \\sec^2 x = \\frac{1}{\\cos^2 x}$",
        "• $(\\cot x)' = -\\csc^2 x$",
        "• $(\\sec x)' = \\sec x \\cdot \\tan x$",
        "• $(\\csc x)' = -\\csc x \\cdot \\cot x$",
        "**Regras de Operação:**",
        "• $(cf)' = c \\cdot f'$ (constante)",
        "• $(f \\pm g)' = f' \\pm g'$ (soma/diferença)",
        "• $(f \\cdot g)' = f' \\cdot g + f \\cdot g'$ (produto)",
        "• $\\left(\\frac{f}{g}\\right)' = \\frac{f' \\cdot g - f \\cdot g'}{g^2}$ (quociente)"
      ]
    },
    {
      title: "5.3 Regra da Cadeia",
      content: [
        "A **Regra da Cadeia** é usada para derivar funções compostas.",
        "Se $y = f(g(x))$, então:",
        "$\\frac{dy}{dx} = f'(g(x)) \\cdot g'(x)$",
        "Ou, na notação de Leibniz: $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$, onde $u = g(x)$",
        "**Casos Especiais:**",
        "• $[f(x)]^n \\Rightarrow n \\cdot [f(x)]^{n-1} \\cdot f'(x)$",
        "• $e^{f(x)} \\Rightarrow e^{f(x)} \\cdot f'(x)$",
        "• $\\ln[f(x)] \\Rightarrow \\frac{f'(x)}{f(x)}$",
        "• $\\sin[f(x)] \\Rightarrow \\cos[f(x)] \\cdot f'(x)$",
        "• $\\cos[f(x)] \\Rightarrow -\\sin[f(x)] \\cdot f'(x)$",
        "**Exemplo:**",
        "Derivar $y = (3x^2 + 1)^5$",
        "Seja $u = 3x^2 + 1$, então $y = u^5$",
        "$\\frac{dy}{du} = 5u^4$ e $\\frac{du}{dx} = 6x$",
        "$\\frac{dy}{dx} = 5(3x^2 + 1)^4 \\cdot 6x = 30x(3x^2 + 1)^4$"
      ]
    },
    {
      title: "5.4 Derivadas de Ordem Superior",
      content: [
        "A **derivada de ordem $n$** de $f$ é obtida derivando $f$ $n$ vezes sucessivas.",
        "**Notações:**",
        "• Primeira derivada: $f'(x)$ ou $\\frac{dy}{dx}$",
        "• Segunda derivada: $f''(x)$ ou $\\frac{d^2y}{dx^2}$",
        "• Terceira derivada: $f'''(x)$ ou $\\frac{d^3y}{dx^3}$",
        "• n-ésima derivada: $f^{(n)}(x)$ ou $\\frac{d^ny}{dx^n}$",
        "**Exemplos:**",
        "Se $f(x) = x^4$:",
        "• $f'(x) = 4x^3$",
        "• $f''(x) = 12x^2$",
        "• $f'''(x) = 24x$",
        "• $f^{(4)}(x) = 24$",
        "• $f^{(5)}(x) = 0$",
        "**Aplicação - Concavidade:**",
        "• Se $f''(x) > 0$ em um intervalo: gráfico côncavo para cima",
        "• Se $f''(x) < 0$ em um intervalo: gráfico côncavo para baixo",
        "• Se $f''(x) = 0$ e muda de sinal: ponto de inflexão"
      ]
    },
    {
      title: "5.5 Aplicações da Derivada",
      content: [
        "**1. Estudo de Monotonia (Crescimento/Decrescimento):**",
        "• Se $f'(x) > 0$ em um intervalo: $f$ é crescente",
        "• Se $f'(x) < 0$ em um intervalo: $f$ é decrescente",
        "• Se $f'(x) = 0$: ponto crítico (possível máximo, mínimo ou ponto de inflexão)",
        "**2. Máximos e Mínimos Locais:**",
        "**Teste da Primeira Derivada:**",
        "• Se $f'$ muda de positivo para negativo em $c$: máximo local",
        "• Se $f'$ muda de negativo para positivo em $c$: mínimo local",
        "**Teste da Segunda Derivada:**",
        "Se $f'(c) = 0$:",
        "• $f''(c) > 0 \\Rightarrow$ mínimo local em $c$",
        "• $f''(c) < 0 \\Rightarrow$ máximo local em $c$",
        "• $f''(c) = 0 \\Rightarrow$ teste inconclusivo",
        "**3. Problemas de Otimização:**",
        "Passos: 1) Identificar a função objetivo. 2) Encontrar pontos críticos ($f' = 0$). 3) Verificar natureza (máx/mín). 4) Checar condições de contorno.",
        "**4. Taxa de Variação:**",
        "A derivada representa a taxa de variação instantânea. Aplicações em física, economia, biologia, etc.",
        "**5. Regra de L'Hôpital:**",
        "Para limites indeterminados $\\frac{0}{0}$ ou $\\frac{\\infty}{\\infty}$:",
        "$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$"
      ]
    },
    {
      title: "5.6 Derivação Implícita e Logarítmica",
      content: [
        "**Derivação Implícita:**",
        "Quando $y$ não está explicitamente isolado em função de $x$.",
        "Exemplo: $x^2 + y^2 = 25$",
        "Derivando ambos os lados em relação a $x$:",
        "$2x + 2y \\cdot \\frac{dy}{dx} = 0$",
        "$\\frac{dy}{dx} = -\\frac{x}{y}$",
        "**Derivação Logarítmica:**",
        "Útil para funções do tipo $y = [f(x)]^{g(x)}$ ou produtos/quocientes complexos.",
        "**Método:**",
        "1. Tome o logaritmo natural de ambos os lados: $\\ln y = \\ln[f(x)]^{g(x)}$",
        "2. Simplifique usando propriedades de logaritmos",
        "3. Derive implicitamente",
        "4. Isole $\\frac{dy}{dx}$",
        "**Exemplo:** Derivar $y = x^x$ (para $x > 0$)",
        "$\\ln y = x \\ln x$",
        "$\\frac{1}{y} \\cdot \\frac{dy}{dx} = \\ln x + x \\cdot \\frac{1}{x} = \\ln x + 1$",
        "$\\frac{dy}{dx} = y(\\ln x + 1) = x^x(\\ln x + 1)$"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Derivada pela Definição",
      problem: "Calcule a derivada de $f(x) = x^2 + 3x$ usando a definição.",
      solution: [
        "$f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$",
        "$f(x+h) = (x+h)^2 + 3(x+h) = x^2 + 2xh + h^2 + 3x + 3h$",
        "$f(x+h) - f(x) = x^2 + 2xh + h^2 + 3x + 3h - x^2 - 3x = 2xh + h^2 + 3h$",
        "$\\frac{f(x+h) - f(x)}{h} = \\frac{h(2x + h + 3)}{h} = 2x + h + 3$",
        "$f'(x) = \\lim_{h \\to 0} (2x + h + 3) = 2x + 3$"
      ]
    },
    {
      id: 2,
      title: "Regra do Produto",
      problem: "Derive $f(x) = (x^2 + 1)(x^3 - 2x)$",
      solution: [
        "Usando $(fg)' = f'g + fg'$:",
        "$f(x) = x^2 + 1 \\Rightarrow f'(x) = 2x$",
        "$g(x) = x^3 - 2x \\Rightarrow g'(x) = 3x^2 - 2$",
        "$f'(x) = (2x)(x^3 - 2x) + (x^2 + 1)(3x^2 - 2)$",
        "$= 2x^4 - 4x^2 + 3x^4 - 2x^2 + 3x^2 - 2$",
        "$= 5x^4 - 3x^2 - 2$"
      ]
    },
    {
      id: 3,
      title: "Regra da Cadeia",
      problem: "Derive $f(x) = \\sin(x^2 + 1)$",
      solution: [
        "Identificamos: função externa $\\sin(u)$, função interna $u = x^2 + 1$",
        "$(\\sin u)' = \\cos u$ e $(x^2 + 1)' = 2x$",
        "Pela regra da cadeia:",
        "$f'(x) = \\cos(x^2 + 1) \\cdot 2x = 2x\\cos(x^2 + 1)$"
      ]
    },
    {
      id: 4,
      title: "Máximos e Mínimos",
      problem: "Encontre os extremos locais de $f(x) = x^3 - 3x^2 - 9x + 5$",
      solution: [
        "**Passo 1:** Encontrar pontos críticos ($f'(x) = 0$)",
        "$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x-3)(x+1)$",
        "$f'(x) = 0 \\Rightarrow x = 3$ ou $x = -1$",
        "**Passo 2:** Teste da segunda derivada",
        "$f''(x) = 6x - 6$",
        "$f''(3) = 18 - 6 = 12 > 0 \\Rightarrow$ mínimo local em $x = 3$",
        "$f''(-1) = -6 - 6 = -12 < 0 \\Rightarrow$ máximo local em $x = -1$",
        "**Passo 3:** Calcular valores",
        "$f(3) = 27 - 27 - 27 + 5 = -22$ (mínimo)",
        "$f(-1) = -1 - 3 + 9 + 5 = 10$ (máximo)"
      ]
    },
    {
      id: 5,
      title: "Equação da Reta Tangente",
      problem: "Encontre a equação da reta tangente à curva $y = x^2 - 4x + 3$ no ponto $x = 2$.",
      solution: [
        "**Passo 1:** Encontrar o ponto de tangência",
        "$y(2) = 4 - 8 + 3 = -1$. Ponto: $(2, -1)$",
        "**Passo 2:** Encontrar a inclinação (derivada)",
        "$y' = 2x - 4$",
        "$y'(2) = 4 - 4 = 0$",
        "**Passo 3:** Equação da reta tangente",
        "$y - y_0 = m(x - x_0)$",
        "$y - (-1) = 0(x - 2)$",
        "$y = -1$",
        "A reta tangente é horizontal: $y = -1$"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "A derivada de $f(x) = 5x^3 - 2x + 7$ é:",
      options: ["$15x^2 - 2$", "$15x^2 - 2x$", "$5x^2 - 2$", "$15x^3 - 2$", "$15x^2$"],
      correctAnswer: 0,
      explanation: "$(5x^3)' = 15x^2$, $(-2x)' = -2$, $(7)' = 0$. Logo $f'(x) = 15x^2 - 2$",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "A derivada de $f(x) = e^{2x}$ é:",
      options: ["$2e^{2x}$", "$e^{2x}$", "$2xe^{2x}$", "$e^{2x+1}$", "$2e^x$"],
      correctAnswer: 0,
      explanation: "Pela regra da cadeia: $(e^{2x})' = e^{2x} \\cdot 2 = 2e^{2x}$",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A derivada de $f(x) = \\ln(x^2 + 1)$ é:",
      options: ["$\\frac{2x}{x^2 + 1}$", "$\\frac{1}{x^2 + 1}$", "$\\frac{2x}{x^2}$", "$\\frac{1}{2x}$", "$2x\\ln(x^2+1)$"],
      correctAnswer: 0,
      explanation: "$(\\ln u)' = \\frac{u'}{u} = \\frac{2x}{x^2 + 1}$",
      difficulty: "médio"
    },
    {
      id: 4,
      question: "Se $f(x) = x^2 - 4x$, o ponto crítico é:",
      options: ["$x = 2$", "$x = 4$", "$x = 0$", "$x = -2$", "$x = 1$"],
      correctAnswer: 0,
      explanation: "$f'(x) = 2x - 4 = 0 \\Rightarrow x = 2$",
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "A segunda derivada de $f(x) = x^4 - 2x^3$ é:",
      options: ["$12x^2 - 12x$", "$4x^3 - 6x^2$", "$12x - 12$", "$4x^2 - 6x$", "$24x - 12$"],
      correctAnswer: 0,
      explanation: "$f'(x) = 4x^3 - 6x^2$, $f''(x) = 12x^2 - 12x$",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "A derivada de $f(x) = 3x^4 - 5x^2 + 2$ é:",
      options: ["$12x^3 - 10x$", "$12x^3 - 5x$", "$3x^3 - 5x$", "$12x^4 - 10x^2$", "$12x^3 - 10$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "A derivada de $f(x) = \\sqrt{x}$ é:",
      options: ["$\\frac{1}{2\\sqrt{x}}$", "$\\frac{1}{\\sqrt{x}}$", "$2\\sqrt{x}$", "$\\frac{\\sqrt{x}}{2}$", "$\\frac{1}{2}x^{-\\frac{3}{2}}$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A derivada de $f(x) = \\frac{1}{x^2}$ é:",
      options: ["$-\\frac{2}{x^3}$", "$\\frac{2}{x^3}$", "$-\\frac{1}{x^3}$", "$\\frac{1}{2x}$", "$-\\frac{1}{2x^3}$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "A derivada de $f(x) = \\sin(3x)$ é:",
      options: ["$3\\cos(3x)$", "$\\cos(3x)$", "$-3\\cos(3x)$", "$3\\sin(3x)$", "$-\\sin(3x)$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 5,
      question: "A derivada de $f(x) = x \\cdot e^x$ é:",
      options: ["$e^x(1 + x)$", "$e^x$", "$x \\cdot e^x$", "$e^{x+1}$", "$(1+x)e^{x-1}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "A derivada de $f(x) = \\frac{x}{x+1}$ é:",
      options: ["$\\frac{1}{(x+1)^2}$", "$\\frac{1}{x+1}$", "$\\frac{-1}{(x+1)^2}$", "$\\frac{x}{(x+1)^2}$", "$\\frac{2x+1}{(x+1)^2}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 7,
      question: "A derivada de $f(x) = (2x+1)^5$ é:",
      options: ["$10(2x+1)^4$", "$5(2x+1)^4$", "$2(2x+1)^4$", "$10(2x+1)^5$", "$(2x+1)^4$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "A derivada de $f(x) = \\cos^2(x)$ é:",
      options: ["$-2\\sin(x)\\cos(x)$", "$2\\cos(x)$", "$-\\sin^2(x)$", "$2\\sin(x)\\cos(x)$", "$-2\\cos(x)$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 9,
      question: "Se $f(x) = x^3 - 3x$, o valor de $f'(2)$ é:",
      options: ["9", "6", "12", "3", "5"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 10,
      question: "A derivada de $f(x) = \\ln(\\sin x)$ é:",
      options: ["$\\cot x$", "$\\tan x$", "$\\frac{1}{\\sin x}$", "$\\cos x$", "$\\frac{\\cos x}{\\sin^2 x}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 11,
      question: "Se $f(x) = x^2 - 6x + 8$, o ponto de mínimo ocorre em:",
      options: ["$x = 3$", "$x = 2$", "$x = 4$", "$x = 6$", "$x = -3$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 12,
      question: "A derivada de $f(x) = e^{x^2}$ é:",
      options: ["$2xe^{x^2}$", "$e^{x^2}$", "$x^2e^{x^2}$", "$2e^{x^2}$", "$e^{2x}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 13,
      question: "A equação da reta tangente a $y = x^2$ em $x = 1$ é:",
      options: ["$y = 2x - 1$", "$y = x + 1$", "$y = 2x$", "$y = x - 1$", "$y = 2x + 1$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 14,
      question: "A derivada de $f(x) = \\tan(x)$ é:",
      options: ["$\\sec^2(x)$", "$\\csc^2(x)$", "$\\cos^2(x)$", "$\\sin^2(x)$", "$1 + \\tan(x)$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 15,
      question: "A terceira derivada de $f(x) = x^5$ é:",
      options: ["$60x^2$", "$20x^3$", "$5x^4$", "$120x$", "$60x^3$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 16,
      question: "Se $f(x) = x^3 - 12x$, os pontos críticos são:",
      options: ["$x = -2$ e $x = 2$", "$x = 0$ e $x = 4$", "$x = -3$ e $x = 3$", "$x = 2$ apenas", "$x = 0$ apenas"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 17,
      question: "A derivada de $f(x) = x^x$ (para $x > 0$) é:",
      options: ["$x^x(\\ln x + 1)$", "$x \\cdot x^{x-1}$", "$x^x \\ln x$", "$x^{x+1}$", "$(x+1)x^x$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 18,
      question: "A derivada de $f(x) = \\arctan(x)$ é:",
      options: ["$\\frac{1}{1+x^2}$", "$\\frac{1}{\\sqrt{1-x^2}}$", "$\\sec^2(x)$", "$-\\frac{1}{1+x^2}$", "$\\frac{x}{1+x^2}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 19,
      question: "Se $y = 3x^2 - 2x$, então $\\frac{d^2y}{dx^2}$ é:",
      options: ["6", "6x - 2", "3", "6x", "12x - 2"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 20,
      question: "A função $f(x) = x^3 - 3x^2 + 3x - 1$ tem:",
      options: ["um ponto de inflexão em $x = 1$", "máximo em $x = 1$", "mínimo em $x = 1$", "dois pontos críticos", "nenhum ponto crítico"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 21,
      question: "A derivada de $f(x) = \\sqrt{x^2 + 1}$ é:",
      options: ["$\\frac{x}{\\sqrt{x^2+1}}$", "$\\frac{1}{2\\sqrt{x^2+1}}$", "$\\frac{2x}{\\sqrt{x^2+1}}$", "$\\sqrt{x^2+1}$", "$\\frac{1}{\\sqrt{x^2+1}}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 22,
      question: "Se $s(t) = t^3 - 6t^2 + 9t$ representa posição, a velocidade é nula em:",
      options: ["$t = 1$ e $t = 3$", "$t = 0$ e $t = 3$", "$t = 2$ apenas", "$t = 3$ apenas", "$t = 1$ apenas"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 23,
      question: "A derivada de $f(x) = \\frac{e^x}{x}$ (para $x \\neq 0$) é:",
      options: ["$\\frac{e^x(x-1)}{x^2}$", "$\\frac{e^x}{x^2}$", "$\\frac{e^x - 1}{x}$", "$e^x - \\frac{1}{x}$", "$\\frac{e^x(x+1)}{x^2}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 24,
      question: "A derivada de $f(x) = \\sin(x) \\cdot \\cos(x)$ é:",
      options: ["$\\cos(2x)$", "$-\\sin(2x)$", "$2\\sin(x)\\cos(x)$", "$1$", "$\\sin^2(x) - \\cos^2(x)$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 25,
      question: "O gráfico de $f(x) = x^4 - 4x^3$ é côncavo para cima quando:",
      options: ["$x < 0$ ou $x > 2$", "$0 < x < 2$", "$x > 0$", "$x < 2$", "para todo $x$"],
      correctAnswer: 0,
      difficulty: "difícil"
    }
  ]
};
