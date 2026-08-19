export interface OceanBigFiveRow {
  id_technique: string;
  id_original: string;
  confiance: number;
  n_reponses_valides: number;
  ocean_O_bigfive: number | null;
  ocean_C_bigfive: number | null;
  ocean_E_bigfive: number | null;
  ocean_A_bigfive: number | null;
  ocean_N_bigfive: number | null;
  ocean_O_renorm: number | null;
  ocean_C_renorm: number | null;
  ocean_E_renorm: number | null;
  ocean_A_renorm: number | null;
  ocean_N_renorm: number | null;
  labels_bruts_modele: string | null;
}

export interface OceanScoresFused {
  O: number | null;
  C: number | null;
  E: number | null;
  A: number | null;
  N: number | null;
  O_display: number | null;
  C_display: number | null;
  E_display: number | null;
  A_display: number | null;
  N_display: number | null;
  O_stat: number | null;
  C_stat: number | null;
  E_stat: number | null;
  A_stat: number | null;
  N_stat: number | null;
  confiance: number | null;
  dominant: string | null;
  source: 'bigfive-model' | 'heuristique';
}

export interface IndividualProfile {
  id_technique: string;
  id_original: string;
  horodateur: string;
  scores_engagement: {
    global: number;
    coherence: string | null;
    orientation: number | null;
  };
  ocean: OceanScoresFused;
  profil_groupe: {
    dominant: string;
    mediateur: number;
    analyste: number;
    leader: number;
    evitant: number;
    confrontatif: number;
  };
  classifications: {
    travail_style: string | null;
    travail_motivation: string | null;
    projet_choix: string | null;
    projet_raisonnement: string | null;
    methode_travail: string | null;
    comprehension_niveau: string | null;
    rapport_autorite: string | null;
    frustration_score: number;
  };
  competences: {
    domaines_aisance: string | null;
    vision_excellence: string | null;
    projet_datatech: string | null;
    technologies_mentionnees: string | null;
  };
  verbatims_cles: Record<string, {
    texte: string;
    qualite: string;
    interpretation: string | null;
  }>;
  n_reponses_valides: number;
  n_questions_total: number;
}

export interface PortraitData {
  meta: { generated_at: string; n_repondants: number; source: string };
  kpis: {
    total_repondants: number;
    taux_reponse_global: number;
    taux_reponse_par_question: Record<string, number>;
    engagement_moyen: number;
    engagement_std: number;
    engagement_distribution: Record<string, number>;
    qualite_distribution_globale: Record<string, number>;
  };
  ocean_agrege: Record<string, { moyenne: number; std: number; n_valide: number }>;
  profils_groupe: Record<string, number>;
  rapport_autorite: Record<string, number>;
  timeline_reponses: Array<{ id_technique: string; id_original: string; horodateur: string; rang: number }>;
}

export interface OceanMatrixIndividu {
  id_technique: string;
  id_original: string;
  scores: Record<string, number | null>;
  profil_dominant: string | null;
  score_engagement: number;
  confiance: number;
  ocean_dominant: string | null;
}

export interface QuestionData {
  id: string;
  label: string;
  n_total: number;
  n_analysable: number;
  n_evitement: number;
  n_hors_sujet: number;
  n_sarcasme: number;
  taux_reponse_valide: number;
  word_frequencies: Array<{ word: string; freq: number }>;
  qualite_distribution: Record<string, number>;
  sentiment_distribution: Record<string, { n: number; pct: number }>;
  categorie_distribution: Record<string, number>;
  longueur_stats: { moyenne: number; max: number; min: number; distribution: Record<string, number> };
  verbatims: Record<string, Array<Record<string, string>>>;
}

export interface NarrativeData {
  question_id: string;
  question_label: string;
  narrative: string;
  mode: string;
  generated_at: string;
}

export interface TopicDocument {
  texte: string;
  id: string;
  question: string;
  id_original?: string;
  score?: number;
}

export interface TopicItem {
  topic_id: number;
  taille: number;
  mots_cles: Array<{ mot: string; score?: number; freq?: number }>;
  label_auto: string;
  documents: TopicDocument[];
  categorie?: string;
  pct?: number;
  confiance_moyenne_bart?: number;
  taux_concordance_prompt1?: number | null;
}

export interface BlocTopics {
  bloc_id: string;
  questions: string[];
  n_textes_total: number;
  n_topics: number;
  methode: string;
  topics: TopicItem[];
}

export interface NetworkNode {
  id: string;
  freq: number;
  betweenness: number;
  degree_centrality: number;
  size: number;
}

export interface NetworkEdge {
  source: string;
  target: string;
  weight: number;
}

export interface CorrelationStats {
  methode: string;
  rho: number | null;
  pvalue: number | null;
  significatif: boolean | null;
  n: number;
}

export interface Citation {
  question: string;
  question_label: string;
  id_original: string;
  texte: string;
  nb_mots: number;
  sentiment: string;
}

export interface SarcasticQuote {
  question: string;
  question_label: string;
  id_original: string;
  texte_brut: string;
  interpretation_reelle: string;
}

export interface Doleance {
  question: string;
  question_label: string;
  id_original: string;
  texte: string;
  themes: string | null;
}

export interface Conseil {
  id_original: string;
  texte: string;
  profil: string | null;
  sentiment: string;
}

export interface VisionExcellenceItem {
  id_original: string;
  texte: string;
  themes: string;
}

export interface VerbatimsData {
  citations_marquantes: Citation[];
  quotes_sarcastiques: SarcasticQuote[];
  doleances_ecole: Doleance[];
  conseils_filleuls: Conseil[];
  vision_excellence: VisionExcellenceItem[];
}

export interface DatatechVerbatim {
  id_original: string;
  S4Q01_texte_brut: string;
  S4Q01_technologies: string | null;
}

export interface ProjectCategory {
  count: number;
  verbatims: DatatechVerbatim[];
  technologies_mentionnees: string[];
}

export interface VisionPromoItem {
  theme: string;
  freq: number;
  pct: number;
}

export interface ComparisonItem {
  theme_promo: string;
  freq_promo: number;
  pct_promo: number;
  competences_marche_equivalentes: string[];
  aligne_marche: boolean;
}
