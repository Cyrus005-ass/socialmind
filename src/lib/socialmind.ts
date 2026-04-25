export type PlanTier = "free" | "pro";
export type Platform = "Instagram" | "LinkedIn" | "Facebook" | "TikTok" | "WhatsApp" | "X";
export type Permission =
  | "PUBLICATION_AUTO"
  | "REPONSE_COMMENTAIRES"
  | "REPONSE_MESSAGES"
  | "MODERATION"
  | "PLANIFICATION"
  | "ANALYTICS";
export type Objective = "vente" | "notoriete" | "engagement" | "information" | "divertissement";
export type SlotLevel = "OPTIMAL" | "BON" | "ACCEPTABLE";
export type ContentMode = "short" | "medium" | "long";

export const toneOptions = [
  { value: "Professionnel", label: "Professionnel" },
  { value: "Drole", label: "Drole" },
  { value: "Agressif", label: "Agressif" },
  { value: "Luxe", label: "Luxe" },
  { value: "Familial", label: "Familial" },
] as const;

export const nicheOptions = [
  { value: "E-commerce", label: "E-commerce" },
  { value: "Coaching", label: "Coaching" },
  { value: "Restauration", label: "Resto" },
  { value: "Immobilier", label: "Immo" },
  { value: "SaaS", label: "SaaS" },
] as const;

export const languageOptions = [
  { value: "FR", label: "Francais" },
  { value: "EN", label: "English" },
  { value: "Wolof", label: "Wolof" },
  { value: "Fon", label: "Fon" },
] as const;

export const visualStyles = [
  { value: "Photo", label: "Photo" },
  { value: "Illustration", label: "Illustration" },
  { value: "Editorial", label: "Editorial" },
] as const;

export const paletteOptions = [
  { value: "Lagoon", label: "Lagoon", colors: ["#0f7668", "#d9f0ea", "#172128"] },
  { value: "Terra", label: "Terra", colors: ["#7c3f20", "#f3ddcf", "#241612"] },
  { value: "Solar", label: "Solar", colors: ["#d97706", "#fde7bb", "#2a1d0d"] },
] as const;

export type ToneOption = (typeof toneOptions)[number]["value"];
export type NicheOption = (typeof nicheOptions)[number]["value"];
export type LanguageOption = (typeof languageOptions)[number]["value"];
export type VisualStyle = (typeof visualStyles)[number]["value"];
export type PaletteOption = (typeof paletteOptions)[number]["value"];

type WindowRule = {
  days: number[];
  start: string;
  end: string;
  level: SlotLevel;
  label: string;
  reason: string;
};

export type SessionState = {
  brandName: string;
  monthlyGoal: string;
  activePlatforms: Platform[];
  activePermissions: Permission[];
  tone: ToneOption;
  niche: NicheOption;
  avoidTopics: string;
  language: LanguageOption;
  objective: Objective;
  visualStyle: VisualStyle;
  visualPalette: PaletteOption;
  visualNote: string;
  publishAt: string;
  subscriptionMonths: number;
};

export type PlatformMeta = {
  audience: string;
  format: string;
  cadence: string;
  note: string;
  metric: string;
  insight: string;
};

export type PermissionMeta = {
  label: string;
  description: string;
};

export type ObjectiveMeta = {
  label: string;
  promise: string;
  hook: string;
  ctaSales: string;
  ctaValue: string;
};

export type PlatformOutput = {
  platform: Platform;
  slotLevel: SlotLevel;
  slotReason: string;
  nextOptimalText: string;
  nextOptimalAt: Date | null;
  nextOptimalReason: string;
  shortText: string;
  mediumText: string;
  longText: string;
  hashtags: string;
  hashtagsSummary: string;
  cta: string;
  audience: string;
  recommendedFormat: string;
  cadence: string;
  publishingNote: string;
  metric: string;
  proInsight: string;
  hooks: string[];
};

export const platforms: Platform[] = ["Instagram", "LinkedIn", "Facebook", "TikTok", "WhatsApp", "X"];

export const permissions: Permission[] = [
  "PLANIFICATION",
  "ANALYTICS",
  "PUBLICATION_AUTO",
  "REPONSE_MESSAGES",
  "REPONSE_COMMENTAIRES",
  "MODERATION",
];

export const contentModeMeta: Record<ContentMode, { label: string; hint: string }> = {
  short: {
    label: "Court",
    hint: "Hook direct pour caption, reel et X.",
  },
  medium: {
    label: "Moyen",
    hint: "Storytelling net pour Instagram et LinkedIn.",
  },
  long: {
    label: "Long",
    hint: "Version educative pour Facebook, article ou newsletter.",
  },
};

export const planLimits: Record<PlanTier, { maxPlatforms: number; maxPosts: number; hashtagCount: number; formats: ContentMode[] }> = {
  free: {
    maxPlatforms: 2,
    maxPosts: 4,
    hashtagCount: 5,
    formats: ["short"],
  },
  pro: {
    maxPlatforms: platforms.length,
    maxPosts: Number.POSITIVE_INFINITY,
    hashtagCount: 30,
    formats: ["short", "medium", "long"],
  },
};

export const platformMeta: Record<Platform, PlatformMeta> = {
  Instagram: {
    audience: "Femmes 18-34, urbain, Cotonou et Porto-Novo.",
    format: "Reel 9:16 + carrousel 4 slides",
    cadence: "3 posts / semaine",
    note: "Accroche visuelle tres nette dans les 2 premieres secondes.",
    metric: "Sauvegardes",
    insight: "Le soir performe fort quand le scroll reprend entre 18h et 21h.",
  },
  LinkedIn: {
    audience: "Fondateurs, managers, pros B2B et ecosysteme startup.",
    format: "Post expertise + angle concret + preuve terrain",
    cadence: "3 posts / semaine",
    note: "Le hook doit annoncer un resultat, un chiffre ou un apprentissage.",
    metric: "Commentaires qualifies",
    insight: "Le matin reste le meilleur moment pour toucher la cible B2B locale.",
  },
  Facebook: {
    audience: "Audience large, familiale, locale et reactionnelle.",
    format: "Visuel simple + texte utile + CTA conversationnel",
    cadence: "3 a 4 posts / semaine",
    note: "Les offres claires et les messages pratiques sont les plus partages.",
    metric: "Partages",
    insight: "Les pics viennent souvent quand la connexion est stable en fin de journee.",
  },
  TikTok: {
    audience: "Audience mobile, rapide, jeune et tres sensible au rythme.",
    format: "Video courte probleme / solution",
    cadence: "5 posts / semaine",
    note: "Le debut doit poser un avant / apres ou une promesse tres lisible.",
    metric: "Temps de visionnage",
    insight: "Les pics se renforcent entre 19h et 21h avec une conso mobile detendue.",
  },
  WhatsApp: {
    audience: "Clients chauds, relance, diffusion locale et proximite.",
    format: "Message bref et tres actionnable",
    cadence: "1 a 2 diffusions / semaine",
    note: "Un seul message, une seule idee, un seul CTA.",
    metric: "Taux de reponse",
    insight: "Le midi et la soiree offrent les meilleurs taux d'ouverture dans la zone GMT+1.",
  },
  X: {
    audience: "Tech, media, debats, actualite chaude et prises de position.",
    format: "Hook 280 signes + thread eventuel",
    cadence: "4 posts / semaine",
    note: "La claque doit arriver dans la premiere phrase.",
    metric: "Reposts",
    insight: "Le matin et la pause dejeuner gardent une bonne reactivite sur les sujets pro.",
  },
};

export const permissionMeta: Record<Permission, PermissionMeta> = {
  PLANIFICATION: {
    label: "Planification",
    description: "Calendrier, creneaux et priorites editoriales.",
  },
  ANALYTICS: {
    label: "Analytics",
    description: "Lecture simple des signaux et des bons formats.",
  },
  PUBLICATION_AUTO: {
    label: "Publication auto",
    description: "Pret pour envoi vers un outil de publication externe.",
  },
  REPONSE_MESSAGES: {
    label: "Reponse messages",
    description: "Repliques rapides pour inbox, DM et relances.",
  },
  REPONSE_COMMENTAIRES: {
    label: "Reponse commentaires",
    description: "Gestion rapide des interactions publiques.",
  },
  MODERATION: {
    label: "Moderation",
    description: "Surveillance tonale et sujets a risque.",
  },
};

export const objectiveMeta: Record<Objective, ObjectiveMeta> = {
  vente: {
    label: "Vente",
    promise: "Faire agir vite: DM, commande, rendez-vous ou appel.",
    hook: "Le message doit reduire le doute et pousser a l'action.",
    ctaSales: "Envoyez un message maintenant pour reserver votre place.",
    ctaValue: "Enregistrez ce post puis revenez quand vous serez pret a agir.",
  },
  notoriete: {
    label: "Notoriete",
    promise: "Installer la marque dans l'esprit du public avec une image nette.",
    hook: "Le but est d'occuper le terrain avant la concurrence.",
    ctaSales: "Partagez ce post a une personne qui doit connaitre la marque.",
    ctaValue: "Gardez ce contenu comme reference quand vous penserez a cette categorie.",
  },
  engagement: {
    label: "Engagement",
    promise: "Declencher des commentaires, sauvegardes et vraies reactions.",
    hook: "On cherche une reaction immediate et une discussion qualifiee.",
    ctaSales: "Dites oui en commentaire et on vous envoie la suite.",
    ctaValue: "Dites-nous ce que vous testeriez en premier.",
  },
  information: {
    label: "Information",
    promise: "Faire comprendre vite une nouveaute ou une offre utile.",
    hook: "La clarte passe avant l'effet.",
    ctaSales: "Passez en message prive si vous voulez le detail complet.",
    ctaValue: "Enregistrez ce post pour revenir a la methode plus tard.",
  },
  divertissement: {
    label: "Divertissement",
    promise: "Rendre la marque memorable sans perdre le fond.",
    hook: "Le rythme doit etre vivant mais rester utile.",
    ctaSales: "Taguez une personne qui se reconnaitra et passez nous voir ensuite.",
    ctaValue: "Taguez une personne qui va rire ou apprendre quelque chose ici.",
  },
};

const scheduleRules: Record<Platform, WindowRule[]> = {
  Instagram: [
    {
      days: [0],
      start: "19:00",
      end: "20:00",
      level: "OPTIMAL",
      label: "Dimanche 19h-20h",
      reason: "Le dimanche soir pousse souvent l'engagement a la hausse apres les sorties et la messe.",
    },
    {
      days: [1, 2, 3, 4, 5],
      start: "18:00",
      end: "19:30",
      level: "BON",
      label: "Lun-Ven 18h-19h30",
      reason: "Le trafic mobile remonte fort en fin de journee.",
    },
  ],
  LinkedIn: [
    {
      days: [2],
      start: "08:15",
      end: "09:00",
      level: "OPTIMAL",
      label: "Mardi 08h15-09h00",
      reason: "Le B2B local consulte son feed avant le premier bloc de reunions.",
    },
    {
      days: [3, 4],
      start: "08:00",
      end: "09:15",
      level: "BON",
      label: "Mer-Jeu 08h00-09h15",
      reason: "Bon signal pour toucher dirigeants et equipes operationnelles.",
    },
  ],
  Facebook: [
    {
      days: [3],
      start: "18:30",
      end: "20:00",
      level: "OPTIMAL",
      label: "Mercredi 18h30-20h00",
      reason: "Le milieu de semaine en soiree garde une forte capacite de partage.",
    },
    {
      days: [6, 0],
      start: "09:00",
      end: "11:00",
      level: "BON",
      label: "Week-end 09h00-11h00",
      reason: "Bonne disponibilite pour les offres locales et les infos utiles.",
    },
  ],
  TikTok: [
    {
      days: [0, 1, 2, 3, 4, 5, 6],
      start: "19:00",
      end: "21:00",
      level: "OPTIMAL",
      label: "Tous les jours 19h-21h",
      reason: "Fenetre la plus stable pour la conso video mobile detendue.",
    },
    {
      days: [3, 4, 5],
      start: "12:00",
      end: "13:30",
      level: "BON",
      label: "Mer-Ven 12h00-13h30",
      reason: "La pause dejeuner garde un scroll rapide et massif.",
    },
  ],
  WhatsApp: [
    {
      days: [1, 2, 3, 4, 5, 6],
      start: "12:00",
      end: "12:30",
      level: "OPTIMAL",
      label: "Lun-Sam 12h00-12h30",
      reason: "Les messages courts performent bien a la pause dejeuner.",
    },
    {
      days: [0, 1, 2, 3, 4, 5, 6],
      start: "20:00",
      end: "21:00",
      level: "BON",
      label: "Tous les jours 20h00-21h00",
      reason: "La reponse remonte quand les utilisateurs sont enfin disponibles.",
    },
  ],
  X: [
    {
      days: [1, 2, 3, 4, 5],
      start: "08:00",
      end: "09:30",
      level: "OPTIMAL",
      label: "Lun-Ven 08h00-09h30",
      reason: "Le flux info et tech s'active fort au demarrage de journee.",
    },
    {
      days: [1, 2, 3, 4, 5],
      start: "12:00",
      end: "13:00",
      level: "BON",
      label: "Lun-Ven 12h00-13h00",
      reason: "La pause permet de relancer la visibilite d'un angle court.",
    },
  ],
};

const slotPriority: Record<SlotLevel, number> = {
  OPTIMAL: 3,
  BON: 2,
  ACCEPTABLE: 1,
};

const nicheTags: Record<NicheOption, string[]> = {
  "E-commerce": ["BoutiqueEnLigne", "ConversionStore", "PanierMoyen", "VenteDigital", "CheckoutFlow", "SocialCommerce"],
  Coaching: ["CoachBusiness", "TransformationClient", "OffreCoaching", "SessionPrivee", "MindsetAfrique", "CoachingBenin"],
  Restauration: ["CotonouFood", "OuMangerBenin", "AfroBrunch", "FoodLoversBenin", "CuisineLocale", "RestoCotonou"],
  Immobilier: ["ImmoBenin", "LocationCotonou", "InvestirBenin", "MaisonBenin", "CourtierImmo", "ProjetFoncier"],
  SaaS: ["SaaSAfrique", "ProductiviteB2B", "GrowthStack", "StartupAfrique", "AutomationTools", "SoftwareBusiness"],
};

const platformTags: Record<Platform, string[]> = {
  Instagram: ["ReelStrategy", "CarouselTips", "StoryMarketing", "InstaBenin", "InstaGrowth"],
  LinkedIn: ["LinkedInAfrique", "B2BContent", "LeadershipAfrique", "PersonalBranding", "LinkedInBenin"],
  Facebook: ["FacebookBusiness", "CommunityLocal", "PageGrowth", "ReachLocale", "FacebookBenin"],
  TikTok: ["TikTokAfrique", "HookVideo", "ShortVideoTips", "TikTokBenin", "CreatorPlaybook"],
  WhatsApp: ["WhatsAppMarketing", "BroadcastSmart", "ClientRelance", "WhatsAppBenin", "MessageDirect"],
  X: ["XMarketing", "ThreadBuilder", "SocialDebate", "XAfrique", "RealtimeBrand"],
};

const objectiveTags: Record<Objective, string[]> = {
  vente: ["Conversion", "LeadGen", "OffreDuMoment", "AppelALAction", "VenteSociale"],
  notoriete: ["BrandAwareness", "TopOfMind", "ImageDeMarque", "PresenceDigitale", "Memorisation"],
  engagement: ["EngagementPost", "CommentairesQualifies", "AudienceActive", "SavesAndShares", "ConversationStart"],
  information: ["ConseilPratique", "MethodesClaires", "EducationMarketing", "LearnAndApply", "InfoUtile"],
  divertissement: ["FunContent", "RelatablePost", "LightBranding", "CreativeSocial", "AudienceSmile"],
};

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function sanitizeTag(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "");
}

function dedupe<T>(items: T[]) {
  return Array.from(new Set(items));
}

function hasText(value: string) {
  return value.trim().length > 0;
}

function languageVoice(language: LanguageOption) {
  if (language === "EN") return "english natif";
  if (language === "Wolof") return "wolof naturel";
  if (language === "Fon") return "fon naturel";
  return "francais natif";
}

function biasMode(bias: number) {
  if (bias <= 35) return "value" as const;
  if (bias >= 65) return "sales" as const;
  return "balanced" as const;
}

function currentSlot(platform: Platform, when: Date) {
  const day = when.getDay();
  const minute = when.getHours() * 60 + when.getMinutes();
  let winner: WindowRule | null = null;

  for (const rule of scheduleRules[platform]) {
    if (!rule.days.includes(day)) {
      continue;
    }

    const start = toMinutes(rule.start);
    const end = toMinutes(rule.end);

    if (minute < start || minute > end) {
      continue;
    }

    if (!winner || slotPriority[rule.level] > slotPriority[winner.level]) {
      winner = rule;
    }
  }

  if (winner) {
    return {
      level: winner.level,
      reason: `${winner.label}. ${winner.reason}`,
    };
  }

  return {
    level: "ACCEPTABLE" as SlotLevel,
    reason: "Hors fenetre forte GMT+1, diffusion possible mais moins dense que sur un pic local.",
  };
}

function nextOptimal(platform: Platform, from: Date) {
  for (let dayOffset = 0; dayOffset < 14; dayOffset += 1) {
    const candidate = new Date(from);
    candidate.setDate(from.getDate() + dayOffset);

    for (const rule of scheduleRules[platform].filter((item) => item.level === "OPTIMAL")) {
      if (!rule.days.includes(candidate.getDay())) {
        continue;
      }

      const [hours, minutes] = rule.start.split(":").map(Number);
      const at = new Date(candidate);
      at.setHours(hours, minutes, 0, 0);

      if (at.getTime() > from.getTime()) {
        return {
          text: `${formatDate(at)} GMT+1 (${rule.label})`,
          at,
          reason: rule.reason,
        };
      }
    }
  }

  return {
    text: "Aucune fenetre detectee",
    at: null,
    reason: "Aucun pic fort detecte sur les 14 prochains jours.",
  };
}

function platformLead(platform: Platform) {
  if (platform === "Instagram") return "Hook visuel du jour";
  if (platform === "LinkedIn") return "Point de vue terrain";
  if (platform === "TikTok") return "Scenario court";
  if (platform === "Facebook") return "Info utile a partager";
  if (platform === "WhatsApp") return "Message direct a diffuser";
  return "Opinion claire a poster";
}

function getPaletteLabel(value: PaletteOption) {
  return paletteOptions.find((option) => option.value === value)?.label ?? value;
}

function getObjectiveCta(objective: Objective, bias: number) {
  const meta = objectiveMeta[objective];
  const mode = biasMode(bias);

  if (mode === "sales") {
    return meta.ctaSales;
  }

  if (mode === "value") {
    return meta.ctaValue;
  }

  return `${meta.ctaValue} ${meta.ctaSales}`;
}

function getBiasLine(bias: number) {
  const mode = biasMode(bias);

  if (mode === "sales") {
    return "Le texte doit etre plus vendeur que pedagogique, avec une promesse nette et un CTA direct.";
  }

  if (mode === "value") {
    return "Le texte doit donner plus de valeur que de pression commerciale, avec une pedagogie utile.";
  }

  return "Le texte garde un bon equilibre entre valeur percue, desir et conversion.";
}

function buildHooks(session: SessionState, platform: Platform) {
  const brand = session.brandName.trim() || "Ta marque";
  const goal = session.monthlyGoal.trim() || "ton objectif du mois";

  return [
    `${brand}: pourquoi ${goal.toLowerCase()} peut accelerer cette semaine sur ${platform}.`,
    `3 erreurs qui freinent ${goal.toLowerCase()} dans ${session.niche.toLowerCase()}.`,
    `Le format ${platformMeta[platform].format.toLowerCase()} qui aide a mieux convertir maintenant.`,
    `${goal} sans bruit, sans flou, avec une promesse claire et un CTA utile.`,
  ];
}

function buildHashtags(platform: Platform, session: SessionState, plan: PlanTier) {
  const brand = session.brandName.trim() || "SocialMind";
  const brandCompact = brand.replace(/\s+/g, "");
  const generic = [
    brand,
    brandCompact,
    session.niche,
    session.objective,
    platform,
    session.language,
    session.visualStyle,
    getPaletteLabel(session.visualPalette),
    "Cotonou",
    "Benin",
    "AfriqueDeLOuest",
    "EntrepreneursBenin",
    "MarketingBenin",
    "SocialMediaBenin",
    "BrandStrategy",
    "ContentStudio",
    "GrowthLocal",
  ];

  const rawTags = dedupe([
    ...generic,
    ...nicheTags[session.niche],
    ...platformTags[platform],
    ...objectiveTags[session.objective],
    "AudienceLocale",
    "CampagneDigitale",
    "CalendrierEditorial",
    "CreatorOps",
    "DigitalAfrique",
    "PersonalBranding",
    "BusinessBenin",
    "TrafficQualifie",
  ])
    .map((item) => sanitizeTag(item))
    .filter(Boolean);

  const tags = dedupe(rawTags).map((item) => `#${item}`);

  const count = planLimits[plan].hashtagCount;

  return {
    text: tags.slice(0, count).join(" "),
    summary:
      plan === "free"
        ? "5 hashtags generiques pour tester le canal."
        : "30 hashtags mixes: 30% viral, 50% niche, 20% marque.",
  };
}

export function buildOutputs(session: SessionState, plan: PlanTier, bias = 55) {
  const publishDate = new Date(session.publishAt);
  const when = Number.isNaN(publishDate.getTime()) ? new Date() : publishDate;
  const brand = session.brandName.trim() || "Ta marque";
  const goal = session.monthlyGoal.trim() || "la campagne du mois";
  const tone = session.tone.toLowerCase();
  const voice = languageVoice(session.language);
  const cta = getObjectiveCta(session.objective, bias);
  const biasLine = getBiasLine(bias);
  const palette = getPaletteLabel(session.visualPalette);
  const visualDirection = hasText(session.visualNote) ? `avec ${session.visualNote.trim().toLowerCase()}` : 'avec une direction simple, lisible et premium';
  const avoidTopicsLine = hasText(session.avoidTopics) ? `Les sujets a eviter restent ${session.avoidTopics.trim().toLowerCase()}.` : 'Aucun sujet sensible n\'a ete exclu dans ce brief.';

  return session.activePlatforms.map<PlatformOutput>((platform) => {
    const slot = currentSlot(platform, when);
    const next = nextOptimal(platform, when);
    const hashtags = buildHashtags(platform, session, plan);
    const platformProfile = platformMeta[platform];
    const objectiveProfile = objectiveMeta[session.objective];
    const lead = platformLead(platform);
    const visualLine = `${session.visualStyle} style ${palette}, ${visualDirection}.`;

    const shortText = `${brand}: ${lead}. ${goal}. ${cta}`;
    const mediumText = `${brand} pose un angle clair sur ${platform}: ${goal.toLowerCase()}. ${objectiveProfile.promise} Ton ${tone}, rendu ${voice}. ${visualLine} ${biasLine} ${cta}`;
    const longText = `${objectiveProfile.hook} Sur ${platform}, ${brand} prend la parole autour de ${goal.toLowerCase()} pour ${session.niche.toLowerCase()}. L'audience attend un rendu ${tone}, en ${voice}, avec une direction ${session.visualStyle.toLowerCase()} et une palette ${palette.toLowerCase()}. ${avoidTopicsLine} ${platformProfile.note} ${biasLine} ${cta}`;

    return {
      platform,
      slotLevel: slot.level,
      slotReason: slot.reason,
      nextOptimalText: next.text,
      nextOptimalAt: next.at,
      nextOptimalReason: next.reason,
      shortText,
      mediumText,
      longText,
      hashtags: hashtags.text,
      hashtagsSummary: hashtags.summary,
      cta,
      audience: platformProfile.audience,
      recommendedFormat: platformProfile.format,
      cadence: platformProfile.cadence,
      publishingNote: platformProfile.note,
      metric: platformProfile.metric,
      proInsight: `${next.reason} ${platformProfile.insight}`,
      hooks: buildHooks(session, platform),
    };
  });
}

export function getInitialPublishAt() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function defaultSessionState(plan: PlanTier = "free"): SessionState {
  return {
    brandName: "SocialMind",
    monthlyGoal: "Lancer une campagne claire qui convertit sans perdre la marque.",
    activePlatforms: plan === "free" ? ["Instagram", "LinkedIn"] : ["Instagram", "LinkedIn", "TikTok"],
    activePermissions: plan === "free" ? ["PLANIFICATION", "ANALYTICS"] : ["PLANIFICATION", "ANALYTICS", "PUBLICATION_AUTO"],
    tone: "Professionnel",
    niche: "SaaS",
    avoidTopics: "politique, prix, concurrent X",
    language: "FR",
    objective: "engagement",
    visualStyle: "Photo",
    visualPalette: "Lagoon",
    visualNote: "dashboard net, equipe concentree, lumiere propre, details premium",
    publishAt: getInitialPublishAt(),
    subscriptionMonths: 6,
  };
}

export function clampSessionToPlan(session: SessionState, plan: PlanTier) {
  const maxPlatforms = planLimits[plan].maxPlatforms;
  const nextPlatforms = session.activePlatforms.slice(0, maxPlatforms);

  return {
    ...session,
    activePlatforms: nextPlatforms.length > 0 ? nextPlatforms : [platforms[0]],
  };
}

export function buildExportPayload(item: PlatformOutput) {
  return [
    `Plateforme: ${item.platform}`,
    `Audience: ${item.audience}`,
    `Format recommande: ${item.recommendedFormat}`,
    `Cadence: ${item.cadence}`,
    `Niveau creneau: ${item.slotLevel}`,
    `Justification: ${item.slotReason}`,
    `Prochain optimal: ${item.nextOptimalText}`,
    `Version courte: ${item.shortText}`,
    `Version moyenne: ${item.mediumText}`,
    `Version longue: ${item.longText}`,
    `Hooks: ${item.hooks.join(" | ")}`,
    `Hashtags: ${item.hashtags}`,
    `CTA: ${item.cta}`,
    `KPI prioritaire: ${item.metric}`,
  ].join("\n");
}

export function buildCampaignText(outputs: PlatformOutput[]) {
  return outputs
    .map((item) => {
      return [
        `${item.platform.toUpperCase()} - ${item.nextOptimalText}`,
        item.longText,
        `Hashtags: ${item.hashtags}`,
      ].join("\n");
    })
    .join("\n\n----------------\n\n");
}

export function buildCampaignJson(session: SessionState, outputs: PlatformOutput[], plan: PlanTier, bias: number) {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      plan,
      bias,
      session,
      outputs,
    },
    null,
    2,
  );
}

function escapeCsv(value: string | number) {
  const normalized = String(value).replace(/\r?\n/g, " ");
  return `"${normalized.replace(/"/g, '""')}"`;
}

export function buildCampaignCsv(outputs: PlatformOutput[]) {
  const header = [
    "plateforme",
    "niveau",
    "prochain_optimal",
    "audience",
    "format",
    "cadence",
    "version_courte",
    "version_moyenne",
    "version_longue",
    "hashtags",
    "cta",
  ];

  const rows = outputs.map((item) => {
    return [
      item.platform,
      item.slotLevel,
      item.nextOptimalText,
      item.audience,
      item.recommendedFormat,
      item.cadence,
      item.shortText,
      item.mediumText,
      item.longText,
      item.hashtags,
      item.cta,
    ]
      .map((value) => escapeCsv(value))
      .join(",");
  });

  return [header.join(","), ...rows].join("\n");
}
