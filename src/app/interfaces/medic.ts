import { Person } from './person';

// interface Doctor extends Person {
//   specialty: string;
// }
export interface HealthcareProfessional extends Person {
  specialty: string;
  // Otros atributos comunes a profesionales de la salud si los hay.
}
