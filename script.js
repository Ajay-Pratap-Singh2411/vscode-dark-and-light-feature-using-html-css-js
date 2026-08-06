const button = document.getElementById("themeBtn");

// Load saved theme
let savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    button.textContent = "☀️ Light";
} else {
    button.textContent = "🌙 Dark";
}

button.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        button.textContent = "☀️ Light";
    } else {
        localStorage.setItem("theme", "light");
        button.textContent = "🌙 Dark";
    }
});