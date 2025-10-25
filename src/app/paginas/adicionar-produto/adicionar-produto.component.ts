import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CompartilhadosModule } from '../../compartilhados/compartilhados.module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-adicionar-produto',
  imports: [CommonModule, CompartilhadosModule],
  templateUrl: './adicionar-produto.component.html',
  styleUrl: './adicionar-produto.component.scss',
})
export class AdicionarProdutoComponent {
  private readonly router = inject(Router);
  produtoForm!: FormGroup;

  constructor(private readonly fb: FormBuilder) {
    this.produtoForm = this.fb.group({
      nome: ['', Validators.required],
      descricao: [''],
      quantidade: [0, [Validators.required, Validators.min(1)]],
      preco_compra: [0, [Validators.required, Validators.min(0)]],
      preco_venda: [0, [Validators.required, Validators.min(0)]],
    });
  }

  public salvar() {
    console.log('salvando');
  }

  public cancelar() {
    this.router.navigateByUrl('');
  }
}
