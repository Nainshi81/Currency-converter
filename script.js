const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("resultText");

// Load currency options from API
fetch("https://api.frankfurter.app/currencies")
  .then(res => res.json())
  .then(data => {
    const currencies = Object.keys(data);
    currencies.forEach(currency => {
      let option1 = document.createElement("option");
      let option2 = document.createElement("option");
      option1.value = option2.value = currency;
      option1.textContent = option2.textContent = currency;
      fromCurrency.appendChild(option1);
      toCurrency.appendChild(option2);
    });
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  });

// Convert button click
convertBtn.addEventListener("click", () => {
  let amount = document.getElementById("amount").value;
  let from = fromCurrency.value;
  let to = toCurrency.value;

  if (amount === "" || amount <= 0) {
    resultText.textContent = "Please enter a valid amount.";
    return;
  }

  if (from === to) {
    resultText.textContent = "Both currencies are the same.";
    return;
  }

  // Fetch conversion
  fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`)
    .then(res => res.json())
    .then(data => {
      resultText.textContent = `${amount} ${from} = ${data.rates[to]} ${to}`;
    });
});
