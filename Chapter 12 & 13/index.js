//ASSIGNMENT 9-10
document.write("<hr><h2>Assignment 9-10</h2>");

// Question 1
var city = prompt("Write the name of your city:");
document.write("<h3>Question 1</h3>");
if (city == "Karachi") {
  document.write("Welcome to city of lights");
}


// Question 2
var gender = prompt("Write your gender (male / female):");
document.write("<h3>Question 2</h3>");
if (gender == "male") {
  document.write("Good Morning Sir");
} else if (gender == "female") {
  document.write("Good Morning Ma'am");
}


// Question 3
var signal = prompt("Write the color of the signal (red / yellow / green):");
document.write("<h3>Question 3</h3>");
if (signal == "red") {
  document.write("Must Stop");
} else if (signal == "yellow") {
  document.write("Ready to move");
} else if (signal == "green") {
  document.write("Move now");
}


// Question 4
var fuel = Number(prompt("Write the amount of fuel left in your car (in litres):"));
document.write("<h3>Question 4</h3>");
if (fuel < 0.25) {
  document.write("Please refill the fuel in your car");
}


// Question 5
document.write("<h3>Question 5</h3>");
document.write("Alerts check karein (outputs comments mein likhe hain)");

var a5 = 4;
if (++a5 == 5) {
  alert("given condition for variable a is true");
}

var b5 = 82;
if (b5++ == 83) {
  alert("given condition for variable b is true");
}
var c5 = 12;
if (c5++ == 13) {
  alert("condition 1 is true");
}
if (c5 == 13) {
  alert("condition 2 is true");
}
if (++c5 < 14) {
  alert("condition 3 is true");
}
if (c5 == 14) {
  alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost == laborCost + materialCost) {
  alert("The cost equals");
}

if (true) {
  alert("True");
}
if (false){ 
alert("False"); 
}
if ("car" < "cat") {
  alert("car is smaller than cat");
}


// Question 6
var obt1 = Number(prompt("Write the marks obtained in Subject 1:"));
var obt2 = Number(prompt("Write the marks obtained in Subject 2:"));
var obt3 = Number(prompt("Write the marks obtained in Subject 3:"));
var totalMarks = Number(prompt("Write the total marks (for all three subjects ):"));

var obtained = obt1 + obt2 + obt3;
var percentage = Math.round(obtained / totalMarks * 100);

var grade = "";
var remarks = "";

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h3>Question 6</h3>");
document.write("<h1>Marks Sheet</h1>");
document.write("Total marks : " + totalMarks + "<br>");
document.write("Marks obtained : " + obtained + "<br>");
document.write("Percentage : " + percentage + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks);


// Question 7
var secret = 7;
var guess = Number(prompt("Guess the secret number (1 to 10):"));

document.write("<h3>Question 7</h3>");
if (guess == secret) {
  document.write("Bingo! Correct answer");
} else if (guess + 1 == secret) {
  document.write("Close enough to the correct answer");
} else {
  document.write("Wrong answer, try again");
}


// Question 8
var number8 = Number(prompt("Write any number to check if it is divisible by 3:"));
document.write("<h3>Question 8</h3>");
if (number8 % 3 == 0) {
  document.write(number8 + " is divisible by 3");
}


// Question 9
var number9 = Number(prompt("Write any number to check if it is even or odd:"));
document.write("<h3>Question 9</h3>");
if (number9 % 2 == 0) {
  document.write(number9 + " is an even number");
} else {
  document.write(number9 + " is an odd number");
}


// Question 10
var t = Number(prompt("Write the temperature:"));
document.write("<h3>Question 10</h3>");
if (t > 40) {
  document.write("It is too hot outside.");
} else if (t > 30) {
  document.write("The Weather today is Normal.");
} else if (t > 20) {
  document.write("Today's Weather is cool.");
} else if (t > 10) {
  document.write("OMG! Today's weather is so Cool.");
}


// Question 11
var num1 = Number(prompt("First number:"));
var num2 = Number(prompt("Second number:"));
var op = prompt("Operation likhein (+, -, *, /, %):");
var answer;

if (op == "+") {
  answer = num1 + num2;
} else if (op == "-") {
  answer = num1 - num2;
} else if (op == "*") {
  answer = num1 * num2;
} else if (op == "/") {
  answer = num1 / num2;
} else if (op == "%") {
  answer = num1 % num2;
} else {
  answer = "Invalid operation";
}

document.write("<h3>Question 11</h3>");
document.write(num1 + " " + op + " " + num2 + " = " + answer);
//Code for Chapter 12-13
//Question 1
var character=prompt("Enter a Character");
var code= character.charCodeAt(0);
if (code>= 65 && code<=90){
    document.write("This is uppercase character");
}
else if (code>= 48 && code<=57){
        document.write("This is a Number");

}
else if (code>=97 && code<=122){
document.write("This is lowercase character");
}
else{
    document.write("<br> Invalid Character")
}
//Question 2
var num1=+prompt("Enter first number");
var num2=+prompt("Enter second number");
if(num1>num2){
    document.write("<br> " + num1 + " is greater");
}
else if (num2>num1){
    document.write("<br> " + num2 + " is greater")
}
else if (num1===num2){
        document.write("<br> " + num1 +" and "+ num2 +" are equal")

}
else{
document.write("<br> INVALID NUMBER");
}
//Question 3
var numb =+prompt("Enter a number");
if(numb>0){
    document.write("<br> The Number is Positive");
}
else if(numb<0){
        document.write("<br> The Number is Negative");

}
else{
        document.write("<br> The Number is Zero")

}
//Question 4
var charc=prompt("Enter a Letter");
if(charc==="a" || charc==="e" || charc==="i" || charc==="o" || charc==="u"){
    document.write("<br> This is vowel");
}
else{
    document.write("<br> This is non-vowel");
}
//Question 5
var password="12345";
var userpass=prompt("Enter your password");
if (userpass === "" || userpass === null) {
    document.write("<br> Please enter your password");
}
else if (userpass === password) {
    document.write("<br> Correct! The password you entered matches the original password");
}
else {
    document.write("<br> Incorrect password");
}
//Question 6
var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
}
else {
    greeting = "Good evening";
}
document.write("<br> " + greeting);
//Question 7
var time = +prompt("Enter time in 24-hour format (e.g. 1900):");
if (time >= 0 && time < 1200) {
    document.write("<br> Good morning");
}
else if (time >= 1200 && time < 1800) {
    document.write("<br> Good afternoon");
}
else {
    document.write("<br> Good evening");
}