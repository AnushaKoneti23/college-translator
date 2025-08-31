document.addEventListener("DOMContentLoaded", function () {
    const translateBtn = document.getElementById("translateBtn");
    const noticeInput = document.getElementById("notice");
    const languageSelect = document.getElementById("language");
    const translatedNotice = document.getElementById("translatedNotice");

    translateBtn.addEventListener("click", function () {
        const text = noticeInput.value.trim();
        const language = languageSelect.value;

        if (!text) {
            alert("Please enter a notice to translate.");
            return;
        }

        fetch("/translate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ text, language }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.translated_text) {
                    translatedNotice.textContent = data.translated_text;
                } else {
                    translatedNotice.textContent = "Error: " + (data.error || "Unknown error.");
                }
            })
            .catch((error) => {
                console.error("Fetch error:", error);
                translatedNotice.textContent = "Translation failed.";
            });
    });
});
