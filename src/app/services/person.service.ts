import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  // ✅ Ensure this matches your backend URL
  private apiUrl = 'http://localhost:3000/person';

  constructor(private http: HttpClient) { }

  // 1. Get All
  getAllPersons(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  // 2. Get Single Person (REQUIRED for Delete Page)
  getPersonById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  // 3. Create
  addPerson(person: any): Observable<any> {
    return this.http.post(this.apiUrl, person);
  }

  // 4. Update
  updatePerson(id: string, person: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, person);
  }

  // 5. Delete
  deletePerson(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}