import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceAnimal } from './services/service-animal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ServiceAnimal);

  animales = signal<any[]>([]);

  editar = false;
  idAnimal = 0;

  formulario = this.fb.nonNullable.group({
    nombre: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50)
      ]
    ],
    peso: [
      0,
      [
        Validators.required,
        Validators.min(0.1)
      ]
    ]
  });

  ngOnInit(): void {
    this.obtenerAnimales();
  }

  obtenerAnimales(): void {
    this.service.obtenerAnimales().subscribe({
      next: (resp: any[]) => this.animales.set(resp),
      error: console.error
    });
  }

  guardar(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();

    if (this.editar) {

      this.service.actualizarAnimal(this.idAnimal, datos).subscribe({
        next: () => {
          this.obtenerAnimales();
          this.cancelar();
        },
        error: console.error
      });

    } else {

      this.service.crearAnimal(datos).subscribe({
        next: () => {
          this.obtenerAnimales();
          this.cancelar();
        },
        error: console.error
      });

    }

  }

  editarAnimal(animal: any): void {

    this.editar = true;
    this.idAnimal = animal.id;

    this.formulario.patchValue({
      nombre: animal.nombre,
      peso: animal.peso
    });

  }

  eliminarAnimal(id: number): void {

    if (!confirm('¿Desea eliminar este animal?')) {
      return;
    }

    this.service.eliminarAnimal(id).subscribe({
      next: () => this.obtenerAnimales(),
      error: console.error
    });

  }

  cancelar(): void {

    this.editar = false;
    this.idAnimal = 0;

    this.formulario.reset({
      nombre: '',
      peso: 0
    });

    this.formulario.markAsUntouched();

  }

}