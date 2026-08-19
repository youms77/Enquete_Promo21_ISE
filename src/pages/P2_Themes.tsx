import { useState } from 'react';
import { motion } from 'framer-motion';
import { useDashboardData } from '@/hooks/useDashboardData';

const blocLabels: Record<string, string> = {
  bloc_identite: 'Identité & Intérêts',
  bloc_groupe: 'Comportement en groupe',
  bloc_ecole: 'Vision école',
  bloc_etudes: 'Rapport aux études',
};

/* ── Explanatory content per bloc ── */
const blocExplanations: Record<string, JSX.Element> = {
  bloc_identite: (
    <div className="bg-muted rounded-xl p-6 border border-primary/20 mt-6">
      <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">
        🧠 Ce que révèle l'analyse par thème — Identité & intérêts
      </h3>
      <div className="space-y-4 text-foreground/80 leading-relaxed text-sm">
        <p>
          L'analyse des réponses ouvertes du bloc <strong className="text-primary">« Identité et Intérêts »</strong> a permis de regrouper les
          verbatims en thèmes cohérents. On observe une promo partagée entre passion et pragmatisme,
          des attitudes variées face au travail collectif, et des centres d'intérêt qui mêlent loisirs classiques
          et curiosité pour les nouvelles technologies.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🎯 Passion vs pragmatisme</h4>
        <p>
          Deux grands thèmes s'opposent sur le choix entre un projet intéressant mais peu crédité et un projet
          moins motivant mieux crédité. <strong className="text-primary">21 étudiants (80 % de confiance)</strong> privilégient le plaisir et
          l'apprentissage. À l'inverse, <strong className="text-primary">11 étudiants (confiance 51 %)</strong> se tournent vers les crédits.
          La promo est donc majoritairement portée par l'intérêt intrinsèque.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🤝 Travailler seul ou en équipe ?</h4>
        <p>
          <strong className="text-primary">11 étudiants (confiance 97 %)</strong> se déclarent résolument <strong className="text-primary">solitaires</strong>.
          À l'opposé, deux groupes valorisent le travail collectif : l'un (<strong className="text-primary">9 docs, confiance 98 %</strong>) met en avant
          la richesse des idées ; l'autre (<strong className="text-primary">10 docs, confiance 76 %</strong>) adopte une approche nuancée.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🎧 Centres d'intérêt : éclectisme et ouverture</h4>
        <p>
          La <strong className="text-primary">musique</strong>, la <strong className="text-primary">lecture</strong> et le <strong className="text-primary">cinéma/séries</strong> reviennent dans plusieurs thèmes.
          Le <strong className="text-primary">sport (football en tête)</strong> apparaît également. Un noyau plus restreint (<strong className="text-primary">3 documents</strong>) évoque
          les <strong className="text-primary">jeux vidéo et l'IA</strong>.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🔗 Réseau sémantique</h4>
        <p>
          Le réseau de co-occurrences (246 mots, 7878 connexions) met en lumière les concepts centraux.
          <strong className="text-primary"> « travail » (20), « seul » (19), « essaie » (14), « temps » (11), « mieux » (11)</strong> dominent.
        </p>
        <p className="text-muted-foreground border-t border-primary/20 pt-3 mt-3 italic text-xs">
          🧪 Synthèse : la promo valorise l'apprentissage par passion, mais garde un œil sur la validation.
          Elle est globalement autonome tout en reconnaissant les bénéfices du travail collectif.
        </p>
      </div>
    </div>
  ),

  bloc_groupe: (
    <div className="bg-muted rounded-xl p-6 border border-primary/20 mt-6">
      <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">
        🧠 Ce que révèle l'analyse par thème — Comportement en groupe
      </h3>
      <div className="space-y-4 text-foreground/80 leading-relaxed text-sm">
        <p>
          Les réponses sur la dynamique de groupe dessinent des profils contrastés. On retrouve une majorité
          d'étudiants privilégiant l'apaisement et la flexibilité, mais aussi une part non négligeable qui prend
          seule les choses en main.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🕊️ Gestion des conflits : calmer plutôt que confronter</h4>
        <p>
          Deux clusters majeurs (21 docs chacun, confiance 88 %) montrent que la réaction dominante face à un conflit
          est la <strong className="text-primary">recherche de compromis</strong>. Un troisième (8 docs, confiance 95 %) va plus loin dans l'analyse :
          prendre du recul, observer, raisonner.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">👥 Face à un passager clandestin</h4>
        <p>
          <strong className="text-primary">Prendre en charge seul</strong> : 15 étudiants (88 %). Un autre groupe de 12 (93 %) opte pour
          <strong className="text-primary"> l'ignorance ou la continuation sans le membre</strong>. Une minorité (10 docs, 73 %) tente la
          <strong className="text-primary"> motivation par la répartition des tâches</strong>.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🗣️ Style de leadership</h4>
        <p>
          La préférence pour un responsable <strong className="text-primary">flexible</strong> est très marquée (21 docs, 87 %).
          6 étudiants (81 %) préfèrent un responsable <strong className="text-primary">strict</strong>.
        </p>
        <p className="text-muted-foreground border-t border-primary/20 pt-3 mt-3 italic text-xs">
          🧪 Synthèse : la promo est majoritairement consensuelle et flexible en groupe. Face aux difficultés,
          la réaction dominante est de chercher à apaiser et à prendre le relais plutôt que de confronter.
        </p>
      </div>
    </div>
  ),

  bloc_ecole: (
    <div className="bg-muted rounded-xl p-6 border border-primary/20 mt-6">
      <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">
        🧠 Ce que révèle l'analyse par thème — Vision école
      </h3>
      <div className="space-y-4 text-foreground/80 leading-relaxed text-sm">
        <p>
          Les réponses dessinent un tableau cohérent des attentes : bien-être étudiant, infrastructures,
          activités extra-académiques, digitalisation et insertion professionnelle.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🏛️ Infrastructures</h4>
        <p>
          Plusieurs clusters convergent : <strong className="text-primary">les conditions matérielles sont jugées insuffisantes</strong>.
          Vidéoprojecteurs, Wi-Fi, réfectoire, bancs, bâtiments inachevés — avec l'ENSEA d'Abidjan comme modèle.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🎓 Bien-être et vie étudiante</h4>
        <p>
          Le plus gros cluster (15 docs, 81 %) se concentre sur le <strong className="text-primary">bien-être des étudiants</strong>.
          La demande de <strong className="text-primary">suppression des cours le dimanche</strong> apparaît dans 11 documents (45 %).
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">📱 Digitalisation</h4>
        <p>
          Propositions : <strong className="text-primary">application de bibliothèque de fax</strong>, IA pour les études,
          scraping du site de l'ISSEA, plateforme de suivi des notes.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">🌍 Sorties et loisirs</h4>
        <p>
          <strong className="text-primary">Plage de Kribi, parc, mont Fébé, randonnée</strong> — et des propositions plus originales
          (hackathon, compétition Python, paintball) avec des confiances élevées.
        </p>
        <p className="text-muted-foreground border-t border-primary/20 pt-3 mt-3 italic text-xs">
          🧪 Synthèse : la vision de l'école est pragmatique et orientée vers l'amélioration du quotidien.
          Les étudiants veulent des infrastructures dignes, un cadre de vie plus humain, des outils numériques
          utiles, et des ponts concrets avec le monde professionnel.
        </p>
      </div>
    </div>
  ),

  bloc_etudes: (
    <div className="bg-muted rounded-xl p-6 border border-primary/20 mt-6">
      <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">
        🧠 Ce que révèle l'analyse par thème — Rapport aux études
      </h3>
      <div className="space-y-4 text-foreground/80 leading-relaxed text-sm">
        <p>
          Les réponses révèlent une relation nuancée avec les études. Malgré la pression académique, la promotion
          affiche une maturité certaine sur ce qu'est un bon professionnel.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">📚 Compréhension réelle</h4>
        <p>
          Le cluster principal (4 docs, confiance 99 %) exprime un sentiment de <strong className="text-primary">frustration face au rythme</strong> :
          accumulation de notions sans assimilation en profondeur.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">✨ Vision de l'excellence</h4>
        <p>
          Vision mature : <strong className="text-primary">l'intuition, l'imagination, la maîtrise de l'interprétation</strong> au-delà des codes,
          la capacité à <strong className="text-primary">comprendre les données avant de modéliser</strong>.
        </p>
        <h4 className="text-accent font-semibold text-sm mt-4">💡 Conseils aux filleuls</h4>
        <p>
          <strong className="text-primary">Se fixer des objectifs clairs et réalistes</strong>, ne pas se comparer aux autres,
          travailler régulièrement.
        </p>
        <p className="text-muted-foreground border-t border-primary/20 pt-3 mt-3 italic text-xs">
          🧪 Synthèse : le rapport aux études est marqué par une tension entre un rythme jugé trop rapide
          et une réelle réflexion sur les compétences clés du métier.
        </p>
      </div>
    </div>
  ),
};

const P2_Themes = () => {
  const data = useDashboardData();
  const [selectedBloc, setSelectedBloc] = useState<string | null>(null);

  if (!data) return <div className="flex items-center justify-center h-64 text-muted-foreground font-mono">Chargement...</div>;

  const { topics, network } = data;
  const blocIds = Object.keys(topics);
  const currentBloc = selectedBloc || blocIds[0];
  const bloc = topics[currentBloc];

  const netStats = (network as any).stats || {};

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">Analyse par thème</h2>
        <p className="text-sm text-muted-foreground font-mono mt-1">Topic modeling & réseau sémantique</p>
      </div>

      {/* Bloc selector */}
      <div className="flex gap-2 flex-wrap">
        {blocIds.map(id => (
          <button key={id} onClick={() => setSelectedBloc(id)}
            className={`px-4 py-2 rounded-lg text-xs font-body font-medium transition-all ${
              currentBloc === id
                ? 'bg-primary text-primary-foreground'
                : 'bg-card border border-border text-muted-foreground hover:bg-muted'
            }`}>
            {blocLabels[id] || id}
          </button>
        ))}
      </div>

      {bloc && (
        <div className="grid grid-cols-12 gap-4">
          {/* Bubble chart */}
          <motion.div key={currentBloc} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="col-span-7 bg-card border border-border rounded-lg p-5 scanline relative">
            <h3 className="font-display text-sm font-semibold text-foreground mb-1">Topics détectés — {blocLabels[currentBloc] || currentBloc}</h3>
            <p className="text-[10px] text-muted-foreground font-mono mb-4">{bloc.methode} · {bloc.n_topics} topics · {bloc.n_textes_total} textes</p>
            <div className="flex flex-wrap gap-3 items-center justify-center min-h-[250px]">
              {bloc.topics.map((topic, i) => {
                const size = Math.max(60, Math.min(140, topic.taille * 20));
                const colors = ['hsl(191,100%,50%)', 'hsl(38,92%,50%)', 'hsl(258,90%,66%)', 'hsl(160,84%,39%)', 'hsl(0,72%,63%)'];
                return (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1, type: 'spring' }}
                    className="rounded-full flex items-center justify-center text-center p-3 card-glow cursor-pointer"
                    style={{
                      width: size, height: size,
                      backgroundColor: `${colors[i % colors.length]}20`,
                      border: `1px solid ${colors[i % colors.length]}40`,
                    }}
                    title={topic.documents.slice(0, 3).map(d => d.texte).join('\n')}
                  >
                    <span className="text-[10px] font-mono text-foreground/80 leading-tight">
                      {(topic.label_auto || '').split(' · ').slice(0, 2).join('\n')}
                      <br />
                      <span className="text-primary font-semibold">{topic.taille}</span>
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Topic cards */}
          <div className="col-span-5 space-y-3 max-h-[500px] overflow-y-auto">
            {bloc.topics.map((topic, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-card border border-border rounded-lg p-4 scanline relative">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-body text-sm font-semibold text-foreground">{topic.label_auto}</h4>
                  <span className="text-[10px] font-mono text-primary">{topic.taille} docs</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  {topic.mots_cles.slice(0, 5).map((kw, j) => (
                    <span key={j} className="text-[10px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded">
                      {kw.mot}
                    </span>
                  ))}
                </div>
                {topic.documents.slice(0, 2).map((doc, j) => (
                  <p key={j} className="text-[11px] text-foreground/60 italic mb-1 truncate">"{doc.texte}"</p>
                ))}
                {topic.confiance_moyenne_bart != null && (
                  <span className="text-[9px] font-mono text-accent">confiance BART: {(topic.confiance_moyenne_bart * 100).toFixed(0)}%</span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Network */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="bg-card border border-border rounded-lg p-5 scanline relative">
        <h3 className="font-display text-sm font-semibold text-foreground mb-1">Réseau sémantique — co-occurrences</h3>
        <p className="text-[10px] text-muted-foreground font-mono mb-4">
          {netStats.n_nodes ?? 0} mots · {netStats.n_edges ?? 0} connexions · densité {netStats.densite?.toFixed(3) ?? '—'}
        </p>
        <div className="flex flex-wrap gap-2 items-center justify-center min-h-[200px]">
          {((network as any).nodes || []).slice(0, 50).map((node: any, i: number) => {
            const size = 10 + (node.freq / 10) * 4;
            const opacity = 0.3 + node.betweenness * 5;
            return (
              <span key={i} className="font-mono text-primary inline-block"
                style={{ fontSize: `${Math.min(size, 32)}px`, opacity: Math.min(opacity, 1) }}
                title={`${node.id}: freq=${node.freq}, betweenness=${node.betweenness.toFixed(3)}`}>
                {node.id}
              </span>
            );
          })}
        </div>
      </motion.div>

      {/* Explanatory text for selected bloc */}
      {currentBloc && blocExplanations[currentBloc] && (
        <div>{blocExplanations[currentBloc]}</div>
      )}

      {/* BART confidence explanation */}
      <div className="bg-muted rounded-xl p-6 border border-primary/20">
        <h3 className="text-primary font-mono text-sm uppercase tracking-wider mb-4">
          🔢 Que signifie « confiance BART » ?
        </h3>
        <p className="text-sm text-foreground/80 leading-relaxed">
          Les scores de confiance proviennent du <strong className="text-primary">modèle BART (Bidirectional and Auto-Regressive Transformer)</strong>,
          un modèle de langage utilisé pour catégoriser les réponses. La <strong className="text-primary">confiance BART</strong> représente
          la probabilité que le modèle a attribuée à l'assignation d'une réponse à un thème donné.
          Une confiance élevée (≥ 80 %) signifie que le modèle était très sûr de son classement ; une confiance faible
          indique une réponse plus ambiguë. Les clusters à faible confiance sont à interpréter avec prudence.
        </p>
      </div>
    </div>
  );
};

export default P2_Themes;
