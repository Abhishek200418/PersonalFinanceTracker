package com.example.PersonalFinanceTracker.Service;

import com.example.PersonalFinanceTracker.Model.FinanceTracker;
import com.example.PersonalFinanceTracker.Repository.FinanceRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FinanceService {

    @Autowired
    private FinanceRepo repo;

    public FinanceTracker addFinance(FinanceTracker financeTracker){
        return repo.save(financeTracker);
    }

    public List<FinanceTracker> getAllFinance(){
        return repo.findAll();
    }

    public FinanceTracker UpdateFinance(int id, FinanceTracker UpdateFinance){
        FinanceTracker financeTracker = repo.findById(id).orElse(null);

        if(financeTracker != null){
            financeTracker.setTitle(UpdateFinance.getTitle());
            financeTracker.setText(UpdateFinance.getText());
            financeTracker.setAmount(UpdateFinance.getAmount());
            financeTracker.setCategory(UpdateFinance.getCategory());
            financeTracker.setDate(UpdateFinance.getDate());
            financeTracker.setType(UpdateFinance.getType());

            return repo.save(financeTracker);
        }

        return null;
    }

    public FinanceTracker getFinanceTrackerByID(int id){
        return repo.findById(id).orElse(null);
    }

    public void DeleteFinance(int id){
        repo.deleteById(id);
    }

    public double GetTotalIncome(){
        Double income = repo.findTotalIncome();
        return income != null ? income : 0.0;
    }

    public double GetTotalExpense(){
        Double expense = repo.findTotalExpense();
        return expense != null ? expense : 0.0;
    }

    public double GetTotalBalance(){
        Double income = repo.findTotalIncome();
        Double expense = repo.findTotalExpense();

        if(income == null) income = 0.0;
        if(expense == null) expense = 0.0;

        return income - expense;
    }
}
