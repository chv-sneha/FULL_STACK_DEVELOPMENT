/*
You are going to write a function which will select a random name from a 
list of names. The person selected will have to pay for everybody's food bill.
*/

function whoPaysBill(names){
    var numOfPeople = names.length;
    var randomPosition = Math.floor( Math.random() * numOfPeople );
    var randomPerson = names[randomPosition];
    return randomPerson + " " + "pays teh bill";
}

var res = whoPaysBill(["Angela", "Ben", "Jenny", "Michael", "Chloe"]);
console.log(res);