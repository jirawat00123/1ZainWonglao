# G1 V4 — Owner Sample Content Review

- Status: Approved by Product Owner — 9 December 2026
- Based on: G1 V4 Specification Revision 1
- Tracking: `feature/v4-phase-1-foundation`, PR #17
- Total: 36 bilingual sample prompts, six packs × six categories
- Master Standard reference: `docs/product/master-safety-rules-and-editorial-specification.md` at approved commit `45b4d96bd5598473697a434c666993bcadb42da4`

## 1. How to review this sample

These are representative samples, not the completed production packs. They are intended to establish the tone, category fit, Duo/Group separation, difficulty progression, and Thai/English equivalence before the remaining 324 records are written.

Owner-approved stake mapping:
- Basic: 1 shot.
- Medium: 2 shots.
- High: finish the glass.

Where a task has an explicit time limit, the proposed `timerSeconds` value is shown in the table. Tasks without a timer show “—”. The timer is a display/countdown aid only; the application does not record success, failure, completion, winner, loser, or drinking outcome.

The owner-provided GRP_B and DUO_M samples are retained as the reference baseline. The Group High examples use the later confirmed High mapping (“finish the glass”), superseding the earlier “3 shots” label.

## 2. Duo · Basic — 1 shot

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| DUO_B_01 | Duel | ผลัดกันพูดชื่อเมนูกับแกล้มคนละอย่าง ห้ามซ้ำ ใครคิดไม่ทันใน 3 วินาที รับไป 1 ช็อต! | Take turns naming drinking snacks without repeating. Hesitate for 3 seconds and take 1 shot! | 3 |
| DUO_B_02 | Quick Reflex | อีกฝ่ายพูดคำว่า “ชนแก้ว!” ตอนไหนก็ได้ ให้แตะโต๊ะทันที ใครแตะช้ากว่า รับไป 1 ช็อต! | Your partner can shout “Cheers!” at any moment. Tap the table immediately; the slower person takes 1 shot! | — |
| DUO_B_03 | Chaos Rule | จนกว่าจะหมุนรอบถัดไป เวลาถือแก้วต้องใช้มือข้างที่ไม่ถนัด เผลอใช้มือถนัด รับไป 1 ช็อต! | Until the next spin, hold your glass with your non-dominant hand. Use your dominant hand by mistake and take 1 shot! | — |
| DUO_B_04 | Partner Challenge | ผลัดกันพูดคำชมให้อีกฝ่ายคนละ 1 อย่าง ห้ามซ้ำ ใครคิดไม่ออกภายใน 3 วินาที รับไป 1 ช็อต! | Take turns giving each other one compliment without repeating. Run out of ideas within 3 seconds and take 1 shot! | 3 |
| DUO_B_05 | Solo Skill Challenge | คนที่หมุนวงล้อต้องบอกชื่อจังหวัดไทยให้ได้ 5 จังหวัดภายใน 10 วินาที ห้ามซ้ำ ทำไม่ได้ รับไป 1 ช็อต! | The person who spun the wheel must name 5 Thai provinces within 10 seconds, with no repeats. Fail and take 1 shot! | 10 |
| DUO_B_06 | Luck / Wildcard | พร้อมกันทายว่าอีกฝ่ายจะชูนิ้วกี่นิ้วจาก 1–5 แล้วนับ 1–2–3 เปิดมือ ใครทายผิด รับไป 1 ช็อต! | Both guess how many fingers the other will show, from 1 to 5. Count 1–2–3 and reveal; whoever guesses wrong takes 1 shot! | — |

## 3. Duo · Medium — 2 shots

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| DUO_M_01 | Duel | จ้องตาอีกฝ่ายห้ามกะพริบพร้อมทำหน้าตาย ใครกะพริบตาหรือหลุดยิ้มก่อน รับไป 2 ช็อต! | Have a staring contest with a straight face. First one to blink or smile takes 2 shots! | — |
| DUO_M_02 | Quick Reflex | ผลัดกันนับ 1–15 แต่ห้ามพูดเลขที่มีเลข 3 หรือหาร 3 ลงตัว ให้ตบโต๊ะแทน พลาดรับไป 2 ช็อต! | Take turns counting from 1 to 15. Clap instead of saying any number containing 3 or divisible by 3. Make a mistake and take 2 shots! | — |
| DUO_M_03 | Chaos Rule | ตลอด 1 นาทีนี้ ห้ามพูดคำว่า “ใช่” “ไม่” หรือ “โอเค” ใครเผลอหลุดพูด รับไป 2 ช็อต! | For one minute, nobody may say “yes,” “no,” or “okay.” Slip up and take 2 shots! | 60 |
| DUO_M_04 | Partner Challenge | เล่าเรื่องวีรกรรมตอนเมาที่พีคที่สุดของตัวเอง 1 เรื่อง ถ้าอีกฝ่ายโหวตว่ายังไม่พีคพอ รับไป 2 ช็อต! | Share your wildest drunk story. If your partner votes that it is not wild enough, take 2 shots! | — |
| DUO_M_05 | Solo Skill Challenge | นั่งบนเก้าอี้ ยกเท้าข้างหนึ่งขึ้น แล้วหลับตานับ 1 ถึง 10 ในใจ ถ้าเท้าแตะพื้นก่อน รับไป 2 ช็อต! | Sit on a chair, lift one foot, close your eyes, and count to 10 silently. Put your foot down early and take 2 shots! | — |
| DUO_M_06 | Luck / Wildcard | ทายว่าในกระเป๋าสตางค์ของอีกฝ่ายมีธนบัตรชนิดใดมากที่สุด เจ้าของกระเป๋าเลือกเปิดให้ดูเฉพาะธนบัตรหรือเก็บเป็นความลับก็ได้ ทายผิดรับไป 2 ช็อต! | Guess which banknote denomination your partner has the most of. They may choose to show only their banknotes or keep the answer private. Guess wrong and take 2 shots! | — |

## 4. Duo · High — Finish the glass

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| DUO_H_01 | Duel | เป่ายิ้งฉุบแข่งกันแบบชนะ 2 ใน 3 ตา ใครแพ้รับบทปิดแก้ว! ถ้าเสมอให้เล่นตานั้นใหม่ | Play best-of-three rock-paper-scissors. The loser finishes their glass! Replay any tied round. | — |
| DUO_H_02 | Quick Reflex | อีกฝ่ายสั่ง “ขึ้น” หรือ “ลง” แต่ต้องทำตรงข้ามให้ได้ 10 คำสั่งติด ใครทำผิดก่อนรับบทปิดแก้ว! | Your partner calls “up” or “down”; you must do the opposite for 10 calls in a row. Make a mistake and finish your glass! | — |
| DUO_H_03 | Chaos Rule | ตลอด 1 นาที ห้ามพูดคำว่า “ใช่” “ไม่” “โอเค” และห้ามหัวเราะ ใครหลุดอย่างใดอย่างหนึ่งรับบทปิดแก้ว! | For one minute, do not say “yes,” “no,” or “okay,” and do not laugh. Break any rule and finish your glass! | 60 |
| DUO_H_04 | Partner Challenge | สบตาอีกฝ่ายแล้วกระซิบประโยคจีบที่ทำให้อีกฝ่ายใจเต้นภายใน 10 วินาที ถ้าไม่เล่นภารกิจนี้ รับบทปิดแก้วแทน | Look your partner in the eyes and whisper a line that makes their heart race within 10 seconds. Choose not to do the challenge and finish your glass instead. | 10 |
| DUO_H_05 | Solo Skill Challenge | พูดประโยค “เช้าฟาดผัดฟัก เย็นฟาดฟักผัด” ให้ถูก 3 รอบติดกันภายใน 5 วินาที พลาดรับบทปิดแก้ว! | Say “Unique New York” correctly 3 times in a row within 5 seconds. Stumble and finish your glass! | 5 |
| DUO_H_06 | Luck / Wildcard | ซ่อนนิ้ว 0–5 พร้อมกัน แล้วทายว่าผลรวมเป็นเลขคู่หรือเลขคี่ ใครทายผิดรับบทปิดแก้ว! | Both hide 0–5 fingers, then guess whether the total will be even or odd. Guess wrong and finish your glass! | — |

## 5. Group · Basic — 1 shot

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| GRP_B_01 | Duel | เลือกคู่แข่ง 1 คน ผลัดกันพูดชื่อ “เมนูกับแกล้ม” ห้ามซ้ำ ใครคิดไม่ทันใน 3 วินาที จัดไป 1 ช็อต! | Pick one opponent. Take turns naming drinking snacks without repeating. Hesitate for 3 seconds and take 1 shot! | 3 |
| GRP_B_02 | Quick Reflex | คนกดสุ่มพูดคำว่า “ชนแก้ว!” ตอนไหนก็ได้ คนที่ยกแก้วช้าที่สุดในวง ดื่ม 1 ช็อต! | The spinner yells “Cheers!” at any moment. The last person to raise their glass takes 1 shot! | — |
| GRP_B_03 | Chaos Rule | จนกว่าจะหมุนรอบถัดไป ทุกคนต้องใช้ “มือข้างที่ไม่ถนัด” ถือแก้วเท่านั้น ใครเผลอใช้มือถนัด โดน 1 ช็อต! | Until the next spin, everyone must hold their glass with their non-dominant hand. Slip up and take 1 shot! | — |
| GRP_B_04 | Neighbor Challenge | หันไปหาคนทางขวา แล้วผลัดกันพูดคำชมคนละ 1 อย่าง ห้ามซ้ำ ใครคิดไม่ออกก่อน ดื่ม 1 ช็อต! | Turn to the person on your right. Trade compliments without repeating. The first person who runs out of ideas takes 1 shot! | — |
| GRP_B_05 | Solo Skill Challenge | บอกชื่อ “ยี่ห้อเบียร์หรือเหล้า” ให้ได้ 5 ยี่ห้อภายใน 10 วินาที ทำไม่ได้ จัดไป 1 ช็อต! | Name 5 beer or liquor brands within 10 seconds. Fail and take 1 shot! | 10 |
| GRP_B_06 | Luck / Wildcard | ทุกคนชี้ไปที่คนที่ “น่าจะเมาคนแรกในคืนนี้” พร้อมกัน ใครโดนชี้เยอะสุด ดื่ม 1 ช็อต! | Everyone points at who they think will “get drunk first tonight.” Whoever gets the most votes takes 1 shot! | — |

## 6. Group · Medium — 2 shots

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| GRP_M_01 | Duel | เลือกคู่แข่ง 1 คน ผลัดกันพูดชื่อจังหวัดที่มีทะเล ห้ามซ้ำ ใครคิดไม่ทันใน 3 วินาที รับไป 2 ช็อต! | Choose one opponent. Take turns naming coastal provinces without repeating. Hesitate for 3 seconds and take 2 shots! | 3 |
| GRP_M_02 | Quick Reflex | ภายใน 10 วินาที คนหมุนวงล้อเรียก “ซ้าย” “ขวา” “บน” หรือ “ล่าง” ทุกคนต้องชี้ไปทิศตรงข้าม ใครพลาดก่อนรับไป 2 ช็อต! | Within 10 seconds, the spinner calls “left,” “right,” “up,” or “down.” Everyone must point in the opposite direction. First mistake takes 2 shots! | 10 |
| GRP_M_03 | Chaos Rule | จนกว่าจะหมุนรอบถัดไป ห้ามเรียกชื่อเล่นของใครในวง ต้องใช้คำเรียกอื่นแทน ใครเผลอหลุดรับไป 2 ช็อต! | Until the next spin, nobody may use anyone’s nickname. Use another way to address them. Slip up and take 2 shots! | — |
| GRP_M_04 | Neighbor Challenge | ให้คนทางขวาถามคำถามหนึ่งข้อ ต้องตอบให้ได้ภายใน 5 วินาทีโดยใช้ไม่เกิน 3 คำ ตอบไม่ทันรับไป 2 ช็อต! | Let the person on your right ask one question. Answer within 5 seconds using no more than 3 words. Fail and take 2 shots! | 5 |
| GRP_M_05 | Solo Skill Challenge | บอกชื่อภาพยนตร์ให้ได้ 7 เรื่องภายใน 15 วินาที ห้ามซ้ำ ทำไม่ได้รับไป 2 ช็อต! | Name 7 movies within 15 seconds without repeating any. Fail and take 2 shots! | 15 |
| GRP_M_06 | Luck / Wildcard | ทุกคนเลือกในใจว่าจะเป็นเลขคู่หรือเลขคี่ แล้วชูนิ้วพร้อมกัน คนที่เลือกฝั่งส่วนน้อยรับไป 2 ช็อต! | Everyone secretly chooses even or odd, then shows their fingers at the same time. Whoever picked the less common side takes 2 shots! | — |

## 7. Group · High — Finish the glass

| ID | Category | ภารกิจภาษาไทย (TH) | Task in English (EN) | timerSeconds |
|---|---|---|---|---:|
| GRP_H_01 | Duel | ท้าคนทางซ้ายเป่ายิ้งฉุบ 1 ตา ใครแพ้รับบทปิดแก้ว! ถ้าออกเหมือนกันให้เป่ายิ้งฉุบใหม่ | Challenge the person on your left to rock-paper-scissors. The loser finishes their glass! If it is a tie, play again. | — |
| GRP_H_02 | Quick Reflex | ทุกคนวางนิ้วชี้บนโต๊ะรอบแก้วกลาง คนหมุนพูด “ขึ้น” ให้ยกนิ้วออก พูด “ลง” ให้แตะโต๊ะไว้ ใครทำผิดจังหวะรับบทปิดแก้ว! | Everyone places one index finger on the table around the centre glass. The spinner says “Up” to lift a finger and “Down” to keep it on the table. React incorrectly and finish your glass! | — |
| GRP_H_03 | Chaos Rule | จนกว่าจะจบรอบถัดไป ห้ามพูดชื่อเล่นของใครในวงเลย ใครหลุดเรียกชื่อเพื่อนรับบทปิดแก้ว! | Until the next round ends, nobody may say anyone’s nickname. Slip up and say one, and finish your glass! | — |
| GRP_H_04 | Neighbor Challenge | ให้คนทางขวาตั้งคำถาม “จริงหรือท้า” 1 ข้อ ถ้าไม่กล้าตอบหรือไม่กล้าทำ รับบทปิดแก้วแทน! | The person on your right gives you one “Truth or Dare.” Choose not to answer or perform it, and finish your glass instead! | — |
| GRP_H_05 | Solo Skill Challenge | พูดประโยค “เช้าฟาดผัดฟัก เย็นฟาดฟักผัด” 3 รอบติดกันภายใน 5 วินาที ลิ้นพันหรือพูดผิด รับบทปิดแก้ว! | Say “Unique New York” 3 times fast within 5 seconds. Stumble and finish your glass! | 5 |
| GRP_H_06 | Luck / Wildcard | ทุกคนเลือกเปิดเปอร์เซ็นต์แบตมือถือของตัวเองพร้อมกัน คนที่แบตเหลือน้อยที่สุด ณ วินาทีนี้รับบทปิดแก้ว! | Everyone chooses to show their own phone battery percentage at the same time. Whoever has the lowest battery right now finishes their glass! | — |

## 8. Review checklist for the Product Owner

Please review the following before approving these examples as the content baseline:

- [ ] The six-category split is correct: Partner Challenge for Duo and Neighbor Challenge for Group.
- [ ] The task tone is lively, direct, varied, and suitable for the intended private adult party setting.
- [ ] Basic / Medium / High complexity is meaningfully different.
- [ ] The drink-stake mapping is correct: 1 shot / 2 shots / finish the glass.
- [ ] Thai and English preserve the same task, time limit, condition, and stake.
- [ ] The proposed countdown values match the wording.
- [ ] The owner-provided reference examples are preserved where possible; the Group High examples follow the later High stake mapping.
- [ ] Any wording, category, timer, or task-design corrections are listed before the full 360-record packs are authored.

## 9. Product Owner decision — G1 content classification

**Option A approved on 9 December 2026.** All six G1 V4 packs use an adult-party tone and are intended for the private adult-party setting, while every record keeps `isNSFW: false` to match the existing V4 G1 schema and validator. G1 has no separate Adult selector, no extra Adult pack, and no in-app age-confirmation screen. The field value is a schema-compatibility requirement for G1 and must not be read as an audience-age assurance or a claim that the content is intended for minors. Do not introduce `isNSFW: true` records into these packs unless the Product Owner separately changes this decision.
