// Calculate the Total Score of a Cricketer

// The scores made by a cricketer in the last 3 matches is given as an array (arrayOfScores).
// Write a function 'calculateTotalScore' to return the total runs scored by the cricketer in the last 3 matches.
// Input
// The first line of input will contain an array of whole numbers (arrayOfScores).
// Output
// The output should be a single line containing the total runs scored by the cricketer in the last 3 matches.
// Constraints
// The array (arrayOfScores) should consist of only 3 values.
// Sample Input 1
// [25, 55, 30]
// Sample Output 1
// 118
// Sample Input 2
// [58, 63, 101]
// Sample Output 2
// 214


"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  // arrayOfScores
  let arrayOfScores = JSON.parse(readLine().replace(/'/g, '"'));

  function calculateTotalScore() {
      let totalRuns = arrayOfScores[0] + arrayOfScores[1] + arrayOfScores[2];
      return totalRuns;
  }
  

  let totalScore = calculateTotalScore(arrayOfScores);
  console.log(totalScore);
}
