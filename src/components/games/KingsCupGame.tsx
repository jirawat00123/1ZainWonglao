import { useEffect, useRef } from "react";
import type { Difficulty, Language } from "../../v3/model";
import type { KingsCupInteraction, R6FinalRoute, R6Mode } from "../../v3/games/r6KingsCupTypes";
import "./KingsCupGame.css";

interface KingsCupGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: KingsCupInteraction;
  adultModeAcknowledged: boolean;
  isPlaying: boolean;
  onModeRequest: (mode: R6Mode) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onStart: () => void;
  onDrawNext: () => void;
  onRevealComplete: () => void;
  onFinalRoute: (route: R6FinalRoute) => void;
  onExit: () => void;
}

const SUIT_SYMBOLS: Record<string, string> = {
  spades: "♠",
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣"
};

function text(language: Language, th: string, en: string): string {
  return language === "th" ? th : en;
}

function difficultyLabel(difficulty: Difficulty, language: Language): string {
  const labels: Record<Difficulty, { th: string; en: string }> = {
    basic: { th: "พื้นฐาน", en: "Basic" },
    medium: { th: "ปานกลาง", en: "Medium" },
    high: { th: "สูง", en: "High" }
  };
  return labels[difficulty][language];
}

export default function KingsCupGame({
  language,
  difficulty,
  interaction,
  adultModeAcknowledged,
  isPlaying,
  onModeRequest,
  onDifficultyChange,
  onStart,
  onDrawNext,
  onRevealComplete,
  onFinalRoute,
  onExit
}: KingsCupGameProps) {
  const completionRef = useRef<string | null>(null);
  const snapshot = interaction.currentCardSnapshot;
  const remainingCount = Math.max(0, interaction.deckOrder.length - interaction.drawnCardIds.length);
  const suit = snapshot ? SUIT_SYMBOLS[snapshot.suit] : "";
  const isRedSuit = snapshot?.suit === "hearts" || snapshot?.suit === "diamonds";
  const showCard = snapshot !== null;
  const isFinalScreen = interaction.phase === "final-king";
  const isDeckComplete = interaction.phase === "deck-complete";

  useEffect(() => {
    if (interaction.phase !== "revealing" || !snapshot) {
      completionRef.current = null;
      return;
    }
    const key = snapshot.cardId;
    if (completionRef.current === key) return;
    completionRef.current = key;
    const timer = window.setTimeout(() => onRevealComplete(), 620);
    return () => window.clearTimeout(timer);
  }, [interaction.phase, snapshot?.cardId, onRevealComplete]);

  if (!isPlaying) {
    return (
      <section className="r6-setup-card">
        <div className="r6-setup-heading">
          <span className="eyebrow">PHASE R6 · G8</span>
          <h2>{text(language, "King's Cup", "King's Cup")}</h2>
          <p>{text(language, "หยิบไพ่เสมือน 52 ใบ สับหนึ่งครั้ง แล้วเปิดทีละใบ", "A virtual 52-card deck. Shuffle once, then reveal one card at a time.")}</p>
        </div>

        <div className="r6-setup-step">
          <strong>{text(language, "1. เลือกโหมด", "1. Choose a mode")}</strong>
          <div className="r6-choice-grid r6-mode-grid">
            <button type="button" className={interaction.mode === "general" ? "r6-choice selected" : "r6-choice"} aria-pressed={interaction.mode === "general"} onClick={() => onModeRequest("general")}>
              <strong>General</strong>
              <small>{text(language, "เนื้อหาทั่วไป ไม่ใช่เนื้อหาผู้ใหญ่", "Non-adult party prompts.")}</small>
            </button>
            <button type="button" className={interaction.mode === "adult" ? "r6-choice selected" : "r6-choice"} aria-pressed={interaction.mode === "adult"} onClick={() => onModeRequest("adult")}>
              <strong>Adult · 18+</strong>
              <small>{text(language, "สำหรับผู้ร่วมเล่นอายุ 20 ปีขึ้นไป", "For participants aged 20 and above.")}</small>
            </button>
          </div>
          {interaction.mode === "adult" && (
            <p className="r6-safety-hint">{adultModeAcknowledged
              ? text(language, "ยืนยันอายุ 20+ แล้ว เนื้อหา Adult แยกจาก General", "20+ acknowledgement saved. Adult content is isolated from General.")
              : text(language, "ก่อนเริ่ม ระบบจะให้ยืนยันว่าผู้ร่วมเล่นทุกคนอายุ 20 ปีขึ้นไป", "Before starting, confirm that everyone playing is at least 20 years old.")}</p>
          )}
        </div>

        <div className="r6-setup-step">
          <strong>{text(language, "2. เลือกระดับความยาก", "2. Choose difficulty")}</strong>
          <div className="r6-choice-grid r6-difficulty-grid">
            {(["basic", "medium", "high"] as const).map((value) => (
              <button type="button" key={value} className={difficulty === value ? "r6-choice selected" : "r6-choice"} aria-pressed={difficulty === value} onClick={() => onDifficultyChange(value)}>
                <strong>{difficultyLabel(value, language)}</strong>
                <small>{value === "basic"
                  ? text(language, "คำสั่งสั้น เข้าใจง่าย", "Clear, straightforward prompts.")
                  : value === "medium"
                    ? text(language, "ท้าทายและเจาะจงขึ้น", "More expressive and specific.")
                    : text(language, interaction.mode === "adult" ? "ตรงและเข้มข้นที่สุดในกรอบที่ปลอดภัย" : "กล้าและจัดจ้านขึ้น แต่ยังไม่ใช่ Adult", interaction.mode === "adult" ? "Most direct mature tone within safety limits." : "Bolder, but still non-adult.")}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="r6-deck-summary">
          <div><strong>52</strong><span>{text(language, "ใบต่อสำรับ", "cards per deck")}</span></div>
          <div><strong>4</strong><span>{text(language, "ดอกไพ่", "suits")}</span></div>
          <div><strong>13</strong><span>{text(language, "หน้าไพ่", "ranks")}</span></div>
        </div>

        <div className="r6-setup-footnote">
          <p>{text(language, "ไม่มีหมวดย่อย ไพ่ถูกสับรวมทั้งสำรับ จั่วแล้วไม่ซ้ำ และบันทึกสำรับเดิมไว้เล่นต่อได้", "No subcategories. The full deck is shuffled, drawn cards never repeat, and the exact deck can be resumed later.")}</p>
          <button type="button" className="button primary" onClick={onStart}>{text(language, "เริ่มสับและเล่น", "Shuffle & Start")} →</button>
        </div>
      </section>
    );
  }

  return (
    <section className="r6-play-card">
      <header className="r6-play-heading">
        <div>
          <span className="eyebrow">G8 · KING'S CUP</span>
          <h2>King's Cup</h2>
        </div>
        <div className="r6-tags">
          <span>{interaction.mode === "adult" ? "Adult · 20+" : "General"}</span>
          <span>{difficultyLabel(difficulty, language)}</span>
        </div>
      </header>

      <div className="r6-progress">
        <div className="r6-progress-metric">
          <strong>{remainingCount}/52</strong>
          <span>{text(language, "ใบที่เหลือ", "remaining")}</span>
        </div>
        <div className="r6-progress-metric r6-king-counter">
          <strong>{interaction.kingCount}/4</strong>
          <span>{text(language, "King", "Kings")}</span>
        </div>
        {interaction.questionMasterActive && <span className="r6-role-pill">Q · QUESTION MASTER</span>}
      </div>

      {!showCard ? (
        <div className="r6-card-stage">
          <div className="r6-card-back">
            <div className="r6-card-back-mark">♛</div>
            <strong>KING'S CUP</strong>
            <span>{text(language, "สำรับพร้อมแล้ว", "Deck shuffled and ready")}</span>
          </div>
        </div>
      ) : (
        <div className="r6-card-stage">
          <article className={(interaction.phase === "revealing" ? "r6-card is-revealing" : "r6-card is-revealed") + (isRedSuit ? " red-suit" : "")} aria-live="polite">
            <div className="r6-card-corner r6-card-corner-top"><strong>{snapshot.rank}</strong><span>{suit}</span></div>
            <div className="r6-card-content">
              <div className="r6-card-rank-mark">{suit}</div>
              <span className="r6-card-archetype">{snapshot.title[language]}</span>
              <p className="r6-card-instruction">{snapshot.instruction[language]}</p>
              {snapshot.consentNote && <p className="r6-card-consent"><strong>{text(language, "ความยินยอม", "CONSENT")}</strong>{snapshot.consentNote[language]}</p>}
              {snapshot.rank === "Q" && <span className="r6-card-special">{text(language, "Question Master ทำหน้าที่ต่อจนกว่าจะเปิด Q ใบถัดไป", "Question Master remains active until the next Queen.")}</span>}
              {snapshot.rank === "K" && <span className="r6-card-special">{text(language, "King", "King")} {interaction.kingCount}/4</span>}
            </div>
            <div className="r6-card-corner r6-card-corner-bottom"><strong>{snapshot.rank}</strong><span>{suit}</span></div>
          </article>
        </div>
      )}

      {interaction.phase === "deck-ready" && (
        <button type="button" className="button primary r6-draw-button" onClick={onDrawNext}>{text(language, "เปิดไพ่ใบแรก", "Draw first card")} →</button>
      )}
      {interaction.phase === "revealing" && <p className="r6-status" role="status">{text(language, "กำลังเปิดไพ่...", "Revealing card...")}</p>}
      {interaction.phase === "card-revealed" && (
        <button type="button" className="button primary r6-draw-button" onClick={onDrawNext}>{text(language, "จั่วไพ่ใบถัดไป", "Draw next card")} →</button>
      )}
      {interaction.phase === "deck-ready" && <p className="r6-status">{text(language, "แตะปุ่มเพื่อเปิดไพ่จากสำรับที่สับไว้แล้ว", "Tap to reveal the next card from the shuffled deck.")}</p>}

      {isFinalScreen && (
        <div className="r6-final-panel" role="dialog" aria-modal="true" aria-labelledby="r6-final-title">
          <span className="eyebrow">4/4 KINGS · DECK FINALE</span>
          <h2 id="r6-final-title">Final King's Cup</h2>
          <p>{text(language, "เปิด King ครบ 4 ใบแล้ว เลือกปิดเกมตามบรรยากาศของวงได้ทั้งสองแบบ", "All four Kings have appeared. Choose either ending to match the group's mood.")}</p>
          <div className="r6-final-options">
            <button type="button" className="r6-final-option" onClick={() => onFinalRoute("kings-cup")}>
              <span>🥂</span>
              <strong>King's Cup</strong>
              <small>{text(language, "ยกแก้วชนกัน จิบเล็กน้อยตามสมัครใจ เลือกน้ำหรือไม่ดื่มก็ได้", "Raise a shared toast. A small sip is optional; water or no drink is fine.")}</small>
            </button>
            <button type="button" className="r6-final-option" onClick={() => onFinalRoute("final-challenge")}>
              <span>♛</span>
              <strong>Final Challenge</strong>
              <small>{text(language, "เปิดภารกิจปิดท้ายของสำรับนี้", "Reveal this deck's closing challenge.")}</small>
            </button>
          </div>
          <button type="button" className="r6-final-skip" onClick={() => onFinalRoute(null)}>{text(language, "จบโดยไม่ทำกิจกรรม", "End without an activity")}</button>
        </div>
      )}

      {isDeckComplete && (
        <div className="r6-final-panel r6-complete-panel" role="status">
          <span className="eyebrow">DECK COMPLETE · 4/4 KINGS</span>
          <h2>{text(language, "จบสำรับแล้ว", "Deck complete")}</h2>
          {interaction.finalRoute === "kings-cup" ? (
            <p>{text(language, "วงเลือก King's Cup แล้ว การดื่มเป็นทางเลือกเสมอ ไม่มีข้อกำหนดให้ดื่มให้หมดแก้ว", "The group selected King's Cup. Drinking is always optional; nobody has to finish a cup.")}</p>
          ) : interaction.finalRoute === "final-challenge" ? (
            <p>{snapshot?.finalChallenge?.[language] ?? text(language, "ภารกิจปิดท้ายสำเร็จแล้ว", "The final challenge is complete.")}</p>
          ) : (
            <p>{text(language, "วงเลือกจบสำรับโดยไม่ทำกิจกรรมเพิ่มเติม", "The group ended the deck without another activity.")}</p>
          )}
          <button type="button" className="button primary r6-draw-button" onClick={onExit}>{text(language, "กลับไปเลือกเกม", "Back to games")} →</button>
        </div>
      )}

      <footer className="r6-play-footer">
        <span>{text(language, "สำรับ", "Deck")} #{interaction.deckCycle}</span>
        <span>{interaction.drawnCardIds.length}/52 {text(language, "เปิดแล้ว", "drawn")}</span>
        <button type="button" className="r6-text-button" onClick={onExit}>{text(language, "ออกจากเกม", "Exit game")}</button>
      </footer>
    </section>
  );
}
