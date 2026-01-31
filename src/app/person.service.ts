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

  getAllPersons(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getPersonById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  createPerson(person: any): Observable<any> {
    return this.http.post(this.apiUrl, person);
  }

  updatePerson(id: string, person: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, person);
  }

  deletePerson(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}