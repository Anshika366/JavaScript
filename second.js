function secondMax(a, b, c) {
  if ((a > b && a < c) || (a > c && a < b)) {
    return a;
  } else if ((b > a && b < c) || (b > c && b < a)) {
    return b;
  } else {
    return c;
  }
}

let output = secondMax(10, 20, 30);
console.log(output); // 20