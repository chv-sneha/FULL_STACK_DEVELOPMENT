console.log(null === undefined)  // false

console.log(5>3>2)   // false , since 5>3 is true(1) , then 1>2 is false

console.log([] === [])  // false , different references

console.log("10" > "9")  // true , lexicographical comparison -- When JavaScript compares strings, 
// it compares their Unicode values lexicographically (character by character).

console.log(NaN === NaN) // false , NaN is not equal to anything, including itself
// In JavaScript, NaN (Not-a-Number) is a special value that represents an invalid number or the result 
// of an operation that cannot produce a valid number.

console.log(true == 1)  // true , true is coerced to 1 during comparison
// JavaScript uses type coercion with the loose equality operator (==). 
//When comparing true and 1, JavaScript converts true to 1 and then compares the values.

console.log(undefined > 0)  // false , undefined is not converted to a number in relational comparisons, resulting in false
// When JavaScript attempts to compare undefined with 0, it converts undefined to NaN (Not-a-Number). 
// Any comparison involving NaN returns false.

console.log("5" === 5 )  // false , different types, no type coercion with strict equality operator (===)
// The strict equality operator (===) checks both value and type. Since "5" is a string and 5 is a number, 
// the types are different, and the comparison returns false.

console.log([1,2] == [1,2])  // false , different references
//Even though both arrays contain the same elements, JavaScript compares arrays by reference, not by value.
//Since each array is a separate object in memory, their references are different, and thus the comparison returns false.

console.log(Infinity > 1000)  // true
// In JavaScript, Infinity represents an unbounded, positive number. It's greater than any finite number, including 1000.
