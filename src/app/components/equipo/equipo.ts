import { Component, inject, Input, OnInit } from '@angular/core';
import { Service } from '../../service/service';
import { Router } from '@angular/router';
import { Equipo as EquipoModel } from '../../models/equipos';
import { Jugador } from '../../models/jugadores';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-equipo',
  imports: [CommonModule],
  template: `
    <div class="max-w-6xl mx-auto p-6">
      @if (equipo) {
        <!-- Card del Equipo -->
        <div class="bg-zinc-800/30 border border-white/10 rounded-lg p-6 mb-8">
          <div class="flex flex-col items-center gap-6">
            <div class="shrink-0">
              <img [src]="equipo.imagen" [alt]="equipo.nombre" 
                   class="w-32 h-32 object-contain rounded-full bg-white p-2">
            </div>
            <div class="flex-1 text-center md:text-left">
              <h1 class="text-4xl font-semibold text-white mb-4">{{ equipo.nombre }}</h1>
              <div class="flex items-center justify-center md:justify-start gap-2 mb-4">
                <span class="bg-yellow-600 hover:bg-yellow-700 text-black px-3 py-2 rounded-lg font-medium transition-colors">
                  🏆 {{ equipo.champions }} Champions
                </span>
              </div>
              <p class="text-gray-300 text-lg leading-relaxed">{{ equipo.descripcion }}</p>
            </div>
          </div>
        </div>

        <!-- Plantilla de Jugadores -->
        <div class="bg-zinc-800/30 border border-white/10 rounded-lg p-6">
          <h2 class="text-2xl font-semibold text-white text-center mb-6">Plantilla</h2>
          
          @if (jugadores && jugadores.length > 0) {
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              @for (jugador of jugadores; track jugador.idJugador) {
                <div class="bg-zinc-900/50 border border-white/10 rounded-lg overflow-hidden hover:border-blue-500 hover:ring-1 hover:ring-blue-500 transition-all duration-300">
                  <div class="relative">
                    <img [src]="jugador.imagen" [alt]="jugador.nombre" 
                         class="w-full h-48 object-cover">
                    <div class="absolute top-3 right-3">
                      <span class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">
                        {{ jugador.posicion }}
                      </span>
                    </div>
                  </div>
                  
                  <div class="p-4">
                    <h3 class="text-white font-medium text-lg mb-3 truncate">{{ jugador.nombre }}</h3>
                    <div class="space-y-2 text-sm text-gray-300">
                      <p class="flex items-center gap-2">
                        <span class="text-blue-400">📅</span>
                        <span>{{ jugador.fechaNacimiento }}</span>
                      </p>
                      <p class="flex items-center gap-2">
                        <span class="text-blue-400">🌍</span>
                        <span>{{ jugador.pais }}</span>
                      </p>
                    </div>
                  </div>
                </div>
              }
            </div>
          } @else {
            <div class="text-center py-12">
              <div class="text-6xl mb-4">⚽</div>
              <p class="text-gray-400 text-lg">No hay jugadores disponibles</p>
            </div>
          }
        </div>
      } @else {
        <!-- Estado de Carga -->
        <div class="bg-zinc-800/30 border border-white/10 rounded-lg p-6">
          <div class="text-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p class="text-gray-400 text-lg">Cargando equipo...</p>
          </div>
        </div>
      }
    </div>
  `,
})
export class Equipo implements OnInit {
    @Input() id!: string

    equipo: EquipoModel | null = null
    jugadores: Jugador[] | null = null

    private service = inject(Service)
    private router = inject(Router)

    async ngOnInit() {
      try {
        this.equipo = await this.service.getEquipoById(+this.id)
        this.jugadores = await this.service.getJugadoresById(+this.id)
      } catch (error) {
        console.error('Error al cargar datos del equipo:', error)
      }
    }
}
