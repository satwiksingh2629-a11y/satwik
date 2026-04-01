const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

// Currency list
const currencies = ["USD", "INR", "EUR", "GBP", "JPY"];

currencies.forEach(currency => {
    let option1 = document.createElement("option");
    let option2 = document.createElement("option");

    option1.value = option2.value = currency;
    option1.text = option2.text = currency;

    fromCurrency.add(option1);
    toCurrency.add(option2);
});

fromCurrency.value = "USD";
toCurrency.value = "INR";

// 🔑 PUT YOUR API KEY HERE
const API_KEY = "fca_live_cpo59SbFf0umzaex62Bbs6XQJF5RHbiTB8K1UBDZ";

async function convertCurrency() {
    let amount = parseFloat(document.getElementById("amount").value);
    let from = fromCurrency.value;
    let to = toCurrency.value;

    if (!amount || amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    try {
        // ✅ ALWAYS USD BASE
        let url = `https://api.freecurrencyapi.com/v1/latest?apikey=${API_KEY}&base_currency=USD`;

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        let data = await response.json();
        console.log("DATA:", data);

        let rateFrom = data.data[from];
        let rateTo = data.data[to];

        if (!rateFrom || !rateTo) {
            throw new Error("Currency not found");
        }

        let result = (amount / rateFrom) * rateTo;

        document.getElementById("result").innerText =
            `${amount} ${from} = ${result.toFixed(2)} ${to}`;

    } catch (error) {
        console.error("ERROR:", error);
        document.getElementById("result").innerText =
            "Conversion failed! Check console.";
    }
}