import { Injectable } from '@angular/core';
import axios from 'axios';

export interface User {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar?: string;
}

export interface PaginatedResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'https://reqres.in/api/users';
  private headers = {
    'x-api-key': 'reqres-free-v1'
  };

  async getUsers(page: number = 1, perPage: number = 6): Promise<PaginatedResponse> {
    const res = await axios.get(this.apiUrl, { 
      headers: this.headers,
      params: {
        page: page,
        per_page: perPage
      }
    });
    return res.data;
  }

  async createUser(user: User): Promise<User> {
    const res = await axios.post(this.apiUrl, user, { headers: this.headers });
    return res.data;
  }

  async updateUser(id: number, user: User): Promise<User> {
    const res = await axios.put(`${this.apiUrl}/${id}`, user, { headers: this.headers });
    return res.data;
  }

  async deleteUser(id: number): Promise<void> {
    await axios.delete(`${this.apiUrl}/${id}`, { headers: this.headers });
  }
}
