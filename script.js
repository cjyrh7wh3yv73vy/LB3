document.getElementById("calcBtn").addEventListener("click", calculateExperience);

function calculateExperience() {
    const dateInputs = document.querySelectorAll(".startdate");
    const now = new Date();
    let sumYears = 0;
    let count = 0;

    dateInputs.forEach(input => {
        if (input.value) {
            const startDate = new Date(input.value);
            const diff = now - startDate;
            const years = diff / (1000 * 60 * 60 * 24 * 365);
            sumYears += years;
            count++;
        }
    });

    const resultDiv = document.getElementById("result");

    if (count === 0) {
        resultDiv.textContent = "Будь ласка, заповніть дати прийому.";
        return;
    }

    const avg = Math.floor(sumYears / count);
    resultDiv.textContent = "Середній стаж роботи: " + avg + " років";
}
