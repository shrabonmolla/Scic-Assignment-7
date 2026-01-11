function reverseAstring(string) {
  return string.split("").reverse().join("");
}

// const result = reverseAstring("shrabon molla");
// console.log(result);

function vowelsCounter(string) {
  const str = string;
  const arr = str.split("");
  const filterdArr = arr.filter(
    (e) => e == "a" || e == "e" || e == "i" || e == "o" || e == "u"
  );
  const result = filterdArr.length;
  return result;
}

// console.log(vowelsCounter("programming"));

function isPalindrome(arr) {
  str = str.toLowerCase();
  let reversed = str.split("").reverse().join("");
  console.log(reversed);
  return str === reversed;
}

function whosMaximum(arr) {
  return Math.max.apply(null, arr);
}

// console.log(whosMaximum([50, 1, 9, 3]));

function duplicateNoMore(arr) {
  const result = [...new Set(arr)];
  return result;
}

function SumMania(array) {
  let sum = 0;
  for (i = 1; i <= array.length; i++) {
    sum = sum + i;
  }
  return sum;
}

function findEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

function capitalizeWords(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}

function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
