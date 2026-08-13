import React, { useContext, useState } from "react";
import { View } from "react-native";

import { ViewReact } from "../models/ViewReact";
import { Estudiante } from "../models/Estudiante";
import { ContextEstudiante } from "../Context/EstudianteContext";

export default function ProviderEstudiante({ children }: ViewReact) {

  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([
    { id: "1", name: "Juan" },
    { id: "2", name: "María" },
    { id: "3", name: "Carlos" },
    { id: "4", name: "Ana" },
    { id: "5", name: "Pedro" },
  
  ]);

  const agregarEstudiante = (estudiante: Estudiante) => {
    setEstudiantes([
      ...estudiantes,
      estudiante
    ]);
  };

  const eliminarEstudiante = (id: string) => {
    setEstudiantes(
      estudiantes.filter(estudiante => estudiante.id !== id)
    );
  };

  const actualizarEstudiante = (estudiante: Estudiante) => {
    setEstudiantes(
      estudiantes.map(e =>
        e.id === estudiante.id
          ? estudiante
          : e
      )
    );
  };

  return (
    <View>
      <ContextEstudiante.Provider
        value={{
          estudiantes,
          agregarEstudiante,
          eliminarEstudiante,
          actualizarEstudiante
        }}
      >
        {children}
      </ContextEstudiante.Provider>
    </View>
  );
}

export const useEstudiante = () => {
  return useContext(ContextEstudiante);
};