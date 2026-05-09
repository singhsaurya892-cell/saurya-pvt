function checkNumber() {
    let phone = document.getElementById("phone").value;
    let result = document.getElementById("result");

    phone = phone.replace(/\s/g, "");

    if (/^(?:\+91)?\d{10}$/.test(phone)) {

        let number = phone.replace("+91", "");

        let first = number[0];

        let region = "";

        if (first === "9" || first === "8") {
            region = "North / Metro area (approx)";
        } else if (first === "7") {
            region = "South / Central (approx)";
        } else if (first === "6") {
            region = "Mixed / Updated series";
        } else {
            region = "Unknown";
        }

        result.innerHTML = `
            <p style="color:green">✔ Valid Indian Number</p>
            <p>Country: India</p>
            <p>Region: ${region}</p>
            <p style="color:red">Note: Exact owner & address not accessible</p>
        `;

    } else {
        result.innerHTML = `<p style="color:red">❌ Invalid Number Format</p>`;
    }
}