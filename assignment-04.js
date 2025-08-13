// Problem 01
function totalFine(fare) {
  if (typeof fare === "number" && fare > 0) {
    let fine = 0;
    fine = fare + fare * 0.2 + 30;
    return fine;
  } else {
    return "Invalid";
  }
}
console.log(totalFine(200));

// Problem 02
function onlyCharacter(str) {
  if (typeof str === "string") {
    let newStr = "";
    for (i of str) {
      if (i === " ") {
        continue;
      } else {
        newStr += i;
      }
    }
    return newStr.toUpperCase();
  } else {
    return "Invalid";
  }
}
console.log(onlyCharacter("  h e llo wor   ld"));

// Problem 03
function bestTeam(player1, player2) {
  if (typeof player1 && typeof player2 === "object") {
    let total1 = player1.foul + player1.cardR + player1.cardY;
    let total2 = player2.foul + player2.cardR + player2.cardY;

    if (total1 < total2) {
      return player1.name;
    } else if (total1 > total2) {
      return player2.name;
    } else {
      return "Tie";
    }
  } else {
    return "Invalid";
  }
}
const teamS = [
  { name: "Brazil", foul: 5, cardY: 1, cardR: 0 },
  { name: "Argentina", foul: 7, cardY: 0, cardR: 0 },
];
console.log(bestTeam(teamS[0], teamS[1]));

// Problem 04
function isSame(array1, array2) {
  if (Array.isArray(array1) && Array.isArray(array2) === true) {
    if (array1.length == array2.length) {
      for (i of array1) {
        if (array1[i] === array2[i]) {
          return true;
        } else {
          return false;
        }
      }
    } else {
      return false;
    }
  } else {
    return "Invalid";
  }
}
const arrayIn = [
  [34, 5, 7, 9],
  [34, 5, 7],
];
console.log(isSame(arrayIn[0], arrayIn[1]));

// Problem 05
function resultReport(marks) {
  if (Array.isArray(marks)) {
    let fullReport = { finalScore: 0, pass: 0, fail: 0 };
    let toTal = 0;
    if (marks.length === 0) {
      return fullReport;
    }
    for (let mark of marks) {
      if (mark < 40) {
        fullReport.fail++;
      } else {
        fullReport.pass++;
      }
      toTal += mark;
    }
    fullReport.finalScore = Math.round(toTal / marks.length);
    return fullReport;
  } else {
    return "Invalid";
  }
}
const marks = [];
console.log(resultReport(marks));
