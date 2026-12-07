const fromSelect = document.querySelector(".currency-select-from");
const toSelect = document.querySelector(".currency-select");
const convertButton = document.querySelector(".convert-button");
const inputCurrency = document.querySelector(".input-currency");

const sourceImg = document.querySelector(".source-img");
const sourceName = document.querySelector(".source-name");
const sourceValue = document.querySelector(".currency-value-to-convert");

const targetImg = document.querySelector(".currency-img");
const targetName = document.getElementById("currency-name");
const targetValue = document.querySelector(".currency-value");

// Cotações ilustrativas: quanto vale 1 unidade de cada moeda em reais (BRL).
// Atualize os valores conforme a cotação desejada.
const currencies = {
    BRL: { name: "Real Brasileiro", image: "./assets/real.png", rateInBRL: 1 },
    USD: { name: "Dólar Americano", image: "./assets/dolar.png", rateInBRL: 5.2 },
    EUR: { name: "Euro", image: "./assets/euro.png", rateInBRL: 6.2 },
    GBP: { name: "Libra Esterlina", image: "./assets/libra.png", rateInBRL: 7.4 },
    BTC: { name: "Bitcoin", image: "./assets/bitcoin.png", rateInBRL: 550000 }
};

// Converte o texto digitado (ex.: "10.000,00" ou "10000.50") em número
function parseAmount(value) {
    let normalized = value.trim().replace(/[^\d,.-]/g, "");

    if (!normalized) {
        return NaN;
    }

    if (normalized.includes(",")) {
        normalized = normalized.replace(/\./g, "").replace(",", ".");
    } else if (/^-?\d{1,3}(\.\d{3})+$/.test(normalized)) {
        normalized = normalized.replace(/\./g, "");
    }

    return Number(normalized);
}

function formatAmount(amount, code) {
    if (code === "BTC") {
        return "₿ " + amount.toLocaleString("pt-BR", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 8
        });
    }

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: code
    }).format(amount);
}

function setCurrencyImage(imgElement, code) {
    const currency = currencies[code];

    imgElement.onerror = () => {
        imgElement.onerror = null;
        const symbols = { BRL: "R$", USD: "$", EUR: "€", GBP: "£", BTC: "₿" };
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
            <circle cx="48" cy="48" r="44" fill="#772FD3"/>
            <text x="48" y="57" text-anchor="middle" font-family="Arial, sans-serif"
                font-size="26" font-weight="700" fill="#ffffff">${symbols[code]}</text>
        </svg>`;
        imgElement.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    };

    imgElement.src = currency.image;
    imgElement.alt = `Ícone de ${currency.name}`;
}

function updateCurrencyDisplay() {
    const fromCode = fromSelect.value;
    const toCode = toSelect.value;

    sourceName.textContent = currencies[fromCode].name;
    targetName.textContent = currencies[toCode].name;

    setCurrencyImage(sourceImg, fromCode);
    setCurrencyImage(targetImg, toCode);
}

function convertValues() {
    const fromCode = fromSelect.value;
    const toCode = toSelect.value;
    const amount = parseAmount(inputCurrency.value);

    if (!Number.isFinite(amount) || amount < 0) {
        sourceValue.textContent = formatAmount(0, fromCode);
        targetValue.textContent = formatAmount(0, toCode);
        return;
    }

    // Converte a origem para reais e depois para a moeda de destino
    const amountInBRL = amount * currencies[fromCode].rateInBRL;
    const convertedAmount = amountInBRL / currencies[toCode].rateInBRL;

    sourceValue.textContent = formatAmount(amount, fromCode);
    targetValue.textContent = formatAmount(convertedAmount, toCode);
}

function handleCurrencyChange() {
    updateCurrencyDisplay();
    convertValues();
}

fromSelect.addEventListener("change", handleCurrencyChange);
toSelect.addEventListener("change", handleCurrencyChange);
convertButton.addEventListener("click", convertValues);
inputCurrency.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convertValues();
    }
});

updateCurrencyDisplay();
convertValues();