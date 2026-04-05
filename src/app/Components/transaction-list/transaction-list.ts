import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction';
import { TransactionService } from '../../Services/transaction-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-transaction-list',
  imports: [FormsModule,CommonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})
export class TransactionList implements OnInit{
  transaction:Transaction[]=[];
  filteredTransactions: Transaction[] = [];
  search:any;
  constructor(private service:TransactionService){}
  
  ngOnInit(): void {
    this.gettransactiondeatils();
  }
  gettransactiondeatils(){
    this.service.getDetails().subscribe((data)=>{
      this.transaction=data;
    })
  }

 filter(){
  this.filteredTransactions=this.transaction.filter(trans =>
    trans.category.toLowerCase().includes(this.search.toLowerCase()) ||
    trans.title.toLowerCase().includes(this.search.toLowerCase()) ||
    trans.type.toLowerCase().includes(this.search.toLowerCase()) ||
    trans.Date.toLowerCase().includes(this.search.toLowerCase())
  );
}

}
