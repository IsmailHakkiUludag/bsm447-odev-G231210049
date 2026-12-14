import AsyncStorage from '@react-native-async-storage/async-storage';

// "Tekrar edeceğim sorular" telefonda bu anahtar altında JSON dizi olarak durur
const DEPO_ANAHTARI = '@tekrar_sorular';

export async function kayitlariGetir() {
  const json = await AsyncStorage.getItem(DEPO_ANAHTARI);
  return json ? JSON.parse(json) : [];
}

async function kayitlariYaz(kayitlar) {
  await AsyncStorage.setItem(DEPO_ANAHTARI, JSON.stringify(kayitlar));
}

export async function kayitliMi(soruAnahtari) {
  const kayitlar = await kayitlariGetir();
  return kayitlar.some((soru) => soru.key === soruAnahtari);
}

// Yeni kayıt dizinin sonuna eklenir; aynı soru iki kez eklenmez
export async function kaydet(soru) {
  const kayitlar = await kayitlariGetir();
  if (!kayitlar.some((kayit) => kayit.key === soru.key)) {
    kayitlar.push(soru);
    await kayitlariYaz(kayitlar);
  }
}

export async function cikar(soruAnahtari) {
  const kayitlar = await kayitlariGetir();
  await kayitlariYaz(kayitlar.filter((soru) => soru.key !== soruAnahtari));
}
