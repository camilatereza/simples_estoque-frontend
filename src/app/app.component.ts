import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { CompartilhadosModule } from './compartilhados/compartilhados.module';
import { CabecalhoComponent } from './compartilhados/componentes/cabecalho/cabecalho.component';
import { BarraInferiorComponent } from './compartilhados/componentes/barra-inferior/barra-inferior.component';
import { filter } from 'rxjs';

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
export class AppComponent implements OnInit {
  private readonly router = inject(Router);
  cabecalho_padrao = true;

  ngOnInit(): void {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.url;

        if (url.includes('/adicionar-produto')) {
          this.cabecalho_padrao = false;
        } else {
          this.cabecalho_padrao = true;
        }
      });
  }
}
