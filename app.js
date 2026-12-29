
// "use strict";

// function getName(name) {

//     console.log(name + ' is active now')
// }

// getName('Alirza');
// getName('Farid');
// getName('Amin');



// function checkGreater(num1, num2) {

//     if (num1 > num2) {
//         return num1;
//     } else {
//         return num2;
//     }
// }

// function checkMax(a, b, c) {
//     console.log(`Maximum eded: ${checkGreater(checkGreater(a, b), c)}`)
// }



// checkMax(8, 10, 5);
// checkMax(10, 16, 9);
// checkMax(87, 90, 105);




// function getCurrency() {
//     let isRub = 1200;
//     let isDollar = 20;
//     let total = isRub + isDollar * 75;
//     console.log(`Bütün depozitlər üzrə məbləğ: ${total} rubl.`);
// };

// getCurrency();




// function min(a, b) {
//     if (a <= b) {
//         console.log(`Minimum eded: ${a}`);
//     } else {
//         console.log(`Minimum eded: ${b}`);
//     }
// }

// min(109, 10);




// function isLucky(num) {

//     let sumFirstThree = 0;
//     let sumLastThree = 0;

//     for (let i = 0; i < 3; i++) {
//         sumFirstThree += num % 10;
//         num = (num - num % 10) / 10;
//     }

//     for (let i = 3; i < 6; i++) {
//         sumLastThree += num % 10;
//         num = (num - num % 10) / 10;
//     }

//     if (sumFirstThree === sumLastThree) {
//         console.log(true)
//     } else {
//         console.log(false)
//     }
// }

// isLucky(902452);




// function isEven(num) {
//     if (num > 0) {
//         if (num % 2 === 0) {
//             console.log(`${num} ededi cutdur`);
//         } else {
//             console.log(`${num} ededi tekdir`);
//         }
//     }
// }


// isEven(7);



// function numCounter(text) {

//     let n = text.length;

//     console.log("Bu metnin icerisindeki ededler:")

//     for (let i = 0; i < n; i++) {
//         if (!Number.isNaN(text[i] * Math.random())) {

//             console.log(text[i])
//         }
//     }
// };

// numCounter('abc6780098opl');



// function isFactorial(num) {

//     let fact = 1;

//     if (num === 0) {
//         console.log(`${num}! = ${fact}`);
//     } else {
//         for (let i = 1; i <= num; i++) {
//             fact *= i;
//         }
//         console.log(`${num}! = ${fact}`);
//     }
// }


// isFactorial(5);



// function checkNumber(num) {

//     if (num > 0) {
//         console.log(`${num} ededi musbetdir`)
//     } else if (num < 0) {
//         console.log(`${num} ededi menfidir`)
//     } else {
//         console.log("eded sifirdir")
//     }
// }



// checkNumber(0);
// checkNumber(-5);
// checkNumber(190);


// const isNumber = +prompt('ededi daxil edin: ');
// let sum = 0;

// for (let i = 1; i < isNumber; i++) {
//     if (isNumber % i === 0) {
//         sum += i;
//     }
// }

// if (isNumber >= 1) {
//     if (sum === isNumber) {
//         console.log(`${isNumber} ededi mukemmeldir`)
//     } else {
//         console.log(`${isNumber} ededi mukemmel deyil`)
//     }
// }


// let isMonth = prompt('Kicik herfle ayi daxil edin');

// switch (isMonth) {

//     case 'yanvar':
//     case 'mart':
//     case 'may':
//     case 'iyul':
//     case 'avqust':
//     case 'dekabr':
//         console.log(`${isMonth} ayi 31 gun cekir`)
//         break;

//     case 'aprel':
//     case 'iyun':
//     case 'sentyabr':
//     case 'oktyabr':
//     case 'noyabr':
//         console.log(`${isMonth} ayi 30 gun cekir`)
//         break;

//     case 'fevral':
//         console.log(`${isMonth} ayi 28 gun cekir`) // calendar of 2026
//         break;

//     default:
//         console.log('Error');
// }



// let num1 = +prompt('1-ci ededi daxil edin');
// let num2 = +prompt('2-ci ededi daxil edin');

// if (num1 > 0 && num2 > 0) {

//     while (num1 !== num2) {

//         if (num1 > num2) {
//             num1 = num1 - num2;
//         } else if (num1 < num2) {
//             num2 = num2 - num1;
//         }
//     }

//     console.log(num1);
// }


// let isWord = prompt('Sozu daxil edin');

// function getReverse(isWord) {

//     let n = isWord.length;
//     let palindrom = "";

//     for (let i = 0; i < n; i++) {
//         palindrom += isWord[n - 1 - i];
//     }

//     return palindrom;
// }

// if (isWord === getReverse(isWord)) {
//     console.log(`${isWord} palindromdur`);
// } else {
//     console.log(`${isWord} palindrom deyil`);
// }



// let isNumber = +prompt('Bir eded daxil edin')
// let temp = isNumber; // Creating the temporary variable
// let counter = 0;

// while (isNumber !== 0) {
//     counter++;
//     isNumber = (isNumber - isNumber % 10) / 10;
// }

// let sum = 0;
// let remainder = 0;


// isNumber = temp; // Reassigning the value of the variable temp to isNumber,since isNumber equals to 0 after the while loop ends

// while (isNumber !== 0) {
//     remainder = (isNumber % 10) ** counter;
//     sum += remainder;
//     isNumber = (isNumber - isNumber % 10) / 10;
// }

// isNumber = temp; // Reassigning the value of the variable temp to isNumber,since isNumber equals to 0 after the while loop ends


// if (isNumber === sum) {
//     console.log(`${isNumber} Armstrong ededidir`)
// } else {
//     console.log(`${isNumber} Armstrong ededi deyil`)
// }



// let isText = prompt('metni daxil edin');
// let isLetter = prompt('herfi daxil edin');
// let counter = 0;
// let n = isText.length;

// for (let i = 0; i < n; i++) {
//     if (isText[i] === isLetter) {
//         counter++;
//     }
// }

// console.log(`${isLetter},${counter} defe tekrarlanib`);




// function integer(a) {

//     if (Math.round(a) === a) {
//         console.log(true)
//     } else {
//         console.log(false)
//     }
// }

// integer(5);
// integer(5.2);
// integer('%!@#/')


// function getSum(isNumber) {

//     let sum = 0;
//     let remainder = 0;

//     if (isNumber / 100 > 1 && isNumber / 100 < 10)/* Check whether the number really consists of 3 digits */ {
//         while (isNumber !== 0) {

//             remainder = isNumber % 10;
//             sum += remainder;
//             isNumber = (isNumber - isNumber % 10) / 10;

//         }
//         console.log(`Sum = ${sum}`);
//     }
// }


// getSum(921);







