import { Component } from '@angular/core';
import { CompartilhadosModule } from '../../compartilhados.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barra-inferior',
  imports: [CommonModule, CompartilhadosModule],
  templateUrl: './barra-inferior.component.html',
  styleUrl: './barra-inferior.component.scss',
})
export class BarraInferiorComponent {}
