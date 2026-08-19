import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useChartTheme } from '@/hooks/useChartTheme';
import {
  ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell,
  BarChart, Bar
} from 'recharts';

const tabLabels: Record<string, string> = {
  c1_travail_vs_groupe: 'Travail × Groupe',
  c2_extraversion_vs_leader: 'Extraversion × Leader',
  c3_frustration_vs_nevrosisme: 'Frustration × Névrosisme',
  c4_methode_vs_conscienciosite: 'Méthode × Conscienciosité',
  c5_orientation_vs_interets: 'Orientation × Intérêts',
};

const profilColorMap: Record<string, string> = {
  mediateur: 'hsl(191,100%,50%)',
  leader: 'hsl(38,92%,50%)',
  evitant: 'hsl(215,20%,65%)',
  analyste: 'hsl(258,90%,66%)',
  confrontatif: 'hsl(0,72%,63%)',
};

const P4_Crossings = () => {
  const data = useDashboardData();
  const ct = useChartTheme();
  const [tab, setTab] = useState('c1_travail_vs_groupe');

  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { crossings, correlation } = data;
  const crossing = crossings[tab];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Analyses croisées</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">Croisements et corrélations</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {Object.entries(tabLabels).map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
              tab === key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {crossing && (
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="bg-card border border-border rounded-lg p-5 scanline relative">
          <h3 className="font-display text-sm font-semibold text-foreground mb-1">{crossing.titre}</h3>
          {crossing.hypothese && <p className="text-xs text-muted-foreground mb-4">{crossing.hypothese}</p>}

          {crossing.scatter && (
            <div>
              <ResponsiveContainer width="100%" height={350}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke={ct.grid} />
                  <XAxis
                    dataKey={tab === 'c2_extraversion_vs_leader' ? 'ocean_E' : tab === 'c3_frustration_vs_nevrosisme' ? 'frustration_score' : 'ocean_C'}
                    type="number" tick={ct.tick}
                    label={{ value: tab === 'c2_extraversion_vs_leader' ? 'Extraversion' : tab === 'c3_frustration_vs_nevrosisme' ? 'Frustration' : 'Score', position: 'bottom', fill: ct.tick.fill, fontSize: 11 }}
                  />
                  <YAxis
                    dataKey={tab === 'c2_extraversion_vs_leader' ? 'profil_groupe_leader' : tab === 'c3_frustration_vs_nevrosisme' ? 'ocean_N' : 'ocean_C'}
                    type="number" tick={ct.tick}
                  />
                  <Tooltip contentStyle={ct.tooltipStyle}
                    formatter={(val: any, name: string) => [val, name]}
                    labelFormatter={() => ''}
                  />
                  <Scatter data={crossing.scatter} fillOpacity={0.8}>
                    {crossing.scatter.map((entry: any, i: number) => (
                      <Cell key={i} fill={profilColorMap[entry.profil_groupe_dominant] || 'hsl(191,100%,50%)'} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
              <p className="text-[9px] text-muted-foreground font-mono italic mt-2">Scores heuristiques Prompt 1</p>
            </div>
          )}

          {crossing.correlation && (
            <div className="mt-4 flex items-center gap-3">
              <span className={`text-xs font-mono px-2 py-1 rounded ${
                crossing.correlation.significatif ? 'bg-success/20 text-success' : 'bg-muted text-muted-foreground'
              }`}>
                ρ = {crossing.correlation.rho?.toFixed(3) ?? '—'} · p = {crossing.correlation.pvalue?.toFixed(4) ?? '—'}
                {crossing.correlation.significatif ? ' ✓ Significatif' : ' ✗ Non significatif'}
              </span>
              <span className="text-[10px] text-muted-foreground font-mono">{crossing.correlation.methode}</span>
            </div>
          )}

          {crossing.contingence && (
            <div className="mt-4 overflow-auto">
              <table className="w-full text-[11px] font-mono">
                <thead>
                  <tr>
                    {Object.keys(crossing.contingence[0] || {}).map(k => (
                      <th key={k} className="text-left px-2 py-1 text-muted-foreground border-b border-border">{k}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {crossing.contingence.map((row: any, i: number) => (
                    <tr key={i} className="hover:bg-muted/20">
                      {Object.values(row).map((v: any, j: number) => (
                        <td key={j} className="px-2 py-1 text-foreground/80 border-b border-border/50">{String(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {crossing.boxplot_par_methode && (
            <div className="mt-4">
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={crossing.boxplot_par_methode}>
                  <XAxis dataKey="methode" tick={ct.tick} />
                  <YAxis tick={ct.tick} />
                  <Tooltip contentStyle={ct.tooltipStyle} />
                  <Bar dataKey="mean" fill="hsl(191 100% 50%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {crossing.heatmap && (
            <div className="mt-4 overflow-auto">
              <table className="w-full text-[11px] font-mono">
                <thead>
                  <tr>
                    <th className="text-left px-2 py-1 text-muted-foreground">Domaine</th>
                    <th className="text-center px-2 py-1 text-muted-foreground">Pratique</th>
                    <th className="text-center px-2 py-1 text-muted-foreground">Mixte</th>
                    <th className="text-center px-2 py-1 text-muted-foreground">Théorique</th>
                  </tr>
                </thead>
                <tbody>
                  {crossing.heatmap.map((row: any, i: number) => (
                    <tr key={i}>
                      <td className="px-2 py-1 text-foreground/70">{row.domaine}</td>
                      {['pratique', 'mixte', 'theorique'].map(k => (
                        <td key={k} className="px-2 py-1 text-center" style={{
                          backgroundColor: `hsl(191 100% 50% / ${(row[k] || 0) * 0.15})`,
                        }}>{row[k] ?? 0}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}

      {/* Correlation matrix */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-lg p-5 scanline relative overflow-auto">
        <h3 className="font-display text-sm font-semibold text-foreground mb-1">Matrice de corrélation globale (Spearman)</h3>
        <p className="text-[10px] text-muted-foreground font-mono mb-3">
          N={correlation.n} · méthode {correlation.methode}
        </p>
        <div className="overflow-auto">
          <table className="text-[9px] font-mono">
            <thead>
              <tr>
                <th className="px-1 py-1" />
                {(correlation.labels || correlation.variables || []).map((l: string, i: number) => (
                  <th key={i} className="px-1 py-1 text-muted-foreground text-center" style={{ writingMode: 'vertical-lr', transform: 'rotate(180deg)', maxHeight: 80 }}>
                    {l.slice(0, 12)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(correlation.correlation_matrix || []).map((row: number[], i: number) => (
                <tr key={i}>
                  <td className="px-1 py-0.5 text-muted-foreground text-right whitespace-nowrap">
                    {(correlation.labels || correlation.variables)?.[i]?.slice(0, 12)}
                  </td>
                  {row.map((val: number, j: number) => {
                    const pval = correlation.pvalue_matrix?.[i]?.[j];
                    const significant = pval != null ? pval <= 0.05 : true;
                    const color = val > 0
                      ? `hsl(191 100% 50% / ${Math.abs(val) * 0.6})`
                      : `hsl(0 72% 63% / ${Math.abs(val) * 0.6})`;
                    return (
                      <td key={j} className="px-1 py-0.5 text-center"
                        style={{ backgroundColor: color, opacity: significant ? 1 : 0.3 }}
                        title={`ρ=${val.toFixed(3)}, p=${pval?.toFixed(4) ?? '?'}`}>
                        {i !== j ? val.toFixed(2) : ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[9px] text-muted-foreground font-mono italic mt-2">Cellules non significatives (p&gt;0.05) en opacité réduite.</p>
      </motion.div>
    </div>
  );
};

export default P4_Crossings;
