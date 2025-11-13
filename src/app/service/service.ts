import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { Equipo } from "../models/equipos";
import { Jugador } from "../models/jugadores";

@Injectable({
    providedIn: 'root'
})

export class Service {
    private urlApi = environment.urlEquipos;

    async getEquipos(): Promise<Equipo[]> {
        const response = await fetch(`${this.urlApi}api/equipos`);
        const data = await response.json()
        return data;
    }

    async getEquipoById(id: number): Promise<Equipo> {
        const response = await fetch(`${this.urlApi}api/equipos/${id}`);
        const data = await response.json()
        return data;
    }

    async getEquiposDelay(): Promise<Equipo[]> {
        return new Promise((resolve, reject) => {
            setTimeout(async () => {
                try {
                    const response = await fetch(`${this.urlApi}api/equipos`);
                    const data = await response.json();
                    resolve(data);
                } catch (error) {
                    reject(error);
                }
            }, 3000);
        });
    }

    async getJugadoresById(id: number): Promise<Jugador[]> {
        const response = await fetch(`${this.urlApi}api/Jugadores/JugadoresEquipos/${id}`)
        const data = await response.json()
        return data
    }
}