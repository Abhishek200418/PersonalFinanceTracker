import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction';
import { TransactionService } from '../../Services/transaction-service';


@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  TotalIncome:any
  TotalBalance:any
  TotalExpense:any
  constructor(private service:TransactionService){}
  ngOnInit(): void {
    this.Totalbalance();
    this.Totalincome();
    this.Totalexpense();
  }
  Totalincome(){
    this.service.getTotalincome().subscribe((data)=>{
      this.TotalIncome=data;
      console.log("data loaded...")
    })
  }
Totalbalance(){
    this.service.getTotalbalance().subscribe((data)=>{
      this.TotalBalance=data;
      console.log("data loaded...")
    })
  }

Totalexpense(){
    this.service.getTotalexpense().subscribe((data)=>{
      this.TotalExpense=data;
      console.log("data loaded...")
    })
  }
  
}
