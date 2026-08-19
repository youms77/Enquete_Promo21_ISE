import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';
import OceanRadar from '@/components/ui/OceanRadar';
import OceanSourceBadge from '@/components/ui/OceanSourceBadge';
import VerbatimCard from '@/components/ui/VerbatimCard';
import type { IndividualProfile } from '@/types/data.types';

const profilColors: Record<string, string> = {
  mediateur: 'bg-primary/20 text-primary', leader: 'bg-accent/20 text-accent',
  evitant: 'bg-muted text-muted-foreground', analyste: 'bg-purple/20 text-purple',
  confrontatif: 'bg-destructive/20 text-destructive',
};

const P3_Profiles = () => {
  const data = useDashboardData();
  const [selectedProfile, setSelectedProfile] = useState<IndividualProfile | null>(null);
  const [filterProfil, setFilterProfil] = useState('Tous');
  const [search, setSearch] = useState('');

  const profiles = data?.profiles ?? [];
  const filteredProfiles = useMemo(() => {
    return profiles.filter(p => {
      if (filterProfil !== 'Tous' && p.profil_groupe.dominant !== filterProfil.toLowerCase()) return false;
      if (search && !p.id_original.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [profiles, filterProfil, search]);

  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const profilOptions = ['Tous', 'Mediateur', 'Leader', 'Evitant', 'Analyste', 'Confrontatif'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Profils individuels</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">{profiles.length} etudiants · BigFive + heuristique</p>
      </div>

      <div className="flex gap-3 items-center flex-wrap">
        <input type="text" placeholder="Rechercher un ID..." value={search} onChange={e => setSearch(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-mono text-foreground placeholder:text-muted-foreground w-48 focus:outline-none focus:ring-1 focus:ring-primary" />
        {profilOptions.map(opt => (
          <button key={opt} onClick={() => setFilterProfil(opt)}
            className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
              filterProfil === opt ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}>{opt}</button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {filteredProfiles.map((profile, i) => (
          <motion.div key={profile.id_technique} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }} onClick={() => setSelectedProfile(profile)}
            className="bg-card border border-border rounded-lg p-4 scanline relative card-glow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-mono text-sm font-semibold text-foreground">{profile.id_original}</h4>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${profilColors[profile.profil_groupe.dominant] || 'bg-muted text-muted-foreground'}`}>
                  {profile.profil_groupe.dominant}
                </span>
              </div>
              <div className="text-right">
                <div className="text-lg font-mono font-semibold text-primary glow-cyan">{profile.scores_engagement.global.toFixed(2)}</div>
                <div className="text-[9px] text-muted-foreground">engagement</div>
              </div>
            </div>
            <div className="space-y-1">
              {(['O', 'C', 'E', 'A', 'N'] as const).map(dim => {
                const val = profile.ocean[`${dim}_display` as keyof typeof profile.ocean] as number | null;
                return (
                  <div key={dim} className="flex items-center gap-2">
                    <span className="text-[9px] font-mono text-muted-foreground w-3">{dim}</span>
                    <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary/60 rounded-full" style={{ width: `${(val ?? 0) * 100}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-2">
              <OceanSourceBadge source={profile.ocean.source} confiance={profile.ocean.confiance} />
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProfile && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50" onClick={() => setSelectedProfile(null)} />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed right-0 top-0 h-screen w-[480px] bg-card border-l border-border z-50 overflow-y-auto p-6">
              <button onClick={() => setSelectedProfile(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-sm">✕</button>
              <h3 className="font-display text-xl font-bold text-foreground mb-1">{selectedProfile.id_original}</h3>
              <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${profilColors[selectedProfile.profil_groupe.dominant] || ''}`}>
                {selectedProfile.profil_groupe.dominant}
              </span>
              <div className="mt-6">
                <OceanRadar data={{ O: selectedProfile.ocean.O_display, C: selectedProfile.ocean.C_display, E: selectedProfile.ocean.E_display, A: selectedProfile.ocean.A_display, N: selectedProfile.ocean.N_display }}
                  title="Profil OCEAN" subtitle="Scores re-normalises [0,1]" />
                <div className="mt-2"><OceanSourceBadge source={selectedProfile.ocean.source} confiance={selectedProfile.ocean.confiance} /></div>
              </div>
              <div className="mt-6 space-y-2">
                <h4 className="font-display text-sm font-semibold text-foreground">Profil de groupe</h4>
                {(['mediateur', 'analyste', 'leader', 'evitant', 'confrontatif'] as const).map(role => (
                  <div key={role} className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground w-24 capitalize">{role}</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary/60 rounded-full" style={{ width: `${(selectedProfile.profil_groupe[role] / 4) * 100}%` }} />
                    </div>
                    <span className="text-xs font-mono text-foreground w-4">{selectedProfile.profil_groupe[role]}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { label: 'Engagement', value: selectedProfile.scores_engagement.global.toFixed(3) },
                  { label: 'Coherence', value: selectedProfile.scores_engagement.coherence || '—' },
                  { label: 'Methode travail', value: selectedProfile.classifications.methode_travail || '—' },
                  { label: 'Frustration', value: selectedProfile.classifications.frustration_score },
                  { label: 'Rapport autorite', value: selectedProfile.classifications.rapport_autorite || '—' },
                  { label: 'Style travail', value: selectedProfile.classifications.travail_style || '—' },
                ].map((m, i) => (
                  <div key={i} className="bg-muted/30 rounded-lg p-2">
                    <div className="text-[9px] text-muted-foreground font-mono">{m.label}</div>
                    <div className="text-xs font-mono text-foreground">{m.value}</div>
                  </div>
                ))}
              </div>
              {Object.keys(selectedProfile.verbatims_cles || {}).length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-display text-sm font-semibold text-foreground">Verbatims cles</h4>
                  {Object.entries(selectedProfile.verbatims_cles)
                    .filter(([_, v]) => v.qualite === 'V_riche' || v.qualite === 'NR3_sarcasme')
                    .map(([qId, v]) => (<VerbatimCard key={qId} texte={v.texte} qualite={v.qualite} interpretation={v.interpretation} />))}
                </div>
              )}
              <div className="mt-6 p-3 bg-muted/20 rounded-lg">
                <p className="text-[9px] text-muted-foreground font-mono italic">
                  Scores OCEAN via vladinc/bigfive-regression-model (HuggingFace). Scores indicatifs — corpus court (N=36).
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default P3_Profiles;
