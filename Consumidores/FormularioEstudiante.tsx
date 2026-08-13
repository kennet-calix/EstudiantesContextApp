import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Alert,
} from "react-native";

import { useEstudiante } from "../Providers/ProviderEstudiante";

export default function FormularioEstudiante() {

  const [nombre, setNombre] = useState("");

  const {
    estudiantes,
    agregarEstudiante
  } = useEstudiante();

  const guardarEstudiante = () => {

    if (nombre.trim() === "") {
      Alert.alert(
        "Error",
        "Debe ingresar un nombre"
      );

      return;
    }

    const nuevoEstudiante = {
      id: String(estudiantes.length + 1),
      name: nombre,
    };

    agregarEstudiante(nuevoEstudiante);

    setNombre("");
  };

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Nombre del estudiante"
        value={nombre}
        onChangeText={setNombre}
      />

      <Button
        title="Agregar estudiante"
        onPress={guardarEstudiante}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },

});