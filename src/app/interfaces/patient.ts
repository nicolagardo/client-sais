import { Company } from './company';
import { Gender, Person } from './person';

export interface Patient extends Person {
  gender: Gender;
  empresa?: Company;
  empresa_id?: string;
}
