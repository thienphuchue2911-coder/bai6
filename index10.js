let expenses = [50000, 120000, 80000];

let total = expenses.reduce(function(acc, expense) {
  return acc + expense;
}, 0);

console.log("Tổng =", total); 