import { Component, Inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MAT_FORM_FIELD } from '@angular/material/form-field';
import { Observable, map, startWith } from 'rxjs';
import { Company } from 'src/app/interfaces/company';
import { ExamType } from 'src/app/interfaces/examType';
import { HealthcareProfessional } from 'src/app/interfaces/medic';
import { MedicalExam } from 'src/app/interfaces/medicalExam';
import { Patient } from 'src/app/interfaces/patient';
import { Gender } from 'src/app/interfaces/person';
import { UserRole } from 'src/app/interfaces/roles';
import { empresas, pacientes, tiposExamenes } from 'src/app/shared/data/data';

@Component({
  selector: 'app-preocupacionales',
  templateUrl: './preocupacionales.component.html',
  styleUrls: ['./preocupacionales.component.scss'],
})
export class PreocupacionalesComponent implements OnInit {
  preocupacionalForm: FormGroup<{
    // id: FormControl<string | null>;
    dni: FormControl<string | null>;
    // // role: FormControl<string | null>;
    // firstName: FormControl<string | null>;
    // lastName: FormControl<string | null>;
    // email: FormControl<string | null>;
    // phoneNumber: FormControl<string | null>;
    // dateOfBirth: FormControl<string | null>;
    // gender: FormControl<string | null>;
    // empresa_id: FormControl<string | null>;
    pacienteId: FormControl<string | null>,
    examenId: FormControl<string | null>,
    dateExamen: FormControl<Date | null>,

  }>;

  pacienteForm: FormGroup<{
    id: FormControl<string | null>;
    // dni: FormControl<string | null>;
    // role: FormControl<string | null>;
    // firstName: FormControl<string | null>;
    // lastName: FormControl<string | null>;
    // email: FormControl<string | null>;
    // phoneNumber: FormControl<string | null>;
    // dateOfBirth: FormControl<string | null>;
    // gender: FormControl<string | null>;
    // empresa_id: FormControl<string | null>;
  }>

  constructor(private fb: FormBuilder) {
    this.pacienteForm = this.fb.group({
      id: [''],
      // dni: ['', Validators.required],
      // role: ['', Validators.required],
      // firstName: ['', Validators.required],
      // lastName: ['', Validators.required],
      // email: ['', [Validators.required, Validators.email]],
      // phoneNumber: ['', Validators.required],
      // dateOfBirth: ['', Validators.required],
      // gender: ['', Validators.required],
      // empresa_id: [''],
    });
    this.preocupacionalForm = this.fb.group({
      dni:[''],
      pacienteId:[''],
      examenId:[''],
      dateExamen:[new Date],
      
    })
  }
  selectedPaciente?: Patient;
  selectedEmpresa?: Company;
  selectedExamen?: ExamType;
  patient: Patient = {
    id: 0,
    dni: '',
    firstName: '',
    lastName: '',
    gender: Gender.MALE,
    role: UserRole.ADMIN,
    phoneNumber: '',
    email: '',
    empresa_id: '',
    dateOfBirth: '',
  };
  pacienteNameCtrl = new FormControl('');
  pacienteLastNameCtrl = new FormControl('');
  pacienteDNICtrl = new FormControl('');
  pacienteEmailCtrl = new FormControl('');
  empresaCtrl = new FormControl('');
  examenCtrl = new FormControl('');
  filteredPacientes: Observable<Patient[]> | undefined;
  filteredEmpresas: Observable<Company[]> | undefined;
  filteredExamenes: Observable<ExamType[]> | undefined;
  examenesSeleccionados: ExamType[] = []; // Define tu arreglo de exámenes
  selectedExamType?: string;
  selectedPreEmploymentExamType?: string;
  opcionesRayos: string[] = ['Sí', 'No'];
  selectedRayos?: string; // Puedes establecer un valor predeterminado si lo deseas
  nombreEmpresa: string = '';
  // @Inject(MAT_FORM_FIELD) public data: any;

  step = 0;
  //PACIENTE CONTROL
  // preocupacionalForm: FormGroup<any> = this.fb.group({
  //   dni: this.pacienteCtrl ? this.pacienteCtrl : '',
  //   apellido: this.selectedPaciente ? this.selectedPaciente.lastName : '',
  //   nombre: this.selectedPaciente ? this.selectedPaciente.firstName : '',
  //   // empresa: this.selectedPaciente ? this.selectedPaciente.empresa : '',
  // });

  setStep(index: number) {
    this.step = index;
  }

  nextStep() {
    this.step++;
  console.log("form->", this.preocupacionalForm.value);
  
  }

  prevStep() {
    this.step--;
  }

  onDniSelected(paciente: Patient) {
    this.selectedPaciente = paciente;
    console.log(paciente);
    
  }
  onNumIdSelected(empresa: Company) {
    this.selectedEmpresa = empresa;
  }
  onNumIdExamSelected(examen: ExamType) {
    this.selectedExamen = examen;
  }

  // constructor(private readonly fb: FormBuilder) {
  //   this.filteredPacientes = this.pacienteCtrl.valueChanges.pipe(
  //     startWith(''),
  //     map((p) => (p ? this._filterPacientes(p) : pacientes.slice()))
  //   );
  //   this.filteredEmpresas = this.empresaCtrl.valueChanges.pipe(
  //     startWith(''),
  //     map((e) => (e ? this._filterEmpresas(e) : empresas.slice()))
  //   );
  //   this.filteredExamenes = this.examenCtrl.valueChanges.pipe(
  //     startWith(''),
  //     map((e) => (e ? this._filterExamenes(e) : tiposExamenes.slice()))
  //   );
  // }

  private _filterPacientes(value: string): Patient[] {
    const filterValue = value.toLowerCase();

    return pacientes.filter((p) => p.dni.toLowerCase().includes(filterValue));
  }
  private _filterEmpresas(value: string): Company[] {
    const filterValue = value.toLowerCase();

    return empresas.filter((p) =>
      p.razonSocial.toLowerCase().includes(filterValue)
    );
  }
  private _filterExamenes(value: string): ExamType[] {
    const filterValue = value.toLowerCase();

    return tiposExamenes.filter((p) =>
      p.name.toLowerCase().includes(filterValue)
    );
  }
  addAnotherStudy(selectedExamen: any): void {
    if (selectedExamen && selectedExamen.name) {
      this.examenesSeleccionados.push(selectedExamen);
    } else {
      console.log('else');
    }
    // console.log(this.selectedExamen);
    // console.log(this.examenesSeleccionados);
    // console.log(this.examenesSeleccionados.map((examen) => examen.name));

    // Agrega un nuevo control al formulario o un nuevo elemento al arreglo de exámenes
    // Por ejemplo, si estás usando un formulario reactivo
    // this.examenes.push(this.fb.control('', Validators.required));
  }
  onExamTypeSelected(): void {
    if (this.selectedExamType === 'preocupacional') {
      // Lógica específica para el examen preocupacional
      console.log('Se seleccionó el examen preocupacional');
    } else if (this.selectedExamType === 'noRecurrente') {
      // Lógica específica para el examen no recurrente
      console.log('Se seleccionó el examen no recurrente');
    } else {
      // Lógica para otro caso o valor predeterminado
      console.log('Tipo de examen no reconocido');
    }
  }
  onPreEmploymentExamTypeSelected(): void {
    // Aquí puedes realizar acciones según el tipo de examen seleccionado
    // Por ejemplo, puedes cargar una lista específica de tipos de exámenes basados en el tipo seleccionado.
  }
  // onEmpresaSelected(empresa: Company) {
  //   this.nombreEmpresa = empresa.razonSocial;
  //   console.log('nombre empresa', this.nombreEmpresa);
  // }
  onPacienteSelected(paciente: Patient) {
    this.selectedPaciente = paciente;
    console.log(paciente);
    
    if (paciente.empresa_id) {
      // Buscar la empresa correspondiente (puedes adaptar esto según tu estructura de datos)
      const empresaEncontrada = empresas.find(
        (empresa) => empresa.numId === paciente.empresa_id
      );

      if (empresaEncontrada) {
        this.selectedEmpresa = empresaEncontrada;
        this.nombreEmpresa = empresaEncontrada.razonSocial;
      }
    } else {
      this.selectedEmpresa = undefined;
      this.nombreEmpresa = '';
    }
  }
  ngOnInit(): void {}
}
