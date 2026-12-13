/**
 * Single source of truth for the website.
 * Every fact below comes from the attached CV (New CV27.docx).
 * Update this file to update the site. Do not add facts that the CV does not document.
 */
import { asset } from '../lib/asset'

// Long CV lists (events, training, juries, taught subjects) live in their own module.
export * from './archive'

export const profile = {
  name: "Naceur El Ayeb",
  nameAr: "ناصر بن مصطفى العايب",
  title: "Assistant Professor",
  titleFull: "Maître-assistant, Biological Sciences — Plant Ecophysiology",
  role: "Head of Department, Environmental Sciences and Nutrition",
  roleShort: "Head of Department",
  department: "Department of Environmental Sciences and Nutrition (S.E.N.)",
  institution: "Higher Institute of Applied Sciences and Technology of Mahdia (ISSAT-Mahdia)",
  university: "University of Monastir, Tunisia",
  email: "Naceur.ayeb@issatmh.u-monastir.tn",
  phone: "+216 73 687 190",
  fax: "+216 73 687 510",
  address: "ISSAT-Mahdia, Rejiche — 5121 Mahdia, Tunisia",
  orcid: "0000-0001-9869-2065",
  orcidUrl: "https://orcid.org/0000-0001-9869-2065",
  researchGateUrl: "https://www.researchgate.net/profile/Naceur-El-Ayeb",
  researchGateScore: "ResearchGate score 14.30 · 20 articles · 661 citations · H-index 07",
  cvFile: asset("/cv/naceur-el-ayeb-cv.pdf"),
  yearsExperience: 31,
  intro:
    "I am an assistant professor of biological sciences at the University of Monastir, where I lead the Department of Environmental Sciences and Nutrition at ISSAT-Mahdia. For more than thirty years my research has followed one question: how plants respond to a hostile environment — drought, salinity, polluted sea spray and trace metals — and how that knowledge can protect coastal ecosystems and improve food quality.",
  introShort:
    "Plant ecophysiologist working at the meeting point of environmental stress, coastal ecosystem health and food science.",
}

export const stats = [
  { value: "31", label: "Years in higher education", note: "1992 – present" },
  { value: "22", label: "Scientific publications", note: "Total impact factor 39.9" },
  { value: "07", label: "H-index", note: "ResearchGate, 661 citations" },
  { value: "02", label: "PhD theses co-supervised", note: "25 Master's · 40 final projects" },
]

export const about = {
  paragraphs: [
    "Naceur El Ayeb is an assistant professor of biological sciences (plant ecophysiology) and head of the Department of Environmental Sciences and Nutrition at the Higher Institute of Applied Sciences and Technology of Mahdia, University of Monastir. His academic training took place at the University of Sfax, the University of Tunis II and the University of Tunis El Manar, where he completed a doctorate in biological sciences in 2001 on the decline of Tunisian coastal forests under polluted sea spray.",
    "His scientific work began in the forest ecophysiology laboratory of INRGREF, within national mobilising research programmes on brackish water use, salt resistance in crops and the behaviour of forest trees under environmental stress. It continued through the plant ecophysiology laboratory, the laboratory of Genetics, Biodiversity and Valorisation of Bioresources (GBVB), the research unit on Analyses and Processes Applied to the Environment (APAE), and today the Bioresources: Integrative Biology and Valorisation laboratory (BIOLIVAL, LR14ES06).",
    "Teaching has taken him across four universities. He taught botany and plant ecology at the Faculty of Sciences of Sfax, plant physiology and environmental biology at the Faculty of Sciences of Monastir and the Higher Institute of Biotechnology of Monastir, and — during six years of technical cooperation — plant morphology, genetics and plant physiology at the Faculty of Education of Al-Rustaq in the Sultanate of Oman. Since 2015 he has taught plant biology, ecophysiology under environmental stress, soil depollution, waste valorisation and environmental management at ISSAT-Mahdia.",
    "Alongside research and teaching, he carries institutional responsibility: elected director of the Department of Environmental Sciences and Nutrition (2024–2027), former director of the 4C Career and Skills Certification Centre (2022–2026), director of the Quality Office (2020–2023), lead auditor and implementer of ISO 21001:2018, and coordinator of the professional Master's programme in Ecotoxicology and Environmental Monitoring. He also coordinates the institute's scientific and cultural association (ASCIM) and its environmental science club, and takes an active part in regional projects on composting, vermicomposting and the circular economy in Mahdia.",
  ],
  facts: [
    { label: "Position", value: "Assistant Professor (Maître-assistant), Biological Sciences" },
    { label: "Speciality", value: "Plant ecophysiology" },
    { label: "Department", value: "Environmental Sciences and Nutrition (S.E.N.)" },
    { label: "Institution", value: "ISSAT-Mahdia, University of Monastir" },
    { label: "Research unit", value: "BIOLIVAL (LR14ES06), ISBM" },
    { label: "Languages", value: "Arabic (native), French (excellent), English (B1+)" },
  ],
}

export type TimelineItem = {
  period: string
  title: string
  organisation: string
  detail?: string
  kind: "degree" | "position"
}

export const timeline: TimelineItem[] = [
  {
    period: "1995 – 2001",
    title: "Doctorate in Biological Sciences",
    organisation: "University of Tunis El Manar, Faculty of Sciences of Tunis",
    detail:
      "Thesis: “Dépérissement forestier au littoral tunisien par les embruns marins pollués” (137 p.). Supervisor: Pr. B. Henchi. Laboratory of Forest Ecophysiology and Reforestation, INRGREF. Defended 15 May 2001. Mention: Très Honorable.",
    kind: "degree",
  },
  {
    period: "1993 – 1995",
    title: "Diploma of Advanced Studies (DEA), Plant Physiology",
    organisation: "University of Tunis II, Faculty of Sciences of Tunis",
    detail:
      "Thesis: “Résistance à la sécheresse chez le caroubier (Ceratonia siliqua L.): caractérisation des cires cuticulaires foliaires” (87 p.). Supervisor: Pr. B. Henchi, INRGREF. Defended 15 April 1995. Mention: Bien.",
    kind: "degree",
  },
  {
    period: "1991 – 1992",
    title: "Maîtrise in Natural Sciences",
    organisation: "University of Sfax, Faculty of Sciences of Sfax",
    detail: "Mention: Assez-Bien.",
    kind: "degree",
  },
  {
    period: "1988 – 1990",
    title: "University Diploma of Scientific Studies (D.U.E.S.)",
    organisation: "University of Sfax, Faculty of Sciences of Sfax",
    detail: "Mention: Assez-Bien.",
    kind: "degree",
  },
  {
    period: "1988",
    title: "Baccalauréat, Mathematics and Sciences",
    organisation: "Lycée Secondaire Mixte Ksour Essef, Tunisia",
    kind: "degree",
  },
]

export const positions: TimelineItem[] = [
  {
    period: "2024 – 2027",
    title: "Director (Head) of Department, Environmental Sciences and Nutrition",
    organisation: "ISSAT-Mahdia, University of Monastir",
    detail: "Elected head of the S.E.N. department.",
    kind: "position",
  },
  {
    period: "2022 – 2026",
    title: "Director, 4C Centre for Careers and Skills Certification",
    organisation: "ISSAT-Mahdia",
    kind: "position",
  },
  {
    period: "2021 – 2024",
    title: "Coordinator, Professional Master's in Ecotoxicology and Environmental Monitoring (ECOSEV)",
    organisation: "ISSAT-Mahdia",
    kind: "position",
  },
  {
    period: "2015 – present",
    title: "Assistant Professor (Maître-assistant)",
    organisation: "ISSAT-Mahdia, University of Monastir",
    detail: "Transferred on 8 July 2015.",
    kind: "position",
  },
  {
    period: "2004 – 2010",
    title: "Assistant Professor, detached to technical cooperation",
    organisation: "Faculty of Education, Al-Rustaq — Ministry of Higher Education, Sultanate of Oman",
    detail: "Detachment through the Tunisian Agency for Technical Cooperation (ATCT).",
    kind: "position",
  },
  {
    period: "2002 – 2015",
    title: "Assistant Professor (Maître-assistant)",
    organisation: "Higher Institute of Biotechnology of Monastir (ISBM), University of Monastir",
    detail: "Appointed 8 July 2002; tenured 8 July 2003; reintegrated 1 September 2010 after the Oman mission.",
    kind: "position",
  },
  {
    period: "1998 – 2001",
    title: "Assistant, Higher Education",
    organisation: "Faculty of Sciences of Monastir, then ISBM",
    detail: "Recruited 30 September 1998 (biology, plant physiology and ecophysiology); transferred to ISBM 30 September 2001.",
    kind: "position",
  },
  {
    period: "1995 – 1997",
    title: "Temporary Assistant, Higher Education",
    organisation: "Faculty of Sciences of Sfax",
    detail: "Plant biology and plant ecology.",
    kind: "position",
  },
]

export type ResearchStay = { year: string; period: string; title: string; place: string }

// Research stays and internships, from the CV section « Stages (09) ».
export const researchStays: ResearchStay[] = [
  {
    year: "2019",
    period: "1 week",
    title:
      "Initiation aux techniques de micro-propagation par organogenèse sur le figuier (Ficus carica) et le poirier (Pyrus communis)",
    place: "Centre Régional des Recherches en Horticulture et Agriculture Biologique (CRRHAB), Chott Meriem — Dr Chokri Bayoudh",
  },
  {
    year: "2018",
    period: "2 weeks",
    title: "Croissance de la microalgue spiruline et optimisation de l'extraction de la lutéine",
    place: "Ferme aquacole Bio-algues Tunisie, El Alia, Ksour Essef — Dr Youssef Krichen",
  },
  {
    year: "2012",
    period: "1 month",
    title:
      "Mise au point d'une culture en hydro-aéroponie de quelques variétés de bananier en condition de stress salin",
    place: "UMR Amélioration génétique et adaptation des plantes, CIRAD, Montpellier (France) — Dr Frédéric Bakry",
  },
  {
    year: "2003",
    period: "7 months · post-doc",
    title:
      "Mise au point et validation d'un bioindicateur végétal, le tabac Bel W3, pour la détection de la pollution par l'ozone en zones rurales ou forestières",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — Pr J.P. Garrec · AUF grant",
  },
  {
    year: "2002",
    period: "2 weeks · post-doc",
    title: "Utilisation des plantes sentinelles pour la détection et la quantification de la pollution de l'air",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — Pr J.P. Garrec",
  },
  {
    year: "1999",
    period: "1.5 months · doctorate",
    title:
      "Observation au MEB des jeunes feuilles dépérissantes d'Acacia cyanophylla et d'Eucalyptus gomphocephala aspergées par des embruns salins pollués ; quantification des cires cuticulaires et dosage des tensioactifs anioniques",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — J.P. Garrec",
  },
  {
    year: "1997",
    period: "2 weeks · doctorate",
    title:
      "Dosage titrimétrique et potentiométrique des détergents anioniques à l'aide d'une électrode spécifique",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — J.P. Garrec",
  },
  {
    year: "1996",
    period: "1 month · doctorate",
    title: "Mise au point d'une méthode chimique de dosage des tensioactifs anioniques en solution aqueuse",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — J.P. Garrec",
  },
  {
    year: "1993",
    period: "2 months · DEA",
    title:
      "Caractérisation des cires cuticulaires des feuilles d'arbres forestiers (Ceratonia siliqua L., Picea abies, Prunus laurocerasus)",
    place: "Laboratoire Pollution atmosphérique, INRA, Nancy (France) — J.P. Garrec",
  },
]

export type ResearchArea = {
  id: string
  number: string
  title: string
  description: string
  keywords: string[]
}

export const researchAreas: ResearchArea[] = [
  {
    id: "ecophysiology",
    number: "01",
    title: "Plant ecophysiology under abiotic stress",
    description:
      "How plants endure drought, salinity and trace metals: cuticular wax accumulation and water economy in carob, osmoregulation and PSII photochemistry in salt-stressed maize, proline accumulation and antioxidant defence in Moringa oleifera. The work combines field material with controlled stress experiments and links physiological traits to biochemical markers.",
    keywords: ["Drought", "Salinity", "Cuticular waxes", "Photosystem II", "Proline", "Osmotic adjustment"],
  },
  {
    id: "coastal",
    number: "02",
    title: "Coastal forest decline and air pollution",
    description:
      "The decline of Acacia cyanophylla and Eucalyptus gomphocephala along the Tunisian coast, caused by polluted sea spray and anionic surfactants. Research on leaf-surface alteration, hydraulic disturbance and the use of higher plants as bio-indicators of tropospheric ozone.",
    keywords: ["Sea spray", "Surfactants (LAS)", "Ozone bio-indication", "Forest dieback", "Leaf waxes"],
  },
  {
    id: "aromatic",
    number: "03",
    title: "Aromatic and medicinal plants",
    description:
      "Phytochemical characterisation of essential oils and phenolic extracts — geranium, lemongrass, sage, lemon, pennyroyal mint, Ephedra alata — and the evaluation of their antioxidant, anti-inflammatory, insecticidal and enzyme-inhibiting activities, with attention to harvest period and cultivation site.",
    keywords: ["Essential oils", "Polyphenols", "Antioxidant activity", "Anti-inflammatory", "Biopesticides"],
  },
  {
    id: "biotechnology",
    number: "04",
    title: "Environmental biotechnology and waste valorisation",
    description:
      "Composting, vermicomposting and the agricultural reuse of treated wastewater and sewage sludge. From dairy-industry effluent irrigation of olive trees to the valorisation of Mahdia's wastewater treatment sludge, the aim is a measurable, safe return of organic matter to the soil.",
    keywords: ["Composting", "Vermicomposting", "Wastewater reuse", "Sewage sludge", "Circular economy"],
  },
  {
    id: "food",
    number: "05",
    title: "Food quality, safety and formulation",
    description:
      "Physicochemical and organoleptic assessment of Tunisian olive oils, pesticide residues, functional foods based on carob and oak acorns, and the formulation of an ecological food detergent-disinfectant from certified organic essential oils. Two patented formulations resulted from this line of work.",
    keywords: ["Olive oil", "Food safety", "Pesticide residues", "Functional foods", "Green formulation"],
  },
]

export type PublicationType = "journal" | "patent" | "forthcoming"

export type Publication = {
  id: number
  year: number
  title: string
  authors: string
  venue: string
  details?: string
  doi?: string
  impactFactor?: string
  quartile?: string
  type: PublicationType
  note?: string
}

export const publications: Publication[] = [
  {
    id: 1,
    year: 1996,
    title:
      "Accumulation des cires cuticulaires foliaires, stratégie d'économie d'eau du caroubier (Ceratonia siliqua) face à une contrainte hydrique",
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    venue: "Annales de l'Institut National des Recherches en Génie Rural, Eaux et Forêts (INRGREF)",
    details: "N° spécial, 33–41",
    type: "journal",
  },
  {
    id: 2,
    year: 1998,
    title: "De quoi notre forêt côtière est-elle malade ?",
    authors: "N. El Ayeb",
    venue: "Science Plus, Secrétariat d'État à la Recherche Scientifique et Technique (SERST)",
    details: "(12), p. 29",
    type: "journal",
  },
  {
    id: 3,
    year: 2001,
    title: "Effets des embruns marins pollués sur les arbres forestiers au littoral du Cap Bon",
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    venue: "Bulletin de l'Institut National des Sciences et Technologies de la Mer (INSTM)",
    details: "N° spécial (6), 90–93",
    type: "journal",
  },
  {
    id: 4,
    year: 2001,
    title:
      "Il problema degli aerosol marini inquinati in Francia e Tunisia. Danni alla vegetazione costiera ed inquinamento da tensioattivi",
    authors: "J.P. Garrec, N. El Ayeb",
    venue: "Linea Ecologica",
    details: "33 (1), 51–55",
    type: "journal",
  },
  {
    id: 5,
    year: 2004,
    title:
      "Dépérissement forestier le long du littoral tunisien sous l'effet des embruns marins pollués (Forest dieback along the Tunisian coast under the influence of polluted sea spray)",
    authors: "N. El Ayeb, M. Ksontini, B. Henchi, J.P. Garrec",
    venue: "Revue Forestière Française",
    details: "56 (3), 213–218",
    type: "journal",
  },
  {
    id: 6,
    year: 2004,
    title:
      "Effets des embruns marins pollués sur les feuilles d'Acacia cyanophylla Lindl. et d'Eucalyptus gomphocephala Dc. du littoral tunisien",
    authors: "N. El Ayeb, B. Henchi, J.P. Garrec, M.N. Rejeb",
    venue: "Annals of Forest Science",
    details: "61 (3), 283–291",
    impactFactor: "3.775",
    type: "journal",
  },
  {
    id: 7,
    year: 2009,
    title:
      "Effects of salt stress on photosynthesis, PS II photochemistry and thermal energy dissipation in leaves of two corn (Zea mays L.) varieties",
    authors: "H. Hajlaoui, N. El Ayeb, M. Denden",
    venue: "Photosynthetica",
    details: "47 (4), 517–527",
    impactFactor: "2.482",
    type: "journal",
  },
  {
    id: 8,
    year: 2009,
    title:
      "Changes in fatty acids composition, hydrogen peroxide generation and lipid peroxidation of salt-stressed corn (Zea mays L.) roots",
    authors: "H. Hajlaoui, M. Denden, N. El Ayeb",
    venue: "Acta Physiologiae Plantarum",
    details: "31 (4), 787–796",
    impactFactor: "2.736",
    type: "journal",
  },
  {
    id: 9,
    year: 2009,
    title:
      "Differential responses of two maize (Zea mays L.) varieties to salt stress: changes on polyphenols composition of foliage and oxidative damages",
    authors: "H. Hajlaoui, M. Denden, N. El Ayeb",
    venue: "Industrial Crops and Products",
    details: "30 (1), 144–151",
    impactFactor: "6.449",
    type: "journal",
  },
  {
    id: 10,
    year: 2010,
    title:
      "Differential effects of salt stress on osmotic adjustment and solutes allocation on the basis of root and leaf tissue senescence of two silage maize (Zea mays L.) varieties",
    authors: "H. Hajlaoui, N. El Ayeb, J.P. Garrec, M. Denden",
    venue: "Industrial Crops and Products",
    details: "31 (1), 122–130",
    impactFactor: "6.449",
    type: "journal",
  },
  {
    id: 11,
    year: 2016,
    title:
      "Characterization of industrial dairy wastewater and contribution to reuse in cereals culture: study of phytotoxic effect",
    authors: "O. Sioud, A. Beltifa, N. Ayeb, H.B. Mansour",
    venue: "Austin Journal of Environmental Toxicology",
    details: "2 (2), 1013",
    impactFactor: "1.9",
    type: "journal",
  },
  {
    id: 12,
    year: 2016,
    title:
      "تثمين المياه المعالجة بمحطات مصانع الحليب ومشتقاته في ري أشجار الزيتون بمحافظة المهدية (تونس)",
    authors: "ناصر العايب، هشام الحجلاوي، أحلام الجزيري، مرح الحجري، هاشمي شهب، دلندة بوجناح، بليغ المشري، هادي بن منصور",
    venue: "نشرية منظمة المجتمع العلمي العربي (Arab Scientific Community Organization — ARSCO)",
    details: "4 p.",
    type: "journal",
  },
  {
    id: 13,
    year: 2016,
    title:
      "Une valorisation innovante et approuvée des eaux usées traitées issues d'industries laitières dans l'irrigation des oliviers (Olea europaea) « cv Chemleli »",
    authors: "A. Jaziri, M. El Hajri, N. El Ayeb, B. Mechri, H. Chhab, D. Boujnah, O. Sioud, H. Ben Mansour",
    venue: "Patent — INNORPI, Tunisia",
    details: "TN2016/0519",
    type: "patent",
  },
  {
    id: 14,
    year: 2019,
    title:
      "α-Amylase and α-glucosidase inhibitor effects and pancreatic response to diabetes mellitus on Wistar rats of Ephedra alata areal part decoction with immunohistochemical analyses",
    authors:
      "J. Ben Lamine, M.A. Boujbiha, S. Dahane, A. Ben Cherifa, A. Khlifi, H. Chahdoura, M.T. Yakoubi, S. Ferchichi, O. Ahrazem, N. El Ayeb, L. Achour",
    venue: "Environmental Science and Pollution Research",
    details: "pp. 1–16",
    impactFactor: "4.306",
    quartile: "Q1",
    type: "journal",
  },
  {
    id: 15,
    year: 2019,
    title:
      "Une valorisation innovante et approuvée de trois huiles essentielles biologiques par intégration dans la formulation d'un détergent-désinfectant alimentaire écologique « Safe Natural Cleaner »",
    authors: "O. Smiri, I. Ben Attia, S. Souguir, N. El Ayeb",
    venue: "Patent — INNORPI, Tunisia",
    details: "TN/P/2019/41 · Bulletin de l'INNORPI N° 47, p. 20",
    type: "patent",
  },
  {
    id: 16,
    year: 2021,
    title:
      "Phytochemical study and evaluation of the biological activities of essential oils from aromatic plants (Citrus limon, Salvia officinalis and Cymbopogon citratus): formulation of food detergent-desinfectant",
    authors: "N. Ayeb, O. Smiri, R. Elayeb, I. Chaieb, I. Ben Atia, S. Souguir, S. Achour",
    venue: "International Journal of Scientific & Engineering Research",
    details: "12, ISSN 2229-5518",
    impactFactor: "1.4",
    type: "journal",
  },
  {
    id: 17,
    year: 2021,
    title:
      "Development of a new product with a high added value: biscuit with carob beans and/or with oak acorns coffees",
    authors: "N. El Ayeb, S. Sana, K. Boubaker, A. Sami",
    venue: "Food Science & Nutrition Technology",
    details: "6 (1), 1–17",
    impactFactor: "1.822",
    quartile: "Q4",
    type: "journal",
    note: "DOI reference incomplete in the source CV.",
  },
  {
    id: 18,
    year: 2024,
    title:
      "Morpho-physiological characteristics of the rose-scented geranium cultivated in two different regions in Chebba: impact on essential oil composition, phenolic content and antioxidant potency",
    authors: "I. Lahmar, N. Mosbahi, K. Belghith, L. Yotova, N. El Ayeb",
    venue: "Euro-Mediterranean Journal for Environmental Integration",
    details: "April 2024",
    doi: "https://doi.org/10.1007/s41207-024-00496-1",
    impactFactor: "2.2",
    quartile: "Q3",
    type: "journal",
  },
  {
    id: 19,
    year: 2025,
    title:
      "Adaptive responses of Moringa oleifera to hydric and saline stress and associated changes in bioaccumulated proline",
    authors: "N. El Ayeb, I. Lahmar, H. Bahri, L. Achour",
    venue: "Journal of Oasis Agriculture and Sustainable Development",
    details: "Vol. 7, N° 04",
    doi: "https://doi.org/10.56027/JOASD.282025",
    type: "journal",
  },
  {
    id: 20,
    year: 2025,
    title:
      "Mineral and biochemical analysis, polyphenol content and antioxidant potential of Moringa oleifera leaves collected from two different Tunisian regions",
    authors: "N. Ayeb, I. Lahmar, H. Bahri, L. Achour",
    venue: "Euro-Mediterranean Journal for Environmental Integration",
    doi: "https://doi.org/10.1007/s41207-024-00688-9",
    impactFactor: "2",
    quartile: "Q3",
    type: "journal",
  },
  {
    id: 21,
    year: 2025,
    title:
      "Influence of harvesting period on essential oil: composition, bioactivity of Cymbopogon citratus (DC.) Stapf and insecticidal activity against Tribolium castaneum (Herbst, 1797) in stored product",
    authors: "I. Lahmar, N. Ayeb",
    venue: "Euro-Mediterranean Journal for Environmental Integration",
    impactFactor: "2",
    quartile: "Q3",
    type: "journal",
  },
  {
    id: 22,
    year: 2026,
    title:
      "From chemical characterization to biological efficacy: an integrated comparative assessment of the antioxidant and anti-inflammatory potential of Tunisian pennyroyal mint extracts",
    authors: "N. El Ayeb, I. Lahmar, A. Ljema, L. Achour",
    venue: "Euro-Mediterranean Journal for Environmental Integration",
    doi: "https://doi.org/10.1007/s41207-026-01283-w",
    impactFactor: "2.4",
    quartile: "Q3",
    type: "journal",
  },
  {
    id: 23,
    year: 2026,
    title:
      "Amendment in response to the environmental impact and salinity stress of the Tunisian Geranium essential oil",
    authors: "I. Lahmar, N. Ayeb",
    venue: "Chemistry Africa",
    impactFactor: "2.2",
    type: "forthcoming",
    note: "In progress",
  },
  {
    id: 24,
    year: 2026,
    title:
      "Physicochemical, organoleptic and quality assessment of Tunisian olive oils: analyzing the variety impact and the pesticide residue",
    authors: "N. Ayeb, I. Lahmar, M. Salem, L. Achour",
    venue: "South African Journal of Botany",
    impactFactor: "2.7",
    type: "forthcoming",
    note: "In progress",
  },
]

export type ResearchProject = {
  title: string
  period: string
  role: string
  partners: string
  objective: string
  outcome?: string
}

export const projects: ResearchProject[] = [
  {
    title: "Forest dieback and polluted sea spray along the Tunisian coast",
    period: "1997 – 2001",
    role: "Principal researcher",
    partners: "INRGREF · National Mobilising Research Programme (PNM) P97 BIRD 20, SERST",
    objective:
      "Characterise the behaviour of forest trees under environmental stress and local pollution by marine aerosols, and identify the role of anionic surfactants in coastal decline.",
    outcome:
      "Final report (2001, 64 p.) and technical note for IRESA; basis of the doctoral thesis and of five journal articles.",
  },
  {
    title: "Use of brackish water in irrigation",
    period: "1995 – 1996",
    role: "Contract researcher",
    partners: "National Mobilising Research Programme (PNM) · CRGR",
    objective:
      "Assess salt resistance mechanisms in melon (Cucumis melo) and tomato (Lycopersicon esculentum) under brackish irrigation.",
  },
  {
    title: "Surfactants in coastal vegetation decline — Tunisia / Italy cooperation",
    period: "2005 – 2007",
    role: "Scientific coordinator for ISBM",
    partners: "CNR Florence (Pr. Elena Paoletti) · Tunisian-Italian programme for cultural, scientific and technical cooperation",
    objective:
      "Study the participation of surfactant substances in the decline of vegetation in Tunisian coastal zones.",
  },
  {
    title: "Valorisation of dairy-industry treated wastewater for olive irrigation",
    period: "2016",
    role: "Co-author and project participant",
    partners: "ISSAT-Mahdia · University of Monastir",
    objective:
      "Characterise industrial dairy effluent, test its phytotoxic effect on cereal crops, and evaluate its reuse for olive irrigation.",
    outcome: "Patent INNORPI TN2016/0519 and two scientific publications.",
  },
  {
    title: "Tripartite collaboration in plant bioresources",
    period: "2013 – 2018",
    role: "Institutional interlocutor",
    partners: "ISBM · Faculty of Pharmacy of Monastir · INRGREF",
    objective:
      "Joint research and supervision in the characterisation and valorisation of Tunisian plant bioresources.",
  },
  {
    title: "Organic agriculture and bioresource valorisation",
    period: "2015 – 2018",
    role: "Institutional interlocutor",
    partners: "ISBM · Technical Centre for Organic Agriculture (CTAB)",
    objective: "Collaborative research on organic production, plant extracts and food quality.",
  },
  {
    title: "Seedbed for organic agriculture and waste valorisation in Mahdia",
    period: "2022 – 2025",
    role: "Institutional interlocutor",
    partners: "ISSAT-Mahdia · Technical Centre for Organic Agriculture (CTAB)",
    objective: "Joint activities on organic farming practices and the valorisation of organic waste.",
  },
  {
    title: "Valorisation of Sebkha Ben Ghayadha and its plant resources",
    period: "2024 – 2027",
    role: "Institutional interlocutor",
    partners: "ISSAT-Mahdia · SEASBG (Société d'Étude et d'Aménagement de Sebkha Ben Ghayadha)",
    objective: "Scientific and technical cooperation on a coastal wetland and its natural resources.",
  },
  {
    title: "Ecological transition and biowaste sorting — vermicomposting",
    period: "2024 – 2026",
    role: "Academic coordinator",
    partners: "Loire-Atlantique (France) · ISSAT-Mahdia · Municipality of Mahdia · Association 3M (ASCIM)",
    objective:
      "Raise awareness of biowaste sorting and develop vermicomposting with local partners, including a pilot school garden.",
  },
  {
    title: "Valorisation of Mahdia wastewater treatment sludge as compost",
    period: "2025 – 2027",
    role: "Institutional interlocutor",
    partners: "ISSAT-Mahdia (ASCIM) · ANPR · ONAS Mahdia · Municipality of Mahdia",
    objective:
      "Optimise the composting of sewage treatment sludge and evaluate the maturity and phytotoxicity of the final product.",
  },
  {
    title: "Scientific and cultural cooperation with the linguistics laboratory of Sousse",
    period: "2024 – 2027",
    role: "Institutional interlocutor",
    partners: "ASCIM-ISSAT Mahdia · Linguistics Didactics Laboratory, Faculty of Letters and Human Sciences of Sousse",
    objective: "Cross-disciplinary work on scientific discourse and the teaching of science.",
  },
]

export type TeachingGroup = {
  institution: string
  period: string
  courses: string[]
}

export const teachingGroups: TeachingGroup[] = [
  {
    institution: "ISSAT-Mahdia & ISEAHM",
    period: "2015 – 2025",
    courses: [
      "Plant Biology 1 and 2 — 1st year, Biotechnology degree",
      "Plant Physiology 1 and 2 — 2nd year, Biotechnology degree",
      "Plant Ecophysiology under Environmental Stress — Master's, Bio-analyses and Quality Control",
      "Ecology and Environment — 1st year, Biotechnology degree",
      "Safety and Protection of the Environment — 3rd year, Agri-food degree",
      "Soil Depollution and Rehabilitation — Master's, Waste Management and Valorisation",
      "Organic Valorisation of Waste — Master's GTVD and ECOSEV",
      "Biological Treatment of Wastewater · Effluent Purification · Industrial Water Treatment Technologies",
      "Waste Typology · Integrated Coastal Zone Management · Water Quality and Ecotoxicology",
      "Plant Biotechnology · Agro-functional Resources · Organic Agriculture",
      "Entrepreneurial Culture · Practical Activities · Bioethics and Biosafety · ISO 14001 EMS",
    ],
  },
  {
    institution: "Faculty of Education, Al-Rustaq (Sultanate of Oman)",
    period: "2004 – 2010",
    courses: [
      "Introduction to Botany · Fundamentals of Botany · Plant Morphology and Anatomy",
      "Plant Classification 1 and 2 · Cell Biology · General Biology · Genetics",
      "Plant Physiology · Ecology and Biodiversity · Food and Nutrition",
      "Supervised practical teaching (science specialisation)",
    ],
  },
  {
    institution: "Higher Institute of Biotechnology of Monastir (ISBM)",
    period: "2010 – 2015",
    courses: [
      "Plant Ecology — 2nd year, Life Sciences degree",
      "Plant Physiology 1 and 2 — 2nd year, Applied Biotechnology degree",
    ],
  },
  {
    institution: "Faculty of Sciences of Monastir & ISBM",
    period: "1998 – 2004",
    courses: [
      "General Biology · Plant Biology — 1st year, Biotechnology and Biomedical Master's",
      "Plant Physiology — 2nd year, Biological Sciences",
      "Environmental Biology — 3rd year, Biological Sciences",
      "Physiology of Food, Aquatic or Medicinal Plants — 2nd year, Biotechnology Master's",
    ],
  },
  {
    institution: "Faculty of Sciences of Sfax",
    period: "1995 – 1997",
    courses: ["Botany — 2nd year, Master's in Natural Sciences", "Plant Ecology — 3rd year, Master's in Natural Sciences"],
  },
]

export const teachingStats = [
  { value: "2 521 h", label: "Lectures given" },
  { value: "4 246 h", label: "Practical work" },
  { value: "471 h", label: "Tutorials" },
  { value: "41", label: "Subjects taught" },
]

export const supervision = [
  { value: "02", label: "PhD theses co-supervised" },
  { value: "25", label: "Master's dissertations supervised" },
  { value: "40", label: "Final-year engineering projects" },
  { value: "06", label: "Entrepreneurship projects (SEE)" },
  { value: "190", label: "Examination juries" },
  { value: "60", label: "Scientific excursions organised" },
]

export const doctoralSupervision = [
  {
    name: "Hajlaoui Hichem",
    year: "2010",
    title:
      "Recherche des modalités d'adaptation du maïs (Zea mays L.) au stress salin. Analyse écophysiologique, biochimique et nutritionnelle",
    detail: "Doctorate in Biological and Biotechnological Sciences, ISBM, University of Monastir, 188 p.",
  },
  {
    name: "Bellamine Jihene",
    year: "2021",
    title:
      "Composition phytochimique et activités anti-oxydante et anti-cancéreuse de différents extraits des feuilles d'Ephedra alata",
    detail: "Doctorate in Biological Sciences, FST, University of Tunis El Manar. Defence 14 February 2026.",
  },
]

export type MasterSupervisionItem = { name: string; year: string; title: string; detail: string }

// All 25 master's-level dissertations listed in the CV: 1 research master,
// 19 professional masters and 5 co-supervised masters. Titles stay as written in the CV.
export const masterSupervision: MasterSupervisionItem[] = [
  {
    name: "Bahri Hanen",
    year: "2018",
    title:
      "Caractérisation phytochimique et minérale d'une espèce forestière nouvellement introduite en Tunisie (Moringa oleifera Lam.). Effet de la salinité et du manque d'eau sur l'accumulation de la proline.",
    detail:
      "Master de recherche en Génétique, Diversité Biologique et Physiologique, parcours Biologie et Physiologie Cellulaire · ISBM, Monastir · 73 p.",
  },
  {
    name: "Amal Kilani, H. Sebei, K. Ben Hassine",
    year: "2014",
    title:
      "Mise en place du système de traçabilité dans une chaîne de valeur oléicole, cas de l'exploitation Habib Sebri Kairouan.",
    detail: "Master professionnel en Contrôle de Qualité des Aliments · ISBM · 65 p.",
  },
  {
    name: "Fekih Fatma",
    year: "2016",
    title:
      "Contribution à la mise en place d'un système de management de la sécurité alimentaire conforme à la norme ISO 22000 au sein de SICAP-Mahdia.",
    detail: "Master professionnel en Technologie Alimentaire · ISSAT-Mahdia · 45 p.",
  },
  {
    name: "Smiri Olfa",
    year: "2018",
    title:
      "Étude phytochimique et évaluation des activités biologiques des huiles essentielles de trois plantes aromatiques (Citrus limon, Salvia officinalis et Cymbopogon citratus) : application dans la formulation d'un détergent-désinfectant alimentaire écologique.",
    detail: "Master professionnel en Contrôle Qualité des Aliments et Hygiène · ISBM, Monastir · 97 p.",
  },
  {
    name: "Ljema Ameni",
    year: "2019",
    title:
      "Contribution à l'étude phytochimique et évaluation des activités biologiques des huiles essentielles et extraits aqueux de deux plantes aromatiques et médicinales de la Tunisie : Origanum majorana L. et Mentha pulegium L.",
    detail: "Master professionnel en Biotechnologie Médicale · ISBS, Sfax · 80 p.",
  },
  {
    name: "Saadaoui Sana",
    year: "2019",
    title:
      "Valorisation des grains de caroube (Ceratonia siliqua L.) et des glands de chêne kermès (Quercus coccifera L.) dans la fabrication d'un café sans caféine : essai d'incorporation dans un biscuit biologique.",
    detail: "Master professionnel en Technologie Alimentaire · ISSAT-Mahdia · 98 p.",
  },
  {
    name: "Salem Manel",
    year: "2021",
    title:
      "Étude de la qualité d'huile d'olive de 3 variétés d'olivier (Olea europaea L.) : chemlali, chetoui et koroneiki issues de différents sites géographiques.",
    detail: "Master professionnel en Technologie Alimentaire · Société Oil Lahmar & ISSAT-Mahdia.",
  },
  {
    name: "Tlili Jawaher",
    year: "2022",
    title:
      "Mycotoxines et champignons mycotoxinogènes dans les grains de sorgho commercialisé en Tunisie.",
    detail:
      "Master professionnel en Bio-analyses et Contrôle Qualité des Produits Paramédicaux · LCAE Sousse & ISSAT-Mahdia · 68 p.",
  },
  {
    name: "Kawther Ouled Bouazizi, Rym Ben Dhieb",
    year: "2022",
    title:
      "Contribution à l'évaluation de l'état de santé de trois sites de la baie de Monastir (Lagune de Monastir, Lamta, Ras Dimes) moyennant une approche multi-marqueurs.",
    detail:
      "Master professionnel en Écotoxicologie et Surveillance Environnementale · ISSAT-Mahdia · 66 p.",
  },
  {
    name: "Monia Amri, Rym Ben Dhieb",
    year: "2023",
    title:
      "Utilisation de l'approche multi-marqueurs pour l'évaluation de l'état de santé de deux sites de la baie de Monastir : indice de réponse intégrée des biomarqueurs (IBR).",
    detail:
      "Master professionnel en Écotoxicologie et Surveillance Environnementale · ISSAT-Mahdia.",
  },
  {
    name: "Omar Jaouad, Rafika Chellouf",
    year: "2023",
    title: "Évaluation écotoxicologique des sédiments moyennant des bio-essais.",
    detail:
      "Master professionnel en Écotoxicologie et Surveillance Environnementale · ISSAT-Mahdia.",
  },
  {
    name: "Sirine Ben Hamouda",
    year: "2023",
    title:
      "Étude d'un système de séchage solaire et valorisation des boues déshydratées de la station d'épuration de la société « Vitalait ».",
    detail:
      "Master professionnel co-construit en Gestion, Traitement et Valorisation des Déchets · ISSAT-Mahdia.",
  },
  {
    name: "Hayfa Khlifi, Mohamed Chawki Ben Abdallah",
    year: "2023",
    title:
      "Renforcement des capacités institutionnelles pour la mise en œuvre d'une économie circulaire respectueuse du climat dans le secteur des déchets solides en Tunisie (GIZ).",
    detail:
      "Master professionnel co-construit en Gestion, Traitement et Valorisation des Déchets · ISSAT-Mahdia.",
  },
  {
    name: "Imen Benzarti, Sami Achour",
    year: "2023",
    title:
      "Essais des traitements des margines d'huiles d'olive en système combiné (électrocoagulation/Fenton).",
    detail:
      "Master professionnel co-construit en Gestion, Traitement et Valorisation des Déchets · ISSAT-Mahdia.",
  },
  {
    name: "Salma Bouabana",
    year: "2024",
    title:
      "Conception d'une unité pilote de séchage des boues et compostage de boue humide et boue sèche de la société Vitalait, Centrale Laitière de Mahdia.",
    detail:
      "Master professionnel en Écotoxicologie et Surveillance Environnementale (ECOSEV) · ISSAT-Mahdia.",
  },
  {
    name: "Ameni Chebil",
    year: "2025",
    title:
      "Valorisation des fientes de volaille en compost : optimisation du procédé par des biomasses méditerranéennes.",
    detail:
      "Master professionnel en Gestion, Traitement et Valorisation des Déchets · ISSAT-Mahdia · 79 p.",
  },
  {
    name: "Briki Sirine, Nebil Ghodbane",
    year: "2026",
    title:
      "Mise à jour des programmes prérequis (PRP) selon l'ISO 22002-100:2025 et l'ISO 22002-1:2025 au sein de l'usine SFBT Mahdia.",
    detail: "Master professionnel en Technologie Alimentaire · ISSAT-Mahdia.",
  },
  {
    name: "Hiba Ben Hassine",
    year: "2026",
    title:
      "Essai d'évaluation de la phytotoxicité des microplastiques « polypropylène et polyéthylène téréphtalate » chez Hordeum vulgare, Lens culinaris et Lactuca sativa : réponses physiologiques et biochimiques au stress oxydatif.",
    detail: "Master professionnel en ECOSEV · ISSAT-Mahdia · 64 p.",
  },
  {
    name: "Asma Saadaoui",
    year: "2026",
    title:
      "Co-compostage des déchets avec résidus de spiruline : effet d'un inoculum fongique sur la maturité et la phytotoxicité du produit final.",
    detail: "Master professionnel en ECOSEV · ISSAT-Mahdia · 59 p.",
  },
  {
    name: "Nouha Dlala",
    year: "2027",
    title:
      "Vermicompostage, unité de la commune de Mahdia, Société d'Études et d'Aménagement du Lac Ben Ghayadha.",
    detail: "Master professionnel en ECOSEV · ISSAT-Mahdia · en cours.",
  },
  {
    name: "Lobna Ben Jazia",
    year: "2003",
    title:
      "Approches physiologiques de la nutrition azotée chez les plantes supérieures. Recherche bibliographique.",
    detail: "Co-encadrement · 1re année Master Biologie et Santé · ISBM · 25 p.",
  },
  {
    name: "Ibn Chabane Chabane",
    year: "2004",
    title: "Les molécules à intérêts biotechnologiques chez les algues. Recherche bibliographique.",
    detail: "Co-encadrement · 1re année Master en Biotechnologie Marine · ISBM · 40 p.",
  },
  {
    name: "Ibn Chabane Chabane",
    year: "2004",
    title:
      "Étude de la croissance de Chlamydomonas reinhardtii en conditions anoxiques via l'utilisation d'un piège à oxygène en vue de la production de l'hydrogène en photobioréacteur.",
    detail: "Co-encadrement · Master en Aquaculture et Biotechnologie Marine · ISBM, Université de Monastir.",
  },
  {
    name: "Leila Horchani, Hichem Hajlaoui",
    year: "2013",
    title:
      "Effet de l'éclaircissage sur la qualité de fruit de quelques variétés de pêcher (Prunus persica) autochtones du centre de la Tunisie.",
    detail: "Co-encadrement · Master en Contrôle et Qualité · ISBM · 88 p.",
  },
  {
    name: "Abir Mabrouk",
    year: "2014",
    title:
      "Étude de l'absorption des métaux lourds par les plantes hyper-accumulatrices. Sujet bibliographique.",
    detail:
      "Co-encadrement · 1re année Master Sciences Biologiques, parcours Physiologie Cellulaire et Moléculaire Végétales · Faculté des Sciences de Bizerte · 15 p.",
  },
]

export type LeadershipItem = { title: string; period: string; detail?: string }

export type EntrepreneurshipItem = { year: string; title: string; students: string; detail: string }

// The six entrepreneurship supervisions (SEE) of the CV.
export const entrepreneurship: EntrepreneurshipItem[] = [
  {
    year: "2023",
    title: "FARINOPAL — SEE Initiateur",
    students: "Jawaher Mansour, Aïcha Haj Mohamed, Meriem Boukeri, Hassiba Chahdoura",
    detail: "Incubator project, ISSAT-Mahdia and University of Monastir (PEEMo).",
  },
  {
    year: "2024",
    title: "PLANTY — adviser",
    students: "Sarah Dhouib, Kabil Mbarki, Sounira Mehri",
    detail: "Advising from April to June, ISIMa and University of Monastir (PEEMo).",
  },
  {
    year: "2024",
    title: "AgriPANDA — adviser",
    students: "Irad Saïdi, Ibtissem Mustapha",
    detail: "Advising from April to June, ISIMa and University of Monastir (PEEMo).",
  },
  {
    year: "2024",
    title: "Biological control of the cochineal on cactus (Opuntia ficus-indica) — prototype",
    students: "Ameni Ferchichi, Elyess Louati, Fady Zarai",
    detail: "Adviser, Enactus-ISIMa.",
  },
  {
    year: "2025",
    title: "BioNova — SEE Innovateur · Biolacta — SEE Initiateur",
    students: "Tassnim Ben Taher, Wiem Chenini",
    detail: "Incubator project, ISSAT-Mahdia and University of Monastir (PEEMo).",
  },
  {
    year: "2025",
    title: "Sidra — cosmetic products from plants, SEE Initiateur",
    students: "Nessrine Ezdini, Omayma Nawar",
    detail: "Incubator project, ISEAHM and University of Monastir (PEEMo).",
  },
]

export const leadership: LeadershipItem[] = [
  {
    title: "Head of the Department of Environmental Sciences and Nutrition",
    period: "2024 – 2027",
    detail: "Elected director of the S.E.N. department, ISSAT-Mahdia.",
  },
  {
    title: "Director of the 4C Centre for Careers and Skills Certification",
    period: "2022 – 2026",
    detail: "Career development, certification and student-entrepreneurship services.",
  },
  {
    title: "Lead auditor and implementer, ISO 21001:2018 (management system for educational organisations)",
    period: "2025",
    detail: "Also third-party auditor for ISO 21001 certification at ENISo (October 2026).",
  },
  {
    title: "Director of the Quality Office",
    period: "2020 – 2023",
    detail: "Quality assurance at institute level; certified ISO 22000.",
  },
  {
    title: "Head of the project for the rehabilitation of degree programmes (CQPAH)",
    period: "2026 – 2030",
    detail: "Programme design and accreditation, Directorate General of University Renovation (DGRU).",
  },
  {
    title: "Coordinator of the Professional Master's in Ecotoxicology and Environmental Monitoring (ECOSEV)",
    period: "2021 – 2024",
    detail: "Programme design, supervision of dissertations and examination boards.",
  },
  {
    title: "Member of the Scientific Council, ISSAT-Mahdia",
    period: "2020 – 2027",
    detail: "College B. Also member of the discipline council (2020–2023) and of the quality commission (2024–2026).",
  },
  {
    title: "Academic representative for student entrepreneurship (PEEMo)",
    period: "2023 – 2026",
    detail: "ISSAT-Mahdia representative at the University of Monastir student entrepreneurship hub.",
  },
  {
    title: "President of examination boards",
    period: "2021 – 2026",
    detail: "First and second year Master's ECOSEV, second year GTVD and third year Biotechnology degree.",
  },
  {
    title: "Member of Master's programme commissions",
    period: "2016 – 2021",
    detail: "Waste Management and Valorisation (GTVD), Food Technology, Bio-analyses and Paramedical Product Quality.",
  },
  {
    title: "Member of recruitment and selection juries",
    period: "2020 – 2025",
    detail: "Contractual assistants in biological sciences, project coordinators, student-entrepreneur juries and innovation challenges.",
  },
  {
    title: "Quality assurance pilot and co-pilot of processes (GVU, PED)",
    period: "2025 – present",
    detail: "ISO 21001 management system, ISSAT-Mahdia.",
  },
]

export type Talk = {
  title: string
  event: string
  place: string
  year: number
  language?: string
  authors?: string
}

export const oralCommunications: Talk[] = [
  {
    year: 1995,
    title:
      "Accumulation des cires cuticulaires foliaires, stratégie d'économie d'eau du caroubier face à une contrainte hydrique",
    event: "IIe Journées Scientifiques du CRGR, « Économie de l'eau en agriculture »",
    place: "Hammamet, Tunisia",
  },
  {
    year: 2000,
    title:
      "Comportement des arbres forestiers sous l'effet de stress environnementaux : pollution locale par les embruns marins",
    event: "Atelier d'évaluation des résultats des projets nationaux mobilisateurs (P97 BIRD 20), IRESA",
    place: "Tunis, Tunisia",
  },
  {
    year: 2000,
    language: "ar",
    title: "الإستنساخ بين العلم والدين",
    event: "Public lecture, Maison de la Culture de Sidi Alouane",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2001,
    language: "ar",
    title: "العلوم البيئية: الواقع والآفاق",
    event: "Public lecture, Maison de la Culture de Sidi Alouane",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2001,
    title:
      "Dépérissement forestier au littoral du Cap Bon par les embruns marins pollués : implication d'un tensioactif anionique (LAS)",
    event: "XIIe Journées Nationales des Sciences Biologiques, ATSB",
    place: "Hammamet, Tunisia",
  },
  {
    year: 2001,
    title:
      "Effets d'une pollution naturelle et induite par les aérosols riches en tensioactifs anioniques sur la structure des cires foliaires",
    event: "IIIe Colloque « Sciences et Environnement », SSNT",
    place: "Bizerte, Tunisia",
  },
  {
    year: 2004,
    title: "Détection de l'ozone troposphérique au moyen de bio-indicateurs végétaux",
    event: "XIVe Journées Nationales de Biologie, SSNT",
    place: "Gammarth, Tunisia",
  },
  {
    year: 2006,
    language: "ar",
    title: "تأثير رذاذ البحر الملوث على أوراق أشجار الطلح والكافور بالشريط الساحلي للوطن القبلي التونسي",
    event: "Workshop on sciences and mathematics curricula, Ministry of Education",
    place: "Muscat, Oman",
  },
  {
    year: 2007,
    language: "ar",
    title: "تأثير مياه البحر الملوث في الأشجار الغابية بساحل الوطن القبلي التونسي",
    event: "Seminar on environmental pollution, Faculty of Education of Ibri",
    place: "Ibri, Oman",
  },
  {
    year: 2007,
    title: "Réversibilité d'action du sel et de la lumière sur le rendement quantique maximal du PSII chez le maïs",
    event: "International seminar on water resources for sustainable agriculture",
    place: "Hammamet, Tunisia",
  },
  {
    year: 2016,
    title: "Osmoregulation and osmoprotection in the leaf cells of three potato cultivars: relevance of electromagnetic treatment",
    event: "International Biotechnology Days (JIB)",
    place: "Sousse, Tunisia",
  },
  {
    year: 2019,
    title: "Évaluation de l'effet de l'irrigation avec l'eau salée électro-magnétisée sur la production de la pomme de terre",
    event: "International Conference on Sustainable Natural Resources Management (Sdingref)",
    place: "Hammamet, Tunisia",
  },
  {
    year: 2022,
    title: "Gestion et traitement des déchets verts par unité de compostage intelligente",
    event: "Closing workshop of WP03, CLIMA project",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2023,
    language: "ar",
    title: "نحو جعل المهدية قطب تكنولوجي في الصناعات الغذائية",
    event: "Information seminar on the engineer's role in sustainable development, Order of Tunisian Engineers",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2024,
    title: "Les initiatives de l'ASCIM pour une gestion durable des déchets organiques",
    event: "Hackathon on household waste, Monastir Living Lab",
    place: "Monastir, Tunisia",
  },
  {
    year: 2024,
    title: "Pollution plastique : enjeux, impacts et solutions pour un avenir durable",
    event: "Association Selekta, RDV Nature",
    place: "Selekta, Tunisia",
  },
  {
    year: 2025,
    title: "Biotechnologies bleue, verte et blanche : leviers pour l'économie circulaire",
    event: "Mahdia Blue and Green project, ILO and 4C ISSAT-Mahdia",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2026,
    title: "Des boues de STEP au compost : comment optimiser la valorisation ?",
    event: "11th International Scientific Conference on the Valorization of Bio-resources (BIOLIVAL)",
    place: "Monastir, Tunisia",
  },
]

// All 25 posters of the CV section « Communications affichées (25) ».
export const posters: Talk[] = [
  {
    year: 1994,
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    title:
      "Résistance à la sécheresse chez le caroubier : caractérisation des cires cuticulaires foliaires",
    event:
      "VIIe Congrès des biologistes arabes « La biodiversité et l'environnement », SSNT — 3e prix du Secrétaire d'État à la Recherche scientifique et à la Technologie",
    place: "Sousse, Tunisia",
  },
  {
    year: 1996,
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    title: "Dépérissement des arbres sur le littoral tunisien au Cap Bon",
    event: "IXe Journées nationales de biologie « Biotechnologie et développement », SSNT",
    place: "Monastir, Tunisia",
  },
  {
    year: 1998,
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    title:
      "Dépérissement d'Acacia cyanophylla et d'Eucalyptus gomphocephala sous l'effet des embruns marins sur les côtes du Cap Bon. Symptômes macroscopiques et mise en évidence de perturbations hydriques dans les feuilles",
    event: "Ve Journées nationales sur les acquis de la recherche agricole en Tunisie, IRESA",
    place: "Nabeul, Tunisia",
  },
  {
    year: 1999,
    authors: "N. El Ayeb",
    title: "Pollution atmosphérique de la végétation littorale par les embruns marins au Cap Bon",
    event: "IIe Colloque « Sciences et environnement », SSNT",
    place: "Bizerte, Tunisia",
  },
  {
    year: 2001,
    authors: "N. El Ayeb, B. Henchi, M.N. Rejeb",
    title: "Effets des embruns marins pollués sur les arbres forestiers au littoral du Cap Bon",
    event: "IVe Congrès maghrébin des sciences de la mer « Aquaculture, pollution et environnement », INSTM et ATSMer",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2008,
    authors: "Hajlaoui H., El Ayeb N., Denden M.",
    title:
      "Action de l'association lumière-salinité sur la variation morpho-anatomique et fonctionnelle des stomates et de la cuticule chez le maïs (Zea mays L.) fourrager",
    event: "15es Journées scientifiques de l'IRESA",
    place: "Nabeul, Tunisia",
  },
  {
    year: 2008,
    authors: "Hajlaoui H., Denden M., El Ayeb N.",
    title:
      "Effet du NaCl sur la répartition spatiale des carbohydrates et la régulation de la relation source-puits entre les différents organes végétatifs du maïs (Zea mays L.) fourrager",
    event: "15es Journées scientifiques de l'IRESA",
    place: "Nabeul, Tunisia",
  },
  {
    year: 2012,
    authors: "N. El Ayeb, J.P. Garrec",
    title: "Détection de l'ozone troposphérique au moyen de bioindicateurs végétaux",
    event: "Ires Journées scientifiques de l'environnement (JSE 2012), Association des Fans de la Chebba",
    place: "Chebba, Tunisia",
  },
  {
    year: 2015,
    authors: "Ben Lamine J., El Ayeb N., Chahdoura H., Adouni K., Jellad A., Achour L.",
    title:
      "Activité antioxydante et composition phytochimique de l'infusion des différents organes d'une espèce de la famille des Ephedraceae",
    event: "2es Journées scientifiques de l'ISBM",
    place: "Monastir, Tunisia",
  },
  {
    year: 2015,
    authors: "Ben Lamine J., El Ayeb N., Chahdoura H., Adouni K., Jellad A., Achour L.",
    title:
      "Composition phytochimique et pouvoir antioxydant de l'extrait éthanolique des différents organes d'une espèce de la famille des Ephedraceae",
    event: "6es Journées scientifiques internationales sur la valorisation des bioressources (BIOLIVAL 2015)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2016,
    authors:
      "Ben Lamine J., El Ayeb N., Chahdoura H., Adouni K., Thouri A., Zouaoui O., Ben Cherifa A., Maatallah M., Jellad A., Achour L.",
    title:
      "Composition phytochimique et pouvoir antioxydant de différents extraits de la tige d'une espèce de la famille des Ephedraceae",
    event: "7es Journées scientifiques internationales sur la valorisation des bioressources (BIOLIVAL 2016)",
    place: "Sousse, Tunisia",
  },
  {
    year: 2016,
    authors:
      "Ben Lamine J., Jellad A., Ben Cherifa A., Dahan S., Chahdoura H., Thouri A., Adouni K., Zouaoui O., Maatallah M., El Ayeb N., Achour L.",
    title: "Phytochemical composition and hematological effect of Ephedra alata decoction in alloxan-induced diabetic rats",
    event: "2nd Congress Food",
    place: "Antalya, Turkey",
  },
  {
    year: 2016,
    authors:
      "Ben Lamine J., Chahdoura H., El Ayeb N., Jelled A., Adouni K., Tahouri A., Zouaoui O., Ben Cherifa A., Maatallah M., Achour L.",
    title: "Phytochemical composition and antioxidant activity of different extracts of aerial parts of Ephedra alata from Tunisia",
    event: "Toxicology Letters",
    place: "Volume 258 — journal article (DOI 10.1016/j.toxlet.2016.06.2042)",
  },
  {
    year: 2017,
    authors: "Ben Lamine J., Dahane S., Boujbiha M.A., Chahdoura H., Ben Cherifa A., Zouaoui O., El Ayeb N., Achour L.",
    title:
      "Composition phytochimique et activité anti-diabétique du décocté de la partie aérienne d'Ephedra alata chez des rats Wistar",
    event: "8es Journées scientifiques internationales sur la valorisation des bioressources (BIOLIVAL 2017)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2018,
    authors:
      "Ben Lamine J., Ben Cherifa A., Khlifi A., Chahdoura H., Snoussi M., El Ayeb N., Achour L.",
    title: "Antimicrobial effect of extracts from Ephedra against bacterial strains causing food poisoning diseases",
    event: "9es Journées scientifiques internationales sur la valorisation des bioressources (BIOLIVAL 2018)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2018,
    authors: "Yahyaoui Souha, El Ayeb N.",
    title:
      "Étude des activités biologiques de la plante aromatique Allium roseum L. et essai de son incorporation dans le pain",
    event: "9es Journées scientifiques internationales sur la valorisation des bioressources (BIOLIVAL 2018)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2018,
    authors: "Smiri Olfa, Ben Attia I., Ayeb I., Chaieb I., El Ayeb N.",
    title:
      "Étude phytochimique et évaluation des activités biologiques des huiles essentielles de plantes aromatiques (Citrus limon, Salvia officinalis et Cymbopogon citratus) : application dans la synthèse d'un détergent-désinfectant alimentaire écologique",
    event: "1st Scientific Day « For a better exploitation of the benefits of aromatic and medicinal plants », ISBM",
    place: "Monastir, Tunisia",
  },
  {
    year: 2018,
    authors: "Smiri Olfa, Ben Attia I., Ayeb I., Souguir S., Chaieb I., El Ayeb N.",
    title:
      "Étude phytochimique et évaluation des activités biologiques des huiles essentielles de plantes aromatiques (Citrus limon, Salvia officinalis et Cymbopogon citratus) : application dans la formulation d'un détergent-désinfectant alimentaire écologique",
    event: "2nd International Conference on Bioanalysis (ISSAT 2018)",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2019,
    authors: "Smiri Olfa, Ben Attia Imed, Souguir Slaheddine, El Ayeb Naceur",
    title:
      "Une valorisation innovante et approuvée de trois huiles essentielles biologiques par intégration dans la formulation d'un détergent-désinfectant alimentaire écologique « Safe Natural Cleaner »",
    event: "Salon des jeunes innovateurs et inventeurs, Foire internationale de Sousse",
    place: "Sousse, Tunisia",
  },
  {
    year: 2019,
    authors: "Ljema Ameni, Ayeb Imed, Achour Lotfi, El Ayeb Naceur",
    title:
      "Étude phytochimique et évaluation des activités biologiques des parties aériennes de deux plantes aromatiques tunisiennes : la marjolaine et la menthe pouliot",
    event: "The 2nd Scientific Day « For a better exploitation of the benefits of aromatic and medicinal plants », ISBM",
    place: "Monastir, Tunisia",
  },
  {
    year: 2019,
    authors: "Methenni Sabrine, Ajmi Emna, El Ayeb Naceur",
    title:
      "Extraction d'un colorant naturel à partir des fruits de cactus en poire rouge (Opuntia stricta) et essai de son incorporation dans certains produits alimentaires",
    event:
      "The 2nd Scientific Day « For a better exploitation of the benefits of aromatic and medicinal plants », ISBM — Best Poster Prize",
    place: "Monastir, Tunisia",
  },
  {
    year: 2021,
    authors: "El Ayeb Naceur, Channa Yasmine, Ben Lamine Thouraya, Krichen Youssef",
    title:
      "Essai de valorisation des déchets liquides d'une station de dessalement (Gounat – Sidi Alouane) dans une culture de spiruline",
    event: "1re Journée scientifique sur la gestion innovante des déchets au service du développement local (GIDSL)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2022,
    authors: "El Ayeb Naceur, Channa Yasmine, Ben Lamine Thouraya, Krichen Youssef",
    title:
      "Essai de valorisation des déchets liquides d'une station de dessalement (Gounat – Sidi Alouane) dans une culture de spiruline",
    event: "Table ronde « L'université au service de la région », Association Mahdia Tawassol",
    place: "Mahdia, Tunisia",
  },
  {
    year: 2026,
    authors:
      "Ayeb Naceur, Salem Manel, Smiri Olfa, Ljema Ameni, Tlili Jawaher, Saadaoui Sana, Bahri Hanen, Mayara Sana, Yahyaoui Souha, Ajmi Emna, Methenni Sabrine, Missaoui Leila, Nasr Faten, Naili Nourhen, Ben Haj Ahmed Ikram, Achour Lotfi",
    title:
      "Multidimensional valorization of Tunisian plant bio-resources: nutritional quality, bioactive compounds, and agri-food innovation",
    event: "11th International Scientific Conference on the Valorization of Bioresources (BIOLIVAL)",
    place: "Monastir, Tunisia",
  },
  {
    year: 2026,
    authors: "Ayeb Naceur, Ben Hamouda Sirine, Bouabana Salma, Chebil Ameni, Zegnani Abdelaziz",
    title:
      "Integrated management and valorization of dairy wastewater sludge: from solar drying to agricultural biofertilizers",
    event: "11th International Scientific Conference on the Valorization of Bio-Resources (BIOLIVAL)",
    place: "Monastir, Tunisia",
  },
]

export type ScientificVisit = {
  year: number
  role: "organisation" | "participation"
  title: string
  place: string
  detail: string
  count?: number
}

// The CV section « Organisation des visites & excursions scientifiques (60) »:
// 45 entries that describe 60 visits and excursions, listed as in the CV.
export const scientificVisits: ScientificVisit[] = [
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the ONAS wastewater treatment plant, Mahdia",
    place: "ONAS, Mahdia",
    detail: "Master's GTVD and Food Technology · 29 students · with Dr Samia Layouni · 4 December 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the environmental bioprocess laboratory of the Centre of Biotechnology of Sfax",
    place: "CBS, Sfax",
    detail: "Master's GTVD and ECOSEV · 13 students · Pr Mohamed Chamkha and Dr Ines Dahmen · 25 November 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the ValoFish fish-processing company",
    place: "Sidi El Hani",
    detail: "Master's GTVD and ECOSEV · 16 students · with Dr Ines Dahmen · 24 November 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the MAHDCO textile company",
    place: "Mahdia",
    detail: "2nd-year Biotechnology degree · 21 students · CEO Adnene Hamza · 21 November 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the ONAS station of Mahdia for Canadian experts",
    place: "ONAS, Mahdia",
    detail: "CiCan project · Miriam Alonso and Joannie Perron · 20 October 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the ONAS station of Mahdia for Canadian experts",
    place: "ONAS, Mahdia",
    detail: "CiCAN project · Myriam Alonso and Yannick Cabassu · 12 June 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the Centre of Biotechnology of Borj Cedria (CBBC)",
    place: "Borj Cedria",
    detail: "1st-year Master's Food Technology · 23 students · 21 April 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Visit to the Technical Centre for Organic Agriculture (CTAB)",
    place: "Chott Meriem",
    detail: "1st-year Master's Food Technology · 23 students · 21 April 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Field visit to Oued Hamdoun",
    place: "Oued Hamdoun, Sousse",
    detail: "1st-year Master's GTVD · 11 students · with Dr Sameh ElKribi · 7 April 2026",
  },
  {
    year: 2026,
    role: "organisation",
    title: "Scientific visit to the insect hotel and the in vitro culture laboratory",
    place: "CRRHAB, Chott Meriem",
    detail: "2nd-year Biotechnology degree · 14 students · Dr Ikbal Chaieb and Dr Chokri Bayoudh · 31 March 2026",
  },
  {
    year: 2025,
    role: "organisation",
    title: "Visit to the Draxlmaier company",
    place: "El Jem",
    detail: "Degree and Master's students · 13 students · OIT Mahdia · 28 November 2025",
  },
  {
    year: 2025,
    role: "organisation",
    title: "Visit to the laboratories of the Water Research and Technology Centre (CERTE)",
    place: "Borj Cedria",
    detail: "1st-year Master's Food Technology · 29 students · with Dr Imen Khouni · 12 November 2025",
  },
  {
    year: 2025,
    role: "participation",
    title: "Visit to the CLM (Vitalait) UHT milk production lines and treatment plant",
    place: "Mahdia",
    detail: "With Canadian experts · Foued Landolsi, CICan project · 16 October 2025",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Visit to the new ONAS station of Mahdia",
    place: "ONAS, Mahdia",
    detail: "2nd-year Master's ECOSEV · 6 students · 18 December 2024",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Visit to the polyester fibre company of the centre (SFPC)",
    place: "Oued Gharraf, Mahdia",
    detail: "1st-year GTVD and ECOSEV · 19 students · Dr Samia Layouni and Dr Rania El Ayeb · 25 November 2024",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Visit to the Sousse international fair of agriculture and agri-food (AGROMED 2024)",
    place: "Sousse",
    detail: "1st- and 2nd-year Master's Food Technology · 30 students · 16 November 2024",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Scientific visit to an organic farm and to a biodynamic plot",
    place: "Chorbane",
    detail: "1st-year Master's Food Technology · 10 students · Youssef Azabou, CRDA Mahdia · 20 April 2024",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Scientific visit to organic plots, greenhouses and the in vitro and plant pathology laboratories",
    place: "CRRHAB, Chott Meriem",
    detail: "2nd-year Biotechnology degree · 27 students · 17 April 2024",
  },
  {
    year: 2024,
    role: "organisation",
    title: "Scientific visit to the wastewater plant of the Vitalait dairy (biological treatment practical work)",
    place: "Vitalait, Mahdia",
    detail: "1st-year Master's ECOSEV · 6 students · 2 April 2024",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Visit to the new ONAS station of Mahdia",
    place: "ONAS, Mahdia",
    detail: "2nd-year Master's ECOSEV · 14 students · 9 December 2023",
  },
  {
    year: 2023,
    count: 2,
    role: "organisation",
    title: "Field visits to Lake Ben Ghayadha",
    place: "Mahdia",
    detail:
      "2nd-year Master's ECOSEV · 13 students · with Dr Rym Zakhama-Sraieb and the SERAH consultancy · 23 and 29 November 2023",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Field visit to the pilot composting unit of the municipality of Mahdia",
    place: "Mahdia",
    detail: "2nd-year Master's ECOSEV · 14 students · 9 October 2023",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Scientific visit to Bio-Algues Tunisie",
    place: "El Alia, Ksour Essef",
    detail: "3rd-year Biotechnology degree, final project · 2 students · Dr Youssef Krichen · 25 April 2023",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Scientific visit to the Vitalait wastewater plant (biological treatment practical work)",
    place: "Vitalait, Mahdia",
    detail: "1st-year Master's ECOSEV · 14 students · 18 April 2023",
  },
  {
    year: 2023,
    count: 2,
    role: "organisation",
    title: "Scientific visits on organic agriculture to the CTAB and the central analysis laboratory (LCAE)",
    place: "Chott Meriem and Sousse",
    detail: "1st-year Master's ECOSEV · 14 students · 13 April 2023",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Scientific visit to the SITEX textile company (biological wastewater treatment)",
    place: "Ksar Helal",
    detail: "1st-year Master's ECOSEV · 14 students · 11 April 2023",
  },
  {
    year: 2023,
    role: "organisation",
    title: "Scientific visit to the GOUNAT reverse-osmosis desalination plant",
    place: "Sidi Alouane",
    detail: "3rd-year Materials Science degree · 2 students · 6 April 2023",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to the International Centre for Environmental Technologies of Tunis (CITET)",
    place: "Tunis",
    detail: "2nd-year Master's GTVD and ECOSEV · 17 students · organic waste valorisation · 27 October 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to the Zouila company",
    place: "Mahdia",
    detail: "1st-year Master's GTVD and ECOSEV · 21 students · with Pr Wacef Ben Salem · 26 April 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to an organic oil mill and a biodynamic plot",
    place: "Chorbane",
    detail:
      "1st-year Master's Food Technology · 13 students · CRDA Mahdia and CTAB Chott Meriem · 19 April 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to Bio-Algues Tunisie",
    place: "El Alia, Ksour Essef",
    detail: "1st-year Master's Food Technology · 17 students · Dr Youssef Krichene and Dr Sonia Aroui · 12 April 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to the ONAS wastewater plant of Rejiche",
    place: "Rejiche, Mahdia",
    detail: "1st-year Master's GTVD · 12 students · with Dr Khaled Hamdene · 4 April 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Visit to the entrepreneurship support structures (API, business centre, business incubator)",
    place: "Mahdia",
    detail: "3rd-year Biotechnology degree and Master's students · 20 students · 31 March 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to the in vitro culture and plant pathology laboratories",
    place: "CRRHAB, Chott Meriem",
    detail: "2nd-year Biotechnology degree · 23 students · 2 March 2022",
  },
  {
    year: 2022,
    role: "organisation",
    title: "Scientific visit to the market-garden and organic orchard plots of the CTAB",
    place: "Chott Meriem",
    detail: "1st-year Master's Food Technology · 14 students · 1 March 2022",
  },
  {
    year: 2021,
    role: "organisation",
    title: "Scientific visit to the water and soil analysis laboratory of the CRDA (organic valorisation)",
    place: "CRDA, Mahdia",
    detail: "2nd-year Master's GTVD · 16 students · 19 November 2021",
  },
  {
    year: 2021,
    role: "organisation",
    title: "Scientific visit to the composting unit of the CTAB (organic valorisation)",
    place: "CTAB, Chott Meriem",
    detail: "2nd-year Master's GTVD and ECOSEV · 30 students · 17 November 2021",
  },
  {
    year: 2019,
    count: 2,
    role: "organisation",
    title: "Scientific excursions in ecology and environment to Djebel Zaghouan national park",
    place: "Djebel Zaghouan",
    detail: "1st-year Applied Biotechnology degree · 45 students · with Fethi Rjiba · 20 and 28 April 2019",
  },
  {
    year: 2019,
    role: "organisation",
    title: "Scientific visit to the CITET (technologies for industrial effluent treatment)",
    place: "Tunis",
    detail: "1st-year Master's GTVD · 24 students · 4 March 2019",
  },
  {
    year: 2021,
    count: 4,
    role: "organisation",
    title: "Scientific visits to the Vitalait wastewater plant (effluent purification)",
    place: "Vitalait, Mahdia",
    detail:
      "Master's BACQP2 and Food Technology, 45 students, 21 and 28 November 2018; Master's GTVD, 24 students, 20 February 2019; Master's ECOSEV, 11 students, 20 April 2021",
  },
  {
    year: 2018,
    role: "participation",
    title: "Botany excursion to Djebel Zaghouan national park",
    place: "Djebel Zaghouan",
    detail: "2nd-year Life Sciences degree · 82 students · with Pr Skhiri Fethia · 21 April 2018 · ISBM",
  },
  {
    year: 2018,
    count: 4,
    role: "organisation",
    title: "Scientific excursions in ecology and plant biology to Ichkeul national park",
    place: "Ichkeul, Bizerte",
    detail:
      "1st-year Applied Biotechnology degree · 55 students · with Fethi Rjiba · 16 April and 6 May 2016; 29 April 2017; 12 May 2018",
  },
  {
    year: 2014,
    role: "participation",
    title: "Botany excursion to the Aïn Draham forest",
    place: "Tabarka",
    detail: "3rd-year Life Sciences degree · 110 students · with Pr Skhiri Fethia · 20 April 2014 · ISBM",
  },
  {
    year: 2013,
    role: "participation",
    title: "Botany excursion to Bouhedma national park",
    place: "Sidi Bouzid",
    detail: "2nd-year Life Sciences degree · 110 students · with Pr Skhiri Fethia · 7 April 2013 · ISBM",
  },
  {
    year: 2014,
    count: 7,
    role: "organisation",
    title: "Scientific excursions in plant ecology to Ichkeul national park",
    place: "Ichkeul, Bizerte",
    detail:
      "2nd-year Life Sciences degree · 110 students · with Pr Skhiri Fethia and Mahmoud Doggui · 27 November and 4 December 2011; 25 November and 2 December 2012; 6 April, 30 November and 7 December 2014 · ISBM-ANPE",
  },
]

export const academicActivities = [
  { value: "173", label: "Conferences, seminars and events attended" },
  { value: "67", label: "Conferences and training courses organised" },
  { value: "77", label: "Continuing-education courses completed" },
  { value: "09", label: "Professional internships" },
  { value: "60", label: "Scientific excursions organised" },
  { value: "190", label: "Examination juries" },
]

export const memberships = [
  "BIOLIVAL research laboratory (LR14ES06), Higher Institute of Biotechnology of Monastir — member since 2018",
  "APAE research unit (UR17ES32), ISSAT-Mahdia — member, 2017–2018",
  "GBVB research laboratory (LR11ES41), ISBM — member, 2011–2014",
  "Plant Ecophysiology Laboratory, INRGREF — member, 1993–2000",
  "ASCIM, Scientific and Cultural Association of ISSAT-Mahdia — president, 2020–2026",
  "Environmental Sciences and Technologies Club, ISSAT-Mahdia — president, 2018–2026",
  "University of Monastir strategic missions (sustainable development, UM Circular Days) — member, 2024–2027",
  "General Federation of Higher Education and Scientific Research (FGESRS-UGTT) — secretary general of the ISSAT-ISEAH Mahdia branch since 2025",
]

export const awards = [
  {
    year: "2019",
    title: "Best Poster Prize",
    detail:
      "2nd Scientific Day « For a Better Exploitation of the Benefits of Aromatic and Medicinal Plants », Higher Institute of Biotechnology of Monastir, 29 November.",
  },
  {
    year: "1994",
    title: "Third Prize of the Secretary of State for Scientific Research and Technology",
    detail:
      "Poster « Résistance à la sécheresse chez le caroubier, caractérisation des cires cuticulaires foliaires », VIIth Congress of Arab Biologists, SSNT, Sousse.",
  },
  {
    year: "1991 – 1992",
    title: "Prize of the second of the class (SN4)",
    detail: "Faculty of Sciences of Sfax, University of Sfax.",
  },
  {
    year: "1988 – 1989",
    title: "First Prize of the Secretary of State for Education and Higher Education",
    detail: "Awarded by Pr. Sadok Chaabane, first year of natural sciences, University of Sfax.",
  },
  {
    year: "2024",
    title: "Award of the Association des Fans de la Chebba (AFC)",
    detail:
      "Presented on 8 August 2024 for active participation in the association's international scientific congresses in 2012, 2013 and 2014.",
  },
]

export const competencies = [
  "Cuticular wax quantification and leaf surface analysis by contact angle",
  "Stomatal conductance by porometry · photosynthetic rate (LI-COR)",
  "Leaf water potential by Scholander pressure chamber",
  "Photosynthetic pigment assays · antioxidant activity of bioactive molecules",
  "Tropospheric ozone bio-indication with tobacco Bel B and Bel W3",
  "Composting and vermicomposting processes",
  "Statistics: Excel, Statistica 8.0, SPSS 18.0 · MS Office suite",
]

export const peerReview = [
  "Food Science & Nutrition — December 2020",
  "Euro-Mediterranean Journal for Environmental Integration — November 2024",
  "Euro-Mediterranean Journal for Environmental Integration — July 2026",
]

// Photo paths only. No captions: the owner asked for the images alone.
export const gallery = [
  "/images/gallery/serre-etudiants.webp",
  "/images/gallery/crrhab-etudiants.webp",
  "/images/gallery/salle-etudiants.webp",
  "/images/gallery/etudiants-manifestation.webp",
  "/images/gallery/issat-collegues.webp",
  "/images/gallery/reunion-convention.webp",
  "/images/gallery/collegues-rencontre.webp",
  "/images/gallery/stand-issat.webp",
].map(asset)

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#profile", label: "Profile" },
  { href: "#research", label: "Research" },
  { href: "#publications", label: "Publications" },
  { href: "#projects", label: "Projects" },
  { href: "#teaching", label: "Teaching" },
  { href: "#leadership", label: "Leadership" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
]
