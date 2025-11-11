const increaseNum = document.getElementById('increaseNum');
const span = document.getElementById('count');
const decreaseNum = document.getElementById('decreaseNum');
const resetNum = document.getElementById('resetNum')
let count = 0;

function updateDisplay() {
    span.textContent = count;
    if(count > 0) {
        span.style.color = 'lightgreen';
    }
    else if(count < 0) {
        span.style.color = 'red';
    }
    else {
        span.style.color = 'black';
    }
}
function increaseNumber() {
    count++;
    span.textContent = count;
}
function decreaseNumber() {
    count--;
    span.textContent = count;
}
function resetNumber() {
    count = 0;
    span.textContent = count;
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
