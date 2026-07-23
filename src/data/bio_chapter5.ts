import { Chapter } from '../types';

export const bioChapter5: Chapter = {
  id: 5,
  title: "Ecologia",
  sections: [
    {
      title: "5.1 Ecossistemas",
      content: [
        "**Ecologia:** Estudo das relações entre seres vivos e ambiente",
        "**Conceitos Fundamentais:**",
        "• **Espécie:** Grupo de organismos que cruzam entre si",
        "• **População:** Indivíduos da mesma espécie num local",
        "• **Comunidade (Biocenose):** Populações diferentes num local",
        "• **Ecossistema:** Comunidade + Meio físico (Biótopo)",
        "• **Biosfera:** Conjunto de todos ecossistemas",
        "**Habitat:** Local onde vive um organismo",
        "**Nicho Ecológico:** Papel/função do organismo no ecossistema",
        "• O que come, quando, onde, como se reproduz",
        "**Fatores Ecológicos:**",
        "• **Bióticos:** Outros seres vivos",
        "• **Abióticos:** Luz, temperatura, água, solo, pH",
        "**Biomas:** Grandes ecossistemas terrestres",
        "• Floresta tropical, savana, deserto, tundra, taiga"
      ]
    },
    {
      title: "5.2 Cadeias Alimentares",
      content: [
        "**Cadeia Alimentar:** Sequência de transferência de energia",
        "**Níveis Tróficos:**",
        "• **Produtores:** Autotróficos (plantas, algas)",
        "• **Consumidores Primários:** Herbívoros",
        "• **Consumidores Secundários:** Carnívoros",
        "• **Consumidores Terciários:** Predadores de topo",
        "• **Decompositores:** Bactérias e fungos",
        "**Teia Alimentar:** Conjunto de cadeias interligadas",
        "**Pirâmides Ecológicas:**",
        "• **Energia:** Sempre decresce (10% transferido)",
        "• **Biomassa:** Quantidade de matéria orgânica",
        "• **Números:** Quantidade de indivíduos",
        "**Fluxo de Energia:**",
        "• Unidirecional (Sol → Produtores → Consumidores)",
        "• Perde-se como calor em cada nível",
        "• Necessita reposição constante (Sol)",
        "**Bioacumulação:** Acúmulo de toxinas ao longo da cadeia"
      ]
    },
    {
      title: "5.3 Ciclos Biogeoquímicos",
      content: [
        "Ciclos de elementos entre seres vivos e ambiente",
        "**Ciclo da Água:**",
        "• Evaporação → Condensação → Precipitação",
        "• Transpiração das plantas",
        "• Infiltração no solo",
        "**Ciclo do Carbono:**",
        "• Fotossíntese: CO₂ → Matéria orgânica",
        "• Respiração: Matéria orgânica → CO₂",
        "• Combustão: Libera CO₂",
        "• Reservatórios: Atmosfera, oceanos, fósseis",
        "**Ciclo do Oxigênio:**",
        "• Fotossíntese: Libera O₂",
        "• Respiração: Consome O₂",
        "• Camada de ozônio (O₃): Protege de UV",
        "**Ciclo do Nitrogênio:**",
        "• **Fixação:** N₂ → NH₃ (bactérias)",
        "• **Nitrificação:** NH₃ → NO₂⁻ → NO₃⁻",
        "• **Assimilação:** Plantas absorvem NO₃⁻",
        "• **Desnitrificação:** NO₃⁻ → N₂ (atmosfera)",
        "• Bactérias: Rhizobium (leguminosas), Nitrosomonas",
        "**Ciclo do Fósforo:**",
        "• Sem fase gasosa",
        "• Rochas → Solo → Organismos → Sedimentos"
      ]
    },
    {
      title: "5.4 Poluição Ambiental",
      content: [
        "**Poluição:** Alteração nociva do ambiente",
        "**Tipos de Poluição:**",
        "**1. Atmosférica:**",
        "• Gases: CO, SO₂, NOₓ (chuva ácida)",
        "• Efeito estufa: CO₂, CH₄ (aquecimento global)",
        "• Destruição camada de ozônio: CFCs",
        "• Partículas em suspensão",
        "**2. Hídrica:**",
        "• Esgotos domésticos",
        "• Produtos químicos industriais",
        "• Petróleo (marés negras)",
        "• Eutrofização (excesso nutrientes)",
        "**3. do Solo:**",
        "• Pesticidas e herbicidas",
        "• Lixo não biodegradável",
        "• Metais pesados",
        "**4. Radioativa:**",
        "• Acidentes nucleares",
        "• Resíduos radioativos",
        "**Consequências:**",
        "• Perda de biodiversidade",
        "• Doenças respiratórias e cancerígenas",
        "• Alterações climáticas",
        "• Destruição de habitats"
      ]
    },
    {
      title: "5.5 Conservação da Biodiversidade",
      content: [
        "**Biodiversidade:** Variedade de vida na Terra",
        "**Níveis:**",
        "• Diversidade genética",
        "• Diversidade de espécies",
        "• Diversidade de ecossistemas",
        "**Ameaças:**",
        "• Destruição de habitats",
        "• Caça e pesca excessivas",
        "• Espécies invasoras",
        "• Poluição",
        "• Alterações climáticas",
        "**Estratégias de Conservação:**",
        "• **Unidades de Conservação:**",
        "  - Parques nacionais",
        "  - Reservas biológicas",
        "  - Áreas de proteção ambiental",
        "• **Corredores ecológicos:** Conectam habitats",
        "• **Reprodução em cativeiro:** Espécies ameaçadas",
        "• **Legislação ambiental:** Leis de proteção",
        "• **Educação ambiental:** Consciencialização",
        "**Desenvolvimento Sustentável:**",
        "• Atender necessidades presentes sem comprometer futuro",
        "• 3 Rs: Reduzir, Reutilizar, Reciclar",
        "• Energias renováveis",
        "• Consumo consciente",
        "**Espécies em Perigo:**",
        "• Lista vermelha da IUCN",
        "• Extintas, em perigo crítico, em perigo, vulneráveis"
      ]
    }
  ],
  examples: [
    {
      id: 1,
      title: "Nível Trófico",
      problem: "Classifique os organismos: grama, gafanhoto, sapo, cobra, gavião.",
      solution: [
        "**Produtor:** Grama",
        "**Consumidor primário:** Gafanhoto (herbívoro)",
        "**Consumidor secundário:** Sapo (come gafanhoto)",
        "**Consumidor terciário:** Cobra (come sapo)",
        "**Consumidor quaternário:** Gavião (predador de topo)"
      ]
    },
    {
      id: 2,
      title: "Ciclo do Nitrogênio",
      problem: "Como o nitrogênio atmosférico chega às plantas?",
      solution: [
        "1. **Fixação:** Bactérias (Rhizobium) convertem N₂ → NH₃",
        "2. **Nitrificação:** NH₃ → NO₂⁻ → NO₃⁻ (Nitrosomonas, Nitrobacter)",
        "3. **Assimilação:** Plantas absorvem NO₃⁻ pelas raízes",
        "4. **Retorno:** Decompositores devolvem N ao solo",
        "5. **Desnitrificação:** NO₃⁻ → N₂ (volta à atmosfera)"
      ]
    },
    {
      id: 3,
      title: "Efeito Estufa",
      problem: "Explique o efeito estufa e suas consequências.",
      solution: [
        "**Natural:** Gases (CO₂, CH₄, H₂O) retêm calor → Temperatura habitável",
        "**Intensificado:** Atividades humanas ↑ gases → Aquecimento global",
        "**Consequências:**",
        "• Derretimento de gelo",
        "• Elevação do nível do mar",
        "• Eventos climáticos extremos",
        "• Perda de biodiversidade"
      ]
    }
  ],
  solvedExercises: [
    {
      id: 1,
      question: "Os produtores numa cadeia alimentar são:",
      options: ["Animais", "Plantas", "Fungos", "Bactérias", "Vírus"],
      correctAnswer: 1,
      explanation: "Plantas fazem fotossíntese",
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "A energia numa cadeia alimentar:",
      options: ["Aumenta", "Diminui", "Fica igual", "Oscila", "Desaparece"],
      correctAnswer: 1,
      explanation: "Perde-se 90% em cada nível",
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "A fixação do nitrogênio é feita por:",
      options: ["Plantas", "Animais", "Bactérias", "Fungos", "Vírus"],
      correctAnswer: 2,
      explanation: "Bactérias como Rhizobium",
      difficulty: "médio"
    }
  ],
  exercises: [
    {
      id: 1,
      question: "O conjunto de seres vivos de um lago forma uma:",
      options: ["População", "Comunidade", "Espécie", "Biosfera", "Indivíduo"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 2,
      question: "O local onde vive um organismo é seu:",
      options: ["Nicho", "Habitat", "Ecossistema", "Bioma", "Biótopo"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 3,
      question: "Os decompositores são principalmente:",
      options: ["Plantas", "Animais", "Fungos e bactérias", "Algas", "Vírus"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 4,
      question: "A energia inicial num ecossistema vem do:",
      options: ["Solo", "Sol", "Água", "Ar", "Fogo"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 5,
      question: "Quantos por cento de energia passa de um nível para outro?",
      options: ["1%", "10%", "50%", "90%", "100%"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 6,
      question: "Uma pirâmide de energia é sempre:",
      options: ["Invertida", "Direita", "Oscilante", "Circular", "Quadrada"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 7,
      question: "O CO₂ é removido da atmosfera pela:",
      options: ["Respiração", "Fotossíntese", "Combustão", "Decomposição", "Erosão"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 8,
      question: "A chuva ácida é causada por:",
      options: ["CO₂", "SO₂ e NOₓ", "O₂", "N₂", "CH₄"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 9,
      question: "O efeito estufa é causado principalmente por:",
      options: ["O₂", "N₂", "CO₂", "H₂", "He"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 10,
      question: "A camada de ozônio protege contra:",
      options: ["Calor", "Radiação UV", "Chuva", "Vento", "Poluição"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 11,
      question: "Os CFCs destroem a camada de:",
      options: ["CO₂", "Ozônio", "Vapor", "Poluição", "Gás"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 12,
      question: "A eutrofização é causada por excesso de:",
      options: ["Oxigênio", "Nutrientes", "Peixes", "Algas", "Bactérias"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 13,
      question: "Espécies invasoras são problemáticas porque:",
      options: ["São bonitas", "Competem com nativas", "São raras", "São pequenas", "São lentas"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 14,
      question: "Um parque nacional é exemplo de:",
      options: ["Poluição", "Conservação", "Destruição", "Caça", "Pesca"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 15,
      question: "O desenvolvimento sustentável visa:",
      options: ["Lucro máximo", "Presente e futuro", "Apenas futuro", "Apenas presente", "Natureza apenas"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 16,
      question: "Os 3 Rs da ecologia são:",
      options: ["Rir, Relaxar, Repousar", "Reduzir, Reutilizar, Reciclar", "Rápido, Razoável, Rico", "Real, Raro, Rural", "Nenhum"],
      correctAnswer: 1,
      difficulty: "fácil"
    },
    {
      id: 17,
      question: "A bioacumulação ocorre quando:",
      options: ["Toxinas diminuem", "Toxinas aumentam na cadeia", "Energia aumenta", "População cresce", "Espécies migram"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 18,
      question: "As bactérias do gênero Rhizobium vivem em:",
      options: ["Folhas", "Raízes de leguminosas", "Solo livre", "Água", "Ar"],
      correctAnswer: 1,
      difficulty: "difícil"
    },
    {
      id: 19,
      question: "O nitrogênio atmosférico representa cerca de:",
      options: ["21%", "50%", "78%", "1%", "10%"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 20,
      question: "A desnitrificação devolve N₂ para:",
      options: ["Solo", "Água", "Atmosfera", "Plantas", "Animais"],
      correctAnswer: 2,
      difficulty: "difícil"
    },
    {
      id: 21,
      question: "Um bioma é definido principalmente por:",
      options: ["Temperatura e precipitação", "Solo apenas", "Animais apenas", "Plantas apenas", "Altitude apenas"],
      correctAnswer: 0,
      difficulty: "médio"
    },
    {
      id: 22,
      question: "A Lista Vermelha da IUCN cataloga:",
      options: ["Espécies comuns", "Espécies ameaçadas", "Espécies novas", "Espécies extintas apenas", "Espécies domésticas"],
      correctAnswer: 1,
      difficulty: "médio"
    },
    {
      id: 23,
      question: "O aquecimento global pode causar:",
      options: ["Mais gelo", "Menos nível do mar", "Eventos extremos", "Mais biodiversidade", "Menos temperatura"],
      correctAnswer: 2,
      difficulty: "médio"
    },
    {
      id: 24,
      question: "Energias renováveis incluem:",
      options: ["Carvão", "Petróleo", "Solar e eólica", "Gás natural", "Nuclear"],
      correctAnswer: 2,
      difficulty: "fácil"
    },
    {
      id: 25,
      question: "A biodiversidade é importante porque:",
      options: ["É bonita", "Garante equilíbrio ecológico", "Dá lucro", "É moda", "Não é importante"],
      correctAnswer: 1,
      difficulty: "médio"
    }
  ]
};
