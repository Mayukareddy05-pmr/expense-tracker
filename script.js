let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    if (name === "" || amount === "") return;

    expenses.push({
        name: name,
        amount: Number(amount)
    });

    saveData();
    render();

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function render() {
    let list = document.getElementById("list");
    let total = 0;

    list.innerHTML = "";

    expenses.forEach((exp, index) => {
        let li = document.createElement("li");

        li.textContent = exp.name + " - ₹" + exp.amount;

        let btn = document.createElement("button");
        btn.textContent = " ❌";

        btn.onclick = function () {
            expenses.splice(index, 1);
            saveData();
            render();
        };

        li.appendChild(btn);
        list.appendChild(li);

        total += exp.amount;
    });

    document.getElementById("total").textContent = "Total: ₹" + total;
}

render();