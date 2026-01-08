const factorial = (num) => {
  let factorialNum = 1;
  if (num === 0) return factorialNum;
  while (num >= 1) {
    factorialNum *= num;
    num--;
  }
  return factorialNum;
};
console.log(factorial(5));
