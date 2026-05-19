import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Empleado } from '../../empleado';
import { EmpleadoServicio } from '../empleado.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './agregar.component.html',
})

export class AgregarComponent {
  private empleadoService = inject(EmpleadoServicio);
  private router = inject(Router);

  // Modelo del formulario (template-driven)
  empleado: Empleado = {
    idEmpleado: 0,
    nombre: '',
    departamento: '',
    sueldo: 0,
  };

  guardando = false;
  error = '';
  
  onSubmit(){
    if (this.guardando) return;
    this.guardando;
    this.error = '';

    //Regla: quitar idEmpleado antes de enviar
    const { idEmpleado, ...payload } = this.empleado;

    this.empleadoService.agregarEmpleado(payload as Empleado).subscribe({
      next: () => this.router.navigate(['/empleados']),
      error: (err) => {
        this.error = 'Error al agregar empleado: ' + (err.message || 'Desconocido');
        console.error(err);
        this.guardando = false;
      }
    });
  }
}
