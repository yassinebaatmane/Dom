const btnRed = document.querySelector('#btn-red');
const btnGreen = document.querySelector('#btn-green');
const btnBlue = document.querySelector('#btn-blue');
const btnBlack = document.querySelector('#btn-black');
btnRed.addEventListener('click', function() {
    const box = document.querySelector('#Box');
    box.style.backgroundColor = 'red';
    box.textContent='its Red';
});
btnGreen.addEventListener('click', function() {
    const box = document.querySelector('#Box');
    box.style.backgroundColor = 'green';
    box.textContent='its Green';
});
btnBlue.addEventListener('click', function() {
    const box = document.querySelector('#Box');
    box.style.backgroundColor = 'blue';
    box.textContent='its Blue';
});
btnBlack.addEventListener('click', function() {
    const box = document.querySelector('#Box');
    box.style.backgroundColor = 'yellow';
    box.textContent='its Yellow';
}); 