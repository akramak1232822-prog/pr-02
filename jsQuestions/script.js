// let num = prompt("Enter your number :");

// if (num % 5 === 0) {
//   console.log("number multiple of 5", num);
// } else {
//   console.log("number con't multiple of ", num);
// }

// let score = 6;
// let grade;

// if (score >= 90 && score <= 100) {
//   grade = "A";
// } else if (score >= 80 && score <= 89) {
//   grade = "B";
// } else if (score >= 70 && score <= 79) {
//   grade = "C";
// } else if (score >= 60 && score <= 59) {
//   grade = "D";
// } else if (score >= 50 && score <= 59) {
//   grade = "E";
// } else {
//   console.log("this number is out of rannge ", grade);
// }

// console.log("According to your scores your grade was :", score);

// let sum = 0;
// for (let i = 0; i <= 5; i++) {
//   sum += i;
// }
// console.log("loop has been ended :", sum);

// for (let i = 0; i <= 100; i++) {
//   if (i % 2 === 0) {
//     console.log("they all are even numbers :", i);
//   }
// // }

// let gameNum = 786;
// let userNum = prompt("Guess the game Number :");
// while (userNum != gameNum) {
//   userNum = prompt("Guess the rong number !Guess again");
// }
// console.log("Congratulations , you Entered a right number :", gameNum);

// let fullName = prompt("Enter your full Name:");
// let userName = "@" + fullName;
// console.log(userName, userName.length);

// let marks = [85, 97, 44, 37, 76, 60, 78, 30, 58, 27];
// let sum = 0;
// for (let val of marks) {
//   sum += val;
// }
// let avg = sum / marks.length;
// console.log("this is avg of marks", avg);

// let item = [250, 645, 300, 900, 50];

// for (let i = 0; i < item.length; i++) {
//   let offer = item[i] / 10;
//   item[i] -= offer;
// }
// console.log(item);

// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// num.forEach((num) => {
//   console.log(num * num);
// });

// let marks = [97, 64, 49, 99, 86, 75, 96];
// let toppers = marks.filter((val) => {
//   return val > 90;
// });
// console.log(toppers);

// let n = prompt("Enter your number :");
// const arr = [];
// for (let i = 1; i <= n; i++) {
//   arr[i - 1] = i;
// }
// console.log(arr);
// let sum = arr.reduce((res, curr) => {
//   return res + curr;
// });
// console.log("sum of arr :", sum);

// let factorial = arr.reduce((res, curr) => {
//   return res * curr;
// });
// console.log("factorial of arr :", factorial);

// let heading = document.querySelector("h2");
// console.dir(heading);

// heading.innerText = heading.innerText + "from apna college students";
// console.log(heading);

// let divs = document.querySelectorAll(".box");
// let indx = 1;
// for (let div of divs) {
//   div.innerText = `new unique value ${indx}`;
//   indx++;
// }

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click me";
// console.dir(newBtn);
// newBtn.style.backgroundColor = "maroon";
// newBtn.style.color = "white";

// document.querySelector("body").prepend(newBtn);

// let modeBtn = document.querySelector(".mode");
// let body = document.querySelector("body");

// currMode = "light";
// modeBtn.addEventListener("click", () => {
//   if (currMode === "light") {
//     currMode = "dark";
//     body.classList.add("dark");
//     body.classList.remove("light");
//   } else {
//     currMode = "light";
//     body.classList.add("light");
//     body.classList.remove("dark");
//   }
//   console.log(currMode);
// });

// class ToyatoCar {
//   constructor(brand, mileage) {
//     console.log("creating new object");
//     this.brand = brand;
//     this.mileage = mileage;
//   }
//   start() {
//     console.log("car was started");
//   }
//   stope() {
//     console.log("car was stopped");
//   }
// }

// let fortuner = new ToyatoCar("fortuner", 10);
// let mrc = new ToyatoCar("mercedies", 12);

// function sum(a, b) {
//   console.log(a + b);
// }
// function claculator(a, b, sumcallback) {
//   sumcallback(a, b);
// }
// claculator(3, 4, sum);

// CALLBACK HELL

// function getData(dataId, getNextdata) {
//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextdata) {
//       getNextdata();
//     }
//   }, 4000);
// }
// console.log("fatching data 1.........");

// getData("data one", () => {
//   console.log("fatching data 2.........");
//   getData("this is second data", () => {
//     console.log("fatching data 3.........");
//     getData("data 4", () => {
//       console.log("fatching data 4.........");
//       getData("this is our secretdata");
//     });
//   });
// });

// PROMISE CHAINING

// function getData(dataId, getNextdata) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       if (getNextdata) {
//         getNextdata();
//       }
//       resolve("success");
//     }, 4000);
//   });
// }
// let final = getData(786);
// console.log(final);

// const getPromise = () => {
//   return new Promise((resolve, reject) => {
//     console.log("I am promise");
//     resolve("sucess");
//   });
// };

// let promise = getPromise();
// promise.then(() => {
//   console.log("promise was fullfiled");
// });

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("sucess");
//     }, 4000);
//   });
// }
// (async function getAlldata() {
//   await getData("this is our data one");
//   await getData("this is our data two");
// })();
