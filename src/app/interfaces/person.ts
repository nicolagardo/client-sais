import { UserRole } from './roles';
export enum Gender {
  MALE = 'Masculino',
  FEMALE = 'Femenino',
  OTHER = 'Otro',
  PREFER_NOT_TO_SAY = 'Prefiero no decirlo',
}
export interface Person {
  id: number;
  dni: string;
  role: UserRole;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
}
