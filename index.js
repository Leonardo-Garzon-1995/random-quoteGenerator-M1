let quotes = [
    '“The whole earth is a living icon of the face of God.” ~ John of Damascus',
    '“To say that God turns away from the sinful is like saying that the sun hides from the blind.”',
    '“To whatever extent a person draws close to God with his intentions, is to what extent God draws close to him with His gifts.”', 
    '“The mouth which is continuously giving thanks receives blessing from God. In the heart that always shows gratitude, grace abides.”', 
    '“You have made us for yourself, O Lord, and our hearts are restless until they rest in you.”', 
    '"Success is not in what you have, but who you are."'
]

const generateQuoteBtn = document.getElementById("generateQuote-btn")
const displayQuote = document.querySelector(".display-quote")

generateQuoteBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    displayQuote.innerHTML = `<p class="quote-style">${quotes[randomIndex]}</p>`
})