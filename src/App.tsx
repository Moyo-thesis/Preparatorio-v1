import { useState } from 'react';
import { chapters } from './data';
import { bioChapters, bioBibliography } from './data/bio_index';
import Sidebar from './components/Sidebar';
import HomePage from './components/HomePage';
import ChapterContent from './components/ChapterContent';
import Bibliography from './components/Bibliography';

type Subject = 'matematica' | 'biologia';

function App() {
  const [subject, setSubject] = useState<Subject>('matematica');
  const [activeChapter, setActiveChapter] = useState<number | null>(null);
  const [showBibliography, setShowBibliography] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentChapters = subject === 'matematica' ? chapters : bioChapters;

  const handleSelectChapter = (id: number) => {
    setActiveChapter(id);
    setShowBibliography(false);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSelectBibliography = () => {
    setActiveChapter(null);
    setShowBibliography(true);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSelectHome = () => {
    setActiveChapter(null);
    setShowBibliography(false);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSelectSubject = (newSubject: Subject) => {
    setSubject(newSubject);
    setActiveChapter(null);
    setShowBibliography(false);
    setSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  const currentChapter = activeChapter 
    ? currentChapters.find(c => c.id === activeChapter) 
    : null;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          activeChapter={activeChapter}
          showBibliography={showBibliography}
          onSelectChapter={handleSelectChapter}
          onSelectBibliography={handleSelectBibliography}
          onSelectHome={handleSelectHome}
          onSelectSubject={handleSelectSubject}
          currentSubject={subject}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          {/* Mobile Header */}
          <header className="lg:hidden bg-white shadow-sm p-4 flex items-center justify-between print:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="font-bold text-gray-800">Moyo-thesis</h1>
            <div className="w-10"></div>
          </header>

          {/* Content Area */}
          <div className="p-4 md:p-8">
            {!activeChapter && !showBibliography && (
              <HomePage 
                onSelectChapter={handleSelectChapter}
                subject={subject}
                chapters={currentChapters}
              />
            )}

            {currentChapter && (
              <ChapterContent chapter={currentChapter} />
            )}

            {showBibliography && (
              <Bibliography 
                bibliography={subject === 'matematica' ? undefined : bioBibliography}
              />
            )}
          </div>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 p-6 mt-auto print:hidden">
            <div className="max-w-5xl mx-auto text-center text-gray-500 text-sm">
              <p className="mb-2">
                📚 <strong>Moyo-thesis</strong> — Plataforma Educacional
              </p>
              <p className="mb-1">
                Desenvolvedor: <strong>Moyo Kanive</strong>
              </p>
              <p className="mb-1">
                Centro Preparatório: <strong>Saber e Saber-Fazer</strong>
              </p>
              <p>
                © 2024 - Todos os direitos reservados
              </p>
            </div>
          </footer>
        </main>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
          .print\\:border {
            border-width: 1px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
