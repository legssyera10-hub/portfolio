import { Localized } from '../utils/locale'

export type Project = {
  title: Localized<string>
  description: Localized<string>
  tech: string[]
  category: 'ai' | 'web' | 'data'
  image?: string
  /** `contain` pour un schema : affiche en entier sur fond blanc, jamais recadre. */
  imageFit?: 'cover' | 'contain'
  github?: string
  demo?: string
  longDescription?: Localized<string>
  screenshots?: string[]
  /** Resultat mesure, affiche sur la fiche. Uniquement des chiffres reels. */
  metric?: { value: string | Localized<string>; label: Localized<string> }
  /** Etapes du traitement, dessinees en couverture quand il n'y a pas de capture. */
  pipeline?: string[]
}

export const projects: Project[] = [
  {
    title: {
      fr: 'Assistant RAG — Recherche juridique fiable, bilingue FR / AR',
      en: 'RAG assistant — Reliable bilingual legal search, FR / AR',
    },
    category: 'ai',
    tech: [
      'Python',
      'Sentence-Transformers',
      'Transformers (NLI)',
      'PostgreSQL/pgvector',
      'scikit-learn',
      'API Gemini',
      'FastAPI',
      'MLflow',
      'Docker',
      'GitHub Actions',
    ],
    description: {
      fr: "Assistant qui répond à des questions juridiques en français et en arabe en citant ses sources, affiche une confiance calibrée et s'abstient quand il ne sait pas.",
      en: 'Assistant answering legal questions in French and Arabic with cited sources, a calibrated confidence score, and abstention when it does not know.',
    },
    image: '/projects/architecture_RAG.png',
    imageFit: 'contain',
    screenshots: ['/projects/rag-interface.jpg'],
    pipeline: ['BM25 + e5', 'Fusion RRF', 'Reranking', 'Confiance calibrée', 'Gemini + NLI'],
    longDescription: {
      fr: "Corpus réel bilingue : droit belge (BSARD, français) et statut personnel égyptien (EgyLaw, arabe). Recherche hybride BM25 + embeddings e5 multilingues fusionnés par RRF, puis reranking par cross-encoder. Un décideur logistique calibré (ECE 0,118 → 0,043) décide avant tout appel au LLM s'il faut répondre ou s'abstenir, avec un risque acceptable fixé par langue. Gemini rédige la réponse citée, puis un modèle NLI vérifie que chaque affirmation est bien soutenue par sa source (score de fidélité affiché). Évaluation reproductible suivie dans MLflow, API FastAPI, interface web bilingue, 130 tests et CI GitHub Actions.",
      en: 'Real bilingual corpus: Belgian law (BSARD, French) and Egyptian personal status law (EgyLaw, Arabic). Hybrid retrieval with BM25 + multilingual e5 embeddings fused by RRF, then cross-encoder reranking. A calibrated logistic decider (ECE 0.118 → 0.043) decides before any LLM call whether to answer or abstain, with an acceptable risk set per language. Gemini writes the cited answer, then an NLI model checks that each claim is supported by its source (faithfulness score shown). Reproducible evaluation tracked in MLflow, FastAPI backend, bilingual web interface, 130 tests and GitHub Actions CI.',
    },
  },
  {
    title: {
      fr: "Pipeline data & ML sur le marché de l'emploi tech marocain",
      en: 'Data & ML pipeline on the Moroccan tech job market',
    },
    category: 'data',
    tech: ['Python', 'PySpark', 'Airflow', 'Great Expectations', 'Parquet', 'PostgreSQL', 'Docker'],
    description: {
      fr: "Pipeline en architecture médaillon (Bronze/Silver/Gold) : ingestion quotidienne d'offres d'emploi tech, stockage objet compatible S3 et transformation PySpark.",
      en: 'Medallion architecture pipeline (Bronze/Silver/Gold): daily ingestion of tech job postings, S3-compatible object storage and PySpark transformations.',
    },
    image: '/projects/architecture%20pipeline.svg',
    imageFit: 'contain',
    longDescription: {
      fr: "Nettoyage et normalisation à l'échelle : déduplication sur fenêtre glissante, extraction automatique des technologies mentionnées, parsing des niveaux d'expérience et des fourchettes salariales. Orchestration Airflow : DAGs quotidiens idempotents avec reprise sur erreur, et tests de qualité de données (Great Expectations) avec mise en quarantaine des enregistrements non conformes.",
      en: 'Cleaning and normalization at scale: sliding-window deduplication, automatic extraction of mentioned technologies, parsing of experience levels and salary ranges. Airflow orchestration: idempotent daily DAGs with retry on failure, and data quality tests (Great Expectations) that quarantine non-compliant records.',
    },
    github: 'https://github.com/legssyera10-hub/Pipeline-jobmarket-ma',
  },
  {
    title: { fr: 'OCR Uploader - Azure Vision Read', en: 'OCR Uploader - Azure Vision Read' },
    category: 'ai',
    tech: [
      'FastAPI',
      'Python',
      'Azure Blob Storage',
      'Azure Vision Read v3.2',
      'OpenTelemetry',
      'Azure Application Insights',
      'HTML/CSS/JS',
    ],
    description: {
      fr: 'Front drag & drop pour uploader une image, stockage Blob avec SAS 60 min et appel OCR Azure Vision Read v3.2. Retour JSON avec texte extrait.',
      en: 'Drag & drop front to upload an image, Blob storage with 60-min SAS, then OCR via Azure Vision Read v3.2. Returns JSON with extracted text.',
    },
    image: '/projects/ocr-uploader3.jpg',
    imageFit: 'contain',
    screenshots: ['/projects/ocr-uploader2.jpg'],
    longDescription: {
      fr: "Flux complet : upload multipart vers Blob (création du container si besoin), SAS en lecture, appel Vision Read + polling jusqu'à succeeded et agrégation des lignes. Instrumentation OpenTelemetry vers Azure Monitor (FastAPI, requests).",
      en: 'End-to-end: multipart upload to Blob (creates container if missing), read SAS, Vision Read call + polling until succeeded and line aggregation. OpenTelemetry instrumentation to Azure Monitor (FastAPI, requests).',
    },
    github: 'https://github.com/legssyera10-hub/projectocr',
    demo: 'https://projectocrlegssyer.vercel.app/',
  },
  {
    title: {
      fr: 'Représentation conjointe texte-graphes pour la recommandation',
      en: 'Joint text-graph representations for recommendation',
    },
    category: 'data',
    tech: ['Python', 'PyTorch', 'Word2Vec (SGNS)', 'GCN', 'scikit-learn', 'Pandas', 'NumPy'],
    description: {
      fr: 'Recommandation de films MovieLens : le texte (Word2Vec) et le graphe des films (GCN) sont projetés dans un espace commun, puis comparés seuls et fusionnés.',
      en: 'MovieLens movie recommendation: text (Word2Vec) and the movie graph (GCN) are projected into a shared space, then compared alone and fused.',
    },
    image: '/projects/architecture_RnD.png',
    imageFit: 'contain',
    pipeline: ['Word2Vec', 'GCN', 'Fusion MLP', 'Recall@10'],
    longDescription: {
      fr: "Projet R&D sur 5 000 films MovieLens. Le texte (titre + genres) est encodé par un Word2Vec skip-gram à échantillonnage négatif codé en PyTorch (dimension 16). Un graphe item-item est construit par similarité cosinus des genres (3 plus proches voisins, 13 893 arêtes, split 80/10/10) et encodé par un GCN 2 couches, lui aussi codé à la main (adjacence normalisée, matrices creuses). Un MLP fusionne les deux représentations ; GCN et fusion sont appris en prédiction de liens. Évaluation Precision/Recall/F1@10 sur 1 390 arêtes de test : Recall@10 de 0,063 (texte), 0,081 (fusion) et 0,192 (graphe). La fusion dépasse le texte seul, et l'analyse montre que le graphe domine car la vérité terrain vient elle aussi des genres.",
      en: 'R&D project on 5,000 MovieLens movies. Text (title + genres) is encoded with a skip-gram negative-sampling Word2Vec written in PyTorch (dimension 16). An item-item graph is built from genre cosine similarity (3 nearest neighbors, 13,893 edges, 80/10/10 split) and encoded with a hand-written 2-layer GCN (normalized adjacency, sparse matrices). An MLP fuses both representations; GCN and fusion are trained with link prediction. Precision/Recall/F1@10 on 1,390 test edges: Recall@10 of 0.063 (text), 0.081 (fused) and 0.192 (graph). Fusion beats text alone, and the analysis shows the graph dominates because the ground truth also comes from genres.',
    },
    github: 'https://github.com/legssyera10-hub/text-graph-representation',
  },
  {
    title: { fr: 'Analyse de la satisfaction des étudiants - Machine Learning & Web App', en: 'Student satisfaction analysis - Machine Learning & Web App' },
    category: 'data',
    tech: ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'SVM'],
    description: {
      fr: 'Enquête sur 550 étudiants, analyse exploratoire et modèles de classification (RF 87 %, SVM, XGBoost). Application web interactive pour explorer résultats et indicateurs.',
      en: 'Survey of 550 students, exploratory analysis and classification models (RF 87%, SVM, XGBoost). Interactive web app to explore results and indicators.',
    },
    image: '/projects/analyse2.jpg',
    metric: { value: '87 %', label: { fr: 'précision Random Forest', en: 'Random Forest accuracy' } },
    longDescription: {
      fr: 'Analyse de satisfaction: prétraitement, modélisation (Random Forest, SVM, XGBoost), visualisations interactives.',
      en: 'Satisfaction analysis: preprocessing, modeling (Random Forest, SVM, XGBoost), interactive visualizations.',
    },
  },
]
