let score = 55;   // change this value to test
let grade;

switch (score) {
    case (score >= 90 && score <= 100):
        grade = "A";
        break;

    case (score >= 80 && score < 90):
        grade = "B";
        break;

    case (score >= 70 && score < 80):
        grade = "C";
        break;

    case (score >= 60 && score < 70):
        grade = "D";
        break;

    default:
        grade = "F";
}

console.log("Score:", score);
console.log("Grade:", grade);
