async function generate() {
    const userPrompt = document.getElementById("prompt").value;

    // show enhanced text
    const improvedPrompt = "High quality, detailed image of: " + userPrompt;
    document.getElementById("enhanced").innerText = improvedPrompt;

    try {
        const response = await fetch("http://localhost:3000/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                prompt: userPrompt
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            alert(errorText);
            return;
        }

        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);

        document.getElementById("image").src = imageUrl;

    } catch (err) {
        console.log(err);
        alert("Something went wrong");
    }
}