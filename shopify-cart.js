/* =========================
   SHOPIFY API
========================= */

async function shopifyRequest(query, variables = {}) {

    const response = await fetch(

        `https://${SHOPIFY_CONFIG.storeDomain}/api/2026-10/graphql.json`,

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "X-Shopify-Storefront-Access-Token":
                    SHOPIFY_CONFIG.publicAccessToken

            },

            body: JSON.stringify({

                query,

                variables

            })

        }

    );

    const result = await response.json();

    if (!response.ok || result.errors?.length) {

        throw new Error(

            result.errors?.[0]?.message ||

            `Shopify API error: ${response.status}`

        );

    }

    return result.data;

}


/* =========================
   读取全部 Shopify 商品
========================= */

async function listShopifyProducts() {

    const query = `

        query {

            products(first: 50) {

                nodes {

                    title

                    handle

                    variants(first: 50) {

                        nodes {

                            id

                            title

                            availableForSale

                            price {

                                amount

                                currencyCode

                            }

                        }

                    }

                }

            }

        }

    `;

    const data = await shopifyRequest(query);

    const list = data.products.nodes.flatMap(

        product =>

            product.variants.nodes.map(variant => ({

                product: product.title,

                variant: variant.title,

                variantId: variant.id,

                price: variant.price.amount,

                currency: variant.price.currencyCode,

                available: variant.availableForSale

            }))

    );

    console.table(list);

    return list;

}


/* =========================
   创建测试购物车
========================= */

async function createShopifyCheckout(variantId) {

    const mutation = `

        mutation CreateCart($variantId: ID!) {

            cartCreate(

                input: {

                    lines: [

                        {

                            merchandiseId: $variantId

                            quantity: 1

                        }

                    ]

                }

            ) {

                cart {

                    checkoutUrl

                    totalQuantity

                }

                userErrors {

                    message

                }

            }

        }

    `;

    const data = await shopifyRequest(

        mutation,

        { variantId }

    );

    const result = data.cartCreate;

    if (result.userErrors.length) {

        throw new Error(

            result.userErrors[0].message

        );

    }

    if (
        !result.cart?.checkoutUrl ||
        result.cart.totalQuantity < 1
    ) {

        throw new Error(
            "Unable to add this product to the cart."
        );

    }

    return result.cart.checkoutUrl;

}


/* =========================
   ADD TO CART BUTTON
========================= */

document.addEventListener(

    "knotworks:add-to-cart",

    async event => {

        const productId = event.detail.id;

        const product = products[productId];

        const variantId = product.shopifyVariantId;

        if (
            !variantId ||
            !/^gid:\/\/shopify\/ProductVariant\/\d+$/.test(variantId)
        ) {

            alert(
                "This product has not been connected to Shopify yet."
            );

            return;

        }

        const button = document.querySelector(

            "#buy-options .action-button"

        );

        if (button) {

            if (button.disabled) return;

            button.disabled = true;

            button.textContent = "loading...";

        }

        try {

            const checkoutUrl =

                await createShopifyCheckout(variantId);

            window.location.href = checkoutUrl;

        } catch (error) {

            console.error(error);

            alert(error.message);

            if (button) {

                button.disabled = false;

                button.textContent = "add to cart";

            }

        }

    }

);