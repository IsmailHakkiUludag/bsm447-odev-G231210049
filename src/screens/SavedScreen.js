import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { kayitlariGetir } from '../storage/saved';
import ZorlukRozeti from '../components/ZorlukRozeti';

export default function SavedScreen() {
  const [kayitlar, setKayitlar] = useState([]);

  // Sekmeye her gelindiğinde depo yeniden okunur; Detay'da yapılan değişiklik hemen görünür
  useFocusEffect(
    useCallback(() => {
      async function oku() {
        setKayitlar(await kayitlariGetir());
      }
      oku();
    }, [])
  );

  function satiriCiz({ item }) {
    return (
      <View style={stiller.kart}>
        <Text style={stiller.soruMetni}>{item.text}</Text>
        <ZorlukRozeti zorluk={item.difficulty} />
      </View>
    );
  }

  return (
    <View style={stiller.ekran}>
      <FlatList
        data={kayitlar}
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
