import { motion } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useChartTheme } from '@/hooks/useChartTheme';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';

const P6_DNA = () => {
  const data = useDashboardData();
  const ct = useChartTheme();
  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { datatech, excellence } = data;

  const categories = datatech.projets_par_categorie || {};
  const catLabels = datatech.label_categories || {};
  const catData = Object.entries(categories).map(([key, val]: [string, any]) => ({
    name: catLabels[key] || key, value: val.count, key,
  }));

  const techData = (datatech.technologies_freq || []).slice(0, 10);

  const compData = (datatech.competences_promo || []).map((c: any) => ({
    dimension: c.domaine, value: c.freq,
  }));

  const visionData = (excellence.vision_promo || []).map((v: any) => ({
    ...v, pctDisplay: (v.pct * 100).toFixed(0),
  }));

  const comparison = excellence.comparaison_promo_marche || [];
  const synthese = excellence.synthese || {};
  const manquants = excellence.themes_marche_non_mentionnes || [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">ADN du Club DataScience</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">Ce que la promo veut construire et ce qu'elle sait faire</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Projets DataTech proposés</h3>
          <div className="flex flex-wrap gap-3 items-center justify-center min-h-[200px]">
            {catData.map((c, i) => {
              const size = Math.max(60, c.value * 25);
              const colors = ['hsl(191,100%,50%)', 'hsl(38,92%,50%)', 'hsl(258,90%,66%)', 'hsl(160,84%,39%)', 'hsl(0,72%,63%)'];
              return (
                <motion.div key={i}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.1, type: 'spring' }}
                  className="rounded-full flex items-center justify-center text-center p-2 card-glow cursor-pointer"
                  style={{ width: size, height: size, backgroundColor: `${colors[i % colors.length]}15`, border: `1px solid ${colors[i % colors.length]}40` }}
                  title={categories[c.key]?.verbatims?.map((v: any) => v.S4Q01_texte_brut).join('\n')}
                >
                  <div>
                    <span className="text-[9px] font-mono text-foreground/70 leading-tight block">{c.name.slice(0, 15)}</span>
                    <span className="text-sm font-mono font-bold text-primary">{c.value}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Technologies citées</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={techData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="tech" type="category" tick={ct.tick} width={100} />
              <Tooltip contentStyle={ct.tooltipStyle} />
              <Bar dataKey="freq" fill="hsl(191 100% 50%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Où se sent forte la promo</h3>
          {compData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={compData} cx="50%" cy="50%" outerRadius="65%">
                <PolarGrid stroke={ct.polarGrid} />
                <PolarAngleAxis dataKey="dimension" tick={ct.tickSm} />
                <PolarRadiusAxis tick={false} />
                <Radar dataKey="value" stroke="hsl(38 92% 50%)" fill="hsl(38 92% 50% / 0.2)" strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground">Données non disponibles</p>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Ce qui fait un excellent data scientist</h3>
          <div className="space-y-2">
            {visionData.map((v: any, i: number) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-mono text-muted-foreground w-40 truncate">{v.theme}</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div className="h-full bg-accent rounded-full" initial={{ width: 0 }} animate={{ width: `${v.pct * 100}%` }} transition={{ delay: i * 0.05, duration: 0.5 }} />
                </div>
                <span className="text-xs font-mono text-accent w-12 text-right">{v.pctDisplay}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="bg-card border border-border rounded-lg p-5 scanline relative">
        <h3 className="font-display text-sm font-semibold text-foreground mb-1">La vision promo vs le marché</h3>
        <p className="text-[10px] text-muted-foreground font-mono mb-4">Sources : LinkedIn Future of Jobs 2025 · Kaggle DS Survey 2024</p>

        {comparison.length > 0 && (
          <div className="overflow-auto">
            <table className="w-full text-[11px] font-mono">
              <thead>
                <tr>
                  <th className="text-left px-2 py-1 text-muted-foreground border-b border-border">Thème promo</th>
                  <th className="text-center px-2 py-1 text-muted-foreground border-b border-border">Freq</th>
                  <th className="text-left px-2 py-1 text-muted-foreground border-b border-border">Équivalent marché</th>
                  <th className="text-center px-2 py-1 text-muted-foreground border-b border-border">Aligné</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((c: any, i: number) => (
                  <tr key={i} className="hover:bg-muted/20">
                    <td className="px-2 py-1.5 text-foreground/80">{c.theme_promo}</td>
                    <td className="px-2 py-1.5 text-center text-primary">{c.freq_promo}</td>
                    <td className="px-2 py-1.5 text-foreground/60">{(c.competences_marche_equivalentes || []).join(', ') || '—'}</td>
                    <td className="px-2 py-1.5 text-center">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] ${c.aligne_marche ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}`}>
                        {c.aligne_marche ? '✓' : '✗'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {(synthese.points_forts_promo || synthese.angles_morts) && (
        <div className="grid grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-success/5 border border-success/20 rounded-lg p-5">
            <h4 className="font-display text-sm font-semibold text-success mb-3">✅ Points forts</h4>
            <ul className="space-y-2">
              {(synthese.points_forts_promo || []).map((p: string, i: number) => (
                <li key={i} className="text-xs text-foreground/80 flex items-start gap-2">
                  <span className="text-success mt-0.5">•</span>{p}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
            className="bg-destructive/5 border border-destructive/20 rounded-lg p-5">
            <h4 className="font-display text-sm font-semibold text-destructive mb-3">⚠️ Angles morts</h4>
            <ul className="space-y-2">
              {(synthese.angles_morts || []).map((a: string, i: number) => (
                <li key={i} className="text-xs text-foreground/80 flex items-start gap-2">
                  <span className="text-destructive mt-0.5">•</span>{a}
                </li>
              ))}
            </ul>
            {synthese.message_club && (
              <p className="text-xs text-accent italic mt-3 border-t border-border pt-3">{synthese.message_club}</p>
            )}
          </motion.div>
        </div>
      )}

      {manquants.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="bg-muted/20 border border-border rounded-lg p-4">
          <h4 className="font-display text-xs font-semibold text-muted-foreground mb-2">Compétences marché non mentionnées par la promo</h4>
          <div className="flex flex-wrap gap-2">
            {manquants.map((m: string, i: number) => (
              <span key={i} className="text-[10px] font-mono bg-destructive/10 text-destructive px-2 py-0.5 rounded-full">{m}</span>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default P6_DNA;
