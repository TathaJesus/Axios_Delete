import React, { useState, useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import axios from "axios";

export default function App() {
  const [users, setUsers] = useState([]); // Estado para armazenar lista de usuários

  const API = "http://10.110.12.48:3000/users"; // URL da API - note que é IP local (funciona em rede interna)

  //  Função assíncrona para buscar usuários da API
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API); //  Faz requisição GET
      setUsers(response.data); //  Atualiza estado com dados recebidos
    } catch (error) {
      console.error("ERROR GET:", error.message); // Tratamento de erro adequado
    }
  };

  // Função para deletar usuário
  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API}/${id}`); // Requisição DELETE para API
      setUsers((prevUsers) => prevUsers.filter((u) => u.id !== id)); // Atualização otimizada do estado (remove item localmente)
    } catch (error) {
      console.error("ERROR DELETE:", error.message); // Tratamento de erro
    }
  };

  // useEffect para carregar usuários quando componente monta
  useEffect(() => {
    fetchUsers();
  }, []); // Array de dependências vazio = executa apenas uma vez

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DELETE - Remover Usuário</Text>

      {/* FlatList eficiente para renderizar lista */}
      <FlatList
        data={users} // Dados da lista
        keyExtractor={(item) => item.id.toString()} // Chave única para cada item
        renderItem={({ item }) => (
          <View style={styles.userItem}>
            <Text>{item.name} - {item.email}</Text>
            {/* Botão para deletar com confirmação visual */}
            <Button title="DEL" onPress={() => deleteUser(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

// Estilos organizados com StyleSheet
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 }, // Layout flexível
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 }, // Título estilizado
  userItem: { marginTop: 10 } // Espaçamento entre itens
});