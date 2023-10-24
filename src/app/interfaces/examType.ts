export interface ExamType {
  numId: number;
  name: string; // Nombre del tipo de examen (por ejemplo, "Blood Test").
  description?: string; // Descripción del tipo de examen (detalles adicionales).
  code: string;
}
