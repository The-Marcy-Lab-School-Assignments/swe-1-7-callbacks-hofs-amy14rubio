// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) =>
  arr.forEach((element, index) =>
    console.log(`Value: ${element}, index: ${index}.`)
  );

const makePeopleHappy = (arr) =>
  arr.forEach((key) => (key.isHappy ? key : (key.isHappy = true)));

const getEvenNumbers = (arr) => arr.filter((num) => num % 2 === 0);

const doubleEveryNumber = (arr) => arr.map((num) => num * 2);

const convertToBooleans = (arr) => arr.map((num) => !!num);

// Create your own Higher Order Functions:
const myForEach = (arr, callback) => {
  for (const element of arr) callback(element);
};

const myMap = (arr, transform) => {
  let newArr = [];
  for (element of arr) newArr.push(transform(element));
  return newArr;
};

const myFilter = (arr, test) => {
  let newArr = [];
  for (element of arr) test(element) ? newArr.push(element) : element;
  return newArr;
};

const myFind = (arr, test) => {
  for (element of arr) {
    if (test(element)) return element;
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
