const UR_WORDS = new Set([
  'mujhe','mujhy','batao','bataen','kya','kia','hai','hain','hy',
  'kaise','kesy','kahan','kitni','ap','aap','mein','main','ka','ki','ke',
  'nahi','nahin','haan','han','theek','acha','shukriya','shukria',
  'dakhla','fees','chahiye','sakta','sakti','karna','karte','bachon',
  'school','pata','number','zaroor','bilkul','bhi','yeh','ye','woh','vo',
  'sari','saari','puri','poori','sab','kuch','kaam','bare','urdu','angrezi',
  'bolna','poochna','jaanna','batana','humara','tumhara','kaun','kyun',
  'kab','kitna','kitne','agar','lekin','aur','ya','toh','sirf','bahut',
  'bohat','thoda','zara','meherbani','kripaya','achha','theek','bilkul'
]);

export function detectLang(text) {
  // Urdu/Arabic script
  if (/[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/.test(text)) return 'ur';
  // Devanagari (Chrome STT sometimes returns this for Urdu speakers)
  if (/[ऀ-ॿ]/.test(text)) return 'ur';
  // Roman Urdu: ≥2 known words
  const words = text.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/);
  return words.filter(w => UR_WORDS.has(w)).length >= 2 ? 'ur' : 'en';
}
