const form = document.getElementById("currency-form");
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const resultBox = document.getElementById("result");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// Load currency list and fill dropdowns
/* basically we extract the currency codes from the API response and insert them into the dropdowns */
async function loadCurrencies() {
  const res = await fetch(`${BASE_URL}/usd.json`);
  const data = await res.json();
  const currencies = Object.keys(data.usd);

  currencies.forEach(code => {
    let opt1 = new Option(code.toUpperCase(), code.toUpperCase());
    let opt2 = new Option(code.toUpperCase(), code.toUpperCase());
    fromSelect.add(opt1);
    toSelect.add(opt2);
  });
}

loadCurrencies();

// Update flag images
/* we update the flag images based on the selected currency code */
function updateFlag(selectElement, imgElement) {
  const code = selectElement.value.toLowerCase();
  imgElement.src = `https://flagcdn.com/48x36/${code.slice(0, 2)}.png`;
}

fromSelect.addEventListener("change", () => updateFlag(fromSelect, fromFlag));
toSelect.addEventListener("change", () => updateFlag(toSelect, toFlag));

// Convert currency
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value.toLowerCase();
  const to = toSelect.value.toLowerCase();

  const res = await fetch(`${BASE_URL}/${from}.json`);
  const data = await res.json();

  const rate = data[from][to];
  const converted = amount * rate;

  resultBox.innerText = `${amount} ${from.toUpperCase()} = ${converted.toFixed(2)} ${to.toUpperCase()}`;
});
