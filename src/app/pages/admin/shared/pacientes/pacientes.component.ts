import { Component, OnInit } from '@angular/core';
import { Patient } from 'src/app/interfaces/patient';
import { Gender } from 'src/app/interfaces/person';
import { UserRole } from 'src/app/interfaces/roles';
const ELEMENT_DATA_MOVEMENTS: Patient[] = [
  {
    id: 0,
    dni: '',
    role: UserRole.PATIENT,
    lastName: '',
    firstName: '',
    email: '',
    phoneNumber: '',
    dateOfBirth: '1985/06/11',
    gender: Gender.FEMALE,
  },
];
@Component({
  selector: 'app-pacientes',
  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.scss'],
})
export class PacientesComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  displayedColumns: string[] = [
    'ID',
    'lasName',
    'firstName',
    'DNI',
    'date',
    'actions',
  ];
  dataToDisplay = [...ELEMENT_DATA_MOVEMENTS];
}
