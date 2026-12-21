/* =========================================
           IMAGE FORMAT
           ========================================= */

        const assetFolder = "./knotworks/";

        const normalExt = "webp";
        const hoverExt = "webp";


        /* =========================================
           LOADING SETTINGS
           ========================================= */

        const maximumLoadingTime = 8000;

        const loadingScreen =
            document.getElementById("loadingScreen");

        let loadingFinished = false;


        /* =========================================
           WORKS DATA

           id    = 图片编号
           name  = 作品名称
           price = 价格
           x     = 水平坐标
           y     = 垂直坐标
           width = 图片宽度

           ========================================= */

        const works = [

            {
                id: "01",


                x: 60,
                y: 1.2,
                width: 17
            },

            {
                id: "02",


                x: 86,
                y: 12,
                width: 18
            },

            {
                id: "03",


                x: 45,
                y: 27,
                width: 18
            },

            {
                id: "04",


                x: 73,
                y: 42,
                width: 16
            },

            {
                id: "05",


                x: 46,
                y: 57,
                width: 17
            },

            {
                id: "06",


                x: 81,
                y: 67,
                width: 18
            },

            {
                id: "07",


                x: 40,
                y: 82,
                width: 14
            },

            {
                id: "08",


                x: 64,
                y: 88,
                width: 20
            },

            {
                id: "09",


                x: 39,
                y: 106,
                width: 18
            },

            {
                id: "10",


                x: 88,
                y: 113,
                width: 17
            },

            {
                id: "11",


                x: 59,
                y: 124,
                width: 19
            },

            {
                id: "12",


                x: 79,
                y: 142,
                width: 18
            },

            {
                id: "13",


                x: 38,
                y: 150,
                width: 17
            },

            {
                id: "14",


                x: 65,
                y: 168,
                width: 17
            },

            {
                id: "15",


                x: 34,
                y: 182,
                width: 15
            } ,

            {
                id: "16",

                x: 76,
                y: 191,
                width: 18
            },

            {
                id: "17",

                x: 49,
                y: 203,
                width: 17
            }

        ];
        /* =========================================
        PRODUCT NAMES & PRICES
        ========================================= */
/* 电脑端商品图片统一缩放 */

const desktopImageScale = 1.2;

works.forEach(work => {
    work.width *= desktopImageScale;
});
        works.forEach(work => {
    const product = products[work.id];
    work.name = product.name;
    work.price = product.price + "€";
});


        /* =========================================
           GLOBAL VARIABLES
           ========================================= */

        const worksList =
            document.getElementById("worksList");

        const worksStage =
            document.getElementById("worksStage");

        const elements = new Map();

        let activeId = null;

        let touchSelection = false;

        let clearTimer = null;

        let interactionVersion = 0;


        /* =========================================
           WAIT FOR IMAGE
           下载并解码图片
           ========================================= */

        async function waitForImage(image) {

            if (!image.complete) {

                await new Promise((resolve, reject) => {

                    function cleanup() {

                        image.removeEventListener(
                            "load",
                            onLoad
                        );

                        image.removeEventListener(
                            "error",
                            onError
                        );

                    }

                    function onLoad() {

                        cleanup();
                        resolve();

                    }

                    function onError() {

                        cleanup();

                        reject(
                            new Error("Image loading failed")
                        );

                    }

                    image.addEventListener(
                        "load",
                        onLoad
                    );

                    image.addEventListener(
                        "error",
                        onError
                    );

                    if (image.complete) {

                        if (image.naturalWidth) {

                            onLoad();

                        } else {

                            onError();

                        }

                    }

                });

            }

            if (!image.naturalWidth) {

                throw new Error("Image loading failed");

            }

            if (typeof image.decode === "function") {

                await image.decode();

            }

        }


        /* =========================================
           WAIT FOR PAINT
           ========================================= */

        function waitForPaint() {

            return new Promise(resolve => {

                requestAnimationFrame(() => {

                    requestAnimationFrame(resolve);

                });

            });

        }


        /* =========================================
           CREATE WORKS
           ========================================= */

        works.forEach((work, index) => {


            /* -------------------------------------
               LEFT INDEX
               ------------------------------------- */

            const listItem =
                document.createElement("li");

            listItem.className = "work-list-item";

            listItem.dataset.id = work.id;


            const listButton =
                document.createElement("button");

            listButton.className = "work-list-button";
            listButton.type = "button";

            listButton.setAttribute(
                "aria-pressed",
                "false"
            );


            const number =
                document.createElement("span");

            number.className = "work-number";

            number.textContent = `${index + 1}.`;


            const name =
                document.createElement("span");

            name.className = "work-name";

            name.textContent = work.name;


            if (work.price) {

                const price =
                    document.createElement("span");

                price.className = "work-price";

                price.textContent = work.price;

                name.appendChild(price);

            }


            listButton.appendChild(number);
            listButton.appendChild(name);

            listItem.appendChild(listButton);

            worksList.appendChild(listItem);


            /* -------------------------------------
               IMAGE POSITION
               ------------------------------------- */

            const imageWork =
                document.createElement("article");

            imageWork.className = "work-image";

            imageWork.dataset.id = work.id;


            imageWork.style.setProperty(
                "--x",
                `${work.x}%`
            );

            imageWork.style.setProperty(
                "--y",
                `${work.y}vw`
            );

            imageWork.style.setProperty(
                "--width",
                `${work.width}vw`
            );


            /* 手机端坐标 */

            const mobileX =
                index % 2 === 0 ? 28 : 73;

            const mobileY =
                Math.floor(index / 2) * 55 +
                (index % 2 === 0 ? 0 : 13);

            imageWork.style.setProperty(
                "--mobile-x",
                `${mobileX}%`
            );

            imageWork.style.setProperty(
                "--mobile-y",
                `${mobileY}vw`
            );

            imageWork.style.setProperty(
                "--mobile-width",
                "36vw"
            );


            /* -------------------------------------
               IMAGE CONTAINER
               ------------------------------------- */

            const imageBox =
                document.createElement("button");

            imageBox.type = "button";

            imageBox.className = "work-image-box";

            imageBox.setAttribute(
                "aria-label",
                work.name
            );

            imageBox.setAttribute(
                "aria-pressed",
                "false"
            );


            /* -------------------------------------
               NORMAL WEBP
               ------------------------------------- */

            const defaultImage =
                document.createElement("img");

            defaultImage.className = "image-default";

            defaultImage.alt = work.name;

            defaultImage.decoding = "async";

            defaultImage.loading =
                index < 3 ? "eager" : "lazy";

            defaultImage.src =
                `${assetFolder}product-${work.id}-nobg.${normalExt}`;


            /* -------------------------------------
               HOVER WEBP
               ------------------------------------- */

            const hoverImage =
                document.createElement("img");

            hoverImage.className = "image-hover";

            hoverImage.alt = "";

            hoverImage.decoding = "async";

            hoverImage.dataset.src =
                `${assetFolder}product-${work.id}.${hoverExt}`;


            imageBox.appendChild(defaultImage);
            imageBox.appendChild(hoverImage);

            imageWork.appendChild(imageBox);

            worksStage.appendChild(imageWork);


            /* -------------------------------------
               SAVE ELEMENTS
               ------------------------------------- */

            elements.set(work.id, {

                listItem,
                listButton,
                imageWork,
                imageBox,
                defaultImage,
                hoverImage,

                hoverReady: false,

                hoverPromise: null,

                hoverFailed: false

            });


            /* -------------------------------------
               INTERACTION
               ------------------------------------- */

            [listButton, imageBox].forEach(element => {


                /* 鼠标进入 */

                element.addEventListener(
                    "pointerenter",
                    event => {

                        if (
                            event.pointerType === "mouse" &&
                            loadingFinished
                        ) {

                            clearTimeout(clearTimer);

                            touchSelection = false;

                            activateWork(work.id);

                        }

                    }
                );


                /* 鼠标离开 */

                element.addEventListener(
                    "pointerleave",
                    event => {

                        if (event.pointerType === "mouse") {

                            scheduleClear(work.id);

                        }

                    }
                );


                /* 键盘进入 */

                element.addEventListener(
                    "focus",
                    () => {

                        if (
                            element.matches(":focus-visible")
                        ) {

                            activateWork(work.id);

                        }

                    }
                );


                /* 键盘离开 */

                element.addEventListener(
                    "blur",
                    () => {

                        if (!touchSelection) {

                            scheduleClear(work.id);

                        }

                    }
                );


                /* 点击事件 */

                /* 点击事件 */

                element.addEventListener(
                    "click",
                    event => {

                        clearTimeout(clearTimer);

                        const hasMouse = window.matchMedia(
                            "(hover: hover) and (pointer: fine)"
                        ).matches;

                        const isTouch =

                            event.pointerType === "touch" ||

                            event.pointerType === "pen" ||

                            (
                                !event.pointerType &&
                                !hasMouse &&
                                event.detail !== 0
                            );


                        /* 电脑端直接跳转 */

                        if (!isTouch) {

                            window.location.href =

                                "./product.html?id=" +
                                encodeURIComponent(work.id);

                            return;

                        }


                        /* 手机端再次点击已选中的商品 */

                        if (
                            activeId === work.id &&
                            touchSelection
                        ) {

                            window.location.href =

                                "./product.html?id=" +
                                encodeURIComponent(work.id);

                            return;

                        }


                        /* 手机端首次点击，保留选中效果 */

                        touchSelection = true;

                        activateWork(work.id);


                        /* 点击左侧文字时定位对应商品 */

                        if (element === listButton) {

                            imageWork.scrollIntoView({

                                behavior: "smooth",

                                block: "center"

                            });

                        }

                    }
                );

            });

        });


        /* =========================================
           LOAD HOVER IMAGE
           ========================================= */

        function prepareHover(item) {

            if (item.hoverReady) {

                return Promise.resolve(true);

            }

            if (item.hoverPromise) {

                return item.hoverPromise;

            }

            if (item.hoverFailed) {

                return Promise.resolve(false);

            }


            item.hoverPromise = (async () => {

                try {

                    const image = item.hoverImage;

                    image.src = image.dataset.src;

                    await waitForImage(image);

                    await waitForPaint();

                    item.hoverReady = true;

                    return true;

                } catch (error) {

                    item.hoverFailed = true;

                    item.hoverReady = false;

                    item.hoverImage.removeAttribute("src");

                    console.warn(

                        "Hover image unavailable:",

                        item.hoverImage.dataset.src

                    );

                    return false;

                }

            })();


            return item.hoverPromise;

        }


        /* =========================================
           ACTIVATE WORK
           ========================================= */

        async function activateWork(id) {

            clearTimeout(clearTimer);

            if (activeId === id) return;

            activeId = id;

            const version = ++interactionVersion;


            document.body.classList.add("has-active");


            elements.forEach((item, key) => {

                const selected = key === id;


                item.listItem.classList.toggle(
                    "is-active",
                    selected
                );

                item.imageWork.classList.toggle(
                    "is-active",
                    selected
                );


                if (!selected) {

                    item.imageWork.classList.remove(
                        "show-hover"
                    );

                }


                item.listButton.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

                item.imageBox.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });


            const item = elements.get(id);

            if (!item) return;


            /* 等待 Hover 图片准备完成 */

            const ready = await prepareHover(item);

            if (!ready) return;


            /* 防止已经失效的悬浮事件 */

            if (
                activeId !== id ||
                interactionVersion !== version
            ) {

                return;

            }


            /* 再次确认图片已解码 */

            try {

                await waitForImage(item.hoverImage);

            } catch (error) {

                return;

            }


            await waitForPaint();


            if (
                activeId !== id ||
                interactionVersion !== version
            ) {

                return;

            }


            /* 确认当前透明度后启动渐变 */

            getComputedStyle(
                item.hoverImage
            ).opacity;


            item.imageWork.classList.add(
                "show-hover"
            );

        }


        /* =========================================
           SCHEDULE CLEAR
           ========================================= */

        function scheduleClear(id) {

            clearTimeout(clearTimer);


            clearTimer = setTimeout(() => {

                if (activeId === id) {

                    clearActive();

                }

            }, 40);

        }


        /* =========================================
           CLEAR ACTIVE
           ========================================= */

        function clearActive() {

            clearTimeout(clearTimer);

            interactionVersion++;

            activeId = null;

            touchSelection = false;


            document.body.classList.remove(
                "has-active"
            );


            elements.forEach(item => {

                item.listItem.classList.remove(
                    "is-active"
                );

                item.imageWork.classList.remove(
                    "is-active",
                    "show-hover"
                );

                item.listButton.setAttribute(
                    "aria-pressed",
                    "false"
                );

                item.imageBox.setAttribute(
                    "aria-pressed",
                    "false"
                );

            });

        }


        /* =========================================
           STAGE HEIGHT
           ========================================= */

        function updateStageHeight() {

            if (window.innerWidth <= 700) {

                const mobileHeight =

                    Math.ceil(works.length / 2) *
                    55 + 20;

                worksStage.style.height =
                    `${mobileHeight}vw`;

            } else {

                const maximumBottom = Math.max(

                    ...works.map(work =>

                        work.y + work.width * 4 / 3

                    )

                );

                worksStage.style.height =
                    `${maximumBottom + 18}vw`;

            }

        }


        updateStageHeight();


        window.addEventListener(
            "resize",
            updateStageHeight
        );


        /* =========================================
           BACKGROUND PRELOADING
           ========================================= */

        const preloadQueue = [];

        const queuedIds = new Set();

        const maxConcurrentPreloads = 2;

        let runningPreloads = 0;

        let preloadingEnabled = false;


        function queueHover(id) {

            const item = elements.get(id);

            if (!item) return;


            if (
                item.hoverReady ||
                item.hoverFailed ||
                item.hoverPromise ||
                queuedIds.has(id)
            ) {

                return;

            }


            queuedIds.add(id);

            preloadQueue.push(id);

            runPreloadQueue();

        }


        function runPreloadQueue() {

            if (!preloadingEnabled) return;


            while (
                runningPreloads < maxConcurrentPreloads &&
                preloadQueue.length > 0
            ) {

                const id = preloadQueue.shift();

                queuedIds.delete(id);

                const item = elements.get(id);

                if (!item) continue;

                runningPreloads++;


                prepareHover(item).finally(() => {

                    runningPreloads--;

                    runPreloadQueue();

                });

            }

        }


        /* =========================================
           INTERSECTION OBSERVER
           ========================================= */

        function startBackgroundPreloading() {

            if (preloadingEnabled) return;

            preloadingEnabled = true;


            if ("IntersectionObserver" in window) {

                const observer =
                    new IntersectionObserver(

                        entries => {

                            entries.forEach(entry => {

                                if (entry.isIntersecting) {

                                    queueHover(
                                        entry.target.dataset.id
                                    );

                                    observer.unobserve(
                                        entry.target
                                    );

                                }

                            });

                        },

                        {

                            root: null,

                            rootMargin: "600px 0px",

                            threshold: 0

                        }

                    );


                elements.forEach(item => {

                    observer.observe(item.imageWork);

                });

            } else {

                works.forEach(work => {

                    queueHover(work.id);

                });

            }


            runPreloadQueue();

        }


        /* =========================================
           FINISH LOADING SCREEN
           ========================================= */

        function finishLoading() {

            if (loadingFinished) return;

            loadingFinished = true;


            loadingScreen.classList.add("loaded");

            document.body.classList.remove("is-loading");


            setTimeout(() => {

                loadingScreen.remove();

            }, 300);


            startBackgroundPreloading();

        }


        /* =========================================
           INITIAL PAGE PREPARATION
           ========================================= */

        async function preparePage() {

            const visibleItems = Array.from(
                elements.values()
            ).filter(item => {

                const rect =
                    item.imageWork.getBoundingClientRect();

                return (

                    rect.bottom >= 0 &&

                    rect.top < window.innerHeight + 100

                );

            });


            /* 优先下载首屏图片 */

            visibleItems.forEach(item => {

                item.defaultImage.loading = "eager";

                item.defaultImage.fetchPriority = "high";

            });


            /* 逐张等待解码 */

            for (const item of visibleItems) {

                try {

                    await waitForImage(
                        item.defaultImage
                    );

                } catch (error) {

                    console.warn(

                        "Default image unavailable:",

                        item.defaultImage.src

                    );

                }

            }


            /* 等待字体 */

            if (document.fonts) {

                await document.fonts.ready;

            }


            await waitForPaint();


            /* 没有最短等待时间 */

            finishLoading();

        }


        /* =========================================
           FOOTER OBSERVER
           滚动至页脚时隐藏左侧目录
           ========================================= */

        const siteFooter =
            document.querySelector(".site-footer");


        if (
            siteFooter &&
            "IntersectionObserver" in window
        ) {

            const footerObserver =
                new IntersectionObserver(

                    entries => {

                        entries.forEach(entry => {

                            const isDesktop =
                                window.innerWidth > 700;

                            const footerVisible =
                                entry.isIntersecting;

                            document.body.classList.toggle(

                                "footer-visible",

                                footerVisible

                            );


                            if (
                                footerVisible &&
                                isDesktop
                            ) {

                                clearActive();

                            }

                        });

                    },

                    {
                        threshold: 0
                    }

                );


            footerObserver.observe(siteFooter);

        }


        /* =========================================
           CLICK OUTSIDE
           ========================================= */

        document.addEventListener(
            "click",
            event => {

                if (

                    !event.target.closest(
                        ".work-image-box"
                    ) &&

                    !event.target.closest(
                        ".work-list-button"
                    )

                ) {

                    clearActive();

                }

            }
        );


        /* =========================================
           ESCAPE KEY
           ========================================= */

        document.addEventListener(
            "keydown",
            event => {

                if (event.key === "Escape") {

                    clearActive();

                }

            }
        );


        /* =========================================
           START PAGE
           ========================================= */

        setTimeout(

            finishLoading,

            maximumLoadingTime

        );


        preparePage().catch(finishLoading);
       /* =========================================
        SYNCHRONIZED INDEX SCROLL
        DESKTOP & MOBILE
        ========================================= */

        const indexPanel =
            document.querySelector(".works-index");

        const indexList =
            document.querySelector(".works-list");

        const scrollStage =
            document.querySelector(".works-stage");

        const siteHeader =
            document.querySelector(".site-header");

        const mobileMedia =
            window.matchMedia("(max-width: 700px)");

        let scrollFrame = null;


        /* =========================================
        MOBILE FIRST & LAST IMAGE SPACING
        首尾商品能够到达屏幕中央
        ========================================= */

        function updateMobileSpacing() {

            if (!mobileMedia.matches) return;

            const images = Array.from(
                scrollStage.querySelectorAll(".work-image")
            );

            if (!images.length) return;

            const viewportHeight = window.innerHeight;

            const headerHeight = siteHeader.offsetHeight;

            const firstHeight =
                images[0].getBoundingClientRect().height;

            const lastHeight =
                images[images.length - 1]
                    .getBoundingClientRect().height;


            const topSpacing = Math.max(
                0,
                viewportHeight / 2 -
                headerHeight -
                firstHeight / 2
            );


            const bottomSpacing = Math.max(
                0,
                viewportHeight / 2 -
                lastHeight / 2
            );


            scrollStage.style.setProperty(
                "--mobile-stage-top",
                `${topSpacing}px`
            );

            scrollStage.style.setProperty(
                "--mobile-stage-bottom",
                `${bottomSpacing}px`
            );

        }


        /* =========================================
        MOBILE SCROLL SYNCHRONIZATION
        ========================================= */

        function syncMobileIndex() {

            const imageItems = Array.from(
                scrollStage.querySelectorAll(".work-image")
            );

            const textItems = Array.from(
                indexList.querySelectorAll(".work-list-item")
            );

            if (!imageItems.length || !textItems.length) {
                return;
            }


            const viewportCenter =
                window.innerHeight / 2;


            /* 图片中心坐标 */

            const imageCenters = imageItems.map(item => {

                const rect =
                    item.getBoundingClientRect();

                return rect.top + rect.height / 2;

            });


            /* 文字中心坐标 */

            const textCenters = textItems.map(item => {

                return item.offsetTop +
                    item.offsetHeight / 2;

            });


            /* 当前滚动至第几个商品 */

            let currentIndex = 0;

            const lastIndex =
                imageCenters.length - 1;


            if (viewportCenter >= imageCenters[lastIndex]) {

                currentIndex = lastIndex;

            } else if (viewportCenter > imageCenters[0]) {

                for (let i = 0; i < lastIndex; i++) {

                    const start = imageCenters[i];

                    const end = imageCenters[i + 1];

                    if (
                        viewportCenter >= start &&
                        viewportCenter < end
                    ) {

                        const progress =
                            (viewportCenter - start) /
                            (end - start);

                        currentIndex = i + progress;

                        break;

                    }

                }

            }


            /* 计算文字差速滚动距离 */

            const lowerIndex =
                Math.floor(currentIndex);

            const upperIndex = Math.min(
                lastIndex,
                lowerIndex + 1
            );

            const fraction =
                currentIndex - lowerIndex;


            const currentTextCenter =

                textCenters[lowerIndex] +

                fraction *

                (
                    textCenters[upperIndex] -
                    textCenters[lowerIndex]
                );


            /* 左侧文字中心位于屏幕高度的25% */

            /* 计算额外增加的文字间距 */

const currentGap =

    parseFloat(
        getComputedStyle(indexList).rowGap
    ) || 12;

const extraGap = Math.max(
    0,
    currentGap - 12
);


/* 增加的空间主要向下延伸 */

const downwardOffset =

    Math.min(currentIndex, 3.5) * extraGap;


/* 左侧文字定位 */

const textFocusPosition =

    window.innerHeight * 0.32 +

    downwardOffset;


            /* 左右两侧差速联动 */

            const listOffset =
                textFocusPosition - currentTextCenter;


            indexList.style.setProperty(
                "--list-offset",
                `${listOffset}px`
            );


            /* =====================================
            OPACITY GRADIENT
            距离中心越远，文字越透明
            ===================================== */

            const nearestIndex =
                Math.round(currentIndex);

            const nearestDistance =
                Math.abs(nearestIndex - currentIndex);


            textItems.forEach((item, index) => {

                const distance =
                    Math.abs(index - currentIndex);


                const relativeDistance = Math.max(
                    0,
                    distance - nearestDistance
                );


                const opacity = Math.max(
                    0,
                    1 - relativeDistance * 0.3
                );


                item.style.setProperty(
                    "--mobile-opacity",
                    opacity.toFixed(3)
                );


                item.classList.toggle(
                    "mobile-visible",
                    opacity > 0.05
                );


                item.classList.toggle(
                    "mobile-current",
                    index === nearestIndex
                );

            });


            /* 防止文字进入顶部导航 */

            const headerBottom =
                siteHeader.getBoundingClientRect().bottom;

            indexPanel.style.clipPath =
                `inset(${headerBottom}px 0px 0px 0px)`;

        }


        /* =========================================
        DESKTOP SCROLL SYNCHRONIZATION
        保留原有电脑端逻辑
        ========================================= */

        function syncDesktopIndex() {

            const imageItems = Array.from(
                scrollStage.querySelectorAll(".work-image")
            );

            const textItems = Array.from(
                indexList.querySelectorAll(".work-list-item")
            );

            if (!imageItems.length || !textItems.length) {
                return;
            }


            const viewportCenter =
                window.innerHeight / 2;

            const currentCenter =
                window.scrollY + viewportCenter;


            const imageCenters = imageItems.map(item => {

                const rect =
                    item.getBoundingClientRect();

                return rect.top +
                    window.scrollY +
                    rect.height / 2;

            });


            const textCenters = textItems.map(item => {

                return item.offsetTop +
                    item.offsetHeight / 2;

            });


            let currentTextCenter =
                textCenters[0];

            const lastIndex =
                imageCenters.length - 1;


            if (currentCenter >= imageCenters[lastIndex]) {

                currentTextCenter =
                    textCenters[lastIndex];

            } else if (currentCenter > imageCenters[0]) {

                for (let i = 0; i < lastIndex; i++) {

                    const start = imageCenters[i];

                    const end = imageCenters[i + 1];

                    if (
                        currentCenter >= start &&
                        currentCenter < end
                    ) {

                        const progress =
                            (currentCenter - start) /
                            (end - start);


                        currentTextCenter =

                            textCenters[i] +

                            progress *

                            (
                                textCenters[i + 1] -
                                textCenters[i]
                            );

                        break;

                    }

                }

            }


            const listOffset =
                viewportCenter - currentTextCenter;


            indexList.style.setProperty(
                "--list-offset",
                `${listOffset}px`
            );

/* 电脑端文字透明度渐变 */

let desktopIndex = textCenters.length - 1;

for (let i = 0; i < textCenters.length - 1; i++) {

    const start = textCenters[i];
    const end = textCenters[i + 1];

    if (currentTextCenter <= end) {

        const progress = Math.max(
            0,
            Math.min(1, (currentTextCenter - start) / (end - start))
        );

        desktopIndex = i + progress;

        break;
    }
}

const nearestIndex = Math.round(desktopIndex);

const nearestDistance =
    Math.abs(nearestIndex - desktopIndex);

textItems.forEach((item, index) => {

    const distance = Math.abs(index - desktopIndex);

    const relativeDistance = Math.max(
        0,
        distance - nearestDistance
    );

    const opacity = Math.max(
        0,
        1 - relativeDistance * 0.2
    );

    item.style.setProperty(
        "--desktop-opacity",
        opacity.toFixed(3)
    );

    item.classList.toggle(
        "desktop-hidden",
        opacity <= 0.05
    );

});
            const headerBottom =
                siteHeader.getBoundingClientRect().bottom;

            const topLimit = Math.max(
                20,
                headerBottom + 10
            );


            indexPanel.style.clipPath =
                `inset(${topLimit}px 0px 20px 0px)`;

        }


        /* =========================================
        MAIN SCROLL CONTROLLER
        ========================================= */

        function syncIndexScroll() {

            scrollFrame = null;

            if (mobileMedia.matches) {

                syncMobileIndex();

            } else {

                syncDesktopIndex();

            }

        }


        function requestIndexScroll() {

            if (scrollFrame !== null) return;

            scrollFrame = requestAnimationFrame(
                syncIndexScroll
            );

        }


        function refreshIndexLayout() {

            updateMobileSpacing();

            requestIndexScroll();

        }


        /* =========================================
        EVENTS
        ========================================= */

        window.addEventListener(
            "scroll",
            requestIndexScroll,
            { passive: true }
        );


        window.addEventListener(
            "resize",
            refreshIndexLayout
        );


        window.addEventListener(
            "orientationchange",
            refreshIndexLayout
        );


        if (document.fonts) {

            document.fonts.ready.then(
                refreshIndexLayout
            );

        }


        refreshIndexLayout();
