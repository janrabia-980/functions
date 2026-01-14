/*//function

function average(x, y) {
    return (x + y) / 2;
}

//arrow function
const sum = (x , y) => {
    return x + y;
}

//function withot parameters

function hello() {
    return "Hello how are you dear?";
}

function greetings(){
    console.log("hello dear nice to meet you");
}
//function that doesn't take value but return a value 
//return value always goes to the function calling line

function Hai() {
    return "Hai everyone";
}

let a = 5;
let b = 10;
let c = 15;

console.log("the average of a a and b is: " , average(a, b));
console.log("the average of a a and b is: " , average(b, c));

console .log(average(20,30));
console.log(sum(4,8));
console.log(hello());
greetings();
console.log(Hai());
let v = Hai();
console.log(v);
*/

//Practice Set 3
//Q1

let marks = {
    hary : 34,
    Rohan : 78,
    Akash : 99,
}
for (let i = 0; i < Object.keys(marks).length; i++) {
    console.log(Object.keys(marks)[i] , Object.values(marks)[i]);
}

//Q2
let j;
for (j in marks) {
    console.log(j, marks[j]);
}

let num = prompt("Enter a number ");
num = Number.parseInt(num);
let n = 5;
while (num !== n) {
    console.log ("try again");
    num = Number(prompt("Enter a number "));
}
console.log("You have entered the correct number", num);

//mean function
function mean(a,b,c,d,e) {
    let m = (a+b+c+d+e)/5;
    return m;
}

let num1 = 2, num2 = 4, num3 = 6, num4 = 8, num5 = 10;
console.log(mean(num1, num2, num3, num4, num5));



