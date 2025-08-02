/* 2:38:00 */
const balanceEL = document.getElementById("balance");
const incomeAmountEL = document.getElementById("income-amount");
const expenseAmountEL = document.getElementById("expense-amount");
const transactionListEL = document.getElementById("transaction-list");
const transactionFormEL = document.getElementById("transaction-form");
const descriptionEL = document.getElementById("description");
const amountEL = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEL.addEventListener("submit", addTransaction);

function addTransaction(e) {
    e.preventDefault();

    // Get Form Values
    const description = descriptionEL.value.trim();
    const amount = parseFloat(amountEL.value);

    transactions.push({
        id: Date.now(),
        // description: description,
        description,
        // amount: amount
        amount
    })

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList();
    updateSummary();

    transactionFormEL.reset();
}

function updateTransactionList() {
    transactionListEL.innerHTML = "";

    const sortedTransactions = [...transactions].reverse();
    sortedTransactions.forEach((transaction) => {
        const transactionEL = createTransactionElement(transaction);
        transactionListEL.appendChild(transactionEL);
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement("li");
    li.classList.add("transaction");
    li.classList.add(transaction.amount > 0 ? "income" : "expense"); // IF transaction amount is greater than 0, income, else expense

    li.innerHTML = `
    <span>${transaction.description}</span>
    <span>${currencyFormat(transaction.amount)}
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    </span>
    `;
    return li;
}

function updateSummary(){
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0)

    const income = transactions.filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

    const expenses = transactions.filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

    // Update UI

    
    // balanceEL.textContent = `$${balance.toFixed(2)}`;
    // incomeAmountEL.textContent = `$${income.toFixed(2)}`;
    // expenseAmountEL.textContent = `$${Math.abs(expenses).toFixed(2)}`;

    balanceEL.textContent = currencyFormat(balance);
    incomeAmountEL.textContent = currencyFormat(income);
    expenseAmountEL.textContent = currencyFormat(expenses);
}

function currencyFormat(number){
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "pkr",
    }).format(number);
}

function removeTransaction(id){
    transactions = transactions.filter(transaction => transaction.id != id)

    localStorage.setItem("transactions", JSON.stringify(transactions))

    updateTransactionList();
    updateSummary();
}

updateTransactionList();
updateSummary();