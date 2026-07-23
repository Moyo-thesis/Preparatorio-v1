import { chapters } from '../data';
import { bioChapters } from '../data/bio_index';

type Subject = 'matematica' | 'biologia';

interface SidebarProps {
  activeChapter: number | null;
  showBibliography: boolean;
  onSelectChapter: (id: number) => void;
  onSelectBibliography: () => void;
  onSelectHome: () => void;
  onSelectSubject: (subject: Subject) => void;
  currentSubject: Subject;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeChapter,
  showBibliography,
  onSelectChapter,
  onSelectBibliography,
  onSelectHome,
  onSelectSubject,
  currentSubject,
  isOpen,
  onClose
}) => {
  const currentChapters = currentSubject === 'matematica' ? chapters : bioChapters;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:h-auto lg:min-h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        print:hidden
      `}>
        <div className="p-6">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 mb-8 cursor-pointer"
            onClick={onSelectHome}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">{currentSubject === 'matematica' ? '📐' : '🧬'}</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-800">Moyo-thesis</h1>
              <p className="text-sm text-gray-500">{currentSubject === 'matematica' ? 'Matemática' : 'Biologia'}</p>
            </div>
          </div>

          {/* Close button mobile */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 lg:hidden text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Subject Selector */}
          <div className="mb-6 p-3 bg-gray-100 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 mb-2">SELECIONAR MATÉRIA</p>
            <div className="flex gap-2">
              <button
                onClick={() => onSelectSubject('matematica')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentSubject === 'matematica'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-200'
                }`}
              >
                📐 Matemática
              </button>
              <button
                onClick={() => onSelectSubject('biologia')}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  currentSubject === 'biologia'
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-200'
                }`}
              >
                🧬 Biologia
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            <button
              onClick={onSelectHome}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3
                ${activeChapter === null && !showBibliography 
                  ? 'bg-blue-100 text-blue-700 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <span className="text-xl">🏠</span>
              <span>Página Inicial</span>
            </button>

            <div className="py-2">
              <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Capítulos
              </p>
              {currentChapters.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => onSelectChapter(chapter.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3
                    ${activeChapter === chapter.id 
                      ? 'bg-blue-100 text-blue-700 font-semibold' 
                      : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                    {chapter.id}
                  </span>
                  <span className="text-sm line-clamp-2">{chapter.title}</span>
                </button>
              ))}
            </div>

            <button
              onClick={onSelectBibliography}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3
                ${showBibliography 
                  ? 'bg-emerald-100 text-emerald-700 font-semibold' 
                  : 'text-gray-600 hover:bg-gray-100'}`}
            >
              <span className="text-xl">📚</span>
              <span>Bibliografia</span>
            </button>
          </nav>

          {/* Print Button */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => window.print()}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Imprimir / PDF
            </button>
          </div>

          {/* Credits */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center text-xs text-gray-500">
            <p className="font-medium">Moyo Kanive</p>
            <p>Saber e Saber-Fazer</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
