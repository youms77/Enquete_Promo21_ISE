import { motion } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';

const sentimentBg: Record<string, string> = {
  positif: 'bg-success/5 border-success/20',
  'négatif': 'bg-destructive/5 border-destructive/20',
  neutre: 'bg-muted/30 border-border',
};

const themeBg: Record<string, string> = {
  infrastructure_physique: 'bg-destructive/20 text-destructive',
  infrastructure_numerique: 'bg-accent/20 text-accent',
  programme_academique: 'bg-primary/20 text-primary',
  vie_etudiante_clubs: 'bg-purple/20 text-purple',
  insertion_professionnelle: 'bg-success/20 text-success',
};

const profilBg: Record<string, string> = {
  regulier_progressif: 'bg-primary/20 text-primary',
  pragmatique_fax: 'bg-accent/20 text-accent',
  equilibriste_bien_etre: 'bg-success/20 text-success',
  autodetermination: 'bg-purple/20 text-purple',
};

const P5_Verbatims = () => {
  const data = useDashboardData();
  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { verbatims } = data;
  const { citations_marquantes, quotes_sarcastiques, doleances_ecole, conseils_filleuls, vision_excellence } = verbatims;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">La voix de la promo</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">Design éditorial — ce qu'ils ont dit</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Citations marquantes */}
        <div className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-1">
            <span>✨</span> Citations marquantes
          </h3>
          {citations_marquantes.slice(0, 8).map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className={`bg-card border rounded-lg p-3 relative ${sentimentBg[c.sentiment] || 'border-border'}`}
            >
              <span className="text-[9px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded mb-2 inline-block">{c.question_label?.slice(0, 30)}</span>
              <p className="text-xs text-foreground/80 italic leading-relaxed mt-1 relative pl-3">
                <span className="absolute left-0 top-0 text-primary/10 text-2xl font-display">"</span>
                {c.texte}
              </p>
              <div className="flex justify-between mt-2">
                <span className="text-[9px] text-muted-foreground font-mono">{c.id_original}</span>
                <span className="text-[9px] text-muted-foreground font-mono">{c.nb_mots} mots</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sarcasme */}
        <div className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-1">
            <span>😏</span> Sarcasme annoté
          </h3>
          {quotes_sarcastiques.map((q, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-lg p-3 relative"
            >
              <span className="text-[9px] font-mono bg-purple/10 text-purple px-1.5 py-0.5 rounded mb-2 inline-block">😏 Sarcasme annoté</span>
              <p className="text-xs text-muted-foreground italic leading-relaxed mt-1">{q.texte_brut}</p>
              <div className="border-t border-border my-2" />
              <p className="text-xs text-primary leading-relaxed">{q.interpretation_reelle}</p>
              <div className="flex justify-between mt-2">
                <span className="text-[9px] text-muted-foreground font-mono">{q.id_original}</span>
                <span className="text-[9px] text-muted-foreground font-mono">{q.question_label?.slice(0, 25)}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Doléances */}
        <div className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-1">
            <span>🏫</span> L'école vue par eux
          </h3>
          {doleances_ecole.slice(0, 8).map((d, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="bg-card border border-border rounded-lg p-3"
            >
              <div className="flex flex-wrap gap-1 mb-2">
                {(d.themes || '').split(',').filter(Boolean).map((t, j) => (
                  <span key={j} className={`text-[8px] font-mono px-1.5 py-0.5 rounded-full ${themeBg[t.trim()] || 'bg-muted text-muted-foreground'}`}>
                    {t.trim()}
                  </span>
                ))}
              </div>
              <p className="text-xs text-foreground/80 italic leading-relaxed">{d.texte}</p>
              <span className="text-[9px] text-muted-foreground font-mono mt-1 block">{d.id_original}</span>
            </motion.div>
          ))}
        </div>

        {/* Conseils */}
        <div className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-foreground flex items-center gap-1">
            <span>🎓</span> Conseils aux filleuls
          </h3>
          {conseils_filleuls.slice(0, 8).map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="bg-card border border-border rounded-lg p-3"
            >
              {c.profil && (
                <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded-full ${profilBg[c.profil] || 'bg-muted text-muted-foreground'} mb-2 inline-block`}>
                  {c.profil}
                </span>
              )}
              <p className="text-xs text-foreground/80 italic leading-relaxed mt-1">{c.texte}</p>
              <span className="text-[9px] text-muted-foreground font-mono mt-1 block">{c.id_original}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vision excellence */}
      {vision_excellence && vision_excellence.length > 0 && (
        <div>
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Vision de l'excellence</h3>
          <div className="grid grid-cols-3 gap-3">
            {vision_excellence.slice(0, 9).map((v, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="bg-muted/30 border border-border rounded-lg p-3"
              >
                <p className="text-xs text-foreground/80 italic leading-relaxed">{v.texte}</p>
                <div className="flex justify-between mt-2 items-center">
                  <span className="text-[9px] text-muted-foreground font-mono">{v.id_original}</span>
                  <div className="flex gap-1">
                    {(v.themes || '').split(',').filter(Boolean).slice(0, 2).map((t, j) => (
                      <span key={j} className="text-[7px] font-mono bg-primary/10 text-primary px-1 py-0.5 rounded">{t.trim()}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default P5_Verbatims;
