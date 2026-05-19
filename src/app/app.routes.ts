import { Routes } from '@angular/router';
import { ListaComponent } from './empleados/lista/lista.component';
import { AgregarComponent } from './empleados/agregar/agregar.component';
import { EditarComponent } from './empleados/editar/editar.component';

export const routes: Routes = [
    {path: 'empleados', component: ListaComponent},
    {path: 'editar-empleado/:id', component: EditarComponent},
    {path: 'agregar-empleado', component: AgregarComponent},
    {path: '', redirectTo: 'empleados', pathMatch: 'full'},
];
