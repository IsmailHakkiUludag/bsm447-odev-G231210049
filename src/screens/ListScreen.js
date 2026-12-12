import { StyleSheet, Text, View } from 'react-native';

export default function ListScreen() {
  return (
    <View style={stiller.ekran}>
      <Text>Sorular burada listelenecek.</Text>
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
