import { bibliography } from '../data';

interface BibliographyProps {
  bibliography?: typeof bibliography;
}

export const Bibliography: React.FC<BibliographyProps> = ({ bibliography: customBiblio }) => {
  const biblio = customBiblio || bibliography;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl p-8 mb-8 shadow-xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          📚 Referências Bibliográficas
        </h1>
        <p className="opacity-90">
          Literatura recomendada para aprofundamento dos estudos
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 print:shadow-none">
        <div className="space-y-6">
          {biblio.map((ref, index) => (
            <div 
              key={index} 
              className="p-4 border-l-4 border-emerald-500 bg-emerald-50 rounded-r-lg"
            >
              <p className="text-gray-800">
                <span className="font-semibold">{ref.author}.</span>{' '}
                <em>{ref.title}</em>.{' '}
                {ref.edition}.{' '}
                {ref.location}: {ref.publisher}, {ref.year}.
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h3 className="text-lg font-bold text-blue-800 mb-3">
            💡 Dicas de Estudo
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-500">•</span>
              Estude a teoria antes de resolver os exercícios
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500">•</span>
              Analise atentamente os exemplos resolvidos
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500">•</span>
              Tente resolver os exercícios propostos sem consultar as respostas
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500">•</span>
              Revise os erros cometidos e entenda o raciocínio correto
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500">•</span>
              Consulte as referências bibliográficas para aprofundamento
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Bibliography;
