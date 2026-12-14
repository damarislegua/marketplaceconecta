/**
 * MARKETPLACE CONECTA - LÓGICA COMPARTIDA Y MODULAR
 * Soporta index.html (Compra rápida), accesible.html (Compra accesible)
 * y vendedores.html (Espacio de vendedores), con persistencia segura en localStorage.
 */

(function () {
    "use strict";

    const STORAGE_KEY = "marketplace_conecta_state_v1";

    /* ==========================================================================
       1. CATÁLOGO BASE Y DATOS INICIALES SIMULADOS
       ========================================================================== */
    const DEFAULT_PRODUCTS = [
        {
            id: "prod-1",
            name: "Laptop Ultrabook Pro 14\"",
            category: "tecnologia",
            categoryLabel: "Tecnología",
            price: 3490,
            rating: 4.9,
            reviews: 142,
            stock: "En stock · Envío 24h",
            stockQty: 12,
            status: "Publicado",
            inStock: true,
            warranty: "24 meses oficial",
            deliveryHours: 24,
            specs: "Intel Core i7, 16GB RAM, 512GB SSD, 1.28 kg",
            plainDesc: "Computadora portátil ligera con pantalla nítida y encendido rápido, lista para usar apenas la sacas de la caja.",
            aiReason: "Alta velocidad de encendido y entrega mañana mismo para jornadas laborales exigentes.",
            iconType: "laptop"
        },
        {
            id: "prod-2",
            name: "Audífonos ANC Studio Pro",
            category: "audio",
            categoryLabel: "Audio",
            price: 680,
            rating: 4.8,
            reviews: 98,
            stock: "En stock · Envío 24h",
            stockQty: 4,
            status: "Publicado",
            inStock: true,
            warranty: "12 meses oficial",
            deliveryHours: 24,
            specs: "Cancelación activa de ruido, 35h batería, multipunto",
            plainDesc: "Audífonos cómodos y acolchados para escuchar llamadas y música con total claridad y sin ruidos molestos.",
            aiReason: "Ideales para videollamadas sin ruido ambiente y con disponibilidad inmediata.",
            iconType: "headphones"
        },
        {
            id: "prod-3",
            name: "Silla Ergonómica Executive Mesh",
            category: "oficina",
            categoryLabel: "Oficina",
            price: 890,
            rating: 4.7,
            reviews: 76,
            stock: "En stock · Envío 24h",
            stockQty: 9,
            status: "Publicado",
            inStock: true,
            warranty: "36 meses estructura",
            deliveryHours: 24,
            specs: "Soporte lumbar dinámico, reposabrazos 3D, malla transpirable",
            plainDesc: "Silla con respaldo fresco y soporte para cuidar la espalda durante varias horas sentado.",
            aiReason: "Mejor relación entre garantía extendida (3 años) y confort postural.",
            iconType: "chair"
        },
        {
            id: "prod-4",
            name: "Cafetera Espresso Express Barista",
            category: "hogar",
            categoryLabel: "Café y Hogar",
            price: 540,
            rating: 4.6,
            reviews: 64,
            stock: "Últimas 4 unidades",
            stockQty: 3,
            status: "Publicado",
            inStock: true,
            warranty: "12 meses tienda",
            deliveryHours: 24,
            specs: "Calentamiento rápido en 25 seg, 15 bares, vaporizador",
            plainDesc: "Cafetera con botones grandes y claros que prepara café caliente en menos de un minuto.",
            aiReason: "Prepara café en menos de 1 minuto antes de tus reuniones matutinas.",
            iconType: "coffee"
        },
        {
            id: "prod-5",
            name: "Monitor USB-C 27\" QHD Productivity",
            category: "tecnologia",
            categoryLabel: "Tecnología",
            price: 1290,
            rating: 4.8,
            reviews: 89,
            stock: "En stock · Envío 24h",
            stockQty: 7,
            status: "Publicado",
            inStock: true,
            warranty: "24 meses oficial",
            deliveryHours: 24,
            specs: "Resolución 2560x1440, carga USB-C 65W con un solo cable",
            plainDesc: "Pantalla amplia de 27 pulgadas para leer documentos y fotos con letras grandes sin cansar la vista.",
            aiReason: "Conecta y carga tu laptop con un solo cable, ahorrando tiempo de instalación.",
            iconType: "monitor"
        },
        {
            id: "prod-6",
            name: "Teclado Mecánico Silencioso Low-Profile",
            category: "oficina",
            categoryLabel: "Oficina",
            price: 320,
            rating: 4.5,
            reviews: 53,
            stock: "En stock · Envío 48h",
            stockQty: 15,
            status: "Publicado",
            inStock: true,
            warranty: "12 meses oficial",
            deliveryHours: 48,
            specs: "Inalámbrico multidispositivo, batería recargable USB-C",
            plainDesc: "Teclado suave y silencioso con letras bien marcadas, sin cables enredados en la mesa.",
            aiReason: "Escritura rápida y silenciosa con conexión simultánea hasta en 3 equipos.",
            iconType: "keyboard"
        }
    ];

    const DEFAULT_ORDERS = [
        {
            id: "MC-84920",
            buyer: "Elena Paredes (Lima)",
            date: "12 Dic 2026",
            itemsSummary: "1x Cafetera Espresso Express Barista",
            qty: 1,
            total: 555,
            status: "Pendiente de despacho",
            eta: "Hoy, 16:00 - 18:30",
            progress: 40
        }
    ];

    const DEFAULT_TICKETS = [
        {
            id: "TKT-101",
            buyer: "Carlos Mendoza",
            type: "Devolución",
            orderId: "MC-84920",
            message: "Solicito cambio por talla o modelo equivalente si no se ajusta a mi escritorio.",
            reply: "Pendiente de respuesta",
            resolved: false
        },
        {
            id: "TKT-102",
            buyer: "Sra. Rosa Huamán",
            type: "Consulta de uso",
            orderId: "MC-84920",
            message: "¿Incluye guía impresa con letras grandes para encenderlo?",
            reply: "Pendiente de respuesta",
            resolved: false
        }
    ];

    /* ==========================================================================
       2. ESTADO PERSISTENTE Y UTILIDADES DE SEGURIDAD
       ========================================================================== */
    function createDefaultState() {
        return {
            a11y: {
                fontScale: "normal",
                highContrast: false,
                readAloud: false
            },
            products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
            favorites: ["prod-2"],
            cart: [{ productId: "prod-2", qty: 1 }],
            shippingMethod: "express",
            deliveryAddress: "Av. Primavera 2390, Santiago de Surco",
            compareIds: ["prod-1", "prod-5", "prod-3"],
            dismissedAiIds: [],
            dismissedSellerAiIds: [],
            orders: JSON.parse(JSON.stringify(DEFAULT_ORDERS)),
            tickets: JSON.parse(JSON.stringify(DEFAULT_TICKETS)),
            returnRequests: [],
            lastOrderSignature: ""
        };
    }

    let appState = loadState();

    function loadState() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return createDefaultState();
            const parsed = JSON.parse(raw);
            const base = createDefaultState();
            const mergedProducts = Array.isArray(parsed.products) && parsed.products.length
                ? parsed.products.map((p) => ({
                    stockQty: typeof p.stockQty === "number" ? p.stockQty : 6,
                    status: p.status || "Publicado",
                    ...p
                }))
                : base.products;

            return {
                ...base,
                ...parsed,
                a11y: { ...base.a11y, ...(parsed.a11y || {}) },
                products: mergedProducts,
                favorites: Array.isArray(parsed.favorites) ? parsed.favorites : base.favorites,
                cart: Array.isArray(parsed.cart) ? parsed.cart : base.cart,
                compareIds: Array.isArray(parsed.compareIds) && parsed.compareIds.length === 3 ? parsed.compareIds : base.compareIds,
                dismissedAiIds: Array.isArray(parsed.dismissedAiIds) ? parsed.dismissedAiIds : [],
                dismissedSellerAiIds: Array.isArray(parsed.dismissedSellerAiIds) ? parsed.dismissedSellerAiIds : [],
                orders: Array.isArray(parsed.orders) ? parsed.orders : base.orders,
                tickets: Array.isArray(parsed.tickets) ? parsed.tickets : base.tickets,
                returnRequests: Array.isArray(parsed.returnRequests) ? parsed.returnRequests : []
            };
        } catch (error) {
            return createDefaultState();
        }
    }

    function saveState() {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
        } catch (error) {
            // Fallo silencioso seguro
        }
    }

    function escapeHTML(value) {
        if (value === null || value === undefined) return "";
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function formatCurrency(amount) {
        const num = Number(amount) || 0;
        return "S/ " + num.toLocaleString("es-PE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function getCategoryLabel(cat) {
        const map = {
            tecnologia: "Tecnología",
            oficina: "Oficina",
            audio: "Audio",
            hogar: "Café y Hogar"
        };
        return map[cat] || "General";
    }

    function speakText(text) {
        if (!text) return;
        if ("speechSynthesis" in window) {
            try {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.lang = "es-PE";
                utterance.rate = 0.95;
                window.speechSynthesis.speak(utterance);
            } catch (e) {
                // Fallback visual cubierto
            }
        }
    }

    function announceStatus(message, forceSpeak) {
        const liveBanner = document.getElementById("live-status");
        if (liveBanner) {
            liveBanner.textContent = "";
            window.setTimeout(() => {
                liveBanner.textContent = message;
            }, 30);
        }
        if (forceSpeak || appState.a11y.readAloud) {
            speakText(message);
        }
    }

    function getProductSvg(type, isLarge) {
        const cls = isLarge ? "guided-product-card__svg" : "product-card__svg";
        const svgs = {
            laptop: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><rect x="20" y="26" width="80" height="54" rx="6" fill="#17324D"/><rect x="26" y="32" width="68" height="42" rx="2" fill="#F7F9FC"/><rect x="10" y="82" width="100" height="8" rx="4" fill="#F4A62A"/></svg>`,
            headphones: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><path d="M26 64a34 34 0 0 1 68 0" fill="none" stroke="#17324D" stroke-width="8" stroke-linecap="round"/><rect x="18" y="58" width="16" height="32" rx="8" fill="#F4A62A"/><rect x="86" y="58" width="16" height="32" rx="8" fill="#F4A62A"/></svg>`,
            chair: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><rect x="36" y="20" width="48" height="46" rx="10" fill="#17324D"/><rect x="30" y="70" width="60" height="10" rx="5" fill="#F4A62A"/><line x1="60" y1="80" x2="60" y2="100" stroke="#17324D" stroke-width="6"/><line x1="36" y1="100" x2="84" y2="100" stroke="#17324D" stroke-width="6" stroke-linecap="round"/></svg>`,
            coffee: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><rect x="28" y="22" width="64" height="76" rx="8" fill="#17324D"/><rect x="40" y="34" width="40" height="20" rx="4" fill="#F4A62A"/><rect x="44" y="66" width="32" height="22" rx="4" fill="#F7F9FC"/></svg>`,
            monitor: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><rect x="16" y="22" width="88" height="58" rx="6" fill="#17324D"/><rect x="22" y="28" width="76" height="46" rx="2" fill="#F7F9FC"/><rect x="52" y="80" width="16" height="14" fill="#17324D"/><rect x="36" y="94" width="48" height="6" rx="3" fill="#F4A62A"/></svg>`,
            keyboard: `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><rect x="14" y="38" width="92" height="44" rx="6" fill="#17324D"/><rect x="22" y="46" width="12" height="10" rx="2" fill="#F7F9FC"/><rect x="38" y="46" width="12" height="10" rx="2" fill="#F7F9FC"/><rect x="54" y="46" width="12" height="10" rx="2" fill="#F7F9FC"/><rect x="70" y="46" width="28" height="10" rx="2" fill="#F4A62A"/><rect x="28" y="62" width="64" height="10" rx="2" fill="#F7F9FC"/></svg>`
        };
        return svgs[type] || svgs.laptop;
    }

    /* ==========================================================================
       3. ACCIONES DE CARRITO Y FAVORITOS COMPARTIDAS
       ========================================================================== */
    function toggleFavorite(prodId) {
        const idx = appState.favorites.indexOf(prodId);
        const prod = appState.products.find((p) => p.id === prodId);
        if (idx >= 0) {
            appState.favorites.splice(idx, 1);
            announceStatus(`${prod ? prod.name : "Producto"} quitado de favoritos.`);
        } else {
            appState.favorites.push(prodId);
            announceStatus(`${prod ? prod.name : "Producto"} guardado en favoritos.`);
        }
        saveState();
        updateProfileStats();
    }

    function addToCart(prodId, qtyToAdd) {
        const prod = appState.products.find((p) => p.id === prodId);
        if (!prod) return;
        const existing = appState.cart.find((item) => item.productId === prodId);
        if (existing) {
            existing.qty = Math.min(10, existing.qty + qtyToAdd);
        } else {
            appState.cart.push({ productId: prodId, qty: qtyToAdd });
        }
        appState.lastOrderSignature = "";
        saveState();
        announceStatus(`${prod.name} agregado a tu lista de compra.`);
    }

    function updateCartQty(prodId, delta) {
        const idx = appState.cart.findIndex((item) => item.productId === prodId);
        if (idx === -1) return;
        const nextQty = appState.cart[idx].qty + delta;
        if (nextQty <= 0) {
            appState.cart.splice(idx, 1);
        } else {
            appState.cart[idx].qty = Math.min(10, nextQty);
        }
        appState.lastOrderSignature = "";
        saveState();
    }

    function getShippingCost(subtotal) {
        if (subtotal <= 0) return 0;
        if (appState.shippingMethod === "express") return 15;
        if (appState.shippingMethod === "programado") return 8;
        return 0;
    }

    /* ==========================================================================
       4. MÓDULO GLOBAL DE ACCESIBILIDAD Y PERFIL
       ========================================================================== */
    const FONT_SCALES = ["normal", "large", "xlarge"];

    function applyAccessibilityPreferences() {
        const htmlEl = document.documentElement;
        htmlEl.setAttribute("data-font-scale", appState.a11y.fontScale);
        htmlEl.setAttribute("data-high-contrast", String(appState.a11y.highContrast));

        document.querySelectorAll("[data-font-size]").forEach((btn) => {
            const isMatch = btn.getAttribute("data-font-size") === appState.a11y.fontScale;
            btn.setAttribute("aria-pressed", String(isMatch));
        });

        const contrastBtn = document.getElementById("toggle-contrast");
        if (contrastBtn) contrastBtn.setAttribute("aria-pressed", String(appState.a11y.highContrast));

        const readAloudBtn = document.getElementById("toggle-read-aloud");
        if (readAloudBtn) readAloudBtn.setAttribute("aria-pressed", String(appState.a11y.readAloud));
    }

    function initGlobalHeader() {
        applyAccessibilityPreferences();

        document.querySelectorAll("[data-font-size]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const scale = btn.getAttribute("data-font-size");
                if (!scale) return;
                appState.a11y.fontScale = scale;
                saveState();
                applyAccessibilityPreferences();
                announceStatus("Tamaño de texto actualizado.");
            });
        });

        const btnDec = document.getElementById("btn-font-decrease");
        const btnInc = document.getElementById("btn-font-increase");

        if (btnDec) {
            btnDec.addEventListener("click", () => {
                const idx = FONT_SCALES.indexOf(appState.a11y.fontScale);
                appState.a11y.fontScale = FONT_SCALES[Math.max(0, idx - 1)];
                saveState();
                applyAccessibilityPreferences();
                announceStatus("Tamaño de letra reducido.");
            });
        }

        if (btnInc) {
            btnInc.addEventListener("click", () => {
                const idx = FONT_SCALES.indexOf(appState.a11y.fontScale);
                appState.a11y.fontScale = FONT_SCALES[Math.min(FONT_SCALES.length - 1, idx + 1)];
                saveState();
                applyAccessibilityPreferences();
                announceStatus("Tamaño de letra aumentado.");
            });
        }

        const contrastBtn = document.getElementById("toggle-contrast");
        if (contrastBtn) {
            contrastBtn.addEventListener("click", () => {
                appState.a11y.highContrast = !appState.a11y.highContrast;
                saveState();
                applyAccessibilityPreferences();
                announceStatus(appState.a11y.highContrast ? "Modo alto contraste activado." : "Modo alto contraste desactivado.");
            });
        }

        const readAloudBtn = document.getElementById("toggle-read-aloud");
        if (readAloudBtn) {
            readAloudBtn.addEventListener("click", () => {
                appState.a11y.readAloud = !appState.a11y.readAloud;
                saveState();
                applyAccessibilityPreferences();
                if (appState.a11y.readAloud) {
                    announceStatus("Lectura en voz alta activada.", true);
                } else {
                    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
                    announceStatus("Lectura en voz alta desactivada.", false);
                }
            });
        }

        document.querySelectorAll("[data-speak-target]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const selectors = (btn.getAttribute("data-speak-target") || "").split(",");
                const combined = selectors
                    .map((sel) => {
                        const el = document.querySelector(sel.trim());
                        return el ? el.textContent.trim() : "";
                    })
                    .filter(Boolean)
                    .join(". ");
                announceStatus("Leyendo sección en voz alta.", false);
                speakText(combined);
            });
        });

        const navProfileBtn = document.getElementById("nav-profile-btn");
        const profilePanel = document.getElementById("perfil-panel");
        if (navProfileBtn && profilePanel) {
            navProfileBtn.addEventListener("click", (e) => {
                e.preventDefault();
                const isOpen = navProfileBtn.getAttribute("aria-expanded") === "true";
                navProfileBtn.setAttribute("aria-expanded", String(!isOpen));
                profilePanel.hidden = isOpen;
                updateProfileStats();
            });
        }

        const btnResetReq = document.getElementById("btn-reset-request");
        const resetConfirmBox = document.getElementById("reset-confirm-box");
        const btnResetConfirm = document.getElementById("btn-reset-confirm");
        const btnResetCancel = document.getElementById("btn-reset-cancel");

        if (btnResetReq && resetConfirmBox) {
            btnResetReq.addEventListener("click", () => {
                resetConfirmBox.hidden = false;
                btnResetReq.hidden = true;
            });
        }

        if (btnResetCancel && resetConfirmBox && btnResetReq) {
            btnResetCancel.addEventListener("click", () => {
                resetConfirmBox.hidden = true;
                btnResetReq.hidden = false;
            });
        }

        if (btnResetConfirm) {
            btnResetConfirm.addEventListener("click", () => {
                appState = createDefaultState();
                saveState();
                applyAccessibilityPreferences();
                if (resetConfirmBox && btnResetReq) {
                    resetConfirmBox.hidden = true;
                    btnResetReq.hidden = false;
                }
                const page = document.body.getAttribute("data-page");
                if (page === "index") initQuickBuyPage(true);
                if (page === "accesible") initAccessibleBuyPage(true);
                if (page === "vendedores") initSellerPage(true);
                announceStatus("Se restablecieron todos los datos locales.");
            });
        }
    }

    function updateProfileStats() {
        const statsEl = document.getElementById("profile-stats");
        if (statsEl) {
            statsEl.textContent = `Favoritos: ${appState.favorites.length} | Pedidos: ${appState.orders.length}`;
        }
    }

    /* ==========================================================================
       5. MÓDULO PANTALLA 1: COMPRA RÁPIDA (index.html)
       ========================================================================== */
    function initQuickBuyPage(isReinit) {
        const searchForm = document.getElementById("search-filter-form");
        const searchInput = document.getElementById("search-input");
        const categorySelect = document.getElementById("filter-category");
        const priceInput = document.getElementById("filter-price");
        const ratingSelect = document.getElementById("filter-rating");
        const sortSelect = document.getElementById("sort-products");
        const favOnlyCheckbox = document.getElementById("filter-favorites-only");
        const validationMsg = document.getElementById("filter-validation-msg");
        const clearFiltersBtn = document.getElementById("clear-filters-btn");
        const toggleGlossaryBtn = document.getElementById("toggle-glossary");
        const glossaryBox = document.getElementById("glossary-box");

        if (!isReinit && toggleGlossaryBtn && glossaryBox) {
            toggleGlossaryBtn.addEventListener("click", () => {
                const expanded = toggleGlossaryBtn.getAttribute("aria-expanded") === "true";
                toggleGlossaryBtn.setAttribute("aria-expanded", String(!expanded));
                glossaryBox.hidden = expanded;
            });
        }

        function getFilteredProducts() {
            const query = (searchInput.value || "").trim().toLowerCase();
            const category = categorySelect.value;
            const rawMaxPrice = priceInput.value.trim();
            const minRating = parseFloat(ratingSelect.value) || 0;
            const favOnly = favOnlyCheckbox.checked;
            const sortBy = sortSelect.value;

            let maxPrice = Infinity;
            validationMsg.hidden = true;
            validationMsg.textContent = "";

            if (rawMaxPrice !== "") {
                const parsedPrice = Number(rawMaxPrice);
                if (Number.isNaN(parsedPrice) || parsedPrice < 20) {
                    validationMsg.textContent = "El presupuesto mínimo permitido es S/ 20. Se muestra todo el rango disponible.";
                    validationMsg.hidden = false;
                } else {
                    maxPrice = parsedPrice;
                }
            }

            let filtered = appState.products.filter((prod) => {
                if (prod.status === "Retirado") return false;
                const matchesQuery =
                    !query ||
                    prod.name.toLowerCase().includes(query) ||
                    prod.specs.toLowerCase().includes(query) ||
                    prod.categoryLabel.toLowerCase().includes(query);
                const matchesCat = category === "todas" || prod.category === category;
                const matchesPrice = prod.price <= maxPrice;
                const matchesRating = prod.rating >= minRating;
                const matchesFav = !favOnly || appState.favorites.includes(prod.id);
                return matchesQuery && matchesCat && matchesPrice && matchesRating && matchesFav;
            });

            if (sortBy === "precio-asc") filtered.sort((a, b) => a.price - b.price);
            else if (sortBy === "precio-desc") filtered.sort((a, b) => b.price - a.price);
            else if (sortBy === "rating-desc") filtered.sort((a, b) => b.rating - a.rating);

            return filtered;
        }

        function syncCategoryPills(selectedCat) {
            document.querySelectorAll("[data-category-btn]").forEach((pill) => {
                const isMatch = pill.getAttribute("data-category-btn") === selectedCat;
                pill.classList.toggle("is-active", isMatch);
                pill.setAttribute("aria-pressed", String(isMatch));
            });
        }

        function renderProducts() {
            const grid = document.getElementById("products-grid");
            const counter = document.getElementById("results-counter");
            if (!grid) return;

            const items = getFilteredProducts();
            syncCategoryPills(categorySelect.value);

            if (counter) {
                counter.textContent = `Mostrando ${items.length} ${items.length === 1 ? "producto" : "productos"} listos para compra rápida`;
            }

            if (items.length === 0) {
                grid.innerHTML = `<div class="empty-state"><p><strong>No encontramos productos con esos filtros.</strong></p></div>`;
                return;
            }

            grid.innerHTML = items
                .map((prod) => {
                    const isFav = appState.favorites.includes(prod.id);
                    return `
            <article class="product-card" aria-label="${escapeHTML(prod.name)}">
              <div class="product-card__visual">
                ${getProductSvg(prod.iconType, false)}
                <button type="button" class="product-card__fav-btn" data-action="toggle-fav" data-id="${escapeHTML(prod.id)}" aria-pressed="${isFav}">
                  ${isFav ? "★ Guardado" : "☆ Favorito"}
                </button>
              </div>
              <div class="product-card__body">
                <div class="product-card__meta-top">
                  <span class="product-card__category">${escapeHTML(prod.categoryLabel)}</span>
                  <span class="product-card__rating">★ ${Number(prod.rating || 4.7).toFixed(1)} (${prod.reviews || 25})</span>
                </div>
                <h3 class="product-card__title">${escapeHTML(prod.name)}</h3>
                <p class="product-card__specs">${escapeHTML(prod.specs)}</p>
                <div class="product-card__price-row">
                  <span class="product-card__price">${formatCurrency(prod.price)}</span>
                  <span class="badge badge--success">${prod.stockQty > 0 ? `${prod.stockQty} disp.` : "Agotado"}</span>
                </div>
                <div class="product-card__actions">
                  <button type="button" class="btn btn--primary" data-action="add-cart" data-id="${escapeHTML(prod.id)}" ${prod.stockQty <= 0 ? "disabled" : ""}>
                    Agregar al carrito
                  </button>
                  <button type="button" class="btn btn--ghost btn--sm" data-action="send-compare" data-id="${escapeHTML(prod.id)}">
                    Comparar
                  </button>
                </div>
              </div>
            </article>
          `;
                })
                .join("");
        }

        if (!isReinit) {
            searchForm.addEventListener("submit", (e) => {
                e.preventDefault();
                renderProducts();
                announceStatus("Resultados de búsqueda actualizados.");
            });
            [searchInput, priceInput].forEach((el) => el.addEventListener("input", renderProducts));
            [categorySelect, ratingSelect, sortSelect, favOnlyCheckbox].forEach((el) => el.addEventListener("change", renderProducts));

            document.querySelectorAll("[data-category-btn]").forEach((pill) => {
                pill.addEventListener("click", () => {
                    categorySelect.value = pill.getAttribute("data-category-btn") || "todas";
                    renderProducts();
                });
            });

            if (clearFiltersBtn) {
                clearFiltersBtn.addEventListener("click", () => {
                    searchInput.value = "";
                    categorySelect.value = "todas";
                    priceInput.value = "";
                    ratingSelect.value = "0";
                    sortSelect.value = "relevancia";
                    favOnlyCheckbox.checked = false;
                    renderProducts();
                });
            }

            document.getElementById("products-grid").addEventListener("click", (e) => {
                const btn = e.target.closest("[data-action]");
                if (!btn) return;
                const action = btn.getAttribute("data-action");
                const prodId = btn.getAttribute("data-id");
                if (action === "toggle-fav") { toggleFavorite(prodId); renderProducts(); }
                if (action === "add-cart") { addToCart(prodId, 1); renderCart(); }
                if (action === "send-compare") { sendProductToCompare(prodId); renderComparison(); }
            });
        }

        const slotSelects = [
            document.getElementById("compare-slot-1"),
            document.getElementById("compare-slot-2"),
            document.getElementById("compare-slot-3")
        ];
        const compareWarning = document.getElementById("compare-warning");

        function populateCompareSelects() {
            const activeProds = appState.products.filter((p) => p.status !== "Retirado");
            slotSelects.forEach((select, idx) => {
                if (!select) return;
                select.innerHTML = activeProds
                    .map((p) => `<option value="${escapeHTML(p.id)}" ${appState.compareIds[idx] === p.id ? "selected" : ""}>${escapeHTML(p.name)} (${formatCurrency(p.price)})</option>`)
                    .join("");
            });
        }

        function sendProductToCompare(prodId) {
            if (appState.compareIds.includes(prodId)) return;
            appState.compareIds = [prodId, appState.compareIds[0], appState.compareIds[1]];
            saveState();
            populateCompareSelects();
        }

        function renderComparison() {
            const tbody = document.getElementById("compare-tbody");
            if (!tbody) return;
            const activeProds = appState.products.filter((p) => p.status !== "Retirado");
            const selectedProducts = appState.compareIds.map(
                (id) => activeProds.find((p) => p.id === id) || activeProds[0] || appState.products[0]
            );

            if (compareWarning) {
                compareWarning.hidden = new Set(appState.compareIds).size === 3;
                compareWarning.textContent = "Aviso: Elige 3 alternativas distintas para aprovechar la comparación.";
            }

            selectedProducts.forEach((p, idx) => {
                const th = document.getElementById(`th-comp-${idx + 1}`);
                if (th && p) th.textContent = p.name;
            });

            const minPrice = Math.min(...selectedProducts.map((p) => p.price));
            const maxRating = Math.max(...selectedProducts.map((p) => p.rating || 4.7));
            const avgMarketPrice = activeProds.reduce((acc, item) => acc + item.price, 0) / Math.max(1, activeProds.length);

            tbody.innerHTML = `
        <tr><th scope="row">Precio (Ref: ${formatCurrency(avgMarketPrice)})</th>${selectedProducts.map((p) => `<td><strong>${formatCurrency(p.price)}</strong>${p.price === minPrice ? `<br><span class="compare-highlight">Menor inversión</span>` : ""}</td>`).join("")}</tr>
        <tr><th scope="row">Características</th>${selectedProducts.map((p) => `<td>${escapeHTML(p.specs)}</td>`).join("")}</tr>
        <tr><th scope="row">Garantía</th>${selectedProducts.map((p) => `<td>${escapeHTML(p.warranty || "12 meses oficial")}</td>`).join("")}</tr>
        <tr><th scope="row">Disponibilidad</th>${selectedProducts.map((p) => `<td>${p.stockQty} unidades</td>`).join("")}</tr>
        <tr><th scope="row">Valoración</th>${selectedProducts.map((p) => `<td>★ ${Number(p.rating || 4.7).toFixed(1)}${(p.rating || 4.7) === maxRating ? `<br><span class="compare-highlight">Mejor valorado</span>` : ""}</td>`).join("")}</tr>
        <tr><th scope="row">Acción rápida</th>${selectedProducts.map((p) => `<td><button type="button" class="btn btn--primary btn--sm" data-compare-add="${escapeHTML(p.id)}">Agregar al carrito</button></td>`).join("")}</tr>
      `;
        }

        if (!isReinit) {
            slotSelects.forEach((select, idx) => {
                if (!select) return;
                select.addEventListener("change", () => {
                    appState.compareIds[idx] = select.value;
                    saveState();
                    renderComparison();
                });
            });

            const btnResetCompare = document.getElementById("btn-reset-compare");
            if (btnResetCompare) {
                btnResetCompare.addEventListener("click", () => {
                    appState.compareIds = ["prod-1", "prod-5", "prod-3"];
                    saveState();
                    populateCompareSelects();
                    renderComparison();
                });
            }

            const compareTbody = document.getElementById("compare-tbody");
            if (compareTbody) {
                compareTbody.addEventListener("click", (e) => {
                    const btn = e.target.closest("[data-compare-add]");
                    if (btn) { addToCart(btn.getAttribute("data-compare-add"), 1); renderCart(); }
                });
            }
        }

        function renderAiRecommendations() {
            const container = document.getElementById("ai-cards-container");
            const restoreBtn = document.getElementById("btn-restore-ai");
            if (!container) return;
            if (restoreBtn) restoreBtn.hidden = appState.dismissedAiIds.length === 0;

            const candidates = appState.products
                .filter((p) => p.status === "Publicado" && !appState.dismissedAiIds.includes(p.id))
                .slice(0, 2);

            if (candidates.length === 0) {
                container.innerHTML = `<div class="empty-state"><p>Has descartado las sugerencias de IA actuales. Puedes restaurarlas cuando quieras.</p></div>`;
                return;
            }

            container.innerHTML = candidates
                .map((prod) => `
          <article class="ai-card">
            <div class="ai-card__header">
              <h3 class="ai-card__title">${escapeHTML(prod.name)}</h3>
              <span class="ai-card__price">${formatCurrency(prod.price)}</span>
            </div>
            <div class="ai-card__why-box">
              <strong>¿Por qué me lo recomienda?</strong>
              <span>${escapeHTML(prod.aiReason)}</span>
            </div>
            <div class="ai-card__actions">
              <button type="button" class="btn btn--primary btn--sm" data-ai-accept="${escapeHTML(prod.id)}">Aceptar y agregar</button>
              <button type="button" class="btn btn--ghost btn--sm" data-ai-dismiss="${escapeHTML(prod.id)}">Descartar</button>
            </div>
          </article>
        `)
                .join("");
        }

        if (!isReinit) {
            const aiContainer = document.getElementById("ai-cards-container");
            const restoreAiBtn = document.getElementById("btn-restore-ai");
            if (aiContainer) {
                aiContainer.addEventListener("click", (e) => {
                    const acceptBtn = e.target.closest("[data-ai-accept]");
                    const dismissBtn = e.target.closest("[data-ai-dismiss]");
                    if (acceptBtn) { addToCart(acceptBtn.getAttribute("data-ai-accept"), 1); renderCart(); }
                    if (dismissBtn) {
                        const id = dismissBtn.getAttribute("data-ai-dismiss");
                        if (!appState.dismissedAiIds.includes(id)) {
                            appState.dismissedAiIds.push(id);
                            saveState();
                            renderAiRecommendations();
                        }
                    }
                });
            }
            if (restoreAiBtn) {
                restoreAiBtn.addEventListener("click", () => {
                    appState.dismissedAiIds = [];
                    saveState();
                    renderAiRecommendations();
                });
            }
        }

        function renderCart() {
            const container = document.getElementById("cart-items-container");
            const countBadge = document.getElementById("cart-count-badge");
            const subtotalEl = document.getElementById("cart-subtotal");
            const shippingEl = document.getElementById("cart-shipping-cost");
            const totalEl = document.getElementById("cart-total");
            const confirmBtn = document.getElementById("btn-confirm-purchase");
            const shippingSelect = document.getElementById("shipping-method");
            if (!container) return;

            if (shippingSelect) shippingSelect.value = appState.shippingMethod;

            let totalUnits = 0;
            let subtotal = 0;

            if (appState.cart.length === 0) {
                container.innerHTML = `<p class="section-subtitle">Tu carrito está vacío.</p>`;
            } else {
                container.innerHTML = appState.cart
                    .map((item) => {
                        const prod = appState.products.find((p) => p.id === item.productId);
                        if (!prod) return "";
                        const lineTotal = prod.price * item.qty;
                        totalUnits += item.qty;
                        subtotal += lineTotal;
                        return `
              <div class="cart-item">
                <div class="cart-item__top">
                  <div><h3 class="cart-item__name">${escapeHTML(prod.name)}</h3><span class="cart-item__unit">Unitario: ${formatCurrency(prod.price)}</span></div>
                  <strong>${formatCurrency(lineTotal)}</strong>
                </div>
                <div class="cart-item__controls">
                  <div class="qty-stepper">
                    <button type="button" class="qty-stepper__btn" data-cart-dec="${escapeHTML(prod.id)}">−</button>
                    <span class="qty-stepper__val">${item.qty}</span>
                    <button type="button" class="qty-stepper__btn" data-cart-inc="${escapeHTML(prod.id)}">+</button>
                  </div>
                  <button type="button" class="btn btn--link btn--sm" data-cart-remove="${escapeHTML(prod.id)}">Quitar</button>
                </div>
              </div>
            `;
                    })
                    .join("");
            }

            const shippingCost = getShippingCost(subtotal);
            if (countBadge) countBadge.textContent = `${totalUnits} ${totalUnits === 1 ? "ítem" : "ítems"}`;
            if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
            if (shippingEl) shippingEl.textContent = shippingCost === 0 && subtotal > 0 ? "Gratis (S/ 0.00)" : formatCurrency(shippingCost);
            if (totalEl) totalEl.textContent = formatCurrency(subtotal + shippingCost);
            if (confirmBtn) confirmBtn.disabled = appState.cart.length === 0;
        }

        function renderOrders() {
            const list = document.getElementById("orders-list");
            const badge = document.getElementById("orders-count-badge");
            if (!list) return;
            if (badge) badge.textContent = `${appState.orders.length} ${appState.orders.length === 1 ? "activo" : "activos"}`;

            list.innerHTML = appState.orders
                .map((ord) => `
          <article class="order-card">
            <div class="order-card__top">
              <span class="order-card__id">Pedido #${escapeHTML(ord.id)}</span>
              <span class="badge badge--amber">${escapeHTML(ord.status)}</span>
            </div>
            <p class="order-card__items">${escapeHTML(ord.itemsSummary)}</p>
            <p class="order-card__eta">Entrega estimada: <strong>${escapeHTML(ord.eta)}</strong> · Total: ${formatCurrency(ord.total)}</p>
            <div class="progress-track"><div class="progress-track__fill" style="width: ${ord.progress}%"></div></div>
          </article>
        `)
                .join("");
        }

        if (!isReinit) {
            const cartContainer = document.getElementById("cart-items-container");
            const shippingSelect = document.getElementById("shipping-method");
            const checkoutForm = document.getElementById("checkout-form");
            const addressInput = document.getElementById("checkout-address");
            const purchaseFeedback = document.getElementById("purchase-feedback");
            const confirmBtn = document.getElementById("btn-confirm-purchase");

            if (cartContainer) {
                cartContainer.addEventListener("click", (e) => {
                    const dec = e.target.closest("[data-cart-dec]");
                    const inc = e.target.closest("[data-cart-inc]");
                    const rem = e.target.closest("[data-cart-remove]");
                    if (dec) { updateCartQty(dec.getAttribute("data-cart-dec"), -1); renderCart(); }
                    if (inc) { updateCartQty(inc.getAttribute("data-cart-inc"), 1); renderCart(); }
                    if (rem) { updateCartQty(rem.getAttribute("data-cart-remove"), -99); renderCart(); }
                });
            }

            if (shippingSelect) {
                shippingSelect.addEventListener("change", () => {
                    appState.shippingMethod = shippingSelect.value;
                    saveState();
                    renderCart();
                });
            }

            let isSubmitting = false;
            if (checkoutForm) {
                checkoutForm.addEventListener("submit", (e) => {
                    e.preventDefault();
                    if (isSubmitting || appState.cart.length === 0) return;
                    const address = (addressInput.value || "").trim();
                    if (address.length < 6) {
                        purchaseFeedback.hidden = false;
                        purchaseFeedback.textContent = "Ingresa una dirección válida de entrega.";
                        return;
                    }
                    const sig = JSON.stringify(appState.cart) + "|" + appState.shippingMethod + "|" + address;
                    if (appState.lastOrderSignature === sig) return;

                    isSubmitting = true;
                    confirmBtn.disabled = true;

                    const parts = [];
                    let subtotal = 0;
                    let totalQty = 0;
                    appState.cart.forEach((item) => {
                        const p = appState.products.find((prod) => prod.id === item.productId);
                        if (p) {
                            parts.push(`${item.qty}x ${p.name}`);
                            subtotal += p.price * item.qty;
                            totalQty += item.qty;
                            p.stockQty = Math.max(0, (p.stockQty || 0) - item.qty);
                        }
                    });

                    const totalPaid = subtotal + getShippingCost(subtotal);
                    const orderCode = "MC-" + Math.floor(10000 + Math.random() * 90000);
                    const etaLabel = appState.shippingMethod === "express" ? "Mañana antes de las 13:00" : appState.shippingMethod === "programado" ? "En 48 horas hábiles" : "Recojo en 2 horas";

                    appState.orders.unshift({
                        id: orderCode,
                        buyer: "Comprador Web (Lima)",
                        date: "Hoy",
                        itemsSummary: parts.join(", "),
                        qty: totalQty,
                        total: totalPaid,
                        status: "Pendiente de despacho",
                        eta: etaLabel,
                        progress: 25
                    });

                    appState.lastOrderSignature = sig;
                    appState.cart = [];
                    saveState();

                    renderProducts();
                    renderCart();
                    renderOrders();
                    updateProfileStats();

                    purchaseFeedback.hidden = false;
                    purchaseFeedback.textContent = `Compra realizada correctamente (Orden #${orderCode}). Entrega estimada: ${etaLabel}.`;
                    confirmBtn.disabled = false;
                    isSubmitting = false;
                    announceStatus(`Compra realizada correctamente. Orden ${orderCode}.`);
                });
            }
        }

        populateCompareSelects();
        renderProducts();
        renderComparison();
        renderAiRecommendations();
        renderCart();
        renderOrders();
        updateProfileStats();
    }

    /* ==========================================================================
       6. MÓDULO PANTALLA 2: COMPRA ACCESIBLE (accesible.html)
       ========================================================================== */
    function initAccessibleBuyPage(isReinit) {
        const searchForm = document.getElementById("guided-search-form");
        const searchInput = document.getElementById("guided-search-input");
        const categorySelect = document.getElementById("guided-category-filter");
        const btnVoiceSim = document.getElementById("btn-voice-sim");
        const btnGuidedClear = document.getElementById("btn-guided-clear");
        const voicePanel = document.getElementById("voice-confirm-panel");
        const voiceUnderstoodMsg = document.getElementById("voice-understood-msg");
        const btnVoiceConfirmSearch = document.getElementById("btn-voice-confirm-search");
        const btnVoiceEdit = document.getElementById("btn-voice-edit");

        const VOICE_SAMPLES = ["Cafetera para preparar café caliente", "Silla cómoda para la espalda", "Audífonos para escuchar llamadas claras"];
        let voiceIdx = 0;

        function renderGuidedProducts() {
            const grid = document.getElementById("guided-products-grid");
            const countEl = document.getElementById("guided-results-count");
            if (!grid) return;

            const rawQuery = (searchInput.value || "").trim().toLowerCase();
            const cat = categorySelect ? categorySelect.value : "todas";

            const filtered = appState.products.filter((prod) => {
                if (prod.status === "Retirado") return false;
                const matchCat = cat === "todas" || prod.category === cat;
                const matchQuery = !rawQuery || prod.name.toLowerCase().includes(rawQuery) || (prod.plainDesc || prod.specs || "").toLowerCase().includes(rawQuery);
                return matchCat && matchQuery;
            });

            if (countEl) countEl.textContent = `Mostrando ${filtered.length} ${filtered.length === 1 ? "producto disponible" : "productos disponibles"}`;

            if (filtered.length === 0) {
                grid.innerHTML = `<div class="empty-state"><p><strong>No encontramos productos con ese nombre.</strong></p></div>`;
                return;
            }

            grid.innerHTML = filtered
                .map((prod) => `
          <article class="guided-product-card">
            <div class="guided-product-card__photo">
              ${getProductSvg(prod.iconType, true)}
              <span class="badge badge--success">${prod.stockQty > 0 ? `${prod.stockQty} disponibles` : "Agotado"}</span>
            </div>
            <div class="guided-product-card__body">
              <span class="product-card__category">${escapeHTML(prod.categoryLabel)}</span>
              <h3 class="guided-product-card__title">${escapeHTML(prod.name)}</h3>
              <p class="guided-product-card__desc">${escapeHTML(prod.plainDesc || prod.specs)}</p>
              <div class="guided-product-card__price">${formatCurrency(prod.price)}</div>
              <div class="guided-product-card__actions">
                <button type="button" class="btn btn--primary btn--lg btn--full" data-guided-select="${escapeHTML(prod.id)}" ${prod.stockQty <= 0 ? "disabled" : ""}>
                  ✓ Elegir este producto y continuar
                </button>
                <button type="button" class="btn btn--ghost btn--lg btn--full" data-guided-speak="${escapeHTML(prod.id)}">
                  🔊 Escuchar descripción y precio
                </button>
              </div>
            </div>
          </article>
        `)
                .join("");
        }

        let currentStep = 1;
        function goToWizardStep(stepNumber) {
            currentStep = Math.min(4, Math.max(1, Number(stepNumber) || 1));
            for (let i = 1; i <= 4; i++) {
                const panel = document.getElementById(`wizard-step-${i}`);
                if (panel) panel.hidden = i !== currentStep;
                const indicator = document.querySelector(`[data-step-indicator="${i}"]`);
                if (indicator) indicator.classList.toggle("is-active", i === currentStep);
            }
            renderGuidedSummaryAndCart();
        }

        function populateWizardSelect() {
            const select = document.getElementById("wizard-product-select");
            if (!select) return;
            const activeProds = appState.products.filter((p) => p.status !== "Retirado");
            select.innerHTML = activeProds.map((p) => `<option value="${escapeHTML(p.id)}">${escapeHTML(p.name)} — ${formatCurrency(p.price)}</option>`).join("");
        }

        function renderGuidedSummaryAndCart() {
            const cartList = document.getElementById("guided-cart-list");
            const countEl = document.getElementById("guided-summary-count");
            const subEl = document.getElementById("guided-summary-subtotal");
            const shipEl = document.getElementById("guided-summary-shipping");
            const totalEl = document.getElementById("guided-summary-total");
            const addrSummaryEl = document.getElementById("guided-summary-address");
            const addrInput = document.getElementById("guided-address");
            const shipSelect = document.getElementById("guided-shipping");
            const confirmBtn = document.getElementById("btn-guided-confirm-order");

            if (shipSelect) shipSelect.value = appState.shippingMethod;
            if (addrInput && !addrInput.value) addrInput.value = appState.deliveryAddress;

            let totalUnits = 0;
            let subtotal = 0;

            if (cartList) {
                if (appState.cart.length === 0) {
                    cartList.innerHTML = `<p class="section-subtitle">Todavía no has elegido un producto.</p>`;
                } else {
                    cartList.innerHTML = appState.cart
                        .map((item) => {
                            const p = appState.products.find((prod) => prod.id === item.productId);
                            if (!p) return "";
                            const lineTotal = p.price * item.qty;
                            totalUnits += item.qty;
                            subtotal += lineTotal;
                            return `
                <div class="cart-item">
                  <div class="cart-item__top">
                    <div><h4 class="cart-item__name">${escapeHTML(p.name)}</h4><span class="cart-item__unit">Unitario: ${formatCurrency(p.price)}</span></div>
                    <strong>${formatCurrency(lineTotal)}</strong>
                  </div>
                  <div class="cart-item__controls">
                    <div class="qty-stepper">
                      <button type="button" class="qty-stepper__btn" data-gcart-dec="${escapeHTML(p.id)}">−</button>
                      <span class="qty-stepper__val">${item.qty}</span>
                      <button type="button" class="qty-stepper__btn" data-gcart-inc="${escapeHTML(p.id)}">+</button>
                    </div>
                    <button type="button" class="btn btn--ghost btn--sm" data-gcart-rem="${escapeHTML(p.id)}">Quitar producto</button>
                  </div>
                </div>
              `;
                        })
                        .join("");
                }
            } else {
                appState.cart.forEach((item) => {
                    const p = appState.products.find((prod) => prod.id === item.productId);
                    if (p) { totalUnits += item.qty; subtotal += p.price * item.qty; }
                });
            }

            const shipCost = getShippingCost(subtotal);
            if (countEl) countEl.textContent = `${totalUnits} ${totalUnits === 1 ? "producto" : "productos"}`;
            if (subEl) subEl.textContent = formatCurrency(subtotal);
            if (shipEl) shipEl.textContent = shipCost === 0 && subtotal > 0 ? "Gratis (S/ 0.00)" : formatCurrency(shipCost);
            if (totalEl) totalEl.textContent = formatCurrency(subtotal + shipCost);
            if (addrSummaryEl) addrSummaryEl.textContent = `Entrega en: ${(addrInput ? addrInput.value : appState.deliveryAddress) || "Pendiente"}`;
            if (confirmBtn) confirmBtn.disabled = appState.cart.length === 0;
        }

        function renderGuidedOrdersAndReturns() {
            const ordersList = document.getElementById("guided-orders-list");
            const returnSelect = document.getElementById("return-order-select");
            if (ordersList) {
                ordersList.innerHTML = appState.orders
                    .map((ord) => `
            <article class="order-card">
              <div class="order-card__top">
                <span class="order-card__id">Pedido #${escapeHTML(ord.id)}</span>
                <span class="badge badge--amber">${escapeHTML(ord.status)}</span>
              </div>
              <p class="order-card__items"><strong>Producto:</strong> ${escapeHTML(ord.itemsSummary)}</p>
              <p class="order-card__eta"><strong>Cuándo llega:</strong> ${escapeHTML(ord.eta)} · Pagado: ${formatCurrency(ord.total)}</p>
              <div class="progress-track"><div class="progress-track__fill" style="width: ${ord.progress}%"></div></div>
            </article>
          `)
                    .join("");
            }
            if (returnSelect) {
                returnSelect.innerHTML = appState.orders.map((ord) => `<option value="${escapeHTML(ord.id)}">Pedido #${escapeHTML(ord.id)} — ${escapeHTML(ord.itemsSummary)}</option>`).join("");
            }
        }

        if (!isReinit) {
            if (searchForm) searchForm.addEventListener("submit", (e) => { e.preventDefault(); if (voicePanel) voicePanel.hidden = true; renderGuidedProducts(); });
            if (categorySelect) categorySelect.addEventListener("change", renderGuidedProducts);
            if (btnGuidedClear) btnGuidedClear.addEventListener("click", () => { searchInput.value = ""; if (categorySelect) categorySelect.value = "todas"; if (voicePanel) voicePanel.hidden = true; renderGuidedProducts(); });

            if (btnVoiceSim && voicePanel && voiceUnderstoodMsg) {
                btnVoiceSim.addEventListener("click", () => {
                    const phrase = VOICE_SAMPLES[voiceIdx % VOICE_SAMPLES.length];
                    voiceIdx += 1;
                    searchInput.value = phrase;
                    voiceUnderstoodMsg.innerHTML = `Entendimos: <strong>"${escapeHTML(phrase)}"</strong>. Puedes corregirlo en el cuadro de arriba antes de buscar.`;
                    voicePanel.hidden = false;
                });
            }
            if (btnVoiceConfirmSearch) btnVoiceConfirmSearch.addEventListener("click", () => { voicePanel.hidden = true; renderGuidedProducts(); });
            if (btnVoiceEdit) btnVoiceEdit.addEventListener("click", () => { voicePanel.hidden = true; searchInput.focus(); });

            const guidedGrid = document.getElementById("guided-products-grid");
            if (guidedGrid) {
                guidedGrid.addEventListener("click", (e) => {
                    const selBtn = e.target.closest("[data-guided-select]");
                    const spkBtn = e.target.closest("[data-guided-speak]");
                    if (selBtn) {
                        const id = selBtn.getAttribute("data-guided-select");
                        addToCart(id, 1);
                        goToWizardStep(2);
                        document.getElementById("seccion-asistente-compra").scrollIntoView({ behavior: "smooth" });
                    }
                    if (spkBtn) {
                        const prod = appState.products.find((p) => p.id === spkBtn.getAttribute("data-guided-speak"));
                        if (prod) speakText(`${prod.name}. ${prod.plainDesc || prod.specs}. Precio: ${prod.price} soles.`);
                    }
                });
            }

            document.querySelectorAll("[data-wizard-goto]").forEach((btn) => btn.addEventListener("click", () => goToWizardStep(btn.getAttribute("data-wizard-goto"))));
            const btnWizardAdd = document.getElementById("btn-wizard-add-selected");
            if (btnWizardAdd) btnWizardAdd.addEventListener("click", () => { const s = document.getElementById("wizard-product-select"); if (s) { addToCart(s.value, 1); renderGuidedSummaryAndCart(); } });

            const guidedCartList = document.getElementById("guided-cart-list");
            if (guidedCartList) {
                guidedCartList.addEventListener("click", (e) => {
                    const dec = e.target.closest("[data-gcart-dec]");
                    const inc = e.target.closest("[data-gcart-inc]");
                    const rem = e.target.closest("[data-gcart-rem]");
                    if (dec) { updateCartQty(dec.getAttribute("data-gcart-dec"), -1); renderGuidedSummaryAndCart(); }
                    if (inc) { updateCartQty(inc.getAttribute("data-gcart-inc"), 1); renderGuidedSummaryAndCart(); }
                    if (rem) { updateCartQty(rem.getAttribute("data-gcart-rem"), -99); renderGuidedSummaryAndCart(); }
                });
            }

            const addrInput = document.getElementById("guided-address");
            const shipSelect = document.getElementById("guided-shipping");
            if (addrInput) addrInput.addEventListener("input", () => { appState.deliveryAddress = addrInput.value; saveState(); renderGuidedSummaryAndCart(); });
            if (shipSelect) shipSelect.addEventListener("change", () => { appState.shippingMethod = shipSelect.value; saveState(); renderGuidedSummaryAndCart(); });

            const btnConfirmOrder = document.getElementById("btn-guided-confirm-order");
            const feedbackEl = document.getElementById("guided-purchase-feedback");
            if (btnConfirmOrder && feedbackEl) {
                btnConfirmOrder.addEventListener("click", () => {
                    if (appState.cart.length === 0) return;
                    const addr = (addrInput.value || "").trim();
                    if (addr.length < 6) { goToWizardStep(3); addrInput.focus(); return; }

                    const parts = [];
                    let subtotal = 0;
                    let totalQty = 0;
                    appState.cart.forEach((item) => {
                        const p = appState.products.find((prod) => prod.id === item.productId);
                        if (p) { parts.push(`${item.qty}x ${p.name}`); subtotal += p.price * item.qty; totalQty += item.qty; p.stockQty = Math.max(0, (p.stockQty || 0) - item.qty); }
                    });

                    const total = subtotal + getShippingCost(subtotal);
                    const orderId = "MC-" + Math.floor(10000 + Math.random() * 90000);
                    appState.orders.unshift({ id: orderId, buyer: "Cliente Modo Guiado", date: "Hoy", itemsSummary: parts.join(", "), qty: totalQty, total, status: "Pendiente de despacho", eta: "Mañana en tu domicilio", progress: 30 });
                    appState.cart = [];
                    saveState();

                    renderGuidedProducts();
                    renderGuidedSummaryAndCart();
                    renderGuidedOrdersAndReturns();
                    updateProfileStats();

                    feedbackEl.hidden = false;
                    feedbackEl.textContent = `¡Listo! Tu pedido #${orderId} fue confirmado correctamente.`;
                    announceStatus(`Pedido ${orderId} confirmado correctamente.`);
                });
            }

            const AI_EXPLANATIONS = {
                envio: "El 'Costo de envío' es el valor por llevar el paquete a tu puerta. En tienda cercana es gratis (S/ 0.00).",
                contraentrega: "Con 'Pago contra entrega' pagas en efectivo o tarjeta recién cuando el repartidor llega a tu domicilio.",
                garantia: "La 'Garantía oficial' cubre reparaciones o cambios ante defectos de fábrica sin costo adicional.",
                seguridad: "Siempre ves el monto total antes de confirmar y cuentas con 15 días para devoluciones o cambios."
            };
            const aiText = document.getElementById("guided-ai-text");
            document.querySelectorAll("[data-ai-topic]").forEach((btn) => btn.addEventListener("click", () => { if (aiText) aiText.textContent = AI_EXPLANATIONS[btn.getAttribute("data-ai-topic")] || ""; }));
            const btnSpeakAi = document.getElementById("btn-speak-ai-answer");
            if (btnSpeakAi && aiText) btnSpeakAi.addEventListener("click", () => speakText(aiText.textContent));

            const returnForm = document.getElementById("guided-return-form");
            const returnFeedback = document.getElementById("return-feedback");
            if (returnForm && returnFeedback) {
                returnForm.addEventListener("submit", (e) => {
                    e.preventDefault();
                    const orderId = document.getElementById("return-order-select").value;
                    const reason = document.getElementById("return-reason-select").value;
                    appState.tickets.unshift({ id: "TKT-" + Math.floor(200 + Math.random() * 799), buyer: "Cliente Guiado", type: "Devolución", orderId, message: reason, reply: "Pendiente de respuesta", resolved: false });
                    saveState();
                    returnFeedback.hidden = false;
                    returnFeedback.textContent = `Solicitud registrada para el pedido #${orderId}.`;
                });
            }

            const btnCallback = document.getElementById("btn-request-callback");
            const callbackMsg = document.getElementById("callback-feedback");
            if (btnCallback && callbackMsg) {
                btnCallback.addEventListener("click", () => { callbackMsg.hidden = false; callbackMsg.textContent = "✓ Solicitud enviada. Te llamaremos en unos minutos."; });
            }
        }

        populateWizardSelect();
        renderGuidedProducts();
        goToWizardStep(1);
        renderGuidedOrdersAndReturns();
        updateProfileStats();
    }

    /* ==========================================================================
       7. MÓDULO PANTALLA 3: ESPACIO DE VENDEDORES (vendedores.html)
       ========================================================================== */
    function initSellerPage(isReinit) {
        const formPanel = document.getElementById("seller-product-form-panel");
        const openFormBtn = document.getElementById("btn-open-product-form");
        const closeFormBtn = document.getElementById("btn-cancel-product-form");
        const clearFormBtn = document.getElementById("btn-clear-product-form");
        const form = document.getElementById("seller-product-form");
        const formTitle = document.getElementById("seller-form-title");
        const editIdInput = document.getElementById("seller-edit-id");
        const nameInput = document.getElementById("seller-prod-name");
        const catSelect = document.getElementById("seller-prod-category");
        const priceInput = document.getElementById("seller-prod-price");
        const stockInput = document.getElementById("seller-prod-stock");
        const statusSelect = document.getElementById("seller-prod-status");
        const iconSelect = document.getElementById("seller-prod-icon");
        const descInput = document.getElementById("seller-prod-desc");
        const formError = document.getElementById("seller-form-error");
        const filterStatusSelect = document.getElementById("seller-filter-status");

        let modifiedAiStock = {};

        function setFormOpen(open, productToEdit) {
            if (!formPanel || !openFormBtn) return;
            formPanel.hidden = !open;
            openFormBtn.setAttribute("aria-expanded", String(open));
            formError.hidden = true;

            if (productToEdit) {
                formTitle.textContent = `Editar producto: ${productToEdit.name}`;
                editIdInput.value = productToEdit.id;
                nameInput.value = productToEdit.name;
                catSelect.value = productToEdit.category;
                priceInput.value = productToEdit.price;
                stockInput.value = productToEdit.stockQty;
                statusSelect.value = productToEdit.status || "Publicado";
                iconSelect.value = productToEdit.iconType || "laptop";
                descInput.value = productToEdit.specs || "";
            } else {
                formTitle.textContent = "Registrar nuevo producto";
                editIdInput.value = "";
                form.reset();
            }
        }

        function renderKPIs() {
            const salesTotal = appState.orders.reduce((acc, o) => acc + (Number(o.total) || 0), 0);
            const pendingOrders = appState.orders.filter((o) => !String(o.status).toLowerCase().includes("entregado")).length;
            const published = appState.products.filter((p) => p.status === "Publicado").length;
            const totalStock = appState.products
                .filter((p) => p.status !== "Retirado")
                .reduce((acc, p) => acc + (Number(p.stockQty) || 0), 0);

            const elSales = document.getElementById("kpi-sales-total");
            const elPending = document.getElementById("kpi-pending-orders");
            const elPublished = document.getElementById("kpi-published-count");
            const elStock = document.getElementById("kpi-stock-total");

            if (elSales) elSales.textContent = formatCurrency(salesTotal);
            if (elPending) elPending.textContent = String(pendingOrders);
            if (elPublished) elPublished.textContent = String(published);
            if (elStock) elStock.textContent = `${totalStock} u.`;
        }

        function renderSellerProducts() {
            const container = document.getElementById("seller-products-container");
            if (!container) return;
            const filterStatus = filterStatusSelect ? filterStatusSelect.value : "todos";

            const list = appState.products.filter((p) => filterStatus === "todos" || p.status === filterStatus);

            if (list.length === 0) {
                container.innerHTML = `<div class="empty-state"><p>No hay productos en este estado.</p></div>`;
                return;
            }

            container.innerHTML = `
        <table class="seller-table" aria-label="Listado de productos del vendedor">
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col">Categoría</th>
              <th scope="col">Precio</th>
              <th scope="col">Existencias</th>
              <th scope="col">Estado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            ${list.map((p) => `
              <tr>
                <td data-label="Producto">
                  <div class="seller-prod-thumb">
                    ${getProductSvg(p.iconType, false)}
                    <div>
                      <strong>${escapeHTML(p.name)}</strong><br>
                      <small class="section-subtitle">${escapeHTML(p.specs)}</small>
                    </div>
                  </div>
                </td>
                <td data-label="Categoría">${escapeHTML(getCategoryLabel(p.category))}</td>
                <td data-label="Precio"><strong>${formatCurrency(p.price)}</strong></td>
                <td data-label="Existencias">
                  <div class="seller-row-actions">
                    <input type="number" class="stock-inline-input" min="0" max="5000" value="${Number(p.stockQty || 0)}" data-stock-input="${escapeHTML(p.id)}" aria-label="Existencias de ${escapeHTML(p.name)}">
                    <button type="button" class="btn btn--ghost btn--sm" data-save-stock="${escapeHTML(p.id)}">Actualizar</button>
                  </div>
                </td>
                <td data-label="Estado">
                  <span class="badge ${p.status === "Publicado" ? "badge--success" : "badge--neutral"}">${escapeHTML(p.status || "Publicado")}</span>
                </td>
                <td data-label="Acciones">
                  <div class="seller-row-actions">
                    <button type="button" class="btn btn--secondary btn--sm" data-edit-prod="${escapeHTML(p.id)}">Editar</button>
                    <button type="button" class="btn btn--ghost btn--sm" data-retire-prod="${escapeHTML(p.id)}">${p.status === "Retirado" ? "Publicar" : "Retirar"}</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
        }

        function renderSellerAiAlerts() {
            const container = document.getElementById("seller-ai-list");
            const restoreBtn = document.getElementById("btn-seller-restore-ai");
            if (!container) return;

            if (restoreBtn) restoreBtn.hidden = appState.dismissedSellerAiIds.length === 0;

            const lowStockProducts = appState.products.filter(
                (p) => p.status !== "Retirado" && Number(p.stockQty || 0) <= 6 && !appState.dismissedSellerAiIds.includes(p.id)
            );

            if (lowStockProducts.length === 0) {
                container.innerHTML = `<div class="empty-state"><p>No hay alertas activas de reposición o ya fueron gestionadas.</p></div>`;
                return;
            }

            container.innerHTML = lowStockProducts.map((p) => {
                const suggestedQty = modifiedAiStock[p.id] || 15;
                return `
          <article class="ai-card">
            <div class="ai-card__header">
              <h3 class="ai-card__title">${escapeHTML(p.name)}</h3>
              <span class="badge badge--amber">${Number(p.stockQty || 0)} u. restantes</span>
            </div>
            <div class="ai-card__why-box">
              <strong>¿Por qué se sugiere reponer?</strong>
              <span>Quedan pocas unidades para cubrir la demanda semanal. Sugerencia: reponer a <strong>${suggestedQty} unidades</strong> en los próximos 2 días.</span>
            </div>
            <div class="ai-modify-box">
              <label for="ai-qty-${escapeHTML(p.id)}" class="form-label">Modificar reposición:</label>
              <input type="number" id="ai-qty-${escapeHTML(p.id)}" class="stock-inline-input" min="1" max="500" value="${suggestedQty}">
            </div>
            <div class="ai-card__actions">
              <button type="button" class="btn btn--primary btn--sm" data-ai-accept-restock="${escapeHTML(p.id)}">Aceptar reposición</button>
              <button type="button" class="btn btn--secondary btn--sm" data-ai-modify-restock="${escapeHTML(p.id)}">Aplicar cantidad editada</button>
              <button type="button" class="btn btn--ghost btn--sm" data-ai-dismiss-restock="${escapeHTML(p.id)}">Descartar</button>
            </div>
          </article>
        `;
            }).join("");
        }

        function renderSellerOrders() {
            const container = document.getElementById("seller-orders-container");
            if (!container) return;
            const statuses = ["Pendiente de despacho", "Preparando paquete", "Enviado con repartidor", "Entregado"];

            container.innerHTML = `
        <table class="seller-table" aria-label="Pedidos recibidos">
          <thead>
            <tr>
              <th scope="col">Orden</th>
              <th scope="col">Comprador</th>
              <th scope="col">Productos</th>
              <th scope="col">Total</th>
              <th scope="col">Estado de atención</th>
            </tr>
          </thead>
          <tbody>
            ${appState.orders.map((o) => `
              <tr>
                <td data-label="Orden"><strong>#${escapeHTML(o.id)}</strong></td>
                <td data-label="Comprador">${escapeHTML(o.buyer || "Cliente Web")}</td>
                <td data-label="Productos">${escapeHTML(o.itemsSummary)}</td>
                <td data-label="Total">${formatCurrency(o.total)}</td>
                <td data-label="Estado">
                  <select class="form-control" data-order-status="${escapeHTML(o.id)}" aria-label="Estado del pedido ${escapeHTML(o.id)}">
                    ${statuses.map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                  </select>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `;
        }

        function renderSalesChart() {
            const chart = document.getElementById("seller-sales-chart");
            if (!chart) return;

            const totalsByCat = { tecnologia: 0, oficina: 0, audio: 0, hogar: 0 };
            appState.products.forEach((p) => {
                if (p.status !== "Retirado") {
                    totalsByCat[p.category] = (totalsByCat[p.category] || 0) + p.price * Math.max(1, (15 - (p.stockQty || 0)));
                }
            });

            const maxVal = Math.max(1, ...Object.values(totalsByCat));
            chart.innerHTML = Object.keys(totalsByCat).map((cat) => {
                const val = totalsByCat[cat];
                const pct = Math.min(100, Math.round((val / maxVal) * 100));
                return `
          <div class="chart-row">
            <div class="chart-row__meta">
              <span>${escapeHTML(getCategoryLabel(cat))}</span>
              <span>${formatCurrency(val)}</span>
            </div>
            <div class="chart-row__track">
              <div class="chart-row__fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
            }).join("");
        }

        function renderTickets() {
            const container = document.getElementById("seller-tickets-list");
            if (!container) return;

            container.innerHTML = appState.tickets.map((t) => `
        <article class="ticket-card">
          <div class="ticket-card__top">
            <strong>${escapeHTML(t.id)} · ${escapeHTML(t.type)} (Pedido #${escapeHTML(t.orderId)})</strong>
            <span class="badge ${t.resolved ? "badge--success" : "badge--amber"}">${t.resolved ? "Resuelto" : "Pendiente"}</span>
          </div>
          <p class="order-card__items"><strong>${escapeHTML(t.buyer)}:</strong> ${escapeHTML(t.message)}</p>
          <p class="ticket-card__reply">Respuesta: ${escapeHTML(t.reply)}</p>
          ${!t.resolved ? `<button type="button" class="btn btn--secondary btn--sm" data-resolve-ticket="${escapeHTML(t.id)}">Marcar como resuelto y responder</button>` : ""}
        </article>
      `).join("");
        }

        if (!isReinit) {
            if (openFormBtn) openFormBtn.addEventListener("click", () => setFormOpen(formPanel.hidden, null));
            if (closeFormBtn) closeFormBtn.addEventListener("click", () => setFormOpen(false, null));
            if (clearFormBtn) clearFormBtn.addEventListener("click", () => { editIdInput.value = ""; form.reset(); });

            if (form) {
                form.addEventListener("submit", (e) => {
                    e.preventDefault();
                    const name = (nameInput.value || "").trim();
                    const price = Number(priceInput.value);
                    const stockQty = Number(stockInput.value);
                    const specs = (descInput.value || "").trim();

                    if (name.length < 3 || Number.isNaN(price) || price < 5 || Number.isNaN(stockQty) || stockQty < 0) {
                        formError.textContent = "Verifica el nombre (mínimo 3 caracteres), precio (mínimo S/ 5) y existencias (0 o más).";
                        formError.hidden = false;
                        return;
                    }

                    const editId = editIdInput.value;
                    if (editId) {
                        const target = appState.products.find((p) => p.id === editId);
                        if (target) {
                            target.name = name;
                            target.category = catSelect.value;
                            target.categoryLabel = getCategoryLabel(catSelect.value);
                            target.price = price;
                            target.stockQty = stockQty;
                            target.status = statusSelect.value;
                            target.iconType = iconSelect.value;
                            target.specs = specs || target.specs;
                            target.plainDesc = specs || target.plainDesc;
                            target.inStock = stockQty > 0;
                            announceStatus(`Producto "${name}" actualizado.`);
                        }
                    } else {
                        const newProd = {
                            id: "prod-" + Date.now(),
                            name,
                            category: catSelect.value,
                            categoryLabel: getCategoryLabel(catSelect.value),
                            price,
                            rating: 4.8,
                            reviews: 1,
                            stock: stockQty > 0 ? "En stock · Envío 24h" : "Agotado",
                            stockQty,
                            status: statusSelect.value,
                            inStock: stockQty > 0,
                            warranty: "12 meses tienda",
                            deliveryHours: 24,
                            specs: specs || "Producto verificado por comerciante",
                            plainDesc: specs || "Producto nuevo publicado en Marketplace Conecta.",
                            aiReason: "Producto nuevo añadido recientemente al catálogo.",
                            iconType: iconSelect.value
                        };
                        appState.products.unshift(newProd);
                        announceStatus(`Producto "${name}" registrado y publicado.`);
                    }

                    saveState();
                    setFormOpen(false, null);
                    renderKPIs();
                    renderSellerProducts();
                    renderSellerAiAlerts();
                    renderSalesChart();
                });
            }

            if (filterStatusSelect) filterStatusSelect.addEventListener("change", renderSellerProducts);

            const prodContainer = document.getElementById("seller-products-container");
            if (prodContainer) {
                prodContainer.addEventListener("click", (e) => {
                    const saveStockBtn = e.target.closest("[data-save-stock]");
                    const editBtn = e.target.closest("[data-edit-prod]");
                    const retireBtn = e.target.closest("[data-retire-prod]");

                    if (saveStockBtn) {
                        const id = saveStockBtn.getAttribute("data-save-stock");
                        const input = prodContainer.querySelector(`[data-stock-input="${id}"]`);
                        const prod = appState.products.find((p) => p.id === id);
                        if (prod && input) {
                            prod.stockQty = Math.max(0, Number(input.value) || 0);
                            prod.inStock = prod.stockQty > 0;
                            saveState();
                            renderKPIs();
                            renderSellerProducts();
                            renderSellerAiAlerts();
                            renderSalesChart();
                            announceStatus(`Existencias de ${prod.name} actualizadas a ${prod.stockQty} unidades.`);
                        }
                    }

                    if (editBtn) {
                        const prod = appState.products.find((p) => p.id === editBtn.getAttribute("data-edit-prod"));
                        if (prod) { setFormOpen(true, prod); formPanel.scrollIntoView({ behavior: "smooth" }); }
                    }

                    if (retireBtn) {
                        const prod = appState.products.find((p) => p.id === retireBtn.getAttribute("data-retire-prod"));
                        if (prod) {
                            prod.status = prod.status === "Retirado" ? "Publicado" : "Retirado";
                            saveState();
                            renderKPIs();
                            renderSellerProducts();
                            renderSellerAiAlerts();
                            renderSalesChart();
                            announceStatus(`${prod.name} cambió de estado a ${prod.status}.`);
                        }
                    }
                });
            }

            const aiContainer = document.getElementById("seller-ai-list");
            const restoreAiBtn = document.getElementById("btn-seller-restore-ai");
            if (aiContainer) {
                aiContainer.addEventListener("click", (e) => {
                    const acceptBtn = e.target.closest("[data-ai-accept-restock]");
                    const modBtn = e.target.closest("[data-ai-modify-restock]");
                    const disBtn = e.target.closest("[data-ai-dismiss-restock]");

                    if (acceptBtn) {
                        const id = acceptBtn.getAttribute("data-ai-accept-restock");
                        const prod = appState.products.find((p) => p.id === id);
                        const qty = modifiedAiStock[id] || 15;
                        if (prod) {
                            prod.stockQty = qty;
                            prod.inStock = true;
                            saveState();
                            renderKPIs();
                            renderSellerProducts();
                            renderSellerAiAlerts();
                            renderSalesChart();
                            announceStatus(`Reposición aceptada: ${prod.name} ahora tiene ${qty} unidades.`);
                        }
                    }

                    if (modBtn) {
                        const id = modBtn.getAttribute("data-ai-modify-restock");
                        const input = document.getElementById(`ai-qty-${id}`);
                        const customQty = Math.max(1, Number(input ? input.value : 15) || 15);
                        modifiedAiStock[id] = customQty;
                        const prod = appState.products.find((p) => p.id === id);
                        if (prod) {
                            prod.stockQty = customQty;
                            prod.inStock = true;
                            saveState();
                            renderKPIs();
                            renderSellerProducts();
                            renderSellerAiAlerts();
                            renderSalesChart();
                            announceStatus(`Cantidad editada aplicada: ${prod.name} actualizado a ${customQty} unidades.`);
                        }
                    }

                    if (disBtn) {
                        const id = disBtn.getAttribute("data-ai-dismiss-restock");
                        if (!appState.dismissedSellerAiIds.includes(id)) {
                            appState.dismissedSellerAiIds.push(id);
                            saveState();
                            renderSellerAiAlerts();
                        }
                    }
                });
            }

            if (restoreAiBtn) {
                restoreAiBtn.addEventListener("click", () => {
                    appState.dismissedSellerAiIds = [];
                    saveState();
                    renderSellerAiAlerts();
                });
            }

            const ordersContainer = document.getElementById("seller-orders-container");
            if (ordersContainer) {
                ordersContainer.addEventListener("change", (e) => {
                    const select = e.target.closest("[data-order-status]");
                    if (!select) return;
                    const ord = appState.orders.find((o) => o.id === select.getAttribute("data-order-status"));
                    if (ord) {
                        ord.status = select.value;
                        ord.progress = select.value === "Entregado" ? 100 : select.value.includes("Enviado") ? 75 : 50;
                        saveState();
                        renderKPIs();
                        announceStatus(`Pedido #${ord.id} actualizado a: ${ord.status}.`);
                    }
                });
            }

            const ticketsList = document.getElementById("seller-tickets-list");
            if (ticketsList) {
                ticketsList.addEventListener("click", (e) => {
                    const btn = e.target.closest("[data-resolve-ticket]");
                    if (!btn) return;
                    const tkt = appState.tickets.find((t) => t.id === btn.getAttribute("data-resolve-ticket"));
                    if (tkt) {
                        tkt.resolved = true;
                        tkt.reply = "Atendido por el vendedor: cambio y guía confirmados.";
                        saveState();
                        renderTickets();
                        announceStatus(`Solicitud ${tkt.id} marcada como resuelta.`);
                    }
                });
            }
        }

        renderKPIs();
        renderSellerProducts();
        renderSellerAiAlerts();
        renderSellerOrders();
        renderSalesChart();
        renderTickets();
        updateProfileStats();
    }

    /* ==========================================================================
       8. INICIALIZACIÓN POR PANTALLA
       ========================================================================== */
    document.addEventListener("DOMContentLoaded", () => {
        initGlobalHeader();
        const page = document.body.getAttribute("data-page");
        if (page === "index") initQuickBuyPage(false);
        else if (page === "accesible") initAccessibleBuyPage(false);
        else if (page === "vendedores") initSellerPage(false);
    });
})();