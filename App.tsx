import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";

import ProviderEstudiante from "./Providers/ProviderEstudiante";
import FormularioEstudiante from "./Consumidores/FormularioEstudiante";
import ListaEstudiantes from "./Consumidores/ListaEstudiantes";

export default function App() {
  return (
    <ProviderEstudiante>

      <SafeAreaView style={styles.container}>

        <ScrollView>

          <Text style={styles.titulo}>
            Registro de Estudiantes
          </Text>

          <FormularioEstudiante />

          <ListaEstudiantes />

        </ScrollView>

      </SafeAreaView>

    </ProviderEstudiante>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#ffffff",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
  },
});