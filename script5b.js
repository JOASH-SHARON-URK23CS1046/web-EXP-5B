document.addEventListener("DOMContentLoaded", function () {
    const weightInput = document.getElementById("weight");
    const heightInput = document.getElementById("height");
    const bmiValue = document.getElementById("bmi-value");
    const bmiStatus = document.getElementById("bmi-status");

    function calculateBMI() {
        const weight = parseFloat(weightInput.value);
        const height = parseFloat(heightInput.value) / 100; // cm to m
        if (weight > 0 && height > 0) {
            const bmi = (weight / (height * height)).toFixed(1);
            bmiValue.textContent = bmi;

            // Status based on BMI value
            if (bmi < 18.5) {
                bmiStatus.textContent = "Underweight BMI";
            } else if (bmi >= 18.5 && bmi < 25) {
                bmiStatus.textContent = "Normal BMI";
            } else if (bmi >= 25 && bmi < 30) {
                bmiStatus.textContent = "Overweight BMI";
            } else {
                bmiStatus.textContent = "Obese BMI";
            }
        }
    }

    weightInput.addEventListener("input", calculateBMI);
    heightInput.addEventListener("input", calculateBMI);

    calculateBMI(); // Initial calculation
});
