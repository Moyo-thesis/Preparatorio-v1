export interface Exercise {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty: 'fácil' | 'médio' | 'difícil';
}

export interface Example {
  id: number;
  title: string;
  problem: string;
  solution: string[];
}

export interface Section {
  title: string;
  content: string[];
}

export interface Chapter {
  id: number;
  title: string;
  sections: Section[];
  examples: Example[];
  solvedExercises: Exercise[];
  exercises: Exercise[];
}
