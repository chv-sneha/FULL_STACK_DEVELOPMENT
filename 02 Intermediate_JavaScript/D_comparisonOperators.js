// === compares the values, also checks whether the datatypes are compatible
// ==  compares only the values

/* 
comparators : && -- AND
              || -- OR
               ! -- NOT
*/

var num = 1;     
let char = '1';

// using == operator it gives true
if(num == char){
    return true;
}else{
    false;
}

// using === operator it gives false since types donot match 
if(num === char){
    return true;
}else{
    false;
}
