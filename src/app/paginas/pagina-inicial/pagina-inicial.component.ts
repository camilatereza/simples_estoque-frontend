import { Component, inject } from '@angular/core';
import { CompartilhadosModule } from '../../compartilhados/compartilhados.module';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface ResumoCard {
  titulo: string;
  subtitulo: string;
  corFundoIcone: string;
  icone: string;
}

@Component({
  selector: 'app-pagina-inicial',
  standalone: true,
  imports: [CommonModule, CompartilhadosModule],
  templateUrl: './pagina-inicial.component.html',
  styleUrl: './pagina-inicial.component.scss',
})
export class PaginaInicialComponent {
  private readonly router = inject(Router);
  filtroTexto = '';

  // Dados mockados
  totalItensComBaixoEstoque = 12;
  itensMaisVendidos = 25;
  valorTotalEstoque = 15000;

  produtos = [];

  cardsResumo: ResumoCard[] = [
    {
      titulo: 'Itens com baixo estoque',
      subtitulo: `${this.totalItensComBaixoEstoque} itens`,
      corFundoIcone: '#FEEAEA',
      icone: 'inventory_2', // caixa
    },
    {
      titulo: 'Itens mais vendidos',
      subtitulo: `${this.itensMaisVendidos} itens`,
      corFundoIcone: '#E9FBEE',
      icone: 'trending_up', // gráfico
    },
    {
      titulo: 'Valor total do estoque',
      subtitulo: `R$ ${this.valorTotalEstoque.toLocaleString('pt-BR')}`,
      corFundoIcone: '#EAF4FF',
      icone: 'account_balance_wallet', // carteira
    },
  ];

  adicionarProduto() {
    this.router.navigate(['/adicionar-produto']);
  }

  verTodosProdutos() {
    // navegar para rota de produtos; aqui só mock:
    alert('Ir para lista de produtos (mock).');
  }
}
