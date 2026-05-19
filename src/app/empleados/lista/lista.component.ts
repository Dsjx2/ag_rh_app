import { Component, inject, signal } from '@angular/core';
import { Empleado } from '../../empleado';
import { EmpleadoServicio } from '../empleado.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-lista',
  templateUrl: './lista.component.html',
  imports: [CommonModule, RouterLink],
})
export class ListaComponent {
  empleados = signal<Empleado[]>([]);
  private empleadoService = inject(EmpleadoServicio);

  eliminandoId = signal<number | null>(null);

  constructor() {
    this.cargar();
  }

  cargar() {
    this.empleadoService.obtenerEmpleados().subscribe({
      next: (data) => this.empleados.set(data),
      error: (err) => console.error('Error al cargar empleados:', err),
    });
  }

  eliminar(id: number) {
    const empleado = this.empleados().find((e) => e.idEmpleado === id);
    const nombre = empleado ? empleado.nombre : `ID ${id}`;

    if (!confirm(`¿Confirma que desea eliminar al empleado ${nombre}?`)) {
      return;
    }

    this.eliminandoId.set(id);
    this.empleadoService.eliminarEmpleado(id).subscribe({
      next: () => {
        this.cargar();
        this.eliminandoId.set(null);
      },
      error: (err) => {
        console.error('Error al eliminar empleado:', err);
        this.eliminandoId.set(null)
        alert('No se pudo eliminar el empleado. Verifica el backend.');
      },
    });
  }
}
