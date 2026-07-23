import { Chapter } from '../types';

type Subject = 'matematica' | 'biologia';

interface HomePageProps {
  onSelectChapter: (id: number) => void;
  subject: Subject;
  chapters: Chapter[];
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectChapter, subject, chapters }) => {
  const chapterIcons = subject === 'matematica' 
    ? ['🔢', '📈', '🧮', '∞', '📐']
    : ['🧬', '🔬', '🧫', '🫀', '🌍'];
  
  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white rounded-3xl p-8 md:p-12 mb-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">📐</span>
            <span className="bg-white bg-opacity-20 px-4 py-1 rounded-full text-sm font-medium">
              Preparação Universitária
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Moyo-thesis
          </h1>
          <h2 className="text-2xl md:text-3xl font-light mb-2 opacity-90">
            Fascículo de Matemática
          </h2>
          
          <p className="text-xl opacity-90 max-w-2xl mb-6">
            Material completo e aprofundado para preparação em exames de admissão universitária. 
            Inclui teoria, exemplos resolvidos e exercícios de múltipla escolha.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <div className="bg-white bg-opacity-20 backdrop-blur px-4 py-2 rounded-lg">
              <span className="font-bold text-2xl">5</span>
              <span className="ml-2 opacity-90">Capítulos</span>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur px-4 py-2 rounded-lg">
              <span className="font-bold text-2xl">100+</span>
              <span className="ml-2 opacity-90">Exercícios</span>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur px-4 py-2 rounded-lg">
              <span className="font-bold text-2xl">25+</span>
              <span className="ml-2 opacity-90">Exemplos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span>📖</span> Conteúdo Programático
        </h2>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.id)}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {chapterIcons[index]}
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Capítulo {chapter.id}</span>
                    <h3 className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {chapter.title}
                    </h3>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {chapter.sections.length} seções
                  </span>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">
                    {chapter.examples.length} exemplos
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    {chapter.exercises.length + chapter.solvedExercises.length} exercícios
                  </span>
                </div>

                <div className="text-sm text-gray-600 line-clamp-2">
                  {chapter.sections.map(s => s.title.replace(/^\d+\.\d+\s*/, '')).join(' • ')}
                </div>
              </div>
              
              <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                <span className="text-sm text-gray-500">Ver conteúdo</span>
                <svg className="w-5 h-5 text-blue-500 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
          <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white text-xl mb-4">
            ✓
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Teoria Completa</h3>
          <p className="text-gray-600 text-sm">
            Conceitos explicados de forma clara e aprofundada, com definições formais e propriedades importantes.
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-100">
          <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl mb-4">
            💡
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Exemplos Resolvidos</h3>
          <p className="text-gray-600 text-sm">
            Exercícios modelo com resolução passo a passo para melhor compreensão dos métodos.
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
          <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-xl mb-4">
            📝
          </div>
          <h3 className="font-bold text-gray-800 mb-2">Exercícios Interativos</h3>
          <p className="text-gray-600 text-sm">
            Questões de múltipla escolha com feedback imediato e diferentes níveis de dificuldade.
          </p>
        </div>
      </div>

      {/* Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span>ℹ️</span> Como Utilizar Este Material
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Sequência de Estudo Recomendada:</h3>
            <ol className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                <span>Leia toda a teoria do capítulo</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                <span>Estude os exemplos resolvidos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                <span>Analise os exercícios resolvidos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</span>
                <span>Resolva os exercícios propostos</span>
              </li>
            </ol>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Dicas Importantes:</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Use o botão "Imprimir" para salvar como PDF</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Tente resolver sem olhar a resposta primeiro</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Revise os erros e entenda a resolução</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500">•</span>
                <span>Consulte a bibliografia para aprofundamento</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-10 bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 md:p-8 text-white">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span>📊</span> Resumo do Conteúdo
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="py-3 px-4">Capítulo</th>
                <th className="py-3 px-4 text-center">Seções</th>
                <th className="py-3 px-4 text-center">Exemplos</th>
                <th className="py-3 px-4 text-center">Exercícios</th>
                <th className="py-3 px-4 text-center">Total</th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((chapter) => (
                <tr key={chapter.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                  <td className="py-3 px-4">
                    <span className="font-medium">{chapter.id}. {chapter.title}</span>
                  </td>
                  <td className="py-3 px-4 text-center">{chapter.sections.length}</td>
                  <td className="py-3 px-4 text-center">{chapter.examples.length}</td>
                  <td className="py-3 px-4 text-center">{chapter.exercises.length + chapter.solvedExercises.length}</td>
                  <td className="py-3 px-4 text-center font-bold text-blue-400">
                    {chapter.sections.length + chapter.examples.length + chapter.exercises.length + chapter.solvedExercises.length}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-700/50 font-bold">
                <td className="py-3 px-4">TOTAL</td>
                <td className="py-3 px-4 text-center">
                  {chapters.reduce((acc, c) => acc + c.sections.length, 0)}
                </td>
                <td className="py-3 px-4 text-center">
                  {chapters.reduce((acc, c) => acc + c.examples.length, 0)}
                </td>
                <td className="py-3 px-4 text-center">
                  {chapters.reduce((acc, c) => acc + c.exercises.length + c.solvedExercises.length, 0)}
                </td>
                <td className="py-3 px-4 text-center text-green-400">
                  {chapters.reduce((acc, c) => acc + c.sections.length + c.examples.length + c.exercises.length + c.solvedExercises.length, 0)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
