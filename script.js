'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// /////////////////////////////////////////////////

// // array methods

// let arr = ['a', 'b', 'c', 'd', 'e'];

// // slice - extract any part of the array, without changing the original array
// // [begin, end)
// console.log(arr.slice(2));
// console.log(arr.slice(2, 3));

// console.log(arr.slice(-2));
// console.log(arr.slice(1, -2)); // will extract from one up until the last two elements
// console.log(arr.slice());
// console.log([...arr]);

// // SPLICE
// // [begin, number of elements to delete]
// // works almost the same, but it changes the original array

// console.log(arr.splice(2));
// console.log(arr); // extracted element will be gone from the original array

// // use case - simply remove the last element from the array
// arr.splice(-1);

// // REVERSE
// // mutate the original array


// arr = ['a', 'b', 'c', 'd', 'e'];
// const arr2 = ['j', 'k', 'l', 'm', 'n'];

// console.log(arr2.reverse()); 

// // concate

// const letters = arr.concat(arr2);
// console.log(letters);

// // or
// console.log([...arr, ...arr2]);

// // JOIN
// // output will be the string with the letter we specified
// console.log(letters.join('-'));

// at method
// difference - 

const arr = [23, 11, 64]
console.log(arr[0]);
console.log(arr.at(1));

// to get the last element of the array - traditional method
console.log(arr[arr.length - 1]);
// new
console.log(arr.slice(-1)[0]);
// or
console.log(arr.at(-1));

// LOOPING ARRAY - forEach




















