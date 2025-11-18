// Task 7

function filterNames(arr) {
  return arr.filter(name => name.trim().length <= 5);
}

console.log(filterNames(['Евдоким','Ivan', 'Игнат', 'Denis ']));


// Task 8

function transformNumbers(arr) {
  return arr.map(num => 
    (num % 3 === 0 && num % 5 === 0) ? 0 : num ** 3
  );
}

console.log(transformNumbers([7, 8, 15, 30, 2]));

//Task 9

function getWordLengths(arr) {
  return arr.map(word => word.length);
}

console.log(getWordLengths(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));

// Task 10

function wrapInDiv(arr) {
  return arr.map(num => <div>${num}</div>);
}

console.log(wrapInDiv([1, 2, 3, 4, 5]));

// Task 11

function filterEvenLetters(arr) {
  return arr.filter(word => word.length % 2 === 0);
}

console.log(filterEvenLetters(['ab', 'abc', 'abcd']));// Task 7

function filterNames(arr) {
  return arr.filter(name => name.trim().length <= 5);
}

console.log(filterNames(['Евдоким','Ivan', 'Игнат', 'Denis ']));


// Task 8

function transformNumbers(arr) {
  return arr.map(num => 
    (num % 3 === 0 && num % 5 === 0) ? 0 : num ** 3
  );
}

console.log(transformNumbers([7, 8, 15, 30, 2]));

//Task 9

function getWordLengths(arr) {
  return arr.map(word => word.length);
}

console.log(getWordLengths(['Термос', 'Ураган', 'Земля', 'Комбо', 'Корень']));

// Task 10

function wrapInDiv(arr) {
  return arr.map(num => <div>${num}</div>);
}

console.log(wrapInDiv([1, 2, 3, 4, 5]));

// Task 11

function filterEvenLetters(arr) {
  return arr.filter(word => word.length % 2 === 0);
}

console.log(filterEvenLetters(['ab', 'abc', 'abcd']));