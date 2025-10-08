// Khai báo mảng ban đầu
let prices = [100000, 200000, 150000];

// Sử dụng map để tạo mảng mới với giá tăng 20%
let newPrices = prices.map(function(price) {
  return price * 1.2;
});

// In ra mảng mới
console.log("Mảng mới =", newPrices); // [120000, 240000, 180000]