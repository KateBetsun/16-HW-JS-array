//Task 1
const numbers = [12, 7, 18, 5, 10, 3, 20];
let res = evenNumbersArray(numbers);
console.log(res);
// console.log(isNumbersArray(numbers));
res = squareOfNumbersArray(numbers);
console.log(res);
res = sumEvenNumbersArray(numbers);
console.log(res);
console.log(numbers);

function isNumbersArray(arr) {
  return Array.isArray(arr) && arr.length > 0 && arr.every(Number.isFinite);
}

function evenNumbersArray(arr) {
  return isNumbersArray(arr)
    ? arr.filter((num) => num % 2 === 0)
    : "There is not a valid array of numbers";
}

function squareOfNumbersArray(arr) {
  return isNumbersArray(arr)
    ? arr.map((num) => num ** 2)
    : "There is not a valid array of numbers";
}

function sumEvenNumbersArray(arr) {
  arr = evenNumbersArray(arr);
  return isNumbersArray(arr)
    ? arr.reduce((sum, num) => sum + num, 0)
    : "There is not a valid array of numbers";
}

// Task 2
const tasks = ["email", "report", "backup"];
let task = "vacation";
let res1 = addTasks(tasks, task);
console.log(res1);

function isStringArray(arr) {
  return (
    Array.isArray(arr) &&
    arr.length > 0 &&
    arr.every((item) => typeof item === "string")
  );
}

function addTasks(arr, task) {
  if (!isStringArray(arr)) {
    return "There is not a valid array of strings";
  }
  let copyArr = [...arr];
  copyArr.unshift(task);
  copyArr.push(task);
  console.log(copyArr);
  return {
    first_added_deleted_task: copyArr.shift(),
    last_added_deleted_task: copyArr.pop(),
    array: copyArr,
  };
}

//Task 3
const grades = [78, 45, 90, 67, 45, 100, 39];
let res3 = moreThan60(grades);
console.log(res3);
res3 = deleteDuplicates(grades);
console.log(res3);
res3 = sortGrades(grades);
console.log(res3);
res3 = minMaxGrades(grades);
console.log(res3);
res3 = averageNumber(grades);
console.log(res3);
res3 = isFailingGrade(grades);
console.log(res3);

function isValidGradesArray(arr) {
  return (
    isNumbersArray(arr) &&
    arr.every(
      (grade) => typeof grade === "number" && grade >= 0 && grade <= 100,
    )
  );
}

function moreThan60(arr) {
  return isValidGradesArray(arr)
    ? arr.filter((grade) => grade >= 60)
    : "There is not a valid array of grades";
}

function deleteDuplicates(arr) {
  let newArray = [arr[0]];
  for (let i = 1; i < arr.length; i++) {
    if (!newArray.includes(arr[i])) {
      newArray.push(arr[i]);
    }
  }
  return isValidGradesArray(arr) ? newArray : -1;
}

function sortGrades(arr) {
  return isValidGradesArray(arr) ? arr.sort((a, b) => a - b) : -1;
}

function minMaxGrades(arr) {
  return {
    min_grade: minNumber(arr),
    max_grade: maxNumber(arr),
  };
}

function minNumber(arr) {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}

function maxNumber(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function averageNumber(arr) {
  return isValidGradesArray(arr)
    ? arr.reduce((sum, num) => sum + num, 0) / arr.length
    : -1;
}

function isFailingGrade(arr) {
  return {
    is_failing_grade: arr.some((num) => num < 55),
    is_valid_grade: arr.every((num) => num >= 0 && num <= 100),
  };
}

// Task 4
const temperatures = [
  [17, 20, 24, 26, 19],
  [15, 28, 31, 18, 22],
  [21, 23, 27, 30, 16],
];
let newOneArray = oneArrayTempr(temperatures);
console.log(newOneArray);
let res4 = minMaxAverage(newOneArray);
console.log(res4);
res4 = daysAbove25(temperatures);
console.log(res4);
res4 = firstAbove30(newOneArray);
console.log(res4);
res4 = averageWeekTemp(temperatures);
console.log(res4);
res4 = sortFromBigger(newOneArray);
console.log(res4);
res4 = stat(temperatures);
console.log(res4);

function oneArrayTempr(arr) {
  let tempArr = [];
  for (let i = 0; i < arr.length; i++) {
    tempArr.push(...arr[i]);
  }
  if (!tempArr.every((num) => typeof num === "number")) {
    return -1;
  }
  return tempArr;
}

function minMaxAverage(arr) {
  return {
    min: minNumber(arr),
    max: maxNumber(arr),
    average: averageNumber(arr),
  };
}

function daysAbove25(arr) {
  let arrWeeks = [];
  for (let i = 0; i < arr.length; i++) {
    let week = arr[i];
    let days = [];
    for (let j = 0; j < week.length; j++)
      if (week[j] >= 25) {
        days.push(j);
      }
    arrWeeks.push(days);
  }
  return arrWeeks;
}

function firstAbove30(arr) {
  return arr.find((num) => num > 30);
}

function averageWeekTemp(arr) {
  let arrWeeks = [];
  for (let i = 0; i < arr.length; i++) {
    let week = arr[i];
    arrWeeks.push(week.reduce((sum, num) => sum + num, 0) / week.length);
  }
  return arrWeeks;
}

function sortFromBigger(arr) {
  return arr.sort((a, b) => b - a);
}

function stat(arr) {
  return {
    min_temp: minNumber(oneArrayTempr(arr)),
    max_temp: maxNumber(oneArrayTempr(arr)),
    average_temp: averageNumber(oneArrayTempr(arr)),
    days_above_25: daysAbove25(arr),
    first_above_30: firstAbove30(oneArrayTempr(arr)),
    average_week_temp: averageWeekTemp(arr),
    one_array_from_bigger: sortFromBigger(oneArrayTempr(arr)),
  };
}
