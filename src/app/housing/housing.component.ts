import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Housing } from '../models/housing';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-housing',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './housing.html',
  styleUrls: ['./housing.component.css'],
})
export class HousingComponent {
  @Input() housing!: Housing;
}
