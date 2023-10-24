import { Person } from './person';

// interface AdministrativeEmployee extends Person {
//   position: string;
// }

interface AdministrativeStaff extends Person {
  position: string;
  hourlyRate: number; // Tarifa por hora o salario por hora.

  // Puedes agregar más atributos específicos si es necesario.
}
