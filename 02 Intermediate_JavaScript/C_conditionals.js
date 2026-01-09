// Browser version

// take input of two persons
let name1 = prompt("Enter the name:");
let name2 = prompt("Enter the name2:");

// I want the random value between 0 - 100 interms of %
var loveScore = Math.random() * 100;

// +1 because to get 100% 
loveScore = Math.floor(loveScore) + 1;
console.log("Your love  score : " + loveScore + "%");

// Control statements : if - else statements
if(loveScore === 100){
    console.log("your lovescore is" + loveScore + "you love dancing");
}else{
    console.log("your loveScore is :" + loveScore);
}