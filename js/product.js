/* =========================
           ASSET FOLDER
        ========================= */

        const assetFolder = "./knotworks/";


        /* =========================
           GET PRODUCT ID
        ========================= */

        const params = new URLSearchParams(
            window.location.search
        );

        const productId = (
            params.get("id") || "08"
        ).padStart(2, "0");

        const product =

            typeof products !== "undefined" &&

            Object.prototype.hasOwnProperty.call(
                products,
                productId
            )

            ? products[productId]

            : null;


        /* =========================
           CREATE ELEMENT
        ========================= */

        function createElement(tag, className, content) {

            const element = document.createElement(tag);

            if (className) {
                element.className = className;
            }

            if (content !== undefined) {
                element.textContent = content;
            }

            return element;

        }


        /* =========================
           DESKTOP IMAGE DRAG
        ========================= */

        function enableGalleryDrag(gallery) {

            let isDragging = false;

            let startX = 0;

            let startScrollLeft = 0;

            let activePointerId = null;


            /* 鼠标按下 */

            gallery.addEventListener(
                "pointerdown",
                event => {

                    /* 手机端使用浏览器原生滑动 */

                    if (event.pointerType !== "mouse") {
                        return;
                    }

                    if (event.button !== 0) {
                        return;
                    }

                    if (
                        gallery.scrollWidth <=
                        gallery.clientWidth
                    ) {
                        return;
                    }

                    event.preventDefault();

                    isDragging = true;

                    activePointerId = event.pointerId;

                    startX = event.clientX;

                    startScrollLeft = gallery.scrollLeft;

                    gallery.classList.add("is-dragging");

                    gallery.setPointerCapture(
                        event.pointerId
                    );

                }
            );


            /* 鼠标拖动 */

            gallery.addEventListener(
                "pointermove",
                event => {

                    if (!isDragging) {
                        return;
                    }

                    if (
                        event.pointerId !== activePointerId
                    ) {
                        return;
                    }

                    event.preventDefault();

                    const distance =
                        event.clientX - startX;

                    gallery.scrollLeft =

                        startScrollLeft - distance;

                }
            );


            /* 结束拖动 */

            function stopDragging() {

                if (!isDragging) {
                    return;
                }

                isDragging = false;

                gallery.classList.remove("is-dragging");

                if (
                    activePointerId !== null &&

                    gallery.hasPointerCapture(
                        activePointerId
                    )
                ) {

                    gallery.releasePointerCapture(
                        activePointerId
                    );

                }

                activePointerId = null;

            }

            gallery.addEventListener(
                "pointerup",
                stopDragging
            );

            gallery.addEventListener(
                "pointercancel",
                stopDragging
            );

            gallery.addEventListener(
                "lostpointercapture",
                stopDragging
            );


            /* 防止图片被拖到浏览器外面 */

            gallery.addEventListener(
                "dragstart",
                event => event.preventDefault()
            );


            /* 支持键盘左右方向键 */

            gallery.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key !== "ArrowLeft" &&
                        event.key !== "ArrowRight"
                    ) {
                        return;
                    }

                    event.preventDefault();

                    const firstImage =
                        gallery.querySelector("img");

                    if (!firstImage) {
                        return;
                    }

                    const distance =
                        firstImage.offsetWidth;

                    gallery.scrollBy({

                        left: event.key === "ArrowRight"

                            ? distance

                            : -distance,

                        behavior: "smooth"

                    });

                }
            );

        }


        /* =========================
           CREATE COLOR CARD
        ========================= */

        function createOptionCard(
            option,
            isRequest
        ) {

            const card = createElement(
                "div",
                "option-card"
            );

            card.style.backgroundColor =

                option.background || "#e8dfd0";

            card.style.color =

                option.foreground || "#111111";


            const sizeRow = createElement(
                "div",
                "size-row"
            );

            let selectedSize = null;


            /* REQUEST SIZE SELECTION */

            if (isRequest) {

                const sizes = (option.sizes || []).filter(size => size !== "XS");

                sizes.forEach(size => {

                    const sizeButton = createElement(

                        "button",

                        "size-button",

                        size

                    );

                    sizeButton.type = "button";

                    sizeButton.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                    sizeButton.addEventListener(
                        "click",
                        () => {

                            const previousSize =
                                selectedSize;

                            sizeRow
                                .querySelectorAll(".size-button")
                                .forEach(button => {

                                    button.setAttribute(
                                        "aria-pressed",
                                        "false"
                                    );

                                });

                            if (previousSize === size) {

                                selectedSize = null;

                            } else {

                                selectedSize = size;

                                sizeButton.setAttribute(
                                    "aria-pressed",
                                    "true"
                                );

                            }

                        }
                    );

                    sizeRow.appendChild(sizeButton);

                });

                if (sizes.length === 0) {

                    sizeRow.textContent = "—";

                }

            } else {

                sizeRow.textContent =

                    "size: " + (option.size || "—");

            }

            card.appendChild(sizeRow);


            /* ACTION BUTTON */

            const actionRow = createElement(
                "div",
                "action-row"
            );

            const actionButton = createElement(

                "button",

                "action-button",

                isRequest ? "request" : "add to cart"

            );

            actionButton.type = "button";


            /* 暂时不连接实际购物车或跳转 */

            actionButton.addEventListener(
                "click",
                () => {

                    const information = {

                        id: productId,

                        name: product.name,

                        price: isRequest

                            ? product.requestPrice

                            : product.price,

                        color: option.color,

                        size: isRequest

                            ? selectedSize

                            : option.size

                    };

                    document.dispatchEvent(

                        new CustomEvent(

                            isRequest

                                ? "knotworks:request"

                                : "knotworks:add-to-cart",

                            {
                                detail: information
                            }

                        )

                    );

                    console.log(information);

                }
            );

            actionRow.appendChild(actionButton);

            card.appendChild(actionRow);

            return card;

        }


        /* =========================
           BUY OPTION
        ========================= */

        function createBuyOption(option) {

            const layout = createElement(
                "div",
                "buy-layout"
            );

            const label = createElement(
                "div",
                "buy-color-label",
                "Color:"
            );

            const rightColumn = createElement(
                "div",
                "buy-color-content"
            );

            const colorName = createElement(

                "div",

                "buy-color-name",

                option.color || "—"

            );

            rightColumn.appendChild(colorName);

            rightColumn.appendChild(

                createOptionCard(option, false)

            );

            layout.appendChild(label);

            layout.appendChild(rightColumn);

            return layout;

        }


        /* =========================
           REQUEST OPTION
        ========================= */

        function createRequestOption(option) {

            const group = createElement(
                "div",
                "request-option"
            );

            const label = createElement(

                "div",

                "request-color-name",

                option.color || "—"

            );

            group.appendChild(label);

            group.appendChild(

                createOptionCard(option, true)

            );

            return group;

        }


        /* =========================
           RENDER PRODUCT
        ========================= */

        function renderProduct() {


            /* 检查 JS 文件 */

            if (typeof products === "undefined") {

                document.getElementById(
                    "product-page"
                ).textContent =

                    "Unable to load products.js";

                return;

            }


            /* 检查商品 */

            if (!product) {

                document.getElementById(
                    "product-page"
                ).textContent =

                    "Product not found.";

                return;

            }


            /* 网页标题 */

            document.title =

                product.name + " — KnotWorks";


            /* 商品名称 */

            document.getElementById(

                "product-title"

            ).textContent = product.name;


            /* 现货售价 */

            document.getElementById(

                "product-price"

            ).textContent = product.price + "€";


            /* 定制售价 */

            document.getElementById(

                "request-price"

            ).textContent =

                product.requestPrice != null

                    ? product.requestPrice + "€"

                    : "";


            /* =========================
               商品图片
            ========================= */

           /* =========================
   自动读取商品图片
========================= */

const gallery = document.getElementById(
    "product-gallery"
);


/* 创建图片 */

function createProductImage(filename, index) {

    const image = document.createElement("img");

    image.alt =
        product.name + " — " + (index + 1);

    image.draggable = false;

    image.decoding = "async";

    return image;

}


/* 图片和注释作为一个单元一起滚动 */

function createGalleryItem(image, filename) {

    const caption = product.imageCaptions?.[filename] || "detail";
    const item = createElement("figure", "gallery-item");
    const label = createElement("figcaption", "gallery-caption", caption);

    image.alt = product.name + " — " + caption;
    item.append(image, label);

    return item;

}


/* Published gallery: load images in order without sequential 404 probes. */
const manifest = globalThis.KnotWorksGallery?.[productId];
const filenames = manifest?.length ? manifest : [`product-${productId}.webp`];

function appendGalleryImage(filename, index) {
    const image = createProductImage(filename, index);
    image.loading = index < 3 ? "eager" : "lazy";
    if (index === 0) image.fetchPriority = "high";
    const item = createGalleryItem(image, filename);
    if (index > 0) image.addEventListener("error", () => item.remove(), { once: true });
    image.src = assetFolder + filename;
    gallery.appendChild(item);
}
filenames.forEach(appendGalleryImage);
enableGalleryDrag(gallery);

/* Live Server can still discover newly added local detail images. */
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
    || location.protocol === "file:";

async function loadLocalDetails() {
    let index = Math.max(0, ...filenames.map(file =>
        Number(/-detail-(\d+)\.webp$/.exec(file)?.[1] || 0)
    )) + 1;
    while (true) {
        const filename = `product-${productId}-detail-${String(index).padStart(2, "0")}.webp`;
        const image = createProductImage(filename, index);
        const exists = await new Promise(resolve => {
            image.onload = () => resolve(true);
            image.onerror = () => resolve(false);
            image.src = assetFolder + filename;
        });
        if (!exists) break;
        gallery.appendChild(createGalleryItem(image, filename));
        index++;
    }
}
if (isLocal || !manifest?.length) loadLocalDetails();


            /* =========================
               商品描述
            ========================= */

            document.getElementById(

                "product-description"

            ).textContent =

                (product.description || "").trim();


            /* =========================
               BUY THIS PIECE
            ========================= */

            document.getElementById(

                "buy-options"

            ).appendChild(

                createBuyOption(product.piece)

            );


            /* =========================
               REQUEST
            ========================= */

                        const requestContainer =
                document.getElementById("request-options");

            const requestSection =
                document.querySelector(".request-section");

            /* Tote 包不提供定制，整块隐藏 */

            if (product.sizeType === "tote") {

                if (requestSection) requestSection.style.display = "none";

            } else {

                (product.requests || []).forEach(option => {

                    requestContainer.appendChild(

                        createRequestOption(option)

                    );

                });

            }


            /* =========================
               SIZE CHART
            ========================= */

            const sizeChart =
                document.getElementById("size-chart-image");

            if (product.sizeChart) {

                sizeChart.src =

                    assetFolder + product.sizeChart;

                sizeChart.hidden = false;

            } else {

                sizeChart.parentElement.hidden = true;

            }

        }

        renderProduct();
