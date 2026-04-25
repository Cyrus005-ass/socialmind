"use client";

import { useMemo, useState } from "react";
import {
  buildCampaignCsv,
  buildCampaignJson,
  buildCampaignText,
  buildExportPayload,
  buildOutputs,
  clampSessionToPlan,
  contentModeMeta,
  defaultSessionState,
  formatDate,
  languageOptions,
  nicheOptions,
  objectiveMeta,
  paletteOptions,
  permissionMeta,
  permissions,
  planLimits,
  platformMeta,
  platforms,
  toneOptions,
  visualStyles,
  type ContentMode,
  type PlanTier,
  type Platform,
  type PlatformOutput,
  type SessionState,
} from "@/lib/socialmind";

type CopyTarget = Platform | "ALL";
type PaywallTrigger = "platforms" | "posts" | "formats" | "exports" | "agency" | "calendar";

type FeedbackTone = 'success' | 'info' | 'warning';
type FeedbackState = { message: string; tone: FeedbackTone };

const MONTHLY_PRICE = 15000;
const LAUNCH_FREE_MONTHS = 2;
const pricingRows = [
  { feature: "Plateformes", free: "2 reseaux max", pro: "IG, LinkedIn, FB, TikTok, WhatsApp, X" },
  { feature: "Posts generes", free: "4 posts total / session demo", pro: "Illimite" },
  { feature: "Formats texte", free: "Court uniquement", pro: "Court + Moyen + Long" },
  { feature: "Brief editorial", free: "Ton + Niche", pro: "Ton + Niche + Interdits + Direction visuelle" },
  { feature: "Creneaux", free: "1 prochain OPTIMAL", pro: "OPTIMAL + BON + ACCEPTABLE par plateforme" },
  { feature: "Hashtags", free: "5 generiques", pro: "30 sur-mesure par canal" },
  { feature: "Export", free: "Copier 1 post", pro: "Copier campagne complete + JSON + CSV" },
  { feature: "Historique", free: "Session seule", pro: "Sauvegarde cloud 90 jours" },
  { feature: "Calendrier", free: "Non", pro: "Vue mois + drag and drop" },
  { feature: "Collaboration", free: "Non", pro: "3 users inclus" },
  { feature: "Support", free: "Docs", pro: "WhatsApp < 2h" },
] as const;

const paywallMessages: Record<PaywallTrigger, { title: string; body: string }> = {
  platforms: {
    title: "Debloque SocialMind Pro",
    body: "Le plan gratuit s'arrete a 2 reseaux. Passe Pro pour ajouter TikTok, WhatsApp, X et piloter toute la campagne.",
  },
  posts: {
    title: "Tu as utilise tes 4 posts gratuits",
    body: "Passe Pro pour generer a l'infini et debloquer LinkedIn, TikTok, WhatsApp, X, ainsi que les formats moyen et long.",
  },
  formats: {
    title: "Les formats moyen et long sont reserves a Pro",
    body: "Le gratuit te laisse tester le hook court. Le plan Pro ouvre le storytelling, l'educatif et la version longue vendeur / valeur.",
  },
  exports: {
    title: "Export complet reserve a Pro",
    body: "Copier campagne complete, JSON et CSV sont debloques dans SocialMind Pro pour Notion, Trello, Meta Business Suite et tes workflows.",
  },
  agency: {
    title: "Mode agence reserve a Pro",
    body: "Passe Pro pour basculer par client, garder 3 users inclus et montrer un calendrier propre a chaque marque.",
  },
  calendar: {
    title: "Calendrier Pro",
    body: "La vue mois, l'historique cloud 90 jours et le drag and drop sont relies au plan Pro.",
  },
};

function parseAvoidTopics(value: string) {
  return Array.from(
    new Set(
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}

function getModeText(output: PlatformOutput, mode: ContentMode) {
  if (mode === "short") return output.shortText;
  if (mode === "long") return output.longText;
  return output.mediumText;
}

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "socialmind-campaign"
  );
}

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

export function SocialMindStudio() {
  const [plan, setPlan] = useState<PlanTier>("free");
  const [draftSession, setDraftSession] = useState<SessionState>(() => defaultSessionState("free"));
  const [generatedSession, setGeneratedSession] = useState<SessionState>(() => defaultSessionState("free"));
  const [generatedAt, setGeneratedAt] = useState(() => new Date());
  const [contentMode, setContentMode] = useState<ContentMode>("short");
  const [copiedTarget, setCopiedTarget] = useState<CopyTarget | null>(null);
  const [generationBias, setGenerationBias] = useState(55);
  const [usageCount, setUsageCount] = useState(0);
  const [paywall, setPaywall] = useState<PaywallTrigger | null>(null);
  const [avoidInput, setAvoidInput] = useState("");
  const [expandedPlatform, setExpandedPlatform] = useState<Platform | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const limits = planLimits[plan];
  const avoidChips = useMemo(() => parseAvoidTopics(draftSession.avoidTopics), [draftSession.avoidTopics]);
  const outputs = useMemo(() => buildOutputs(generatedSession, plan, generationBias), [generatedSession, plan, generationBias]);
  const generatedLabel = formatDate(generatedAt);
  const billableMonths = Math.max(draftSession.subscriptionMonths - LAUNCH_FREE_MONTHS, 0);
  const subscriptionTotal = billableMonths * MONTHLY_PRICE;
  const freePostsRemaining = plan === "free" ? Math.max(planLimits.free.maxPosts - usageCount, 0) : null;
  const activePermissionsLabel = generatedSession.activePermissions.map((item) => permissionMeta[item].label).join(", ");
  const nextWindow = outputs
    .map((output) => output.nextOptimalAt)
    .filter((value): value is Date => value instanceof Date)
    .sort((left, right) => left.getTime() - right.getTime())[0];
  const hasOutputs = outputs.length > 0;

  const pushFeedback = (message: string, tone: FeedbackTone = 'success') => {
    setFeedback({ message, tone });
    window.setTimeout(() => {
      setFeedback((current) => (current?.message === message ? null : current));
    }, 2200);
  };

  const updateDraftField = <K extends keyof SessionState>(field: K, value: SessionState[K]) => {
    setDraftSession((current) => ({ ...current, [field]: value }));
  };

  const openPaywall = (trigger: PaywallTrigger) => {
    setPaywall(trigger);
  };

  const closePaywall = () => {
    setPaywall(null);
  };

  const handlePlanChange = (nextPlan: PlanTier) => {
    if (nextPlan === plan) {
      return;
    }

    if (nextPlan === "free") {
      const clampedDraft = clampSessionToPlan(draftSession, "free");
      const clampedGenerated = clampSessionToPlan(generatedSession, "free");
      setPlan("free");
      setDraftSession(clampedDraft);
      setGeneratedSession(clampedGenerated);
      setContentMode("short");
      setExpandedPlatform(null);
      closePaywall();
      pushFeedback('Retour au plan gratuit.', 'info');
      return;
    }

    setPlan("pro");
    setPaywall(null);
  };

  const togglePlatform = (platform: Platform) => {
    const isActive = draftSession.activePlatforms.includes(platform);

    if (!isActive && plan === "free" && draftSession.activePlatforms.length >= planLimits.free.maxPlatforms) {
      openPaywall("platforms");
      return;
    }

    setDraftSession((current) => ({
      ...current,
      activePlatforms: current.activePlatforms.includes(platform)
        ? current.activePlatforms.filter((item) => item !== platform)
        : [...current.activePlatforms, platform],
    }));
  };

  const togglePermission = (permission: (typeof permissions)[number]) => {
    setDraftSession((current) => ({
      ...current,
      activePermissions: current.activePermissions.includes(permission)
        ? current.activePermissions.filter((item) => item !== permission)
        : [...current.activePermissions, permission],
    }));
  };

  const addAvoidTopic = (rawValue: string) => {
    const topic = rawValue.replace(/,+$/g, "").trim();

    if (!topic) {
      return;
    }

    const nextTopics = Array.from(new Set([...avoidChips, topic]));
    updateDraftField("avoidTopics", nextTopics.join(", "));
    setAvoidInput("");
  };

  const removeAvoidTopic = (topic: string) => {
    updateDraftField(
      "avoidTopics",
      avoidChips.filter((item) => item !== topic).join(", "),
    );
  };

  const resetSession = () => {
    const base = defaultSessionState(plan);
    setDraftSession(base);
    setGeneratedSession(base);
    setGeneratedAt(new Date());
    setContentMode(plan === "free" ? "short" : "medium");
    setGenerationBias(55);
    setAvoidInput("");
    setCopiedTarget(null);
    setExpandedPlatform(null);
    closePaywall();
    pushFeedback('Brief reinitialise.', 'info');
  };

  const generateCampaign = () => {
    if (draftSession.activePlatforms.length === 0) {
      pushFeedback('Choisis au moins une plateforme avant de generer.', 'warning');
      return;
    }

    if (plan === "free" && usageCount + draftSession.activePlatforms.length > planLimits.free.maxPosts) {
      openPaywall("posts");
      return;
    }

    setGeneratedSession(draftSession);
    setGeneratedAt(new Date());
    pushFeedback('Campagne mise a jour.');
    setExpandedPlatform(null);
    setCopiedTarget(null);

    if (plan === "free") {
      setUsageCount((current) => current + draftSession.activePlatforms.length);
    }
  };

  const handleModeChange = (mode: ContentMode) => {
    if (plan === "free" && mode !== "short") {
      openPaywall("formats");
      return;
    }

    setContentMode(mode);
  };

  const copySingle = async (platform: Platform) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }

    const item = outputs.find((output) => output.platform === platform);

    if (!item) {
      return;
    }

    await navigator.clipboard.writeText(buildExportPayload(item));
    setCopiedTarget(platform);
    window.setTimeout(() => {
      setCopiedTarget((current) => (current === platform ? null : current));
    }, 1600);
  };

  const copyCampaign = async () => {
    if (!hasOutputs) {
      pushFeedback('Genere une campagne avant de copier ou exporter.', 'warning');
      return;
    }

    if (plan === "free") {
      openPaywall("exports");
      return;
    }

    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }

    await navigator.clipboard.writeText(buildCampaignText(outputs));
    pushFeedback('Campagne copiee dans le presse-papiers.');
    setCopiedTarget("ALL");
    window.setTimeout(() => {
      setCopiedTarget((current) => (current === "ALL" ? null : current));
    }, 1600);
  };

  const exportJson = () => {
    if (!hasOutputs) {
      pushFeedback('Genere une campagne avant de copier ou exporter.', 'warning');
      return;
    }

    if (plan === "free") {
      openPaywall("exports");
      return;
    }

    downloadTextFile(
      `${slugify(generatedSession.brandName)}-campaign.json`,
      buildCampaignJson(generatedSession, outputs, plan, generationBias),
      "application/json;charset=utf-8",
    );
  };

  const exportCsv = () => {
    if (!hasOutputs) {
      pushFeedback('Genere une campagne avant de copier ou exporter.', 'warning');
      return;
    }

    if (plan === "free") {
      openPaywall("exports");
      return;
    }

    downloadTextFile(
      `${slugify(generatedSession.brandName)}-campaign.csv`,
      buildCampaignCsv(outputs),
      "text/csv;charset=utf-8",
    );
  };

  const paywallMessage = paywall ? paywallMessages[paywall] : null;

  return (
    <main className="studio-shell">
      <header className="studio-topbar">
        <div>
          <p className="eyebrow">SocialMind</p>
          <h1>Le cerveau avant le bras</h1>
          <p className="hero-copy muted">
            Tu cadres ta campagne en 3 minutes, tu generes tes posts pour tous les reseaux, tu recuperes les meilleurs
            creneaux, puis tu publies ou tu veux.
          </p>
        </div>

        <div className="topbar-side">
          <div className="status-row" aria-label="Etat du produit">
            <span className="status-chip">Sans publication auto native</span>
            <span className="status-chip">Paywall propre</span>
            <span className="status-chip">2 mois offerts au lancement</span>
          </div>

          <div className="plan-switch" role="tablist" aria-label="Plan">
            <button
              type="button"
              className={plan === "free" ? "plan-switch-btn is-active" : "plan-switch-btn"}
              onClick={() => handlePlanChange("free")}
            >
              Gratuit
            </button>
            <button
              type="button"
              className={plan === "pro" ? "plan-switch-btn is-active" : "plan-switch-btn"}
              onClick={() => handlePlanChange("pro")}
            >
              Pro 15 000 F / mois
            </button>
          </div>
        </div>
      </header>

      <section className='workspace-banner' aria-live='polite'>
        <p className='muted small-note'>Demo locale prete a l&apos;emploi: genere, compare, puis exporte quand la campagne est validee.</p>
        {feedback ? <p className={`inline-feedback is-${feedback.tone}`}>{feedback.message}</p> : null}
      </section>

      <section className="positioning-band">
        <div>
          <p className="eyebrow">Positionnement</p>
          <h2>Studio editorial intelligent, pas outil de publication aveugle</h2>
          <p className="muted">
            SocialMind sert a penser, produire, planifier. Buffer, Hootsuite, Creator Studio ou Meta Business Suite
            viennent apres. Ici, tu fais tourner le cerveau avant le bras.
          </p>
        </div>

        <div className="launch-callout">
          <span>Offre Pro</span>
          <strong>15 000 F / mois</strong>
          <p>2 mois offerts au lancement, puis abonnement mensuel. Annulation simple.</p>
        </div>
      </section>

      <section className="compare-card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Tarifs</p>
            <h2>Gratuit pour tester, Pro pour produire non-stop</h2>
          </div>
          <p className="muted helper-copy">Le blocage apparait quand tu veux ajouter un 3e reseau ou depasser 4 posts.</p>
        </div>

        <div className="table-shell">
          <table className="pricing-table">
            <thead>
              <tr>
                <th>Fonction</th>
                <th>Gratuit</th>
                <th>Pro 15 000 F / mois</th>
              </tr>
            </thead>
            <tbody>
              {pricingRows.map((row) => (
                <tr key={row.feature}>
                  <td>{row.feature}</td>
                  <td>{row.free}</td>
                  <td>{row.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="studio-layout">
        <aside className="control-rail">
          <section className="rail-section rail-intro">
            <p className="eyebrow">Onboarding 60 secondes</p>
            <h2>{draftSession.brandName || "Ta marque"}</h2>
            <p className="muted">{draftSession.monthlyGoal}</p>

            <div className="plan-meter">
              <div className="plan-meter-head">
                <span>{plan === "free" ? "Posts gratuits restants" : "Plan actif"}</span>
                <strong>{plan === "free" ? `${freePostsRemaining} / 4` : "Pro illimite"}</strong>
              </div>
              {plan === "free" ? (
                <div className="meter-bar" aria-hidden="true">
                  <span className="meter-fill" style={{ width: `${(usageCount / planLimits.free.maxPosts) * 100}%` }} />
                </div>
              ) : (
                <p className="muted small-note">Tous les formats, exports et reseaux sont ouverts.</p>
              )}
            </div>

            <div className="snapshot-grid">
              <div>
                <span>Plateformes</span>
                <strong>{draftSession.activePlatforms.length}</strong>
              </div>
              <div>
                <span>Objectif</span>
                <strong>{objectiveMeta[draftSession.objective].label}</strong>
              </div>
              <div>
                <span>Langue</span>
                <strong>{languageOptions.find((item) => item.value === draftSession.language)?.label}</strong>
              </div>
              <div>
                <span>Format debloque</span>
                <strong>{plan === "free" ? "Court" : "Court + Moyen + Long"}</strong>
              </div>
            </div>
          </section>

          <section className="rail-section">
            <div className="section-header">
              <div>
                <h3>Marque et objectif</h3>
                <p className="muted">3 champs et le dashboard est pret.</p>
              </div>
            </div>

            <div className="field-stack">
              <label>
                Nom de marque
                <input value={draftSession.brandName} onChange={(event) => updateDraftField("brandName", event.target.value)} />
              </label>

              <label>
                Objectif du mois
                <textarea
                  rows={3}
                  value={draftSession.monthlyGoal}
                  onChange={(event) => updateDraftField("monthlyGoal", event.target.value)}
                />
              </label>
            </div>
          </section>

          <section className="rail-section">
            <div className="section-header">
              <div>
                <h3>Plateformes</h3>
                <p className="muted">Le gratuit bloque a 2 reseaux. Pro ouvre tout.</p>
              </div>
            </div>

            <div className="option-grid">
              {platforms.map((platform) => (
                <label
                  key={platform}
                  className={draftSession.activePlatforms.includes(platform) ? "option-card is-selected" : "option-card"}
                >
                  <input
                    type="checkbox"
                    checked={draftSession.activePlatforms.includes(platform)}
                    onChange={() => togglePlatform(platform)}
                  />
                  <span className="option-title">{platform}</span>
                  <span className="option-note">{platformMeta[platform].format}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="rail-section">
            <div className="section-header">
              <div>
                <h3>Brief editorial intelligent</h3>
                <p className="muted">Ton, niche, langue, interdits et direction visuelle nourrissent le moteur.</p>
              </div>
            </div>

            <div className="field-stack field-split">
              <label>
                Ton
                <select value={draftSession.tone} onChange={(event) => updateDraftField("tone", event.target.value as SessionState["tone"])}>
                  {toneOptions.map((tone) => (
                    <option key={tone.value} value={tone.value}>
                      {tone.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Niche
                <select value={draftSession.niche} onChange={(event) => updateDraftField("niche", event.target.value as SessionState["niche"])}>
                  {nicheOptions.map((niche) => (
                    <option key={niche.value} value={niche.value}>
                      {niche.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="field-stack">
              <div>
                <span className="field-label">Langue</span>
                <div className="compact-toggle-row">
                  {languageOptions.map((language) => (
                    <button
                      key={language.value}
                      type="button"
                      className={draftSession.language === language.value ? "mini-toggle is-active" : "mini-toggle"}
                      onClick={() => updateDraftField("language", language.value)}
                    >
                      {language.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="field-label">Interdits</span>
                <div className="chip-input">
                  <input
                    value={avoidInput}
                    placeholder="politique, prix, concurrent X"
                    onChange={(event) => setAvoidInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === ",") {
                        event.preventDefault();
                        addAvoidTopic(avoidInput);
                      }
                    }}
                  />
                  <button type="button" className="secondary-btn" onClick={() => addAvoidTopic(avoidInput)}>
                    Ajouter
                  </button>
                </div>
                <div className="chip-row">
                  {avoidChips.map((topic) => (
                    <button key={topic} type="button" className="topic-chip" onClick={() => removeAvoidTopic(topic)}>
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="field-label">Palette</span>
                <div className="palette-grid">
                  {paletteOptions.map((palette) => (
                    <button
                      key={palette.value}
                      type="button"
                      className={draftSession.visualPalette === palette.value ? "palette-button is-active" : "palette-button"}
                      onClick={() => updateDraftField("visualPalette", palette.value)}
                    >
                      <span className="palette-preview" aria-hidden="true">
                        {palette.colors.map((color) => (
                          <span key={color} className="palette-dot" style={{ backgroundColor: color }} />
                        ))}
                      </span>
                      <span>{palette.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="field-label">Style visuel</span>
                <div className="compact-toggle-row">
                  {visualStyles.map((style) => (
                    <button
                      key={style.value}
                      type="button"
                      className={draftSession.visualStyle === style.value ? "mini-toggle is-active" : "mini-toggle"}
                      onClick={() => updateDraftField("visualStyle", style.value)}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              <label>
                Direction visuelle
                <textarea
                  rows={3}
                  value={draftSession.visualNote}
                  onChange={(event) => updateDraftField("visualNote", event.target.value)}
                />
              </label>
            </div>
          </section>

          <section className="rail-section">
            <div className="section-header">
              <div>
                <h3>Generation et pilotage</h3>
                <p className="muted">Plus vendeur a droite, plus valeur a gauche.</p>
              </div>
            </div>

            <div className="field-stack field-split">
              <label>
                Objectif
                <select
                  value={draftSession.objective}
                  onChange={(event) => updateDraftField("objective", event.target.value as SessionState["objective"])}
                >
                  {Object.entries(objectiveMeta).map(([value, meta]) => (
                    <option key={value} value={value}>
                      {meta.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Date / heure cible
                <input
                  type="datetime-local"
                  value={draftSession.publishAt}
                  onChange={(event) => updateDraftField("publishAt", event.target.value)}
                />
              </label>
            </div>

            <div className="range-block">
              <div className="range-header">
                <span>Plus valeur</span>
                <strong>{generationBias}</strong>
                <span>Plus vendeur</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={generationBias}
                onChange={(event) => setGenerationBias(Number(event.target.value))}
              />
            </div>

            <div className="option-grid compact-grid">
              {permissions.map((permission) => (
                <label
                  key={permission}
                  className={draftSession.activePermissions.includes(permission) ? "option-card is-selected" : "option-card"}
                >
                  <input
                    type="checkbox"
                    checked={draftSession.activePermissions.includes(permission)}
                    onChange={() => togglePermission(permission)}
                  />
                  <span className="option-title">{permissionMeta[permission].label}</span>
                  <span className="option-note">{permissionMeta[permission].description}</span>
                </label>
              ))}
            </div>

            <div className="range-block">
              <div className="range-header">
                <span>Duree client</span>
                <strong>{draftSession.subscriptionMonths} mois</strong>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={1}
                value={draftSession.subscriptionMonths}
                onChange={(event) => updateDraftField("subscriptionMonths", Number(event.target.value))}
              />
              <div className="price-strip">
                <div>
                  <span>Offre</span>
                  <strong>2 mois offerts</strong>
                </div>
                <div>
                  <span>Mensuel</span>
                  <strong>15 000 F</strong>
                </div>
                <div>
                  <span>Total estime</span>
                  <strong>{subscriptionTotal.toLocaleString("fr-FR")} F</strong>
                </div>
              </div>
            </div>
          </section>

          <div className="rail-actions">
            <button type="button" className="primary-btn" onClick={generateCampaign} disabled={draftSession.activePlatforms.length === 0}>
              {plan === "free" ? "Generer la campagne" : "Regenerer la campagne"}
            </button>
            <button type="button" className="secondary-btn" onClick={resetSession}>
              Reinitialiser
            </button>
          </div>
        </aside>

        <section className="main-stage">
          <section className="stage-band">
            <div>
              <p className="eyebrow">Campagne active</p>
              <h2>{generatedSession.monthlyGoal}</h2>
              <p className="muted">{objectiveMeta[generatedSession.objective].promise}</p>
            </div>

            <div className="stage-notes">
              <p>
                <strong>{generatedSession.brandName}</strong>
              </p>
              <p>Genere a {generatedLabel}</p>
              <p>{activePermissionsLabel || "Aucune permission active"}</p>
              <p>Fuseau local de reference: Benin GMT+1</p>
            </div>
          </section>

          <section className="stats-grid" aria-label="Synthese rapide">
            <article className="stat-card">
              <span>Plan</span>
              <strong>{plan === "free" ? "Gratuit" : "Pro"}</strong>
              <p>{plan === "free" ? "2 reseaux, 4 posts et format court." : "Rythme illimite et exports complets."}</p>
            </article>

            <article className="stat-card">
              <span>Usage</span>
              <strong>{plan === "free" ? `${usageCount} / 4` : "Illimite"}</strong>
              <p>{plan === "free" ? "Compteur de generation sur la session demo." : "Aucun plafond de generation."}</p>
            </article>

            <article className="stat-card">
              <span>Prochaine fenetre</span>
              <strong>{nextWindow ? formatDate(nextWindow) : "A verifier"}</strong>
              <p>Premier rendez-vous optimal detecte dans la campagne.</p>
            </article>

            <article className="stat-card">
              <span>Formats debloques</span>
              <strong>{plan === "free" ? "Court" : "Court / Moyen / Long"}</strong>
              <p>Le curseur vendeur / valeur reste actif sur tous les plans.</p>
            </article>
          </section>

          <section className="insight-grid">
            <article className="insight-card">
              <p className="eyebrow">Cadre editorial</p>
              <h3>Brief applique a la generation</h3>
              <dl className="detail-grid">
                <div>
                  <dt>Ton</dt>
                  <dd>{generatedSession.tone}</dd>
                </div>
                <div>
                  <dt>Niche</dt>
                  <dd>{generatedSession.niche}</dd>
                </div>
                <div>
                  <dt>Langue</dt>
                  <dd>{languageOptions.find((item) => item.value === generatedSession.language)?.label}</dd>
                </div>
                <div>
                  <dt>Interdits</dt>
                  <dd>{generatedSession.avoidTopics}</dd>
                </div>
              </dl>
            </article>

            <article className="insight-card">
              <p className="eyebrow">Mode agence</p>
              <h3>{plan === "pro" ? "Workspace client pret" : "Reserve au plan Pro"}</h3>
              <div className="mini-feed">
                <div className="mini-feed-item">
                  <strong>Historique cloud</strong>
                  <span>{plan === "pro" ? "90 jours actifs" : "Verrouille"}</span>
                </div>
                <div className="mini-feed-item">
                  <strong>Calendrier</strong>
                  <span>{plan === "pro" ? "Vue mois + drag and drop" : "Verrouille"}</span>
                </div>
                <div className="mini-feed-item">
                  <strong>Collaboration</strong>
                  <span>{plan === "pro" ? "3 users inclus" : "Verrouille"}</span>
                </div>
              </div>

              <div className="utility-actions">
                {plan === "pro" ? (
                  <button type="button" className="secondary-btn" disabled>
                    Calendrier en preparation
                  </button>
                ) : (
                  <button type="button" className="secondary-btn" onClick={() => openPaywall("agency")}>
                    Debloquer le mode agence
                  </button>
                )}
              </div>
            </article>
          </section>

          <section className="results-band">
            <div className="results-toolbar">
              <div>
                <p className="eyebrow">Production</p>
                <h3>Carte action par plateforme</h3>
                <p className="muted">Le gratuit donne le hook court et un prochain creneau optimal. Le reste est debloque dans Pro.</p>
              </div>

              <div className="results-toolbar-side">
                <div className="segmented-control" role="tablist" aria-label="Niveau de texte">
                  {(Object.keys(contentModeMeta) as ContentMode[]).map((mode) => {
                    const isLocked = plan === "free" && !limits.formats.includes(mode);

                    return (
                      <button
                        key={mode}
                        type="button"
                        className={contentMode === mode ? "segment is-active" : isLocked ? "segment is-locked" : "segment"}
                        onClick={() => handleModeChange(mode)}
                        aria-pressed={contentMode === mode}
                      >
                        {contentModeMeta[mode].label}
                      </button>
                    );
                  })}
                </div>

                <div className="utility-actions">
                  <button type="button" className="secondary-btn" onClick={copyCampaign}>
                    {copiedTarget === "ALL" ? "Campagne copiee" : "Copier campagne"}
                  </button>
                  <button type="button" className="secondary-btn" onClick={exportJson}>
                    Export JSON
                  </button>
                  <button type="button" className="secondary-btn" onClick={exportCsv}>
                    Export CSV
                  </button>
                </div>
              </div>
            </div>

            <p className="muted toolbar-note">{contentModeMeta[contentMode].hint}</p>

            <div className="results-grid">
              {outputs.length === 0 ? (
                <article className="output-card empty-state">
                  <h3>Aucune plateforme selectionnee</h3>
                  <p className="muted">Active au moins un canal dans le rail de gauche pour afficher la campagne.</p>
                </article>
              ) : (
                outputs.map((output) => (
                  <article key={output.platform} className="output-card">
                    <header className="output-header">
                      <div>
                        <h4>{output.platform}</h4>
                        <p className="muted">{output.audience}</p>
                      </div>
                      <span className={`level-badge level-${output.slotLevel.toLowerCase()}`}>{output.slotLevel}</span>
                    </header>

                    <div className="output-metrics">
                      <div>
                        <span>Format</span>
                        <strong>{output.recommendedFormat}</strong>
                      </div>
                      <div>
                        <span>KPI</span>
                        <strong>{output.metric}</strong>
                      </div>
                      <div>
                        <span>Prochain optimal</span>
                        <strong>{output.nextOptimalText}</strong>
                      </div>
                    </div>

                    <div className="copy-block">
                      <span>{contentModeMeta[contentMode].label}</span>
                      <p>{getModeText(output, contentMode)}</p>
                    </div>

                    <div className="note-stack">
                      <p>{output.cta}</p>
                      <p>{output.hashtagsSummary}</p>
                      {plan === "pro" ? <p>{output.proInsight}</p> : <p>{output.nextOptimalReason}</p>}
                    </div>

                    {plan === "pro" ? (
                      <div className="pro-detail-grid">
                        <div>
                          <span>Cadence</span>
                          <strong>{output.cadence}</strong>
                        </div>
                        <div>
                          <span>Note</span>
                          <strong>{output.publishingNote}</strong>
                        </div>
                      </div>
                    ) : null}

                    <p className="hashtags">{output.hashtags}</p>

                    <div className="output-actions">
                      <button type="button" className="secondary-btn" onClick={() => copySingle(output.platform)}>
                        {copiedTarget === output.platform ? "Copiee" : "Copier texte"}
                      </button>
                      <button
                        type="button"
                        className="ghost-btn"
                        onClick={() => setExpandedPlatform((current) => (current === output.platform ? null : output.platform))}
                      >
                      {expandedPlatform === output.platform ? "Masquer 4 hooks" : "Voir 4 hooks"}
                      </button>
                      {plan === "pro" ? (
                        <button type="button" className="ghost-btn" disabled>
                          Plan Pro actif
                        </button>
                      ) : (
                        <button type="button" className="locked-btn" onClick={() => openPaywall("agency")}>
                          16 posts Pro
                        </button>
                      )}
                    </div>

                    {expandedPlatform === output.platform ? (
                      <div className="hooks-list">
                        {output.hooks.map((hook) => (
                          <div key={hook} className="hooks-item">
                            {hook}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))
              )}
            </div>
          </section>
        </section>
      </div>

      <footer className="studio-footer">
        <p>Gratuit: 2 reseaux, 4 posts, format court. Pro: illimite, calendrier, export, 3 users.</p>
        <p>Signature: C-Y ASS</p>
      </footer>

      {paywallMessage ? (
        <div className="paywall-backdrop" role="presentation" onClick={() => setPaywall(null)}>
          <div className="paywall-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <p className="eyebrow">Paywall</p>
            <h3>{paywallMessage.title}</h3>
            <p className="muted">{paywallMessage.body}</p>
            <div className="paywall-offer">
              <strong>2 mois offerts au lancement</strong>
              <span>Puis 15 000 F / mois. Annule quand tu veux.</span>
            </div>
            <div className="modal-actions">
              <button type="button" className="primary-btn" onClick={() => handlePlanChange("pro")}>
                Essayer Pro
              </button>
              <button type="button" className="secondary-btn" onClick={() => setPaywall(null)}>
                Peut-etre plus tard
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
