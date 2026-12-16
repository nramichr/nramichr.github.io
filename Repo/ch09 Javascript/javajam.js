let cupAmt;
const submitButton = document.getElementById("mySubmit");

if (submitButton) {
    submitButton.onclick = function() {
        cupAmt = document.getElementById("myCupAmt").value;
        document.getElementById("myPrice").textContent = `Price of the cup is ${cupAmt}`;
    };
}

const table = document.getElementById("ItemTable");
const totalDisplay = document.getElementById("totalDisplay");

if (table && totalDisplay) {
    function calculateTotal() {
        let total = 0;
        const checkboxes = table.querySelectorAll("input.row_select, input[name='row_select']:checked");

        checkboxes.forEach(function(checkbox) {
            if (!checkbox.checked) {
                return;
            }

            const label = checkbox.closest(".item-row-label");
            const priceText = label.querySelector("strong").textContent;
            const numericValue = parseFloat(priceText.replace(/[^0-9.]/g, ""));

            if (!isNaN(numericValue)) {
                total += numericValue;
            }
        });

        totalDisplay.textContent = total.toFixed(2);
    }

    table.addEventListener("change", function(event) {
        if (event.target.classList.contains("row_select") ||
            event.target.name === "row_select") {
            calculateTotal();
        }
    });

    calculateTotal();
}