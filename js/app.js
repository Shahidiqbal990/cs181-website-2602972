// Food Corner shared website interactions.

const menuToggle = document.querySelector("[data-menu-toggle]");
const primaryLinks = document.querySelector("#primary-links");
const themeButtons = document.querySelectorAll("[data-theme-toggle]");
const yearLabels = document.querySelectorAll("[data-current-year]");
const connectionStatus = document.querySelector("#connection-status");

// Mobile navigation: open and close the link list without leaving the page.
if (menuToggle && primaryLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = primaryLinks.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryLinks.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            primaryLinks.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// Theme preference is saved in localStorage so it remains after refresh.
const setTheme = (theme) => {
    document.body.classList.toggle("dark", theme === "dark");

    themeButtons.forEach((button) => {
        const isDark = theme === "dark";
        button.setAttribute("aria-pressed", String(isDark));
        button.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
    });
};

let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("food-corner-theme") === "dark" ? "dark" : "light";
} catch (error) {
    // The page still works when browser storage is unavailable.
}
setTheme(savedTheme);

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
        setTheme(nextTheme);
        try {
            localStorage.setItem("food-corner-theme", nextTheme);
        } catch (error) {
            // Theme changes for the current page even if saving is blocked.
        }
    });
});

// Display the current year in the footer.
yearLabels.forEach((label) => {
    label.textContent = String(new Date().getFullYear());
});

// Browser Object Model (BOM): the window online/offline events update this notice.
const updateConnectionStatus = () => {
    if (!connectionStatus) return;

    if (navigator.onLine) {
        connectionStatus.textContent = "";
        connectionStatus.classList.remove("is-visible");
    } else {
        connectionStatus.textContent = "You are offline. Some website features may be unavailable.";
        connectionStatus.classList.add("is-visible");
    }
};

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);
updateConnectionStatus();

// Menu page: fetch JSON, build cards with DOM methods, and filter without reloading.
const menuGrid = document.querySelector("#menu-grid");
const foodSearch = document.querySelector("#food-search");
const categoryFilter = document.querySelector("#category-filter");
const menuSummary = document.querySelector("#menu-summary");
const menuStatus = document.querySelector("#menu-status")
const sortControl = document.querySelector("#sort-control");
const priceRange = document.querySelector("#price-range");
const resetFilters = document.querySelector("#reset-filters");

let foodItems = [];

const createFoodCard = (item) => {
    const card = document.createElement("article");
    card.classList.add("food-card");

    const image = document.createElement("img");
    image.classList.add("food-card-image");
    image.src = item.image;
    image.alt = `${item.name} — ${item.description}`;
    image.loading = "lazy";
    image.width = 520;
    image.height = 340;

    const content = document.createElement("div");
    content.classList.add("food-card-content");

    const category = document.createElement("p");
    category.classList.add("food-category");
    category.textContent = item.category;

    const title = document.createElement("h3");
    title.textContent = item.name;

    const description = document.createElement("p");
    description.classList.add("food-description");
    description.textContent = item.description;

    const cardFooter = document.createElement("div");
    cardFooter.classList.add("food-card-footer");

    const price = document.createElement("strong");
    price.classList.add("food-price");
    price.textContent = `Rs. ${item.price.toLocaleString("en-PK")}`;

    const tag = document.createElement("span");
    tag.classList.add("food-tag");
    tag.textContent = item.featured ? "Popular pick" : "Food Corner favourite";

    cardFooter.append(price, tag);
    content.append(category, title, description, cardFooter);
    card.append(image, content);
    return card;
};

const renderFoodItems = (items) => {
    if (!menuGrid) return;

    menuGrid.replaceChildren();

    if (items.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.classList.add("empty-state");
        emptyMessage.textContent = "No dishes match your search. Try another name or category.";
        menuGrid.append(emptyMessage);
    } else {
        items.forEach((item) => {
            menuGrid.append(createFoodCard(item));
        });
    }

    if (menuStatus) {
        menuStatus.textContent = `${items.length} of ${foodItems.length} menu items shown.`;
    }
};



const filterFoodItems = () => {
    if (!foodSearch || !categoryFilter) return;

    const searchTerm = foodSearch.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedPrice = priceRange ? priceRange.value : "all";

    const filteredItems = foodItems.filter((item) => {
        const matchesSearch =
            `${item.name} ${item.category} ${item.description}`
                .toLowerCase()
                .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        let matchesPrice = true;

        if (selectedPrice === "low") {
            matchesPrice = item.price < 300;
        } else if (selectedPrice === "medium") {
            matchesPrice = item.price >= 300 && item.price <= 500;
        } else if (selectedPrice === "high") {
            matchesPrice = item.price > 500;
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    const sortedItems = [...filteredItems];

    if (sortControl) {
        if (sortControl.value === "low") {
            sortedItems.sort((a, b) => a.price - b.price);
        } else if (sortControl.value === "high") {
            sortedItems.sort((a, b) => b.price - a.price);
        } else if (sortControl.value === "name") {
            sortedItems.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }
    }

    renderFoodItems(sortedItems);
};



const loadFoodItems = async () => {
    if (!menuGrid) return;

    try {
        const response = await fetch("data/items.json");
        if (!response.ok) {
            throw new Error(`Menu request failed with status ${response.status}.`);
        }

        foodItems = await response.json();

        // map() gets the category list; Set removes duplicates before the options are created.
        const categories = [...new Set(foodItems.map((item) => item.category))].sort();
        categories.forEach((categoryName) => {
            const option = document.createElement("option");
            option.value = categoryName;
            option.textContent = categoryName;
            categoryFilter.append(option);
        });

        // reduce() demonstrates a total calculated from the JSON array.
        const totalMenuValue = foodItems.reduce((total, item) => total + item.price, 0);
        if (menuSummary) {
            menuSummary.textContent = `${foodItems.length} dishes · Sample menu value Rs. ${totalMenuValue.toLocaleString("en-PK")}`;
        }

        renderFoodItems(foodItems);
    } catch (error) {
        const errorMessage = document.createElement("p");
        errorMessage.classList.add("empty-state");
        errorMessage.textContent = "We could not load the menu. Please open the site with VS Code Live Server and refresh the page.";
        menuGrid.replaceChildren(errorMessage);

        if (menuStatus) {
            menuStatus.textContent = "Menu data is not available right now.";
        }
        if (menuSummary) {
            menuSummary.textContent = "Menu unavailable";
        }
        console.error("Food Corner menu error:", error);
    }
};

if (foodSearch) {
    foodSearch.addEventListener("input", filterFoodItems);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterFoodItems);
}
if (sortControl) {
    sortControl.addEventListener("change", filterFoodItems);
}
if (priceRange) {
    priceRange.addEventListener("change", filterFoodItems);
}
if (resetFilters) {
    resetFilters.addEventListener("click", () => {
        if (foodSearch) foodSearch.value = "";
        if (categoryFilter) categoryFilter.value = "all";
        if (sortControl) sortControl.value = "default";
        if (priceRange) priceRange.value = "all";

        filterFoodItems();
    });
}
loadFoodItems();

// Contact form: validate and show feedback inline (no alert and no fake server submission).
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formFeedback.textContent = "";
        formFeedback.classList.remove("is-error", "is-success");

        const formData = new FormData(contactForm);
        const name = String(formData.get("name") ?? "").trim();
        const email = String(formData.get("email") ?? "").trim();
        const topic = String(formData.get("topic") ?? "").trim();
        const message = String(formData.get("message") ?? "").trim();
        const errors = [];

        if (name.length < 2) errors.push("Please enter your name (at least 2 characters).");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Please enter a valid email address.");
        if (topic === "") errors.push("Please choose a message topic.");
        if (message.length < 15) errors.push("Please write a message of at least 15 characters.");

        if (errors.length > 0) {
            formFeedback.textContent = errors.join(" ");
            formFeedback.classList.add("is-error");
            return;
        }

        formFeedback.textContent = `Thanks, ${name}! Your form passed validation. This demo does not send messages to a server.`;
        formFeedback.classList.add("is-success");
        contactForm.reset();
    });
}
    