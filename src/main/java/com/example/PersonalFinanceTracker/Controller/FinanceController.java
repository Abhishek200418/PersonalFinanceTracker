package com.example.PersonalFinanceTracker.Controller;

import com.example.PersonalFinanceTracker.Model.FinanceTracker;
import com.example.PersonalFinanceTracker.Service.FinanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:4200/")
public class FinanceController {

    @Autowired
    private FinanceService service;

    @PostMapping("transactions")
    public FinanceTracker AddFinance(@RequestBody FinanceTracker financeTracker){
        return service.addFinance(financeTracker);
    }

    @GetMapping("transactions")
    public List<FinanceTracker> getAllFinance(){
        return service.getAllFinance();
    }

    @PutMapping("transactions/{id}")
    public FinanceTracker UpdateFinance(@PathVariable int id,@RequestBody FinanceTracker financeTracker){
        return service.UpdateFinance(id,financeTracker);
    }

    @DeleteMapping("transactions/{id}")
    public void DeleteFinance(@PathVariable int id){
        service.DeleteFinance(id);
    }

    @GetMapping("transactions/{id}")
    public FinanceTracker getFinanceById(@PathVariable int id){
        return service.getFinanceTrackerByID(id);
    }

    @GetMapping("transactions/income")
    public double getTotalIncome(){
        return service.GetTotalIncome();
    }

    @GetMapping("transactions/expense")
    public double getTotalExpense(){
        return service.GetTotalExpense();
    }

    @GetMapping("transactions/balance")
    public double getTotalBalance(){
        return service.GetTotalBalance();
    }
}
