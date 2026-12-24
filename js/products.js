/* =========================
   DEFAULT PRODUCT SETTINGS
========================= */

function makeProduct(id, name, price, settings = {}) {

    return {

        name: name,

        price: price,

        requestPrice: null,

        details: [
            `product-${id}-detail-01.webp`
        ],

        description: `
${name}

Series 01 by KnotWorks
Jiangnan tubu meets Miao cloth.
Two handwoven cloths.
Inspiration from cover of album Casiopea (1979).

Sewn by hand in The Hague. 1 of 1

This piece is a Size Small
Can be worn by model, 165 cm
        `,

        piece: {

            color: "Yellow",

            size: "S",

            background: "#efd69e",

            foreground: "#111111"

        },

        requests: [

            {

                color: "Yellow",

                background: "#efd69e",

                foreground: "#111111",

                sizes: ["S", "M", "L", "XL"]

            },

            {

                color: "Dark Red",

                background: "#60303d",

                foreground: "#ffffff",

                sizes: ["S", "M", "L", "XL"]

            }

        ],

        sizeChart: "product-08-size.png",

        ...settings

    };

}


/* =========================
   PRODUCT DATABASE
========================= */

const products = {


    /* PRODUCT 01 */

    "01": makeProduct(

        "01",

        "Three Pockets Tee",

        120,

        {

            imageCaptions: {
                "product-01.webp": "front",
                "product-01-detail-01.webp": "back",
                "product-01-detail-02.webp": "detail",
                "product-01-detail-03.webp": "cloth used in this piece",
                "product-01-detail-04.webp": "cloth used in this piece",
                "product-01-detail-05.webp": "cloth used in this piece"
            },

            details: [
                "product-01-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 02 */

    "02": makeProduct(

        "02",

        "Kaki Bowl Long Sleeve",

        220,

        {

            imageCaptions: {
                "product-02.webp": "front",
                "product-02-detail-01.webp": "detail",
                "product-02-detail-02.webp": "cloth used in this piece",
                "product-02-detail-03.webp": "cloth used in this piece",
                "product-02-detail-04.webp": "cloth used in this piece"
            },

            details: [
                "product-02-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 03 */

    "03": makeProduct(

        "03",

        "Tree Guard Long Sleeve",

        100,

        {

            imageCaptions: {
                "product-03.webp": "back",
                "product-03-detail-01.webp": "front",
                "product-03-detail-02.webp": "Origin of printmaking"
            },

            details: [
                "product-03-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 04 */

    "04": makeProduct(

        "04",

        "Sauber C9 Raglan",

        180,

        {

            imageCaptions: {
                "product-04.webp": "front",
                "product-04-detail-01.webp": "front",
                "product-04-detail-02.webp": "back",
                "product-04-detail-03.webp": "Origin of printmaking"
            },

            details: [
                "product-04-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 05 */

    "05": makeProduct(

        "05",

        "Snow Leopard Tee",

        80,

        {

            imageCaptions: {
                "product-05.webp": "front",
                "product-05-detail-01.webp": "back",
                "product-05-detail-02.webp": "detail"
            },

            details: [
                "product-05-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 06 */

    "06": makeProduct(

        "06",

        "Palace of Toil Long Sleeve",

        100,

        {

            imageCaptions: {
                "product-06.webp": "back",
                "product-06-detail-01.webp": "front",
                "product-06-detail-02.webp": "Origin of printmaking",
                "product-06-detail-03.webp": "front"
            },

            details: [
                "product-06-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 07 */

    "07": makeProduct(

        "07",

        "Zizhu Tote",

        40,

        {

            imageCaptions: {
                "product-07.webp": "front",
                "product-07-detail-01.webp": "Origin of printmaking"
            },

            details: [
                "product-07-detail-01.webp"
            ]

        }

    ),


    /* =========================
       PRODUCT 08
       LITTLE RACER TEE
    ========================= */

    "08": makeProduct(

        "08",

        "Little Racer Tee",

        200,

        {

            imageCaptions: {
                "product-08.webp": "front",
                "product-08-detail-01.webp": "back",
                "product-08-detail-02.webp": "detail"
            },


            /* 定制售价 */

            requestPrice: 220,
shopify: "little-racer",

            /* 详情图片，数量不限 */

            details: [

                "product-08-detail-01.webp",

                "product-08-detail-02.webp"

            ],


            /* 商品描述 */

            description: `
Little Racer Tee

Series 01 by KnotWorks
Jiangnan tubu meets Miao cloth.
Two handwoven cloths.
Inspiration from cover of album Casiopea (1979).

Sewn by hand in The Hague. 1 of 1

This piece is a Size Small
Can be worn by model, 165 cm
            `,


            /* BUY THIS PIECE */

            piece: {

                color: "Yellow",

                size: "S",

                background: "#efd69e",

                foreground: "#111111"

            },


            /* REQUEST */

            requests: [

                {

                    color: "Yellow",

                    background: "#efd69e",

                    foreground: "#111111",

                    sizes: ["S", "M", "L", "XL"]

                },

                {

                    color: "Dark Red",

                    background: "#60303d",

                    foreground: "#ffffff",

                    sizes: ["S", "M", "L", "XL"]

                }

            ],


            /* SIZE CHART */

            sizeChart: "product-08-size.png"

        }

    ),


    /* PRODUCT 09 */

    "09": makeProduct(

        "09",

        "Nothing to Hold Waffle Long Sleeve",

        160,

        {

            imageCaptions: {
                "product-09.webp": "front",
                "product-09-detail-01.webp": "back",
                "product-09-detail-02.webp": "detail",
                "product-09-detail-03.webp": "Origin of printmaking"
            },

            details: [
                "product-09-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 10 */

    "10": makeProduct(

        "10",

        "Palace of Toil Tote",

        40,

        {

            imageCaptions: {
                "product-10.webp": "front",
                "product-10-detail-01.webp": "front",
                "product-10-detail-02.webp": "Origin of printmaking"
            },

            details: [
                "product-10-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 11 */

    "11": makeProduct(

        "11",

        "Calm the Wind Long Sleeve",

        100,

        {

            imageCaptions: {
                "product-11.webp": "front",
                "product-11-detail-01.webp": "back",
                "product-11-detail-02.webp": "detail",
                "product-11-detail-03.webp": "Origin of printmaking"
            },

            details: [
                "product-11-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 12 */

    "12": makeProduct(

        "12",

        "Earth Pocket Long Sleeve",

        120,

        {

            imageCaptions: {
                "product-12.webp": "front",
                "product-12-detail-01.webp": "back",
                "product-12-detail-02.webp": "cloth used in this piece",
                "product-12-detail-03.webp": "detail"
            },

            details: [
                "product-12-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 13 */

    "13": makeProduct(

        "13",

        "Aircraft Study Tee",

        180,

        {

            imageCaptions: {
                "product-13.webp": "back",
                "product-13-detail-01.webp": "front",
                "product-13-detail-02.webp": "origin of embroidery",
                "product-13-detail-03.webp": "cloth used in this piece"
            },

            details: [
                "product-13-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 14 */

    "14": makeProduct(

        "14",

        "Tree Guard Tote",

        40,

        {

            imageCaptions: {
                "product-14.webp": "front",
                "product-14-detail-01.webp": "Origin of printmaking"
            },

            details: [
                "product-14-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 15 */

    "15": makeProduct(

        "15",

        "Zizhu Long Sleeve",

        100,

        {

            imageCaptions: {
                "product-15.webp": "front",
                "product-15-detail-01.webp": "back",
                "product-15-detail-02.webp": "Origin of printmaking"
            },

            details: [
                "product-15-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 16 */

    "16": makeProduct(

        "16",

        "Pick Pocket Tee",

        200,

        {

            imageCaptions: {
                "product-16.webp": "front",
                "product-16-detail-01.webp": "back",
                "product-16-detail-02.webp": "cloth used in this piece",
                "product-16-detail-03.webp": "detail"
            },

            details: [
                "product-16-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 17 */

    "17": makeProduct(

        "17",

        "Rosso Alfa Tee",

        80,

        {

            imageCaptions: {
                "product-17.webp": "front",
                "product-17-detail-01.webp": "back",
                "product-17-detail-02.webp": "detail",
                "product-17-detail-03.webp": "Origin of printmaking"
            },

            details: [
                "product-17-detail-01.webp"
            ]

        }

    )

};/* =========================================
   PRODUCT BUTTON COLORS
   商品按钮配色
   ========================================= */

const productButtonColors = {

    // 01 Three Pockets Tee
    "01": ["White", "#FFFFFF", "#111111"],

    // 02 Kaki Bowl Long Sleeve
    "02": ["Burgundy", "#803B53", "#FFFFFF"],

    // 03 Tree Guard Long Sleeve
    "03": ["White", "#FFFFFF", "#111111"],

    // 04 Sauber C9 Raglan
    "04": ["Red / White", "#F36D64", "#111111"],

    // 05 Snow Leopard Tee
    "05": ["Heather Grey", "#CDD0D2", "#111111"],

    // 06 Palace of Toil Long Sleeve
    "06": ["White", "#FFFFFF", "#111111"],

    // 07 Botanical Tote
    "07": ["Natural", "#EFE3C8", "#111111"],

    // 08 Little Racer Tee
    "08": ["Yellow", "#F7DC91", "#111111"],

    // 09 Nothing to Hold Waffle Long Sleeve
    "09": ["Lemon Yellow", "#F8E56F", "#111111"],

    // 10 Acupuncture Patch Tote
    "10": ["White", "#FFFFFF", "#111111"],

    // 11 Calm the Wind Long Sleeve
    "11": ["White", "#FFFFFF", "#111111"],

    // 12 Earth Pocket Long Sleeve
    "12": ["White", "#FFFFFF", "#111111"],

    // 13 Aircraft Study Tee
    "13": ["Black", "#181818", "#FFFFFF"],

    // 14 Tree Guard Tote
    "14": ["Black", "#181818", "#FFFFFF"],

    // 15 Botanical Long Sleeve – Carmine
    "15": ["White", "#FFFFFF", "#111111"],

    // 16 Pick Pocket Tee
    "16": ["White", "#FFFFFF", "#111111"],

    // 17 Rosso Alfa Tee
    "17": ["Scarlet Red", "#E31840", "#FFFFFF"]

};


/* =========================================
   APPLY PRODUCT COLORS
   自动匹配现货与定制按钮
   ========================================= */

Object.entries(productButtonColors).forEach(
    ([id, [color, background, foreground]]) => {

        const product = products[id];

        if (!product) return;

        const mainColor = {
            color,
            background,
            foreground
        };


        /* 现货 Add to cart */

        product.piece = {
            ...product.piece,
            ...mainColor
        };


        /* 定制 Request */

        const firstRequest = {
            ...product.requests[0],
            ...mainColor
        };

        let secondRequest = {
            ...product.requests[1]
        };


        /* 白色商品 → 第二个选项为黑色 */

        if (color === "White") {

            secondRequest = {
                ...secondRequest,
                color: "Black",
                background: "#181818",
                foreground: "#FFFFFF"
            };

        }


        /* 黑色商品 → 第二个选项为白色 */

        else if (color === "Black") {

            secondRequest = {
                ...secondRequest,
                color: "White",
                background: "#FFFFFF",
                foreground: "#111111"
            };

        }


        /* 彩色商品保留原有第二颜色 */

        product.requests = [
            firstRequest,
            secondRequest
        ];

    }
);
/* =========================================
   SIZE CHART FILES
   共用尺码表
   ========================================= */

const sizeChartFiles = {

    babyTee: "baby tee.png",

    classicTee: "classic tee.png",

    longSleeve: "Cropped Long sleeve.png",

    distressedTee: "Distressed Tee.png",

    tote: null

};


/* =========================================
   PRODUCT SIZE TYPES
   每件商品的版型
   ========================================= */

const productSizeTypes = {

    "01": "classicTee",
    "02": "longSleeve",
    "03": "longSleeve",
    "04": "longSleeve",
    "05": "distressedTee",
    "06": "longSleeve",
    "07": "tote",
    "08": "babyTee",
    "09": "longSleeve",
    "10": "tote",
    "11": "longSleeve",
    "12": "longSleeve",
    "13": "distressedTee",
    "14": "tote",
    "15": "longSleeve",
    "16": "classicTee",
    "17": "babyTee"

};


/* =========================================
   APPLY SIZE CHARTS
   自动匹配尺码表
   ========================================= */

Object.entries(productSizeTypes).forEach(
    ([id, sizeType]) => {

        const product = products[id];

        if (!product) return;

        product.sizeType = sizeType;

        product.sizeChart = sizeChartFiles[sizeType];

    }
);
// 修改指定商品的定制颜色

const greyOption = { ...products["05"].requests[0] };
const blackOption = { ...products["13"].requests[0] };

// 01 和 16：仅白色
products["01"].requests = products["01"].requests.slice(0, 1);
products["16"].requests = products["16"].requests.slice(0, 1);

// 05：灰色、黑色
products["05"].requests = [
    { ...greyOption },
    { ...blackOption }
];

// 13：黑色、灰色
products["13"].requests = [
    { ...blackOption },
    { ...greyOption }
];
/* =========================================
   SHOPIFY PRODUCT HANDLES
   ========================================= */

const shopifyHandles = {

    "01": "three-pockets-tee",

    "02": "kaki-bowl-long-sleeve",

    "03": "tree-guard-long-sleeve",

    "04": "sauber-c9-raglan",

    "05": "snow-leopard-tee",

    "06": "palace-of-toil-long-sleeve",

    "07": "zizhu-tote",

    "09": "nothing-to-hold-waffle-long-sleeve",

    "10": "palace-of-toil-tote",

    "11": "calm-the-wind-long-sleeve",

    "12": "earth-pocket-long-sleeve",

    "13": "aircraft-study-tee",

    "14": "tree-guard-tote",

    "15": "zizhu-long-sleeve",

    "16": "pick-pocket-tee",

    "17": "rosso-alfa-tee"

};

Object.entries(shopifyHandles).forEach(([id, handle]) => {

    if (products[id]) {

        products[id].shopify = handle;

    }

});

/* Shared catalogue for server-rendered page metadata. */
globalThis.KnotWorksProducts = products;
