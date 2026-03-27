import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useEffect } from 'react';
import Header from '../components/Header';

export default function Home() {
  const router = useRouter();
  const { nome, data } = useLocalSearchParams();

  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    if (nome && data) {
      setTarefas((prev) => {
        // evita duplicar tarefa
        const jaExiste = prev.some(
          (t) => t.nome === nome && t.data === data
        );

        if (jaExiste) return prev;

        return [
          ...prev,
          {
            id: Date.now(),
            nome,
            data,
            concluido: false
          }
        ];
      });

      // limpa os parâmetros (evita bug)
      router.replace('/');
    }
  }, [nome, data, router]);

  function toggleConcluido(id) {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, concluido: !t.concluido } : t
      )
    );
  }

  function excluirTarefa(id) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <View style={styles.container}>
      <Header titulo="Organiza FIAP" />

      {tarefas.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma atividade cadastrada</Text>
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.data}>Prazo: {item.data}</Text>

              <View style={styles.linha}>
                <TouchableOpacity
                  style={[
                    styles.botao,
                    item.concluido && styles.concluido
                  ]}
                  onPress={() => toggleConcluido(item.id)}
                >
                  <Text style={styles.botaoTexto}>
                    {item.concluido ? '✔' : 'Concluir'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.excluir}
                  onPress={() => excluirTarefa(item.id)}
                >
                  <Text style={styles.botaoTexto}>🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push('/adicionar')}
      >
        <Text style={styles.addTexto}>+ Nova tarefa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2'
  },
  vazio: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16
  },
  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 15,
    borderRadius: 10,
    elevation: 3
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  data: {
    marginTop: 5,
    color: 'gray'
  },
  linha: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between'
  },
  botao: {
    backgroundColor: '#ED145B',
    padding: 10,
    borderRadius: 8
  },
  concluido: {
    backgroundColor: 'green'
  },
  excluir: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 8
  },
  botaoTexto: {
    color: '#fff'
  },
  addBtn: {
    backgroundColor: '#ED145B',
    padding: 15,
    margin: 20,
    borderRadius: 10
  },
  addTexto: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
});