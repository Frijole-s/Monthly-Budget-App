let totalIncome = 0;

let rentExpense = 0;
let utilitiesExpense = 0;

let groceryExpense = 0;
let transportExpense = 0;
let entertainmentExpense = 0;
let miscExpense = 0;
let savingsTarget = 0;
let totalExpenses = 0;
let remainingBudget = 0;

function addSalary(){
    let salaryInput = document.getElementById("salaryInput");
    let salary = Number(salaryInput.value)

     if (salary > 0) {
        totalIncome = salary;
        // updateSummary();
     }
}

function addRent(){
    let rentInput = document.getElementById("rentInput");
    let rent = Number(rentInput.value)

     if (rent > 0) {
        rentExpense = rent;
        // updateSummary();
     }
}

function addUtilities(){
    let utilitiesInput = document.getElementById("utilitiesInput");
    let utilities = Number(utilitiesInput.value)

     if (utilities > 0) {
        utilitiesExpense = utilities;
        // updateSummary();
     }
}

function addGroceries(){
    let groceriesInput = document.getElementById("groceriesInput");
    let grocery = Number(groceriesInput.value)

     if (grocery > 0) {
        groceryExpense = grocery;
        // updateSummary();
     }
}

function addTransport(){
    let transportInput = document.getElementById("transportInput");
    let transport = Number(transportInput.value)

     if (transport > 0) {
        transport = transport;
        // updateSummary();
     }
}