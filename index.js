let quoteElement = document.getElementById("quote");
let authorElement = document.getElementById("author");
let newQuoteButton = document.getElementById("newQuotebtn");
let shareBtn = document.getElementById("shareBtn");

newQuoteButton.addEventListener("click", getQuote);
shareBtn.addEventListener("click", shareQuote);

let currentQuote = "";
let currentAuthor = "";

function getQuote() {
    fetch("https://jacintodesign.github.io/quotes-api/data/quotes.json")
        .then(response => response.json())
        .then(data => {
            let randomNum = Math.floor(Math.random() * data.length);
            let quoteData = data[randomNum];

            currentQuote = quoteData.text;
            currentAuthor = quoteData.author || "Unknown";

            quoteElement.textContent = currentQuote;
            authorElement.textContent = "- " + currentAuthor;

            if (currentQuote.length > 80) {
                quoteElement.style.fontSize = "32px";
            } else {
                quoteElement.style.fontSize = "44px";
            }
        });
}

function shareQuote() {
    if (navigator.share) {
        navigator.share({
            title: "Quote",
            text: `${currentQuote} - ${currentAuthor}`
        });
    } else {
        alert("Sharing not supported on this browser");
    }
}

window.onload = getQuote;