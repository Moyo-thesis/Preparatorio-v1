import { Chapter } from '../types';

export const bioChapter3: Chapter = {
  id: 3,
  title: "Genética",
  sections: [
    {
      title: "3.1 ADN e ARN",
      content: [
        "**Ácido Desoxirribonucleico (ADN):**",
        "• Dupla hélice (Watson e Crick, 1953)",
        "• Nucleotídeos: Fosfato + Desoxirribose + Base nitrogenada",
        "• Bases: Adenina (A), Timina (T), Citosina (C), Guanina (G)",
        "• Emparelhamento: A-T (2 pontes H), C-G (3 pontes H)",
        "• Função: Armazenar informação genética",
        "**Ácido Ribonucleico (ARN):**",
        "• Fita simples",
        "• Ribose em vez de desoxirribose",
        "• Uracila (U) em vez de Timina",
        "• **Tipos:**",
        "  - ARNm (mensageiro): Leva informação do DNA",
        "  - ARNt (transferência): Transporta aminoácidos",
        "  - ARNr (ribossómico): Componente dos ribossomos",
        "**Replicação do DNA:**",
        "• Semiconservativa (cada nova molécula tem uma fita antiga)",
        "• Enzima principal: DNA polimerase",
        "• Ocorre na fase S da intérfase"
      ]
    },
    {
      title: "3.2 Genes e Cromossomas",
      content: [
        "**Gene:** Segmento de DNA que codifica uma proteína",
        "**Cromossoma:** DNA condensado com proteínas (histonas)",
        "**Cromossomas Homólogos:**",
        "• Par de cromossomas (um paterno, um materno)",
        "• Mesmos genes, possivelmente alelos diferentes",
        "**Locus (Loci):** Posição do gene no cromossoma",
        "**Alelo:** Versão alternativa de um gene",
        "**Genótipo:** Constituição genética (ex: AA, Aa, aa)",
        "**Fenótipo:** Característica observável",
        "**Homozigótico:** Alelos iguais (AA ou aa)",
        "**Heterozigótico:** Alelos diferentes (Aa)",
        "**Dominante:** Expressa-se em homozigose ou heterozigose (A)",
        "**Recessivo:** Só expressa em homozigose (a)",
        "**Cariótipo:** Conjunto de cromossomas de uma célula",
        "• Humano: 46 cromossomas (23 pares)",
        "• 22 pares autossómicos + 1 par sexual (XX ou XY)"
      ]
    },
    {
      title: "3.3 Leis de Mendel",
      content: [
        "**Gregor Mendel (1865) - Pai da Genética**",
        "Experimentos com ervilhas (Pisum sativum)",
        "**1ª Lei de Mendel (Lei da Segregação):**",
        "• Cada caráter é determinado por um par de fatores (alelos)",
        "• Alelos se separam na formação dos gametas",
        "• Cada gameta recebe apenas um alelo",
        "**2ª Lei de Mendel (Lei da Segregação Independente):**",
        "• Alelos de genes diferentes segregam independentemente",
        "• Válido para genes em cromossomas diferentes",
        "**Cruzamento Monohíbrido:**",
        "• Um caráter (ex: cor da semente)",
        "• F1: 100% heterozigóticos",
        "• F2: 3:1 (dominante:recessivo)",
        "**Cruzamento Dihíbrido:**",
        "• Dois caracteres (ex: cor e textura)",
        "• F2: 9:3:3:1",
        "**Heredograma:** Árvore genealógica genética"
      ]
    },
    {
      title: "3.4 Hereditariedade",
      content: [
        "**Padrões de Herança:**",
        "**1. Dominância Completa:**",
        "• Heterozigótico igual ao homozigótico dominante",
        "• Ex: AA = Aa (fenótipo dominante)",
        "**2. Codominância:**",
        "• Ambos alelos expressam-se no heterozigótico",
        "• Ex: Grupo sanguíneo AB",
        "**3. Dominância Incompleta:**",
        "• Heterozigótico com fenótipo intermédio",
        "• Ex: Flores vermelhas × brancas = rosas",
        "**4. Alelos Múltiplos:**",
        "• Mais de dois alelos para um gene",
        "• Ex: Grupos sanguíneos (IA, IB, i)",
        "**5. Herança Ligada ao Sexo:**",
        "• Genes no cromossoma X",
        "• Ex: Daltonismo, hemofilia",
        "• Mais comum em homens (XY)",
        "**6. Herança Autossómica:**",
        "• Genes em cromossomas não-sexuais",
        "• Afeta homens e mulheres igualmente"
      ]
    },
    {
      title: "3.5 Mutações",
      content: [
        "**Mutação:** Alteração no material genético",
        "**Tipos de Mutação:**",
        "**1. Gênicas (pontuais):**",
        "• **Substituição:** Troca de uma base",
        "  - Silenciosa: mesmo aminoácido",
        "  - Missense: aminoácido diferente",
        "  - Nonsense: códon de parada",
        "• **Inserção:** Adição de bases",
        "• **Deleção:** Perda de bases",
        "• **Frameshift:** Deslocamento da leitura",
        "**2. Cromossómicas:**",
        "• **Estruturais:** Deleção, duplicação, inversão, translocação",
        "• **Numéricas:**",
        "  - Aneuploidia: alteração em alguns cromossomas",
        "  - Euploidia: alteração em todo o conjunto",
        "  - Ex: Síndrome de Down (trissomia 21)",
        "**Causas de Mutações:**",
        "• **Espontâneas:** Erros na replicação",
        "• **Induzidas:** Agentes mutagênicos",
        "  - Físicos: radiação UV, raios X",
        "  - Químicos: tabaco, pesticidas",
        "  - Biológicos: vírus",
        "**Importância:**",
        "• Fonte de variabilidade genética",
        "• Pode ser prejudicial, neutra ou benéfica",
        "• Base da evolução"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Cruzamento Monohíbrido",
      problem: "Cruze duas plantas heterozigóticas para cor da flor (Aa × Aa). Qual a proporção fenotípica?",
      solution: [
        "**Quadro de Punnett:**",
        "```\n     A    a\n  A  AA   Aa\n  a  Aa   aa\n```",
        "**Genótipos:** 1 AA : 2 Aa : 1 aa",
        "**Fenótipos:** 3 dominantes : 1 recessivo",
        "**Proporção:** 75% dominante, 25% recessivo"
      ]
    },
    {
      id: 2,
      title: "Grupos Sanguíneos",
      problem: "Pai tipo A (IAi) e mãe tipo B (IBi) podem ter filho tipo O?",
      solution: [
        "**Genótipos dos pais:** IAi × IBi",
        "**Gametas possíveis:**",
        "• Pai: IA ou i",
        "• Mãe: IB ou i",
        "**Combinações:** IAIB (AB), IAi (A), IBi (B), ii (O)",
        "**Resposta:** SIM, 25% de chance de filho tipo O (ii)"
      ]
    },
    {
      id: 3,
      title: "Herança Ligada ao Sexo",
      problem: "Mulher portadora de daltonismo (XᴰXᵈ) casa com homem normal (XᴰY). Qual a chance de filho homem daltônico?",
      solution: [
        "**Cruzamento:** XᴰXᵈ × XᴰY",
        "**Filhos possíveis:**",
        "• Mulheres: XᴰXᴰ (normal), XᴰXᵈ (portadora)",
        "• Homens: XᴰY (normal), XᵈY (daltônico)",
        "**Chance de homem daltônico:** 25% do total, 50% dos homens"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "No DNA, a adenina emparelha com:",
      options: ["Citosina", "Guanina", "Timina", "Uracila", "Ribose"],
      correctAnswer: 2,
      explanation: "A emparelha com T (2 pontes de hidrogênio)",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "Um indivíduo Aa é:",
      options: ["Homozigótico dominante", "Homozigótico recessivo", "Heterozigótico", "Hemizigótico", "Nulozigótico"],
      correctAnswer: 2,
      explanation: "Alelos diferentes = heterozigótico",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A síndrome de Down é causada por:",
      options: ["Monossomia do X", "Trissomia do 21", "Trissomia do 18", "Deleção no 5", "Mutação gênica"],
      correctAnswer: 1,
      explanation: "Trissomia do cromossoma 21",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "O DNA tem estrutura de:",
      options: ["Fita simples", "Dupla hélice", "Triple hélice", "Círculo", "Linear apenas"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "Qual base NÃO existe no DNA?",
      options: ["Adenina", "Timina", "Uracila", "Citosina", "Guanina"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "O RNA contém qual açúcar?",
      options: ["Glicose", "Desoxirribose", "Ribose", "Frutose", "Sacarose"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "Quantos cromossomas tem uma célula humana normal?",
      options: ["23", "46", "48", "44", "92"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "O genótipo refere-se a:",
      options: ["Aparência", "Constituição genética", "Ambiente", "Comportamento", "Doenças"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 6,
      question: "Na 1ª lei de Mendel, a proporção F2 é:",
      options: ["1:1", "2:1", "3:1", "9:3:3:1", "1:2:1"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 7,
      question: "Cruzamento diíbrido em F2 resulta em:",
      options: ["3:1", "1:2:1", "9:3:3:1", "1:1:1:1", "1:1"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "Grupo sanguíneo AB é exemplo de:",
      options: ["Dominância completa", "Codominância", "Dominância incompleta", "Recessividade", "Mutação"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "O daltonismo é herança:",
      options: ["Autossómica dominante", "Autossómica recessiva", "Ligada ao X", "Ligada ao Y", "Mitocondrial"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 10,
      question: "Homens têm maior chance de doenças ligadas ao X porque:",
      options: ["Têm mais genes", "Têm apenas um X", "Têm Y grande", "São mais fracos", "Têm menos DNA"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 11,
      question: "Uma mutação silenciosa:",
      options: ["Muda aminoácido", "Não muda aminoácido", "Cria códon stop", "Deleta gene", "Duplica gene"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 12,
      question: "A replicação do DNA é:",
      options: ["Conservativa", "Semiconservativa", "Dispersiva", "Aleatória", "Inexistente"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 13,
      question: "O gene para cor dos olhos está em:",
      options: ["Cromossoma sexual", "Cromossoma autossómico", "DNA mitocondrial", "RNA", "Ribossomo"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 14,
      question: "Alelo recessivo só se expressa em:",
      options: ["Heterozigose", "Homozigose", "Hemizigose", "Qualquer caso", "Nunca"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 15,
      question: "Pais Aa × Aa têm chance de filho aa de:",
      options: ["0%", "25%", "50%", "75%", "100%"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 16,
      question: "Qual é o alelo dominante em IAIB?",
      options: ["IA apenas", "IB apenas", "Ambos", "Nenhum", "i"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 17,
      question: "A trissomia 21 causa:",
      options: ["Turner", "Klinefelter", "Down", "Edwards", "Patau"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 18,
      question: "Agentes mutagênicos incluem:",
      options: ["Radiação UV", "Água", "Oxigênio", "Glicose", "Proteínas"],
      correctAnswer: 0,
      difficulty: "fácil"
    },
    {
      id: 19,
      question: "O fenótipo é influenciado por:",
      options: ["Genótipo apenas", "Ambiente apenas", "Genótipo e ambiente", "Sorte", "Idade apenas"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 20,
      question: "Cromossomas homólogos têm:",
      options: ["Mesmos alelos", "Mesmos genes", "Tamanho diferente", "Origem igual", "Função diferente"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 21,
      question: "Uma mulher daltônica (XᵈXᵈ) e homem normal (XᴰY) terão:",
      options: ["Todos filhos normais", "Todas filhas portadoras", "Filhos daltônicos", "Filhas daltônicas", "Todos normais"],
      correctAnswer: 2,
      difficulty: "difícil"
    },
    {
      id: 22,
      question: "O ARN mensageiro é produzido por:",
      options: ["Replicação", "Transcrição", "Tradução", "Mutação", "Recombinação"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 23,
      question: "Cada códon no mRNA codifica:",
      options: ["Um gene", "Um aminoácido", "Uma proteína", "Um cromossoma", "Uma célula"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 24,
      question: "A hemofilia afeta principalmente:",
      options: ["Mulheres", "Homens", "Idosos", "Crianças", "Igual ambos"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 25,
      question: "Klinefelter é representado por:",
      options: ["XO", "XXY", "XXX", "XYY", "XY"],
      correctAnswer: 1,
      difficulty: "difícil"
    }
  ]
};
