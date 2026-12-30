
// Student Marks Calculator

// Get Form Element

const form = document.getElementById("marksForm");


// Add Event Listener

form.addEventListener("submit", function(event) {

    event.preventDefault();


    // Get Student Name

    const name = document.getElementById("studentName").value.trim();


    // Get Subject Marks

    const english = Number(document.getElementById("english").value);

    const maths = Number(document.getElementById("maths").value);

    const science = Number(document.getElementById("science").value);

    const computer = Number(document.getElementById("computer").value);

    const hindi = Number(document.getElementById("hindi").value);


    // Store Marks in Array

    const marks = [english, maths, science, computer, hindi];


    // Validate Marks

    for (let i = 0; i < marks.length; i++) {

        if (
            document.getElementById(
                ["english", "maths", "science", "computer", "hindi"][i]
            ).value === "" ||
            marks[i] < 0 ||
            marks[i] > 100 ||
            !Number.isInteger(marks[i])
        ) {

            alert("Please enter valid marks between 0 and 100!");

            return;

        }

    }


    // Calculate Total

    const total = marks.reduce(function(sum, mark) {

        return sum + mark;

    }, 0);


    // Calculate Percentage

    const percentage = total / 5;


    // Grade Calculation

    let grade;

    if (percentage >= 90) {

        grade = "A+";

    }
    else if (percentage >= 80) {

        grade = "A";

    }
    else if (percentage >= 70) {

        grade = "B";

    }
    else if (percentage >= 60) {

        grade = "C";

    }
    else if (percentage >= 40) {

        grade = "D";

    }
    else {

        grade = "F";

    }


    // Pass or Fail

    let status;

    if (marks.every(function(mark) {
        return mark >= 33;
    })) {

        status = "PASS";

    }
    else {

        status = "FAIL";

    }


    // Display Result Using DOM

    document.getElementById("resultName").textContent =
        "Student Name: " + name;

    document.getElementById("total").textContent =
        "Total Marks: " + total + " / 500";

    document.getElementById("percentage").textContent =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("grade").textContent =
        "Grade: " + grade;

    document.getElementById("status").textContent =
        "Result: " + status;


    // Show Result

    document.getElementById("result").style.display = "block";

});


// Reset Result

form.addEventListener("reset", function() {

    document.getElementById("result").style.display = "none";

});
