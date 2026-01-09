// number % 3 -- FIZZ
// number % 5 -- BUZZ
// number by both 3 & 5 -- FIZZBUZZ
var output = [];
var count = 1;

function fizzBuzz(){
    if(count % 3 == 0 && count % 5 == 0){
        output.push("FIZZBUZZ");
    }else if(count % 3 == 0){
        output.push("FIZZ");
    }else if(count % 5 == 0){
        output.push("BUZZ");
    }else{
        output.push(count);
    }
    count++;
    console.log(output);
}

fizzBuzz();
fizzBuzz();
fizzBuzz();
fizzBuzz();
fizzBuzz();
fizzBuzz();