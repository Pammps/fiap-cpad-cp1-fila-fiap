import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function Detalhes() {
  return (
    <View style={styles.container}>
      <Header titulo="Sobre o App" />

      <Text>
        Este app ajuda alunos da FIAP a organizarem suas atividades e prazos.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 }
});