async function loadQuote() {
    try {
        const res = await fetch("https://api.quotable.io/random");
        const data = await res.json();
        document.getElementById("quoteBox").textContent =
            `"${data.content}" — ${data.author}`;
    } catch (error) {
        document.getElementById("quoteBox").textContent =
            "Unable to load quote at the moment.";
    }
}

loadQuote();
