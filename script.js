const convertButton = document.querySelector(".convert-button")
const selectFrom = document.querySelector(".select-from")
const selectTo = document.querySelector(".select-to")

const currencyData = {
    brl: { name: "Real", img: "./assets/real.png", locale: "pt-BR", currency: "BRL" },
    dolar: { name: "Dólar Americano", img: "./assets/usa.png", locale: "en-US", currency: "USD" },
    euro: { name: "Euro", img: "./assets/euro.png", locale: "de-DE", currency: "EUR" },
    libra: { name: "Libra", img: "./assets/libra.png", locale: "en-GB", currency: "GBP" },
    bitcoin: { name: "Bitcoin", img: "./assets/bitcoin.png", locale: "en-US", currency: "BTC" }
}

function convertValues() {
    const inputCurrencyValue = parseFloat(document.querySelector(".input-currency").value)
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    if (isNaN(inputCurrencyValue)) return;

    // VALORES ADICIONADOS AQUI (Referência: 1 unidade da moeda vale quantos Reais)
    const ratesInBrl = {
        brl: 1,           // 1 Real = 1 Real
        dolar: 5.10,      // 1 Dólar = 5.10 Reais
        euro: 5.50,       // 1 Euro = 5.50 Reais
        libra: 6.40,      // 1 Libra = 6.40 Reais
        bitcoin: 350000.0 // 1 Bitcoin = 350 mil Reais
    }

    // Lógica: Converte a origem para Real e depois para o destino
    const valueInBrl = inputCurrencyValue * ratesInBrl[selectFrom.value]
    const finalValue = valueInBrl / ratesInBrl[selectTo.value]

    // Formata valor de Origem
    const fromConfig = currencyData[selectFrom.value]
    currencyValueToConvert.innerHTML = new Intl.NumberFormat(fromConfig.locale, {
        style: "currency",
        currency: fromConfig.currency
    }).format(inputCurrencyValue)

    // Formata valor de Destino
    const toConfig = currencyData[selectTo.value]
    currencyValueConverted.innerHTML = new Intl.NumberFormat(toConfig.locale, {
        style: "currency",
        currency: toConfig.currency,
        maximumFractionDigits: selectTo.value === "bitcoin" ? 8 : 2
    }).format(finalValue)
}

function changeCurrency() {
    const imgFrom = document.querySelector(".img-from")
    const nameFrom = document.querySelector(".name-from")
    const imgTo = document.querySelector(".img-to")
    const nameTo = document.querySelector(".name-to")

    imgFrom.src = currencyData[selectFrom.value].img
    nameFrom.innerHTML = currencyData[selectFrom.value].name
    imgTo.src = currencyData[selectTo.value].img
    nameTo.innerHTML = currencyData[selectTo.value].name

    convertValues()
}

convertButton.addEventListener("click", convertValues)
selectFrom.addEventListener("change", changeCurrency)
selectTo.addEventListener("change", changeCurrency)
