// 1. Pegar referências aos elementos do HTML que vamos usar
const billAmountInput = document.getElementById('billAmount');
const tipPercentageInput = document.getElementById('tipPercentage');
const peopleCountInput = document.getElementById('peopleCount');
const calculateBtn = document.getElementById('calculateBtn');
const resultDiv = document.getElementById('result');

// 2. Adicionar um "escutador de eventos" ao botão.
// Ao ser clicado, aciona a função calculateTip()
calculateBtn.addEventListener('click', calculateTip);

function calculateTip() {

    // Convertendo inputs para numeros
    const billAmount = parseFloat(billAmountInput.value);
    const tipPercentage = parseFloat(tipPercentageInput.value);
    const peopleCount = parseFloat(peopleCountInput.value);

    // Verificando se inputs sao válidos
    if (isNaN(billAmount) || isNaN(tipPercentage) || isNaN(peopleCount) || billAmount <= 0 || tipPercentage < 0 || peopleCount < 1) {
        resultDiv.innerHTML = "Por favor, insira valores válidos.";
    }

    const totalTip = (tipPercentage * billAmount)/100;
    const totalBill = billAmount + totalTip;
    const amountPerPerson = totalBill / peopleCount;


    resultDiv.innerHTML = `
        <p>Gorjeta Total: R$ ${totalTip.toFixed(2)}<\p>
        <p>Total por Pessoa: R$ ${amountPerPerson.toFixed(2)}<\p>
    
    `;
}