import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction';
import { TransactionService } from '../../Services/transaction-service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-transactions',
  imports: [ReactiveFormsModule],
  templateUrl: './add-transactions.html',
  styleUrl: './add-transactions.css',
})
export class AddTransactions implements OnInit  {
constructor(private Service:TransactionService){}
editId:number|null=null;
TransactionForm=new FormGroup({
  id:new FormControl('',Validators.required),
  title:new FormControl('',Validators.required),
  amount:new FormControl('',Validators.required),
  type:new FormControl('',Validators.required),
  category:new FormControl('',Validators.required),
  Date:new FormControl('',Validators.required),
  text:new FormControl('',Validators.required)
})

ngOnInit(): void {
    const data=history.state.Transaction
    if(data){
      this.editId=data.id
      this.TransactionForm.patchValue({
        title:data.title,
        amount:data.amount,
        type:data.type,
        category:data.category,
        Date:data.Date,
        text:data.text
      })
    }
  }

SaveTransaction(){
  const newTransaction: Transaction = {
    title: this.TransactionForm.value.title ?? '',
    type: this.TransactionForm.value.type ?? '',
    amount: Number(this.TransactionForm.value.amount) ?? 0,
    category: this.TransactionForm.value.category ?? '',
    Date: this.TransactionForm.value.Date ?? '',
    text: this.TransactionForm.value.text ?? ''
  }
  if(this.editId!=null){
    this.Service.UpdateDetails(this.editId,newTransaction).subscribe(()=>{
      console.log("upadted..");
      this.TransactionForm.reset();
    })
  }
  else{
    this.Service.AddDetails(newTransaction).subscribe(()=>{
      console.log("Added..")
      this.TransactionForm.reset();
    })
  }
}

  }


