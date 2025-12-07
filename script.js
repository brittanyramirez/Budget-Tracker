//OOP 
class Budget {
    constructor() {
        //store income and expenses as arrays of objects
        this.income = []; // id, description, amount
        this.expenses = []; // "
    }

    //add new income object and return it 
    addIncome(description, amount) {
        const income = {
            id: Date.now(),
            description,
            amount: Number(amount)
        };
        this.income.push(income);
        return income;
    }

    //adds a new expense object and returns it 
    addExpense(description, amount) {
        const expense = {
            id: Date.now(),
            description,
            amount: Number(amount) // stores a positive, subtract 
        };
        this.expenses.push(expense);
        return expense;
    }

    //sum all income amounts 
    getTotalIncome() {
        return this.income.reduce((total, item) => total + item.amount, 0);
    }

    //sum all expense amounts 
    getTotalExpenses() {
        return this.expenses.reduce((total, item) => total + item.amount, 0);
    }

    //total budget = income - expenses
    getTotalBudget() {
        return this.getTotalIncome() - this.getTotalExpenses();
    }

    //get summary object 
    getSummary() {
        return {
            income: this.getTotalIncome(),
            expenses: this.getTotalExpenses(),
            budget: this.getTotalBudget()
        };
    }
}


//dom and app logic 
document.addEventListener("DOMContentLoaded", () => {
    const budget = new Budget();

    //loads saved data
    const savedIncome = JSON.parse(localStorage.getItem("income")) || [];
    const savedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];

    savedIncome.forEach(item => {
        budget.income.push(item);
        renderItem(item, "income");
    });

    savedExpenses.forEach(item => {
        budget.expenses.push(item);
        renderItem(item, "expense");
    });



    // get summary elements 
    const totalBudgetEl = document.getElementById("total-budget");
     const totalIncomeEl = document.getElementById("total-income");
      const totalExpensesEl = document.getElementById("total-expenses");

      //forms 
      const incomeForm = document.getElementById("income-form");
      const expenseForm = document.getElementById("expense-form");

      //inputs
      const incomeDescriptionInput = document.getElementById("income-description");
      const incomeAmountInput = document.getElementById("income-amount");
      const expenseDescriptionInput = document.getElementById("expense-description");
      const expenseAmountInput = document.getElementById("expense-amount");

      //error messages
      const incomeErrorEl = document.getElementById("income-error");
      const expenseErrorEl = document.getElementById("expense-error");


      //lists
      const incomeListEl = document.getElementById("income-list");
      const expenseListEl = document.getElementById("expense-list");


      //format number as money 
      function formatCurrency(value) {
        return `$${value.toFixed(2)}`;
      }

      //math for converting weekly/bi to monthly 
      function convertToMonthly(amount, frequency) {
        if (frequency === "weekly") return amount * 4;
        if (frequency === "biweekly") return amount * 2;
        return amount; // monthly
}

      //update summary section 
      function updateSummary() {
        const summary = budget.getSummary();
        totalIncomeEl.textContent = formatCurrency(summary.income);
        totalExpensesEl.textContent = formatCurrency(summary.expenses);
        totalBudgetEl.textContent = formatCurrency(summary.budget);
      }

      //render a single item into the correct list 
      function renderItem(item, type) {
        const li = document.createElement("li");
        li.classList.add("item", `item--${type}`);
        li.innerHTML =`
        <span class="item__description">${item.description}</span>
        <span class="item__amount">
            ${type === "expense" ? "-" : "+"}${formatCurrency(item.amount)}
        </span>
        <button class="delete-btn" data-id="${item.id}" data-type="${type}">🗑</button>
        `;
        if (type === "income") {
           incomeListEl.appendChild(li);
        } else {
            expenseListEl.appendChild(li);
        }
      }
      // delete item event
    document.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
    const id = Number(e.target.getAttribute("data-id"));
    const type = e.target.getAttribute("data-type");

        if (type === "income") {
      budget.income = budget.income.filter(item => item.id !== id);
      incomeListEl.removeChild(e.target.parentElement);
    }   else {
      budget.expenses = budget.expenses.filter(item => item.id !== id);
      expenseListEl.removeChild(e.target.parentElement);
    }

  }
});

      //validate text and amount fields 
      function validateInputs (description, amount) {
        if (!description || description.trim() === "") {
            return "Description cannot be empty.";
        }
        if(amount === "" || isNaN(amount)) {
            return "Amount must be a number.";
        }

        if(Number(amount) <= 0) {
            return "Amount must be greater than 0.";
        }
        return ""; // no error 
      }

      //handel income form submit 
      incomeForm.addEventListener("submit", (event) => {
        event.preventDefault(); // stop page refresh

        const description = incomeDescriptionInput.value;
        const amount = incomeAmountInput.value;
        const frequency = document.getElementById("income-frequency").value;
        const monthlyAmount = convertToMonthly(Number(amount), frequency);



        const errorMessage = validateInputs(description, amount);

        if (errorMessage) {
            incomeErrorEl.textContent = errorMessage;
            return;
        }

        incomeErrorEl.textContent = "";

        //add to budget (OOP method)
        const incomeItem = budget.addIncome(description, monthlyAmount);

        renderItem(incomeItem, "income");
        updateSummary();

        //clear inputs
        incomeDescriptionInput.value = "";
        incomeAmountInput.value = "";
      });

      //handle expense form submit 
      expenseForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const description = expenseDescriptionInput.value;
        const amount = expenseAmountInput.value;

        const errorMessage = validateInputs(description, amount);

        if (errorMessage) {
            expenseErrorEl.textContent = errorMessage;
            return;
        }

        expenseErrorEl.textContent = "";

        const expenseItem = budget.addExpense(description, amount);

        renderItem(expenseItem, "expense");
        updateSummary();

        expenseDescriptionInput.value = "";
        expenseAmountInput.value = "" ;
      });
const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click", () => {
    //clear the arrays in the class 
    budget.income = [];
    budget.expenses = [];

    //clear the list 
    incomeListEl.innerHTML = "";
    expenseListEl.innerHTML = "";

    localStorage.removeItem("income");
    localStorage.removeItem("expenses");

    updateSummary();

});
//SAVING FEATURE - CONVERTS ARRAY INTO JSON
const saveBtn = document.getElementById("save-btn");
saveBtn.addEventListener("click", () => {
    localStorage.setItem("income", JSON.stringify(budget.income));
    localStorage.setItem("expenses", JSON.stringify(budget.expenses));
    alert("Budget saved successfully🌟")
});

updateSummary();
}); 
