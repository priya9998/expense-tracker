const descriptionInput = document.querySelector("#descriptionInput");
const amountInput = document.querySelector("#amountInput");
const type = document.querySelector("#type");
const addBtn = document.querySelector("#addBtn");
const balance = document.querySelector("#balance");
const income = document.querySelector("#income");
const expense = document.querySelector("#expense");
const transactionContainer = document.querySelector("#transactionContainer");
const category = document.querySelector("#category");
const filter = document.querySelector("#filter");

const savedTransactions =
  JSON.parse(localStorage.getItem("transactions")) || [];

const transactions = savedTransactions;
addBtn.addEventListener("click", () => {
  const description = descriptionInput.value;
  const amount = Number(amountInput.value);
  const transactionType = type.value;
  const transactionCategory = category.value;
  if (description === "" || amount === "") {
    alert("Please fill all fields");
    return;
  }

  const transaction = {
    description,
    amount,
    transactionType,
    transactionCategory,
  };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  console.log(transactions);
  transactionContainer.innerHTML = "";
  renderTransactions();

  descriptionInput.value = "";
  amountInput.value = "";
  type.value = "income";
});
filter.addEventListener("change", () => {
  renderTransactions();
});
function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  console.log(transactions);
  transactionContainer.innerHTML = "";
  renderTransactions();
}

function renderTransactions() {
  let totalIncome = 0;
  let totalExpense = 0;

  const selectedFilter = filter.value;

  transactionContainer.innerHTML = "";
  transactions.forEach((transaction, index) => {
    const cardClass =
      transaction.transactionType === "income"
        ? "transaction income"
        : "transaction expense";
    if (
      selectedFilter !== "all" &&
      transaction.transactionType !== selectedFilter
    ) {
      return;
    }
    if (transaction.transactionType === "income") {
      totalIncome += Number(transaction.amount);
    } else {
      totalExpense += Number(transaction.amount);
    }
    transactionContainer.innerHTML += `<div class="${cardClass}">
    <p class="title"> ${transaction.description}</p>
    <p class="amount"> ₹${transaction.amount}</p>
    <p class="details"> ${transaction.transactionType} |
    ${transaction.transactionCategory}</p>
     <button class="delete-btn" onClick="deleteTransaction(${index})">Delete</button>
    </div> `;
  });
  income.textContent = `Income: ₹${totalIncome}`;
  expense.textContent = `Expense: ₹${totalExpense}`;
  balance.textContent = `Balance: ₹${totalIncome - totalExpense}`;
}
renderTransactions();
