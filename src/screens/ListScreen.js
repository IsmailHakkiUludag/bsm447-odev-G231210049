import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { sorulariGetir } from '../api/trivia';
import ZorlukRozeti from '../components/ZorlukRozeti';

export default function ListScreen({ navigation }) {
  const [sorular, setSorular] = useState([]);

  // Sorular yalnızca ekran ilk açıldığında bir kez çekilir
  useEffect(() => {
    async function yukle() {
      try {
        const gelenler = await sorulariGetir();
        setSorular(gelenler);
      } catch (hata) {
        // İnternet yoksa ya da API hata verirse uygulama çökmez, liste boş kalır
        console.log('Sorular alınamadı:', hata.message);
      }
    }
    yukle();
  }, []);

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
      <FlatList
        data={sorular}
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
