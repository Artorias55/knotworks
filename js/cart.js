/* =========================================
   KNOT WORKS — SHOPIFY CART
   接收 product.html 按钮发出的信号，放进 Shopify 购物袋，再去 Shopify 结账

   用法：
   1. 此文件位于 js/ 文件夹
   2. 在 product.html、works.html、index.html 的 </body> 前加一行：
      <script src="./js/cart.js"></script>
      （product.html 里要放在 products.js 和页面自己的 <script> 后面）
   3. 在 products.js 里给每件作品加 shopify: "Shopify 商品的 handle"
   网上只卖现成的那一件；点 request 会打开一封写好的定做邮件
   ========================================= */

(function () {

/* -----------------------------------------
   CONFIG — 只需要改这里
   ----------------------------------------- */

const CONFIG = {

    /* Shopify 店铺域名，例如 "knot-works.myshopify.com"（不是 knotworks.eu） */
    storeDomain: SHOPIFY_CONFIG.storeDomain,

    /* Headless 渠道里的 public access token */
    publicAccessToken: SHOPIFY_CONFIG.publicAccessToken,

    apiVersion: "2026-10",
    country: "NL",
    language: "EN",

    /* 定做不在网上下单：点 request 会打开一封写好的邮件 */
    requestEmail: "info@knotworks.eu",

    /* 自动在页眉右边加上 bag (0) */
    addBagLink: true,

    text: {
        bag: "bag",
        empty: "your bag is empty for now.",
        subtotal: "subtotal",
        note: "shipping and taxes are calculated at checkout.",
        checkout: "checkout",
        close: "close",
        remove: "remove",
        sold: "sold",
        soldMessage: "this piece has already found its person.",
        notFound: "this piece is not available online yet — please write to info@knotworks.eu.",
        requestOpened: "we opened an email to info@knotworks.eu. if nothing opened, write to us there.",
        notConnected: "the shop is not connected yet.",
        error: "something went wrong — please try again."
    }
};

const T = CONFIG.text;
const CONNECTED = Boolean(CONFIG.storeDomain && CONFIG.publicAccessToken);
const API_URL = `https://${CONFIG.storeDomain}/api/${CONFIG.apiVersion}/graphql.json`;
const CART_KEY = "knotworks_cart_" + CONFIG.storeDomain;


/* -----------------------------------------
   HELPERS
   ----------------------------------------- */

async function gql(query, variables = {}) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": CONFIG.publicAccessToken
        },
        body: JSON.stringify({
            query,
            variables: { country: CONFIG.country, language: CONFIG.language, ...variables }
        })
    });

    const json = await response.json();
    if (json.errors && !json.data) throw new Error(json.errors.map(e => e.message).join("; "));
    return json.data;
}

const CTX_VARS = "$country: CountryCode, $language: LanguageCode";
const CTX = "@inContext(country: $country, language: $language)";

function esc(text) {
    return String(text ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

function money(m) {
    if (!m) return "";
    const value = Number(m.amount);
    try {
        return new Intl.NumberFormat("en-IE", {
            style: "currency",
            currency: m.currencyCode,
            minimumFractionDigits: value % 1 === 0 ? 0 : 2
        }).format(value);
    } catch (e) {
        return `${value} ${m.currencyCode}`;
    }
}

function sized(url, width) {
    try { const u = new URL(url); u.searchParams.set("width", width); return u.toString(); }
    catch (e) { return url || ""; }
}

function storageGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function storageSet(key, value) {
    try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch (e) {}
}



/* -----------------------------------------
   作品编号 → Shopify 商品
   ----------------------------------------- */

function handleFor(id) {
    const list = typeof products !== "undefined" ? products : null;   // 来自 products.js
    return list && list[id] ? list[id].shopify : null;
}

const productCache = {};

async function loadShopifyProduct(handle) {
    if (!productCache[handle]) {
        productCache[handle] = gql(`
            query Product($handle: String!, ${CTX_VARS}) ${CTX} {
                product(handle: $handle) {
                    title
                    options { name }
                    variants(first: 250) {
                        nodes { id availableForSale price { amount currencyCode } selectedOptions { name value } }
                    }
                }
            }
        `, { handle }).then(data => data.product);
    }
    return productCache[handle];
}

/* 每件作品在 Shopify 里只有一个款式（现成的那一件） */
function pieceVariant(product) {
    return product?.variants.nodes[0] || null;
}


/* -----------------------------------------
   CART — 购物袋
   ----------------------------------------- */

const CART_FIELDS = `
    fragment CartFields on Cart {
        id checkoutUrl totalQuantity
        cost { subtotalAmount { amount currencyCode } }
        lines(first: 50) {
            nodes {
                id quantity
                cost { totalAmount { amount currencyCode } }
                merchandise {
                    ... on ProductVariant {
                        id title
                        image { url }
                        product { title featuredImage { url } }
                    }
                }
            }
        }
    }
`;

const Cart = {

    data: null,

    async load() {
        const id = storageGet(CART_KEY);
        if (!id || !CONNECTED) return this.render();

        try {
            const res = await gql(`
                query Cart($id: ID!, ${CTX_VARS}) ${CTX} { cart(id: $id) { ...CartFields } }
                ${CART_FIELDS}
            `, { id });
            this.data = res.cart;
            if (!this.data) storageSet(CART_KEY, null);   /* 已结账或过期 */
        } catch (e) {
            console.warn("[Knot Works] cart load failed", e);
        }
        this.render();
    },

    async mutate(name, query, variables) {
        const drawer = document.querySelector(".kw-drawer");
        drawer?.classList.add("kw-busy");

        try {
            const res = await gql(query + CART_FIELDS, variables);
            const result = res[name];
            if (result.cart) {
                this.data = result.cart;
                storageSet(CART_KEY, result.cart.id);
            }
            this.render();
            if (result.userErrors?.length) this.flash(result.userErrors[0].message);
        } catch (e) {
            console.error("[Knot Works] cart error", e);
            this.render();
            this.flash(e.message || T.error);
        }

        drawer?.classList.remove("kw-busy");
    },

    async add(variantId) {
        const lines = [{ merchandiseId: variantId, quantity: 1 }];

        if (this.data?.id) {
            await this.mutate("cartLinesAdd", `
                mutation Add($cartId: ID!, $lines: [CartLineInput!]!, ${CTX_VARS}) ${CTX} {
                    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } }
                }
            `, { cartId: this.data.id, lines });
        } else {
            await this.mutate("cartCreate", `
                mutation Create($lines: [CartLineInput!], ${CTX_VARS}) ${CTX} {
                    cartCreate(input: { lines: $lines, buyerIdentity: { countryCode: $country } }) {
                        cart { ...CartFields } userErrors { message }
                    }
                }
            `, { lines });
        }
    },

    async setQuantity(lineId, quantity) {
        if (quantity < 1) {
            return this.mutate("cartLinesRemove", `
                mutation Remove($cartId: ID!, $lineIds: [ID!]!, ${CTX_VARS}) ${CTX} {
                    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ...CartFields } userErrors { message } }
                }
            `, { cartId: this.data.id, lineIds: [lineId] });
        }

        return this.mutate("cartLinesUpdate", `
            mutation Update($cartId: ID!, $lines: [CartLineUpdateInput!]!, ${CTX_VARS}) ${CTX} {
                cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } userErrors { message } }
            }
        `, { cartId: this.data.id, lines: [{ id: lineId, quantity }] });
    },

    open() {
        const drawer = document.querySelector(".kw-drawer");
        if (!drawer || document.body.classList.contains("kw-cart-open")) return;
        this._previousFocus = document.activeElement;
        document.body.classList.add("kw-cart-open");
        drawer.inert = false;
        drawer.setAttribute("aria-hidden", "false");
        document.querySelectorAll("[data-cart-open]").forEach(el => el.setAttribute("aria-expanded", "true"));
        drawer.querySelector("button[data-kw-close]")?.focus({ preventScroll: true });
    },

    close() {
        if (!document.body.classList.contains("kw-cart-open")) return;
        const drawer = document.querySelector(".kw-drawer");
        document.body.classList.remove("kw-cart-open");
        document.querySelectorAll("[data-cart-open]").forEach(el => el.setAttribute("aria-expanded", "false"));
        const previous = this._previousFocus;
        if (previous?.isConnected && !drawer?.contains(previous) && previous !== document.body) {
            previous.focus({ preventScroll: true });
        } else {
            document.querySelector("[data-cart-open]")?.focus({ preventScroll: true });
        }
        if (drawer) {
            drawer.inert = true;
            drawer.setAttribute("aria-hidden", "true");
        }
        this._previousFocus = null;
    },

    flash(message) {
        const box = document.querySelector(".kw-message");
        if (!box) return;
        box.textContent = message;
        box.hidden = false;
        clearTimeout(this._flashTimer);
        this._flashTimer = setTimeout(() => { box.hidden = true; }, 6000);
    },

    render() {
        const count = this.data?.totalQuantity || 0;
        document.querySelectorAll("[data-cart-count]").forEach(el => { el.textContent = count; });

        const linesEl = document.querySelector(".kw-lines");
        const footEl = document.querySelector(".kw-foot");
        if (!linesEl) return;

        const lines = this.data?.lines.nodes || [];

        if (!lines.length) {
            linesEl.innerHTML = `<p class="kw-empty">${esc(T.empty)}</p>`;
            footEl.innerHTML = "";
            return;
        }

        linesEl.innerHTML = lines.map(line => {
            const v = line.merchandise;
            const image = v.image?.url || v.product.featuredImage?.url;
            const variant = v.title === "Default Title" ? "" : v.title;

            /* 每件只有一件，不显示数量加减，只能移除 */
            return `
                <div class="kw-line">
                    ${image ? `<img src="${esc(sized(image, 200))}" alt="">` : `<span class="kw-noimg"></span>`}
                    <div>
                        <div class="kw-line-title">${esc(v.product.title)}</div>
                        ${variant ? `<div class="kw-line-variant">${esc(variant)}</div>` : ""}
                        <div class="kw-line-variant">1 of 1</div>
                        <button type="button" class="kw-remove" data-kw-line="${esc(line.id)}" data-kw-qty="0">${esc(T.remove)}</button>
                    </div>
                    <div class="kw-line-price">${money(line.cost.totalAmount)}</div>
                </div>
            `;
        }).join("");

        footEl.innerHTML = `
            <div class="kw-subtotal"><span>${esc(T.subtotal)}</span><span>${money(this.data.cost.subtotalAmount)}</span></div>
            <p class="kw-note">${esc(T.note)}</p>
            <a class="kw-checkout" href="${esc(this.data.checkoutUrl)}">${esc(T.checkout)}</a>
        `;
    }
};


/* -----------------------------------------
   购物袋的样式和结构（插入页面）
   ----------------------------------------- */

const STYLE = `
.nav-right [data-cart-open] {
    position: relative;
    left: 40px;
    white-space: nowrap;
}

/* 手机端间距 */
@media (max-width: 768px) {
    .nav-right [data-cart-open] {
        left: 10px;
    }
}
    .kw-overlay { position: fixed; inset: 0; background: rgba(36,54,56,.25); opacity: 0; visibility: hidden; transition: opacity .3s, visibility .3s; z-index: 9000; }
    .kw-drawer { position: fixed; top: 0; right: 0; width: min(440px, 100%); height: 100%; display: flex; flex-direction: column;
        background: #f5f4ee; color: #243638; transform: translateX(100%); transition: transform .35s ease; z-index: 9001;
        font-family: "Gill Sans", "Gill Sans MT", "Helvetica Neue", Arial, sans-serif; font-size: clamp(14px, 1vw, 18px); line-height: 1.35; }
    .kw-cart-open .kw-overlay { opacity: 1; visibility: visible; }
    .kw-cart-open .kw-drawer { transform: translateX(0); }
    body.kw-cart-open { overflow: hidden; }
    .kw-drawer button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 0; }
    .kw-head { display: flex; justify-content: space-between; align-items: baseline; padding: 24px 24px 16px; font-style: italic; font-size: 1.4em; }
    .kw-head button { font-size: .7em; }
    .kw-message { margin: 0 24px 12px; padding: 10px 12px; border: 1px solid rgba(36,54,56,.25); font-style: italic; }
    .kw-lines { flex: 1; overflow-y: auto; padding: 0 24px; }
    .kw-line { display: grid; grid-template-columns: 76px 1fr auto; gap: 14px; padding: 16px 0; border-top: 1px solid rgba(36,54,56,.25); }
    .kw-line img, .kw-noimg { display: block; width: 76px; aspect-ratio: 4/5; object-fit: cover; background: #ebe9e1; }
    .kw-line-title { font-style: italic; }
    .kw-line-variant { opacity: .6; margin-top: 2px; }
    .kw-toast { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); max-width: calc(100% - 32px); padding: 10px 16px;
        background: #243638; color: #f5f4ee; font-family: "Gill Sans", "Gill Sans MT", "Helvetica Neue", Arial, sans-serif; font-style: italic;
        font-size: 14px; z-index: 9002; text-align: center; }
    .kw-remove { margin-top: 10px; opacity: .6; text-decoration: underline; text-underline-offset: 2px; font-size: .9em !important; }
    .kw-line-price { white-space: nowrap; }
    .kw-empty { padding: 40px 0; font-style: italic; opacity: .6; border-top: 1px solid rgba(36,54,56,.25); margin: 0; }
    .kw-foot { padding: 18px 24px 24px; border-top: 1px solid rgba(36,54,56,.25); }
    .kw-foot:empty { display: none; }
    .kw-subtotal { display: flex; justify-content: space-between; }
    .kw-note { opacity: .6; margin: 4px 0 0; font-size: .9em; }
    .kw-checkout { display: block; margin-top: 16px; padding: .9em 1em; background: #243638; color: #f5f4ee; text-align: center; font-style: italic; text-decoration: none; font-size: 1.1em; }
    .kw-checkout:hover { opacity: .85; }
    .kw-busy { pointer-events: none; }
    .kw-busy .kw-lines, .kw-busy .kw-foot { opacity: .5; }
    @media (prefers-reduced-motion: reduce) { .kw-overlay, .kw-drawer { transition: none; } }
`;

function mount() {
    document.head.insertAdjacentHTML("beforeend", `<style id="kw-cart-style">${STYLE}</style>`);

    document.body.insertAdjacentHTML("beforeend", `
        <div class="kw-overlay" data-kw-close></div>
        <aside id="kw-cart-dialog" class="kw-drawer" inert role="dialog" aria-modal="true" aria-label="Bag" aria-hidden="true">
            <div class="kw-head">
                <span>${esc(T.bag)}</span>
                <button type="button" data-kw-close>${esc(T.close)}</button>
            </div>
            <p class="kw-message" role="status" aria-live="polite" hidden></p>
            <div class="kw-lines"></div>
            <div class="kw-foot"></div>
        </aside>
    `);

    /* 页眉右边加 bag (0)，页面里已经有 [data-cart-open] 就不重复加 */
    const nav = document.querySelector(".nav-right");
    if (CONFIG.addBagLink && nav && !document.querySelector("[data-cart-open]")) {
        nav.insertAdjacentHTML("beforeend",
            `<a href="#" data-cart-open>${esc(T.bag)} (<span data-cart-count>0</span>)</a>`);
    }

    document.addEventListener("click", (event) => {
        if (event.target.closest("[data-cart-open]")) { event.preventDefault(); Cart.open(); }
        if (event.target.closest("[data-kw-close]")) Cart.close();

        const qty = event.target.closest("[data-kw-qty]");
        if (qty) Cart.setQuantity(qty.dataset.kwLine, Number(qty.dataset.kwQty));
    });

    document.querySelectorAll("[data-cart-open]").forEach(el => {
        el.setAttribute("aria-haspopup", "dialog");
        el.setAttribute("aria-controls", "kw-cart-dialog");
        el.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("keydown", (event) => {
        if (!document.body.classList.contains("kw-cart-open")) return;
        if (event.key === "Escape") {
            event.preventDefault();
            Cart.close();
        }
        if (event.key !== "Tab") return;
        const focusable = [...document.querySelectorAll(
            ".kw-drawer button:not(:disabled), .kw-drawer a[href], .kw-drawer input:not(:disabled)"
        )].filter(el => el.getClientRects().length > 0);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (!focusable.includes(active) || (event.shiftKey && active === first) || (!event.shiftKey && active === last)) {
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        }
    });
}


/* -----------------------------------------
   接收 product.html 按钮的信号
   detail = { id, name, price, color, size }
   ----------------------------------------- */

/* add to cart：把现成的那一件放进购物袋 */
async function addPiece(detail) {
    Cart.open();

    if (!CONNECTED) return Cart.flash(T.notConnected);

    const handle = handleFor(detail.id);
    if (!handle) {
        console.warn(`[Knot Works] products.js 里作品 ${detail.id} 还没有写 shopify: "handle"`);
        return Cart.flash(T.notFound);
    }

    try {
        const variant = pieceVariant(await loadShopifyProduct(handle));

        if (!variant) {
            console.warn(`[Knot Works] Shopify 里找不到商品 "${handle}"，或者它没有发布到 Headless 渠道`);
            return Cart.flash(T.notFound);
        }

        if (!variant.availableForSale) return Cart.flash(T.soldMessage);

        /* 已经在购物袋里了就不再加第二次 */
        const already = Cart.data?.lines.nodes.some(line => line.merchandise.id === variant.id);
        if (already) return;

        await Cart.add(variant.id);
    } catch (e) {
        console.error("[Knot Works]", e);
        Cart.flash(e.message || T.error);
    }
}

/* request：打开一封写好的邮件（作品、颜色、尺码），定做先沟通，不在网上下单 */
function requestByEmail(detail) {
    const subject = `Made to order request — ${detail.name || ""} (${detail.id || ""})`;
    const body = [
        "Hello Knot Works,",
        "",
        "I would like to ask about having this piece made for me:",
        "",
        `Piece: ${detail.name || ""} (${detail.id || ""})`,
        `Color: ${detail.color || ""}`,
        `Size: ${detail.size || ""}`,
        `Page: ${location.href}`,
        "",
        "My name:",
        "Where I live (country):",
        "Anything else:",
        ""
    ].join("\n");

    location.href = `mailto:${CONFIG.requestEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    /* 有些人的电脑没有设置邮件程序，留一句提示 */
    document.querySelector(".kw-toast")?.remove();
    document.body.insertAdjacentHTML("beforeend", `<div class="kw-toast" role="status">${esc(T.requestOpened)}</div>`);
    setTimeout(() => document.querySelector(".kw-toast")?.remove(), 7000);
}

document.addEventListener("knotworks:add-to-cart", (e) => addPiece(e.detail));
document.addEventListener("knotworks:request", (e) => requestByEmail(e.detail));


/* -----------------------------------------
   现成那件已经卖掉 → 按钮显示 sold
   ----------------------------------------- */

async function markSoldPiece() {
    if (!CONNECTED || typeof products === "undefined") return;

    const buyArea = document.getElementById("buy-options");
    if (!buyArea) return;

    const id = (new URLSearchParams(location.search).get("id") || "08").padStart(2, "0");
    const handle = handleFor(id);
    if (!handle) return;

    try {
        const variant = pieceVariant(await loadShopifyProduct(handle));

        if (variant && !variant.availableForSale) {
            buyArea.querySelectorAll("button").forEach(button => {
                button.disabled = true;
                button.textContent = T.sold;
                button.style.cursor = "default";
                button.style.opacity = "0.5";
            });
        }
    } catch (e) {
        console.warn("[Knot Works] could not check availability", e);
    }
}


/* -----------------------------------------
   START
   ----------------------------------------- */

function start() {
    mount();
    Cart.load();
    markSoldPiece();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();

/* 测试用：在浏览器控制台可以看到 */
window.KnotCart = { CONFIG, Cart };

})();
