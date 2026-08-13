import { createContext } from "react";
import { Estudiante } from "../models/Estudiante";

export const ContextEstudiante = createContext({
  estudiantes: [] as Estudiante[],

  agregarEstudiante: (estudiante: Estudiante) => {},

  eliminarEstudiante: (id: string) => {},

  actualizarEstudiante: (estudiante: Estudiante) => {},
});