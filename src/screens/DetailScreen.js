import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen({ route }) {
  // Seçilen soru, Liste ekranından navigasyon parametresiyle gelir
  const { soru } = route.params;

  return (
    <View style={stiller.ekran}>
      <Text style={stiller.soruMetni}>{soru.text}</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4f1ea',
  },
  soruMetni: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#22332d',
  },
});
