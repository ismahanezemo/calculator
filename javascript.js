const buttons = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const operators = document.querySelectorAll(".operator");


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
let anotherNumber = "" 
let operator = ""

function operate(number , anotherNumber , operator) {
    number = Number (number);
    anotherNumber = Number (anotherNumber);
    if (operator === "+"){
        return add (number,anotherNumber);
    }else if (operator === "-"){
        return subtract(number,anotherNumber);
    }else if (operator === "*"){
        return multiply (number,anotherNumber);
    }else{
        return divide (number,anotherNumber)
    }
    
};

operators.forEach(operat =>{
    operat.addEventListener("click" , () =>{
        
        if (anotherNumber===""){
            operator = operat.textContent ;
        }else{
            number = operate(number , anotherNumber , operator);
            operator =operat.textContent ;
            display.textContent=number ;
            anotherNumber= "" ;
        }
    })
})

buttons.forEach(button =>{
    button.addEventListener("click" , () =>{
        if(operator === ""){
            number = number + button.textContent
            display.textContent = number ; 
        }else {
            anotherNumber = anotherNumber +button.textContent
            display.textContent = anotherNumber ;  

        }
            
    });

})


equal.addEventListener("click" , () =>{
    display.textContent = operate(number , anotherNumber , operator);
});