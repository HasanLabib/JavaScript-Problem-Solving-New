const removeDuplicate = (numArr) => {
  const newArray = [];
  lengthNum = numArr.length;
  for (let i = 0; i < lengthNum; i++) {
    const num = numArr.pop();
    newArray.includes(num) ? newArray : newArray.unshift(num);
  }
  return newArray;
};

console.log(removeDuplicate([1, 2, 2, 3, 4, 4]));
