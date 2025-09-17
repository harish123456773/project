function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "" || height <= 0) {
        document.getElementById("bmi-result").innerText = "Please enter valid values!";
        return;
    }

    let bmi = weight / (height * height);
    let resultText = `Your BMI is ${bmi.toFixed(2)} - `;

    if (bmi < 18.5) {
        resultText += "Underweight, you have weigth gain";
    } else if (bmi < 24.9) {
        resultText += "Normal weight";
    } else if (bmi < 29.9) {
        resultText += "Overweight,you have weigth loss";
    } else {
        resultText += "Obese";
    }

    document.getElementById("bmi-result").innerText = resultText;
}
