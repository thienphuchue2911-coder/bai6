let stocks = [true, false, true];


let some = stocks.some(function(item) {
  return item === false;
});


let every = stocks.every(function(item) {
  return item === true;
});


console.log("some =", some);   
console.log("every =", every); 