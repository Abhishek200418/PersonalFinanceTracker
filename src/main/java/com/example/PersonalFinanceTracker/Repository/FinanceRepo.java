package com.example.PersonalFinanceTracker.Repository;

import com.example.PersonalFinanceTracker.Model.FinanceTracker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface FinanceRepo extends JpaRepository<FinanceTracker,Integer> {

    @Query("SELECT SUM(f.amount) FROM FinanceTracker f WHERE f.type = 'INCOME'")
    Double findTotalIncome();

    @Query("SELECT SUM(f.amount) FROM FinanceTracker f WHERE f.type = 'EXPENSE'")
    Double findTotalExpense();

}
