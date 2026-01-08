// 1
const number = [5,10,15,20,25];
// a Use the map() method to create a new array where each number is squared.
var squarednumber = number.map(number => number*number);
console.log(squarednumber)
// b Use the filter() method to create a new array containing only even numbers.
var evenNumbers = number.filter(n => n % 2 === 0);
console.log(evenNumbers)
// c Use the reduce() method to calculate the sum of all numbers in the array.
var sum = number.reduce((x,y) => x+y, 0);
console.log(sum)

    // 2
const students = [
  { id: 1, name: 'Alice', grade: 85 },
  { id: 2, name: 'Bob', grade: 75 },
  { id: 3, name: 'Charlie', grade: 95 },
  { id: 4, name: 'David', grade: 60 }
];
// a) Use the map() method to create an array of student names. 
var nameaarray = students.map(students => students.name);
console.log(nameaarray)
// b) Use the filter() method to create a new array containing only students who passed (grade >= 70). 
var uppergradeB = students.filter(students => students.grade >= 70);
console.log(uppergradeB)
// c) Use the reduce() method to calculate the average grade of all students.
var averagegrade = students.reduce((sum,students) => sum+students.grade, 0) / students.length;
console.log(averagegrade)

    // 3
const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Mouse', price: 20 },
  { id: 3, name: 'Keyboard', price: 50 },
  { id: 4, name: 'Monitor', price: 150 }
];
// ใช้คำสั่ง map filter reduce ในการทิ้งสินค้าที่ราคาน้อยกว่า 100 จากนั้นให้เพิ่มมูลค่าสินค้าเป็น 2 เท่าของข้อมูลที่มีอยู่ จากนั้นทำการหามูลค่าสินค้าที่เหลือทั้งหมด (อยู่ในคำสั่งเดียว)
var result = products.filter(p => p.price > 100).map(p => p.price * 2).reduce((sum, price) => sum + price, 0);
console.log(result)