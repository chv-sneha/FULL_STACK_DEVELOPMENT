// creating an array
var guestList = ["sneha", "mamatha", "nani", "neha"];
console.log(guestList);
console.log(guestList[0])

// check if a guest exsist in list / not 
var name = "rayan";
if(guestList.includes(name)){
    console.log("present");
}else{
    console.log("not present");
}