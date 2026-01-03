//This is the connection of id to certain JS variables:
const incBtn = document.getElementById("incrementBtn");
const decBtn = document.getElementById("decrementBtn");
const ResetBtn = document.getElementById("resetBtn");
const Num = document.getElementById("number");

//this is the declaration of the variable for the performance
let count = 0;




//And, These are the function that is executed whenever the specific btn is clicked:
incBtn.onclick = ()=>{
    count++;
    Num.textContent= count;
}

decBtn.onclick = ()=>{
    count--;
    Num.textContent= count;
}

ResetBtn.onclick = ()=>{
count = 0;
    Num.textContent= count;
}   