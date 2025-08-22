const displayData=(data)=>{
    const display=document.getElementById('output')
    display.value+=data
}

const allClear=()=>{
    const display=document.getElementById('output')
    display.value=""
    display.Placeholder=0
}

const removeItem=()=>{
    const display=document.getElementById('output')
    display.value=display.value.slice(0,-1)
}


const showResult = () => {
    const display = document.getElementById('output');
    try {
        console.log("inside try block");
        display.value = eval(display.value); 
    } catch (error) {
        console.log("inside catch block");
        display.value = "";
        display.placeholder = "Invalid Expression!";
    } finally {
        console.log("inside finally: task completed");
}
};