
// Q.1. Print Numbers 1 to 100 - Print all numbers from 1 to 100 using a loop. 

// for (let i = 1; i <= 100; i++) {
//     console.log(i);
// }



// Q.2.	Print Only Even Numbers - Print all even numbers between 1 and 50. 

// for (let i=1 ; i<=50; i++)
// {
//     if(i%2===0)
//     {
//     console.log(i);
//     }
// }


// Q.3.	FizzBuzz Problem - Print numbers from 1 to 50. If divisible by 3 print 'Fizz', if divisible by 5 print'Buzz', if divisible by both print 'FizzBuzz'. 

// for(let i=1; i<=50; i++)
// {
//     if(i%3===0 && i%5===0)
//     {
//         console.log("FizzBuzz:",i);
//     }
//     else if(i%3===0)
//     {
//         console.log("Fizz:",i);
//     }
//     else if(i%5===0)
//     {
//         console.log("Buzz:",i);
//     }
//     // else
//     // {
//     //     console.log(i);
//     // }
// }



// Q.5.	Factorial of a Number - Find factorial of a given number using loop. Example: 5 → 5 × 4 × 3 × 2 × 1. 

//  let number = 5;
//  let factorial = 1;
//  for (let i=1 ; i <= number; i++){
//     factorial = factorial * i;    
//  }
//  console.log("Factorial of :",number,"is" ,factorial);

// Q.6.	Reverse a Number - Input: 1234 Output: 4321. Use loop and condition. 

//     let num = 1234;
//     let reverse = 0;

//     while (num > 0) 
// {
//     let rem = num % 10;      
//     reverse = reverse * 10 + rem;
//     num = Math.floor(num / 10); 
// }

// console.log(reverse);


// Q.7.	Sum of Digits - Input: 456 Output: 4 + 5 + 6 = 15. 

// let num = 456;
// let sum = 0 ;

// while (num > 0)
//  {
//     let digit = num % 10; 
//     sum = sum + digit;
//     num = Math.floor(num / 10); 
// }

// console.log(sum);

// Q.8.	Count Digits in a Number - Input: 98765 Output: 5. 

// let number = 98765;
// let count = 0;

// while (number > 0) {
//     count ++ ;
//     number = Math.floor(number / 10);
// }

// console.log(count);

// Q.11. Largest Number in Array - Find the largest number using loop and condition. 

// let arr = [20, 25, 50, 45, 2];

// let large = arr[0];

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > large) {
//         large = arr[i];
//     }
// }

// console.log("Largest Number:", large);


// 14.	Pattern Printing (Star Pattern) - Print the following pattern:  
// * 
// * * 
// * * * 
// * * * * 

// for (let i = 1; i <= 4; i++) {
//     let pattern = "";

//     for (let j = 1; j <= i; j++) {
//         pattern += "* ";
//     }

//     console.log(pattern);
// }


// 10.	Multiplication Table - Print table of any number (up to 10). 

// let num = 10;
// for (let i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }



// Q.12.	Count Vowels in String - Loop through string and count vowels. 

// let str = "Welcome to E-Skills";
// let count = 0;

// for(let i of str){
//  if(i=="a" || i=="e" || i=="i" || i=="o"|| i=="u"){

//         count++;
//     }
// }
// console.log(count)


// Q.9.	Palindrome Number - Check if a number is palindrome. Example: 121 → Palindrome, 123 → Not palindrome. 

// let num = 123;

// let rev = num.toString().split("").reverse().join("");

// if(num == rev){
//     console.log("Palindrome");
// }

// else{
//     console.log("Not Palindrome");
// }


// Q.4.	Prime Number Checker - Take a number and check whether it is prime or not using loop and condition. 

// let num = 11 ;
// let count=0 

// for(let i =1 ; i<=num ; i++){
//     if(num%i==0 ){
//          count += 1        
//     }    
// }
//  console.log(count)
// if (count == 2){
//     console.log("prime number")
// }else{
//     console.log("not prime number")
// }

// Q.13.	Armstrong Number - Check if a number is Armstrong. Example: 153 → 1³ + 5³ + 3³ = 153. 

//  let num = 153;
// let sum = 0;

// for(let i of num.toString()){
//     sum = sum + i**3;
// }

// if(num == sum){
//     console.log("Armstrong");
// }

// else{
//     console.log("Not Armstrong");
// }
