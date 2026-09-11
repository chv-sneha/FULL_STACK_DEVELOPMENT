var name = "Sneha";
name.length;

// genertaing a random number 
var noOfBottle = 99;
var  randomNumber1 = Math.floor( Math.random() *6 ) + 1 ;
console.log(randomNumber1)


// User to write a tweet as a prompt and count the number of charecters used and remaining 
// chrome browser only 
var tweet = prompt("Enter your tweet");
var tweetCount= tweet.length;
alert( " You have used " + tweetCount + " charecters, you have " +  ( 280 - tweetCount ) + " charecters remaining " );


// SLICING AND EXTRACTION 
// slice(x,y) x is starting index and y is ending index but y is not included
var tweet = prompt("Enter your tweet");
alert(tweet.slice(0,10));

// toUpperCase() and toLowerCase()
// input : sneha
// output : Hello , Sneha ( first letter capital and rest small)
var input = prompt( "Enter your name" );
var sliced = input.slice(0,1);
var updated = sliced.toUpperCase();
var remaining = input.slice(1,input.length);
rem = remaining.toLowerCase();
alert( " Hello" + " " + updated + rem );


// increement and decreement
var x = 3;  // x= 3
y = x++;    // y = 3 because its post increement so first assign then increment
// y = x;  y=3
// x = x + 1; x=4
// so final values are x=4 and y=3
y += 1; // y = 4


// Dog age to human Age 
var dogAge = prompt("Enter your dog age");
var humanAge = (dogAge - 2) * 4 + 21;
alert("Your dog age in human age is " + humanAge);  
