import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { useEstudiante } from "../Providers/ProviderEstudiante";

export default function ListaEstudiantes() {

  const { estudiantes } = useEstudiante();

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Lista de Estudiantes
      </Text>

      {estudiantes.map((estudiante) => (

        <View
          key={estudiante.id}
          style={styles.estudiante}
        >
          <Text style={styles.texto}>
            {estudiante.id} - {estudiante.name}
          </Text>
        </View>

      ))}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginTop: 20,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  estudiante: {
    padding: 10,
    marginBottom: 5,
    backgroundColor: "#eeeeee",
    borderRadius: 5,
  },

  texto: {
    fontSize: 16,
  },

});