import { SORU_ADRESI } from '../config';
import decodeHtml from '../utils/decodeHtml';

const DENEME_SAYISI = 3;
const BEKLEME_MS = 5000; // API: aynı ağdan 5 saniyede bir istek

function bekle(ms) {
  return new Promise((devamEt) => setTimeout(devamEt, ms));
}

// API'nin ham kaydını uygulamanın kullandığı soru nesnesine çevirir
function soruyuDuzenle(ham) {
  const metin = decodeHtml(ham.question);
  return {
    key: metin,
    text: metin,
    correct: decodeHtml(ham.correct_answer),
    incorrect: ham.incorrect_answers.map((sik) => decodeHtml(sik)),
    difficulty: ham.difficulty,
    category: decodeHtml(ham.category),
    type: ham.type,
  };
}

export async function sorulariGetir() {
  for (let deneme = 1; deneme <= DENEME_SAYISI; deneme++) {
    const yanit = await fetch(SORU_ADRESI);
    const veri = await yanit.json();

    if (veri.response_code === 0) {
      return veri.results.map(soruyuDuzenle);
    }
    if (veri.response_code === 5) {
      await bekle(BEKLEME_MS);
      continue;
    }
    throw new Error('Open Trivia hata kodu: ' + veri.response_code);
  }
  throw new Error('İstek sınırı aşıldı, biraz sonra tekrar deneyin');
}
