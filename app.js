
"use strict";


// function reverseNumber(num) {

//     let i = 0;
//     while (num / 10 > 0 || num / 10 < 0) {
//         if (num / 10 < 0 && i > 0) {
//             console.log(-(num % 10))
//         } else {
//             console.log(num % 10)
//         }
//         num = (num - num % 10) / 10;
//         i++;
//     }
// }

// reverseNumber(1234);
// reverseNumber(-149);




// function isPrime(num) {

//     if (num === 1) {
//         console.log('1 ne sade ne murekkebdir')
//     } else if (Math.round(num) === num && num > 0) {
//         for (let i = 2; i <= 7; i++) {
//             if (i === 4 || i === 6) {
//                 continue;
//             } else if ((Math.round(num / i) === num / i)) {
//                 if (num / i > 1) {
//                     console.log(true);
//                     break;
//                 }
//             } else {
//                 console.log(false);
//                 break;
//             }
//         }
//     }
// }


// function showPrimes(start, end) {

//     for (let i = start; i <= end; i++) {


//         if (i % 2 >= 1 && i % 3 >= 1 && i % 5 >= 1 && i % 7 >= 1) {
//             console.log(i);
//         }
//     }
// }


// isPrime(12);
// isPrime(28);



// function getFibonacci(n) {

//     let fib = new Array(n);

//     fib[0] = 0;
//     fib[1] = 1;

//     for (let i = 0; i < n - 2; i++) {
//         fib[i + 2] = fib[i] + fib[i + 1];
//     }


//     console.log(fib);
// }

// getFibonacci(19);




// function evaluateStudent(score, attendance) {
//     if (score == null || attendance == null) {
//         console.log("Melumatlar tam deyil")
//     } else if (score >= 91 && score <= 100) {
//         console.log(`${score} - A`)
//         score = 'A'
//     } else if (score >= 81 && score <= 90) {
//         console.log(`${score} - B`)
//         score = 'B'
//     } else if (score >= 71 && score <= 80) {
//         console.log(`${score} - C`)
//         score = 'C'
//     } else if (score >= 61 && score <= 70) {
//         console.log(`${score} - D`)
//         score = 'D'
//     } else if (score >= 51 && score <= 60) {
//         console.log(`${score} - E`)
//         score = 'E'
//     } else if (score >= 0 && score <= 50) {
//         console.log(`${score} - F`)
//         score = 'F'
//     }


//     if (score === 'A' || score === 'B' && attendance > 85) {
//         console.log("Teqaud qazandiniz")
//     }
// }

// evaluateStudent(82, 86);



// function isAscending(num) {

//     let result = undefined;
//     num = String(num);

//     for (let i = 0; i < num.length - 1; i++) {
//         if (Number(num[i + 1]) >= Number(num[i])) {
//             result = true;
//         } else {
//             result = false;
//             console.log(false);
//             break;
//         }
//     }

//     if (result === true) {
//         console.log(result);
//     }

// }


// isAscending(1145);
// isAscending(1115);



// function findMinMaxDigit(num) {

//     num = String(num);
//     let max = Number(num[0]);
//     let min = Number(num[0]);


//     for (let i = 0; i < num.length; i++) {
//         if (Number(num[i]) > max) {
//             max = Number(num[i]);
//         } else if (min > Number(num[i])) {
//             min = Number(num[i]);
//         }
//     }
//     console.log(`Maximum element: ${max}`, `Minimum element: ${min}`)
// }

// findMinMaxDigit(3159);



// let balance = 1000;


// function deposit(amount) {

//     if (amount < 0 || amount === undefined) {
//         console.log('xeta')
//         return;
//     }
//     console.log(`Result balance: ${balance += amount}`)
// }


// function withdraw(amount) {
//     if (balance < amount) {
//         console.log('Kifayet qeder vesait yoxdur')
//         return;
//     }

//     console.log(`Result balance: ${balance -= amount}`)
// }



// const checkBalance = () => console.log(`Balance: ${balance}`);


// deposit(2000);
// withdraw(200);
// checkBalance();


// function wordCounter(sentence) {

//     let letterCollector = "";
//     let word = 0;

//     for (let i = 0; i < sentence.length; i++) {

//         if (sentence[i] === " ") {
//             continue;
//         } else {
//             letterCollector += sentence[i];
//             if (sentence[i + 1] === " ") {
//                 letterCollector = "";
//                 word++;
//             }
//         }
//     }

//     console.log((word));
// }


// wordCounter('   Salam     herkese    men   Alirza  necesiniz     ')




// function digitalRoot(num) {

//     let isNew = 0;
//     while (num > 9) {
//         num = String(num);

//         let n = num.length;
//         isNew = 0;

//         for (let i = 0; i < n; i++) {
//             isNew += Number(num[i]);
//         }

//         num = isNew;
//     }

//     console.log(isNew);

// }


// digitalRoot(987);


// function findLCM(a, b) {
//     let copy_a = a;
//     let copy_b = b;

//     if (a > 0 && b > 0 && Math.round(a) === a && Math.round(b) === b) {
//         while (a !== b) {
//             if (a > b) {
//                 a -= b;
//             } else if (a < b) {
//                 b -= a;
//             }
//         }

//         console.log(`LCM = ${copy_a * copy_b / a}`)
//     }

// }



// findLCM(16, 30)