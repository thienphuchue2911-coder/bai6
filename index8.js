// Khai báo mảng ban đầu
let ages = [15, 22, 18, 30, 17];

// Sử dụng filter để tạo mảng mới chỉ chứa các tuổi >= 18
let adultAges = ages.filter(function(age) {
  return age >= 18;
});

// In ra mảng mới
console.log("Mảng mới =", adultAges); // [22, 18, 30]