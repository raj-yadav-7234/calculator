document.addEventListener("DOMContentLoaded",() =>{

    
    let display = document.getElementById("display");
    let buttons = document.querySelectorAll("#buttons button");
    console.log(buttons);
let currentValue = "";
buttons.forEach((btn) =>{
    btn.addEventListener("click",() =>{
        let value  =btn.textContent.trim();
 
        if (value === "AC"){
            currentValue ="";
    }else if (value ==="←"){
        currentValue =currentValue.slice(0,-1);
    }else if(value ==="="){
        currentValue = eval(currentValue);
    }else if (value === "÷"){
        currentValue+= "/"
    }
    else{
        currentValue += value;
    }
    display.textContent =currentValue || "0";
    });
});
});