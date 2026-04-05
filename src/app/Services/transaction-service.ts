import { Injectable } from '@angular/core';
import { Transaction } from '../models/transaction';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {

  private Api_url = "http://localhost:8080/transactions";

  constructor(private http: HttpClient) {}

  getDetails(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.Api_url);
  }

  AddDetails(transaction: Transaction): Observable<Transaction> {
    return this.http.post<Transaction>(this.Api_url, transaction);
  }

  UpdateDetails(id: number, transaction: Transaction): Observable<Transaction> {
    return this.http.put<Transaction>(`${this.Api_url}/${id}`, transaction);
  }

  GetDetailsById(id: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.Api_url}/${id}`);
  }

  DeleteDetails(id: number): Observable<void> {
    return this.http.delete<void>(`${this.Api_url}/${id}`);
  }

  getTotalincome(): Observable<number> {
    return this.http.get<number>(`${this.Api_url}/income`);
  }

  getTotalexpense(): Observable<number> {
    return this.http.get<number>(`${this.Api_url}/expense`);
  }

  getTotalbalance(): Observable<number> {
    return this.http.get<number>(`${this.Api_url}/balance`);
  }

}