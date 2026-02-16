// Currency list
const country_list = {
  "USD": "United States Dollar",
  "INR": "Indian Rupee",
  "EUR": "Euro",
  "GBP": "British Pound",
  "JPY": "Japanese Yen",
  "AUD": "Australian Dollar",
  "CAD": "Canadian Dollar"
};

// Populate dropdowns
const fromCurrency = document.getElementById("from");
const toCurrency = document.getElementById("to");

for (let code in country_list) {
  let option1 = document.createElement("option");
  option1.value = code;
  option1.textContent = `${code} - ${country_list[code]}`;
  fromCurrency.appendChild(option1);

  let option2 = document.createElement("option");
  option2.value = code;
  option2.textContent = `${code} - ${country_list[code]}`;
  toCurrency.appendChild(option2);
}

// Default values
fromCurrency.value = "USD";
toCurrency.value = "INR";

// Handle conversion
document.getElementById("calculate").addEventListener("click", async () => {
  const amount = document.getElementById("amount").value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amount || amount <= 0) {
    document.getElementById("output").textContent = " Please enter a valid amount!";
    return;
  }

  try {
    const url = `https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`;
    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("output").textContent =
      `${amount} ${from} = ${data.rates[to]} ${to}`;
  } catch (error) {
    document.getElementById("output").textContent = "error fetching exchange rate!";
  }
});