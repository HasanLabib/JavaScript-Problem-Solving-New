const maximun = (numArr) => {
  return Math.max(...numArr);
};
console.log(maximun([5, 1, 9, 3]));

const maximum2 = (numArr) => {
  const max = numArr[0];
  numArr.forEach((num) => {
    if (num > max) {
      max = num;
    }
  });
  return max;
};
console.log(maximun([5, 1, 9, 3]));
