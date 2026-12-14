import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import shuffle from '../utils/shuffle';
import { cikar, kaydet, kayitliMi } from '../storage/saved';

export default function DetailScreen({ route }) {
  // Seçilen soru, Liste ekranından navigasyon parametresiyle gelir
  const { soru } = route.params;

  // Şıklar ekran açılınca bir kez karıştırılır; seçim yapınca yeniden karışmaz
  const siklar = useMemo(() => shuffle([soru.correct, ...soru.incorrect]), [soru]);

  // Henüz seçim yoksa null; seçim yapılınca şıkkın metni
  const [secilenSik, setSecilenSik] = useState(null);

  // Bu soru "Tekrar edeceğim sorular" içinde mi? Ekran açılınca depodan okunur
  const [kayitli, setKayitli] = useState(false);

  useEffect(() => {
    async function kontrolEt() {
      setKayitli(await kayitliMi(soru.key));
    }
    kontrolEt();
  }, [soru]);

  async function kayitDugmesineBas() {
    if (kayitli) {
      await cikar(soru.key);
      setKayitli(false);
    } else {
      await kaydet(soru);
      setKayitli(true);
    }
  }

  function sikStili(sik) {
    if (sik !== secilenSik) {
      return stiller.sik;
    }
    return [stiller.sik, sik === soru.correct ? stiller.dogru : stiller.yanlis];
  }

  return (
    <ScrollView style={stiller.ekran} contentContainerStyle={stiller.icerik}>
      <Text style={stiller.soruMetni}>{soru.text}</Text>

      {siklar.map((sik) => (
        <Pressable
          key={sik}
          style={sikStili(sik)}
          onPress={() => setSecilenSik(sik)}
          disabled={secilenSik !== null}
        >
          <Text style={[stiller.sikYazisi, sik === secilenSik && stiller.seciliYazi]}>
            {sik}
          </Text>
        </Pressable>
      ))}

      <Pressable style={stiller.kayitDugmesi} onPress={kayitDugmesineBas}>
        <Text style={stiller.kayitYazisi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: '#f4f1ea',
  },
  icerik: {
    padding: 16,
    gap: 10,
  },
  soruMetni: {
    marginBottom: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22332d',
  },
  sik: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cfc8b8',
    backgroundColor: '#ffffff',
  },
  dogru: {
    borderColor: '#3f8f5b',
    backgroundColor: '#3f8f5b',
  },
  yanlis: {
    borderColor: '#b8443a',
    backgroundColor: '#b8443a',
  },
  sikYazisi: {
    fontSize: 15,
    color: '#22332d',
  },
  seciliYazi: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  kayitDugmesi: {
    marginTop: 14,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#2f5d50',
  },
  kayitYazisi: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
