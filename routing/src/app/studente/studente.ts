import { Component, Input } from '@angular/core';
import { CommonModule }  from '@angular/common';
import { Pagina3 } from '../pagina3/pagina3';

@Component({
  selector: 'app-studente',
  imports: [CommonModule],
  templateUrl: './studente.html',
  styleUrl: './studente.css',
})
export class Studente {
  @Input() nome!: string;
  @Input() classe!: string;
}
