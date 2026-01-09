// creating a variable that generates a random number
var num = Math.random();

// usually the Math.random() gives the random number that lies between 0 - 0.9999999 but 
// it neveer rouns to 1. What if i want a random value between some range
// Then we can just multiply by some num, suppose we want the  number in the range 0 - 5, then 
num = num * 6;

// range becomes : 0 - 5.999999999, to round it to single digit we can use floor method
num = Math.floor(num);
console.log(num);

