const printNum = (num) => {
  let initial = 1;
  const arr = [];
  while (initial <= num) {
    if (initial % 3 === 0 && initial % 5 === 0) {
      arr.push("PingPong");
    } else if (initial % 3 === 0) {
      arr.push("Ping");
    } else if (initial % 5 === 0) {
      arr.push("Pong");
    } else {
      arr.push(`${initial}`);
    }
    initial++;
  }
  return arr.join(",");
};

console.log(printNum(20));
