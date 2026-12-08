import { useMemo, useState } from "react";
import type { Difficulty, Language, LocalizedText } from "../../v3/model";
import {
  R7_CATEGORY_CATALOG, R7_CONTEXTS, R7_DEPTHS, R7_DIFFICULTY_DESCRIPTIONS,
  type DeepTalkInteraction, type R7Context, type R7Mode
} from "../../v3/games/r7DeepTalkTypes";
import { getR7EligibleRecords } from "../../v3/games/r7DeepTalkEngine";
import "./DeepTalkGame.css";

interface DeepTalkGameProps {
  language: Language;
  difficulty: Difficulty;
  interaction: DeepTalkInteraction;
  selectedCategories: string[];
  adultModeAcknowledged: boolean;
  currentContentId: string | null;
  currentContentSnapshot: LocalizedText | null;
  usedContentIds: string[];
  cycleNumber: number;
  isPlaying: boolean;
  onModeRequest: (mode: R7Mode) => void;
  onContextChange: (context: R7Context) => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onDepthChange: (depth: DeepTalkInteraction["depth"]) => void;
  onCategoriesChange: (categories: string[]) => void;
  onAdult18PlusAcknowledged: (acknowledged: boolean) => void;
  onStart: () => void;
  onDrawNext: () => void;
  onRestartCycle: () => void;
  onExit: () => void;
}

const t = (language: Language, th: string, en: string) => language === "th" ? th : en;

export default function DeepTalkGame({
  language, difficulty, interaction, selectedCategories, adultModeAcknowledged,
  currentContentId, currentContentSnapshot, usedContentIds, cycleNumber, isPlaying,
  onModeRequest, onContextChange, onDifficultyChange, onDepthChange,
  onCategoriesChange, onAdult18PlusAcknowledged, onStart, onDrawNext, onRestartCycle, onExit
}: DeepTalkGameProps) {
  const [confirm18PlusOpen, setConfirm18PlusOpen] = useState(false);
  const categories = R7_CATEGORY_CATALOG[interaction.mode];
  const adult18PlusId = "g9-adult-18-plus";
  const has18Plus = interaction.mode === "adult" && selectedCategories.includes(adult18PlusId);

  const eligible = useMemo(() => getR7EligibleRecords({
    mode: interaction.mode,
    context: interaction.context,
    difficulty,
    depth: interaction.depth,
    selectedCategories,
    adultModeAcknowledged: interaction.mode === "general" || adultModeAcknowledged,
    adult18PlusAcknowledged: !has18Plus || interaction.adult18PlusAcknowledged
  }), [interaction.mode, interaction.context, interaction.depth, interaction.adult18PlusAcknowledged, difficulty, selectedCategories, adultModeAcknowledged, has18Plus]);

  const remaining = eligible.filter((record) => !usedContentIds.includes(record.id)).length;
  const canStart = selectedCategories.length > 0
    && eligible.length > 0
    && (interaction.mode !== "adult" || adultModeAcknowledged)
    && (!has18Plus || interaction.adult18PlusAcknowledged);

  function toggleCategory(categoryId: string) {
    const selected = selectedCategories.includes(categoryId);
    if (categoryId === adult18PlusId && !selected && !interaction.adult18PlusAcknowledged) {
      setConfirm18PlusOpen(true);
      return;
    }
    const next = selected ? selectedCategories.filter((id) => id !== categoryId) : [...selectedCategories, categoryId];
    onCategoriesChange(next);
    if (categoryId === adult18PlusId && selected) onAdult18PlusAcknowledged(false);
  }

  if (isPlaying) {
    if (interaction.revealState === "pool-exhausted") {
      return (
        <section className="r7-play-card r7-exhausted" aria-live="polite">
          <span className="eyebrow">{t(language, "หมดคำถามในชุดนี้แล้ว", "SELECTION EXHAUSTED")}</span>
          <h2>{t(language, "คุยครบทุกข้อในชุดที่เลือกแล้ว", "You have reached the end of this selection.")}</h2>
          <p>{t(language, "เริ่มรอบคำถามใหม่ได้ หรือกลับไปหน้าแรกโดยไม่เปลี่ยนประวัติเกมอื่น", "Start a fresh G9 cycle or leave for Home. Other game histories stay untouched.")}</p>
          <div className="r7-actions">
            <button className="button primary" onClick={onRestartCycle}>{t(language, "เริ่มรอบคำถามใหม่", "Start a new question cycle")}</button>
            <button className="button subtle" onClick={onExit}>{t(language, "ออกจากเกม", "Exit game")}</button>
          </div>
        </section>
      );
    }
    return (
      <section className="r7-gameplay">
        <div className="r7-gameplay-meta">
          <span>{R7_CONTEXTS.find((item) => item.id === interaction.context)?.label[language]}</span>
          <span>{R7_DEPTHS.find((item) => item.id === interaction.depth)?.label[language]}</span>
          <span>{t(language, "รอบ", "Cycle")} {cycleNumber}</span>
        </div>
        <article className="r7-question-card" aria-live="polite">
          {currentContentId && currentContentSnapshot ? (
            <>
              <span className="eyebrow">{t(language, "คำถามชวนคุย", "DEEP TALK PROMPT")}</span>
              <h2>{currentContentSnapshot[language]}</h2>
              <small>{categories.find((item) => item.id === selectedCategories.find((id) => id === categories.find((cat) => cat.id === id)?.id))?.label[language] ?? t(language, "บทสนทนา", "Conversation")}</small>
            </>
          ) : (
            <>
              <span className="eyebrow">{t(language, "พร้อมเริ่มบทสนทนา", "READY TO TALK")}</span>
              <h2>{t(language, "เปิดคำถามแรก แล้วเริ่มคุยกันได้เลย", "Reveal the first question and start talking.")}</h2>
              <p>{t(language, "ทุกคนตอบได้ตามความสมัครใจ จะเงียบหรือไม่ตอบก็ได้ แอปไม่บันทึกคำตอบ", "Anyone may answer freely. Staying quiet or declining is fine; the app records no answers.")}</p>
            </>
          )}
        </article>
        <div className="r7-gameplay-footer">
          <span>{t(language, "เหลือ", "Remaining")} {remaining} {t(language, "ข้อ", "prompts")}</span>
          <button className="button primary" onClick={onDrawNext}>
            {currentContentId ? t(language, "คำถามถัดไป", "Next question") : t(language, "เปิดคำถามแรก", "Reveal first question")} →
          </button>
        </div>
        <p className="r7-voluntary-note">{t(language, "ไม่จำเป็นต้องตอบทุกข้อ ไม่มีการบันทึกคำตอบหรือระบุตัวบุคคล", "No one has to answer every prompt. Answers and participant identities are never recorded.")}</p>
      </section>
    );
  }

  return (
    <section className="r7-setup-card">
      <div className="r7-setup-heading">
        <span className="eyebrow">{t(language, "ตั้งค่าบทสนทนา", "CONVERSATION SETUP")}</span>
        <p>{t(language, "ความยากและความลึกเป็นคนละตัวเลือก เลือกให้เหมาะกับวงสนทนา", "Difficulty and depth are separate choices. Set each independently for your conversation.")}</p>
      </div>

      <section className="r7-setup-section">
        <h2>{t(language, "1. โหมดเนื้อหา", "1. Content mode")}</h2>
        <div className="r7-choice-row">
          <button type="button" className={interaction.mode === "general" ? "r7-choice selected" : "r7-choice"} aria-pressed={interaction.mode === "general"} onClick={() => onModeRequest("general")}>
            <strong>General</strong><small>{t(language, "ไม่ใช่เนื้อหาผู้ใหญ่", "Non-adult conversation")}</small>
          </button>
          <button type="button" className={interaction.mode === "adult" ? "r7-choice selected" : "r7-choice"} aria-pressed={interaction.mode === "adult"} onClick={() => onModeRequest("adult")}>
            <strong>Adult · 18+</strong><small>{t(language, "ทุกคนต้องยืนยันอายุ 20 ปีขึ้นไป", "Everyone must confirm they are 20+")}</small>
          </button>
        </div>
        {interaction.mode === "adult" && (
          <p className="r7-notice" role="status">
            {adultModeAcknowledged
              ? t(language, "ยืนยันอายุ 20+ แล้ว · เนื้อหา Adult แยกจาก General", "20+ confirmed · Adult content is separate from General.")
              : t(language, "ต้องยืนยันอายุ 20+ ของผู้ร่วมเล่นทุกคนก่อนเริ่ม", "Every participant must confirm they are at least 20 before starting.")}
          </p>
        )}
      </section>

      <section className="r7-setup-section">
        <h2>{t(language, "2. บริบทความสัมพันธ์", "2. Conversation context")}</h2>
        <div className="r7-context-grid">
          {R7_CONTEXTS.map((context) => (
            <button key={context.id} type="button" className={interaction.context === context.id ? "r7-option selected" : "r7-option"} aria-pressed={interaction.context === context.id} onClick={() => onContextChange(context.id)}>
              <strong>{context.label[language]}</strong><small>{context.description[language]}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="r7-setup-section">
        <h2>{t(language, "3. ระดับความยาก", "3. Difficulty")}</h2>
        <div className="r7-choice-row">
          {(["basic","medium","high"] as const).map((value) => (
            <button key={value} type="button" className={difficulty === value ? "r7-choice selected" : "r7-choice"} aria-pressed={difficulty === value} onClick={() => onDifficultyChange(value)}>
              <strong>{value === "basic" ? t(language, "พื้นฐาน", "Basic") : value === "medium" ? t(language, "ปานกลาง", "Medium") : t(language, "สูง", "High")}</strong>
            </button>
          ))}
        </div>
        <p className="r7-description">{R7_DIFFICULTY_DESCRIPTIONS[interaction.mode][difficulty][language]}</p>
      </section>

      <section className="r7-setup-section">
        <h2>{t(language, "4. ระดับความลึก", "4. Conversation depth")}</h2>
        <div className="r7-depth-grid">
          {R7_DEPTHS.map((depth) => (
            <button key={depth.id} type="button" className={interaction.depth === depth.id ? "r7-option selected" : "r7-option"} aria-pressed={interaction.depth === depth.id} onClick={() => onDepthChange(depth.id)}>
              <strong>{depth.label[language]}</strong><small>{depth.description[language]}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="r7-setup-section">
        <div className="r7-section-head">
          <h2>{t(language, "5. เลือกหมวดหมู่", "5. Choose categories")}</h2>
          <span>{t(language, "เลือกได้หลายหมวด", "Multi-select")}</span>
        </div>
        <div className="r7-category-grid">
          {categories.map((category) => {
            const selected = selectedCategories.includes(category.id);
            return (
              <button key={category.id} type="button" className={selected ? "r7-category selected" : "r7-category"} aria-pressed={selected} onClick={() => toggleCategory(category.id)}>
                <span>{category.icon}</span><strong>{category.label[language]}</strong><small>{selected ? "✓" : "+"}</small>
              </button>
            );
          })}
        </div>
        {interaction.mode === "adult" && has18Plus && (
          <p className={interaction.adult18PlusAcknowledged ? "r7-notice" : "r7-notice warning"} role="status">
            {interaction.adult18PlusAcknowledged
              ? t(language, "ยืนยันหมวด 18+ แล้ว", "18+ category confirmed.")
              : t(language, "หมวด 18+ ต้องยืนยันแยกก่อนเปิดคำถาม", "The 18+ category requires a separate acknowledgement before its prompts can appear.")}
          </p>
        )}
        <p className="r7-pool-count">{t(language, "มีคำถามตรงตามตัวเลือก", "Prompts matching this selection")}: {eligible.length}</p>
      </section>

      <div className="r7-setup-footer">
        <p>{t(language, "ตอบตามความสมัครใจ ไม่ต้องเปิดเผยข้อมูลส่วนตัว ไม่บันทึกคำตอบ และไม่มีคะแนน", "Answers are voluntary. No private information, answers or scores are collected.")}</p>
        <button className="button primary" onClick={onStart} disabled={!canStart}>{t(language, "เริ่มบทสนทนา", "Start conversation")} →</button>
      </div>

      {confirm18PlusOpen && (
        <div className="r7-modal-backdrop" role="presentation">
          <section className="r7-modal" role="dialog" aria-modal="true" aria-labelledby="r7-18-title">
            <span className="eyebrow">18+ CATEGORY</span>
            <h2 id="r7-18-title">{t(language, "ยืนยันการเปิดหมวด 18+", "Confirm the 18+ category")}</h2>
            <p>{t(language, "หมวดนี้มีคำถามผู้ใหญ่ที่ตรงและเฉพาะเจาะจงมากขึ้น ต้องการเปิดหมวดนี้หรือไม่? การยืนยันไม่ใช่ข้อผูกมัดให้ตอบคำถามใด", "This category contains more direct, specific adult questions. Do you want to enable it? Confirmation does not obligate anyone to answer.")}</p>
            <div className="r7-actions">
              <button className="button subtle" onClick={() => setConfirm18PlusOpen(false)}>{t(language, "ยกเลิก", "Cancel")}</button>
              <button className="button primary" onClick={() => {
                onAdult18PlusAcknowledged(true);
                onCategoriesChange([...selectedCategories, adult18PlusId]);
                setConfirm18PlusOpen(false);
              }}>{t(language, "ยืนยันเปิดหมวด", "Confirm category")}</button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
