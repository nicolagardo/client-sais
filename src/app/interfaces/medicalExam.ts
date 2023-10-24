import { ExamType } from './examType';
import { HealthcareProfessional } from './medic';
import { Patient } from './patient';

export interface MedicalExam {
  patient: [number];
  personalSalud: [number];
  date: string;
  type: [number];
  results: Record<string, any>; // Un objeto estructurado para los resultados.
}
