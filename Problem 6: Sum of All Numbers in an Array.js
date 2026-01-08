const sum = (numArr) => {
  let sumAll = 0;
  numArr.forEach((num) => {
    sumAll+=num;
  });
  return sumAll;
};
console.log(sum([1, 2, 3, 4]));