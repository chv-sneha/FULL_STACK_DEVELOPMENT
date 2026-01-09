function bmiCalculator(weight, height) {
    var bmi = weight / (height * height);
    bmi = bmi.toFixed(1); // keeps 1 decimal

    if (bmi < 18.5) {
        return "Your BMI is " + bmi + ", you are underweight.";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        return "Your BMI is " + bmi + ", you have a normal weight.";
    } else {
        return "Your BMI is " + bmi + ", you are overweight.";
    }
}

console.log(bmiCalculator(60, 1.65));
