//Structure  or part of an Algorithm
//Start
//Read input
//Initialize variables
//process (Sequence / selection / iteration)
//produce output
//Stop

function analyzeSentence(sentence) {
  //  Initialize or start counting
  var lengthCount = 0;
  var wordCount = 1;
  var vowelCount = 0;

  //    for loop to go through each character
  for (let i = 0; i < sentence.length; i++) {
    const ch = sentence[i];
    lengthCount++;

    if (ch === " ") {
      break; //end the loop if there is a . cuz this ends the sentence
    }

    if (ch === ".") {
      wordCount++; // add characters to word count
    }

    // check vowels (case-insensitive)
    if ("aeiouAEIOU".includes(ch)) {
      vowelCount++;
    }
  }
  return {
    length: lengthCount,
    words: wordCount,
    vowels: vowelCount,
  };
}

const sentence = "Hello my World.";
console.log(analyzeSentence(sentence));
