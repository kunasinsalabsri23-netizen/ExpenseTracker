import { useState } from "react";
import './TransactionForm.css';

export default function TransactionForm(){
    const selectedCategory = document.querySelector(".selectedCategory");
    const categoryList = document.querySelector(".categoryList");
    const transactionType = document.querySelector(".transactionType");
    if(!selectedCategory || !categoryList){throw new Error("selectedCategory or categoryList is not exist!")}
    const categoryIncomeArray: string[] = ["Salary", "Part Time", "Freelance"];
    const categoryExpenseArray: string[] = ["Food", "Fuel", "Entertains"];

    let ttl = transactionType?.children.length
    if(!ttl){throw new Error("Doesn't have ttl.")}
    for(let i = 0 ; i < ttl ; i++){
        if(transactionType?.children[i].className === "typeIncome selected"){

        }else{

        }
    }

    function createCatList(typeElementClass: string): HTMLElement{

    }

    return(
        <>
            <div className="overlay">
                <div className="transactionForm">
                    <div className="formHeader">Create Transactions</div>
                    <div className="transactionInfo">
                        <div className="transactionType">
                            <div className="typeIncome">Income</div>
                            <div className="typeExpense">Expense</div>
                        </div>
                        <div className="category">
                            <div className="selectedCategory"></div>
                            <div className="categoryList">
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}