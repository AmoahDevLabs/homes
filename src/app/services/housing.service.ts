import { Injectable } from '@angular/core';
import { Housing } from '../models/housing';

@Injectable({
  providedIn: 'root',
})
export class HousingService {
  url = 'http://localhost:3000/houses';

  async getAllHousing(): Promise<Housing[]> {
    const data = await fetch(this.url);
    return (await data.json()) ?? [];
  }

  async getHousingById(id: Number): Promise<Housing | undefined> {
    const data = await fetch(`${this.url}/${id}`);
    return (await data.json()) ?? {};
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`
    );
  }
}
