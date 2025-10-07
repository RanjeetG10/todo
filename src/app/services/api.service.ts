import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // Auth
  signup(data: any): Observable<any> { return this.http.post(`${this.baseUrl}/signup`, data); }
  login(data: any): Observable<any> { return this.http.post(`${this.baseUrl}/login`, data); }

  // Projects
  getProjects(): Observable<any> { return this.http.get(`${this.baseUrl}/projects`); }
  addProject(data: any): Observable<any> { return this.http.post(`${this.baseUrl}/projects`, data); }
  updateProject(id: number, data: any): Observable<any> { return this.http.put(`${this.baseUrl}/projects/${id}`, data); }
  deleteProject(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/projects/${id}`); }

  // Tasks
  getTasks(): Observable<any> { return this.http.get(`${this.baseUrl}/tasks`); }
  addTask(data: any): Observable<any> { return this.http.post(`${this.baseUrl}/tasks`, data); }
  updateTask(id: number, data: any): Observable<any> { return this.http.put(`${this.baseUrl}/tasks/${id}`, data); }
  deleteTask(id: number): Observable<any> { return this.http.delete(`${this.baseUrl}/tasks/${id}`); }
}
