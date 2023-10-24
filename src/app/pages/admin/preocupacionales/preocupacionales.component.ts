import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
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
  selectedPaciente?: Patient;
  selectedEmpresa?: Company;
  selectedExamen?: ExamType;
  pacienteCtrl = new FormControl('');
  empresaCtrl = new FormControl('');
  examenCtrl = new FormControl('');
  filteredPacientes: Observable<Patient[]>;
  filteredEmpresas: Observable<Company[]>;
  filteredExamenes: Observable<ExamType[]>;
  examenesSeleccionados: ExamType[] = []; // Define tu arreglo de exámenes
  selectedExamType?: string;
  selectedPreEmploymentExamType?: string;
  opcionesRayos: string[] = ['Sí', 'No'];
  selectedRayos?: string; // Puedes establecer un valor predeterminado si lo deseas
  nombreEmpresa: string = '';

  step = 0;

  setStep(index: number) {
    this.step = index;
  }

  nextStep() {
    this.step++;
  }

  prevStep() {
    this.step--;
  }

  onDniSelected(paciente: Patient) {
    this.selectedPaciente = paciente;
  }
  onNumIdSelected(empresa: Company) {
    this.selectedEmpresa = empresa;
  }
  onNumIdExamSelected(examen: ExamType) {
    this.selectedExamen = examen;
  }

  constructor() {
    this.filteredPacientes = this.pacienteCtrl.valueChanges.pipe(
      startWith(''),
      map((p) => (p ? this._filterPacientes(p) : pacientes.slice()))
    );
    this.filteredEmpresas = this.empresaCtrl.valueChanges.pipe(
      startWith(''),
      map((e) => (e ? this._filterEmpresas(e) : empresas.slice()))
    );
    this.filteredExamenes = this.examenCtrl.valueChanges.pipe(
      startWith(''),
      map((e) => (e ? this._filterExamenes(e) : tiposExamenes.slice()))
    );
  }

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
