function addExpense() {
    const expense = document.getElementById('expense').value;
    const li = document.createElement('li');
    li.innerText = expense;
    document.getElementById('expenseList').appendChild(li);
}
