import { View, Text, StyleSheet } from 'react-native';

export default function Header({ titulo }) {
  return (
    <View style={styles.header}>
      <Text style={styles.texto}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#ED145B',
    padding: 15,
    width: '100%'
  },
  texto: {
    color: '#fff',
    fontSize: 20,
    textAlign: 'center'
  }
});