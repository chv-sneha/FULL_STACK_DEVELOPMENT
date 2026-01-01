/* Create a BMI calculator using JavaScript functions. 
The Body Mass Index (BMI) is a way of estimating the amount of body fat. It's used in medicine to calculate risk of heart disease.
You can calculate it using the formula below, where weight divided by height squared. 
BMI = (weight) / (height)^2       */

function bmiCalculator(weight, height){
    var bmi = (weight) / Math.pow(height,2);
    return Math.round(bmi);
}

var res = bmiCalculator(122,112);
console.log(res);