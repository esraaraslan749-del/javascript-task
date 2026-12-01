// Question 1 
// var num = (window.prompt("Enter Your Number"));
// console.log(num);
// --------------------------------------

// Question 2
// var num = (window.prompt("Enter Your Number"));
// if(num %3 == 0 && num % 4 == 0){
//     console.log("Yes");
// } 
// else{
//     console.log("No");
// }
// --------------------------------------

// Question 3
// var num1 = Number(window.prompt("Enter Your First Number"));
// var num2 = Number(window.prompt("Enter Your Second Number"));
// if(num1 > num2){
//     console.log(num1);
// }
// else{
//     console.log(num2);
// }
// --------------------------------------

// Question 4
// var num = (window.prompt("Enter Your Number"));
// if(num < 0){
//     console.log("Negative");
// }
// else{
//     console.log("Positive");
// }
// --------------------------------------

// Question 5
// var num1 = Number(window.prompt("Enter Your First Number"));
// var num2 = Number(window.prompt("Enter Your Second Number"));
// var num3 = Number(window.prompt("Enter Your Third Number"));
// var max = num1;
// var min = num1;

// if (num2 > max) {
//     max = num2;
// }

// if (num3 > max) {
//     max = num3;
// }

// if (num2 < min) {
//     min = num2;
// }

// if (num3 < min) {
//     min = num3;
// }

// console.log("max element = " + max);
// console.log("min element = " + min);
// --------------------------------------

// Question 6
// var num = (window.prompt("Enter Your Number"));
// if(num % 2 == 0){
//     console.log("Even");
// }
// else{
//     console.log("Odd");
// }
// --------------------------------------

// Question 8 
// var ch = prompt("Enter Your Character");
// if (ch === "a" || ch === "e" ||
//     ch === "i" || ch === "o" ||
//     ch === "u" ||
//     ch === "A" || ch === "E" ||
//     ch === "I" || ch === "O" ||
//     ch === "U")
//     {
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }
// --------------------------------------

// Question 9
// var num = Number(prompt("Enter a number"));
// for (var i = 1; i <= num; i++) {
//     console.log(i);
// }
// --------------------------------------

// Question 10
// var num = Number(prompt("Enter a number"));
// for (var i = 1; i <= 12; i++) {
//     console.log(num * i);
// }
// --------------------------------------

// Question 11
// var num = Number(prompt("Enter a number"));
// for (var i = 2; i <= num; i += 2) {
//     console.log(i);
// }
// --------------------------------------

// Question 12
// var num1 = Number(prompt("Enter Number"));
// var num2 = Number(prompt("Enter the power"));
// var result = 1;
// for (var i = 1; i <= num2; i++) {
//     result = result * num1;
// }
// console.log(result);
// --------------------------------------

// Question 12
// var num1 = Number(prompt("Enter Your First Number"));
// var num2 = Number(prompt("Enter Your Second Number"));
// var num3 = Number(prompt("Enter Your Third Number"));
// var num4 = Number(prompt("Enter Your Fourth Number"));
// var num5 = Number(prompt("Enter Your Fifth Number"));

// var total = num1 + num2 + num3 + num4 + num5;
// var average = total / 5;
// var percentage = (total / 500) * 100;

// console.log("Total marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage);
// --------------------------------------

// Question 13

// var month = Number(prompt("Enter Month Number"))

// if (month == 1 || month == 3 || month == 5 ||
//     month == 7 || month == 8 || month == 10 ||
//     month == 12) {

//     console.log("Days in Month 31");

// } else if (month == 4 || month == 6 ||
//            month == 9 || month == 11) {

//     console.log("Days in Month 30");

// } else if (month == 2) {

//     console.log("Days in Month: 28");

// } else {
//     console.log("Invalid Month");
// }
// --------------------------------------

// Question 14

// var physics = Number(prompt("Enter Physics mark"))
// var chemistry = Number(prompt("Enter Chemistry mark"))
// var biology = Number(prompt("Enter Biology mark"))
// var mathematics = Number(prompt("Enter Mathematics mark"))
// var computer = Number(prompt("Enter Computer mark"))

// var total = physics + chemistry + biology + mathematics + computer

// var percentage = (total / 500) * 100

// console.log("Percentage = " + percentage);

// if (percentage >= 90) {
//     console.log("Grade A");
// } else if (percentage >= 80) {
//     console.log("Grade B");
// } else if (percentage >= 70) {
//     console.log("Grade C");
// } else if (percentage >= 60) {
//     console.log("Grade D");
// } else if (percentage >= 40) {
//     console.log("Grade E");
// } else {
//     console.log("Grade F");
// }
// --------------------------------------

// Using Switch Case

// Question 15
// var month = number(prompt("Enter month number"))
// switch(month){
//     case 1 :
//     case 3 :
//     case 5 :
//     case 7 :    
//     case 8 :
//     case 10 :
//     case 12 :
//         console.log("Days in Month 31");
//         break ;

//     case 4 :
//     case 6 :
//     case 9 :
//     case 11 :
//         console.log("Days in Month 30");
//         break;

//     case 2:
//         console.log("Days in Month 28");
//         break;

//     default:
//         console.log("Invalid month");    
// }
// --------------------------------------

// Question 16

// var ch = prompt("Enter a character")

// switch (ch) {
//     case "a" || "A" :
//     case "e" || "E" :
//     case "i" || "I" : 
//     case "o" || "O" :
//     case "u" || "U" :
//         console.log("vowel");
//         break;

//     default:
//         console.log("consonant");
// }

// --------------------------------------

// Question 17
// var num1 = Number(prompt("Enter first number"))
// var num2 = Number(prompt("Enter second number"))

// switch (true) {
//     case (num1 > num2):
//         console.log(num1);
//         break;

//     case (num2 > num1):
//         console.log(num2);
//         break;

//     default:
//         console.log("Equal numbers");
// }
// --------------------------------------

// Question 18
// var num = number(prompt("Enter Your Number"));
// switch(num % 2){
//     case 0 :
//         console.log("even");
//         break;
    
//     case 1 :
//         console.log("odd");    
// }
// --------------------------------------

// Question 19
var num = number(prompt("Enter Your Number"));
switch (true) {
    case (num > 0) :
        console.log("positive");
        break;

    case (num < 0) :
        console.log("negative");
        break;

    default :
        console.log("zero");
}
// --------------------------------------

// Question 20
// --------------------------------------

