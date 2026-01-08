const even = (numArr) => {
  let evenArr = [];
  numArr.forEach((num) => {
    if (num % 2 === 0) {
      evenArr.push(num);
    }
  });
  return evenArr;
};
console.log(even([1, 2, 3, 4, 5, 6]));
