import React, { useState } from 'react';
import { Chapter } from '../types';
import MathRenderer from './MathRenderer';
import ExerciseCard from './ExerciseCard';

interface ChapterContentProps {
  chapter: Chapter;
}

export const ChapterContent: React.FC<ChapterContentProps> = ({ chapter }) => {
  const [activeTab, setActiveTab] = useState<'teoria' | 'exemplos' | 'resolvidos' | 'exercicios'>('teoria');

  const tabs = [
    { id: 'teoria', label: 'Teoria', icon: '📚' },
    { id: 'exemplos', label: 'Exemplos', icon: '💡' },
    { id: 'resolvidos', label: 'Exercícios Resolvidos', icon: '✅' },
    { id: 'exercicios', label: 'Exercícios', icon: '📝' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      {/* Chapter Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-8 mb-8 shadow-xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Capítulo {chapter.id}
        </h1>
        <h2 className="text-xl md:text-2xl opacity-90">{chapter.title}</h2>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 print:hidden">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2
              ${activeTab === tab.id 
                ? 'bg-blue-600 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow'}`}
          >
            <span>{tab.icon}</span>
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 print:shadow-none">
        {/* Teoria */}
        {activeTab === 'teoria' && (
          <div className="space-y-8">
            {chapter.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="border-b border-gray-200 pb-8 last:border-0">
                <h3 className="text-2xl font-bold text-blue-800 mb-4">
                  {section.title}
                </h3>
                <div className="space-y-3">
                  {section.content.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-gray-700 leading-relaxed text-lg">
                      <MathRenderer text={paragraph} />
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Exemplos */}
        {activeTab === 'exemplos' && (
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-blue-800 mb-6">
              Exemplos Resolvidos
            </h3>
            {chapter.examples.map((example) => (
              <div key={example.id} className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Exemplo {example.id}
                  </span>
                  <h4 className="text-lg font-semibold text-amber-800">
                    {example.title}
                  </h4>
                </div>
                
                <div className="bg-white rounded-lg p-4 mb-4 border border-amber-200">
                  <p className="font-medium text-gray-800">
                    <MathRenderer text={example.problem} />
                  </p>
                </div>
                
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <p className="font-semibold text-green-800 mb-3">Solução:</p>
                  <div className="space-y-2">
                    {example.solution.map((step, stepIndex) => (
                      <p key={stepIndex} className="text-gray-700">
                        <MathRenderer text={step} />
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Exercícios Resolvidos */}
        {activeTab === 'resolvidos' && (
          <div>
            <h3 className="text-2xl font-bold text-blue-800 mb-6">
              Exercícios Resolvidos (Múltipla Escolha)
            </h3>
            <div className="space-y-4">
              {chapter.solvedExercises.map((exercise, index) => (
                <ExerciseCard 
                  key={exercise.id} 
                  exercise={exercise} 
                  index={index + 1}
                  isSolved={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* Exercícios */}
        {activeTab === 'exercicios' && (
          <div>
            <h3 className="text-2xl font-bold text-blue-800 mb-6">
              Exercícios Propostos (Múltipla Escolha)
            </h3>
            <p className="text-gray-600 mb-6">
              Selecione uma alternativa e clique em "Verificar Resposta" para conferir.
            </p>
            <div className="space-y-4">
              {chapter.exercises.map((exercise, index) => (
                <ExerciseCard 
                  key={exercise.id} 
                  exercise={exercise} 
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChapterContent;
