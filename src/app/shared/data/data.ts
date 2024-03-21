import { Gender } from 'src/app/interfaces/person';
import { Patient } from 'src/app/interfaces/patient';
import { Company } from 'src/app/interfaces/company';
import { HealthcareProfessional } from 'src/app/interfaces/medic';
import { UserRole } from 'src/app/interfaces/roles';
import { ExamType } from 'src/app/interfaces/examType';
import { MedicalExam } from 'src/app/interfaces/medicalExam';
import { MedicalSpecialty } from 'src/app/interfaces/medicalSpeciality';

export const pacientes: Patient[] = [
  {
    id: 1,
    dni: '33123456',
    role: UserRole.PATIENT,
    lastName: 'Lopez',
    firstName: 'Jose',
    email: 'jos@email.com',
    phoneNumber: '3764',
    dateOfBirth: '2000/12/01',
    gender: Gender.MALE,
  },
  {
    id: 2,
    dni: '29456789',
    role: UserRole.PATIENT,
    lastName: 'Lugo',
    firstName: 'Pedro',
    email: 'jpedro@email.com',
    phoneNumber: '3764',
    dateOfBirth: '1990/12/01',
    gender: Gender.MALE,
    empresa_id: '1',
  },
  {
    id: 3,
    dni: '445555666',
    role: UserRole.PATIENT,
    lastName: 'Gonzalez',
    firstName: 'Laura',
    email: 'laura@email.com',
    phoneNumber: '3764',
    dateOfBirth: '1998/12/01',
    gender: Gender.FEMALE,
  },
  {
    id: 4,
    dni: '35666741',
    role: UserRole.PATIENT,
    lastName: 'Fernandez',
    firstName: 'Maria',
    email: 'maria@email.com',
    phoneNumber: '3764',
    dateOfBirth: '1980/12/01',
    gender: Gender.FEMALE,
  },
  {
    id: 5,
    dni: '41321456',
    role: UserRole.PATIENT,
    lastName: 'Riquelme',
    firstName: 'Marcos',
    email: 'marcos@email.com',
    phoneNumber: '3764',
    dateOfBirth: '1997/12/01',
    gender: Gender.MALE,
  },
  {
    id: 6,
    dni: '42789000',
    role: UserRole.PATIENT,
    lastName: 'Acosta',
    firstName: 'Leandro',
    email: 'leandro@email.com',
    phoneNumber: '3764',
    dateOfBirth: '1985/12/01',
    gender: Gender.MALE,
  },
];
export const personalSalud: HealthcareProfessional[] = [];
export const empresas: Company[] = [
  {
    numId: '1',
    razonSocial: 'TRENES ARGENTINOS',
    CUIT: '20-12548865-4',
  },
  {
    numId: '2',
    razonSocial: 'MAXI CONSUMO',
    CUIT: '10-12548865-4',
  },
];
export const tiposExamenes: ExamType[] = [
  { numId: 1, name: 'analisis de sangre', code: 'as' },
  {
    numId: 2,
    name: 'rayos x',
    code: 'rx',
  },
];
export const examanes: MedicalExam[] = [
  {
    patient: [1],
    personalSalud: [1],
    date: '2023/08/01',
    type: [2],
    results: {
      bloodPressure: {
        systolic: 1, // Presión sistólica en mm Hg.
        diastolic: 2, // Presión diastólica en mm Hg.
      },
      cholesterol: {
        total: 10, // Nivel total de colesterol en mg/dL.
        hdl: 1, // Nivel de colesterol HDL en mg/dL.
        ldl: 15, // Nivel de colesterol LDL en mg/dL.
      },
    },
  },
];
export const medicalSpecialties: MedicalSpecialty[] = [
  { id: 1, name: 'traumatología' },
  { id: 2, name: 'cardiología' },
  { id: 3, name: 'oftalmología' },
];
