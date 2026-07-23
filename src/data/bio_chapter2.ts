import { Chapter } from '../types';

export const bioChapter2: Chapter = {
  id: 2,
  title: "Citologia",
  sections: [
    {
      title: "2.1 Estrutura Celular",
      content: [
        "**Teoria Celular:**",
        "1. Todos os seres vivos são formados por células",
        "2. A célula é a unidade básica da vida",
        "3. Toda célula surge de outra célula preexistente",
        "**Tipos de Células:**",
        "• **Procariontes:** Sem núcleo organizado (bactérias)",
        "• **Eucariontes:** Com núcleo organizado (animais, plantas, fungos, protistas)",
        "**Tamanho Celular:**",
        "• Bactérias: 1-10 μm",
        "• Células animais: 10-30 μm",
        "• Células vegetais: 10-100 μm",
        "• Óvulo humano: 100 μm (visível a olho nu)"
      ]
    },
    {
      title: "2.2 Células Procarióticas e Eucarióticas",
      content: [
        "**Células Procarióticas:**",
        "• Sem membrana nuclear (carioteca)",
        "• DNA circular no citoplasma (nucleoide)",
        "• Sem organelos membranares",
        "• Ribossomos 70S",
        "• Parede celular (peptidoglicano)",
        "• Ex: Bactérias e Archaea",
        "**Células Eucarióticas:**",
        "• Com núcleo delimitado por membrana",
        "• DNA linear associado a histonas",
        "• Com organelos membranares",
        "• Ribossomos 80S",
        "• Citoesqueleto organizado",
        "**Diferenças Animal vs Vegetal:**",
        "• **Animal:** Centríolos, lisossomas, sem parede celular",
        "• **Vegetal:** Parede celular, cloroplastos, vacúolo central"
      ]
    },
    {
      title: "2.3 Organelos Celulares",
      content: [
        "**Mitocôndria:**",
        "• Respiração celular e produção de ATP",
        "• DNA próprio (herança materna)",
        "• Teoria endossimbiótica",
        "**Retículo Endoplasmático:**",
        "• **Rugoso (REr):** Com ribossomos, síntese proteica",
        "• **Liso (REl):** Sem ribossomos, síntese de lipídios, detoxificação",
        "**Complexo de Golgi:**",
        "• Modificação, empacotamento e secreção de proteínas",
        "• Formação do acrossomo e lisossomas",
        "**Lisossomas:**",
        "• Digestão intracelular",
        "• Enzimas hidrolíticas",
        "• Autofagia e autólise",
        "**Peroxissomas:**",
        "• Degradação de peróxido de hidrogênio (H₂O₂)",
        "• Oxidação de ácidos graxos",
        "**Ribossomos:**",
        "• Síntese de proteínas",
        "• Livres ou associados ao RE",
        "**Centríolos:**",
        "• Formação do fuso mitótico",
        "• Origem de cílios e flagelos",
        "**Vacúolos:**",
        "• Armazenamento (vegetais: grande vacúolo central)",
        "**Cloroplastos:**",
        "• Fotossíntese (plantas e algas)",
        "• Contêm clorofila",
        "• DNA próprio"
      ]
    },
    {
      title: "2.4 Membrana Plasmática",
      content: [
        "**Estrutura - Modelo do Mosaico Fluido:**",
        "• Bicamada fosfolipídica",
        "• Proteínas integrais e periféricas",
        "• Colesterol (animal) - estabilidade",
        "• Glicocálix (reconhecimento celular)",
        "**Propriedades:**",
        "• **Permeabilidade seletiva:** Controla entrada/saída",
        "• **Fluidez:** Fosfolipídios e proteínas movem-se",
        "**Composição:**",
        "• Fosfolipídios (cabeça hidrofílica, cauda hidrofóbica)",
        "• Proteínas (transporte, reconhecimento, enzimas)",
        "• Carboidratos (glicocálix)",
        "• Colesterol (animais)"
      ]
    },
    {
      title: "2.5 Transporte Celular",
      content: [
        "**Transporte Passivo (sem gasto de ATP):**",
        "• **Difusão simples:** Moléculas pequenas (O₂, CO₂)",
        "• **Difusão facilitada:** Proteínas transportadoras",
        "• **Osmose:** Água através de membrana semipermeável",
        "  - **Hipotônico:** Menor concentração de soluto",
        "  - **Isotônico:** Mesma concentração",
        "  - **Hipertônico:** Maior concentração de soluto",
        "**Transporte Ativo (com gasto de ATP):**",
        "• Contra gradiente de concentração",
        "• **Bomba Na⁺/K⁺:** 3 Na⁺ saem, 2 K⁺ entram",
        "**Transporte em Bloco:**",
        "• **Endocitose:** Entrada de materiais",
        "  - Fagocitose (partículas sólidas)",
        "  - Pinocitose (líquidos)",
        "• **Exocitose:** Saída de materiais (secreção)"
      ]
    },
    {
      title: "2.6 Mitose e Meiose",
      content: [
        "**Ciclo Celular:**",
        "• **Intérfase:** G₁ (crescimento), S (replicação DNA), G₂ (preparação)",
        "• **Fase M:** Mitose/Meiose + Citocinese",
        "**Mitose (Divisão Equacional):**",
        "• Uma célula → Duas células geneticamente idênticas",
        "• 2n → 2n (mantém número de cromossomas)",
        "• **Fases:** Prófase, Metáfase, Anáfase, Telófase",
        "• Função: Crescimento, reparação, reprodução assexuada",
        "**Meiose (Divisão Reducional):**",
        "• Uma célula → Quatro células geneticamente diferentes",
        "• 2n → n (reduz número de cromossomas pela metade)",
        "• **Meiose I:** Reducional (separação homólogos)",
        "• **Meiose II:** Equacional (separação cromátides)",
        "• Função: Formação de gametas",
        "**Diferenças Importantes:**",
        "• **Crossing-over:** Permuta genética (prófase I)",
        "• **Variabilidade genética:** Meiose gera diversidade"
      ]
    },
    {
      title: "2.7 Fotossíntese",
      content: [
        "**Equação Geral:**",
        "6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂",
        "**Local:** Cloroplastos (tilacoides e estroma)",
        "**Fases:**",
        "• **Fase Clara (Fotoquímica):** Tilacoides",
        "  - Fotólise da água: H₂O → 2H⁺ + ½O₂ + 2e⁻",
        "  - Produção de ATP (fotofosforilação)",
        "  - Produção de NADPH",
        "• **Fase Escura (Ciclo de Calvin):** Estroma",
        "  - Fixação de CO₂",
        "  • Produção de glicose",
        "  - Usa ATP e NADPH da fase clara",
        "**Fatores que Influenciam:**",
        "• Intensidade luminosa",
        "• Concentração de CO₂",
        "• Temperatura",
        "• Disponibilidade de água"
      ]
    },
    {
      title: "2.8 Respiração Celular",
      content: [
        "**Equação Geral:**",
        "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (energia)",
        "**Tipos:**",
        "• **Aeróbica:** Com oxigênio (mais eficiente)",
        "• **Anaeróbica:** Sem oxigênio (fermentação)",
        "**Respiração Aeróbica - 3 Fases:**",
        "• **Glicólise:** Citoplasma",
        "  - Glicose → 2 Piruvato + 2 ATP + 2 NADH",
        "• **Ciclo de Krebs:** Matriz mitocondrial",
        "  - Piruvato → CO₂ + NADH + FADH₂ + ATP",
        "• **Cadeia Respiratória:** Cristas mitocondriais",
        "  - NADH/FADH₂ → ATP (fosforilação oxidativa)",
        "  - Aceitador final: O₂ → H₂O",
        "**Saldo Energético:** ~36-38 ATP por glicose",
        "**Fermentação:**",
        "• **Alcoólica:** Leveduras → Etanol + CO₂",
        "• **Láctica:** Músculos → Ácido láctico",
        "• Saldo: 2 ATP por glicose"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Osmose em Células",
      problem: "O que acontece com uma célula animal colocada em solução hipotônica?",
      solution: [
        "**Resposta:** A célula incha e pode sofrer lise (rompimento).",
        "**Explicação:**",
        "• Solução hipotônica = menor concentração de soluto fora",
        "• Água entra na célula por osmose",
        "• Célula animal sem parede celular → incha até romper",
        "• Célula vegetal com parede celular → turgência (não rompe)"
      ]
    },
    {
      id: 2,
      title: "Mitose vs Meiose",
      problem: "Quantas células e com quantos cromossomas resultam da mitose e meiose de uma célula 2n=46?",
      solution: [
        "**Mitose:**",
        "• 1 célula → 2 células",
        "• Cada uma com 46 cromossomas (2n)",
        "• Geneticamente idênticas",
        "**Meiose:**",
        "• 1 célula → 4 células",
        "• Cada uma com 23 cromossomas (n)",
        "• Geneticamente diferentes"
      ]
    },
    {
      id: 3,
      title: "Saldo Energético",
      problem: "Qual o saldo de ATP na respiração aeróbica vs fermentação?",
      solution: [
        "**Respiração Aeróbica:**",
        "• Glicólise: 2 ATP",
        "• Ciclo de Krebs: 2 ATP",
        "• Cadeia Respiratória: 32-34 ATP",
        "• **Total: ~36-38 ATP**",
        "**Fermentação:**",
        "• Apenas glicólise",
        "• **Total: 2 ATP**",
        "**Conclusão:** Respiração é 18x mais eficiente"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "Qual organelo é responsável pela produção de ATP?",
      options: ["Ribossomo", "Mitocôndria", "Golgi", "Lisossoma", "Retículo"],
      correctAnswer: 1,
      explanation: "Mitocôndrias realizam respiração celular",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "A fotossíntese ocorre nos:",
      options: ["Mitocôndrias", "Cloroplastos", "Lisossomas", "Ribossomos", "Núcleos"],
      correctAnswer: 1,
      explanation: "Cloroplastos contêm clorofila",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "Na mitose, uma célula 2n=20 origina:",
      options: ["2 células com 10 cromossomas", "2 células com 20 cromossomas", "4 células com 10 cromossomas", "4 células com 20 cromossomas", "1 célula com 40 cromossomas"],
      correctAnswer: 1,
      explanation: "Mitose mantém o número de cromossomas",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "As células procariontes NÃO possuem:",
      options: ["Membrana plasmática", "DNA", "Ribossomos", "Núcleo organizado", "Citoplasma"],
      correctAnswer: 3,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "Qual organelo sintetiza proteínas?",
      options: ["Mitocôndria", "Golgi", "Ribossomo", "Lisossoma", "Vacúolo"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A membrana plasmática é composta principalmente por:",
      options: ["Proteínas apenas", "Fosfolipídios e proteínas", "Carboidratos", "DNA", "RNA"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "O transporte ativo requer:",
      options: ["Água", "ATP", "Oxigênio", "Glicose", "Sal"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "A fase da mitose onde os cromossomas alinham no equador é:",
      options: ["Prófase", "Metáfase", "Anáfase", "Telófase", "Intérfase"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "O crossing-over ocorre na:",
      options: ["Mitose", "Meiose I", "Meiose II", "Glicólise", "Fotossíntese"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 7,
      question: "Na fotossíntese, o oxigênio liberado vem de:",
      options: ["CO₂", "H₂O", "Glicose", "Clorofila", "ATP"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 8,
      question: "A glicólise ocorre no:",
      options: ["Núcleo", "Mitocôndria", "Citoplasma", "Golgi", "RE"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "Qual NÃO é um produto da respiração celular?",
      options: ["CO₂", "H₂O", "ATP", "O₂", "Calor"],
      correctAnswer: 3,
      difficulty: "médio"
    },
    {
      id: 10,
      question: "Os lisossomas contêm:",
      options: ["DNA", "Enzimas digestivas", "Clorofila", "ATP", "Ribossomos"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 11,
      question: "A bomba Na⁺/K⁺ é um exemplo de:",
      options: ["Difusão simples", "Osmose", "Transporte ativo", "Fagocitose", "Pinocitose"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 12,
      question: "Células vegetais possuem parede celular de:",
      options: ["Quitina", "Celulose", "Proteína", "Lipídios", "Amido"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 13,
      question: "O ciclo de Krebs ocorre na:",
      options: ["Matriz mitocondrial", "Cristas mitocondriais", "Citoplasma", "Núcleo", "Golgi"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 14,
      question: "A fermentação láctica ocorre em:",
      options: ["Leveduras", "Músculos", "Plantas", "Bactérias apenas", "Vírus"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 15,
      question: "Quantos ATP são produzidos na fermentação?",
      options: ["2", "4", "36", "38", "0"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 16,
      question: "O complexo de Golgi é responsável por:",
      options: ["Produzir ATP", "Empacotar proteínas", "Fazer fotossíntese", "Digerir materiais", "Replicar DNA"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 17,
      question: "Células haploides são produzidas por:",
      options: ["Mitose", "Meiose", "Fissão binária", "Brotamento", "Regeneração"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 18,
      question: "O glicocálix está associado à:",
      options: ["Produção de ATP", "Reconhecimento celular", "Fotossíntese", "Divisão celular", "Digestão"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 19,
      question: "A fase S da intérfase é quando ocorre:",
      options: ["Crescimento celular", "Replicação do DNA", "Divisão celular", "Morte celular", "Diferenciação"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 20,
      question: "Qual organelo NÃO tem membrana?",
      options: ["Mitocôndria", "Ribossomo", "Lisossoma", "Golgi", "RE"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 21,
      question: "A turgência celular ocorre em células vegetais em meio:",
      options: ["Hipotônico", "Isotônico", "Hipertônico", "Seco", "Ácido"],
      correctAnswer: 0,
      difficulty: "difícil"
    },
    {
      id: 22,
      question: "Os peroxissomas degradam:",
      options: ["Glicose", "H₂O₂", "Proteínas", "DNA", "RNA"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 23,
      question: "A teoria endossimbiótica explica a origem de:",
      options: ["Núcleo e RE", "Mitocôndrias e cloroplastos", "Golgi e lisossomas", "Ribossomos e centríolos", "Membrana e parede"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 24,
      question: "O aceitador final de elétrons na respiração é:",
      options: ["CO₂", "H₂O", "O₂", "NAD⁺", "FAD"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 25,
      question: "A citocinese é a divisão do:",
      options: ["Núcleo", "DNA", "Citoplasma", "Cromossoma", "Organelo"],
      correctAnswer: 2,
      difficulty: "fácil"
    }
  ]
};
