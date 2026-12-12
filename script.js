
// Print a green message when the user submits a correct answer.
const correct = (element) => {
    element.innerHTML   = "Correct!";
    element.style.color = "green";
}

// Print a red message when the user submits an incorrect answer.
// This one is chunky because it has to handle the case where there are multiple correct answers.
const incorrect = (element, correct) => {
    const isArray = Array.isArray(correct);
    element.innerHTML      = `Wrong! :(\nCorrect answer${isArray ? 's' : ''}: '${isArray ? correct.join("', '") : correct}'`;
    element.style.color    = "red";
}

// Print a yellow message when the user submits a blank answer
const undecided = (element) => {
    element.innerHTML   = "Hey it would be really cool if you answered yk...";
    element.style.color = "yellow";
}

// Check if an answer is correct.
// When there are multiple correct answers, call the function like this:
//  checkAnswer(..., [a, b, c], ...)
function checkAnswer(id, possible_answers, feedId) {
    console.log("hi")

    let answer   = document.getElementById(id).value.trim().toLowerCase();
    possible_answers = possible_answers.map(a => a.toLowerCase());

    let feedback = document.getElementById(feedId);

    if (possible_answers.includes(answer)) {
        correct(feedback);
    } else if (answer == '') {
        undecided(feedback);
    } else {
        incorrect(feedback, possible_answers);
    }
}

// Check if the user selected the correct answer for a radio button.
function checkRad(name, correct_answer, feedId) {
    console.log("hi")

    let rads = document.getElementsByName(name);

    // Find the checked box
    const answer = [...rads].find(rad => rad.checked)?.value;

    let feedback = document.getElementById(feedId);
    if (answer == correct_answer) {
        correct(feedback);
    } else if (answer == null) {
        // We're checking on null here because answer will be undefined if no answer is provided,
        // not a blank string ('').
        undecided(feedback);
    }
    else {
        incorrect(feedback, correct_answer);
    }
}