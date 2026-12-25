import "./js/products.js";

const catalogue = globalThis.KnotWorksProducts;
const origin = "https://knotworks.eu";
const esc = s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);

function meta(title,desc,url,img,alt){return [
`<title>${esc(title)}</title>`,
`<meta name="description" content="${esc(desc)}">`,
`<link rel="canonical" href="${esc(url)}">`,
`<meta property="og:type" content="website">`,
`<meta property="og:site_name" content="Knot Works">`,
...["title","description","url","image","image:alt"].map((k,i)=>`<meta property="og:${k}" content="${esc([title,desc,url,img,alt][i])}">`),
`<meta name="twitter:card" content="summary_large_image">`,
...["title","description","image"].map((k,i)=>`<meta name="twitter:${k}" content="${esc([title,desc,img][i])}">`)
].map(x=>"    "+x).join("\n")}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (!["/product", "/product.html"].includes(url.pathname) ||
            !["GET", "HEAD"].includes(request.method)) {
            return env.ASSETS.fetch(request);
        }
        if (url.pathname === "/product.html") {
            url.pathname = "/product";
            return Response.redirect(url, 301);
        }
        const id = (url.searchParams.get("id") || "08").padStart(2, "0");
        const product = Object.hasOwn(catalogue, id) ? catalogue[id] : null;
        // Missing catalogue entries use the same branded 404 as missing pages.
        if (!product) {
            const errorURL = new URL("/404", url);
            const page = await env.ASSETS.fetch(new Request(errorURL, { method: "GET" }));
            if ((page.status === 200 || page.status === 404) &&
                page.headers.get("content-type")?.includes("text/html")) {
                const headers = new Headers(page.headers);
                for (const header of ["content-length", "content-encoding", "etag", "last-modified"]) headers.delete(header);
                headers.set("cache-control", "no-cache");
                headers.set("x-robots-tag", "noindex");
                return new Response(request.method === "HEAD" ? null : await page.text(), {
                    status: 404,
                    headers
                });
            }
        }
        const templateURL = new URL(url);
        templateURL.search = "";
        const response = await env.ASSETS.fetch(new Request(templateURL, { method: "GET" }));
        if (response.status !== 200 || !response.headers.get("content-type")?.includes("text/html")) return response;
        const html = await response.text();
        const headers = new Headers(response.headers);
        for (const header of ["content-length", "content-encoding", "etag", "last-modified"]) headers.delete(header);
        headers.set("cache-control", "no-cache");
        const title = product ? product.name + " — Knot Works" : "Product not found — Knot Works";
        const desc = product ? product.name + ", from Series 01 by Knot Works in The Hague." : "This Knot Works piece could not be found.";
        const image = origin + "/knotworks/" + (product ? "product-" + id + ".webp" : "logo.PNG");
        const metadata = meta(title, desc, origin + "/product?id=" + encodeURIComponent(id), image, product?.name || "Knot Works") + (product ? "" : '\n    <meta name="robots" content="noindex">');
        return new Response(request.method === "HEAD" ? null : html.replace(
            /<!-- PRODUCT_META_START -->[\s\S]*?<!-- PRODUCT_META_END -->/,
            () => metadata
        ), { status: product ? 200 : 404, headers });
    }
};
