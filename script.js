// check the added salary with js
let totalIncome = 0;
let utilitiesExpense = 0;
let rentExpense = 0;
let savingsTarget = 0;
let groceryExpense = 0;
let transportExpense = 0;
let entertainmentExpense = 0;
let miscExpense = 0;
let totalExpenses = 0;
let remainingBudget = 0;
// let salary = Number(salaryInput.value)

function addSalary(){
    let salaryInput = document.getElementById("salaryInput");
    let salary = Number(salaryInput.value)


    //checking the value enter the input box
    //checking for conversion
    console.log(salary)
    console.log(typeof salary);

    if (salary > 0) {
        console.log("Good");
        totalIncome = salary;
         updateSummary();
    } 
}

    function addRent(){
        let rentInput = document.getElementById("rentInput");
        let amount = Number(rentInput.value)
        console.log("Good")
        if(amount > 0){
            rentExpense = amount;
            updateSummary();
        }
    }


    function addUtilities() {
        let input = document.getElementById("utilitiesInput");
        let amount = Number(input.value);
        console.log(amount);
        if (amount > 0){
            utilitiesExpense = amount;
            updateSummary();
        }
    }

    function addGroceries(){
        let input = document.getElementById("groceriesInput");
        let amount = Number(input.value);
        if(amount>0){
            groceryExpense = amount;
            console.log(groceryExpense);
            updateSummary();
        }

    }

    function addTransport(){
        let input = document.getElementById("transportInput");
        let amount = Number(input.value);
        if(amount>0){
            transportExpense = amount;
            console.log(transportExpense);
            updateSummary();
        }
    }

    function addEntertainment(){
        
let input = document.getElementById("entertainmentInput");
        let amount = Number(input.value);
        if(amount>0){
            entertainmentExpense = amount;
            console.log(entertainmentExpense);
            updateSummary();
    }
}

function addMisc(){
    let input = document.getElementById("miscInput");
        let amount = Number(input.value);
        if(amount>0){
            miscExpense = amount;
            console.log(miscExpense);
            updateSummary();
    }
}


    function calculateOtherExpenses(){
        let result = entertainmentExpense + miscExpense;
        console.log(result)
        return result;
    }


    function calculateHousingExpenses(){
        let result = rentExpense + utilitiesExpense;
        console.log(result)
        return result;
    }

        function calculatelivingExpenses(){
        return groceryExpense + transportExpense;
        }

    function setSavingGoal(){
        let savingsInput = document.getElementById("savingsInput");
        let amount = Number(savingsInput.value);
        if (amount > 0){
            savingsTarget = amount;
            updateSummary();
        }

    }
    
    function calculateTotalExpenses(){
        totalExpenses = calculateHousingExpenses() + calculatelivingExpenses() + calculateOtherExpenses();
        return totalExpenses
    }

    function calculateRemainingBudget(){
        let remainingBudget=
        calculateHousingExpenses() +
        calculatelivingExpenses() +
        calculateOtherExpenses();
        return calculateTotalExpenses;
    }
    
  function updateSummary(){



    //Update monthly expense
    document.getElementById("totalIncome").innerHTML = totalIncome;
    // document.getElementById("rentExpenses").innerHTML = rentExpense;
    document.getElementById("housingExpenses").innerHTML = calculateHousingExpenses();

    document.getElementById('livingExpenses').textContent = 
    calculatelivingExpenses();



     document.getElementById('otherExpenses').textContent = 
    calculateOtherExpenses();

    document.getElementById("totalExpenses").textContent = calculateTotalExpenses();

    document.getElementById("remainingBudget").textContent = calculateRemainingBudget();

     //Update savings 
    document.getElementById('savingsGoal').textContent = savingsTarget;

    document.getElementById('yearlyIncome').textContent = totalIncome * 12;

    document.getElementById("yearlySavings").textContent = actualSavingsPossible * 12;
  }
