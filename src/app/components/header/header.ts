import { Component, OnInit, inject, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Service } from '../../service/service';
import { Equipo } from '../../models/equipos';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule],
  template: `
    <div class="flex justify-between">
      <ul class="flex space-x-3 m-5 items-center">
        <li>
          <a [routerLink]="'/'" class="hover:text-white/60 transition">Home</a>
        </li>
        
        <!-- Dropdown Equipos Delay -->
        <li class="relative">
          <button 
            (click)="toggleDropdownDelay($event)"
            class="hover:text-white/60 cursor-pointer transition flex items-center">
            Equipos Delay
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>

          @if (isDropdownDelayOpen) {
            <div class="absolute top-full left-0 mt-1 bg-white text-black shadow-lg rounded min-w-[200px] z-10">
            @for (equipo of equipos; track equipo.idEquipo) {
              <a [routerLink]="'/equiposdelay/' + equipo.idEquipo" class="block px-4 py-2 hover:bg-gray-100 transition" (click)="closeDropdowns()">{{ equipo.nombre }}</a>
            }
            </div>
          }
        </li>
        <!-- Dropdown Equipos -->
        <li class="relative">
          <button 
            (click)="toggleDropdownEquipos($event)"
            class="hover:text-white/60 cursor-pointer transition flex items-center">
            Equipos
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </button>
          @if (isDropdownEquiposOpen) {
            <div class="absolute top-full left-0 mt-1 bg-white text-black shadow-lg rounded min-w-[200px] z-10">
            @for (equipo of equipos; track equipo.idEquipo) {
              <a [routerLink]="'/equipos/' + equipo.idEquipo" class="block px-4 py-2 hover:bg-gray-100 transition" (click)="closeDropdowns()">{{ equipo.nombre }}</a>
            }
            </div>
          }
        </li>
      </ul>
      
      <ul class="flex space-x-3 m-5 items-center">
        <li>
          <input type="text" class="border rounded p-1 pl-2">
        </li>
        <li>
          <button class="bg-white text-black p-1 cursor-pointer rounded hover:bg-white/80 transition">Buscar</button>
        </li>
      </ul>
    </div>
  `,
})
export class Header implements OnInit {
  private service = inject(Service);
  
  equipos: Equipo[] = [];
  isDropdownDelayOpen = false;
  isDropdownEquiposOpen = false;

  async ngOnInit() {
    try {
      this.equipos = await this.service.getEquipos();
    } catch (error) {
      console.error('Error al cargar equipos:', error);
    }
  }


  // Lógica mejorada para manejar los dropdowns
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    const dropdown = target.closest('.relative');
    
    if (!dropdown) {
      this.closeDropdowns();
    }
  }

  toggleDropdownDelay(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.isDropdownDelayOpen = !this.isDropdownDelayOpen;
    if (this.isDropdownDelayOpen) {
      this.isDropdownEquiposOpen = false; // Cerrar el otro dropdown
    }
  }

  toggleDropdownEquipos(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    this.isDropdownEquiposOpen = !this.isDropdownEquiposOpen;
    if (this.isDropdownEquiposOpen) {
      this.isDropdownDelayOpen = false; // Cerrar el otro dropdown
    }
  }

  closeDropdowns() {
    this.isDropdownDelayOpen = false;
    this.isDropdownEquiposOpen = false;
  }
}
