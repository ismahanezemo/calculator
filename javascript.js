const buttons = document.querySelectorAll(".digit")
const display = document.querySelector(".display")


function add(a,b) {
    return  a+b ;   
}

function subtract(a,b){
    return  a-b ;    
}

function multiply (a,b){
    return  a*b ;
}

function divide (a,b){
    return  a/b
}

let number = ""
let anotherNumber = 0 
let operator = ""

function operate(number , anotherNumber , operator) {
    if (operator === "+"){
        return add (number,anotherNumber);
    }else if (operator === "-"){
        return subtract(number,anotherNumber);
    }else if (operator === "*"){
        return multiply (number,anotherNumber);
    }else{
        return divide (number,anotherNumber)
    }
    
}

buttons.forEach(button =>{
    button.addEventListener("click" , () =>{
        number = number + button.textContent
        display.textContent = number ;       
});

})