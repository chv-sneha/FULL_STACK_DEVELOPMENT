// while loop
var i = 1;
while(i < 2){
    console.log("true");
    i++;      
}

// refactoring fizzBuzz using while loops
var output = [];
var count = 1;

function fizzBuzz(){
    while(count <= 100){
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
}
    console.log(output);
}

fizzBuzz();
