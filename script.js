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
  type: 'premimum',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'premimum',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'basic',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'standard',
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

// app


const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const calcPrintBalance = function(movements) {
  const balance = movements.reduce((acc, mov) => acc + mov, 0)
  labelBalance.textContent = `${balance} EUR`;
}

calcPrintBalance(movements);

calcPrintBalance(account1.movements)

const createUsername = function(accs) {
  accs.forEach(function(acc) {
    acc.username = acc.owner
                .toLowerCase()
                .split(' ')
                .map(name => name[0])
                .join('');
  })
}

const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = '';

  // const movs = movements;
  // sort will mutate the original array, which we donot want
  // hence create a new copy of the array using slice, then sort it
  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements; 

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
        <div class="movements__value">${mov}€</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

let sorted = false;

btnSort.addEventListener('click', function(e) {
  e.preventDefault();

  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});



createUsername(accounts);
console.log(accounts);

const calcDisplaySummary = function(acc) {
  const incomes = acc.movements
                .filter(mov => mov > 0)
                .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${incomes} 💶`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${Math.abs(out)} 💶`;

  const interest = acc.movements
        .filter(mov => mov > 0)
        .map(deposit => (deposit * 1.2)/100)
        .filter((int, i, arr) => {
                  // console.log(arr);
                    return int >= 1;
                  })
        .reduce((acc, int) => acc + int, 0);
  
  labelSumInterest.textContent = `${interest}💶`;
};
calcDisplaySummary(account1)
// calcPrintBalance(account1.movements)

const totalDepositsUSD = movements
  .filter((mov) => mov > 0)
  .map(mov => mov * 1.1)
  .reduce((acc, cur) => acc + cur, 0)

console.log(totalDepositsUSD)
console.log(accounts)

const account = accounts.find(acc => acc.owner === 'Jessica Davis')
console.log(account)

// login feature

const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);

  labelBalance.textContent = `${acc.balance}€`;
};

const updateUI = function(acc) {

    displayMovements(acc.movements)

    // display balance 
    calcDisplayBalance(acc);

    // display summary
    calcDisplaySummary(acc);
}

let currentAccount;

btnLogin.addEventListener('click', function(e) {
  e.preventDefault(); // prevent form from submitting

  currentAccount = accounts.find(acc => acc.username === inputLoginUsername.value);
  console.log(currentAccount)

  if(currentAccount?.pin === Number(inputLoginPin.value)) {
    // display ui
    labelWelcome.textContent = `Welcome back, ${currentAccount.owner.split(' ')[0]}`;

    containerApp.style.opacity = 100;
    // display movements

    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    updateUI(currentAccount);
    console.log('LOGIN')
  }
});

// trasferring the money

btnTransfer.addEventListener('click', function(e) {
  e.preventDefault();

  const amount = Number(inputTransferAmount.value);
  const receiverAcc = accounts.find(acc => acc.username === inputTransferTo.value);

  console.log(amount, receiverAcc);

  if(
    amount > 0 && 
    currentAccount.balance >= amount && 
    receiverAcc?.username !== currentAccount.username) {
        console.log('Transfer valid')
        currentAccount.movements.push(-amount);
        receiverAcc.movements.push(amount);
        updateUI(currentAccount);

        inputTransferTo.value = '';
        inputTransferAmount.value = '';
        inputTransferAmount.blur(); 
    }
}) 

// loan grants
btnLoan.addEventListener('click', function(e) {
  e.preventDefault();

  const amount = Number(inputLoanAmount.value);

  if(amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    currentAccount.movements.push(amount);
    updateUI(currentAccount)
  }

  inputLoanAmount.value = '';
})

// closing the account

btnClose.addEventListener('click', function(e) {
  e.preventDefault();
  console.log('Delete');

  if(inputCloseUsername.value === currentAccount.username && 
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(acc => acc.username === currentAccount.username);

    console.log(index);

    // delete account
    accounts.splice(index, 1);

    // hide ui
    containerApp.style.opacity = 0;

  }
})





// DOM manipulation





// LECTURES


// // const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// // /////////////////////////////////////////////////

// // // array methods

// // let arr = ['a', 'b', 'c', 'd', 'e'];

// // // slice - extract any part of the array, without changing the original array
// // // [begin, end)
// // console.log(arr.slice(2));
// // console.log(arr.slice(2, 3));

// // console.log(arr.slice(-2));
// // console.log(arr.slice(1, -2)); // will extract from one up until the last two elements
// // console.log(arr.slice());
// // console.log([...arr]);

// // // SPLICE
// // // [begin, number of elements to delete]
// // // works almost the same, but it changes the original array

// // console.log(arr.splice(2));
// // console.log(arr); // extracted element will be gone from the original array

// // // use case - simply remove the last element from the array
// // arr.splice(-1);

// // // REVERSE
// // // mutate the original array


// // arr = ['a', 'b', 'c', 'd', 'e'];
// // const arr2 = ['j', 'k', 'l', 'm', 'n'];

// // console.log(arr2.reverse()); 

// // // concate

// // const letters = arr.concat(arr2);
// // console.log(letters);

// // // or
// // console.log([...arr, ...arr2]);

// // // JOIN
// // // output will be the string with the letter we specified
// // console.log(letters.join('-'));

// // at method
// // difference - 

// creating username (initials) 
// Chetna gupta - cg

// const user = 'Chetna gupta';

// const username = user.toLowerCase().split(' ').map(
//   function(name) {
//     return name[0];
//   }
// ).join('');

// const arr = [23, 11, 64]
// console.log(arr[0]);
// console.log(arr.at(1));

// // to get the last element of the array - traditional method
// console.log(arr[arr.length - 1]);
// // new
// console.log(arr.slice(-1)[0]);
// // or
// console.log(arr.at(-1));

// // LOOPING ARRAY - forEach


// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// // positive - deposits
// // negative - withdrawal

// for (const [i, movement] of movements.entries()) {
//   if(movement > 0) console.log(`Movements ${i + 1}: You deposited ${movement}`);
//   else console.log(`Movements ${i + 1}: You withdraw ${movement}`)
// }

// // forEach method is a higher order function, which takes a callback function
// // when did the cb function actually called 
// // it will loop over the array and in each iteration it will call the array

// console.log("--------FOREACH---------")

// // order - current element, index, entire array that we are looping over 

// movements.forEach(function(movement, i, array) {
//   if(movement > 0) console.log(`Movements ${i + 1}: You deposited ${movement}`);
//   else console.log(`Movements ${i + 1}: You withdraw ${movement}`)
// })

// // 0: function(200)
// // 1: function(450)
// // 0: function(-400)......so on

// // difference - we can not break out of a for each loop

// // for each method for set and maps

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// currencies.forEach(function(currentValue, key, map) {
//   console.log(`${key}: ${currentValue}`);
// }) 

// // for set
// // a set doesnot have key or indexes
// const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EUR']);

// console.log(currenciesUnique);

// currenciesUnique.forEach(function(value, key, set) {
//   console.log(`${key}: ${value}`)
// })

// Data transformation with Map, reduce and filter

/////////////////////////////////////////////////////
// Map
// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// const eurToUsd = 1.1;

// // const newMovements = movements.map(function(mov) {
// //   return mov*eurToUsd;
// // })

// const newMovements = movements.map(mov => mov*eurToUsd)

// const movementsDescriptions = movements.map((mov, i) => {
//   if(mov > 0) {
//     return (`Movement ${i + 1}: You deposited ${mov}`)
//   } else {
//     return (`Movement ${i + 1}: You withdraw ${mov}`)
//   }
// })

// console.log(movementsDescriptions);




// console.log(movements)
// console.log(newMovements)

// const movementUSDfor = [];

// for(const mov of movements) {
//   movementUSDfor.push(mov * eurToUsd)
// }
// console.log(movementUSDfor)

// // const deposits = movements.filter(function(mov) {
// //   return mov > 0
// // })

// const deposits = movements.filter((mov) => mov > 0)

// const withdrawals = movements.filter(function(mov) {
//   return mov < 0
// })

// console.log(movements);
// console.log(deposits);
// console.log(withdrawals);

// // reduce

// const balance = movements.reduce(function(acc, cur) {
//   console.log(acc)
//   return acc + cur 
// }, 0)

// console.log(balance)

// get the max value

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// const max = movements.reduce((acc, cur) => acc = acc > cur ? acc : cur, movements[0])

// console.log(max)


// PIPELINE

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

const eurToUsd = 1.1;
// const totalDepositsUSD = movements
//   .filter((mov) => mov > 0)
//   .map(mov => mov * 1.1)
//   .reduce((acc, cur) => acc + cur, 0)


// findlast 

console.log(movements);
const lastWithdrawal = movements.findLast(mov => mov < 0);
console.log(lastWithdrawal)

// findlastindex

const latestLargeMovementIndex = movements.findLastIndex(mov => Math.abs(mov) > 1000)

console.log(latestLargeMovementIndex)
console.log(`Your latest large movement was ${
  movements.length - latestLargeMovementIndex} 
  movements ago`
);

// some and every

// includes - return a boolean if a value exists or not
// it is basically testing for equality
console.log(movements);
console.log(movements.includes(-130));

// but what if i want to test conditionally

// some

// check if there is any positive movement in the array

const anyDeposits = movements.some(mov => mov > 16555);
console.log(anyDeposits);

// sorting array

const owners = ['Jonas', 'Zach', 'Adam', 'Martha'];
console.log(owners.sort()); // mutates the original array

console.log(owners)
console.log(movements);
// console.log(movements.sort()); // sort does sorting as a string


// return < 0, A, B // keep order
// return > 0, B, A // switch order
movements.sort((a, b) => {
  if(a > b) return 1;

  if(b > a) return -1;
})
console.log(movements);

// array grouping
console.log(movements);

const groupedMovements = Object.groupBy(movements, movement => movement > 0 ? 'deposits' : 'withdrawals')

console.log(groupedMovements);

const groupedByActivity = Object.groupBy(accounts, account => {
  const movementCount = account.movements.length;

  if(movementCount >= 8) return 'very active';
  if(movementCount >= 4) return 'active';
  if(movementCount >= 4) return 'moderate';
  return 'inactive';
})

console.log(groupedByActivity);

// const groupedAccounts = Object.groupBy(accounts, account => account.type);
const groupedAccounts = Object.groupBy(accounts, ({ type }) => type);

console.log(groupedAccounts);

// how to progammatically fill the array?

console.log([1,2,3,4,5,6]);
console.log(new Array(1, 2, 3, 4, 5, 6));

const x = new Array(7);
console.log(x);

console.log(x.map(() => 5)); // wrong

// x.fill(1) // mutates the underline array
// x.fill(1, 3) // specify from where you want to fill the value
x.fill(1, 3, 5) // specify from where you want to fill the value and end

x.fill(23, 4, 6)
console.log(x);

// Array.from
const y = Array.from({length: 7}, () => 1);
console.log(y);

// index is the second parameter, so for the first parameter we need a throw away variable,
// although we do not use it, hence we can have any parameter there
// const z = Array.from({length: 7}, (cur, i) => i + 1)

const z = Array.from({length: 7}, (_, i) => i + 1)
console.log(z);

const t = Array.from({length: 100}, (_, i) => Math.trunc(Math.random()*100 + 1))
console.log(t);

// in order to create arrays from array like structures like maps or sets
// they can be converted to real arrays using from
// another structure is querySelectorAll - returns a node list
// but a node list do not have methods like array or map,



labelBalance.addEventListener('click', function() {
  const movementsUI = Array.from(document.querySelectorAll('.movements__value'));
  
  console.log(movementsUI.map(el => el.textContent.replace('€', '')));
})

// non-destructive alternatives

// reversing the array

console.log(movements)
// const reversedMov = movements.reverse() // mutates the original array
console.log(movements)

const reversedMov = movements.slice().reverse();
console.log(reversedMov)

// sort
// toSorted (sort), toSpliced (splice)

// movements[1] = 2000;
// or
const newMovements = movements.with(1, 2000);
console.log(newMovements)

console.log(movements);

// which method to use and when

// summary

// know if you want to mutate the original array or not

// Array practice method
// 1.
// find the total deposits occur into the bank
// const bankDepositSum = accounts.map(acc => acc.movements).flat().filter(mov => mov > 0).reduce((acc, mov) => acc + mov, 0)

// or
const bankDepositSum = accounts.flatMap(acc => acc.movements).filter(mov => mov > 0).reduce((sum, cur) => sum + cur, 0);
console.log(bankDepositSum)

// 2. how many deposits have had in the bank with atleast 1000 dollar ?

// const numDeposits1000 = accounts.flatMap(acc => acc.movements).filter(mov => mov >= 1000).length;

// or
const numDeposits1000 = accounts.flatMap(acc => acc.movements).reduce((count, cur) => cur >= 1000 ? count + 1: count + 0 , 0)
console.log(numDeposits1000)


let a = 10;
// console.log(a++);
// console.log(a);

console.log(++a)
console.log(a)

// 3. 
// return an object having sums of deposits and withdrawal
const sums = accounts.flatMap(acc => acc.movements).reduce((sums, cur) => {
  cur > 0 ? sums.deposits += cur : sums.withdrawal += cur;
  return sums;
},  {deposits: 0, withdrawal: 0})

console.log(sums)

const {deposits, withdrawal} = accounts.flatMap(acc => acc.movements).reduce((sums, cur) => {
  cur > 0 ? sums.deposits += cur : sums.withdrawal += cur;
  return sums;
},  {deposits: 0, withdrawal: 0})

console.log(deposits, withdrawal)



// 4. convert any string to title case
// title case - all the letters in the strings are capatilized except some of them

// this is a nice title -> This Is a Nice Title

const convertTitleCase = function(title) {
  const exceptions = ['a', 'an', 'the', 'but', 'or', 'on', 'in', 'with', 'is'];

  // loop through the array and capitilize the words that are not in the exception

  const titleCase = title.toLowerCase().split(' ').map(word => exceptions.includes(word) ? word : word[0].toUpperCase() + word.slice(1)).join(' ');

  return titleCase;
}

console.log(convertTitleCase('this is a nice title'))
console.log(convertTitleCase('this is a nice title, this is a LONG title but not too long'))
console.log(convertTitleCase('this is a nice title, this is a another title wiiht an EXAMPLE'))






















//////////////////////////////////////// challenge/////////////////////

// // Coding Challenge #1

// /* 
// Julia and Kate are doing a study on dogs. So each of them asked 5 dog owners about their dog's age, and stored the data into an array (one array for each). For now, they are just interested in knowing whether a dog is an adult or a puppy. A dog is an adult if it is at least 3 years old, and it's a puppy if it's less than 3 years old.

// Create a function 'checkDogs', which accepts 2 arrays of dog's ages ('dogsJulia' and 'dogsKate'), and does the following things:

// 1. Julia found out that the owners of the FIRST and the LAST TWO dogs actually have cats, not dogs! So create a shallow copy of Julia's array, and remove the cat ages from that copied array (because it's a bad practice to mutate function parameters)
// 2. Create an array with both Julia's (corrected) and Kate's data
// 3. For each remaining dog, log to the console whether it's an adult ("Dog number 1 is an adult, and is 5 years old") or a puppy ("Dog number 2 is still a puppy 🐶")
// 4. Run the function for both test datasets

// HINT: Use tools from all lectures in this section so far 😉

// TEST DATA 1: Julia's data [3, 5, 2, 12, 7], Kate's data [4, 1, 15, 8, 3]
// TEST DATA 2: Julia's data [9, 16, 6, 8, 3], Kate's data [10, 5, 6, 1, 4]

// GOOD LUCK 😀
// */

// // const julia = [3, 5, 2, 12, 7];
// // const kate = [4, 1, 15, 8, 3];

// // const shallowJulia = julia.slice(1, 3)
// // console.log(julia)
// // console.log(shallowJulia)

// // const checkDogs = function(dogs) {

// //   dogs.forEach(function(dogAge, i) {
// //     const type = dogAge <= 3 ? 'puppy' : 'adult'

// //     console.log(`Dog number ${i + 1} is an ${type}, and is ${dogAge} years old`)

// //   }); 
// // }

// // const checkDogs = function(dogsJulia, dogsKate) {
// //   const correctedJuliaDogs = dogsJulia;
// //   correctedJuliaDogs.splice(0, 1);
// //   correctedJuliaDogs.splice(-2);

// //   const dogs = correctedJuliaDogs.concat(dogsKate);
// //   dogs.forEach(function (dog, i) {
// //     if (dog >= 3) {
// //       console.log(`Dog number ${i + 1} is an adult, and is ${dog} years old`);
// //     } else {
// //       console.log(`Dog number ${i + 1} is still a puppy 🐶`);
// //     }
// //   });
// //   console.log(dogs);
// //   console.log(correctedJuliaDogs);
// // }

// // checkDogs(julia, kate);


// // checkDogs(julia)


// // Coding Challenge #2

// /* 
// Let's go back to Julia and Kate's study about dogs. This time, they want to convert dog ages to human ages and calculate the average age of the dogs in their study.

// Create a function 'calcAverageHumanAge', which accepts an arrays of dog's ages ('ages'), and does the following things in order:

// 1. Calculate the dog age in human years using the following formula: if the dog is <= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 years old, humanAge = 16 + dogAge * 4.
// 2. Exclude all dogs that are less than 18 human years old (which is the same as keeping dogs that are at least 18 years old)
// 3. Calculate the average human age of all adult dogs (you should already know from other challenges how we calculate averages 😉)
// 4. Run the function for both test datasets

// TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
// TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]


// */

// // const julia = [3, 5, 2, 12, 7];
// // const kate = [4, 1, 15, 8, 3];

// // const 


// // const calcAverageHumanAge = function(dogAge) {
// //   const humanAge = dogAge.map(function(age) {
// //     if(age <= 2) return 2 * age;
// //     else return 16 + age * 4;
// //   })
// //   console.log(humanAge);

// //   const humans = humanAge.filter((age) => age >= 18)
// //   console.log(humans)

// //   const avg = humans.reduce(function(acc, cur) {
// //     return acc + cur;
// //   }, 0) / humans.length
// //   console.log(avg)
// // }

// // calcAverageHumanAge(julia)

// // Coding Challenge #3

// /* 
// Rewrite the 'calcAverageHumanAge' function from the previous challenge, but this time as an arrow function, and using chaining!

// TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
// TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]

// GOOD LUCK 😀
// */

// // const calcAverageHumanAge = function(dogAge) {
// //   const humanAge = dogAge.map(function(age) {
// //     if(age <= 2) return 2 * age;
// //     else return 16 + age * 4;
// //   })
// //   console.log(humanAge);

// //   const humans = humanAge.filter((age) => age >= 18)
// //   console.log(humans)

// //   const avg = humans.reduce(function(acc, cur) {
// //     return acc + cur;
// //   }, 0) / humans.length
// //   console.log(avg)
// // }
// //////////////////////// challenge 4 ////////////////////

// /*
// This time, Julia and Kate are studying the activity levels of different dog breeds.

// YOUR TASKS:
// 1. Store the the average weight of a "Husky" in a variable "huskyWeight"
// 2. Find the name of the only breed that likes both "running" and "fetch" ("dogBothActivities" variable)
// 3. Create an array "allActivities" of all the activities of all the dog breeds
// 4. Create an array "uniqueActivities" that contains only the unique activities (no activity repetitions). HINT: Use a technique with a special data structure that we studied a few sections ago.
// 5. Many dog breeds like to swim. What other activities do these dogs like? Store all the OTHER activities these breeds like to do, in a unique array called "swimmingAdjacent".
// 6. Do all the breeds have an average weight of 10kg or more? Log to the console whether "true" or "false".
// 7. Are there any breeds that are "active"? "Active" means that the dog has 3 or more activities. Log to the console whether "true" or "false".

// BONUS: What's the average weight of the heaviest breed that likes to fetch? HINT: Use the "Math.max" method along with the ... operator.

// TEST DATA:
// */

// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];

// const huskyWeight = breeds.find(b => b.breed === 'Husky').averageWeight
// console.log(huskyWeight)

// const dogBothActivities = breeds.find(breed => breed.activities.includes('running') && breed.activities.includes('fetch')).breed;

// const allActivities = breeds.map(breed => breed.activities).flat();

// const uniqueActivities = new Set(allActivities)
// console.log(uniqueActivities)

// console.log(allActivities)

// console.log(dogBothActivities)
// // const arr = [1,2,3,4];

// // const newArr = arr.map(num => num*2);
// // console.log(newArr)
// // console.log(arr)
// // const calcAverageHumanAge = do

// const firstWithdrawal = movements.find(mov => mov < 0) 
// console.log(movements)
// console.log(firstWithdrawal)

// // every
// // returns true if all of the elements satisfies a certain condition that we pass in

// console.log(account4.movements.every(mov => mov > 0))

// // separate callback
// const deposit = mov => mov > 0;
// console.log(movements.some(deposit));


// // flat and flatmap

// const a = [[1,2,3], [4,5,6], 7, 8];
// console.log(a.flat()); // only goes to level 1 

// const aDeep = [[[1,2],3], [4,[5,6]], 7, 8];
// console.log(aDeep.flat(2)); // defining the depth

// const accountMovements = accounts.map(acc => acc.movements);
// console.log(accountMovements)

// console.log(accountMovements.flat().reduce((acc, mov) => acc + mov, 0))


// // or 
// // flatMap - flat + map 


