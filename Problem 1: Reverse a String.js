 const reverse = (str) => {
  let str2=[];
  str=str.split("");
  str.forEach((s) => str2.unshift(s));
  str2=str2.join("");
  return str2;
};

console.log(reverse("Hello"));
