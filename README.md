🪙 Conversor de Moedas Dinâmico
Um projeto prático de conversor de moedas desenvolvido em JavaScript puríssimo. A aplicação permite converter valores entre diferentes moedas (Real, Dólar, Euro, Libra e Bitcoin) de forma bidirecional, atualizando a interface em tempo real.
🚀 Funcionalidades
Conversão Multi-moedas: Suporte para BRL, USD, EUR, GBP e BTC.
Lógica Flexível: Diferente de conversores simples, este permite escolher tanto a moeda de origem quanto a de destino.
Formatação Automática: Utiliza a API Intl.NumberFormat do JavaScript para exibir símbolos e casas decimais corretamente (ex: R


 1,000.00).
Interface Dinâmica: Altera nomes e bandeiras conforme a seleção do usuário.
🛠️ Tecnologias Utilizadas
HTML5 (Estrutura)
CSS3 (Estilização)

JavaScript (Lógica de conversão e manipulação de DOM)

💡 Como funciona a lógica
O código utiliza uma "moeda base" (Real) para realizar o cálculo.
Primeiro, o valor inserido é transformado em Reais.
Depois, esse valor em Reais é convertido para a moeda de destino.
Isso permite que você converta, por exemplo, de Euro para Bitcoin diretamente!

javascript
// Exemplo da lógica utilizada
const valueInBrl = inputCurrencyValue * ratesInBrl[selectFrom.value]
const finalValue = valueInBrl / ratesInBrl[selectTo.value]
