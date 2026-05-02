import { Component } from '@angular/core';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {
  //Datos del perfil
  nombre:string = "Andrés Sánchez";
  profesion:string = "Aprendiz";
  habilidades: string[]= [
    "HTML",
    "CSS",
    "JavaScritp",
    "Angular",
    "TypeScrip"
  ];

  //Estados
  mostrarHabilidades: boolean = false;
  contadorLikes: number = 0;
  disponible: boolean = true;

  //Metodos
  alternarHabilidades(): void {
    this.mostrarHabilidades = !this.mostrarHabilidades;
  }

  darLike(): void {
    this.contadorLikes++;
  }

  cambiarEstado(): void {
    this.disponible = !this.disponible;
  }
}