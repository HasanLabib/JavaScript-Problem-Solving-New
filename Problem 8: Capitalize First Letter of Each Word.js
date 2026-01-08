const capital = (str) => {
  str = str.split(" ");
  str = str.map((s) => {
    const firstLetter = s[0].toUpperCase();
    s = firstLetter + s.slice(1);
    return s;
  });
  return str.join(" ");
};
console.log(capital("hello world"));
