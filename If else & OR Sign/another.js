// <script>
    //     // 1. User se naam mangna (Prompt)
    //     let userName = prompt("Apna naam likhein:");

    //     // 2. Short-circuit logic (Agar khali hai to "Guest")
    //     // Note: prompt 'null' deta hai agar cancel dabayein, isliye hum use handle karte hain
    //     let result = userName || "Guest";

    //     // 3. HTML page par result show karna
    //     document.getElementById("displayArea").innerText = "Welcome, " + result;
    // </script>




    let userName = prompt("Enter Your Name Please... ")
    let result = userName || "Guest!"
    document.getElementById("displayArea").innerText = "Welcome, " + result;