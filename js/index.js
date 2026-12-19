var quotes = [
  { text: "It's not what happens to you, but how you react to it that matters.", author: "Epictetus" },
  { text: "We suffer more often in imagination than in reality.", author: "Seneca" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
  { text: "You have power over your mind, not outside events.", author: "Marcus Aurelius" }
];

var count = 0;

function showQuote() {
  for (var i = 0; i < quotes.length; i++) {
    if (i === count) {
     document.getElementById("quote").innerHTML = '"' + quotes[i].text + '"';
      document.getElementById("author").innerHTML = "--" + quotes[i].author;
    }
  }

  count++;

  if (count === quotes.length) {
    count = 0;
  }
}

document.getElementById("btn").onclick = showQuote;