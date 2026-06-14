document.addEventListener("DOMContentLoaded", () => {

    const darkBtn =
        document.getElementById("dark-mode-toggle");

    if (darkBtn) {

        darkBtn.addEventListener("click", () => {

            document.body.classList.toggle("dark-mode");

            // Change icon
            if (
                document.body.classList.contains(
                    "dark-mode"
                )
            ) {
                darkBtn.innerHTML = "☀️";
            } else {
                darkBtn.innerHTML = "🌙";
            }

        });

    }

});