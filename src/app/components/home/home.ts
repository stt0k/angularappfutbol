import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <div class="flex flex-col items-center mt-10 gap-3">
      <h1 class="text-2xl font-bold">Campeones</h1>
      <h2>Vive la pasion del futbol</h2>
      <div class="grid grid-cols-2 gap-4 mt-5">
          <div>Equipos total</div>
          <div>Jugadores total</div>
          <div>Partidos total</div>
          <div>Goles total</div>
      </div>
    </div>
  `,
})
export class Home {
  
}
