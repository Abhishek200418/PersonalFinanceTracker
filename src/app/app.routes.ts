import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { AddTransactions } from './Components/add-transactions/add-transactions';
import { TransactionList } from './Components/transaction-list/transaction-list';
import { TransactionCard } from './Components/transaction-card/transaction-card';

export const routes: Routes = [
    {path:"",component:Dashboard},
    {path:"addTransaction",component:AddTransactions},
    {path:"TransactionCard",component:TransactionCard},
    {path:"TransactionDetails",component:TransactionList}
];
