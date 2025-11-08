
const display=document.getElementById("display")
    function addInput(value) {
        
        display.value+= value;

    }
    function clearInput() {
        display.value=""
    }
    function deleteInput() {
        display.value=display.value.slice(0,-1)
    }
    function calculate() {
        try {
            display.value=eval(display.value)
        } catch (error) {
            display.value="error"
        }

    }