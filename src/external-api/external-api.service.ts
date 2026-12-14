
import { Injectable } from '@nestjs/common';

@Injectable()
export class ExternalApiService {
  async getUsers() {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users',
    );

    return response.json();
  }
}
