import { Chapter } from '../types';

export const chapter1: Chapter = {
  id: 1,
  title: "Noção de Conjuntos e Intervalos",
  sections: [
    {
      title: "1.1 Conceito de Conjunto",
      content: [
        "Um **conjunto** é uma coleção bem definida de objetos distintos, chamados **elementos** ou **membros** do conjunto. Os conjuntos são geralmente denotados por letras maiúsculas (A, B, C, ...) e seus elementos por letras minúsculas (a, b, c, ...).",
        "A notação $a \\in A$ significa que o elemento $a$ pertence ao conjunto $A$. Por outro lado, $a \\notin A$ indica que $a$ não pertence a $A$.",
        "**Formas de representação de conjuntos:**",
        "• **Por extensão (enumeração):** Lista-se todos os elementos entre chaves. Ex: $A = \\{1, 2, 3, 4, 5\\}$",
        "• **Por compreensão (propriedade):** Define-se uma propriedade que caracteriza os elementos. Ex: $A = \\{x \\in \\mathbb{N} : x \\leq 5\\}$",
        "• **Por diagrama de Venn:** Representação gráfica usando curvas fechadas.",
        "**Conjuntos Numéricos Fundamentais:**",
        "• $\\mathbb{N} = \\{0, 1, 2, 3, ...\\}$ — Números Naturais",
        "• $\\mathbb{Z} = \\{..., -2, -1, 0, 1, 2, ...\\}$ — Números Inteiros",
        "• $\\mathbb{Q} = \\{\\frac{p}{q} : p, q \\in \\mathbb{Z}, q \\neq 0\\}$ — Números Racionais",
        "• $\\mathbb{I}$ — Números Irracionais (não podem ser expressos como fração)",
        "• $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$ — Números Reais",
        "• $\\mathbb{C} = \\{a + bi : a, b \\in \\mathbb{R}, i^2 = -1\\}$ — Números Complexos",
        "**Relação de inclusão:** $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}$"
      ]
    },
    {
      title: "1.2 Relações entre Conjuntos",
      content: [
        "**Igualdade de Conjuntos:** Dois conjuntos $A$ e $B$ são iguais ($A = B$) se, e somente se, possuem exatamente os mesmos elementos. Formalmente: $A = B \\Leftrightarrow (\\forall x)(x \\in A \\Leftrightarrow x \\in B)$",
        "**Subconjunto:** $A$ é subconjunto de $B$ ($A \\subseteq B$) se todo elemento de $A$ também pertence a $B$. Formalmente: $A \\subseteq B \\Leftrightarrow (\\forall x)(x \\in A \\Rightarrow x \\in B)$",
        "**Subconjunto Próprio:** $A$ é subconjunto próprio de $B$ ($A \\subset B$) se $A \\subseteq B$ e $A \\neq B$.",
        "**Conjunto Vazio:** O conjunto vazio, denotado por $\\emptyset$ ou $\\{\\}$, não possui elementos. É subconjunto de qualquer conjunto.",
        "**Conjunto Universo:** O conjunto $U$ que contém todos os elementos considerados em um determinado contexto.",
        "**Conjunto das Partes:** O conjunto das partes de $A$, denotado $\\mathcal{P}(A)$, é o conjunto de todos os subconjuntos de $A$. Se $|A| = n$, então $|\\mathcal{P}(A)| = 2^n$."
      ]
    },
    {
      title: "1.3 Operações com Conjuntos",
      content: [
        "**União ($\\cup$):** $A \\cup B = \\{x : x \\in A \\text{ ou } x \\in B\\}$",
        "É o conjunto formado por todos os elementos que pertencem a $A$ ou a $B$ (ou a ambos).",
        "**Interseção ($\\cap$):** $A \\cap B = \\{x : x \\in A \\text{ e } x \\in B\\}$",
        "É o conjunto formado pelos elementos comuns a $A$ e $B$.",
        "**Diferença ($-$ ou $\\setminus$):** $A - B = \\{x : x \\in A \\text{ e } x \\notin B\\}$",
        "É o conjunto dos elementos de $A$ que não pertencem a $B$.",
        "**Complementar:** $A^c = \\overline{A} = U - A = \\{x \\in U : x \\notin A\\}$",
        "É o conjunto dos elementos do universo que não pertencem a $A$.",
        "**Diferença Simétrica:** $A \\triangle B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$",
        "**Produto Cartesiano:** $A \\times B = \\{(a, b) : a \\in A \\text{ e } b \\in B\\}$",
        "É o conjunto de todos os pares ordenados $(a, b)$ com $a \\in A$ e $b \\in B$.",
        "**Propriedades Importantes:**",
        "• Comutativa: $A \\cup B = B \\cup A$ e $A \\cap B = B \\cap A$",
        "• Associativa: $(A \\cup B) \\cup C = A \\cup (B \\cup C)$",
        "• Distributiva: $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$",
        "• Leis de De Morgan: $(A \\cup B)^c = A^c \\cap B^c$ e $(A \\cap B)^c = A^c \\cup B^c$",
        "• Cardinalidade da união: $|A \\cup B| = |A| + |B| - |A \\cap B|$"
      ]
    },
    {
      title: "1.4 Intervalos Numéricos",
      content: [
        "Os **intervalos** são subconjuntos de $\\mathbb{R}$ formados por números reais compreendidos entre dois extremos.",
        "**Tipos de Intervalos:**",
        "• **Intervalo Aberto:** $]a, b[ = (a, b) = \\{x \\in \\mathbb{R} : a < x < b\\}$",
        "  Os extremos $a$ e $b$ não pertencem ao intervalo.",
        "• **Intervalo Fechado:** $[a, b] = \\{x \\in \\mathbb{R} : a \\leq x \\leq b\\}$",
        "  Os extremos $a$ e $b$ pertencem ao intervalo.",
        "• **Intervalo Semi-aberto à esquerda:** $]a, b] = (a, b] = \\{x \\in \\mathbb{R} : a < x \\leq b\\}$",
        "• **Intervalo Semi-aberto à direita:** $[a, b[ = [a, b) = \\{x \\in \\mathbb{R} : a \\leq x < b\\}$",
        "**Intervalos Ilimitados:**",
        "• $[a, +\\infty[ = [a, +\\infty) = \\{x \\in \\mathbb{R} : x \\geq a\\}$",
        "• $]a, +\\infty[ = (a, +\\infty) = \\{x \\in \\mathbb{R} : x > a\\}$",
        "• $]-\\infty, b] = (-\\infty, b] = \\{x \\in \\mathbb{R} : x \\leq b\\}$",
        "• $]-\\infty, b[ = (-\\infty, b) = \\{x \\in \\mathbb{R} : x < b\\}$",
        "• $]-\\infty, +\\infty[ = \\mathbb{R}$",
        "**Observação:** O símbolo $\\infty$ não é um número real, apenas indica que o intervalo não tem limite naquela direção. Por isso, intervalos com $\\infty$ são sempre abertos nesse extremo.",
        "**Operações com Intervalos:**",
        "As operações de união, interseção e diferença também se aplicam aos intervalos.",
        "Exemplo: $[1, 5] \\cap [3, 7] = [3, 5]$ e $[1, 5] \\cup [3, 7] = [1, 7]$"
      ]
    },
    {
      title: "1.5 Módulo ou Valor Absoluto",
      content: [
        "O **módulo** (ou valor absoluto) de um número real $x$, denotado por $|x|$, é definido como:",
        "$|x| = \\begin{cases} x, & \\text{se } x \\geq 0 \\\\ -x, & \\text{se } x < 0 \\end{cases}$",
        "**Interpretação Geométrica:** $|x|$ representa a distância de $x$ até a origem na reta numérica.",
        "**Propriedades do Módulo:**",
        "• $|x| \\geq 0$ para todo $x \\in \\mathbb{R}$",
        "• $|x| = 0 \\Leftrightarrow x = 0$",
        "• $|-x| = |x|$",
        "• $|x \\cdot y| = |x| \\cdot |y|$",
        "• $\\left|\\frac{x}{y}\\right| = \\frac{|x|}{|y|}$, para $y \\neq 0$",
        "• $|x + y| \\leq |x| + |y|$ (Desigualdade Triangular)",
        "• $|x - y| \\geq ||x| - |y||$",
        "**Inequações Modulares:**",
        "• $|x| < a \\Leftrightarrow -a < x < a$ (para $a > 0$)",
        "• $|x| > a \\Leftrightarrow x < -a \\text{ ou } x > a$ (para $a > 0$)",
        "• $|x - c| < r \\Leftrightarrow c - r < x < c + r$ (vizinhança de $c$ com raio $r$)"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Operações com Conjuntos",
      problem: "Dados os conjuntos $A = \\{1, 2, 3, 4, 5\\}$, $B = \\{3, 4, 5, 6, 7\\}$ e $C = \\{5, 6, 7, 8\\}$, determine: a) $A \\cup B$ b) $A \\cap B$ c) $A - B$ d) $(A \\cup B) \\cap C$",
      solution: [
        "a) $A \\cup B = \\{1, 2, 3, 4, 5, 6, 7\\}$",
        "Unimos todos os elementos de $A$ e $B$ sem repetição.",
        "b) $A \\cap B = \\{3, 4, 5\\}$",
        "Elementos comuns a $A$ e $B$.",
        "c) $A - B = \\{1, 2\\}$",
        "Elementos de $A$ que não pertencem a $B$.",
        "d) Primeiro: $A \\cup B = \\{1, 2, 3, 4, 5, 6, 7\\}$",
        "Depois: $(A \\cup B) \\cap C = \\{5, 6, 7\\}$"
      ]
    },
    {
      id: 2,
      title: "Conjunto das Partes",
      problem: "Dado o conjunto $A = \\{a, b, c\\}$, determine $\\mathcal{P}(A)$ e sua cardinalidade.",
      solution: [
        "O conjunto das partes contém todos os subconjuntos de $A$:",
        "$\\mathcal{P}(A) = \\{\\emptyset, \\{a\\}, \\{b\\}, \\{c\\}, \\{a,b\\}, \\{a,c\\}, \\{b,c\\}, \\{a,b,c\\}\\}$",
        "Cardinalidade: $|\\mathcal{P}(A)| = 2^3 = 8$ elementos",
        "Fórmula geral: Se $|A| = n$, então $|\\mathcal{P}(A)| = 2^n$"
      ]
    },
    {
      id: 3,
      title: "Operações com Intervalos",
      problem: "Dados os intervalos $I_1 = [-2, 5]$ e $I_2 = [3, 8[$, determine: a) $I_1 \\cap I_2$ b) $I_1 \\cup I_2$ c) $I_1 - I_2$",
      solution: [
        "a) $I_1 \\cap I_2 = [3, 5]$",
        "A interseção são os valores que pertencem a ambos os intervalos.",
        "b) $I_1 \\cup I_2 = [-2, 8[$",
        "A união engloba todos os valores de ambos os intervalos.",
        "c) $I_1 - I_2 = [-2, 3[$",
        "São os valores de $I_1$ que não pertencem a $I_2$."
      ]
    },
    {
      id: 4,
      title: "Resolução de Inequação Modular",
      problem: "Resolva a inequação $|2x - 3| < 5$ e represente a solução como intervalo.",
      solution: [
        "Aplicando a definição: $|u| < a \\Leftrightarrow -a < u < a$",
        "$|2x - 3| < 5 \\Leftrightarrow -5 < 2x - 3 < 5$",
        "Somando 3 em todos os membros:",
        "$-5 + 3 < 2x < 5 + 3$",
        "$-2 < 2x < 8$",
        "Dividindo por 2:",
        "$-1 < x < 4$",
        "**Solução:** $S = ]-1, 4[$"
      ]
    },
    {
      id: 5,
      title: "Cardinalidade da União",
      problem: "Em uma pesquisa com 100 estudantes, 60 estudam Matemática, 50 estudam Física e 20 estudam ambas as disciplinas. Quantos estudantes estudam pelo menos uma das disciplinas?",
      solution: [
        "Sejam $M$ = conjunto dos que estudam Matemática e $F$ = conjunto dos que estudam Física.",
        "Dados: $|M| = 60$, $|F| = 50$, $|M \\cap F| = 20$",
        "Aplicando a fórmula da cardinalidade da união:",
        "$|M \\cup F| = |M| + |F| - |M \\cap F|$",
        "$|M \\cup F| = 60 + 50 - 20 = 90$",
        "**Resposta:** 90 estudantes estudam pelo menos uma das disciplinas."
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "Se $A = \\{1, 2, 3\\}$ e $B = \\{2, 3, 4\\}$, então $A \\cap B$ é igual a:",
      options: ["$\\{1, 2, 3, 4\\}$", "$\\{2, 3\\}$", "$\\{1, 4\\}$", "$\\{1\\}$", "$\\emptyset$"],
      correctAnswer: 1,
      explanation: "A interseção contém os elementos comuns: $A \\cap B = \\{2, 3\\}$",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "O número de elementos do conjunto das partes de $\\{a, b, c, d\\}$ é:",
      options: ["4", "8", "12", "16", "24"],
      correctAnswer: 3,
      explanation: "Se $|A| = 4$, então $|\\mathcal{P}(A)| = 2^4 = 16$",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A solução da inequação $|x - 2| \\leq 3$ é o intervalo:",
      options: ["$[-1, 5]$", "$]-1, 5[$", "$[-5, 1]$", "$[1, 5]$", "$]-5, -1[$"],
      correctAnswer: 0,
      explanation: "$|x-2| \\leq 3 \\Leftrightarrow -3 \\leq x-2 \\leq 3 \\Leftrightarrow -1 \\leq x \\leq 5$",
      difficulty: "médio"
    },
    {
      id: 4,
      question: "Se $A \\cup B = A$, então necessariamente:",
      options: ["$A = B$", "$B \\subseteq A$", "$A \\subseteq B$", "$A \\cap B = \\emptyset$", "$B = \\emptyset$"],
      correctAnswer: 1,
      explanation: "Se $A \\cup B = A$, todos os elementos de $B$ já estão em $A$, logo $B \\subseteq A$",
      difficulty: "médio"
    },
    {
      id: 5,
      question: "O intervalo $]2, 7] \\cap [5, 10[$ é igual a:",
      options: ["$[5, 7]$", "$]5, 7]$", "$[5, 7[$", "$]2, 10[$", "$\\emptyset$"],
      correctAnswer: 0,
      explanation: "A interseção dos intervalos resulta em $[5, 7]$ (incluindo 5 e 7)",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "Se $A = \\{x \\in \\mathbb{N} : x < 6\\}$, então $A$ é igual a:",
      options: ["$\\{1, 2, 3, 4, 5\\}$", "$\\{0, 1, 2, 3, 4, 5\\}$", "$\\{1, 2, 3, 4, 5, 6\\}$", "$\\{0, 1, 2, 3, 4, 5, 6\\}$", "$\\{2, 3, 4, 5\\}$"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "Dados $A = \\{1, 2, 3, 4\\}$ e $B = \\{3, 4, 5, 6\\}$, o conjunto $A - B$ é:",
      options: ["$\\{1, 2\\}$", "$\\{5, 6\\}$", "$\\{3, 4\\}$", "$\\{1, 2, 5, 6\\}$", "$\\emptyset$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "Se $|A| = 5$ e $|B| = 7$ e $|A \\cap B| = 3$, então $|A \\cup B|$ é:",
      options: ["12", "9", "15", "8", "10"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 4,
      question: "A solução de $|3x + 1| > 4$ é:",
      options: ["$x < -\\frac{5}{3}$ ou $x > 1$", "$-\\frac{5}{3} < x < 1$", "$x < 1$ ou $x > \\frac{5}{3}$", "$-1 < x < \\frac{5}{3}$", "$x > 1$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 5,
      question: "O complementar de $A = \\{x \\in \\mathbb{R} : -2 < x \\leq 5\\}$ em relação a $\\mathbb{R}$ é:",
      options: ["$]-\\infty, -2] \\cup ]5, +\\infty[$", "$[-\\infty, -2[ \\cup [5, +\\infty]$", "$]-\\infty, -2[ \\cup ]5, +\\infty[$", "$]-\\infty, -2] \\cup [5, +\\infty[$", "$[-2, 5]$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "Se $A \\triangle B = \\emptyset$, então:",
      options: ["$A \\cap B = \\emptyset$", "$A = \\emptyset$ e $B = \\emptyset$", "$A = B$", "$A \\cup B = \\emptyset$", "$A \\subset B$"],
      correctAnswer: 2,
      difficulty: "difícil"
    },
    {
      id: 7,
      question: "O número de subconjuntos de $\\{1, 2, 3, 4, 5\\}$ que contêm o elemento 1 é:",
      options: ["8", "16", "32", "15", "31"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 8,
      question: "Se $A \\times B$ possui 12 elementos e $|A| = 3$, então $|B|$ é:",
      options: ["4", "9", "6", "3", "15"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "O intervalo $[-3, 2[ \\cup ]0, 5]$ é igual a:",
      options: ["$[-3, 5]$", "$]0, 2[$", "$[-3, 5[$", "$]-3, 5]$", "$[-3, 2[$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 10,
      question: "A solução de $|x^2 - 4| = 0$ é:",
      options: ["$\\{2\\}$", "$\\{-2\\}$", "$\\{-2, 2\\}$", "$\\{4\\}$", "$\\emptyset$"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 11,
      question: "Se $(A \\cup B)^c = \\{1, 2\\}$ e $U = \\{1, 2, 3, 4, 5\\}$, então $A \\cup B$ é:",
      options: ["$\\{3, 4, 5\\}$", "$\\{1, 2\\}$", "$\\{1, 2, 3, 4, 5\\}$", "$\\{3, 4\\}$", "$\\{4, 5\\}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 12,
      question: "Quantos elementos tem o conjunto $\\{x \\in \\mathbb{Z} : |x| \\leq 3\\}$?",
      options: ["3", "6", "7", "4", "8"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 13,
      question: "Se $A = ]1, 5[$ e $B = [3, 7]$, então $A - B$ é:",
      options: ["$]1, 3[$", "$]1, 3]$", "$[1, 3[$", "$]1, 5[$", "$\\emptyset$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 14,
      question: "O conjunto $\\{x \\in \\mathbb{R} : x^2 < 9\\}$ pode ser escrito como:",
      options: ["$]-3, 3[$", "$[-3, 3]$", "$]0, 3[$", "$]-9, 9[$", "$\\{-3, 3\\}$"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 15,
      question: "Se $A^c \\cap B^c = \\emptyset$, então:",
      options: ["$A = B$", "$A \\cup B = U$", "$A \\cap B = U$", "$A \\cap B = \\emptyset$", "$A = B^c$"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 16,
      question: "O valor de $||−5| − |−8||$ é:",
      options: ["3", "-3", "13", "-13", "0"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 17,
      question: "Se $A \\cap B = A$, podemos concluir que:",
      options: ["$A = B$", "$B \\subseteq A$", "$A \\subseteq B$", "$A \\cap B = \\emptyset$", "$A = \\emptyset$"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 18,
      question: "A representação por intervalo de $\\{x \\in \\mathbb{R} : x \\geq -1\\}$ é:",
      options: ["$[-1, +\\infty[$", "$]-1, +\\infty[$", "$]-\\infty, -1]$", "$[-1, +\\infty]$", "$]-1, +\\infty]$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 19,
      question: "Em uma turma de 40 alunos, 25 gostam de matemática, 20 gostam de física e 8 gostam de ambas. Quantos não gostam de nenhuma?",
      options: ["3", "5", "7", "10", "12"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 20,
      question: "Se $A = \\{1, \\{2\\}, 3\\}$, qual das alternativas é verdadeira?",
      options: ["$\\{2\\} \\in A$", "$2 \\in A$", "$\\{1, 2\\} \\subset A$", "$\\{\\{2\\}\\} \\in A$", "$|A| = 4$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 21,
      question: "O conjunto solução de $|2x - 1| = |x + 3|$ é:",
      options: ["$\\{-2, 4\\}$", "$\\{-\\frac{2}{3}, 4\\}$", "$\\{4\\}$", "$\\{-2\\}$", "$\\emptyset$"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 22,
      question: "Se $A = \\{x \\in \\mathbb{N} : x$ é divisor de $12\\}$, então $|A|$ é:",
      options: ["4", "5", "6", "7", "12"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 23,
      question: "O intervalo $]a, b[ \\cap [a, b]$ é igual a:",
      options: ["$]a, b[$", "$[a, b]$", "$\\{a, b\\}$", "$\\emptyset$", "$]a, b]$"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 24,
      question: "Se $|x - 3| + |x + 2| = 5$, então $x$ pertence ao intervalo:",
      options: ["$[-2, 3]$", "$]-2, 3[$", "$]3, +\\infty[$", "$]-\\infty, -2[$", "$\\{-2, 3\\}$"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 25,
      question: "A diferença simétrica $\\{1, 2, 3\\} \\triangle \\{2, 3, 4\\}$ é:",
      options: ["$\\{1, 4\\}$", "$\\{2, 3\\}$", "$\\{1, 2, 3, 4\\}$", "$\\{1\\}$", "$\\emptyset$"],
      correctAnswer: 0,
      difficulty: "médio"
    }
  ]
};
