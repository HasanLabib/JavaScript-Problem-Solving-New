const countVowel = (str) => {
  let count = 0;
  let arr = ["A", "E", "I", "O", "U", "a", "i", "o", "u"];
  str = str.split("");
  str.forEach((s) => {
    arr.includes(s) ? count++ : count;
  });
  return count;
};
console.log(countVowel("programming"));
