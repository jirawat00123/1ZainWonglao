export type ContentCategoryId = string;

export interface GameContentItem {
  id: string;
  gameId: string;
  category: ContentCategoryId;
  difficulty: "basic" | "medium" | "high";
  text: { th: string; en: string };
  promptType?: "truth" | "dare";
  options?: { th: string[]; en: string[] };
  correctOptionIndex?: number;
  explanation?: { th: string; en: string };
}

export const CONTENT_CATEGORIES: Array<{
  id: ContentCategoryId;
  label: { th: string; en: string };
}> = [
  { id: "general", label: { th: "ทั่วไป", en: "General" } },
  { id: "friends", label: { th: "เพื่อน", en: "Friends" } },
  { id: "love", label: { th: "ความรัก", en: "Love" } },
  { id: "humor", label: { th: "สายฮา", en: "Humor" } },
  { id: "secrets", label: { th: "ความลับ", en: "Secrets" } },
  { id: "science", label: { th: "วิทยาศาสตร์", en: "Science" } },
  { id: "history", label: { th: "ประวัติศาสตร์", en: "History" } },
  { id: "geography", label: { th: "ภูมิศาสตร์", en: "Geography" } },
  { id: "technology", label: { th: "เทคโนโลยี", en: "Technology" } },
  { id: "entertainment", label: { th: "บันเทิง", en: "Entertainment" } },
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
  { id:"mlt-secrets-05", gameId:"most-likely-to", category:"secrets", difficulty:"high", text:{th:"ใครมีโอกาสมากที่สุดที่จะมีเป้าหมายใหญ่ที่ยังไม่บอกใคร",en:"Who is most likely to have a big goal they have not told anyone about?"} },

  { id: "td-general-truth-01", gameId: "truth-or-dare", category: "general", difficulty: "basic", promptType: "truth", text: { th: "เรื่องเล็ก ๆ อะไรที่ทำให้คุณมีความสุขได้เสมอ?", en: "What small thing can always make you happy?" } },
  { id: "td-general-truth-02", gameId: "truth-or-dare", category: "general", difficulty: "basic", promptType: "truth", text: { th: "ทักษะอะไรที่คุณอยากเรียนรู้ในปีนี้?", en: "What skill would you like to learn this year?" } },
  { id: "td-general-truth-03", gameId: "truth-or-dare", category: "general", difficulty: "medium", promptType: "truth", text: { th: "การตัดสินใจครั้งไหนที่คุณภูมิใจที่สุด?", en: "Which decision are you most proud of?" } },
  { id: "td-general-truth-04", gameId: "truth-or-dare", category: "general", difficulty: "medium", promptType: "truth", text: { th: "นิสัยอะไรของตัวเองที่คุณกำลังพยายามปรับปรุง?", en: "What personal habit are you trying to improve?" } },
  { id: "td-general-truth-05", gameId: "truth-or-dare", category: "general", difficulty: "high", promptType: "truth", text: { th: "มีเป้าหมายอะไรที่คุณยังไม่กล้าลงมือทำ และเพราะอะไร?", en: "What goal have you not dared to pursue yet, and why?" } },

  { id: "td-general-dare-01", gameId: "truth-or-dare", category: "general", difficulty: "basic", promptType: "dare", text: { th: "พูดคำชมให้ผู้เล่นทางซ้าย 1 อย่าง", en: "Give the player on your left one genuine compliment." } },
  { id: "td-general-dare-02", gameId: "truth-or-dare", category: "general", difficulty: "basic", promptType: "dare", text: { th: "ทำท่าทางดีใจเหมือนได้รับข่าวดีเป็นเวลา 10 วินาที", en: "Act delighted as if you just received great news for 10 seconds." } },
  { id: "td-general-dare-03", gameId: "truth-or-dare", category: "general", difficulty: "medium", promptType: "dare", text: { th: "เล่าเรื่องธรรมดา ๆ ด้วยน้ำเสียงผู้ประกาศข่าว", en: "Tell an ordinary story in a news reporter's voice." } },
  { id: "td-general-dare-04", gameId: "truth-or-dare", category: "general", difficulty: "medium", promptType: "dare", text: { th: "ให้ผู้เล่นเลือกคำหนึ่งคำ แล้วแต่งประโยคตลกที่มีคำนั้น", en: "Let another player choose a word, then make a funny sentence with it." } },
  { id: "td-general-dare-05", gameId: "truth-or-dare", category: "general", difficulty: "high", promptType: "dare", text: { th: "โฆษณาสิ่งของใกล้ตัวราวกับเป็นสินค้าสุดล้ำ 20 วินาที", en: "Advertise a nearby object as if it were an amazing invention for 20 seconds." } },

  { id: "td-friends-truth-01", gameId: "truth-or-dare", category: "friends", difficulty: "basic", promptType: "truth", text: { th: "เพื่อนแบบไหนที่คุณอยากมีอยู่ในชีวิต?", en: "What kind of friend do you want in your life?" } },
  { id: "td-friends-truth-02", gameId: "truth-or-dare", category: "friends", difficulty: "basic", promptType: "truth", text: { th: "ความทรงจำกับกลุ่มเพื่อนเรื่องไหนที่ทำให้คุณยิ้มได้?", en: "Which memory with your friends still makes you smile?" } },
  { id: "td-friends-truth-03", gameId: "truth-or-dare", category: "friends", difficulty: "medium", promptType: "truth", text: { th: "คุณเคยเข้าใจเพื่อนผิดแล้วมารู้ทีหลังหรือไม่?", en: "Have you ever misunderstood a friend and realized it later?" } },
  { id: "td-friends-truth-04", gameId: "truth-or-dare", category: "friends", difficulty: "medium", promptType: "truth", text: { th: "คุณคิดว่าตัวเองเป็นเพื่อนที่ดีตรงเรื่องใด?", en: "In what way do you think you are a good friend?" } },
  { id: "td-friends-truth-05", gameId: "truth-or-dare", category: "friends", difficulty: "high", promptType: "truth", text: { th: "มีเรื่องอะไรที่คุณอยากขอบคุณเพื่อนแต่ยังไม่เคยพูด?", en: "What would you like to thank a friend for but have never said?" } },

  { id: "td-friends-dare-01", gameId: "truth-or-dare", category: "friends", difficulty: "basic", promptType: "dare", text: { th: "ทำท่าเลียนแบบเพื่อนในวงแบบเป็นมิตรให้ทุกคนทาย", en: "Do a friendly impression of someone in the group for everyone to guess." } },
  { id: "td-friends-dare-02", gameId: "truth-or-dare", category: "friends", difficulty: "basic", promptType: "dare", text: { th: "ตั้งฉายาน่ารัก ๆ ให้ผู้เล่นหนึ่งคน", en: "Give one player a friendly, positive nickname." } },
  { id: "td-friends-dare-03", gameId: "truth-or-dare", category: "friends", difficulty: "medium", promptType: "dare", text: { th: "เล่าความประทับใจแรกที่มีต่อคนในวงหนึ่งคน", en: "Share your first impression of one person in the group." } },
  { id: "td-friends-dare-04", gameId: "truth-or-dare", category: "friends", difficulty: "medium", promptType: "dare", text: { th: "ให้ทุกคนช่วยกันตั้งชื่อหนังจากเหตุการณ์ในกลุ่ม แล้วอ่านชื่อออกเสียง", en: "Have the group invent a movie title about your group and announce it dramatically." } },
  { id: "td-friends-dare-05", gameId: "truth-or-dare", category: "friends", difficulty: "high", promptType: "dare", text: { th: "กล่าวขอบคุณผู้เล่นหนึ่งคนโดยระบุเหตุผลที่จริงใจ", en: "Thank one player and explain sincerely why you appreciate them." } },

  { id: "td-love-truth-01", gameId: "truth-or-dare", category: "love", difficulty: "basic", promptType: "truth", text: { th: "คุณชอบการแสดงความใส่ใจแบบไหนมากที่สุด?", en: "What kind of gesture makes you feel most cared for?" } },
  { id: "td-love-truth-02", gameId: "truth-or-dare", category: "love", difficulty: "basic", promptType: "truth", text: { th: "คุณคิดว่าเดตที่เรียบง่ายแต่ดีควรเป็นแบบไหน?", en: "What does a simple but great date look like to you?" } },
  { id: "td-love-truth-03", gameId: "truth-or-dare", category: "love", difficulty: "medium", promptType: "truth", text: { th: "คุณให้ความสำคัญกับอะไรที่สุดในความสัมพันธ์?", en: "What do you value most in a relationship?" } },
  { id: "td-love-truth-04", gameId: "truth-or-dare", category: "love", difficulty: "medium", promptType: "truth", text: { th: "คุณแสดงความรู้สึกดี ๆ ต่อคนสำคัญอย่างไร?", en: "How do you show affection to someone important to you?" } },
  { id: "td-love-truth-05", gameId: "truth-or-dare", category: "love", difficulty: "high", promptType: "truth", text: { th: "คุณคิดว่าบทเรียนสำคัญที่สุดที่ความรักสอนคุณคืออะไร?", en: "What is the most important lesson love has taught you?" } },

  { id: "td-love-dare-01", gameId: "truth-or-dare", category: "love", difficulty: "basic", promptType: "dare", text: { th: "ส่งรอยยิ้มอบอุ่นให้คนในวงหนึ่งคน", en: "Give someone in the group your warmest smile." } },
  { id: "td-love-dare-02", gameId: "truth-or-dare", category: "love", difficulty: "basic", promptType: "dare", text: { th: "พูดประโยคชวนเดตแบบสุภาพและสร้างสรรค์", en: "Deliver a polite and creative invitation for a date." } },
  { id: "td-love-dare-03", gameId: "truth-or-dare", category: "love", difficulty: "medium", promptType: "dare", text: { th: "แต่งกลอนสั้น ๆ 2 บรรทัดเกี่ยวกับความประทับใจ", en: "Make a two-line poem about admiration." } },
  { id: "td-love-dare-04", gameId: "truth-or-dare", category: "love", difficulty: "medium", promptType: "dare", text: { th: "บอกคุณสมบัติที่น่ารักของคนในวงหนึ่งคน", en: "Name one lovely quality of someone in the group." } },
  { id: "td-love-dare-05", gameId: "truth-or-dare", category: "love", difficulty: "high", promptType: "dare", text: { th: "พูดคำขอบคุณกับคนสำคัญในชีวิตของคุณ", en: "Say a heartfelt thank-you to someone important in your life." } },

  { id: "td-humor-truth-01", gameId: "truth-or-dare", category: "humor", difficulty: "basic", promptType: "truth", text: { th: "เรื่องเปิ่น ๆ ล่าสุดที่คุณยังขำตัวเองคืออะไร?", en: "What is the latest silly thing you did that still makes you laugh?" } },
  { id: "td-humor-truth-02", gameId: "truth-or-dare", category: "humor", difficulty: "basic", promptType: "truth", text: { th: "คุณเคยหัวเราะผิดจังหวะในสถานการณ์ไหน?", en: "When have you laughed at the wrong moment?" } },
  { id: "td-humor-truth-03", gameId: "truth-or-dare", category: "humor", difficulty: "medium", promptType: "truth", text: { th: "คำพูดติดปากอะไรของคุณที่เพื่อนชอบล้อ?", en: "What catchphrase do your friends like to tease you about?" } },
  { id: "td-humor-truth-04", gameId: "truth-or-dare", category: "humor", difficulty: "medium", promptType: "truth", text: { th: "คุณเคยเข้าใจเนื้อเพลงผิดอย่างฮา ๆ หรือไม่?", en: "Have you ever hilariously misheard song lyrics?" } },
  { id: "td-humor-truth-05", gameId: "truth-or-dare", category: "humor", difficulty: "high", promptType: "truth", text: { th: "ถ้าชีวิตคุณเป็นซิตคอม ชื่อตอนล่าสุดจะชื่อว่าอะไร?", en: "If your life were a sitcom, what would the latest episode be called?" } },

  { id: "td-humor-dare-01", gameId: "truth-or-dare", category: "humor", difficulty: "basic", promptType: "dare", text: { th: "ทำหน้าตกใจเกินจริง 5 วินาที", en: "Make an exaggerated shocked face for five seconds." } },
  { id: "td-humor-dare-02", gameId: "truth-or-dare", category: "humor", difficulty: "basic", promptType: "dare", text: { th: "พูดชื่ออาหาร 5 อย่างด้วยเสียงหุ่นยนต์", en: "Name five foods in a robot voice." } },
  { id: "td-humor-dare-03", gameId: "truth-or-dare", category: "humor", difficulty: "medium", promptType: "dare", text: { th: "ทำท่าเดินแบบตัวละครในเกมเป็นเวลา 10 วินาที", en: "Walk like a video game character for ten seconds." } },
  { id: "td-humor-dare-04", gameId: "truth-or-dare", category: "humor", difficulty: "medium", promptType: "dare", text: { th: "ร้องเพลงสุขสันต์วันเกิดโดยใช้ทำนองโอเปรา", en: "Sing Happy Birthday in an opera style." } },
  { id: "td-humor-dare-05", gameId: "truth-or-dare", category: "humor", difficulty: "high", promptType: "dare", text: { th: "พากย์เสียงเหตุการณ์ในห้องเหมือนผู้บรรยายกีฬา 20 วินาที", en: "Commentate something happening in the room like a sports announcer for 20 seconds." } },

  { id: "td-secrets-truth-01", gameId: "truth-or-dare", category: "secrets", difficulty: "basic", promptType: "truth", text: { th: "มีงานอดิเรกอะไรที่คนอื่นอาจไม่รู้ว่าคุณชอบ?", en: "What hobby might people not know you enjoy?" } },
  { id: "td-secrets-truth-02", gameId: "truth-or-dare", category: "secrets", difficulty: "basic", promptType: "truth", text: { th: "เพลงอะไรที่คุณชอบฟังแต่ไม่ค่อยเปิดให้คนอื่นฟัง?", en: "What song do you enjoy but rarely play for others?" } },
  { id: "td-secrets-truth-03", gameId: "truth-or-dare", category: "secrets", difficulty: "medium", promptType: "truth", text: { th: "ความสามารถอะไรของคุณที่คนส่วนใหญ่ยังไม่เคยเห็น?", en: "What ability of yours have most people never seen?" } },
  { id: "td-secrets-truth-04", gameId: "truth-or-dare", category: "secrets", difficulty: "medium", promptType: "truth", text: { th: "มีความฝันอะไรที่คุณเก็บไว้กับตัวเองมานาน?", en: "What dream have you kept to yourself for a long time?" } },
  { id: "td-secrets-truth-05", gameId: "truth-or-dare", category: "secrets", difficulty: "high", promptType: "truth", text: { th: "มีเรื่องไหนเกี่ยวกับตัวเองที่คุณอยากให้คนอื่นเข้าใจมากขึ้น?", en: "What is something about you that you wish others understood better?" } },

  { id: "td-secrets-dare-01", gameId: "truth-or-dare", category: "secrets", difficulty: "basic", promptType: "dare", text: { th: "บอกความสามารถเล็ก ๆ ที่คุณทำได้แต่ไม่ค่อยได้โชว์", en: "Show a small talent you rarely get to demonstrate." } },
  { id: "td-secrets-dare-02", gameId: "truth-or-dare", category: "secrets", difficulty: "basic", promptType: "dare", text: { th: "ฮัมเพลงที่คุณชอบ 5 วินาทีให้คนอื่นทาย", en: "Hum a favorite song for five seconds and let others guess." } },
  { id: "td-secrets-dare-03", gameId: "truth-or-dare", category: "secrets", difficulty: "medium", promptType: "dare", text: { th: "วาดรูปสิ่งที่คุณชอบโดยไม่บอกชื่อ แล้วให้คนอื่นทาย", en: "Draw something you like without naming it and let others guess." } },
  { id: "td-secrets-dare-04", gameId: "truth-or-dare", category: "secrets", difficulty: "medium", promptType: "dare", text: { th: "เล่าเกร็ดสนุก ๆ เกี่ยวกับตัวเองที่ไม่อ่อนไหว", en: "Share a fun, non-sensitive fact about yourself." } },
  { id: "td-secrets-dare-05", gameId: "truth-or-dare", category: "secrets", difficulty: "high", promptType: "dare", text: { th: "สร้างคำขวัญประจำตัวแล้วพูดให้ทุกคนฟัง", en: "Invent a personal motto and announce it to the group." } },

  { id: "quiz-general-01", gameId: "quiz", category: "general", difficulty: "basic", text: { th: "ดาวเคราะห์ดวงใดอยู่ใกล้ดวงอาทิตย์มากที่สุด?", en: "Which planet is closest to the Sun?" }, options: { th: ["ดาวพุธ", "ดาวศุกร์", "โลก", "ดาวอังคาร"], en: ["Mercury", "Venus", "Earth", "Mars"] }, correctOptionIndex: 0, explanation: { th: "ดาวพุธเป็นดาวเคราะห์วงในสุดของระบบสุริยะ", en: "Mercury is the innermost planet in our Solar System." } },
  { id: "quiz-general-02", gameId: "quiz", category: "general", difficulty: "basic", text: { th: "หนึ่งปีปกติมีกี่เดือน?", en: "How many months are in a usual year?" }, options: { th: ["10 เดือน", "11 เดือน", "12 เดือน", "13 เดือน"], en: ["10", "11", "12", "13"] }, correctOptionIndex: 2, explanation: { th: "หนึ่งปีปฏิทินปกติมี 12 เดือน", en: "A standard calendar year has 12 months." } },
  { id: "quiz-general-03", gameId: "quiz", category: "general", difficulty: "medium", text: { th: "มหาสมุทรที่มีพื้นที่ใหญ่ที่สุดคือมหาสมุทรใด?", en: "Which is the largest ocean by area?" }, options: { th: ["แอตแลนติก", "แปซิฟิก", "อินเดีย", "อาร์กติก"], en: ["Atlantic", "Pacific", "Indian", "Arctic"] }, correctOptionIndex: 1, explanation: { th: "มหาสมุทรแปซิฟิกมีพื้นที่มากที่สุด", en: "The Pacific Ocean is the largest." } },
  { id: "quiz-general-04", gameId: "quiz", category: "general", difficulty: "medium", text: { th: "สีใดเกิดจากการผสมสีน้ำเงินกับสีเหลืองในระบบสีแบบแม่สีของการระบายสี?", en: "Which color is made by mixing blue and yellow paint?" }, options: { th: ["สีม่วง", "สีเขียว", "สีส้ม", "สีชมพู"], en: ["Purple", "Green", "Orange", "Pink"] }, correctOptionIndex: 1, explanation: { th: "สีน้ำเงินผสมสีเหลืองได้สีเขียว", en: "Blue and yellow paint make green." } },
  { id: "quiz-general-05", gameId: "quiz", category: "general", difficulty: "high", text: { th: "สัญลักษณ์ทางเคมีของทองคำคืออะไร?", en: "What is the chemical symbol for gold?" }, options: { th: ["Ag", "Gd", "Au", "Go"], en: ["Ag", "Gd", "Au", "Go"] }, correctOptionIndex: 2, explanation: { th: "Au มาจากชื่อภาษาละตินว่า Aurum", en: "Au comes from the Latin word Aurum." } },

  { id: "quiz-science-01", gameId: "quiz", category: "science", difficulty: "basic", text: { th: "พืชใช้ก๊าซใดในการสังเคราะห์ด้วยแสง?", en: "Which gas do plants use during photosynthesis?" }, options: { th: ["ออกซิเจน", "คาร์บอนไดออกไซด์", "ไนโตรเจน", "ไฮโดรเจน"], en: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"] }, correctOptionIndex: 1, explanation: { th: "พืชใช้คาร์บอนไดออกไซด์ร่วมกับน้ำและพลังงานแสง", en: "Plants use carbon dioxide, water, and light energy." } },
  { id: "quiz-science-02", gameId: "quiz", category: "science", difficulty: "basic", text: { th: "น้ำบริสุทธิ์ที่ระดับน้ำทะเลเดือดประมาณกี่องศาเซลเซียส?", en: "At sea level, pure water boils at approximately what temperature?" }, options: { th: ["0°C", "50°C", "100°C", "150°C"], en: ["0°C", "50°C", "100°C", "150°C"] }, correctOptionIndex: 2, explanation: { th: "จุดเดือดของน้ำบริสุทธิ์ที่ความดันบรรยากาศมาตรฐานคือ 100°C", en: "Pure water boils at 100°C at standard atmospheric pressure." } },
  { id: "quiz-science-03", gameId: "quiz", category: "science", difficulty: "medium", text: { th: "อวัยวะใดทำหน้าที่สูบฉีดเลือดไปทั่วร่างกาย?", en: "Which organ pumps blood around the body?" }, options: { th: ["ปอด", "ตับ", "หัวใจ", "ไต"], en: ["Lungs", "Liver", "Heart", "Kidneys"] }, correctOptionIndex: 2, explanation: { th: "หัวใจบีบตัวเพื่อส่งเลือดไปยังส่วนต่าง ๆ ของร่างกาย", en: "The heart contracts to pump blood throughout the body." } },
  { id: "quiz-science-04", gameId: "quiz", category: "science", difficulty: "medium", text: { th: "หน่วยพื้นฐานของสิ่งมีชีวิตคืออะไร?", en: "What is the basic unit of life?" }, options: { th: ["อะตอม", "เซลล์", "อวัยวะ", "เนื้อเยื่อ"], en: ["Atom", "Cell", "Organ", "Tissue"] }, correctOptionIndex: 1, explanation: { th: "เซลล์เป็นหน่วยโครงสร้างและหน้าที่พื้นฐานของสิ่งมีชีวิต", en: "The cell is the basic structural and functional unit of life." } },
  { id: "quiz-science-05", gameId: "quiz", category: "science", difficulty: "high", text: { th: "แรงที่ทำให้วัตถุมีแนวโน้มต้านการเปลี่ยนแปลงการเคลื่อนที่เรียกว่าอะไร?", en: "What property makes an object resist changes to its motion?" }, options: { th: ["ความเฉื่อย", "แรงเสียดทาน", "ความหนาแน่น", "ความดัน"], en: ["Inertia", "Friction", "Density", "Pressure"] }, correctOptionIndex: 0, explanation: { th: "ความเฉื่อยเป็นสมบัติของวัตถุที่ต้านการเปลี่ยนแปลงสภาพการเคลื่อนที่", en: "Inertia is an object's resistance to changes in its state of motion." } },

  { id: "quiz-history-01", gameId: "quiz", category: "history", difficulty: "basic", text: { th: "อารยธรรมอียิปต์โบราณมีชื่อเสียงจากสิ่งก่อสร้างใด?", en: "Which structures are ancient Egypt famous for?" }, options: { th: ["พีระมิด", "โคลอสเซียม", "กำแพงเมืองจีน", "ทัชมาฮาล"], en: ["Pyramids", "Colosseum", "Great Wall", "Taj Mahal"] }, correctOptionIndex: 0, explanation: { th: "พีระมิดเป็นสุสานและสิ่งก่อสร้างสำคัญของอียิปต์โบราณ", en: "Pyramids were important monuments and tombs in ancient Egypt." } },
  { id: "quiz-history-02", gameId: "quiz", category: "history", difficulty: "basic", text: { th: "สงครามโลกครั้งที่สองสิ้นสุดลงในปีใด?", en: "In which year did World War II end?" }, options: { th: ["ค.ศ. 1918", "ค.ศ. 1939", "ค.ศ. 1945", "ค.ศ. 1950"], en: ["1918", "1939", "1945", "1950"] }, correctOptionIndex: 2, explanation: { th: "สงครามโลกครั้งที่สองสิ้นสุดในปี ค.ศ. 1945", en: "World War II ended in 1945." } },
  { id: "quiz-history-03", gameId: "quiz", category: "history", difficulty: "medium", text: { th: "ผู้ใดเป็นผู้ประดิษฐ์แท่นพิมพ์แบบตัวเรียงโลหะที่มีบทบาทสำคัญในยุโรป?", en: "Who developed the movable-type printing press that transformed Europe?" }, options: { th: ["กาลิเลโอ", "โยฮันเนส กูเทนเบิร์ก", "ไอแซก นิวตัน", "เลโอนาร์โด ดา วินชี"], en: ["Galileo", "Johannes Gutenberg", "Isaac Newton", "Leonardo da Vinci"] }, correctOptionIndex: 1, explanation: { th: "กูเทนเบิร์กพัฒนาแท่นพิมพ์ตัวเรียงโลหะในยุโรปช่วงคริสต์ศตวรรษที่ 15", en: "Gutenberg developed a major European movable-type printing system in the 15th century." } },
  { id: "quiz-history-04", gameId: "quiz", category: "history", difficulty: "medium", text: { th: "กำแพงเมืองจีนสร้างขึ้นเพื่อจุดประสงค์หลักใดในหลายยุคสมัย?", en: "What was a major purpose of the Great Wall across different periods?" }, options: { th: ["ป้องกันการรุกราน", "กักเก็บน้ำ", "เป็นเส้นทางเรือ", "ใช้เป็นหอดูดาว"], en: ["Defense against incursions", "Water storage", "A shipping route", "An observatory"] }, correctOptionIndex: 0, explanation: { th: "กำแพงและแนวป้อมปราการถูกสร้างเพื่อป้องกันและควบคุมชายแดน", en: "The wall and fortifications were built for defense and border control." } },
  { id: "quiz-history-05", gameId: "quiz", category: "history", difficulty: "high", text: { th: "การปฏิวัติฝรั่งเศสเริ่มต้นในปีใด?", en: "In which year did the French Revolution begin?" }, options: { th: ["ค.ศ. 1688", "ค.ศ. 1776", "ค.ศ. 1789", "ค.ศ. 1815"], en: ["1688", "1776", "1789", "1815"] }, correctOptionIndex: 2, explanation: { th: "ค.ศ. 1789 เป็นปีเริ่มต้นของการปฏิวัติฝรั่งเศส", en: "The French Revolution began in 1789." } },

  { id: "quiz-geography-01", gameId: "quiz", category: "geography", difficulty: "basic", text: { th: "เมืองหลวงของประเทศญี่ปุ่นคือเมืองใด?", en: "What is the capital of Japan?" }, options: { th: ["โอซาก้า", "เกียวโต", "โตเกียว", "ซัปโปโร"], en: ["Osaka", "Kyoto", "Tokyo", "Sapporo"] }, correctOptionIndex: 2, explanation: { th: "โตเกียวเป็นเมืองหลวงของประเทศญี่ปุ่น", en: "Tokyo is the capital of Japan." } },
  { id: "quiz-geography-02", gameId: "quiz", category: "geography", difficulty: "basic", text: { th: "ทวีปใดมีพื้นที่ใหญ่ที่สุด?", en: "Which continent has the largest area?" }, options: { th: ["แอฟริกา", "เอเชีย", "ยุโรป", "อเมริกาใต้"], en: ["Africa", "Asia", "Europe", "South America"] }, correctOptionIndex: 1, explanation: { th: "ทวีปเอเชียเป็นทวีปที่มีพื้นที่มากที่สุด", en: "Asia is the largest continent by area." } },
  { id: "quiz-geography-03", gameId: "quiz", category: "geography", difficulty: "medium", text: { th: "แม่น้ำสายใดไหลผ่านกรุงลอนดอน?", en: "Which river flows through London?" }, options: { th: ["แม่น้ำแซน", "แม่น้ำดานูบ", "แม่น้ำเทมส์", "แม่น้ำไรน์"], en: ["Seine", "Danube", "Thames", "Rhine"] }, correctOptionIndex: 2, explanation: { th: "แม่น้ำเทมส์ไหลผ่านกรุงลอนดอน", en: "The River Thames flows through London." } },
  { id: "quiz-geography-04", gameId: "quiz", category: "geography", difficulty: "medium", text: { th: "ประเทศใดมีรูปร่างคล้ายรองเท้าบูตบนแผนที่?", en: "Which country is commonly described as boot-shaped on a map?" }, options: { th: ["สเปน", "อิตาลี", "กรีซ", "โปรตุเกส"], en: ["Spain", "Italy", "Greece", "Portugal"] }, correctOptionIndex: 1, explanation: { th: "คาบสมุทรอิตาลีมีรูปร่างคล้ายรองเท้าบูต", en: "The Italian peninsula is commonly compared to a boot." } },
  { id: "quiz-geography-05", gameId: "quiz", category: "geography", difficulty: "high", text: { th: "ทะเลทรายซาฮาราตั้งอยู่บนทวีปใด?", en: "On which continent is the Sahara Desert located?" }, options: { th: ["เอเชีย", "ออสเตรเลีย", "แอฟริกา", "อเมริกาเหนือ"], en: ["Asia", "Australia", "Africa", "North America"] }, correctOptionIndex: 2, explanation: { th: "ทะเลทรายซาฮาราตั้งอยู่ทางตอนเหนือของทวีปแอฟริกา", en: "The Sahara is in northern Africa." } },

  { id: "quiz-technology-01", gameId: "quiz", category: "technology", difficulty: "basic", text: { th: "CPU มีหน้าที่หลักเกี่ยวกับอะไรในคอมพิวเตอร์?", en: "What is the CPU's primary role in a computer?" }, options: { th: ["ประมวลผลคำสั่ง", "แสดงภาพ", "เก็บไฟล์ถาวร", "จ่ายไฟ"], en: ["Processing instructions", "Displaying images", "Permanent file storage", "Supplying power"] }, correctOptionIndex: 0, explanation: { th: "CPU ประมวลผลคำสั่งและควบคุมการทำงานของคอมพิวเตอร์", en: "The CPU processes instructions and controls computer operations." } },
  { id: "quiz-technology-02", gameId: "quiz", category: "technology", difficulty: "basic", text: { th: "HTML ใช้สำหรับอะไรเป็นหลัก?", en: "What is HTML primarily used for?" }, options: { th: ["จัดโครงสร้างหน้าเว็บ", "ตัดต่อวิดีโอ", "จัดการฐานข้อมูล", "ป้องกันไวรัส"], en: ["Structuring web pages", "Editing video", "Managing databases", "Blocking viruses"] }, correctOptionIndex: 0, explanation: { th: "HTML กำหนดโครงสร้างและเนื้อหาของหน้าเว็บ", en: "HTML defines the structure and content of web pages." } },
  { id: "quiz-technology-03", gameId: "quiz", category: "technology", difficulty: "medium", text: { th: "อุปกรณ์ใดทำหน้าที่ส่งต่อข้อมูลระหว่างเครือข่ายคอมพิวเตอร์?", en: "Which device forwards data between computer networks?" }, options: { th: ["เราเตอร์", "คีย์บอร์ด", "จอภาพ", "สแกนเนอร์"], en: ["Router", "Keyboard", "Monitor", "Scanner"] }, correctOptionIndex: 0, explanation: { th: "เราเตอร์เลือกเส้นทางและส่งต่อแพ็กเก็ตข้อมูลระหว่างเครือข่าย", en: "A router directs packets between networks." } },
  { id: "quiz-technology-04", gameId: "quiz", category: "technology", difficulty: "medium", text: { th: "เลขฐานสองใช้ตัวเลขใดบ้าง?", en: "Which digits are used in the binary number system?" }, options: { th: ["0 และ 1", "1 และ 2", "0 ถึง 7", "0 ถึง 9"], en: ["0 and 1", "1 and 2", "0 to 7", "0 to 9"] }, correctOptionIndex: 0, explanation: { th: "เลขฐานสองมีเพียงสองหลัก คือ 0 และ 1", en: "Binary uses only two digits: 0 and 1." } },
  { id: "quiz-technology-05", gameId: "quiz", category: "technology", difficulty: "high", text: { th: "โปรโตคอล HTTPS เพิ่มความปลอดภัยให้ HTTP ด้วยเทคโนโลยีใด?", en: "What technology does HTTPS use to secure HTTP?" }, options: { th: ["TLS", "FTP", "SMTP", "DHCP"], en: ["TLS", "FTP", "SMTP", "DHCP"] }, correctOptionIndex: 0, explanation: { th: "HTTPS ใช้ TLS เพื่อเข้ารหัสและยืนยันความถูกต้องของการเชื่อมต่อ", en: "HTTPS uses TLS to encrypt and authenticate the connection." } },

  { id: "quiz-entertainment-01", gameId: "quiz", category: "entertainment", difficulty: "basic", text: { th: "เครื่องดนตรีใดมีคีย์สีขาวและสีดำเรียงกัน?", en: "Which instrument has rows of black and white keys?" }, options: { th: ["กีตาร์", "เปียโน", "กลอง", "ไวโอลิน"], en: ["Guitar", "Piano", "Drums", "Violin"] }, correctOptionIndex: 1, explanation: { th: "เปียโนมีแป้นคีย์สีขาวและสีดำ", en: "A piano has white and black keys." } },
  { id: "quiz-entertainment-02", gameId: "quiz", category: "entertainment", difficulty: "basic", text: { th: "ภาพยนตร์ประเภทใดมักเล่าเรื่องผ่านการร้องเพลงและเต้นรำ?", en: "Which film genre often tells stories through songs and dance?" }, options: { th: ["สารคดี", "มิวสิคัล", "สืบสวน", "สารคดีธรรมชาติ"], en: ["Documentary", "Musical", "Mystery", "Nature documentary"] }, correctOptionIndex: 1, explanation: { th: "ภาพยนตร์มิวสิคัลใช้เพลงและการเต้นเป็นส่วนสำคัญของเรื่อง", en: "Musicals use songs and dance as central storytelling elements." } },
  { id: "quiz-entertainment-03", gameId: "quiz", category: "entertainment", difficulty: "medium", text: { th: "วงออร์เคสตรามีผู้ควบคุมวงเรียกว่าอะไร?", en: "What is the leader of an orchestra called?" }, options: { th: ["โปรดิวเซอร์", "วาทยกร", "นักแต่งเนื้อเพลง", "ผู้กำกับภาพ"], en: ["Producer", "Conductor", "Lyricist", "Cinematographer"] }, correctOptionIndex: 1, explanation: { th: "วาทยกรทำหน้าที่กำกับจังหวะและการบรรเลงของวง", en: "A conductor leads the orchestra's timing and performance." } },
  { id: "quiz-entertainment-04", gameId: "quiz", category: "entertainment", difficulty: "medium", text: { th: "รางวัลภาพยนตร์ออสการ์จัดขึ้นในประเทศใด?", en: "In which country are the Academy Awards held?" }, options: { th: ["สหราชอาณาจักร", "ฝรั่งเศส", "สหรัฐอเมริกา", "แคนาดา"], en: ["United Kingdom", "France", "United States", "Canada"] }, correctOptionIndex: 2, explanation: { th: "พิธีมอบรางวัลออสการ์จัดในสหรัฐอเมริกา", en: "The Academy Awards ceremony takes place in the United States." } },
  { id: "quiz-entertainment-05", gameId: "quiz", category: "entertainment", difficulty: "high", text: { th: "งานวรรณกรรมที่เล่าเรื่องยาวโดยมีตัวละครและเหตุการณ์ต่อเนื่องเรียกว่าอะไร?", en: "What is a long work of fiction with developed characters and events called?" }, options: { th: ["บทกวี", "นวนิยาย", "ข่าวสั้น", "สารคดี"], en: ["Poem", "Novel", "News brief", "Documentary"] }, correctOptionIndex: 1, explanation: { th: "นวนิยายเป็นงานเขียนร้อยแก้วที่มีโครงเรื่องและตัวละครต่อเนื่อง", en: "A novel is an extended prose narrative with developed characters and plot." } }
];

export function getContentPack(gameId: string, category: ContentCategoryId) {
  return GAME_CONTENT.filter((item) => item.gameId === gameId && item.category === category);
}

export function getAvailableCategories(gameId: string) {
  return CONTENT_CATEGORIES.filter((category) =>
    GAME_CONTENT.some((item) => item.gameId === gameId && item.category === category.id)
  );
}
