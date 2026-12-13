/**
 * French version of the site content.
 * Same facts as cv.ts, expressed in French. Nothing is added.
 * Publication citations, thesis titles and Arabic titles stay in their original language.
 */
import { asset } from '../lib/asset'
import { oralCommunications as talksEn, publications as pubsEn } from './cv'

// The long lists keep the original wording of the CV, so both languages share them.
export * from './archive'
import type {
  LeadershipItem,
  ScientificVisit,
  Publication,
  ResearchArea,
  ResearchProject,
  Talk,
  TeachingGroup,
  TimelineItem,
} from './cv'

export const profile = {
  name: 'Naceur El Ayeb',
  nameAr: 'ناصر بن مصطفى العايب',
  title: 'Maître-assistant',
  titleFull: 'Maître-assistant, sciences biologiques — écophysiologie végétale',
  role: "Chef du département des Sciences de l'environnement et de la nutrition",
  roleShort: 'Chef de département',
  department: "Département des Sciences de l'Environnement et de la Nutrition (S.E.N.)",
  institution: "Institut Supérieur des Sciences Appliquées et de Technologie de Mahdia (ISSAT-Mahdia)",
  university: 'Université de Monastir, Tunisie',
  email: 'Naceur.ayeb@issatmh.u-monastir.tn',
  phone: '+216 73 687 190',
  fax: '+216 73 687 510',
  address: 'ISSAT-Mahdia, Rejiche — 5121 Mahdia, Tunisie',
  orcid: '0000-0001-9869-2065',
  orcidUrl: 'https://orcid.org/0000-0001-9869-2065',
  researchGateUrl: 'https://www.researchgate.net/profile/Naceur-El-Ayeb',
  researchGateScore: 'ResearchGate score 14.30 · 20 articles · 661 citations · indice h 07',
  cvFile: asset('/cv/naceur-el-ayeb-cv.pdf'),
  yearsExperience: 31,
  intro:
    "Je suis maître-assistant en sciences biologiques à l'Université de Monastir, où je dirige le département des Sciences de l'environnement et de la nutrition à l'ISSAT-Mahdia. Depuis plus de trente ans, mes recherches suivent une même question : comment les plantes répondent à un environnement hostile — sécheresse, salinité, embruns marins pollués et métaux traces — et comment ces connaissances peuvent protéger les écosystèmes littoraux et améliorer la qualité des aliments.",
  introShort:
    "Écophysiologiste végétal, au croisement des contraintes environnementales, de la santé des écosystèmes littoraux et des sciences des aliments.",
}

export const stats = [
  { value: '31', label: "Années dans l'enseignement supérieur", note: "1992 – aujourd'hui" },
  { value: '22', label: 'Publications scientifiques', note: "Facteur d'impact total 39,9" },
  { value: '07', label: 'Indice h', note: 'ResearchGate, 661 citations' },
  { value: '02', label: 'Thèses de doctorat co-encadrées', note: "25 mémoires de master · 40 projets de fin d'études" },
]

export const about = {
  paragraphs: [
    "Naceur El Ayeb est maître-assistant en sciences biologiques (écophysiologie végétale) et chef du département des Sciences de l'environnement et de la nutrition à l'Institut Supérieur des Sciences Appliquées et de Technologie de Mahdia, Université de Monastir. Sa formation universitaire s'est déroulée à l'Université de Sfax, à l'Université de Tunis II et à l'Université de Tunis El Manar, où il a soutenu en 2001 un doctorat en sciences biologiques sur le dépérissement des forêts littorales tunisiennes sous les embruns marins pollués.",
    "Ses travaux ont commencé au laboratoire d'écophysiologie forestière de l'INRGREF, dans le cadre de programmes nationaux mobilisateurs sur l'utilisation des eaux saumâtres, la résistance au sel des cultures et le comportement des arbres forestiers sous contrainte environnementale. Ils se sont poursuivis au laboratoire d'écophysiologie végétale, au laboratoire de Génétique, Biodiversité et Valorisation des Bioressources (GBVB), à l'unité de recherche Analyses et Procédés Appliqués à l'Environnement (APAE), et aujourd'hui au laboratoire Bioressources : Biologie Intégrative et Valorisation (BIOLIVAL, LR14ES06).",
    "L'enseignement l'a conduit dans quatre universités. Il a enseigné la botanique et l'écologie végétale à la Faculté des Sciences de Sfax, la physiologie végétale et la biologie de l'environnement à la Faculté des Sciences de Monastir et à l'Institut Supérieur de Biotechnologie de Monastir, et — pendant six années de coopération technique — la morphologie végétale, la génétique et la physiologie végétale à la Faculté d'Éducation d'Al-Rustaq, au Sultanat d'Oman. Depuis 2015, il enseigne à l'ISSAT-Mahdia la biologie végétale, l'écophysiologie sous contrainte environnementale, la dépollution des sols, la valorisation des déchets et la gestion de l'environnement.",
    "Parallèlement à la recherche et à l'enseignement, il assume des responsabilités institutionnelles : directeur élu du département des Sciences de l'environnement et de la nutrition (2024–2027), ancien directeur du Centre 4C de carrières et de certification des compétences (2022–2026), directeur du Bureau Qualité (2020–2023), auditeur principal et metteur en œuvre de l'ISO 21001:2018, et coordinateur du master professionnel en écotoxicologie et suivi environnemental. Il coordonne aussi l'association scientifique et culturelle de l'institut (ASCIM) et son club des sciences de l'environnement, et prend une part active aux projets régionaux sur le compostage, le lombricompostage et l'économie circulaire à Mahdia.",
  ],
  facts: [
    { label: 'Poste', value: 'Maître-assistant, sciences biologiques' },
    { label: 'Spécialité', value: 'Écophysiologie végétale' },
    { label: 'Département', value: "Sciences de l'environnement et de la nutrition (S.E.N.)" },
    { label: 'Établissement', value: 'ISSAT-Mahdia, Université de Monastir' },
    { label: 'Unité de recherche', value: 'BIOLIVAL (LR14ES06), ISBM' },
    { label: 'Langues', value: 'Arabe (langue maternelle), français (excellent), anglais (B1+)' },
  ],
}

export const timeline: TimelineItem[] = [
  {
    period: '1995 – 2001',
    title: 'Doctorat en sciences biologiques',
    organisation: 'Université de Tunis El Manar, Faculté des Sciences de Tunis',
    detail:
      "Thèse : « Dépérissement forestier au littoral tunisien par les embruns marins pollués » (137 p.). Directeur : Pr. B. Henchi. Laboratoire d'écophysiologie forestière et de reboisement, INRGREF. Soutenance le 15 mai 2001. Mention : Très Honorable.",
    kind: 'degree',
  },
  {
    period: '1993 – 1995',
    title: "Diplôme d'études approfondies (DEA), physiologie végétale",
    organisation: 'Université de Tunis II, Faculté des Sciences de Tunis',
    detail:
      "Thèse : « Résistance à la sécheresse chez le caroubier (Ceratonia siliqua L.) : caractérisation des cires cuticulaires foliaires » (87 p.). Directeur : Pr. B. Henchi, INRGREF. Soutenance le 15 avril 1995. Mention : Bien.",
    kind: 'degree',
  },
  {
    period: '1991 – 1992',
    title: 'Maîtrise en sciences naturelles',
    organisation: 'Université de Sfax, Faculté des Sciences de Sfax',
    detail: 'Mention : Assez-Bien.',
    kind: 'degree',
  },
  {
    period: '1988 – 1990',
    title: "Diplôme universitaire d'études scientifiques (D.U.E.S.)",
    organisation: 'Université de Sfax, Faculté des Sciences de Sfax',
    detail: 'Mention : Assez-Bien.',
    kind: 'degree',
  },
  {
    period: '1988',
    title: 'Baccalauréat, mathématiques et sciences',
    organisation: 'Lycée Secondaire Mixte Ksour Essef, Tunisie',
    kind: 'degree',
  },
]

export const positions: TimelineItem[] = [
  {
    period: '2024 – 2027',
    title: "Directeur (chef) du département des Sciences de l'environnement et de la nutrition",
    organisation: 'ISSAT-Mahdia, Université de Monastir',
    detail: 'Directeur élu du département S.E.N.',
    kind: 'position',
  },
  {
    period: '2022 – 2026',
    title: 'Directeur du Centre 4C de carrières et de certification des compétences',
    organisation: 'ISSAT-Mahdia',
    kind: 'position',
  },
  {
    period: '2021 – 2024',
    title: 'Coordinateur du master professionnel en écotoxicologie et suivi environnemental (ECOSEV)',
    organisation: 'ISSAT-Mahdia',
    kind: 'position',
  },
  {
    period: "2015 – aujourd'hui",
    title: 'Maître-assistant',
    organisation: 'ISSAT-Mahdia, Université de Monastir',
    detail: 'Mutation le 8 juillet 2015.',
    kind: 'position',
  },
  {
    period: '2004 – 2010',
    title: 'Maître-assistant, détaché à la coopération technique',
    organisation: "Faculté d'Éducation d'Al-Rustaq — Ministère de l'Enseignement supérieur, Sultanat d'Oman",
    detail: "Détachement par l'Agence Tunisienne de Coopération Technique (ATCT).",
    kind: 'position',
  },
  {
    period: '2002 – 2015',
    title: 'Maître-assistant',
    organisation: 'Institut Supérieur de Biotechnologie de Monastir (ISBM), Université de Monastir',
    detail:
      'Nommé le 8 juillet 2002 ; titularisé le 8 juillet 2003 ; réintégré le 1er septembre 2010 après la mission à Oman.',
    kind: 'position',
  },
  {
    period: '1998 – 2001',
    title: "Assistant, enseignement supérieur",
    organisation: 'Faculté des Sciences de Monastir, puis ISBM',
    detail:
      "Recruté le 30 septembre 1998 (biologie, physiologie et écophysiologie végétales) ; muté à l'ISBM le 30 septembre 2001.",
    kind: 'position',
  },
  {
    period: '1995 – 1997',
    title: "Assistant temporaire, enseignement supérieur",
    organisation: 'Faculté des Sciences de Sfax',
    detail: 'Biologie végétale et écologie végétale.',
    kind: 'position',
  },
]

export const researchAreas: ResearchArea[] = [
  {
    id: 'ecophysiology',
    number: '01',
    title: 'Écophysiologie végétale sous contraintes abiotiques',
    description:
      "Comment les plantes résistent à la sécheresse, à la salinité et aux métaux traces : accumulation de cires cuticulaires et économie d'eau chez le caroubier, osmorégulation et photochimie du PSII chez le maïs salin, accumulation de proline et défense antioxydante chez Moringa oleifera. Le travail combine du matériel de terrain et des expérimentations contrôlées, et relie les caractères physiologiques à des marqueurs biochimiques.",
    keywords: ['Sécheresse', 'Salinité', 'Cires cuticulaires', 'Photosystème II', 'Proline', 'Ajustement osmotique'],
  },
  {
    id: 'coastal',
    number: '02',
    title: 'Dépérissement des forêts littorales et pollution atmosphérique',
    description:
      "Le dépérissement d'Acacia cyanophylla et d'Eucalyptus gomphocephala le long du littoral tunisien, causé par les embruns marins pollués et les tensioactifs anioniques. Recherche sur l'altération de la surface foliaire, les perturbations hydrauliques et l'usage des plantes supérieures comme bio-indicateurs de l'ozone troposphérique.",
    keywords: ['Embruns marins', 'Tensioactifs (LAS)', 'Bio-indication de l\'ozone', 'Dépérissement forestier', 'Cires foliaires'],
  },
  {
    id: 'aromatic',
    number: '03',
    title: 'Plantes aromatiques et médicinales',
    description:
      "Caractérisation phytochimique des huiles essentielles et des extraits polyphénoliques — géranium, citronnelle, sauge, citron, menthe pouliot, Ephedra alata — et évaluation de leurs activités antioxydantes, anti-inflammatoires, insecticides et inhibitrices d'enzymes, en tenant compte de la période de récolte et du lieu de culture.",
    keywords: ['Huiles essentielles', 'Polyphénols', 'Activité antioxydante', 'Anti-inflammatoire', 'Biopesticides'],
  },
  {
    id: 'biotechnology',
    number: '04',
    title: 'Biotechnologies environnementales et valorisation des déchets',
    description:
      "Compostage, lombricompostage et réutilisation agricole des eaux usées traitées et des boues de stations d'épuration. De l'irrigation des oliviers par les effluents de l'industrie laitière à la valorisation des boues de la station d'épuration de Mahdia, l'objectif est un retour mesurable et sûr de la matière organique au sol.",
    keywords: ['Compostage', 'Lombricompostage', 'Réutilisation des eaux usées', 'Boues de STEP', 'Économie circulaire'],
  },
  {
    id: 'food',
    number: '05',
    title: 'Qualité, sécurité et formulation des aliments',
    description:
      "Évaluation physico-chimique et organoleptique des huiles d'olive tunisiennes, résidus de pesticides, aliments fonctionnels à base de caroube et de glands de chêne, et formulation d'un détergent-désinfectant alimentaire écologique à partir d'huiles essentielles biologiques certifiées. Deux formulations brevetées sont issues de cet axe.",
    keywords: ['Huile d\'olive', 'Sécurité alimentaire', 'Résidus de pesticides', 'Aliments fonctionnels', 'Formulation verte'],
  },
]

export const publications: Publication[] = pubsEn.map((pub) => ({
  ...pub,
  note:
    pub.note === 'In progress'
      ? 'En cours'
      : pub.note
        ? 'Référence DOI incomplète dans le CV source.'
        : pub.note,
}))

export const projects: ResearchProject[] = [
  {
    title: 'Dépérissement forestier et embruns marins pollués sur le littoral tunisien',
    period: '1997 – 2001',
    role: 'Chercheur principal',
    partners: 'INRGREF · Programme National Mobilisateur (PNM) P97 BIRD 20, SERST',
    objective:
      "Caractériser le comportement des arbres forestiers sous contraintes environnementales et pollution locale par les aérosols marins, et identifier le rôle des tensioactifs anioniques dans le dépérissement littoral.",
    outcome:
      "Rapport final (2001, 64 p.) et note technique pour l'IRESA ; base de la thèse de doctorat et de cinq articles de revue.",
  },
  {
    title: "Utilisation des eaux saumâtres en irrigation",
    period: '1995 – 1996',
    role: 'Chercheur contractuel',
    partners: 'Programme National Mobilisateur (PNM) · CRGR',
    objective:
      'Évaluer les mécanismes de résistance au sel du melon (Cucumis melo) et de la tomate (Lycopersicon esculentum) sous irrigation saumâtre.',
  },
  {
    title: 'Tensioactifs et dépérissement de la végétation littorale — coopération Tunisie / Italie',
    period: '2005 – 2007',
    role: "Coordinateur scientifique pour l'ISBM",
    partners:
      'CNR Florence (Pr. Elena Paoletti) · Programme tuniso-italien de coopération culturelle, scientifique et technique',
    objective:
      'Étudier la participation des substances tensioactives au dépérissement de la végétation des zones littorales tunisiennes.',
  },
  {
    title: "Valorisation des eaux usées traitées de l'industrie laitière pour l'irrigation des oliviers",
    period: '2016',
    role: 'Co-auteur et participant au projet',
    partners: 'ISSAT-Mahdia · Université de Monastir',
    objective:
      "Caractériser les effluents laitiers industriels, tester leur effet phytotoxique sur les céréales et évaluer leur réutilisation pour l'irrigation des oliviers.",
    outcome: 'Brevet INNORPI TN2016/0519 et deux publications scientifiques.',
  },
  {
    title: 'Collaboration tripartite sur les bioressources végétales',
    period: '2013 – 2018',
    role: 'Interlocuteur institutionnel',
    partners: 'ISBM · Faculté de Pharmacie de Monastir · INRGREF',
    objective:
      'Recherche et encadrement conjoints sur la caractérisation et la valorisation des bioressources végétales tunisiennes.',
  },
  {
    title: 'Agriculture biologique et valorisation des bioressources',
    period: '2015 – 2018',
    role: 'Interlocuteur institutionnel',
    partners: 'ISBM · Centre Technique de l\'Agriculture Biologique (CTAB)',
    objective:
      'Recherche collaborative sur la production biologique, les extraits végétaux et la qualité des aliments.',
  },
  {
    title: "Pépinière pour l'agriculture biologique et la valorisation des déchets à Mahdia",
    period: '2022 – 2025',
    role: 'Interlocuteur institutionnel',
    partners: "ISSAT-Mahdia · Centre Technique de l'Agriculture Biologique (CTAB)",
    objective:
      "Activités conjointes sur les pratiques de l'agriculture biologique et la valorisation des déchets organiques.",
  },
  {
    title: 'Valorisation de la Sebkha Ben Ghayadha et de ses ressources végétales',
    period: '2024 – 2027',
    role: 'Interlocuteur institutionnel',
    partners: "ISSAT-Mahdia · SEASBG (Société d'Étude et d'Aménagement de Sebkha Ben Ghayadha)",
    objective: 'Coopération scientifique et technique sur une zone humide littorale et ses ressources naturelles.',
  },
  {
    title: 'Transition écologique et tri des biodéchets — lombricompostage',
    period: '2024 – 2026',
    role: 'Coordinateur académique',
    partners: 'Loire-Atlantique (France) · ISSAT-Mahdia · Municipalité de Mahdia · Association 3M (ASCIM)',
    objective:
      "Sensibiliser au tri des biodéchets et développer le lombricompostage avec les partenaires locaux, y compris un jardin scolaire pilote.",
  },
  {
    title: "Valorisation des boues de la station d'épuration de Mahdia en compost",
    period: '2025 – 2027',
    role: 'Interlocuteur institutionnel',
    partners: 'ISSAT-Mahdia (ASCIM) · ANPR · ONAS Mahdia · Municipalité de Mahdia',
    objective:
      'Optimiser le compostage des boues de station d\'épuration et évaluer la maturité et la phytotoxicité du produit final.',
  },
  {
    title: 'Coopération scientifique et culturelle avec le laboratoire de linguistique de Sousse',
    period: '2024 – 2027',
    role: 'Interlocuteur institutionnel',
    partners:
      'ASCIM-ISSAT Mahdia · Laboratoire de Didactique de la Linguistique, Faculté des Lettres et des Sciences Humaines de Sousse',
    objective: 'Travaux transversaux sur le discours scientifique et l\'enseignement des sciences.',
  },
]

export const teachingGroups: TeachingGroup[] = [
  {
    institution: 'ISSAT-Mahdia & ISEAHM',
    period: '2015 – 2025',
    courses: [
      'Biologie végétale 1 et 2 — 1re année, licence de biotechnologie',
      'Physiologie végétale 1 et 2 — 2e année, licence de biotechnologie',
      'Écophysiologie végétale sous contrainte environnementale — master, bio-analyses et contrôle qualité',
      'Écologie et environnement — 1re année, licence de biotechnologie',
      "Sécurité et protection de l'environnement — 3e année, licence agroalimentaire",
      'Dépollution et réhabilitation des sols — master, gestion et valorisation des déchets',
      'Valorisation organique des déchets — master GTVD et ECOSEV',
      'Traitement biologique des eaux usées · Épuration des effluents · Technologies de traitement des eaux industrielles',
      'Typologie des déchets · Gestion intégrée des zones côtières · Qualité de l\'eau et écotoxicologie',
      'Biotechnologie végétale · Ressources agro-fonctionnelles · Agriculture biologique',
      "Culture entrepreneuriale · Activités pratiques · Bioéthique et biosécurité · SME ISO 14001",
    ],
  },
  {
    institution: "Faculté d'Éducation d'Al-Rustaq (Sultanat d'Oman)",
    period: '2004 – 2010',
    courses: [
      'Introduction à la botanique · Fondements de la botanique · Morphologie et anatomie végétales',
      'Classification des plantes 1 et 2 · Biologie cellulaire · Biologie générale · Génétique',
      'Physiologie végétale · Écologie et biodiversité · Alimentation et nutrition',
      'Enseignement pratique supervisé (spécialité sciences)',
    ],
  },
  {
    institution: 'Institut Supérieur de Biotechnologie de Monastir (ISBM)',
    period: '2010 – 2015',
    courses: [
      'Écologie végétale — 2e année, licence de sciences de la vie',
      'Physiologie végétale 1 et 2 — 2e année, licence de biotechnologie appliquée',
    ],
  },
  {
    institution: 'Faculté des Sciences de Monastir & ISBM',
    period: '1998 – 2004',
    courses: [
      'Biologie générale · Biologie végétale — 1re année, biotechnologie et master biomédical',
      'Physiologie végétale — 2e année, sciences biologiques',
      "Biologie de l'environnement — 3e année, sciences biologiques",
      'Physiologie des plantes alimentaires, aquatiques ou médicinales — 2e année, master de biotechnologie',
    ],
  },
  {
    institution: 'Faculté des Sciences de Sfax',
    period: '1995 – 1997',
    courses: ['Botanique — 2e année, maîtrise en sciences naturelles', 'Écologie végétale — 3e année, maîtrise en sciences naturelles'],
  },
]

export const teachingStats = [
  { value: '2 521 h', label: 'Cours magistraux' },
  { value: '4 246 h', label: 'Travaux pratiques' },
  { value: '471 h', label: 'Travaux dirigés' },
  { value: '41', label: 'Matières enseignées' },
]

export const supervision = [
  { value: '02', label: 'Thèses de doctorat co-encadrées' },
  { value: '25', label: 'Mémoires de master encadrés' },
  { value: "40", label: "Projets de fin d'études d'ingénieur" },
  { value: '06', label: "Projets d'entrepreneuriat (SEE)" },
  { value: '190', label: "Jurys d'examen" },
  { value: '60', label: 'Excursions scientifiques organisées' },
]

export const doctoralSupervision = [
  {
    name: 'Hajlaoui Hichem',
    year: '2010',
    title:
      "Recherche des modalités d'adaptation du maïs (Zea mays L.) au stress salin. Analyse écophysiologique, biochimique et nutritionnelle",
    detail: 'Doctorat en sciences biologiques et biotechnologiques, ISBM, Université de Monastir, 188 p.',
  },
  {
    name: 'Bellamine Jihene',
    year: '2021',
    title:
      "Composition phytochimique et activités anti-oxydante et anti-cancéreuse de différents extraits des feuilles d'Ephedra alata",
    detail: 'Doctorat en sciences biologiques, FST, Université de Tunis El Manar. Soutenance le 14 février 2026.',
  },
]

// Same list as in cv.ts: the dissertation titles are French in the CV.
export { masterSupervision } from './cv'

// Poster titles and research stays keep the wording of the curriculum vitae.
export { posters, researchStays } from './cv'
export { entrepreneurship } from './cv'

export const leadership: LeadershipItem[] = [
  {
    title: "Chef du département des Sciences de l'environnement et de la nutrition",
    period: '2024 – 2027',
    detail: 'Directeur élu du département S.E.N., ISSAT-Mahdia.',
  },
  {
    title: 'Directeur du Centre 4C de carrières et de certification des compétences',
    period: '2022 – 2026',
    detail: "Développement de carrière, certification et services d'entrepreneuriat étudiant.",
  },
  {
    title:
      "Auditeur principal et metteur en œuvre de l'ISO 21001:2018 (système de management des organismes de formation)",
    period: '2025',
    detail: "Également auditeur tiers pour la certification ISO 21001 à l'ENISo (octobre 2026).",
  },
  {
    title: 'Directeur du Bureau Qualité',
    period: '2020 – 2023',
    detail: "Assurance qualité à l'échelle de l'institut ; certifié ISO 22000.",
  },
  {
    title: "Chef du projet de réhabilitation des parcours de formation (CQPAH)",
    period: '2026 – 2030',
    detail:
      "Conception et accréditation de programmes, Direction Générale de la Rénovation Universitaire (DGRU).",
  },
  {
    title: 'Coordinateur du master professionnel en écotoxicologie et suivi environnemental (ECOSEV)',
    period: '2021 – 2024',
    detail: 'Conception des programmes, encadrement des mémoires et jurys d\'examen.',
  },
  {
    title: "Membre du Conseil scientifique, ISSAT-Mahdia",
    period: '2020 – 2027',
    detail:
      'Collège B. Également membre du conseil de discipline (2020–2023) et de la commission qualité (2024–2026).',
  },
  {
    title: "Représentant académique de l'entrepreneuriat étudiant (PEEMo)",
    period: '2023 – 2026',
    detail: "Représentant de l'ISSAT-Mahdia au pôle d'entrepreneuriat étudiant de l'Université de Monastir.",
  },
  {
    title: "Président de jurys d'examen",
    period: '2021 – 2026',
    detail:
      '1re et 2e année du master ECOSEV, 2e année GTVD et 3e année de la licence de biotechnologie.',
  },
  {
    title: 'Membre des commissions de master',
    period: '2016 – 2021',
    detail:
      'Gestion et Valorisation des Déchets (GTVD), Technologie Alimentaire, Bio-analyses et Qualité des Produits Paramédicaux.',
  },
  {
    title: 'Membre des jurys de recrutement et de sélection',
    period: '2020 – 2025',
    detail:
      "Assistants contractuels en sciences biologiques, coordinateurs de projets, jurys d'entrepreneuriat étudiant et défis d'innovation.",
  },
  {
    title: "Pilote et co-pilote assurance qualité des processus (GVU, PED)",
    period: "2025 – aujourd'hui",
    detail: "Système de management ISO 21001, ISSAT-Mahdia.",
  },
]

export const oralCommunications: Talk[] = talksEn.map((talk) => ({
  ...talk,
  place: talk.place.replace('Tunisia', 'Tunisie'),
}))

// Section du CV « Organisation des visites & excursions scientifiques (60) » :
// 45 entrées qui décrivent 60 visites et excursions, dans l'ordre du CV.
export const scientificVisits: ScientificVisit[] = [
  {
    year: 2026,
    role: 'organisation',
    title: "Visite de la STEP de l'ONAS de Mahdia",
    place: 'ONAS, Mahdia',
    detail: "Masters GTVD et TA · 29 étudiants · avec Dr Samia Layouni · 4 décembre 2026",
  },
  {
    year: 2026,
    role: 'organisation',
    title: "Visite du laboratoire de bioprocédés de l'environnement du Centre de Biotechnologie de Sfax",
    place: 'CBS, Sfax',
    detail: "Masters GTVD et ECOSEV · 13 étudiants · Pr Med Chamkha et Dr Ines Dahmen · 25 novembre 2026",
  },
  {
    year: 2026,
    role: 'organisation',
    title: 'Visite de la société ValoFish',
    place: 'Sidi El Hani',
    detail: 'Masters GTVD et ECOSEV · 16 étudiants · avec Dr Ines Dahmen · 24 novembre 2026',
  },
  {
    year: 2026,
    role: 'organisation',
    title: 'Visite de la société textile MAHDCO',
    place: 'Mahdia',
    detail: '2e année Licence BT · 21 étudiants · CEO Adnene Hamza · 21 novembre 2026',
  },
  {
    year: 2026,
    role: 'organisation',
    title: "Visite de la station ONAS de Mahdia pour les experts canadiens",
    place: 'ONAS, Mahdia',
    detail: 'Projet CiCan · Miriam Alonso et Joannie Perron · 20 octobre 2026',
  },
  {
    year: 2026,
    role: 'organisation',
    title: "Visite de la station ONAS de Mahdia pour les experts canadiens",
    place: 'ONAS, Mahdia',
    detail: 'Projet CiCAN · Myriam Alonso et Yannick Cabassu · 12 juin 2026',
  },
  {
    year: 2026,
    role: 'organisation',
    title: 'Visite du Centre de Biotechnologie de Borj Cedria (CBBC)',
    place: 'Borj Cedria',
    detail: "1re année Master Pro. TA · 23 étudiantes · 21 avril 2026",
  },
  {
    year: 2026,
    role: 'organisation',
    title: "Visite du Centre Technique de l'Agriculture Biologique (CTAB)",
    place: 'Chott Meriem',
    detail: "1re année Master Pro. TA · 23 étudiantes · 21 avril 2026",
  },
  {
    year: 2026,
    role: 'organisation',
    title: 'Visite sur terrain à Oued Hamdoun',
    place: 'Oued Hamdoun, Sousse',
    detail: '1re année Master Pro. GTVD · 11 étudiants · avec Dr Sameh ElKribi · 7 avril 2026',
  },
  {
    year: 2026,
    role: 'organisation',
    title: "Visite scientifique de l'hôtel des insectes et du laboratoire de culture in vitro",
    place: 'CRRHAB, Chott Meriem',
    detail:
      '2e année Licence Biotechnologie · 14 étudiantes · Dr Ikbal Chaieb et Dr Chokri Bayoudh · 31 mars 2026',
  },
  {
    year: 2025,
    role: 'organisation',
    title: 'Visite de la société Draxlmaier',
    place: 'El Jem',
    detail: 'Étudiants Licence et Master · 13 étudiants · OIT Mahdia · 28 novembre 2025',
  },
  {
    year: 2025,
    role: 'organisation',
    title: 'Visite des laboratoires du CERTE (Centre de Recherche en Technologie des eaux)',
    place: 'Borj Cedria',
    detail: "1re année Master Pro. TA · 29 étudiantes · avec Dr Imen Khouni · 12 novembre 2025",
  },
  {
    year: 2025,
    role: 'participation',
    title: 'Visite de la société CLM (Vitalait) : chaînes de production du lait UHT et STEP',
    place: 'Mahdia',
    detail: 'Avec les experts canadiens · Foued Landolsi, projet CICan · 16 octobre 2025',
  },
  {
    year: 2024,
    role: 'organisation',
    title: "Visite de la nouvelle station ONAS de Mahdia",
    place: 'ONAS, Mahdia',
    detail: '2e année Master ECOSEV · 6 étudiantes · 18 décembre 2024',
  },
  {
    year: 2024,
    role: 'organisation',
    title: 'Visite de la Société de Fibres Polyester du Centre (SFPC)',
    place: 'Oued Gharraf, Mahdia',
    detail:
      '1re année GTVD et ECOSEV · 19 étudiantes · Dr Samia Layouni et Dr Rania El Ayeb · 25 novembre 2024',
  },
  {
    year: 2024,
    role: 'organisation',
    title: "Visite de la Foire Internationale de Sousse de l'Agriculture et de l'Industrie Agroalimentaire (AGROMED 2024)",
    place: 'Sousse',
    detail: '1re et 2e année Master Technologie Alimentaire · 30 étudiants · 16 novembre 2024',
  },
  {
    year: 2024,
    role: 'organisation',
    title: 'Visite scientifique à une parcelle biologique et à une parcelle biodynamique',
    place: 'Chorbane',
    detail: '1re année Master TA · 10 étudiants · Youssef Azabou, CRDA Mahdia · 20 avril 2024',
  },
  {
    year: 2024,
    role: 'organisation',
    title:
      "Visite scientifique des parcelles d'agriculture biologique, des serres vitrées et des laboratoires de culture in vitro et de phytopathologie",
    place: 'CRRHAB, Chott Meriem',
    detail: '2e année Licence Biotechnologie · 27 étudiants · 17 avril 2024',
  },
  {
    year: 2024,
    role: 'organisation',
    title:
      'Visite scientifique de la STEP de la Centrale Laitière de Mahdia (traitement biologique des eaux usées)',
    place: 'Vitalait, Mahdia',
    detail: '1re année Master ECOSEV · 6 étudiants · 2 avril 2024',
  },
  {
    year: 2023,
    role: 'organisation',
    title: "Visite de la nouvelle station ONAS de Mahdia",
    place: 'ONAS, Mahdia',
    detail: '2e année Master ECOSEV · 14 étudiantes · 9 décembre 2023',
  },
  {
    year: 2023,
    count: 2,
    role: 'organisation',
    title: 'Visites sur terrain au Lac Ben Ghayadha',
    place: 'Mahdia',
    detail:
      '2e année Master ECOSEV · 13 étudiantes · avec Dr Rym Zakhama-Sraieb et le bureau SERAH · 23 et 29 novembre 2023',
  },
  {
    year: 2023,
    role: 'organisation',
    title: "Visite sur terrain à l'unité pilote de compostage de la municipalité de Mahdia",
    place: 'Mahdia',
    detail: '2e année Master ECOSEV · 14 étudiantes · 9 octobre 2023',
  },
  {
    year: 2023,
    role: 'organisation',
    title: 'Visite scientifique de la société Bio-Algues Tunisie',
    place: 'El Alia, Ksour Essef',
    detail: '3e année Licence Biotechnologie, PFA · 2 étudiantes · Dr Youssef Krichen · 25 avril 2023',
  },
  {
    year: 2023,
    role: 'organisation',
    title: 'Visite scientifique de la STEP de Vitalait (traitement biologique des eaux usées)',
    place: 'Vitalait, Mahdia',
    detail: '1re année Master ECOSEV · 14 étudiants · 18 avril 2023',
  },
  {
    year: 2023,
    count: 2,
    role: 'organisation',
    title: 'Visites scientifiques sur l’agriculture biologique au CTAB et au laboratoire central d’analyses (LCAE)',
    place: 'Chott Meriem et Sousse',
    detail: '1re année Master ECOSEV · 14 étudiants · 13 avril 2023',
  },
  {
    year: 2023,
    role: 'organisation',
    title: 'Visite scientifique de la société textile SITEX (traitement biologique des eaux usées)',
    place: 'Ksar Helal',
    detail: '1re année Master ECOSEV · 14 étudiants · 11 avril 2023',
  },
  {
    year: 2023,
    role: 'organisation',
    title: "Visite scientifique de la station d'osmose inverse GOUNAT",
    place: 'Sidi Alouane',
    detail: '3e année Licence Sciences des matériaux · 2 étudiantes · 6 avril 2023',
  },
  {
    year: 2022,
    role: 'organisation',
    title:
      "Visite scientifique du Centre International des Technologies de l'Environnement de Tunis (CITET)",
    place: 'Tunis',
    detail:
      '2e année Master GTVD et ECOSEV · 17 étudiants · valorisation organique des déchets · 27 octobre 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: 'Visite scientifique de la société Zouila',
    place: 'Mahdia',
    detail:
      '1re année Master GTVD et ECOSEV · 21 étudiants · avec Pr Wacef Ben Salem · 26 avril 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: 'Visite scientifique à une huilerie biologique et à une parcelle biodynamique',
    place: 'Chorbane',
    detail:
      '1re année Master TA · 13 étudiants · CRDA Mahdia et CTAB Chott Meriem · 19 avril 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: 'Visite scientifique de la société Bio-Algues Tunisie',
    place: 'El Alia, Ksour Essef',
    detail:
      '1re année Master TA · 17 étudiants · Dr Youssef Krichene et Dr Sonia Aroui · 12 avril 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: "Visite scientifique de la STEP de l'ONAS à Rejiche",
    place: 'Rejiche, Mahdia',
    detail: '1re année Master GTVD · 12 étudiants · avec Dr Khaled Hamdene · 4 avril 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title:
      'Visite des structures d’appui à l’entrepreneuriat (API, centres d’affaires, pépinière d’entreprises)',
    place: 'Mahdia',
    detail: '3e année Licence Biotechnologie et Master · 20 étudiants · 31 mars 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: 'Visite scientifique des laboratoires de culture in vitro et de phytopathologie',
    place: 'CRRHAB, Chott Meriem',
    detail: '2e année Licence Biotechnologie · 23 étudiants · 2 mars 2022',
  },
  {
    year: 2022,
    role: 'organisation',
    title: 'Visite scientifique des parcelles de cultures maraîchères et d’arboriculture BIO du CTAB',
    place: 'Chott Meriem',
    detail: '1re année Master Technologies Alimentaires · 14 étudiants · 1er mars 2022',
  },
  {
    year: 2021,
    role: 'organisation',
    title:
      "Visite scientifique du laboratoire d'analyses d'eau et du sol du CRDA (valorisation organique)",
    place: 'CRDA, Mahdia',
    detail: '2e année Master GTVD · 16 étudiants · 19 novembre 2021',
  },
  {
    year: 2021,
    role: 'organisation',
    title: "Visite scientifique de l'unité de compostage du CTAB (valorisation organique)",
    place: 'CTAB, Chott Meriem',
    detail: '2e année Master GTVD et ECOSEV · 30 étudiants · 17 novembre 2021',
  },
  {
    year: 2019,
    count: 2,
    role: 'organisation',
    title: "Excursions scientifiques d'écologie et d'environnement au Parc National Djebel Zaghouan",
    place: 'Djebel Zaghouan',
    detail: '1re année Licence Appliquée en Biotechnologie · 45 étudiants · avec M. Rjiba Fethi · 20 et 28 avril 2019',
  },
  {
    year: 2019,
    role: 'organisation',
    title: 'Visite scientifique du CITET (technologies de traitement des effluents industriels)',
    place: 'Tunis',
    detail: '1re année Master GTVD · 24 étudiants · 4 mars 2019',
  },
  {
    year: 2021,
    count: 4,
    role: 'organisation',
    title: 'Visites scientifiques de la STEP de Vitalait (épuration des effluents)',
    place: 'Vitalait, Mahdia',
    detail:
      'Masters BACQP2 et TA, 45 étudiants, 21 et 28 novembre 2018 ; Master GTVD, 24 étudiants, 20 février 2019 ; Master ECOSEV, 11 étudiants, 20 avril 2021',
  },
  {
    year: 2018,
    role: 'participation',
    title: 'Excursion scientifique de botanique au Parc National Djebel Zaghouan',
    place: 'Djebel Zaghouan',
    detail:
      '2e année Licence Fondamentale en Sciences du Vivant · 82 étudiants · avec Pr Skhiri Fethia · 21 avril 2018 · ISBM',
  },
  {
    year: 2018,
    count: 4,
    role: 'organisation',
    title: "Excursions scientifiques d'écologie et de biologie végétale au Parc National d'Ichkeul",
    place: 'Ichkeul, Bizerte',
    detail:
      '1re année Licence Appliquée en Biotechnologie · 55 étudiants · avec M. Fethi Rjiba · 16 avril et 6 mai 2016 ; 29 avril 2017 ; 12 mai 2018',
  },
  {
    year: 2014,
    role: 'participation',
    title: 'Excursion scientifique de botanique à la forêt de Aïn Draham',
    place: 'Tabarka',
    detail:
      '3e année Licence Fondamentale en Sciences du Vivant · 110 étudiants · avec Pr Skhiri Fethia · 20 avril 2014 · ISBM',
  },
  {
    year: 2013,
    role: 'participation',
    title: 'Excursion scientifique de botanique au Parc National de Bouhedma',
    place: 'Sidi Bouzid',
    detail:
      '2e année Licence Fondamentale en Sciences du Vivant · 110 étudiants · avec Pr Skhiri Fethia · 7 avril 2013 · ISBM',
  },
  {
    year: 2014,
    count: 7,
    role: 'organisation',
    title: "Excursions scientifiques d'écologie végétale au Parc National d'Ichkeul",
    place: 'Ichkeul, Bizerte',
    detail:
      '2e année Licence Fondamentale en Sciences du Vivant · 110 étudiants · avec Pr Skhiri Fethia et M. Doggui Mahmoud · 27 novembre et 4 décembre 2011 ; 25 novembre et 2 décembre 2012 ; 6 avril, 30 novembre et 7 décembre 2014 · ISBM-ANPE',
  },
]

export const academicActivities = [
  { value: '173', label: 'Congrès, séminaires et événements suivis' },
  { value: '67', label: 'Congrès et formations organisés' },
  { value: '77', label: 'Formations continues suivies' },
  { value: '09', label: 'Stages professionnels' },
  { value: '60', label: 'Excursions scientifiques organisées' },
  { value: '190', label: "Jurys d'examen" },
]

export const memberships = [
  'Laboratoire de recherche BIOLIVAL (LR14ES06), Institut Supérieur de Biotechnologie de Monastir — membre depuis 2018',
  "Unité de recherche APAE (UR17ES32), ISSAT-Mahdia — membre, 2017–2018",
  'Laboratoire de recherche GBVB (LR11ES41), ISBM — membre, 2011–2014',
  "Laboratoire d'écophysiologie végétale, INRGREF — membre, 1993–2000",
  "ASCIM, Association Scientifique et Culturelle de l'ISSAT-Mahdia — président, 2020–2026",
  "Club des Sciences et Technologies de l'Environnement, ISSAT-Mahdia — président, 2018–2026",
  "Missions stratégiques de l'Université de Monastir (développement durable, UM Circular Days) — membre, 2024–2027",
  "Fédération Générale de l'Enseignement Supérieur et de la Recherche Scientifique (FGESRS-UGTT) — secrétaire général de la section ISSAT-ISEAH Mahdia depuis 2025",
]

export const awards = [
  {
    year: '2019',
    title: 'Meilleur poster',
    detail:
      "2e Journée scientifique « Pour une meilleure exploitation des bienfaits des plantes aromatiques et médicinales », Institut Supérieur de Biotechnologie de Monastir, 29 novembre.",
  },
  {
    year: '1994',
    title: 'Troisième prix du Secrétaire d\'État à la Recherche scientifique et à la Technologie',
    detail:
      "Poster « Résistance à la sécheresse chez le caroubier, caractérisation des cires cuticulaires foliaires », VIIe Congrès des biologistes arabes, SSNT, Sousse.",
  },
  {
    year: '1991 – 1992',
    title: 'Prix du deuxième de promotion (SN4)',
    detail: 'Faculté des Sciences de Sfax, Université de Sfax.',
  },
  {
    year: '1988 – 1989',
    title: "Premier prix du Secrétaire d'État à l'Éducation et à l'Enseignement supérieur",
    detail: 'Décerné par le Pr. Sadok Chaabane, première année de sciences naturelles, Université de Sfax.',
  },
  {
    year: '2024',
    title: "Distinction de l'Association des Fans de la Chebba (AFC)",
    detail:
      "Remise le 8 août 2024 pour la participation active aux congrès scientifiques internationaux de l'association en 2012, 2013 et 2014.",
  },
]

export const competencies = [
  'Quantification des cires cuticulaires et analyse de la surface foliaire par angle de contact',
  'Conductance stomatique par porométrie · taux de photosynthèse (LI-COR)',
  'Potentiel hydrique foliaire par chambre à pression de Scholander',
  'Dosage des pigments photosynthétiques · activité antioxydante des molécules bioactives',
  'Bio-indication de l\'ozone troposphérique avec les tabacs Bel B et Bel W3',
  'Procédés de compostage et de lombricompostage',
  'Statistiques : Excel, Statistica 8.0, SPSS 18.0 · suite MS Office',
]

export const peerReview = [
  'Food Science & Nutrition — décembre 2020',
  'Euro-Mediterranean Journal for Environmental Integration — novembre 2024',
  'Euro-Mediterranean Journal for Environmental Integration — juillet 2026',
]

// Photo paths only. No captions: the owner asked for the images alone.
// Same list as in cv.ts: the paths already carry the base path.
export { gallery } from './cv'

export const navLinks = [
  { href: '#about', label: 'À propos' },
  { href: '#profile', label: 'Profil' },
  { href: '#research', label: 'Recherche' },
  { href: '#publications', label: 'Publications' },
  { href: '#projects', label: 'Projets' },
  { href: '#teaching', label: 'Enseignement' },
  { href: '#leadership', label: 'Direction' },
  { href: '#activities', label: 'Activités' },
  { href: '#contact', label: 'Contact' },
]
