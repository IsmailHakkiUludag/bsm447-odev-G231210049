import { StyleSheet, Text, View } from 'react-native';

// API'den gelen difficulty değeri → ekranda görünen ad ve renk
const ZORLUKLAR = {
  easy: { ad: 'Kolay', renk: '#3f8f5b' },
  medium: { ad: 'Orta', renk: '#c78a1e' },
  hard: { ad: 'Zor', renk: '#b8443a' },
};

export default function ZorlukRozeti({ zorluk }) {
  const bilgi = ZORLUKLAR[zorluk] ?? { ad: zorluk, renk: '#777777' };

  return (
    <View style={[stiller.rozet, { backgroundColor: bilgi.renk }]}>
      <Text style={stiller.yazi}>{bilgi.ad}</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  rozet: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  yazi: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
