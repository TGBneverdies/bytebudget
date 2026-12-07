const form = document.querySelector("#expense-form");
const description = document.querySelector("#description");
const amount = document.querySelector("#amount");
const category = document.querySelector("#category");
const date = document.querySelector("#date");
const expensesNode = document.querySelector("#expenses");
const empty = document.querySelector("#empty");
const totalNode = document.querySelector("#total");
const clearButton = document.querySelector("#clear");

const today = new Date();
date.value = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
let expenses = JSON.parse(localStorage.getItem("bytebudget-expenses") || "[]");

function money(value) {
  return new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR"}).format(value);
}
function save() {
  localStorage.setItem("bytebudget-expenses", JSON.stringify(expenses));
  render();
}
function render() {
  const month = today.toISOString().slice(0,7);
  const monthlyTotal = expenses.filter(item => item.date.slice(0,7) === month)
    .reduce((sum,item) => sum + item.amount, 0);
  totalNode.textContent = money(monthlyTotal);
  expensesNode.replaceChildren();
  [...expenses].sort((a,b) => b.date.localeCompare(a.date)).forEach(item => {
    const row = document.createElement("article");
    row.className = "expense";
    const main = document.createElement("div");
    main.className = "expense-main";
    const name = document.createElement("div");
    name.className = "expense-name";
    name.textContent = item.description;
    const meta = document.createElement("div");
    meta.className = "expense-meta";
    meta.textContent = `${item.category} · ${item.date}`;
    main.append(name,meta);
    const right = document.createElement("div");
    right.className = "expense-right";
    const value = document.createElement("div");
    value.className = "expense-amount";
    value.textContent = money(item.amount);
    const remove = document.createElement("button");
    remove.className = "remove";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label",`Delete ${item.description}`);
    remove.addEventListener("click",() => {
      expenses = expenses.filter(entry => entry.id !== item.id);
      save();
    });
    right.append(value,remove);
    row.append(main,right);
    expensesNode.append(row);
  });
  empty.hidden = expenses.length > 0;
}
form.addEventListener("submit",event => {
  event.preventDefault();
  const value = Number(amount.value);
  const name = description.value.trim();
  if (!name || !Number.isFinite(value) || value <= 0 || !date.value) return;
  expenses.push({id:`${Date.now()}-${Math.random()}`,description:name,amount:value,category:category.value,date:date.value});
  form.reset();
  date.value = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
  save();
});
clearButton.addEventListener("click",() => {
  if (expenses.length && confirm("Delete all saved expenses from this browser?")) {
    expenses = [];
    save();
  }
});
render();
