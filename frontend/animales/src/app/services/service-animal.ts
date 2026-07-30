import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ServiceAnimal {
   private readonly http = inject(HttpClient);

  crearAnimal(data: any) {
    return this.http.post<any>(
      'http://localhost:3000/api/animales',
      data
    );
  }

  obtenerAnimales() {
    return this.http.get<any[]>(
      'http://localhost:3000/api/animales'
    );
  }

  obtenerAnimal(id: number) {
    return this.http.get<any>(
      `http://localhost:3000/api/animales/${id}`
    );
  }

  actualizarAnimal(id: number, data: any) {
    return this.http.put<any>(
      `http://localhost:3000/api/animales/${id}`,
      data
    );
  }

  eliminarAnimal(id: number) {
    return this.http.delete<any>(
      `http://localhost:3000/api/animales/${id}`
    );
  }
}
