// Auto-calculate total fee
let subjects = document.querySelectorAll(".subject");
let totalBox = document.getElementById("total");
let resultBox = document.getElementById("resultBox");

subjects.forEach(item => {
    item.addEventListener("change", () => {
        let total = 0;

        subjects.forEach(sub => {
            if (sub.checked) {
                total += parseInt(sub.value);
            }
        });

        totalBox.innerText = "₹" + total;
    });
});

// Form submit
document.getElementById("regForm").addEventListener("submit", function(e){
    e.preventDefault();

    let selectedSubjects = [];
    let totalFee = 0;

    subjects.forEach(sub => {
        if (sub.checked) {
            let subjectName = sub.parentElement.innerText.trim();
            selectedSubjects.push(subjectName);
            totalFee += parseInt(sub.value);
        }
    });

    if (selectedSubjects.length === 0) {
        resultBox.style.display = "block";
        resultBox.style.color = "red";
        resultBox.innerText = "Please select at least one subject.";
        return;
    }

    let studentName = document.getElementById("name").value;

   let message =
    `<strong>Student Name:</strong> ${studentName}<br><br>
     <strong>Selected Subjects:</strong><br>
     ${selectedSubjects.map((sub, index) => (index + 1) + ". " + sub).join("<br>")}
     <br><br>
     <strong>Total Fee:</strong> ₹${totalFee}`;


    // Show message in div
    resultBox.style.display = "block";
    resultBox.style.color = "black";
    resultBox.innerHTML = message;
});
