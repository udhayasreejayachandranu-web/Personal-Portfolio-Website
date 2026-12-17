const themeButton = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.setAttribute("data-theme", "dark");
}

if (themeButton) {
    themeButton.textContent =
        savedTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

    themeButton.addEventListener("click", function () {

        const isDark =
            document.body.getAttribute("data-theme") === "dark";

        if (isDark) {
            document.body.removeAttribute("data-theme");
            localStorage.setItem("theme", "light");
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            document.body.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            themeButton.textContent = "☀️ Light Mode";
        }

    });
}
document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        document.getElementById("form-status").innerText = "Please fill all fields";
    } else {
        document.getElementById("form-status").innerText = "Message submitted successfully!";
    }
});