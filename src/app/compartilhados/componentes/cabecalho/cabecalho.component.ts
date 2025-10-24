import { Component } from '@angular/core';
import { CompartilhadosModule } from '../../compartilhados.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cabecalho',
  imports: [CommonModule, CompartilhadosModule],
  templateUrl: './cabecalho.component.html',
  styleUrl: './cabecalho.component.scss',
})
export class CabecalhoComponent {
  adicionarProduto() {
    alert('Abrir formulário de adicionar produto (mock).');
  }
}
