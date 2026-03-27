import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import Header from '../components/Header';

export default function Adicionar() {
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Header titulo="Nova Atividade" />

      <TextInput
        placeholder="Nome da atividade"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Prazo (ex: 30/03)"
        value={data}
        onChangeText={setData}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() =>
          router.push({
            pathname: '/',
            params: { nome, data }
          })
        }
      >
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },
  input: {
    borderWidth: 1,
    padding: 12,
    marginTop: 15,
    borderRadius: 8
  },
  botao: {
    backgroundColor: '#ED145B',
    padding: 15,
    marginTop: 20,
    borderRadius: 10
  },
  botaoTexto: {
    color: '#fff',
    textAlign: 'center'
  }
});