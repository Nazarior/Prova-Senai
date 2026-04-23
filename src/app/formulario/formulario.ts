import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {

  fazer: string = '';
  andamento: string = '';
  concluido: string = '';
  item: string = '';

  listaFazer: string[] = [];
  listaAndamento: string[] = [];
  listaConcluido: string[] = [];

  adicionarFazer() {
    if (this.fazer.trim()) {
      this.listaFazer.push(this.fazer);
      this.fazer = '';
    }
  }

  adicionarAndamento() {
    if (this.andamento.trim()) {
      this.listaAndamento.push(this.andamento);
      this.andamento = '';
    }
  }

  adicionarConcluido() {
    if (this.concluido.trim()) {
      this.listaConcluido.push(this.concluido);
      this.concluido = '';
    }
  }

  removerFazer(index: number): void {
      this.listaFazer.splice(index,1);
  }
  removerAndamento(index: number): void {
      this.listaAndamento.splice(index,1);
  }
  removerConcluido(index: number): void {
      this.listaConcluido.splice(index,1);
  }
 moverFazer(index: number): void {
  const item = this.listaFazer[index];
  this.listaFazer.splice(index, 1);
  this.listaAndamento.push(item);
}

 moverAndamento(index: number): void {
  const item = this.listaAndamento[index];
  this.listaAndamento.splice(index, 1);
  this.listaConcluido.push(item);
}

}
 /* seta(undefined:string) {
    let index = this.listaFazer.indexOf(undefined);

  if (index !== -1) {
    this.listaFazer.splice(index,1);
    this.listaAndamento.push(undefined);
    return;
  }

       index = this.listaAndamento.indexOf(undefined); 
        if (index !== -1) {
          this.listaAndamento.splice(index,1);
          this.listaConcluido.push(undefined);
        return;
  }
}*/

/*seta(tipo: string, index: number) {
  if (tipo === 'fazer') {
    const item = this.listaFazer[index];
    this.listaFazer.splice(index, 1);
    this.listaAndamento.push(item);
   return;
  }

  if (tipo === 'andamento') {
    const item = this.listaAndamento[index];
    this.listaAndamento.splice(index, 1);
    this.listaConcluido.push(item);
    console.log(tipo, index);
   return;
  }
   */