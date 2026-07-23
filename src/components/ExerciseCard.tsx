import React, { useState } from 'react';
import { Exercise } from '../types';
import MathRenderer from './MathRenderer';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  showAnswer?: boolean;
  isSolved?: boolean;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ 
  exercise, 
  index, 
  showAnswer = false,
  isSolved = false 
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(showAnswer);

  const handleOptionClick = (optionIndex: number) => {
    if (!revealed && !isSolved) {
      setSelectedAnswer(optionIndex);
    }
  };

  const handleReveal = () => {
    setRevealed(true);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'fácil': return 'bg-green-100 text-green-800';
      case 'médio': return 'bg-yellow-100 text-yellow-800';
      case 'difícil': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOptionClass = (optionIndex: number) => {
    const base = 'p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ';
    
    if (isSolved || revealed) {
      if (optionIndex === exercise.correctAnswer) {
        return base + 'border-green-500 bg-green-50 text-green-800';
      }
      if (selectedAnswer === optionIndex && optionIndex !== exercise.correctAnswer) {
        return base + 'border-red-500 bg-red-50 text-red-800';
      }
      return base + 'border-gray-200 bg-gray-50 text-gray-500';
    }
    
    if (selectedAnswer === optionIndex) {
      return base + 'border-blue-500 bg-blue-50';
    }
    
    return base + 'border-gray-200 hover:border-blue-300 hover:bg-blue-50';
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-4 print:shadow-none print:border print:border-gray-300">
      <div className="flex justify-between items-start mb-4">
        <span className="text-lg font-bold text-blue-600">Questão {index}</span>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(exercise.difficulty)}`}>
          {exercise.difficulty}
        </span>
      </div>
      
      <div className="mb-4 text-gray-800 text-lg">
        <MathRenderer text={exercise.question} />
      </div>
      
      <div className="space-y-2">
        {exercise.options.map((option, optionIndex) => (
          <div
            key={optionIndex}
            className={getOptionClass(optionIndex)}
            onClick={() => handleOptionClick(optionIndex)}
          >
            <span className="font-semibold mr-2">
              {String.fromCharCode(65 + optionIndex)})
            </span>
            <MathRenderer text={option} />
          </div>
        ))}
      </div>

      {!isSolved && !revealed && selectedAnswer !== null && (
        <button
          onClick={handleReveal}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors print:hidden"
        >
          Verificar Resposta
        </button>
      )}

      {(isSolved || revealed) && exercise.explanation && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="font-semibold text-blue-800 mb-2">Resolução:</p>
          <div className="text-blue-700">
            <MathRenderer text={exercise.explanation} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ExerciseCard;
