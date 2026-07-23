import 'katex/dist/katex.min.css';
import { InlineMath } from 'react-katex';

interface MathRendererProps {
  text: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ text }) => {
  // Split text by math delimiters and render accordingly
  const renderMathText = (content: string) => {
    // Pattern to match $...$ for inline math (non-greedy)
    const parts = content.split(/(\$[^$]+\$)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        const math = part.slice(1, -1);
        try {
          return <InlineMath key={index} math={math} />;
        } catch {
          return <span key={index} className="text-red-500 font-mono">{part}</span>;
        }
      }
      
      // Handle bold text with **
      const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
      return boldParts.map((bp, bpIndex) => {
        if (bp.startsWith('**') && bp.endsWith('**')) {
          return <strong key={`${index}-${bpIndex}`} className="font-bold">{bp.slice(2, -2)}</strong>;
        }
        // Handle bullet points
        if (bp.startsWith('•')) {
          return <span key={`${index}-${bpIndex}`} className="text-blue-500">{bp}</span>;
        }
        return <span key={`${index}-${bpIndex}`}>{bp}</span>;
      });
    });
  };

  return <span>{renderMathText(text)}</span>;
};

export default MathRenderer;
