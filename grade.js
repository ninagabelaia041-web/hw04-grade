//grade.js - grade for a score from 0 to 100.
const score = 100; 
let grade;
if (score >= 91) {
    grade = "A";
}
else if (score >= 81) {
    grade = "B";
}
else if (score >= 71) {
    grade = "C";
}
else if (score >= 61) {
    grade = "D";
}
else if (score >= 51) {
    grade = "E";
}
else { 
    grade = "F";
}
let result = score >= 51 ? "passed" : "not passed";
console.log(result);

console.log(grade);
switch (grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Very good");
        break;
    case "C":
        console.log("Good");
        break;
    case "D":
        console.log("passed");
        break;
    case "E":
        console.log("passed");
        break;
    case "F":
        console.log("not passed");
    break;
    default: 
    console.log("unknown grade");
}    




