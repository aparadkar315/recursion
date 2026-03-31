export function fibs(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 2] + arr[i - 1]);
  }
  return arr;
}

export function fibsRec(n) {
  let arr = [];
  function getValue(arrElementNo) {
    if (arrElementNo <= 2) {
      return arrElementNo - 1;
    } else {
      return getValue(arrElementNo - 1) + getValue(arrElementNo - 2);
    }
  }

  for (let i = 1; i <= n; i++) {
    arr.push(getValue(i));
  }

  return arr;
}
