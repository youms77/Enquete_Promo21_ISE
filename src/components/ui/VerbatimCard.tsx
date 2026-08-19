import { motion } from 'framer-motion';

const qualiteColors: Record<string, string> = {
  V_riche: 'border-l-success',
  V_standard: 'border-l-primary',
  V_courte: 'border-l-muted-foreground',
  NR1_evitement: 'border-l-destructive',
  NR2_hors_sujet: 'border-l-accent',
  NR3_sarcasme: 'border-l-purple',
};

const qualiteLabels: Record<string, string> = {
  V_riche: '✨ Riche',
  V_standard: '📝 Standard',
  V_courte: '📋 Courte',
  NR1_evitement: '🚫 Évitement',
  NR2_hors_sujet: '❓ Hors sujet',
  NR3_sarcasme: '😏 Sarcasme',
};

interface VerbatimCardProps {
  texte: string;
  qualite: string;
  interpretation?: string | null;
  idOriginal?: string;
}

const VerbatimCard = ({ texte, qualite, interpretation, idOriginal }: VerbatimCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={`bg-card border border-border rounded-lg p-4 border-l-[3px] ${qualiteColors[qualite] || 'border-l-muted-foreground'} card-glow`}
  >
    <div className="flex items-start justify-between mb-2">
      {idOriginal && <span className="text-[10px] font-mono text-muted-foreground">{idOriginal}</span>}
      <span className="text-[10px] font-mono text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
        {qualiteLabels[qualite] || qualite}
      </span>
    </div>
    <p className="text-sm text-foreground/90 italic leading-relaxed">{texte}</p>
    {interpretation && qualite === 'NR3_sarcasme' && (
      <>
        <div className="border-t border-border my-3" />
        <p className="text-xs text-primary">
          <span className="font-medium">💡 Ce que ça veut vraiment dire : </span>
          {interpretation}
        </p>
      </>
    )}
  </motion.div>
);

export default VerbatimCard;
