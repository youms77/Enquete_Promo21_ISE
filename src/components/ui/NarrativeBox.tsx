import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

interface NarrativeBoxProps {
  title: string;
  narrative: string;
  source?: string;
  generatedAt?: string;
}

const NarrativeBox = ({ title, narrative, source, generatedAt }: NarrativeBoxProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const startTyping = useCallback(() => {
    setDisplayedText('');
    setIsTyping(true);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayedText(narrative.slice(0, i));
      if (i >= narrative.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [narrative]);

  useEffect(() => {
    const cleanup = startTyping();
    return cleanup;
  }, [startTyping]);

  const isLLM = source?.includes('llm');
  const badge = isLLM ? '🤖 Généré par Claude' : '⚙️ Synthèse automatique';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-muted/30 border border-border rounded-lg p-6 border-l-[4px] border-l-primary relative"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className={`text-lg ${isTyping ? 'pulse-glow' : ''}`}>🤖</span>
        <h3 className="font-display text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <p className="text-sm text-foreground/80 leading-relaxed font-body whitespace-pre-line">
        {displayedText}
        {isTyping && <span className="inline-block w-[2px] h-4 bg-primary ml-0.5 animate-pulse" />}
      </p>
      <div className="flex items-center justify-between mt-4">
        <button
          onClick={startTyping}
          className="text-[10px] font-mono text-primary hover:text-primary/80 transition-colors"
        >
          ↻ Rejouer
        </button>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{badge}</span>
          {generatedAt && (
            <span className="text-[10px] font-mono text-muted-foreground">{new Date(generatedAt).toLocaleDateString('fr-FR')}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default NarrativeBox;
