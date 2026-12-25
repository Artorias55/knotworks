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
/* =========================================
   TOTE SIZE
   Tote 包统一均码
   ========================================= */
Object.values(products).forEach(product => {
    if (product.sizeType === "tote") {
        product.piece = {
            ...product.piece,
            size: "One Size"
        };
    }
});
/* =========================================
   PRODUCT DESCRIPTIONS
   单独商品描述（没写的继续用默认描述）
   ========================================= */

const productDescriptions = {

    "02": `
Kaki Bowl Long Sleeve
Series 01 by KnotWorks

Persimmons, dyed with persimmon.
The brown is persimmon dye (Diospyros kaki). The white outlines were drawn in wax by an artisan in Guizhou. Wax keeps the dye out.

The bowl is Jiangnan tubu, a handwoven check.
The white behind is plain undyed cloth.

In Chinese, persimmon (shì) sounds like the word for ”matters“.
A few together wish that everything goes well. Here are five.

Designed and sewn by Hongyang in The Hague. 1 of 1
    `,

    "03": `
Tree Guard Long Sleeve
Series 01 by KnotWorks

A village deep in the mountains of Qiandongnan, Guizhou, more than three hours‘ drive on mountain roads from the nearest town. I was there photographing Miao healers.
The houses climb the slopes one above another, and at the very top stands an enormous tree.
One foggy morning I went out for a walk and suddenly saw it through the mist, standing there, solemn.

From Veiled by Cloud and Mist, a long-term documentary project by @tc2h4 (https://www.instagram.com/tc2h4/)
    `,

    "04": `
Sauber C9 Raglan
A small model car, studied up close. We traced the Sauber C9/88 in three views, with fine dark stitching and a few dots of yellow. Set on an off-white raglan tee with washed red sleeves.
    `,

    "09": `
Nothing to Hold Waffle Long Sleeve
Series 01 by KnotWorks

Part of our Ordinary Days illustrations. We bought a teapot in Ronda and carried it all the way in the motorcycle’s luggage box, where it survived the whole ride without a scratch. Then we got home and found the handle had broken after all. Printed on yellow waffle-knit fabric, whose tiny squares carry the pixel illustration over onto yet another pixel grid.
    `,

    "12": `
Earth Pocket Long Sleeve
Series 01 by KnotWorks

Handmade Miao cotton from Qiannan, Guizhou.
Blue from Chinese rain bell (Strobilanthes cusia).
Yellow from pagoda tree buds (Styphnolobium japonicum).
Black from rust.
Both plants are also used in Chinese medicine.

Only two small pieces of this cloth were left.
The pocket is this wide because we didn‘t want to waste any.

Sewn by Guo in The Hague. 1 of 1
    `,

    "13": `
Aircraft Study Tee
Series 01 by KnotWorks

It started with a toy plane from a flea market. I drew it from the side, above and head-on, the way an engineer might.

The toy seems to take after the Lockheed F-104 Starfighter, a Cold War jet with a needle nose and famously stubby wings. Here it’s a little softer, redrawn in fine white lines.

The study sits on a red patch with raw edges, stitched onto the back of a textured black tee. At the front hem, a small red triangle peeks out, a quiet hint of what’s behind.
    `,

    "17": `
Rosso Alfa Tee
Series 01 by KnotWorks

Part of Ordinary Days illustrations.

I came across this Alfa Romeo Giulia Sprint GTA at a car museum in Düsseldorf and couldn’t quite walk past it.

So I brought it home a simple way, let the red of the fabric be its paint.
    `

};

Object.entries(productDescriptions).forEach(([id, text]) => {

    if (products[id]) {

        products[id].description = text;

    }

});
/* Shared catalogue for server-rendered page metadata. */
globalThis.KnotWorksProducts = products;
