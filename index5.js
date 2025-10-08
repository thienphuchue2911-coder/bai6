// 1. Khai báo mảng ban đầu
let students = [
  { name: "An", score: 8 },
  { name: "Bình", score: 7 }
];

// 2. Thêm 5 sinh viên mới bằng push
students.push(
  { name: "Cường", score: 9 },
  { name: "Dương", score: 6 },
  { name: "Hà", score: 10 },
  { name: "Lan", score: 7.5 },
  { name: "Minh", score: 5 }
);

// 3. Xóa sinh viên cuối cùng bằng pop
students.pop();

// 4. Sắp xếp danh sách theo điểm giảm dần (dùng sort, có thể dùng for...of để duyệt sau)
students.sort((a, b) => b.score - a.score);

// 5. In ra danh sách sinh viên sau khi sắp xếp
for (const student of students) {
  console.log(student);
}