// // Console.log()
// // console.log('Hello from Main.js')

// // Varaibles

// // let age = 25
// // console.log(age)

// // const salary = 80000
// // console.log(salary)

// //  String Data types
// const name = "Nishanth";
// const lang = "Javascript";
// const chan = `codeolution`;

// // Number or Integer Data Type
// const num = 30;
// const PI = 3.14;

// // Boolean Data types
// const IsPrimarNumber = true;
// const isNumber = false;

// // Undefined data type
// let result;
// console.log(result);

// const res = undefined;

// // Null data type
// const data = null;

// // Non primitive data type  - Object
// const person = {
//   firstname: "Bruce",
//   lastname: "lee",
//   age: 343,
// };

// console.log(person.firstname);

// // Array in JS
// const oddNumbers = [1, 3, 5, 7, 9]
// console.log(oddNumbers[1])

// console.log( '2' / '2')
// console.log(Number(false))
// console.log((555).toString())

// var1 = "test";
// var2 = "test";
// console.log(var1 == var2);
// console.log(var1 === var2);

// const num = 5;
// if (num > 1) {
//   console.log("true");
// } else {
//   console.log("false");
// }

// const color = "white";

// switch (color) {
//   case "red":
//     console.log("the color is red");
//     break;
//   case "green":
//     console.log("the color is green");
//     break;
//   case "white":
//     console.log("the color is white");
//     break;
//   default:
//     console.log("the color is unknown");
//     break;
// }

// for(let i =1; i<5 ; i++){
//     console.log('Iteration Number ' + i)
// }

// let i = 1;
// while (i <= 5) {
//   console.log("Iteration Number is " + i);
//   i++;
// }

// let i =1
// do{
//     console.log("Iteration Number is " + i);
//     i++
// }while(i===0)

// const numArray = [1,2,3,4,5]

// for (const num of numArray) {
//     console.log('Iteration NUmber '+ num)
// }

function greet(userName) {
  console.log("Hello & Welcome " + userName);
}
greet("Nixh");

// function add(x, y) {
//   return x + y;
// }

const arrow = (x,y) => x + y

console.log(arrow(5, 4))
