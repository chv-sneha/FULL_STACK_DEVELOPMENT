// for loop
// for(i = 0 ; i <= n ; i++)
// reshuffling of while loop 

for(var i = 1 ; i <= 2 ; i++){
    console.log(i);
}

// refactoring FIZZBUZZ using for loop 
var output = [];
// var count = 1;

function fizzBuzz(){
    for(var count = 1 ; count <= 10 ; count++){
    if(count % 3 == 0 && count % 5 == 0){
        output.push("FIZZBUZZ");
    }else if(count % 3 == 0){
        output.push("FIZZ");
    }else if(count % 5 == 0){
        output.push("BUZZ");
    }else{
        output.push(count);
    }
}
    console.log(output);
}

fizzBuzz();


// while : check when something is true and repeatedly run 
// for : you know the specific number of times to run 