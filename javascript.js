const buttons = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
const equal = document.querySelector(".equal");
const operators = document.querySelectorAll(".operator");
const clear = document.querySelector(".delete");
const percentage = document.querySelector(".percentage");
const offbtn = document.querySelector(".redBtn");
const decimals = document.querySelector(".decimal")


function add(a,b) {
    return  Math.round((a+b) * 1000) / 1000 ;   
}

function subtract(a,b){
    return  Math.round((a-b) * 1000) / 1000 ; ;    
}

function multiply (a,b){
    return Math.round((a*b) * 1000) / 1000 ; 
}

function divide (a,b){
    if ((b === 0)){
        return "Undefined !"
    }
    return  Math.round((a/b) * 1000) / 1000 ;
}



let number = ""
let anotherNumber = "" 
let operator = ""
let newcal = false ;

function operate(number , anotherNumber , operator) {
    number = Number (number);
    anotherNumber = Number (anotherNumber);
    if (operator === "+"){
        return add (number,anotherNumber);
    }else if (operator === "-"){
        return subtract(number,anotherNumber);
    }else if (operator === "x"){
        return multiply (number , anotherNumber);
    }else {
        return divide (number , anotherNumber);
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
    })
})


equal.addEventListener("click" , () =>{
    newcal != newcal ;
    display.textContent = operate(number , anotherNumber , operator);
    if ((number === "")||(anotherNumber==="")||(operator==="")){
        display.textContent = "Error" ;
    }
    number = "";
    anotherNumber = "" ;
    operator = "";
});

clear.addEventListener("click" , () =>{
    display.textContent = ""; 
    number = "" ;
    anotherNumber = "" ;
    operator = "" ; 
})

percentage.addEventListener("click" , () =>{
    if (operator === ""){
        number = number / 100 ;
        display.textContent = number ;
    }else {
        anotherNumber = anotherNumber/100 ; 
        display.textContent = anotherNumber
    }
})

offbtn.addEventListener("click" , () =>{
    display.textContent = ""; 
    number = "" ;
    anotherNumber = "" ;
    operator = "" ;
})

decimals.addEventListener("click" , () =>{
    if ((operator === "")&(!number.includes("."))){
        number = number + decimals.textContent ;
        display.textContent = number ;
    }else if((anotherNumber === "")&(!anotherNumber.includes("."))) {
        anotherNumber = anotherNumber + decimals.textContent ; 
        display.textContent = anotherNumber
    }
})



