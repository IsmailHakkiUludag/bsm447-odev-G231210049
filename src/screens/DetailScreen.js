import { StyleSheet, Text, View } from 'react-native';

export default function DetailScreen() {
  return (
    <View style={stiller.ekran}>
      <Text>Seçilen soru burada çözülecek.</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f1ea',
  },
});
