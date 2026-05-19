import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
} from '@angular/router';
import { EmpleadoServicio } from '../empleado.service';
import { Empleado } from '../../empleado';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [FormsModule, RouterModule, RouterLink, RouterLinkActive],
  templateUrl: './editar.component.html',
})
export class EditarComponent {
  private empleadoService = inject(EmpleadoServicio);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id = 0;
  cargando = true;
  guardando = false;
  error = '';

  // Modelo del formulario (template-driven)
  empleado: Empleado = {
    idEmpleado: 0,
    nombre: '',
    departamento: '',
    sueldo: 0,
  };

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.id = Number(idParam);

    if (!this.id) {
      this.error = 'ID inválido en la ruta.';
      this.cargando = false;
      return;
    }

    this.empleadoService.obtenerEmpleadoPorId(this.id).subscribe({
      next: (emp) => {
        this.empleado = { ...emp };
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'No se pudo cargar el empleado. Verifica el backend. ';
        this.cargando = false;
      },
    });
  }

  onSubmit() {
    if (this.guardando || !this.id) return;
    this.guardando = true;
    this.error = '';

    const {idEmpleado, ...payload } = this.empleado;

    this.empleadoService.editarEmpleado(this.id, payload as Empleado).subscribe({
      next: () => this.router.navigate(['/empleados']),
      error: (err) => {
        console.error(err);
        this.error = 'Error al editar empleado';
        this.guardando = false;
      },
    });
  }
}
