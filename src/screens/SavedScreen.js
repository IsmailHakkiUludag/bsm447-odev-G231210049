import { StyleSheet, Text, View } from 'react-native';

export default function SavedScreen() {
  return (
    <View style={stiller.ekran}>
      <Text>Kaydedilen sorular burada görünecek.</Text>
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
