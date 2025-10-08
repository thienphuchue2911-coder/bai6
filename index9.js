let users = [
    
  { name: "An", age: 25 },
  { name: "Bình", age: 30 },
  { name: "Cường", age: 28 }
];

let foundUser = users.find(function(user) {
  return user.name === "Bình";
});

let foundIndex = users.findIndex(function(user) {
  return user.age === 28;
});


console.log("Đối tượng =", foundUser); 
console.log("Chỉ số =", foundIndex);   
