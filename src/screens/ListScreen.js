import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { sorulariGetir } from '../api/trivia';
import ZorlukRozeti from '../components/ZorlukRozeti';

export default function ListScreen({ navigation }) {
  const [sorular, setSorular] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [aramaMetni, setAramaMetni] = useState('');

  // Sorular yalnızca ekran ilk açıldığında bir kez çekilir
  useEffect(() => {
    async function yukle() {
      try {
        const gelenler = await sorulariGetir();
        setSorular(gelenler);
      } catch (hata) {
        // İnternet yoksa ya da API hata verirse uygulama çökmez, liste boş kalır
        console.log('Sorular alınamadı:', hata.message);
      } finally {
        setYukleniyor(false);
      }
    }
    yukle();
  }, []);

  // Arama büyük/küçük harfe duyarsız: iki taraf da küçük harfe çevrilip karşılaştırılır
  const aranan = aramaMetni.trim().toLowerCase();
  const gorunenSorular = sorular.filter((soru) =>
    soru.text.toLowerCase().includes(aranan)
  );

  // Ek kural 3: "N kayıt" ya da "Sonuç bulunamadı" (veri gelirken hiçbiri yazılmaz)
  let sayiYazisi = '';
  if (!yukleniyor) {
    sayiYazisi =
      gorunenSorular.length > 0 ? `${gorunenSorular.length} kayıt` : 'Sonuç bulunamadı';
  }

  function satiriCiz({ item }) {
    return (
      <Pressable
        style={stiller.kart}
        onPress={() => navigation.navigate('Detay', { soru: item })}
      >
        <Text style={stiller.soruMetni}>{item.text}</Text>
        <ZorlukRozeti zorluk={item.difficulty} />
      </Pressable>
    );
  }

  return (
    <View style={stiller.ekran}>
      <View style={stiller.ust}>
        <TextInput
          style={stiller.aramaKutusu}
          placeholder="Soru ara..."
          value={aramaMetni}
          onChangeText={setAramaMetni}
          autoCorrect={false}
        />
        <Text style={stiller.sayiYazisi}>{sayiYazisi}</Text>
      </View>

      <FlatList
        data={gorunenSorular}
        keyExtractor={(item) => item.key}
        renderItem={satiriCiz}
        contentContainerStyle={stiller.liste}
      />
    </View>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: '#f4f1ea',
  },
  ust: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  aramaKutusu: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cfc8b8',
    backgroundColor: '#ffffff',
    fontSize: 15,
  },
  sayiYazisi: {
    marginTop: 8,
    fontSize: 13,
    color: '#2f5d50',
    fontWeight: 'bold',
  },
  liste: {
    padding: 12,
    gap: 10,
  },
  kart: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#ffffff',
  },
  soruMetni: {
    flex: 1,
    fontSize: 15,
    color: '#22332d',
  },
});
