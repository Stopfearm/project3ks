/* =========================================================
   БЛИЗКО — интерактивность демонстрационного сайта
   ========================================================= */

const demoProducts = [
    {
        id: 1,
        mode: "used",
        title: "iPhone 12 128GB, отличное состояние",
        price: 28500,
        category: "Электроника",
        distance: "320 м",
        date: "Сегодня",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700&h=700&fit=crop",
        description: "Телефон в хорошем состоянии, всё работает. Можно проверить при встрече."
    },
    {
        id: 2,
        mode: "used",
        title: "Диван угловой, почти новый",
        price: 12000,
        category: "Мебель",
        distance: "1,2 км",
        date: "Вчера",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&h=700&fit=crop",
        description: "Аккуратный диван, без заметных повреждений. Самовывоз."
    },
    {
        id: 3,
        mode: "used",
        title: "Кроссовки Nike Air Max, размер 43",
        price: 4200,
        category: "Одежда",
        distance: "450 м",
        date: "2 часа назад",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27aa?w=700&h=700&fit=crop",
        description: "Удобные кроссовки. Состояние хорошее, можно посмотреть при встрече."
    },
    {
        id: 4,
        mode: "used",
        title: "MacBook Air 2019, 8/256 ГБ",
        price: 35000,
        category: "Электроника",
        distance: "800 м",
        date: "Сегодня",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700&h=700&fit=crop",
        description: "Ноутбук для работы и учёбы. Готов к проверке."
    },
    {
        id: 5,
        mode: "used",
        title: "Письменный стол белый",
        price: 3500,
        category: "Мебель",
        distance: "1,5 км",
        date: "Вчера",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&h=700&fit=crop",
        description: "Компактный стол в хорошем состоянии."
    },
    {
        id: 6,
        mode: "used",
        title: "Беспроводные наушники Sony",
        price: 2800,
        category: "Электроника",
        distance: "600 м",
        date: "3 часа назад",
        seller: "Частное лицо",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&h=700&fit=crop",
        description: "Работают исправно, можно проверить при встрече."
    },
    {
        id: 7,
        mode: "market",
        title: "Солнцезащитные очки UV400",
        price: 1890,
        category: "Аксессуары",
        distance: "Доставка",
        date: "Сегодня",
        seller: "OpticStore · ★ 4.9",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=700&h=700&fit=crop",
        description: "Очки с защитой UV400. Доставка доступна."
    },
    {
        id: 8,
        mode: "market",
        title: "Камера моментальной печати",
        price: 24900,
        category: "Электроника",
        distance: "Доставка",
        date: "Сегодня",
        seller: "PhotoLab · ★ 4.8",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=700&h=700&fit=crop",
        description: "Камера моментальной печати. Гарантия магазина."
    },
    {
        id: 9,
        mode: "market",
        title: "Кожаная сумка через плечо",
        price: 3450,
        category: "Одежда",
        distance: "Доставка",
        date: "Сегодня",
        seller: "BagStyle · ★ 4.7",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700&h=700&fit=crop",
        description: "Повседневная сумка. Доступно несколько цветов."
    },
    {
        id: 10,
        mode: "market",
        title: "Портативная Bluetooth-колонка",
        price: 5990,
        category: "Электроника",
        distance: "Доставка",
        date: "Сегодня",
        seller: "SoundMax · ★ 4.9",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e1a?w=700&h=700&fit=crop",
        description: "Портативная колонка с беспроводным подключением."
    },
    {
        id: 11,
        mode: "market",
        title: "Парфюм унисекс, 50 мл",
        price: 4200,
        category: "Красота",
        distance: "Доставка",
        date: "Сегодня",
        seller: "AromaShop · ★ 4.6",
        image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=700&h=700&fit=crop",
        description: "Аромат на каждый день от магазина."
    },
    {
        id: 12,
        mode: "market",
        title: "Кроссовки Nike Dunk Low",
        price: 8700,
        category: "Одежда",
        distance: "Доставка",
        date: "Сегодня",
        seller: "SneakerHub · ★ 4.8",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=700&h=700&fit=crop",
        description: "Новая пара в коробке."
    }
];

const categories = {
    used: ["Все", "Электроника", "Одежда", "Мебель", "Детское", "Спорт", "Авто"],
    market: ["Все", "Электроника", "Одежда", "Красота", "Дом", "Спорт", "Аксессуары"]
};

let products = [...demoProducts];
let currentMode = "used";
let currentCategory = "Все";
let favorites = new Set();
let minPrice = 0;
let maxPrice = Infinity;
let localOnly = false;
let selectedProduct = null;

const element = (id) => document.getElementById(id);

function formatPrice(price) {
    return new Intl.NumberFormat("ru-RU").format(price) + " ₽";
}

function escapeHTML(value = "") {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function showToast(message) {
    const toast = element("toast");
    toast.textContent = message;
    toast.classList.remove("hidden");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 2500);
}

function renderCategories() {
    element("categoryRow").innerHTML = categories[currentMode]
        .map((category) => `
            <button class="category-chip ${category === currentCategory ? "active" : ""}"
                    data-category="${category}">
                ${category}
            </button>
        `)
        .join("");

    element("newCategory").innerHTML = categories[currentMode]
        .filter((category) => category !== "Все")
        .map((category) => `<option value="${category}">${category}</option>`)
        .join("");
}

function getVisibleProducts() {
    const query = element("searchInput").value.trim().toLowerCase();

    let result = products.filter((product) => {
        const matchesMode = product.mode === currentMode;
        const matchesCategory = currentCategory === "Все" || product.category === currentCategory;
        const matchesQuery = !query || (
            product.title + " " + product.category + " " + product.seller
        ).toLowerCase().includes(query);

        const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
        const matchesLocation = !localOnly || product.mode === "used";

        return matchesMode && matchesCategory && matchesQuery && matchesPrice && matchesLocation;
    });

    const sortMode = element("sortSelect").value;

    if (sortMode === "cheap") {
        result.sort((a, b) => a.price - b.price);
    } else if (sortMode === "expensive") {
        result.sort((a, b) => b.price - a.price);
    } else if (sortMode === "newest") {
        result.sort((a, b) => b.id - a.id);
    }

    return result;
}

function renderProducts() {
    renderCategories();

    const visibleProducts = getVisibleProducts();
    const isUsed = currentMode === "used";

    element("feedTitle").textContent = isUsed
        ? "Находки рядом с вами"
        : "Рекомендации магазинов";

    element("feedDescription").textContent = isUsed
        ? "Интересные объявления от людей поблизости"
        : "Новые товары от магазинов и профессиональных продавцов";

    element("locationText").textContent = isUsed ? "Рядом с вами" : "Доступна доставка";
    element("resultsCount").textContent = `${visibleProducts.length} предложений`;

    element("productGrid").innerHTML = visibleProducts.map((product) => {
        const isFavorite = favorites.has(product.id);
        const badge = isUsed ? product.distance : "МАГАЗИН";

        return `
            <article class="product-card" data-product="${product.id}">
                <div class="product-photo">
                    <img src="${product.image}" alt="${escapeHTML(product.title)}" loading="lazy">
                    <span class="product-badge">${badge}</span>
                    <button class="favorite-button ${isFavorite ? "saved" : ""}"
                            data-favorite="${product.id}" aria-label="Добавить в избранное">
                        ${isFavorite ? "♥" : "♡"}
                    </button>
                </div>
                <div class="product-info">
                    <div class="product-price">${formatPrice(product.price)}</div>
                    <div class="product-name">${escapeHTML(product.title)}</div>
                    <div class="product-meta">
                        <span class="seller-name">${escapeHTML(product.seller)}</span>
                        <span>${product.date}</span>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    const isEmpty = visibleProducts.length === 0;
    element("emptyState").classList.toggle("hidden", !isEmpty);
    element("productGrid").classList.toggle("hidden", isEmpty);
}

function setMode(mode) {
    currentMode = mode;
    currentCategory = "Все";

    document.querySelectorAll(".market-tab").forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.mode === mode);
    });

    renderProducts();
}

function openModal(id) {
    element(id).classList.remove("hidden");
}

function closeModals() {
    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
        modal.classList.add("hidden");
    });
}

function openCreateModal() {
    element("createForm").elements.mode.value = currentMode;
    renderCategories();
    openModal("createModal");
}

function openProductDetails(productId) {
    selectedProduct = products.find((product) => product.id === productId);

    if (!selectedProduct) {
        return;
    }

    element("detailImage").src = selectedProduct.image;
    element("detailImage").alt = selectedProduct.title;
    element("detailTitle").textContent = selectedProduct.title;
    element("detailPrice").textContent = formatPrice(selectedProduct.price);
    element("detailType").textContent = selectedProduct.mode === "used"
        ? "ЧАСТНОЕ ОБЪЯВЛЕНИЕ"
        : "ТОВАР МАГАЗИНА";
    element("detailDescription").textContent = selectedProduct.description || "Продавец пока не добавил описание.";
    element("detailSeller").textContent = selectedProduct.seller;

    openModal("detailModal");
}

/* Переключение между рынком б/у и маркетплейсом */

document.querySelectorAll(".market-tab").forEach((tab) => {
    tab.addEventListener("click", () => setMode(tab.dataset.mode));
});

/* Категории */

element("categoryRow").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");

    if (!button) {
        return;
    }

    currentCategory = button.dataset.category;
    renderProducts();
});

/* Поиск и сортировка */

element("searchInput").addEventListener("input", renderProducts);
element("sortSelect").addEventListener("change", renderProducts);

/* Карточки товаров и избранное */

element("productGrid").addEventListener("click", (event) => {
    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        const productId = Number(favoriteButton.dataset.favorite);

        if (favorites.has(productId)) {
            favorites.delete(productId);
            showToast("Товар удалён из избранного");
        } else {
            favorites.add(productId);
            showToast("Товар добавлен в избранное");
        }

        renderProducts();
        return;
    }

    const card = event.target.closest("[data-product]");

    if (card) {
        openProductDetails(Number(card.dataset.product));
    }
});

/* Создание объявления */

["openCreateTop", "heroCreate", "aiCreate", "openCreateMobile"].forEach((id) => {
    element(id).addEventListener("click", openCreateModal);
});

element("createForm").addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = Object.fromEntries(new FormData(event.target));
    const newProduct = {
        id: Date.now(),
        mode: formData.mode,
        title: formData.title,
        price: Number(formData.price),
        category: formData.category,
        distance: formData.city || "Ваш город",
        date: "Только что",
        seller: "Ваше объявление",
        image: formData.image || "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=700&h=700&fit=crop",
        description: formData.description
    };

    products.unshift(newProduct);
    closeModals();
    element("searchInput").value = "";
    setMode(newProduct.mode);
    currentCategory = newProduct.category;
    renderProducts();

    event.target.reset();
    showToast("Объявление добавлено в демонстрационную ленту");
});

/* Фильтры */

element("openFilters").addEventListener("click", () => openModal("filterModal"));

element("applyFilters").addEventListener("click", () => {
    const minValue = Number(element("minPrice").value || 0);
    const maxValue = Number(element("maxPrice").value || 0);

    minPrice = minValue;
    maxPrice = maxValue > 0 ? maxValue : Infinity;
    localOnly = element("localOnly").checked;

    closeModals();
    renderProducts();
});

element("resetFilters").addEventListener("click", () => {
    minPrice = 0;
    maxPrice = Infinity;
    localOnly = false;

    element("minPrice").value = "";
    element("maxPrice").value = "";
    element("localOnly").checked = false;

    renderProducts();
    closeModals();
});

element("clearSearch").addEventListener("click", () => {
    element("searchInput").value = "";
    currentCategory = "Все";
    minPrice = 0;
    maxPrice = Infinity;
    localOnly = false;
    renderProducts();
});

/* Открытие и закрытие окон */

document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", closeModals);
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) {
            closeModals();
        }
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModals();
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        element("searchInput").focus();
    }
});

/* Остальные демонстрационные действия */

element("heroBrowse").addEventListener("click", () => {
    element("catalog").scrollIntoView({ behavior: "smooth" });
});

element("contactSeller").addEventListener("click", () => {
    showToast("Чат появится после подключения серверной части.");
});

element("favoritesHeader").addEventListener("click", () => {
    showToast(`В избранном товаров: ${favorites.size}`);
});

element("profileButton").addEventListener("click", () => {
    showToast("Регистрация и личный кабинет будут подключены отдельно.");
});

document.querySelectorAll("[data-nav]").forEach((button) => {
    button.addEventListener("click", () => {
        const destination = button.dataset.nav;

        if (destination === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (destination === "favorites") {
            showToast(`В избранном товаров: ${favorites.size}`);
        } else if (destination === "messages") {
            showToast("Сообщения появятся после подключения чата.");
        } else if (destination === "profile") {
            showToast("Личный кабинет будет доступен после регистрации.");
        }
    });
});

/* Первый вывод каталога */

renderProducts();
