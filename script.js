const payBtn = document.getElementById("payBtn");
const statusText = document.getElementById("status");

payBtn.addEventListener("click", () => {

    // Unique Idempotency Key
    let paymentId = "PAY_" + Date.now();

    console.log("Payment ID:", paymentId);

    // Duplicate Transaction Check
    let existingPayment =
        localStorage.getItem(paymentId);

    if(existingPayment)
    {
        statusText.textContent =
            "Duplicate Transaction Blocked";

        statusText.className = "failed";

        return;
    }

    localStorage.setItem(
        paymentId,
        "processed"
    );

    simulatePayment(paymentId);

});

function simulatePayment(paymentId)
{
    statusText.textContent =
        "Processing Payment...";

    statusText.className =
        "processing";

    // Payment Timeout
    const timeout = setTimeout(() => {

        if(
            statusText.textContent ===
            "Processing Payment..."
        )
        {
            statusText.textContent =
                "Payment Timeout";

            statusText.className =
                "failed";
        }

    },5000);

    // Simulated Gateway Response
    setTimeout(() => {

        clearTimeout(timeout);

        const result =
            Math.floor(Math.random() * 3);

        if(result === 0)
        {
            statusText.textContent =
                "Payment Successful";

            statusText.className =
                "success";
        }
        else if(result === 1)
        {
            statusText.textContent =
                "Payment Failed";

            statusText.className =
                "failed";
        }
        else
        {
            statusText.textContent =
                "Payment Cancelled";

            statusText.className =
                "failed";
        }

    },2000);
}