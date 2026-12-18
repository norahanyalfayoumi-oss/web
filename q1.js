function getGrade(score) {
  if (score >= 90) {
    return "Excellent";
  } else if (score >= 75) {
    return "Very Good";
  } else if (score >= 50) {
    return "Pass";
  } else {
    return "Fail";
  }
}

console.log(getGrade(95));
console.log(getGrade(80));
console.log(getGrade(40));