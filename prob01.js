function totalFine(fare) {
  if (typeof fare === "number" && fare > 0) {
    return fare * 1.2 + 30;
  } else {
    return "Invalid";
  }
}

function onlyCharacter(str) {
  if (typeof str === "string") {
    let newStr = "";
    for (let i of str) {
      if (i !== " ") {
        newStr += i;
      }    
    }
    return newStr.toUpperCase();
  } else {
    return "Invalid";
  }
}

function bestTeam(player1, player2) {
  if (typeof player1 === "object" && typeof player2 === "object") {
    let totalFoul1 = player1.foul + player1.cardR + player1.cardY;
    let totalFoul2 = player2.foul + player2.cardR + player2.cardY;

    if (totalFoul1 < totalFoul2) {
      return player1.name;
    } else if (totalFoul1 > totalFoul2) {
      return player2.name;
    } else {
      return "Tie";
    }
  } else {
    return "Invalid";
  }
}

function isSame(array1, array2) {
  if (Array.isArray(array1) && Array.isArray(array2)) {
    if (array1.length !== array2.length) {
      return false;
    }
    for (let i = 0; i < array1.length; i++) {
      if (array1[i] !== array2[i]) {
        return false;
      }
    }
    return true;
  } else {
    return "Invalid";
  }
}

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
