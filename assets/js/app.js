const increaseNum = document.getElementById('increaseNum');
const Numbers = document.getElementById('Numbers');
const decreaseNum = document.getElementById('decreaseNum');
const resetNum = document.getElementById('resetNum')
let count = 0;

function updateDisplay() {
    count.textContent = count;
    if(count > 0) {
        Numbers.style.color = 'lightgreen';
    }
    else if(count < 0) {
        Numbers.style.color = 'red';
    }
    else {
        Numbers.style.color = 'black';
    }
}
function increaseNumber() {
    count++;
    Numbers.textContent = count;
}
function decreaseNumber() {
    count--;
    Numbers.textContent = count;
}
function resetNumber() {
    count = 0;
    Numbers.textContent = count;
}

increaseNum.onclick = function() {
    increaseNumber()
    updateDisplay()
}
decreaseNum.onclick = function() {
    decreaseNumber()
    updateDisplay()
}
resetNum.onclick = function() {
    resetNumber();
    updateDisplay()
}
