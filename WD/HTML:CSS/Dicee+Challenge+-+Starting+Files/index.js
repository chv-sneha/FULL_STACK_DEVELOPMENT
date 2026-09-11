// Step 1: Generate random number between 1 and 6
let randomNumber1 = Math.floor(Math.random() * 6) + 1;

// Step 2: Build the image path string (e.g., "images/dice3.png")
let randomDiceImage = "images/dice" + randomNumber1 + ".png";

// Step 3: Select the first (left) <img> element
let image1 = document.querySelectorAll("img")[0];

// Step 4: Update its 'src' attribute to the random dice image
image1.setAttribute("src", randomDiceImage);



let randomNumber2 = Math.floor(Math.random() * 6) + 1;
let randomDiceImage2 = "images/dice" + randomNumber2 + ".png";
let image2 = document.querySelectorAll("img")[1];
image2.setAttribute("src", randomDiceImage2);

// Step 5: Determine the winner and update the <h1> element
if (randomNumber1> randomNumber2){
    console.log("Player1 wins!");
    document.querySelector("h1").innerHTML = "Player1 wins!" ;
}else if (randomNumber2> randomNumber1){
    console.log("Player2 wins!");
    document.querySelector("h1").innerHTML = "Player2 wins!" ;
}else{
    console.log("Draw!");
    document.querySelector("h1").innerHTML = "Draw!" ;
}

