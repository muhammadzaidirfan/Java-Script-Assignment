// ASSIGNMENT 6 

// Question 1
var a = 10;
document.write("<h2>Assignment 6</h2>");
document.write("<h3>Question 1</h3>");
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write(".................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br>");


// Question 2
var a2 = 2, b2 = 1;
var result2 = --a2 - --b2 + ++b2 + b2--;

document.write("<h3>Question 2</h3>");
document.write("a is " + a2 + "<br>");
document.write("b is " + b2 + "<br>");
document.write("result is " + result2 + "<br><br>");


// Question 3
var name = prompt("Write your name:");
document.write("<h3>Question 3</h3>");
document.write("Hello " + name + "! Welcome to our website.<br>");


// Question 5
var num = prompt("Write any number to show its multiplication table (default is 5):");

if (num === "" || num === null) {
  num = 5;
}
num = Number(num);

document.write("<h3>Question 5</h3>");
document.write("Table of " + num + "<br>");
document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10) + "<br>");


// Question 6
var sub1 = prompt("Write the name of the first subject:");
var sub2 = prompt("Write the name of the second subject:");
var sub3 = prompt("Write the name of the third subject:");

var total = 100;

var marks1 = Number(prompt("Write marks in " + sub1 + ":"));
var marks2 = Number(prompt("Write marks in " + sub2 + ":"));
var marks3 = Number(prompt("Write marks in " + sub3 + ":"));

var allTotal = total * 3;
var allObtained = marks1 + marks2 + marks3;
var allPercentage = Math.round(allObtained / allTotal * 100);

document.write("<h3>Question 6</h3>");
document.write("<table cellpadding='5'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + total + "</td><td>" + marks1 + "</td><td>" + (marks1 / total * 100) + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + total + "</td><td>" + marks2 + "</td><td>" + (marks2 / total * 100) + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + total + "</td><td>" + marks3 + "</td><td>" + (marks3 / total * 100) + "%</td></tr>");
document.write("<tr><th></th><th>" + allTotal + "</th><th>" + allObtained + "</th><th>" + allPercentage + "%</th></tr>");
document.write("</table>");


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