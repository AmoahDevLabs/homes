import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HousingComponent } from '../housing/housing.component';
import { Housing } from '../models/housing';
import { HousingService } from '../services/housing.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HousingComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  housingList: Housing[] = [];
  housingService: HousingService = inject(HousingService);
  filteredHousingList: Housing[] = [];

  constructor() {
    this.housingService.getAllHousing().then((housingList: Housing[]) => {
      this.housingList = housingList;
      this.filteredHousingList = housingList;
    });
  }

  filterResults(text: string) {
    if (!text) this.filteredHousingList = this.housingList;

    this.filteredHousingList = this.housingList.filter((housing) =>
      housing?.city.toLowerCase().includes(text.toLowerCase())
    );
  }
}
