import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CompartilhadosModule } from './compartilhados/compartilhados.module';
import { CabecalhoComponent } from './compartilhados/componentes/cabecalho/cabecalho.component';
import { BarraInferiorComponent } from './compartilhados/componentes/barra-inferior/barra-inferior.component';

@Component({
  selector: 'app-estoque-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CompartilhadosModule,
    CabecalhoComponent,
    BarraInferiorComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
