import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData, getVerbatimText, getInterpretation } from '@/hooks/useDashboardData';
import { useChartTheme } from '@/hooks/useChartTheme';
import VerbatimCard from '@/components/ui/VerbatimCard';
import NarrativeBox from '@/components/ui/NarrativeBox';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

const sentimentColors: Record<string, string> = {
  positif: 'hsl(160,84%,39%)', 'négatif': 'hsl(0,72%,63%)', neutre: 'hsl(215,20%,65%)',
};
const qualiteColors: Record<string, string> = {
  V_riche: 'hsl(160,84%,39%)', V_standard: 'hsl(191,100%,50%)', V_courte: 'hsl(215,20%,65%)',
  NR1_evitement: 'hsl(0,72%,63%)', NR2_hors_sujet: 'hsl(38,92%,50%)', NR3_sarcasme: 'hsl(258,90%,66%)',
};

const P1_Questions = () => {
  const data = useDashboardData();
  const ct = useChartTheme();
  const [selectedQ, setSelectedQ] = useState<string | null>(null);
  const [verbatimTab, setVerbatimTab] = useState<string>('V_riche');

  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { questions, narratives } = data;
  const questionIds = Object.keys(questions).filter(k => k !== 'S1Q01');
  const currentQ = selectedQ || questionIds[0];
  const q = questions[currentQ];
  if (!q) return null;

  const qualiteData = Object.entries(q.qualite_distribution).map(([name, value]) => ({
    name, value, color: qualiteColors[name] || 'hsl(215,20%,65%)',
  }));
  const sentimentData = Object.entries(q.sentiment_distribution).map(([name, val]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1), value: val.n, pct: val.pct,
    color: sentimentColors[name] || 'hsl(215,20%,65%)',
  }));
  const categorieData = Object.entries(q.categorie_distribution || {}).map(([name, value]) => ({ name, value }));
  const verbatimTabs = Object.keys(q.verbatims || {});
  const currentVerbatims = q.verbatims?.[verbatimTab] || [];
  const narrative = narratives[currentQ];
  const words = (q.word_frequencies || []).slice(0, 40);
  const maxFreq = Math.max(...words.map(w => w.freq), 1);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Analyse par question</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">{questionIds.length} questions analysées</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {questionIds.map(qId => (
          <button key={qId} onClick={() => setSelectedQ(qId)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
              currentQ === qId ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}>{qId}</button>
        ))}
      </div>

      <p className="text-sm text-foreground font-body">{q.label}</p>

      <div className="grid grid-cols-12 gap-4">
        <motion.div key={currentQ + '-words'} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="col-span-5 bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Mots-clés</h3>
          <div className="flex flex-wrap gap-1 items-center justify-center min-h-[200px]">
            {words.map((w, i) => {
              const size = 12 + (w.freq / maxFreq) * 28;
              const opacity = 0.4 + (w.freq / maxFreq) * 0.6;
              return (
                <span key={i} className="inline-block font-mono text-primary px-1"
                  style={{ fontSize: `${size}px`, opacity }} title={`${w.word}: ${w.freq}`}>{w.word}</span>
              );
            })}
          </div>
        </motion.div>

        <div className="col-span-4 space-y-4">
          <motion.div key={currentQ + '-qual'} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-card border border-border rounded-lg p-4 scanline relative">
            <h3 className="font-display text-xs font-semibold text-foreground mb-2">Qualité des réponses</h3>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={qualiteData} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" tick={ct.tickSm} width={80} />
                <Tooltip contentStyle={ct.tooltipStyle} />
                <Bar dataKey="value" radius={[0, 3, 3, 0]}>
                  {qualiteData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div key={currentQ + '-sent'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-lg p-4 scanline relative">
            <h3 className="font-display text-xs font-semibold text-foreground mb-2">Sentiment</h3>
            <div className="flex h-6 rounded-full overflow-hidden">
              {sentimentData.map((s, i) => (
                <div key={i} style={{ width: `${s.pct * 100}%`, backgroundColor: s.color }}
                  className="flex items-center justify-center text-[9px] font-mono text-foreground" title={`${s.name}: ${(s.pct * 100).toFixed(0)}%`}>
                  {s.pct > 0.1 ? `${(s.pct * 100).toFixed(0)}%` : ''}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-2">
              {sentimentData.map((s, i) => (
                <span key={i} className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />{s.name}
                </span>
              ))}
            </div>
          </motion.div>

          {categorieData.length > 0 && (
            <motion.div key={currentQ + '-cat'} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-lg p-4 scanline relative">
              <h3 className="font-display text-xs font-semibold text-foreground mb-2">Répartition thématique</h3>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={categorieData} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" tick={ct.tickSm} width={100} />
                  <Tooltip contentStyle={ct.tooltipStyle} />
                  <Bar dataKey="value" fill="hsl(258 90% 66%)" radius={[0, 3, 3, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}
        </div>

        <div className="col-span-3 space-y-3">
          {[
            { label: 'Réponses valides', value: `${q.n_analysable}/${q.n_total}` },
            { label: 'Longueur moy.', value: `${q.longueur_stats.moyenne.toFixed(0)} mots` },
            { label: 'Taux évitement', value: `${((q.n_evitement / q.n_total) * 100).toFixed(0)}%` },
            { label: 'Taux sarcasme', value: `${((q.n_sarcasme / q.n_total) * 100).toFixed(0)}%` },
          ].map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-3 scanline relative">
              <div className="text-[10px] text-muted-foreground font-mono mb-1">{m.label}</div>
              <div className="text-lg font-mono font-semibold text-primary glow-cyan">{m.value}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {verbatimTabs.length > 0 && (
        <div className="space-y-3">
          <div className="flex gap-2">
            {verbatimTabs.map(tab => (
              <button key={tab} onClick={() => setVerbatimTab(tab)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                  verbatimTab === tab ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}>
                {tab === 'V_riche' ? '✨ Riches' : tab === 'NR3_sarcasme' ? '😏 Sarcasme' : tab === 'V_standard' ? '📝 Standards' : tab}
                ({(q.verbatims?.[tab] || []).length})
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {currentVerbatims.slice(0, 6).map((v: any, i: number) => (
              <VerbatimCard key={i} texte={getVerbatimText(v, currentQ)} qualite={verbatimTab} interpretation={getInterpretation(v)} />
            ))}
          </div>
        </div>
      )}

      {narrative && (
        <NarrativeBox title="Ce que ça dit de la promo" narrative={narrative.narrative} source={narrative.mode} generatedAt={narrative.generated_at} />
      )}
    </div>
  );
};

export default P1_Questions;
