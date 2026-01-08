const palindrom = (str) => {
  let str2 = [];
  let bool = true;
  str = str.split("");
  str.forEach((s) => str2.unshift(s));
  for (let i = 0; i < str2.length; i++) {
    if (str2[i] !== str[i]) {
      bool = false;
      break;
    }
  }

  return bool;
};

console.log(palindrom("madam"));
