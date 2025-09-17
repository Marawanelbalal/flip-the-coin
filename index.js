const flipButtons = document.querySelectorAll(".flip");
let coin = document.querySelector('#coin')
const resultText = document.querySelector('#result')
flipButtons.forEach((flipButton) => {    
    flipButton.addEventListener('click',()=>{
        const result = Math.random() < 0.5 ? "Heads" : "Tails";        
        console.log(resultText);
        coin.src = `resources/${result}.svg`
        coin.classList.remove("flip-animation")
        void coin.offsetWidth;
        coin.classList.add("flip-animation")
        resultText.textContent = result;
        coin.alt = result;
    },2000)
});