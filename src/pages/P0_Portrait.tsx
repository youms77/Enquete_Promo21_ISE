import { motion } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useChartTheme } from '@/hooks/useChartTheme';
import KPICard from '@/components/ui/KPICard';
import OceanRadar from '@/components/ui/OceanRadar';
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell,
  ScatterChart, Scatter, CartesianGrid
} from 'recharts';

const stagger = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }
  })
};

const OCEAN_DIM_NAMES = ['Ouverture', 'Conscienciosité', 'Extraversion', 'Agréabilité', 'Névrosisme'];

const P0_Portrait = () => {
  const data = useDashboardData();
  const ct = useChartTheme();
  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { portrait, oceanMatrix } = data;
  const { kpis, ocean_agrege, profils_groupe, timeline_reponses } = portrait;

  const profilColors = ['hsl(191,100%,50%)', 'hsl(38,92%,50%)', 'hsl(160,84%,39%)', 'hsl(258,90%,66%)', 'hsl(0,72%,63%)'];
  const profilData = Object.entries(profils_groupe).map(([name, count], i) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1), value: count, color: profilColors[i % profilColors.length],
  }));

  const engagementData = Object.entries(kpis.engagement_distribution).map(([name, count]) => ({ name, value: count }));

  const timelineData = timeline_reponses.map(t => ({ ...t, time: new Date(t.horodateur).getTime() }));

  const heatmapIndividus = (oceanMatrix as any).individus ?? oceanMatrix;
  const heatmapData = Array.isArray(heatmapIndividus) ? heatmapIndividus.slice(0, 36) : [];

  return (
    <div className="space-y-6">
      <motion.div initial="hidden" animate="visible" className="mb-2">
        <h2 className="font-display text-2xl font-bold text-foreground">Portrait de la promotion</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">N={kpis.total_repondants} · ISE2 2026</p>
      </motion.div>

      <div className="grid grid-cols-4 gap-4">
        <motion.div custom={0} variants={stagger} initial="hidden" animate="visible">
          <KPICard label="Répondants" value={kpis.total_repondants} icon="👥" color="cyan" />
        </motion.div>
        <motion.div custom={1} variants={stagger} initial="hidden" animate="visible">
          <KPICard label="Taux de réponse" value={`${(kpis.taux_reponse_global * 100).toFixed(0)}%`} icon="✅" color="green" />
        </motion.div>
        <motion.div custom={2} variants={stagger} initial="hidden" animate="visible">
          <KPICard label="Engagement moyen" value={kpis.engagement_moyen} icon="⚡" color="amber" progress={kpis.engagement_moyen} />
        </motion.div>
        <motion.div custom={3} variants={stagger} initial="hidden" animate="visible">
          <KPICard label="Réponses sarcastiques" value={kpis.qualite_distribution_globale?.NR3_sarcasme ?? 0} icon="😏" color="coral" tooltip="Annotées et interprétées individuellement" />
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <OceanRadar data={ocean_agrege} title="Profil psychologique de la promo" subtitle="Scores moyens Big Five · N=36" animated />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative overflow-auto">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">Carte des personnalités</h3>
          <p className="text-xs text-muted-foreground mb-3 font-mono">Cliquer sur un individu pour son profil</p>
          <div className="overflow-auto max-h-[260px]">
            <table className="w-full text-[10px] font-mono">
              <thead>
                <tr>
                  <th className="text-left px-1 py-1 text-muted-foreground sticky top-0 bg-card">ID</th>
                  {OCEAN_DIM_NAMES.map(d => (
                    <th key={d} className="px-1 py-1 text-muted-foreground text-center sticky top-0 bg-card">{d.slice(0,3)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {heatmapData.map((ind: any) => (
                  <tr key={ind.id_technique} className="hover:bg-muted/30 transition-colors">
                    <td className="px-1 py-0.5 text-foreground/70">{ind.id_original}</td>
                    {OCEAN_DIM_NAMES.map(dim => {
                      const val = ind.scores?.[dim];
                      const intensity = val != null ? val : 0;
                      return (
                        <td key={dim} className="px-1 py-0.5 text-center" style={{
                          backgroundColor: val != null ? `hsl(191 100% 50% / ${intensity * 0.4})` : 'transparent',
                          color: val != null ? ct.heatmapText : ct.heatmapNull,
                        }}>
                          {val != null ? val.toFixed(2) : '—'}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Profils de groupe</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={profilData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={{ ...ct.tick, fontSize: 11 }} width={100} />
              <Tooltip contentStyle={ct.tooltipStyle} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {profilData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Distribution engagement</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={engagementData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" tick={ct.tick} width={120} />
              <Tooltip contentStyle={ct.tooltipStyle} />
              <Bar dataKey="value" fill="hsl(191 100% 50%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-3">Timeline des réponses</h3>
          <ResponsiveContainer width="100%" height={180}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke={ct.grid} />
              <XAxis dataKey="time" type="number" tick={false} />
              <YAxis dataKey="rang" type="number" tick={ct.tick} />
              <Tooltip contentStyle={ct.tooltipStyle} formatter={(_: any, __: any, props: any) => [props.payload.id_original, 'Répondant']} />
              <Scatter data={timelineData} fill="hsl(191 100% 50%)" fillOpacity={0.7} />
            </ScatterChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <div className="bg-muted rounded-xl p-6 border border-primary/20">
        <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">🧠 Les 5 dimensions du Big Five (OCEAN)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { trait: "Ouverture", desc: "Curiosité intellectuelle, créativité, goût pour la nouveauté et l'apprentissage.", icon: "🔮" },
            { trait: "Conscience", desc: "Organisation, persévérance, discipline et sens des responsabilités.", icon: "📋" },
            { trait: "Extraversion", desc: "Sociabilité, énergie dans les interactions, assurance.", icon: "🗣️" },
            { trait: "Agréabilité", desc: "Coopération, altruisme, bienveillance envers les autres.", icon: "🤝" },
            { trait: "Névrosisme", desc: "Tendance aux émotions négatives, sensibilité au stress et à l'anxiété.", icon: "🌊" }
          ].map(t => (
            <div key={t.trait} className="bg-primary/10 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{t.icon}</span>
                <span className="font-bold text-primary text-sm">{t.trait}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4 italic">
          Ces traits sont inférés à partir des réponses aux questions ouvertes (lexique, style, thèmes abordés).
        </p>
      </div>
    </div>
  );
};

export default P0_Portrait;
