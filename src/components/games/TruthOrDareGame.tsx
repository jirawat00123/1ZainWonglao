import { useEffect, useRef, useState } from "react";
import type { Difficulty, Language } from "../../v3/model";
import { getR4EligibleRecords } from "../../v3/games/r4TruthDareEngine";
import { R4_CATEGORY_CATALOG, type R4Mode, type R4PlayStyle, type R4Pool, type TruthOrDareInteraction } from "../../v3/games/r4TruthDareTypes";
import "./TruthOrDareGame.css";

type ExhaustionAction = "restart-truth" | "restart-dare" | "continue-truth" | "continue-dare" | "exit";

interface TruthOrDareGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: TruthOrDareInteraction;
  adultModeAcknowledged: boolean;
  isPlaying: boolean;
  onModeRequest: (mode: R4Mode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onInteractionChange: (patch: Partial<TruthOrDareInteraction>) => void;
  onStart: () => void;
  onDrawNext: () => void;
  onFlipComplete: () => void;
  onExhaustionAction: (action: ExhaustionAction) => void;
}

const text = (language: Language, th: string, en: string) => language === "th" ? th : en;
const DIFFICULTIES: Difficulty[] = ["basic", "medium", "high"];

export default function TruthOrDareGame({
  language, difficulty, interaction, adultModeAcknowledged, isPlaying,
  onModeRequest, onDifficultyChange, onInteractionChange, onStart, onDrawNext, onFlipComplete, onExhaustionAction
}: TruthOrDareGameProps) {
  const [flipped, setFlipped] = useState(interaction.phase !== "ready");
  const busy = useRef(false);
  const nextTimer = useRef<number | null>(null);

  useEffect(() => {
    if (interaction.phase === "revealing") {
      setFlipped(true);
      const delay = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 40 : 720;
      const startedAt = interaction.revealStartedAt ? Date.parse(interaction.revealStartedAt) : Number.NaN;
      const elapsed = Number.isFinite(startedAt) ? Math.max(0, Date.now() - startedAt) : 0;
      const remaining = Math.max(40, delay - elapsed);
      const timer = window.setTimeout(() => {
        onFlipComplete();
        busy.current = false;
      }, remaining);
      return () => window.clearTimeout(timer);
    }
    if (interaction.phase === "displayed" || interaction.phase === "pool-exhausted") {
      setFlipped(true);
      busy.current = false;
    }
    if (interaction.phase === "ready") {
      setFlipped(false);
      busy.current = false;
    }
  }, [interaction.phase]);

  useEffect(() => () => {
    if (nextTimer.current !== null) window.clearTimeout(nextTimer.current);
  }, []);

  const selectedRequiredPools: R4Pool[] = interaction.playStyle === "truth-only"
    ? ["truth"]
    : interaction.playStyle === "dare-only" ? ["dare"] : ["truth", "dare"];
  const validCategories = interaction.mode === "adult" || selectedRequiredPools.every((pool) => interaction.selectedCategoriesByPool[pool].length > 0);
  const poolTitle = (pool: R4Pool) => pool === "truth" ? text(language, "หมวดความจริง", "Truth categories") : text(language, "หมวดคำท้า", "Dare categories");

  function toggleCategory(pool: R4Pool, categoryId: string) {
    const current = interaction.selectedCategoriesByPool[pool];
    const next = current.includes(categoryId) ? current.filter((id) => id !== categoryId) : [...current, categoryId];
    onInteractionChange({
      selectedCategoriesByPool: { ...interaction.selectedCategoriesByPool, [pool]: next }
    });
  }

  function selectAll(pool: R4Pool) {
    const all = R4_CATEGORY_CATALOG.general[pool].map((category) => category.id);
    const current = interaction.selectedCategoriesByPool[pool];
    const next = all.every((id) => current.includes(id)) ? [] : all;
    onInteractionChange({
      selectedCategoriesByPool: { ...interaction.selectedCategoriesByPool, [pool]: next }
    });
  }

  function selectedCount(pool: R4Pool): number {
    return interaction.mode === "adult"
      ? getR4EligibleRecords("adult", pool, difficulty, []).length
      : getR4EligibleRecords("general", pool, difficulty, interaction.selectedCategoriesByPool[pool]).length;
  }

  if (!isPlaying) {
    return (
      <section className="r4-setup-card">
        <div className="r4-setup-step">
          <span className="r4-step-number">01</span>
          <div className="r4-step-content">
            <div className="r4-section-heading">
              <h2>{text(language, "โหมดเนื้อหา", "Content mode")}</h2>
              <span>{text(language, "เลือกชุดเนื้อหา", "Choose a content pool")}</span>
            </div>
            <div className="r4-choice-grid r4-mode-grid">
              <button type="button" className={interaction.mode === "general" ? "r4-choice selected" : "r4-choice"} aria-pressed={interaction.mode === "general"} onClick={() => onModeRequest("general")}>
                <strong>General</strong><small>{text(language, "เนื้อหาทั่วไป", "General content")}</small>
              </button>
              <button type="button" className={interaction.mode === "adult" ? "r4-choice selected" : "r4-choice"} aria-pressed={interaction.mode === "adult"} onClick={() => onModeRequest("adult")}>
                <strong>Exclusive 18+ · Adult</strong><small>{text(language, "เฉพาะผู้ร่วมเล่นที่อายุ 20 ปีขึ้นไป", "Every participant must be at least 20")}</small>
              </button>
            </div>
            {interaction.mode === "adult" && (
              <p className="r4-safety-hint" role="status">
                {adultModeAcknowledged
                  ? text(language, "ยืนยันอายุ 20+ แล้ว · เนื้อหา Adult แยกจาก General", "20+ confirmed · Adult content is isolated from General")
                  : text(language, "ต้องยืนยันว่าผู้ร่วมเล่นทุกคนอายุ 20 ปีขึ้นไปก่อนเริ่ม", "Confirm that everyone playing is at least 20 before starting")}
              </p>
            )}
          </div>
        </div>

        <div className="r4-setup-step">
          <span className="r4-step-number">02</span>
          <div className="r4-step-content">
            <div className="r4-section-heading"><h2>{text(language, "ระดับความยาก", "Difficulty")}</h2></div>
            <div className="r4-choice-grid r4-difficulty-grid">
              {DIFFICULTIES.map((value) => (
                <button key={value} type="button" className={difficulty === value ? "r4-choice selected" : "r4-choice"} aria-pressed={difficulty === value} onClick={() => onDifficultyChange(value)}>
                  <strong>{value === "basic" ? text(language, "พื้นฐาน", "Basic") : value === "medium" ? text(language, "ปานกลาง", "Medium") : text(language, "สูง", "High")}</strong>
                </button>
              ))}
            </div>
            <p className="r4-difficulty-explainer">
              {interaction.mode === "adult"
                ? difficulty === "basic"
                  ? text(language, "เนื้อหา Adult ชัดเจนตั้งแต่ข้อแรก ทั้งเรื่องจูบ ความใกล้ชิด ความชอบ และประสบการณ์ผู้ใหญ่", "Adult subject matter from the very first card: kissing, intimacy, preferences and adult relationship experiences.")
                  : difficulty === "medium"
                    ? text(language, "เจาะเรื่องบนเตียง การสัมผัส จูบ นวด ความต้องการทางเพศ และความชอบส่วนตัวมากขึ้น", "More direct bedroom topics, intimate touch, kissing, massage, sexual desires and personal preferences.")
                    : text(language, "ระดับเข้มข้นที่สุด ถามตรงเรื่องความชอบ จินตนาการ sexting และกิจกรรมใกล้ชิดแบบสมัครใจ โดยไม่ใช้คำบรรยายโจ่งแจ้ง", "The most direct level: preferences, fantasies, sexting and consensual intimate dares, while remaining non-graphic.")
                : difficulty === "basic"
                  ? text(language, "คำถามเข้าใจง่ายและคำท้าสนุก ๆ ที่เริ่มเล่นได้ทันที", "Easy-to-follow questions and playful dares.")
                  : difficulty === "medium"
                    ? text(language, "เรื่องส่วนตัวและกิจกรรมที่ท้าทายให้เปิดใจมากขึ้น", "More personal prompts and challenges that invite openness.")
                    : text(language, "คำถามและคำท้าที่กล้า เปิดเผย และท้าทายขึ้น", "Bolder, more revealing questions and challenges.")}
            </p>
          </div>
        </div>

        <div className="r4-setup-step">
          <span className="r4-step-number">03</span>
          <div className="r4-step-content">
            <div className="r4-section-heading"><h2>{text(language, "รูปแบบการเล่น", "Play style")}</h2></div>
            <div className="r4-choice-grid r4-style-grid">
              {([
                ["truth-only", text(language, "จริงอย่างเดียว", "Truth Only"), text(language, "สุ่มเฉพาะคำถาม", "Questions only")],
                ["dare-only", text(language, "กล้าอย่างเดียว", "Dare Only"), text(language, "สุ่มเฉพาะคำท้า", "Challenges only")],
                ["random-mix", text(language, "สุ่มผสม", "Random Mix"), text(language, "จริง/กล้า โอกาส 50:50", "Equal 50:50 chance")]
              ] as [R4PlayStyle, string, string][]).map(([value, label, description]) => (
                <button key={value} type="button" className={interaction.playStyle === value ? "r4-choice selected" : "r4-choice"} aria-pressed={interaction.playStyle === value} onClick={() => onInteractionChange({ playStyle: value, mixContinuation: value === "random-mix" ? "balanced" : null })}>
                  <strong>{label}</strong><small>{description}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="r4-setup-step">
          <span className="r4-step-number">04</span>
          <div className="r4-step-content">
            <div className="r4-section-heading">
              <h2>{text(language, "เลือกหมวดหมู่", "Categories")}</h2>
              {interaction.mode === "general" && <span>{text(language, "เลือกได้หลายหมวด", "Multi-select")}</span>}
            </div>
            {interaction.mode === "adult" ? (
              <div className="r4-adult-pool-hint">
                <strong>{text(language, "รวมทุกหมวด Adult อัตโนมัติ", "All Adult categories are included")}</strong>
                <p>
                  {selectedRequiredPools.map((pool) => text(
                    language,
                    pool === "truth" ? "ความจริง 5 หมวด" : "คำท้า 5 หมวด",
                    pool === "truth" ? "All 5 Adult Truth categories" : "All 5 Adult Dare categories"
                  )).join(" · ")}
                </p>
                <small>{text(language, "ไม่มีตัวเลือกหมวดย่อย และไม่มีการแสดงตัวอย่างเนื้อหาก่อนเริ่ม", "No subcategory selector or content preview is shown before play.")}</small>
              </div>
            ) : (
              <div className="r4-category-groups">
                {selectedRequiredPools.map((pool) => {
                  const categories = R4_CATEGORY_CATALOG.general[pool];
                  const allSelected = categories.every((category) => interaction.selectedCategoriesByPool[pool].includes(category.id));
                  return (
                    <div className="r4-category-group" key={pool}>
                      <div className="r4-category-heading">
                        <strong>{poolTitle(pool)}</strong>
                        <div>
                          <span>{selectedCount(pool)} {text(language, "รายการที่เข้าเกณฑ์", "eligible cards")}</span>
                          <button type="button" className="r4-text-button" onClick={() => selectAll(pool)}>{allSelected ? text(language, "ยกเลิกทั้งหมด", "Deselect all") : text(language, "เลือกทั้งหมด", "Select all")}</button>
                        </div>
                      </div>
                      <div className="r4-category-grid">
                        {categories.map((category) => {
                          const checked = interaction.selectedCategoriesByPool[pool].includes(category.id);
                          return (
                            <button type="button" key={category.id} className={checked ? "r4-category-option selected" : "r4-category-option"} aria-pressed={checked} onClick={() => toggleCategory(pool, category.id)}>
                              <span>{category.icon}</span><strong>{category.label[language]}</strong><small>{checked ? "✓" : "+"}</small>
                            </button>
                          );
                        })}
                      </div>
                      {interaction.selectedCategoriesByPool[pool].length === 0 && <p className="r4-validation-hint">{text(language, "เลือกอย่างน้อย 1 หมวดเพื่อเริ่มเกม", "Select at least one category to start.")}</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="r4-setup-start">
          <div>
            <strong>{text(language, "พร้อมเริ่มเกมหรือยัง?", "Ready to play?")}</strong>
            <small>{text(language, "ระบบจะยังไม่สุ่มหรือใช้เนื้อหาจนกว่าจะเปิดการ์ดใบแรก", "No content is drawn or consumed until the first card is opened.")}</small>
          </div>
          <button type="button" className="button primary" disabled={!validCategories} onClick={onStart}>{text(language, "เริ่มเกม", "Start game")} →</button>
        </div>
      </section>
    );
  }

  const snapshot = interaction.currentCardSnapshot;
  const category = snapshot ? R4_CATEGORY_CATALOG[snapshot.mode][snapshot.pool].find((item) => item.id === snapshot.category) : null;
  const poolName = snapshot?.pool === "truth" ? text(language, "จริง · TRUTH", "TRUTH · จริง") : text(language, "กล้า · DARE", "DARE · กล้า");
  const difficultyName = difficulty === "basic" ? text(language, "พื้นฐาน", "Basic") : difficulty === "medium" ? text(language, "ปานกลาง", "Medium") : text(language, "สูง", "High");

  function startFirstDraw() {
    if (busy.current || interaction.phase !== "ready") return;
    busy.current = true;
    onDrawNext();
  }

  function drawFollowingCard() {
    if (busy.current || interaction.phase !== "displayed") return;
    busy.current = true;
    setFlipped(false);
    nextTimer.current = window.setTimeout(() => {
      nextTimer.current = null;
      onDrawNext();
    }, 260);
  }

  const exhaustionText = interaction.exhaustedPools.length === 2
    ? text(language, "เนื้อหาทั้งสองชุดใช้ครบแล้ว", "Both content pools are exhausted")
    : interaction.exhaustedPools[0] === "truth"
      ? text(language, "ใช้คำถามจริงครบแล้ว", "The Truth pool is exhausted")
      : text(language, "ใช้คำท้าครบแล้ว", "The Dare pool is exhausted");

  return (
    <section className="r4-play-card">
      <div className="r4-play-heading">
        <div>
          <span className="eyebrow">{text(language, "โต๊ะการ์ด", "CARD TABLE")}</span>
          <h2>{text(language, "จริงหรือกล้า", "Truth or Dare")}</h2>
        </div>
        <div className="r4-play-tags"><span>{interaction.mode === "adult" ? "Adult · 20+" : "General"}</span><span>{difficultyName}</span><span>{interaction.playStyle === "truth-only" ? "Truth Only" : interaction.playStyle === "dare-only" ? "Dare Only" : "Random Mix"}</span></div>
      </div>

      <div className="r4-card-stage">
        <button
          type="button"
          className={flipped ? "r4-card is-flipped" : "r4-card"}
          onClick={startFirstDraw}
          disabled={interaction.phase !== "ready" || busy.current}
          aria-label={text(language, "แตะเพื่อเปิดการ์ด", "Tap to draw a card")}
        >
          <span className="r4-card-inner">
            <span className="r4-card-back">
              <span className="r4-card-back-mark">1Z</span>
              <span className="r4-card-back-title">TRUTH <i>OR</i> DARE</span>
              <span className="r4-card-back-hint">{text(language, "แตะเพื่อเปิดการ์ดใบแรก", "Tap to draw your first card")}</span>
            </span>
            <span className="r4-card-front">
              {snapshot && (
                <>
                  <span className={snapshot.pool === "truth" ? "r4-card-type truth" : "r4-card-type dare"}>{poolName}</span>
                  {category && <span className="r4-card-category">{category.icon} {category.label[language]}</span>}
                  {snapshot.title && <strong className="r4-card-title">{snapshot.title[language]}</strong>}
                  <span className="r4-card-prompt">{snapshot.prompt[language]}</span>
                  {snapshot.details && <span className="r4-card-details">{snapshot.details[language]}</span>}
                  {snapshot.durationSeconds !== null && <span className="r4-card-duration">⏱ {snapshot.durationSeconds} {text(language, "วินาที", "seconds")}</span>}
                  {snapshot.consentNote && <span className="r4-card-consent">{snapshot.consentNote[language]}</span>}
                  <span className="r4-card-id">{text(language, "การ์ด", "CARD")} · {snapshot.id.slice(-5).toUpperCase()}</span>
                </>
              )}
            </span>
          </span>
        </button>
      </div>

      {interaction.phase === "ready" && !snapshot && <p className="r4-card-instruction">{text(language, "แตะการ์ดเพื่อสุ่มและเปิดใบแรก", "Tap the card to draw and reveal the first prompt.")}</p>}
      {interaction.phase === "revealing" && <p className="r4-card-instruction" role="status">{text(language, "กำลังเปิดการ์ด...", "Revealing card...")}</p>}
      {interaction.phase === "displayed" && (
        <button type="button" className="button primary r4-next-card" disabled={busy.current} onClick={drawFollowingCard}>{text(language, "เปิดการ์ดใบถัดไป", "Draw next card")} →</button>
      )}

      <div className="r4-history-status">
        <span>{text(language, "รอบจริง", "Truth cycle")}: {interaction ? interaction.truthCycle : 1}</span>
        <span>{text(language, "รอบกล้า", "Dare cycle")}: {interaction ? interaction.dareCycle : 1}</span>
        <button type="button" className="r4-text-button" onClick={() => onExhaustionAction("exit")}>{text(language, "ออกจากเกม", "Exit game")}</button>
      </div>

      {interaction.phase === "pool-exhausted" && (
        <div className="r4-modal-backdrop" role="presentation">
          <section className="r4-exhaustion-modal" role="dialog" aria-modal="true" aria-labelledby="r4-exhaustion-title">
            <span className="eyebrow">{text(language, "เนื้อหาครบชุด", "POOL EXHAUSTED")}</span>
            <h2 id="r4-exhaustion-title">{exhaustionText}</h2>
            <p>{text(language, "เลือกเริ่มรอบใหม่เฉพาะชุดที่หมด หรือเล่นต่อด้วยอีกชุดโดยไม่ล้างประวัติเดิม", "Restart only an exhausted pool, or continue with the other pool without clearing its history.")}</p>
            <div className="r4-exhaustion-actions">
              {interaction.exhaustedPools.includes("truth") && (
                <button type="button" className="button primary" onClick={() => onExhaustionAction("restart-truth")}>{text(language, "เริ่มรอบจริงใหม่", "Restart Truth cycle")}</button>
              )}
              {interaction.exhaustedPools.includes("dare") && (
                <button type="button" className="button primary" onClick={() => onExhaustionAction("restart-dare")}>{text(language, "เริ่มรอบกล้าใหม่", "Restart Dare cycle")}</button>
              )}
              {interaction.remainingPool && (
                <button type="button" className="button secondary" onClick={() => onExhaustionAction(interaction.remainingPool === "truth" ? "continue-truth" : "continue-dare")}>
                  {interaction.remainingPool === "truth" ? text(language, "เล่นเฉพาะจริงต่อ", "Continue Truth only") : text(language, "เล่นเฉพาะกล้าต่อ", "Continue Dare only")}
                </button>
              )}
              <button type="button" className="button subtle" onClick={() => onExhaustionAction("exit")}>{text(language, "ออกจากเกม", "Exit game")}</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
