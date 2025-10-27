import { Component, Input } from '@angular/core';
import { CommonModule }  from '@angular/common';

@Component({
  selector: 'app-studente',
  imports: [CommonModule, Studente],
  templateUrl: './studente.html',
  styleUrl: './studente.css',
})
export class Studente {
  @Input() id!: string;
  @Input() nome!: string;
}
