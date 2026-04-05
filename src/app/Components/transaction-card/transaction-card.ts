import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction';
import { TransactionService } from '../../Services/transaction-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-transaction-card',
  imports: [FormsModule,CommonModule],
  templateUrl: './transaction-card.html',
  styleUrl: './transaction-card.css',
})
export class TransactionCard implements OnInit {
  transaction:Transaction[]=[];
  constructor(private service:TransactionService,private router:Router){}
  ngOnInit(): void {
    this.gettransactiondeatils()
  }

    gettransactiondeatils(){
    this.service.getDetails().subscribe((data)=>{
      this.transaction=data;
    })
  }
DeleteTransaction(id:number){
  this.service.DeleteDetails(id).subscribe(()=>{
    console.log("Deleted...")
    this.gettransactiondeatils();
  })
}
UpdateTransaction(trans:Transaction){
   this.router.navigate(['/addTransaction'],{
    state:{Transaction:trans}
   })
}

DownloadDetails(id:number){
  this.service.GetDetailsById(id).subscribe((data)=>{
    const Header=Object.keys(data).join(",");
    const row=Object.values(data).join(",")
    const csv=[Header,row].join("\n")
    const blob=new Blob([csv],{type:"text/csv"})
    const url=window.URL.createObjectURL(blob)
    const a=document.createElement('a')
    a.href=url
    a.download="transaction.csv"
    a.click();
  })

}
DownlaodFullDetails(){
  this.service.getDetails().subscribe((data)=>{
    const Header=Object.keys(data[0]).join(",");
    const rows=data.map(obj=>Object.values(obj).join(","))
    const csv=[Header,...rows].join("\n")
    const blob=new Blob([csv],{type:"text/csv"})
    const url=window.URL.createObjectURL(blob)
    const a=document.createElement('a')
    a.href=url
    a.download="fulltransaction.csv"
    a.click();
  })
  
}
}
