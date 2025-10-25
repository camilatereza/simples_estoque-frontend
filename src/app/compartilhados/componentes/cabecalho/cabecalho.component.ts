import { Component, inject, Input } from '@angular/core';
import { CompartilhadosModule } from '../../compartilhados.module';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cabecalho',
  imports: [CommonModule, CompartilhadosModule],
  templateUrl: './cabecalho.component.html',
  styleUrl: './cabecalho.component.scss',
})
export class CabecalhoComponent {
  private readonly router = inject(Router);
  @Input() padrao = true;

  adicionarProduto() {
    this.router.navigateByUrl('/adicionar-produto');
  }

  voltar() {
    this.router.navigateByUrl('');
  }
}
