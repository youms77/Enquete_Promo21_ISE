import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Users, Globe, ArrowRight, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import isseaCampus from '@/assets/issea-campus.webp';

const clubMissions = [
  { icon: BarChart3, title: 'Analyse de données', description: 'Explorer et visualiser les données pour en extraire des insights actionnables' },
  { icon: Brain, title: 'Intelligence Artificielle', description: 'Appliquer le machine learning et le NLP aux problématiques réelles' },
  { icon: Users, title: 'Communauté', description: 'Fédérer les passionnés de data science au sein de l\'ISSEA' },
  { icon: Globe, title: 'Projets concrets', description: 'Développer des outils et plateformes utiles à la communauté étudiante' },
];

const clubMembers = [
  { initials: 'BM', name: 'BOUSA\'A MERAWA', role: 'Chargé de communication' },
  { initials: 'ASS', name: 'ALI SOUMANA SOUNNA', role: 'Vice-président 1' },
  { initials: 'YBJ', name: 'YOUMBI BILLONG Joël', role: 'Président' },
  { initials: 'KMA', name: 'KOUMBA MOUITY Archange', role: 'Vice-président 2' },
  { initials: 'NGP', name: 'NKONGNE Gadielle Paulette', role: 'Secrétaire générale' },
];

const dashboardPages = [
  { path: '/portrait', label: 'Portrait de la promo', icon: '🏠', desc: 'KPIs, OCEAN et heatmap des personnalités' },
  { path: '/questions', label: 'Analyse par question', icon: '💬', desc: 'Nuages de mots, sentiments et qualité' },
  { path: '/themes', label: 'Thèmes & réseau', icon: '🗺️', desc: 'Topic modeling et co-occurrences' },
  { path: '/profiles', label: 'Profils individuels', icon: '👤', desc: '36 fiches étudiants avec Big Five' },
  { path: '/crossings', label: 'Analyses croisées', icon: '🔗', desc: 'Corrélations de Spearman' },
  { path: '/verbatims', label: 'La voix de la promo', icon: '🗣️', desc: 'Citations, sarcasme et verbatims bruts' },
  { path: '/dna', label: 'ADN du club', icon: '🧬', desc: 'Compétences et projets DataTech' },
];

const Index = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary text-primary-foreground py-24 md:py-36 relative overflow-hidden">
        {/* Theme toggle - floating */}
        <button
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="absolute top-6 right-6 z-20 p-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
          title={resolvedTheme === 'dark' ? 'Mode clair (projection)' : 'Mode sombre'}
        >
          {resolvedTheme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 border border-primary-foreground rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border border-primary-foreground rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary-foreground rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <p className="text-sm uppercase tracking-[0.3em] mb-8 opacity-60 font-mono">
            Institut Sous-régional de Statistique et d'Économie Appliquée
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[0.92] mb-8">
            L'ALGORITHME
            <br />
            <span className="text-accent">TE CONNAÎT</span>
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-70 mb-14 max-w-2xl mx-auto">
            Dashboard d'analyse psychométrique de la 21ième promotion d'ISE — Club DataTech ISSEA
          </p>
          <div className="flex flex-wrap justify-center gap-5">
            <div className="bg-primary-foreground/10 backdrop-blur-sm px-7 py-3.5 rounded-full border border-primary-foreground/10">
              <span className="text-2xl font-bold">36</span>
              <span className="ml-2 text-sm opacity-60">répondants</span>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm px-7 py-3.5 rounded-full border border-primary-foreground/10">
              <span className="text-2xl font-bold">93%</span>
              <span className="ml-2 text-sm opacity-60">taux de réponse</span>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm px-7 py-3.5 rounded-full border border-primary-foreground/10">
              <span className="text-2xl font-bold">15</span>
              <span className="ml-2 text-sm opacity-60">questions analysées</span>
            </div>
          </div>
          <div className="mt-12">
            <Link
              to="/portrait"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity"
            >
              Explorer le dashboard <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Campus photo */}
      <section className="relative">
        <img
          src={isseaCampus}
          alt="Campus de l'ISSEA — Yaoundé"
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background to-transparent h-24" />
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground font-mono">
          Campus de l'ISSEA — Yaoundé
        </p>
      </section>

      {/* Dashboard pages preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4 text-center font-mono">
            Explorer
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
            Les 7 facettes de la promo
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {dashboardPages.map((page, i) => (
              <motion.div
                key={page.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={page.path}
                  className="block bg-card border border-border rounded-lg p-5 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all group"
                >
                  <span className="text-2xl mb-3 block">{page.icon}</span>
                  <h3 className="font-display text-sm font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {page.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">{page.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Club DataTech */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <p className="text-sm uppercase tracking-[0.2em] text-accent font-medium mb-4 text-center font-mono">
            Concepteur de la plateforme
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-center">
            Club DataTech ISSEA
          </h2>
          <p className="text-primary-foreground/60 text-center max-w-2xl mx-auto mb-14">
            Le Club DataTech de l'ISSEA rassemble les étudiants passionnés par la data science, le machine learning et l'analyse de données. Ce dashboard est l'un de nos projets phares.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-14">
            {clubMissions.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-primary-foreground/5 backdrop-blur-sm rounded-lg p-6 text-center border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors"
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <h3 className="font-semibold mb-2 text-sm">{m.title}</h3>
                  <p className="text-xs text-primary-foreground/50">{m.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {clubMembers.map((m, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-lg mx-auto mb-2">
                  {m.initials}
                </div>
                <p className="text-sm font-medium">{m.name}</p>
                <p className="text-xs text-primary-foreground/40">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
            Cette plateforme est un outil d'analyse psychométrique développé par le Club DataTech de l'ISSEA. Les données collectées sont anonymisées et utilisées à des fins d'analyse uniquement.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground mb-2 glow-cyan">
            ISE2 Classroom 2025-2026
          </h3>
          <p className="text-xs text-muted-foreground font-mono">
            Club DataTech ISSEA — 2026
          </p>
          <p className="text-[10px] text-muted-foreground/60 mt-4 font-mono">
            Données anonymisées • Outil d'analyse psychométrique pour apprendre à mieux se connaître
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
