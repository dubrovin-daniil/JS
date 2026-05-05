// let variable = 10;

// console.log(variable);

// let time = 14;

// if (time < 12) 
// {
//     console.log("Good morning!");
// }
// else if (time < 15) 
// {
//     console.log("Good day!");
// }
// else if (time < 18) 
// {
//     console.log("Good evening!");
// }
// else 
// {
//     console.log("Good noon!");    
// }

// const day = 4;

// switch (day) {
//     case 1: console.log("Monday"); break;
//     case 2: console.log("Tuesday"); break;
//     case 3: console.log("Wednesday"); break;
//     case 4: console.log("Thursday"); break;
//     case 5: console.log("Friday"); break;
//     case 6: console.log("Saturday"); break;
//     case 7: console.log("Sunday"); break;
// }

// let age = 12;

// let access = (age > 18) ? "Welcome" : "Not welcome";
// console.log(access);

// let username = "";
// let dn = username || "Anonim";

// console.log(dn);

// let count = 0;
// let finalCount = count ?? 10;
// console.log(finalCount);

// let isLoggedIn = true;

// isLoggedIn && console.log("Show user panel")

// let counter = 0;

// while (counter < 3) {
//     console.log(counter);
//     counter++;
// }

// let x = 10;

// do {
//     console.log(x);
// }while(x < 5);

// for (let i = 0; i < 5; i++) {
//     console.log(i);
// }

// const fruits = ["Apple", "Pear", "Orange"]

// for (let fruit of fruits) {
//     console.log(fruit);
// }

// let user = {
//     name: "Anton",
//     age: 10,
//     city: "Kyiv"
// };

// for (let key in user) {
//     console.log(`${key}: ${user[key]}`)
// }

// console.log(typeof user)

// for (let i = 0; i < 10; i++) {
//     if (i === 4) break;
//     console.log(i);
// }

// for (let i = 0; i < 10; i++) {
//     if (i === 4) continue;
//     console.log(i);
// }

// function greetName(name = "Member") {
//     console.log(`Hi ${name}!`);
// }

// greetName() ;

// let calculateArea = function(width, heigh) {
//     return width * heigh;
// }

// let area = calculateArea(10, 12);
// console.log(area);

// const multiply = (a, b) => {
//     return a * b;
// }

// let result = multiply(10, 10);
// console.log(result);

// let numbers = [10, 12, 14, 16, 18, 90]
// let copy = [...numbers];

// numbers[0] = 13;
// console.log(numbers)
// console.log(copy);

// console.log(Math.max(...numbers))

// function showInfo(fn, ln, ...od) {
//     console.log("First name: " + fn);
//     console.log("Last name: " + ln);
//     console.log("Other details: " + od);
// }

// showInfo("Anton", "Kovalenko", "Kiyv", 30, "Dev");


// function heavyRecursion(i) {
//     console.log(i);
//     if (i === 10000000) {
//         console.log("Ready!")
//         return;
//     }

//     setTimeout(() => heavyRecursion(i + 1), 0);
// }

// //heavyRecursion(0);

// function createCounter() {
//     let couner = 0;

//     return function() {
//         counter++;
//         return counter;
//     }
// }

// const myCounter = createCounter()

// console.log(myCounter());
// console.log(myCounter());
// console.log(myCounter());

// ---------ПРАКТИКА--------- 
// 1
// let number = prompt("Enter a number: ");

// if (number > 0) {
//     alert("Число додатне!");
// }
// else if (number < 0) {
//     alert("Число від'ємне!");
// }
// else {
//     alert("Число 0!");
// }

// 2
// let ageNum = prompt("Enter your age: ");

// if (ageNum < 0 || ageNum > 120) {
//     alert("Вік введений не вірно");
// }
// else {
//     alert("Вік введений вірно!");
// } 

// 3
// let num = prompt("Enter num: ");

// if (num < 0) {
//     alert(`|${num}| = ${num * -1}`);
// }
// else {
//     alert(`|${num}| = ${num}`);
// } 

// 4
// let h = prompt("Enter current hours: ");
// let m = prompt("Enter current minuts: ");
// let s = prompt("Enter current seconds: ");

// if (h > 23 || h < 0 || m > 60 || m < 0 || s > 60 || s < 0) {
//     alert("Не вірний час!");
// }
// else {
//     alert(`${h}:${m}:${s}`);
// } 

// 5
// let xx = prompt("Enter x: ");
// let y = prompt("Enter y: ");

// if (xx == 0 && y == 0) {
//     alert("Початок відліку");
// }
// else if (xx == 0 && y != 0) {
//     alert("Вісь ординат");
// }
// else if (y == 0 && xx != 0) {
//     alert("Вісь абцис");
// }
// else if (xx > 0 && y > 0) {
//     alert("I Чверть");
// }
// else if (xx < 0 && y > 0) {
//     alert("II Чверть");
// }
// else if (xx < 0 && y < 0) {
//     alert("III Чверть");
// }
// else if (xx > 0 && y < 0) {
//     alert("IV Чверть");
// }

// 6
// let month = Number(prompt("Enter number of month: "));

// switch (month) {
//     case 1: console.log("January"); break;
//     case 2: console.log("February"); break;
//     case 3: console.log("March"); break;
//     case 4: console.log("April"); break;
//     case 5: console.log("May"); break;
//     case 6: console.log("June"); break;
//     case 7: console.log("July"); break;
//     case 8: console.log("August"); break;
//     case 9: console.log("September"); break;
//     case 10: console.log("October"); break;
//     case 11: console.log("November"); break;
//     case 12: console.log("December"); break;
// }

// 7
// let a = Number(prompt("Enter a: "));
// let b = Number(prompt("Enter b: "));
// let sign = prompt("Enter sign(+,-,*,/): ");

// switch (sign) {
//     case '+': console.log(`${a} + ${b} = ${a+b}`); break;
//     case '-': console.log(`${a} - ${b} = ${a-b}`); break;
//     case '*': console.log(`${a} * ${b} = ${a*b}`); break;
//     case '/': console.log(`${a} / ${b} = ${a/b}`); break;
// }

// 8
// let a = Number(prompt("Enter a: "));
// let b = Number(prompt("Enter b: "));

// let max = a > b ? a : b;
// alert(max);

// 9
// let num = Number(prompt("Enter number: "));

// let result = num % 5 === 0 ? "Кратне" : "Не кратне";
// alert(result); 

// 10
let planet = prompt("Enter your planet: ");

let result = planet === "Земля" || planet === "земля" ? "Привіт, землянине!" : "Привіт, інопланетянине!";
alert(result);