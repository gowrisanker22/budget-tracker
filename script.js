const greetUser = document.getElementById("greetUser");
const userData = JSON.parse(localStorage.getItem("userData"));
greetUser.innerText += `, ${userData.name}`;

const tdyDate = document.getElementById("tdyDate");
const date = new Date().getDate();
const month = new Date().getMonth();
const mon = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const year = new Date().getFullYear();
tdyDate.innerText = `${mon[month]} ${date}, ${year}`;

const timeNow = document.getElementById("timeNow");
function time() {
  const now = new Date();
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  const second = String(now.getSeconds()).padStart(2, "0");
  timeNow.innerText = `${hour} : ${minute} : ${second}`;
}
time();
setInterval(time, 1000);

const categories = {
  Income: [
    "Awards",
    "Coupons",
    "Grants",
    "Lottery",
    "Refunds",
    "Rental",
    "Salary",
    "Sale",
    "Others",
  ],
  Expenses: [
    "Baby",
    "Beauty",
    "Bills",
    "Car",
    "Clothing",
    "Education",
    "Electronics",
    "Entertainment",
    "Food",
    "Health",
    "Home",
    "Insurance",
    "Shopping",
    "Social",
    "Sport",
    "Tax",
    "Telephone",
    "Transportation",
    "Others",
  ],
};

const mode = document.getElementById("mode");
const categorySelect = document.getElementById("category");
mode.addEventListener("change", () => {
  categorySelect.innerHTML = '<option value="">Select Category</option>';
  const selectedMode = mode.value;
  categories[selectedMode].forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
});

const transactForm = document.getElementById("transactForm");
transactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = document.getElementById("amount").value.trim();
  const description = document.getElementById("description").value.trim();
  const date = document.getElementById("transactDate").value;
  const modeVal = mode.value;
  const catVal = categorySelect.value;

  const newTransaction = {
    id: Date.now(),
    amount,
    description,
    date,
    mode: modeVal,
    category: catVal,
  };

  let userData = JSON.parse(localStorage.getItem("userData"));
  userData.transactions.push(newTransaction);

  localStorage.setItem("userData", JSON.stringify(userData));
  console.log(userData);

  loadTransactions();

  transactForm.reset();
  categorySelect.innerHTML = '<option value="">Select Category</option>';
});

function loadTransactions() {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerText = "";

  let userData = JSON.parse(localStorage.getItem("userData"));
  let transactionData = userData.transactions.reverse().slice(0, 6);

  transactionData.forEach((transact) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td class="text-center fw-semibold" style="font-size:15px">${
      transact.category
    }</td>
    <td class="text-center fw-semibold text-${
      transact.mode === "Income" ? "success" : "danger"
    }">${transact.mode === "Income" ? "+" : "-"}${transact.amount}</td>
    <td class="text-center fw-semibold" style="font-size:15px">${
      transact.date
    }</td>
     <td class="text-center">
      <span class="fw-semibold rounded-pill badge bg-${
        transact.mode === "Income" ? "success" : "danger"
      }">
        ${transact.mode}
      </span>
    </td>
    `;
    tableBody.appendChild(tr);
  });

  let transactionsData = userData.transactions;
  const income = document.getElementById("income");
  let incomeAmt = 0;
  transactionsData
    .filter((transact) => transact.mode === "Income")
    .forEach((amt) => {
      incomeAmt += Number(amt.amount);
    });
  income.innerText = `₹ ${incomeAmt}`;

  const expense = document.getElementById("expense");
  let expenseAmt = 0;
  transactionsData
    .filter((transact) => transact.mode === "Expenses")
    .forEach((amt) => {
      expenseAmt += Number(amt.amount);
    });
  expense.innerText = `₹ ${expenseAmt}`;

  const savings = document.getElementById("savings");
  let savingAmt = incomeAmt - expenseAmt;
  savings.innerText = `₹ ${savingAmt}`;

  const balance = document.getElementById("balance");
  let balanceAmt = savingAmt;
  balance.innerText = `₹ ${balanceAmt}`;
}

loadTransactions();
