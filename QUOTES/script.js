const defaultQuotes = {
  motivational: [
    { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { quote: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { quote: "Act as if what you do makes a difference. It does.", author: "William James" },
    { quote: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
    { quote: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
    { quote: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" }
  ],
  funny: [
    { quote: "I'm not arguing, I'm just explaining why I'm right.", author: "Anonymous" },
    { quote: "I used to think I was indecisive, but now I'm not too sure.", author: "Unknown" },
    { quote: "My bed is a magical place where I suddenly remember everything I forgot to do.", author: "Unknown" },
    { quote: "Why don’t scientists trust atoms? Because they make up everything.", author: "Dad Joke Department" },
    { quote: "I'm on a seafood diet. I see food and I eat it.", author: "Unknown" },
    { quote: "Common sense is like deodorant. The people who need it most never use it.", author: "Bill Murray (alleged)" },
    { quote: "I'm not lazy, I'm on energy-saving mode.", author: "Unknown" },
    { quote: "If you think nobody cares if you're alive, try missing a couple of payments.", author: "Earl Wilson" }
  ]
};

// Load quotes from localStorage or fallback to default
function loadQuotes() {
  const saved = localStorage.getItem("quotes");
  return saved ? JSON.parse(saved) : { ...defaultQuotes };
}

let quotes = loadQuotes();

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const newQuoteBtn = document.getElementById("new-quote");
const categorySelect = document.getElementById("category");

const userQuoteInput = document.getElementById("user-quote");
const userAuthorInput = document.getElementById("user-author");
const addQuoteBtn = document.getElementById("add-quote");
const newCategorySelect = document.getElementById("new-category");

function saveQuotesToStorage() {
  localStorage.setItem("quotes", JSON.stringify(quotes));
}

function getRandomQuote(category) {
  const categoryQuotes = quotes[category];
  const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
  const selected = categoryQuotes[randomIndex];
  quoteText.textContent = `"${selected.quote}"`;
  quoteAuthor.textContent = `- ${selected.author}`;
}

newQuoteBtn.addEventListener("click", () => {
  const selectedCategory = categorySelect.value;
  getRandomQuote(selectedCategory);
});

addQuoteBtn.addEventListener("click", () => {
  const quote = userQuoteInput.value.trim();
  const author = userAuthorInput.value.trim();
  const category = newCategorySelect.value;

  if (quote && author) {
    quotes[category].push({ quote, author });
    saveQuotesToStorage();
    alert("Quote added successfully!");
    userQuoteInput.value = '';
    userAuthorInput.value = '';
  } else {
    alert("Please enter both quote and author.");
  }
});
