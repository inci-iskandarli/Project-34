
    let balance = 0;

    const amountInput = document.getElementById("amount");
    const creditBtn = document.getElementById("creditBtn");
    const debitBtn = document.getElementById("debitBtn");
    const balanceText = document.querySelector("p");

    
    creditBtn.addEventListener("click", () => {
        let amount = Number(amountInput.value);

        if (amount > 0) {
            balance += amount;
            balanceText.textContent = "Your Account Balance is : " + balance + ".USD";
        }

        amountInput.value = "";
    });

    
    debitBtn.addEventListener("click", () => {
        let amount = Number(amountInput.value);

        if (amount > 0 && amount <= balance) {
            balance -= amount;
            balanceText.textContent = "Your Account Balance is : " + balance + ".USD";
        }

        amountInput.value = "";
    });

    
