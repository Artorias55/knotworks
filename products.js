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

                sizes: ["XS", "S", "M", "L", "XL"]

            },

            {

                color: "Dark Red",

                background: "#60303d",

                foreground: "#ffffff",

                sizes: ["XS", "S", "M", "L", "XL"]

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

            details: [
                "product-02-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 03 */

    "03": makeProduct(

        "03",

        "Cloudscape Long Sleeve",

        100,

        {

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

            details: [
                "product-05-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 06 */

    "06": makeProduct(

        "06",

        "Acupuncture Long Sleeve",

        100,

        {

            details: [
                "product-06-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 07 */

    "07": makeProduct(

        "07",

        "Botanical Tote – Cyan",

        40,

        {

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

                    sizes: ["XS", "S", "M", "L", "XL"]

                },

                {

                    color: "Dark Red",

                    background: "#60303d",

                    foreground: "#ffffff",

                    sizes: ["XS", "S", "M", "L", "XL"]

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

            details: [
                "product-09-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 10 */

    "10": makeProduct(

        "10",

        "Acupuncture Patch Tote",

        40,

        {

            details: [
                "product-10-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 11 */

    "11": makeProduct(

        "11",

        "Everyday Objects Long Sleeve",

        100,

        {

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

            details: [
                "product-13-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 14 */

    "14": makeProduct(

        "14",

        "Cloudscape Tote",

        40,

        {

            details: [
                "product-14-detail-01.webp"
            ]

        }

    ),


    /* PRODUCT 15 */

    "15": makeProduct(

        "15",

        "Botanical Long Sleeve – Carmine",

        100,

        {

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

            details: [
                "product-17-detail-01.webp"
            ]

        }

    )

};