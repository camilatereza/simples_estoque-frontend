import { Routes } from '@angular/router';
import { PaginaInicialComponent } from './paginas/pagina-inicial/pagina-inicial.component';
import { AdicionarProdutoComponent } from './paginas/adicionar-produto/adicionar-produto.component';

export const routes: Routes = [
  { path: '', component: PaginaInicialComponent },
  { path: 'adicionar-produto', component: AdicionarProdutoComponent },

  // Rota coringa para páginas não encontradas
  { path: '**', redirectTo: '' },
];
