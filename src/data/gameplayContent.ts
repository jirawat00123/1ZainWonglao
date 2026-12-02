export type ContentCategoryId = "general" | "friends" | "love" | "humor" | "secrets";

export interface GameContentItem {
  id: string;
  gameId: "never-have-i-ever" | "most-likely-to";
  category: ContentCategoryId;
  difficulty: "basic" | "medium" | "high";
  text: { th: string; en: string };
}

export const CONTENT_CATEGORIES: Array<{
  id: ContentCategoryId;
  label: { th: string; en: string };
}> = [
  { id: "general", label: { th: "ทั่วไป", en: "General" } },
  { id: "friends", label: { th: "เพื่อน", en: "Friends" } },
  { id: "love", label: { th: "ความรัก", en: "Love" } },
  { id: "humor", label: { th: "สายฮา", en: "Humor" } },
  { id: "secrets", label: { th: "ความลับ", en: "Secrets" } }
];

// Starter packs for the first playable slice. Additional approved pack entries
// are added in subsequent Phase 3 content batches.
export const GAME_CONTENT: GameContentItem[] = [
  { id:"nhi-general-01", gameId:"never-have-i-ever", category:"general", difficulty:"basic", text:{th:"ฉันไม่เคยตื่นสายจนเกือบพลาดนัดสำคัญ",en:"I have never overslept and almost missed an important plan."} },
  { id:"nhi-general-02", gameId:"never-have-i-ever", category:"general", difficulty:"basic", text:{th:"ฉันไม่เคยลืมว่าตัวเองเดินเข้ามาในห้องเพื่อจะทำอะไร",en:"I have never forgotten why I walked into a room."} },
  { id:"nhi-general-03", gameId:"never-have-i-ever", category:"general", difficulty:"medium", text:{th:"ฉันไม่เคยเดินทางไปสถานที่ใหม่โดยไม่ได้วางแผนล่วงหน้า",en:"I have never traveled somewhere new without planning ahead."} },
  { id:"nhi-general-04", gameId:"never-have-i-ever", category:"general", difficulty:"medium", text:{th:"ฉันไม่เคยลองทำอาหารเมนูใหม่แล้วออกมาดีกว่าที่คิด",en:"I have never tried a new recipe that turned out better than expected."} },
  { id:"nhi-general-05", gameId:"never-have-i-ever", category:"general", difficulty:"high", text:{th:"ฉันไม่เคยตัดสินใจครั้งใหญ่โดยไม่ปรึกษาใครเลย",en:"I have never made a major decision without asking anyone for advice."} },

  { id:"nhi-friends-01", gameId:"never-have-i-ever", category:"friends", difficulty:"basic", text:{th:"ฉันไม่เคยเรียกชื่อเพื่อนผิดทั้งที่รู้จักกันมานาน",en:"I have never called a longtime friend by the wrong name."} },
  { id:"nhi-friends-02", gameId:"never-have-i-ever", category:"friends", difficulty:"basic", text:{th:"ฉันไม่เคยหัวเราะจนหยุดไม่ได้เพราะมุกที่มีแค่กลุ่มเราเข้าใจ",en:"I have never laughed uncontrollably at an inside joke."} },
  { id:"nhi-friends-03", gameId:"never-have-i-ever", category:"friends", difficulty:"medium", text:{th:"ฉันไม่เคยแอบจัดเซอร์ไพรส์วันเกิดให้เพื่อน",en:"I have never secretly planned a birthday surprise for a friend."} },
  { id:"nhi-friends-04", gameId:"never-have-i-ever", category:"friends", difficulty:"medium", text:{th:"ฉันไม่เคยออกเดินทางกับเพื่อนแบบตัดสินใจกันในวันเดียว",en:"I have never gone on a spontaneous same-day trip with friends."} },
  { id:"nhi-friends-05", gameId:"never-have-i-ever", category:"friends", difficulty:"high", text:{th:"ฉันไม่เคยกลับไปคืนดีกับเพื่อนหลังจากไม่ได้คุยกันนาน",en:"I have never reconciled with a friend after a long silence."} },

  { id:"nhi-love-01", gameId:"never-have-i-ever", category:"love", difficulty:"basic", text:{th:"ฉันไม่เคยแอบยิ้มเมื่อเห็นข้อความจากคนที่ชอบ",en:"I have never smiled secretly after seeing a message from my crush."} },
  { id:"nhi-love-02", gameId:"never-have-i-ever", category:"love", difficulty:"basic", text:{th:"ฉันไม่เคยจำรายละเอียดเล็ก ๆ ของคนที่ชอบได้แม่น",en:"I have never remembered tiny details about someone I liked."} },
  { id:"nhi-love-03", gameId:"never-have-i-ever", category:"love", difficulty:"medium", text:{th:"ฉันไม่เคยเป็นฝ่ายเริ่มบอกความรู้สึกก่อน",en:"I have never been the first to confess my feelings."} },
  { id:"nhi-love-04", gameId:"never-have-i-ever", category:"love", difficulty:"medium", text:{th:"ฉันไม่เคยวางแผนเดตอย่างตั้งใจเพื่อทำให้อีกฝ่ายประทับใจ",en:"I have never carefully planned a date to impress someone."} },
  { id:"nhi-love-05", gameId:"never-have-i-ever", category:"love", difficulty:"high", text:{th:"ฉันไม่เคยให้โอกาสความสัมพันธ์อีกครั้งหลังจากจบไปแล้ว",en:"I have never given a relationship a second chance after it ended."} },

  { id:"nhi-humor-01", gameId:"never-have-i-ever", category:"humor", difficulty:"basic", text:{th:"ฉันไม่เคยโบกมือให้คนที่จริง ๆ แล้วไม่ได้ทักเรา",en:"I have never waved back at someone who was not waving at me."} },
  { id:"nhi-humor-02", gameId:"never-have-i-ever", category:"humor", difficulty:"basic", text:{th:"ฉันไม่เคยพูดกับตัวเองหน้ากระจกเหมือนกำลังให้สัมภาษณ์",en:"I have never practiced an interview while talking to myself in the mirror."} },
  { id:"nhi-humor-03", gameId:"never-have-i-ever", category:"humor", difficulty:"medium", text:{th:"ฉันไม่เคยส่งข้อความผิดกลุ่มแล้วรีบลบ",en:"I have never sent a message to the wrong group and rushed to delete it."} },
  { id:"nhi-humor-04", gameId:"never-have-i-ever", category:"humor", difficulty:"medium", text:{th:"ฉันไม่เคยแกล้งทำเป็นเข้าใจทั้งที่ฟังไม่ทัน",en:"I have never pretended to understand when I had missed the explanation."} },
  { id:"nhi-humor-05", gameId:"never-have-i-ever", category:"humor", difficulty:"high", text:{th:"ฉันไม่เคยหัวเราะในเวลาที่ไม่ควรหัวเราะแล้วหยุดไม่ได้",en:"I have never laughed at the worst possible moment and been unable to stop."} },

  { id:"nhi-secrets-01", gameId:"never-have-i-ever", category:"secrets", difficulty:"basic", text:{th:"ฉันไม่เคยเก็บของชิ้นเล็ก ๆ ไว้เพราะมีความหมายทางใจ",en:"I have never kept a small object because it meant a lot to me."} },
  { id:"nhi-secrets-02", gameId:"never-have-i-ever", category:"secrets", difficulty:"basic", text:{th:"ฉันไม่เคยมีเพลงหนึ่งเพลงที่ฟังเฉพาะตอนอยู่คนเดียว",en:"I have never had a song that I only listen to when I am alone."} },
  { id:"nhi-secrets-03", gameId:"never-have-i-ever", category:"secrets", difficulty:"medium", text:{th:"ฉันไม่เคยเขียนข้อความยาวมากแล้วสุดท้ายไม่ได้ส่ง",en:"I have never written a very long message and decided not to send it."} },
  { id:"nhi-secrets-04", gameId:"never-have-i-ever", category:"secrets", difficulty:"medium", text:{th:"ฉันไม่เคยมีความฝันแปลก ๆ ที่ยังจำได้จนถึงวันนี้",en:"I have never had a strange dream that I still remember today."} },
  { id:"nhi-secrets-05", gameId:"never-have-i-ever", category:"secrets", difficulty:"high", text:{th:"ฉันไม่เคยเก็บความรู้สึกบางอย่างไว้เพราะยังไม่พร้อมเล่า",en:"I have never kept a feeling to myself because I was not ready to talk about it."} },

  { id:"mlt-general-01", gameId:"most-likely-to", category:"general", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะวางแผนทริปให้ทุกคน",en:"Who is most likely to plan a trip for everyone?"} },
  { id:"mlt-general-02", gameId:"most-likely-to", category:"general", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะจำวันเกิดของทุกคนได้",en:"Who is most likely to remember everyone's birthday?"} },
  { id:"mlt-general-03", gameId:"most-likely-to", category:"general", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะลองงานอดิเรกใหม่ก่อนใคร",en:"Who is most likely to try a new hobby before anyone else?"} },
  { id:"mlt-general-04", gameId:"most-likely-to", category:"general", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะเอาตัวรอดได้ดีเมื่อแผนเปลี่ยนกะทันหัน",en:"Who is most likely to adapt well when plans suddenly change?"} },
  { id:"mlt-general-05", gameId:"most-likely-to", category:"general", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะเริ่มต้นสิ่งใหม่ด้วยตัวเอง",en:"Who is most likely to start something completely new on their own?"} },

  { id:"mlt-friends-01", gameId:"most-likely-to", category:"friends", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะเป็นคนชวนเพื่อนออกไปข้างนอก",en:"Who is most likely to invite everyone out?"} },
  { id:"mlt-friends-02", gameId:"most-likely-to", category:"friends", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะถ่ายรูปหมู่แล้วส่งให้ทุกคน",en:"Who is most likely to take a group photo and share it with everyone?"} },
  { id:"mlt-friends-03", gameId:"most-likely-to", category:"friends", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะรู้ว่าเพื่อนกำลังไม่สบายใจ",en:"Who is most likely to notice when a friend is having a hard time?"} },
  { id:"mlt-friends-04", gameId:"most-likely-to", category:"friends", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะจัดปาร์ตี้ให้กลุ่ม",en:"Who is most likely to organize a party for the group?"} },
  { id:"mlt-friends-05", gameId:"most-likely-to", category:"friends", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะเดินทางไกลเพื่อไปหาเพื่อน",en:"Who is most likely to travel a long way to visit a friend?"} },

  { id:"mlt-love-01", gameId:"most-likely-to", category:"love", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะส่งข้อความหวาน ๆ ก่อน",en:"Who is most likely to send a sweet message first?"} },
  { id:"mlt-love-02", gameId:"most-likely-to", category:"love", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะจำวันครบรอบได้",en:"Who is most likely to remember an anniversary?"} },
  { id:"mlt-love-03", gameId:"most-likely-to", category:"love", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะวางแผนเดตสุดพิเศษ",en:"Who is most likely to plan a special date?"} },
  { id:"mlt-love-04", gameId:"most-likely-to", category:"love", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะพูดขอโทษก่อนหลังทะเลาะกัน",en:"Who is most likely to apologize first after an argument?"} },
  { id:"mlt-love-05", gameId:"most-likely-to", category:"love", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะกล้าพูดเรื่องอนาคตของความสัมพันธ์ก่อน",en:"Who is most likely to bring up the future of a relationship first?"} },

  { id:"mlt-humor-01", gameId:"most-likely-to", category:"humor", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะหัวเราะกับมุกของตัวเอง",en:"Who is most likely to laugh at their own joke?"} },
  { id:"mlt-humor-02", gameId:"most-likely-to", category:"humor", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะหลงทางแม้ใช้แผนที่",en:"Who is most likely to get lost even while using a map?"} },
  { id:"mlt-humor-03", gameId:"most-likely-to", category:"humor", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะเต้นกลางวงโดยไม่ต้องเปิดเพลง",en:"Who is most likely to start dancing without any music?"} },
  { id:"mlt-humor-04", gameId:"most-likely-to", category:"humor", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะส่งสติกเกอร์แทนคำตอบทุกครั้ง",en:"Who is most likely to answer every message with a sticker?"} },
  { id:"mlt-humor-05", gameId:"most-likely-to", category:"humor", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะกลายเป็นมีมของกลุ่ม",en:"Who is most likely to become the group's favorite meme?"} },

  { id:"mlt-secrets-01", gameId:"most-likely-to", category:"secrets", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะมีเพลย์ลิสต์ลับที่ไม่เคยเปิดให้ใครฟัง",en:"Who is most likely to have a secret playlist they never share?"} },
  { id:"mlt-secrets-02", gameId:"most-likely-to", category:"secrets", difficulty:"basic", text:{th:"ใครมีโอกาสมากที่สุดที่จะเก็บของที่ระลึกจากอดีตไว้",en:"Who is most likely to keep souvenirs from the past?"} },
  { id:"mlt-secrets-03", gameId:"most-likely-to", category:"secrets", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะมีเรื่องเซอร์ไพรส์ที่ยังไม่เคยเล่า",en:"Who is most likely to have a surprise story they have never told?"} },
  { id:"mlt-secrets-04", gameId:"most-likely-to", category:"secrets", difficulty:"medium", text:{th:"ใครมีโอกาสมากที่สุดที่จะเขียนบันทึกส่วนตัวเป็นประจำ",en:"Who is most likely to keep a personal journal?"} },
  { id:"mlt-secrets-05", gameId:"most-likely-to", category:"secrets", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะมีเป้าหมายใหญ่ที่ยังไม่บอกใคร",en:"Who is most likely to have a big goal they have not told anyone about?"} }
];

export function getContentPack(gameId: string, category: ContentCategoryId) {
  return GAME_CONTENT.filter((item) => item.gameId === gameId && item.category === category);
}

export function getAvailableCategories(gameId: string) {
  return CONTENT_CATEGORIES.filter((category) =>
    GAME_CONTENT.some((item) => item.gameId === gameId && item.category === category.id)
  );
}
