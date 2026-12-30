
const searchButton = document.getElementById("search-button");
const organizationButton = document.getElementById("organization-button");
const searchInput = document.getElementById("search-input");

searchButton.addEventListener("click", function() {

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        alert("Please enter something to search for!");
    } else {
        alert("Searching for: " + searchTerm);
    }
});

organizationButton.addEventListener("click", function() {
    document.getElementById("organizations").scrollIntoView({
        behavior: "smooth"
    });
});
