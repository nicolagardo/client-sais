export enum UserRole {
  ADMIN = 'ADMIN',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  PATIENT = 'PATIENT',
  RECEPTIONIST = 'RECEPTIONIST',
  THERAPIST = 'THERAPIST',
  SUPER_ADMIN = 'SUPER_ADMIN',
  // Agregar otros roles según tus necesidades
}

// Definición de permisos (acciones que los usuarios pueden realizar)
export enum UserPermission {
  VIEW_PATIENT_RECORDS = 'VIEW_PATIENT_RECORDS',
  EDIT_PATIENT_RECORDS = 'EDIT_PATIENT_RECORDS',
  SCHEDULE_APPOINTMENTS = 'SCHEDULE_APPOINTMENTS',
  // Agregar otros permisos según tus necesidades
}

// Verificar permisos
//   function canUserPerformAction(user: User, action: UserPermission): boolean {
//     return user.permissions.includes(action);
//   }

//   // Ejemplo de verificación de permisos
//   const canEditRecords = canUserPerformAction(exampleUser, UserPermission.EDIT_PATIENT_RECORDS);
//   console.log(`El usuario puede editar registros de pacientes: ${canEditRecords}`);
