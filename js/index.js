// 1. Personalized Greeting


// var name = Number(window.prompt('Enter your name'));
// var age = Number(window.prompt('Enter your age'));
// console.log('"Hello '+name +'! You are '+age+' years old and you were born around '+(2026-age)+'"');




// 2. Currency Converter


// var egp = Number(window.prompt('Enter amount in EGP'));
// var usd = 47.22;
// var  eur = 54.35;
// var  gbp=61.95;
// console.log('"' + egp + ' EGP = $' + (egp/usd) + ' USD, €' + (egp/eur) + ' EUR, £' + (egp/gbp) +  ' GBP"');




// 3. Even or Odd Checker


// var num = Number(window.prompt('Enter valid number'));
// if (num % 2 === 0){
//     console.log('"' + num + ' is an even number"');
// }else{
//         console.log('"' + num + ' is an odd number"');
//         }





// 4. Time of Day Greeting


// var hour = Number(window.prompt('Enter an hour'));
// if(hour >= 0 && hour <= 23){
//     if(hour <= 11){
//         console.log("Good morning!")
//     }else if(hour <= 17){
//         console.log("Good afternoon!")
//     }else{
//         console.log("Good evening!")
//     }
// }else{
//     console.log('Enter a valid hour')
// }





// 5. Average Score Calculator


// var score1 = Number(window.prompt('Enter score 1'));
// var score2 = Number(window.prompt('Enter score 2'));
// var score3 = Number(window.prompt('Enter score 3'));
// var avg = (score1 + score2 + score3)/3;
// if(avg >= 50){
//     console.log('"Average: ' + avg + ', Status: Pass"')
// }else{
//     console.log('"Average: ' + avg + ', Status: Fail"')
// }





// 6. Simple Calculator


// var num1 = Number(window.prompt('Enter first number'));
// var num2 = Number(window.prompt('Enter Second number'));
// var operator = window.prompt('Enter the operator');
// switch(operator){
//     case '+':
//         console.log('"' + num1 + ' + ' + num2 + ' = ' + (num1 + num2) + '"');
//         break;
//     case '-':
//         console.log('"' + num1 + ' - ' + num2 + ' = ' + (num1 - num2) + '"');
//         break;
//     case '*':
//         console.log('"' + num1 + ' * ' + num2 + ' = ' + (num1 * num2) + '"');
//         break;
//     case '/':
//         console.log('"' + num1 + ' / ' + num2 + ' = ' + (num1 / num2) + '"');
//         break;
//     default:
//         console.log('Enter a valid operator');
// }





// 7. Multiplication Table


// var num =  Number(window.prompt('Enter a number'));
// for(i=1 ; i <= 10 ; i++){
//     console.log(num + ' x ' + i + ' = ' + num*i);
// }





// 8. Even Numbers Printer


// for(i = 2 ; i <= 10 ; i+=2){
//     console.log(i);
// }





// 9. Factorial Calculator 


// var total = 1;
// for(i = 1 ; i <= 5 ; i++ ){
//     total = total * i;
// }
// console.log(total);




// 10. Smallest Integer Finder

// var i=1;
// while(i * i <= 50){
//     i++;
// }
// console.log(i);





// 11. Value Swapper


// var num1 = Number(window.prompt('Enter number 1'));
// var num2 = Number(window.prompt('Enter number 2'));

// console.log('"After Swapping: num1=' + num2 + ', num2=' + num1 + '"');






// 12. Movie Access Checker


// var age = Number(window.prompt('Enter your age'));
// var hasTicket = Boolean(window.prompt('Do you have a ticket?'));
// if(age >= 18 || hasTicket === true){
//     console.log("Access granted: true");
// }else{
//     console.log("Access granted: false");
// }





// 13. Largest Number Finder 


// var a = Number(window.prompt('Enter first number'));
// var b = Number(window.prompt('Enter second number'));
// var c = Number(window.prompt('Enter third number'));
// if(a >= b && a >= c){
//     console.log('"Largest number is: ' + a + '"');
// }else if(b >= a && b >= c){
//     console.log('"Largest number is: ' + b + '"');
// }else if(c >= a && c >= b){
//     console.log('"Largest number is: ' + c + '"');
// }





// 14. Salary Calculator


// var hours = Number(window.prompt('Enter number of hours'));
// var rate = Number(window.prompt('Enter hourly rate'));
// var overTime = (hours - 40) * 1.5 * rate;
// if(hours <= 40){
//     console.log('"Regular: $' + hours*rate + ', Overtime: $0, Total: $' + hours*rate + '"');
// }else{
//      console.log('"Regular: $' + 40*rate + ', Overtime: $' + overTime + ', Total: $' + (40*rate + overTime) + '"');
// }





// 15. BMI Calculator


// var weight = Number(window.prompt('Enter your weight in kilograms '));
// var height = Number(window.prompt('Enter your height in meters'));
// var bmi = weight / (height**2);
// if(bmi < 18.5){
//     console.log('"BMI: ' + bmi + ' - Underweight"');
// }else if(bmi >= 18.5 && bmi <= 24.9){
//     console.log('"BMI: ' + bmi + ' - Normal weight"');
// }else if(bmi >= 25 && bmi <= 29.9){
//     console.log('"BMI: ' + bmi + ' - Overweight"');
// }else if(bmi >= 30){
//     console.log('"BMI: ' + bmi + ' - Obese weight"');
// }






// 16.Shopping Cart Total


// var amount = Number(window.prompt('Enter purchase amount '));
// var tax = amount * (10/100);
// var discount = amount * (5/100);
// if(amount <= 100){
//     console.log('"Subtotal: $' + amount + ', Tax: $' + tax + ', Discount: $0, Final: $' + (amount + tax) + '"');
// }else{
//     console.log('"Subtotal: $' + amount + ', Tax: $' + tax + ', Discount: $' + discount + ', Final: $' + (amount + tax - discount) + '"');
// }





// 17. ATM Simulator


// var operation = Number(window.prompt('Enter operation number '));
// var currentBalance = Number(window.prompt('Enter your current balance '));
//  switch(operation){
//     case 1:
//         console.log('"Your balance is: $' + currentBalance + '"');
//         break;
//     case 2:
//         var amount = Number(window.prompt('Enter amount '));
//         console.log('"Withdrew $' + amount + '. New balance: $' + (currentBalance-amount) + '"');
//         break;
//     case 3:
//         var amount = Number(window.prompt('Enter amount '));
//         console.log('"Deposited $' + amount + '. New balance: $' + (currentBalance+amount) + '"');
//         break;
//     default:
//         console.log('Enter a valid operation');
// }






// 18. FizzBuzz


// for(i = 1 ; i <= 100 ; i++){
//     if(i % 3 === 0 && i % 5 === 0){
//         console.log('FizzBuzz');
//     }else if(i % 5 === 0){
//         console.log('Buzz');
//     }else if(i % 3 === 0){
//         console.log('Fizz');
        
//     }else{
//         console.log(i);
//     }
    
// }





// 19. Star Pattern Printer


// var rows = Number(window.prompt('Enter number of rows '));
// var str = "";
// for(i = 1 ; i<=rows ; i++){
//     for(j = 1 ; j<=i ; j++){
//         str +='*';
//     }
//     str += "\n";
// }
// console.log(str);





// 20. Sum of Digits