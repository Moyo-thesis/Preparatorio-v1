import { Chapter } from '../types';

export const chapter2: Chapter = {
  id: 2,
  title: "Funções",
  sections: [
    {
      title: "2.1 Conceito de Função",
      content: [
        "Uma **função** $f$ de um conjunto $A$ em um conjunto $B$ é uma relação que associa a cada elemento $x \\in A$ um único elemento $y \\in B$. Notação: $f: A \\rightarrow B$ ou $y = f(x)$.",
        "**Definição Formal:** $f: A \\rightarrow B$ é função se, e somente se:",
        "1. Para todo $x \\in A$, existe $y \\in B$ tal que $f(x) = y$ (existência)",
        "2. Se $f(x_1) = y_1$ e $f(x_1) = y_2$, então $y_1 = y_2$ (unicidade)",
        "**Terminologia:**",
        "• $x$ é a **variável independente** (entrada)",
        "• $y = f(x)$ é a **variável dependente** (saída)",
        "• $A$ é o **domínio** de $f$, denotado $D(f)$ ou $Dom(f)$",
        "• $B$ é o **contradomínio** de $f$, denotado $CD(f)$",
        "**Gráfico de uma Função:**",
        "O gráfico de $f: A \\rightarrow B$ é o conjunto $G(f) = \\{(x, f(x)) : x \\in A\\} \\subset A \\times B$",
        "**Teste da Reta Vertical:** Uma curva no plano cartesiano é gráfico de uma função se, e somente se, toda reta vertical intercepta a curva em no máximo um ponto."
      ]
    },
    {
      title: "2.2 Domínio, Contradomínio e Imagem",
      content: [
        "**Domínio:** Conjunto de todos os valores de $x$ para os quais $f(x)$ está definida.",
        "**Contradomínio:** Conjunto $B$ especificado na definição $f: A \\rightarrow B$.",
        "**Imagem:** Conjunto de todos os valores $y$ efetivamente assumidos por $f$:",
        "$Im(f) = \\{y \\in B : \\exists x \\in A, f(x) = y\\}$",
        "**Observação:** $Im(f) \\subseteq CD(f)$, e a igualdade ocorre quando $f$ é sobrejetora.",
        "**Determinação do Domínio (quando não especificado):**",
        "• Funções polinomiais: $D = \\mathbb{R}$",
        "• Funções racionais $\\frac{P(x)}{Q(x)}$: $D = \\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}$",
        "• Funções irracionais $\\sqrt[n]{f(x)}$ (n par): $D = \\{x \\in \\mathbb{R} : f(x) \\geq 0\\}$",
        "• Funções logarítmicas $\\log_a f(x)$: $D = \\{x \\in \\mathbb{R} : f(x) > 0\\}$",
        "**Tipos Especiais de Funções:**",
        "• **Injetora (um-a-um):** $f(x_1) = f(x_2) \\Rightarrow x_1 = x_2$",
        "• **Sobrejetora (sobre):** $Im(f) = CD(f)$",
        "• **Bijetora:** É injetora e sobrejetora simultaneamente"
      ]
    },
    {
      title: "2.3 Função Afim (1º Grau)",
      content: [
        "Uma **função afim** é da forma $f(x) = ax + b$, onde $a, b \\in \\mathbb{R}$ e $a \\neq 0$.",
        "**Casos Particulares:**",
        "• Se $b = 0$: função linear $f(x) = ax$",
        "• Se $a = 0$: função constante $f(x) = b$",
        "• Se $a = 1$ e $b = 0$: função identidade $f(x) = x$",
        "**Características do Gráfico:**",
        "• É uma reta não paralela aos eixos",
        "• $a$ é o **coeficiente angular** (inclinação): $a = \\tan(\\theta) = \\frac{\\Delta y}{\\Delta x}$",
        "• $b$ é o **coeficiente linear** (ordenada na origem): ponto $(0, b)$",
        "**Comportamento:**",
        "• Se $a > 0$: função crescente (gráfico \"sobe\" da esquerda para direita)",
        "• Se $a < 0$: função decrescente (gráfico \"desce\" da esquerda para direita)",
        "**Raiz (Zero) da Função:** $f(x) = 0 \\Rightarrow ax + b = 0 \\Rightarrow x = -\\frac{b}{a}$",
        "**Estudo do Sinal:**",
        "• Se $a > 0$: $f(x) > 0$ para $x > -\\frac{b}{a}$ e $f(x) < 0$ para $x < -\\frac{b}{a}$",
        "• Se $a < 0$: $f(x) > 0$ para $x < -\\frac{b}{a}$ e $f(x) < 0$ para $x > -\\frac{b}{a}$"
      ]
    },
    {
      title: "2.4 Função Quadrática (2º Grau)",
      content: [
        "Uma **função quadrática** é da forma $f(x) = ax^2 + bx + c$, onde $a, b, c \\in \\mathbb{R}$ e $a \\neq 0$.",
        "**Gráfico - Parábola:**",
        "• Se $a > 0$: concavidade para cima (∪) — ponto de mínimo",
        "• Se $a < 0$: concavidade para baixo (∩) — ponto de máximo",
        "**Elementos da Parábola:**",
        "• **Vértice:** $V = \\left(-\\frac{b}{2a}, -\\frac{\\Delta}{4a}\\right)$ onde $\\Delta = b^2 - 4ac$",
        "• **Eixo de simetria:** reta $x = -\\frac{b}{2a}$",
        "• **Interseção com eixo y:** ponto $(0, c)$",
        "**Raízes (Zeros):** Soluções de $ax^2 + bx + c = 0$",
        "$x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$",
        "• $\\Delta > 0$: duas raízes reais distintas",
        "• $\\Delta = 0$: uma raiz real (dupla)",
        "• $\\Delta < 0$: nenhuma raiz real",
        "**Forma Canônica:** $f(x) = a(x - x_v)^2 + y_v$",
        "**Imagem:**",
        "• Se $a > 0$: $Im(f) = [y_v, +\\infty[$",
        "• Se $a < 0$: $Im(f) = ]-\\infty, y_v]$",
        "**Relações de Girard:** $x_1 + x_2 = -\\frac{b}{a}$ e $x_1 \\cdot x_2 = \\frac{c}{a}$"
      ]
    },
    {
      title: "2.5 Função Modular",
      content: [
        "A **função modular** é definida por $f(x) = |x| = \\begin{cases} x, & \\text{se } x \\geq 0 \\\\ -x, & \\text{se } x < 0 \\end{cases}$",
        "**Generalização:** $f(x) = |g(x)|$",
        "Para construir o gráfico de $y = |g(x)|$:",
        "1. Trace o gráfico de $y = g(x)$",
        "2. Mantenha a parte onde $g(x) \\geq 0$",
        "3. Reflita a parte onde $g(x) < 0$ em relação ao eixo $x$",
        "**Propriedades:**",
        "• $|x| \\geq 0$ para todo $x$",
        "• $|xy| = |x| \\cdot |y|$",
        "• $|x + y| \\leq |x| + |y|$ (desigualdade triangular)",
        "**Gráfico de $y = |x|$:**",
        "• Vértice em $(0, 0)$",
        "• Simétrico em relação ao eixo $y$",
        "• Forma de \"V\"",
        "**Transformações:**",
        "• $y = |x - h| + k$: vértice em $(h, k)$",
        "• $y = a|x|$: abertura controlada por $|a|$; se $a < 0$, o \"V\" fica invertido"
      ]
    },
    {
      title: "2.6 Função Racional",
      content: [
        "Uma **função racional** é o quociente de dois polinômios: $f(x) = \\frac{P(x)}{Q(x)}$, com $Q(x) \\neq 0$.",
        "**Domínio:** $D(f) = \\{x \\in \\mathbb{R} : Q(x) \\neq 0\\}$",
        "**Função Racional Básica:** $f(x) = \\frac{1}{x}$",
        "• Domínio: $\\mathbb{R} - \\{0\\}$",
        "• Imagem: $\\mathbb{R} - \\{0\\}$",
        "• Assíntota vertical: $x = 0$",
        "• Assíntota horizontal: $y = 0$",
        "**Assíntotas:**",
        "• **Assíntota Vertical:** reta $x = a$ se $\\lim_{x \\to a} f(x) = \\pm\\infty$",
        "• **Assíntota Horizontal:** reta $y = b$ se $\\lim_{x \\to \\pm\\infty} f(x) = b$",
        "• **Assíntota Oblíqua:** reta $y = mx + n$ se grau do numerador = grau do denominador + 1",
        "**Exemplo:** $f(x) = \\frac{2x + 1}{x - 3}$",
        "• Domínio: $\\mathbb{R} - \\{3\\}$",
        "• Assíntota vertical: $x = 3$",
        "• Assíntota horizontal: $y = 2$ (razão dos coeficientes líderes)"
      ]
    },
    {
      title: "2.7 Função Irracional",
      content: [
        "Uma **função irracional** contém a variável sob um radical: $f(x) = \\sqrt[n]{g(x)}$",
        "**Domínio:**",
        "• Se $n$ é ímpar: $D = Dom(g)$",
        "• Se $n$ é par: $D = \\{x \\in \\mathbb{R} : g(x) \\geq 0\\}$",
        "**Função Raiz Quadrada:** $f(x) = \\sqrt{x}$",
        "• Domínio: $[0, +\\infty[$",
        "• Imagem: $[0, +\\infty[$",
        "• Função crescente",
        "• Gráfico: meia parábola deitada",
        "**Transformações:** $f(x) = a\\sqrt{x - h} + k$",
        "• $(h, k)$ é o ponto inicial do gráfico",
        "• $a > 0$: cresce; $a < 0$: decresce",
        "**Exemplo:** $f(x) = \\sqrt{4 - x^2}$",
        "Domínio: $4 - x^2 \\geq 0 \\Rightarrow -2 \\leq x \\leq 2$",
        "Gráfico: semicírculo de raio 2 centrado na origem"
      ]
    },
    {
      title: "2.8 Função Exponencial",
      content: [
        "A **função exponencial** de base $a$ é $f(x) = a^x$, com $a > 0$ e $a \\neq 1$.",
        "**Domínio:** $\\mathbb{R}$",
        "**Imagem:** $]0, +\\infty[$",
        "**Propriedades:**",
        "• $a^0 = 1$ (passa pelo ponto $(0, 1)$)",
        "• $a^1 = a$ (passa pelo ponto $(1, a)$)",
        "• $a^{x+y} = a^x \\cdot a^y$",
        "• $a^{x-y} = \\frac{a^x}{a^y}$",
        "• $(a^x)^y = a^{xy}$",
        "• $(ab)^x = a^x \\cdot b^x$",
        "**Comportamento:**",
        "• Se $a > 1$: função crescente",
        "• Se $0 < a < 1$: função decrescente",
        "**Assíntota:** reta $y = 0$ (eixo $x$)",
        "**A Constante de Euler:** $e = \\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n \\approx 2,71828...$",
        "A função $f(x) = e^x$ é chamada **exponencial natural**.",
        "**Aplicações:** crescimento/decaimento populacional, juros compostos, radioatividade"
      ]
    },
    {
      title: "2.9 Função Logarítmica",
      content: [
        "A **função logarítmica** é $f(x) = \\log_a x$, com $a > 0$, $a \\neq 1$ e $x > 0$.",
        "**Definição:** $\\log_a x = y \\Leftrightarrow a^y = x$",
        "**Domínio:** $]0, +\\infty[$",
        "**Imagem:** $\\mathbb{R}$",
        "**Propriedades:**",
        "• $\\log_a 1 = 0$",
        "• $\\log_a a = 1$",
        "• $\\log_a (xy) = \\log_a x + \\log_a y$",
        "• $\\log_a \\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y$",
        "• $\\log_a x^n = n \\cdot \\log_a x$",
        "• $\\log_a x = \\frac{\\log_b x}{\\log_b a}$ (mudança de base)",
        "• $a^{\\log_a x} = x$",
        "**Comportamento:**",
        "• Se $a > 1$: função crescente",
        "• Se $0 < a < 1$: função decrescente",
        "**Assíntota:** reta $x = 0$ (eixo $y$)",
        "**Logaritmos Especiais:**",
        "• $\\log x = \\log_{10} x$ (logaritmo decimal)",
        "• $\\ln x = \\log_e x$ (logaritmo natural ou neperiano)",
        "**Relação com Exponencial:** $f(x) = a^x$ e $g(x) = \\log_a x$ são funções inversas"
      ]
    },
    {
      title: "2.10 Função Trigonométrica",
      content: [
        "As **funções trigonométricas** relacionam ângulos a razões entre lados de triângulos ou coordenadas no círculo unitário.",
        "**Função Seno:** $f(x) = \\sin x$",
        "• Domínio: $\\mathbb{R}$",
        "• Imagem: $[-1, 1]$",
        "• Período: $2\\pi$",
        "• Ímpar: $\\sin(-x) = -\\sin x$",
        "**Função Cosseno:** $f(x) = \\cos x$",
        "• Domínio: $\\mathbb{R}$",
        "• Imagem: $[-1, 1]$",
        "• Período: $2\\pi$",
        "• Par: $\\cos(-x) = \\cos x$",
        "**Função Tangente:** $f(x) = \\tan x = \\frac{\\sin x}{\\cos x}$",
        "• Domínio: $\\mathbb{R} - \\{\\frac{\\pi}{2} + k\\pi, k \\in \\mathbb{Z}\\}$",
        "• Imagem: $\\mathbb{R}$",
        "• Período: $\\pi$",
        "**Transformações:** $f(x) = A\\sin(Bx + C) + D$",
        "• $|A|$: amplitude",
        "• $\\frac{2\\pi}{|B|}$: período",
        "• $-\\frac{C}{B}$: deslocamento horizontal",
        "• $D$: deslocamento vertical",
        "**Identidades Fundamentais:**",
        "• $\\sin^2 x + \\cos^2 x = 1$",
        "• $1 + \\tan^2 x = \\sec^2 x$",
        "• $\\sin(2x) = 2\\sin x \\cos x$",
        "• $\\cos(2x) = \\cos^2 x - \\sin^2 x$"
      ]
    },
    {
      title: "2.11 Função Composta",
      content: [
        "A **composição** de duas funções $f$ e $g$, denotada $f \\circ g$, é definida por:",
        "$(f \\circ g)(x) = f(g(x))$",
        "**Condição de Existência:** Para que $f \\circ g$ exista, é necessário que $Im(g) \\subseteq Dom(f)$.",
        "**Domínio da Composta:** $Dom(f \\circ g) = \\{x \\in Dom(g) : g(x) \\in Dom(f)\\}$",
        "**Observação:** Em geral, $f \\circ g \\neq g \\circ f$ (não é comutativa).",
        "**Propriedade Associativa:** $(f \\circ g) \\circ h = f \\circ (g \\circ h)$",
        "**Elemento Neutro:** Se $I(x) = x$ (identidade), então $f \\circ I = I \\circ f = f$",
        "**Exemplo:**",
        "Se $f(x) = x^2$ e $g(x) = x + 1$, então:",
        "• $(f \\circ g)(x) = f(g(x)) = f(x+1) = (x+1)^2 = x^2 + 2x + 1$",
        "• $(g \\circ f)(x) = g(f(x)) = g(x^2) = x^2 + 1$"
      ]
    },
    {
      title: "2.12 Função Inversa",
      content: [
        "Se $f: A \\rightarrow B$ é bijetora, existe a **função inversa** $f^{-1}: B \\rightarrow A$ tal que:",
        "$f^{-1}(y) = x \\Leftrightarrow f(x) = y$",
        "**Propriedades:**",
        "• $(f \\circ f^{-1})(x) = x$ para todo $x \\in B$",
        "• $(f^{-1} \\circ f)(x) = x$ para todo $x \\in A$",
        "• $Dom(f^{-1}) = Im(f)$",
        "• $Im(f^{-1}) = Dom(f)$",
        "**Como Encontrar $f^{-1}$:**",
        "1. Escreva $y = f(x)$",
        "2. Isole $x$ em função de $y$",
        "3. Troque $x$ por $y$ e vice-versa",
        "**Gráfico:** Os gráficos de $f$ e $f^{-1}$ são simétricos em relação à reta $y = x$.",
        "**Exemplo:** Se $f(x) = 2x + 3$",
        "$y = 2x + 3 \\Rightarrow x = \\frac{y - 3}{2}$",
        "$f^{-1}(x) = \\frac{x - 3}{2}$",
        "**Inversas de Funções Especiais:**",
        "• $(a^x)^{-1} = \\log_a x$",
        "• $(\\sin x)^{-1} = \\arcsin x$ (com restrição de domínio)",
        "• $(\\cos x)^{-1} = \\arccos x$",
        "• $(\\tan x)^{-1} = \\arctan x$"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Determinação de Domínio",
      problem: "Determine o domínio da função $f(x) = \\frac{\\sqrt{x+2}}{x^2 - 4}$",
      solution: [
        "Para que $f(x)$ exista, precisamos de duas condições:",
        "1) Radicando não-negativo: $x + 2 \\geq 0 \\Rightarrow x \\geq -2$",
        "2) Denominador não-nulo: $x^2 - 4 \\neq 0 \\Rightarrow x \\neq \\pm 2$",
        "Combinando: $x \\geq -2$ e $x \\neq 2$",
        "$D(f) = [-2, 2[ \\cup ]2, +\\infty[$"
      ]
    },
    {
      id: 2,
      title: "Função Quadrática - Análise Completa",
      problem: "Analise a função $f(x) = -x^2 + 4x + 5$: encontre vértice, raízes, imagem e esboce o gráfico.",
      solution: [
        "Identificando: $a = -1$, $b = 4$, $c = 5$",
        "**Concavidade:** $a < 0 \\Rightarrow$ parábola com concavidade para baixo",
        "**Discriminante:** $\\Delta = 16 - 4(-1)(5) = 16 + 20 = 36$",
        "**Raízes:** $x = \\frac{-4 \\pm 6}{-2}$",
        "$x_1 = \\frac{-4 + 6}{-2} = -1$ e $x_2 = \\frac{-4 - 6}{-2} = 5$",
        "**Vértice:** $x_v = -\\frac{4}{2(-1)} = 2$",
        "$y_v = -4 - \\frac{36}{-4} = -4 + 9 = 5$ ou $f(2) = -4 + 8 + 5 = 9$",
        "Logo, $V = (2, 9)$",
        "**Imagem:** $Im(f) = ]-\\infty, 9]$"
      ]
    },
    {
      id: 3,
      title: "Função Composta",
      problem: "Dadas $f(x) = 2x - 1$ e $g(x) = x^2 + 1$, determine $(f \\circ g)(x)$ e $(g \\circ f)(x)$.",
      solution: [
        "**Calculando $(f \\circ g)(x) = f(g(x))$:**",
        "$g(x) = x^2 + 1$",
        "$f(g(x)) = f(x^2 + 1) = 2(x^2 + 1) - 1 = 2x^2 + 2 - 1 = 2x^2 + 1$",
        "**Calculando $(g \\circ f)(x) = g(f(x))$:**",
        "$f(x) = 2x - 1$",
        "$g(f(x)) = g(2x-1) = (2x-1)^2 + 1 = 4x^2 - 4x + 1 + 1 = 4x^2 - 4x + 2$",
        "Observe que $f \\circ g \\neq g \\circ f$"
      ]
    },
    {
      id: 4,
      title: "Função Inversa",
      problem: "Encontre a inversa de $f(x) = \\frac{2x + 1}{x - 3}$, $x \\neq 3$.",
      solution: [
        "Fazemos $y = \\frac{2x + 1}{x - 3}$",
        "Isolando $x$:",
        "$y(x - 3) = 2x + 1$",
        "$xy - 3y = 2x + 1$",
        "$xy - 2x = 3y + 1$",
        "$x(y - 2) = 3y + 1$",
        "$x = \\frac{3y + 1}{y - 2}$",
        "Trocando as variáveis:",
        "$f^{-1}(x) = \\frac{3x + 1}{x - 2}$, $x \\neq 2$"
      ]
    },
    {
      id: 5,
      title: "Função Exponencial - Crescimento",
      problem: "Uma população de bactérias dobra a cada hora. Se inicialmente há 1000 bactérias, qual a função que modela o crescimento? Quantas bactérias haverá após 5 horas?",
      solution: [
        "A função de crescimento exponencial é: $P(t) = P_0 \\cdot 2^t$",
        "Onde $P_0 = 1000$ (população inicial) e $t$ é o tempo em horas.",
        "$P(t) = 1000 \\cdot 2^t$",
        "Após 5 horas:",
        "$P(5) = 1000 \\cdot 2^5 = 1000 \\cdot 32 = 32000$ bactérias"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "O domínio da função $f(x) = \\sqrt{9 - x^2}$ é:",
      options: ["$[-3, 3]$", "$]-3, 3[$", "$\\mathbb{R}$", "$]-\\infty, -3] \\cup [3, +\\infty[$", "$[0, 3]$"],
      correctAnswer: 0,
      explanation: "$9 - x^2 \\geq 0 \\Rightarrow x^2 \\leq 9 \\Rightarrow -3 \\leq x \\leq 3$",
      difficulty: "médio"
    },
    {
      id: 2,
      question: "A função $f(x) = 2x^2 - 8x + 6$ tem vértice em:",
      options: ["$(2, -2)$", "$(2, 2)$", "$(-2, -2)$", "$(4, 6)$", "$(2, -8)$"],
      correctAnswer: 0,
      explanation: "$x_v = \\frac{8}{4} = 2$; $y_v = 2(4) - 16 + 6 = -2$. Logo $V = (2, -2)$",
      difficulty: "médio"
    },
    {
      id: 3,
      question: "Se $f(x) = 3^x$, então $f(2) - f(1)$ é igual a:",
      options: ["6", "3", "9", "27", "1"],
      correctAnswer: 0,
      explanation: "$f(2) = 9$ e $f(1) = 3$. Logo $f(2) - f(1) = 9 - 3 = 6$",
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "O valor de $\\log_2 32$ é:",
      options: ["5", "4", "6", "16", "32"],
      correctAnswer: 0,
      explanation: "$\\log_2 32 = \\log_2 2^5 = 5$",
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "Se $f(x) = x + 2$ e $g(x) = x^2$, então $(g \\circ f)(3)$ é:",
      options: ["25", "11", "14", "9", "36"],
      correctAnswer: 0,
      explanation: "$(g \\circ f)(3) = g(f(3)) = g(5) = 25$",
      difficulty: "fácil"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "O domínio de $f(x) = \\frac{1}{\\sqrt{x-2}}$ é:",
      options: ["$]2, +\\infty[$", "$[2, +\\infty[$", "$\\mathbb{R} - \\{2\\}$", "$]-\\infty, 2[$", "$\\mathbb{R}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 2,
      question: "A função $f(x) = -3x + 6$ é nula para:",
      options: ["$x = 2$", "$x = -2$", "$x = 3$", "$x = 6$", "$x = 0$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "O valor máximo de $f(x) = -x^2 + 6x - 5$ é:",
      options: ["4", "9", "5", "3", "-5"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 4,
      question: "A função $f(x) = |x - 3|$ tem mínimo em:",
      options: ["$x = 3$", "$x = 0$", "$x = -3$", "não tem mínimo", "$x = 1$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "O domínio de $f(x) = \\log(x^2 - 4)$ é:",
      options: ["$]-\\infty, -2[ \\cup ]2, +\\infty[$", "$[-2, 2]$", "$]0, +\\infty[$", "$\\mathbb{R} - \\{-2, 2\\}$", "$]-2, 2[$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 6,
      question: "Se $f(x) = 2^{x+1}$, então $f(3)$ é:",
      options: ["16", "8", "32", "4", "64"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 7,
      question: "A imagem da função $f(x) = 3\\sin(x)$ é:",
      options: ["$[-3, 3]$", "$[-1, 1]$", "$[0, 3]$", "$\\mathbb{R}$", "$]-3, 3[$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "Se $f(x) = x^3$ e $g(x) = \\sqrt[3]{x}$, então $(f \\circ g)(x)$ é:",
      options: ["$x$", "$x^3$", "$\\sqrt[3]{x}$", "$x^{\\frac{1}{9}}$", "$x^9$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "A inversa de $f(x) = 3x - 5$ é:",
      options: ["$f^{-1}(x) = \\frac{x+5}{3}$", "$f^{-1}(x) = \\frac{x-5}{3}$", "$f^{-1}(x) = 3x + 5$", "$f^{-1}(x) = \\frac{3}{x-5}$", "$f^{-1}(x) = -3x + 5$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 10,
      question: "O período da função $f(x) = \\sin(2x)$ é:",
      options: ["$\\pi$", "$2\\pi$", "$\\frac{\\pi}{2}$", "$4\\pi$", "$\\frac{2\\pi}{3}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 11,
      question: "Se $\\log_3 x = 4$, então $x$ é:",
      options: ["81", "12", "64", "27", "243"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 12,
      question: "A função $f(x) = \\frac{x}{x-1}$ tem assíntota horizontal em:",
      options: ["$y = 1$", "$y = 0$", "$y = -1$", "$x = 1$", "não tem assíntota horizontal"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 13,
      question: "O domínio de $f(x) = \\sqrt{x} + \\sqrt{4-x}$ é:",
      options: ["$[0, 4]$", "$]0, 4[$", "$\\mathbb{R}$", "$[0, +\\infty[$", "$]-\\infty, 4]$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 14,
      question: "Se $f(x) = e^{2x}$, então $f(\\ln 3)$ é:",
      options: ["9", "6", "3", "$e^6$", "$2\\ln 3$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 15,
      question: "A função $f(x) = x^2 - 4x + 3$ intercepta o eixo $x$ nos pontos:",
      options: ["$(1, 0)$ e $(3, 0)$", "$(0, 3)$ e $(0, 1)$", "$(-1, 0)$ e $(-3, 0)$", "$(2, 0)$", "não intercepta"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 16,
      question: "O valor de $\\sin(\\frac{\\pi}{6}) + \\cos(\\frac{\\pi}{3})$ é:",
      options: ["1", "$\\frac{1}{2}$", "$\\frac{\\sqrt{3}}{2}$", "$\\sqrt{3}$", "0"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 17,
      question: "Se $f(x) = |2x - 4|$, então $f(1) + f(3)$ é:",
      options: ["4", "2", "6", "0", "8"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 18,
      question: "A função $f(x) = \\left(\\frac{1}{2}\\right)^x$ é:",
      options: ["decrescente", "crescente", "constante", "nem crescente nem decrescente", "periódica"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 19,
      question: "Se $f \\circ g = g \\circ f$ e $f(x) = x + a$ e $g(x) = x + b$, então:",
      options: ["vale para quaisquer $a$ e $b$", "$a = b$", "$a = -b$", "$ab = 0$", "$a = b = 0$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 20,
      question: "O logaritmo $\\log_{27} 9$ é igual a:",
      options: ["$\\frac{2}{3}$", "$\\frac{3}{2}$", "$3$", "$\\frac{1}{3}$", "$2$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 21,
      question: "A função $f(x) = \\tan(x)$ tem período:",
      options: ["$\\pi$", "$2\\pi$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{4}$", "$4\\pi$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 22,
      question: "Se $f(x) = 5^x$ e $g(x) = \\log_5 x$, então $f(g(25))$ é:",
      options: ["25", "5", "125", "2", "10"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 23,
      question: "A função $f(x) = \\frac{x^2 - 1}{x + 1}$, para $x \\neq -1$, é equivalente a:",
      options: ["$f(x) = x - 1$", "$f(x) = x + 1$", "$f(x) = x^2 - 1$", "$f(x) = 1$", "$f(x) = x$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 24,
      question: "Se a imagem de $f(x) = ax^2 + 2$ é $]-\\infty, 2]$, então:",
      options: ["$a < 0$", "$a > 0$", "$a = 0$", "$a = 2$", "$a = -2$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 25,
      question: "A função $f(x) = \\ln(e^x)$ é igual a:",
      options: ["$f(x) = x$", "$f(x) = e^x$", "$f(x) = 1$", "$f(x) = e$", "$f(x) = \\ln x$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 26,
      question: "Se $f^{-1}(x) = 2x + 6$, então $f(x)$ é:",
      options: ["$\\frac{x - 6}{2}$", "$\\frac{x + 6}{2}$", "$2x - 6$", "$-2x + 6$", "$\\frac{1}{2x + 6}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 27,
      question: "O gráfico de $f(x) = (x-2)^2 + 3$ é uma parábola com vértice em:",
      options: ["$(2, 3)$", "$(-2, 3)$", "$(2, -3)$", "$(3, 2)$", "$(-2, -3)$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 28,
      question: "A equação $\\cos x = \\frac{1}{2}$ tem, no intervalo $[0, 2\\pi]$, quantas soluções?",
      options: ["2", "1", "3", "4", "infinitas"],
      correctAnswer: 0,
      difficulty: "médio"
    }
  ]
};
