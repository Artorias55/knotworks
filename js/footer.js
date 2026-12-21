/* Shared footer content; retain product-specific layout class. */
(() => {
    const footer = document.currentScript.parentElement;
    const product = document.body.dataset.page === 'product';
    const current = name => document.body.dataset.section === name ? ' aria-current="page"' : '';
    footer.innerHTML = `
        <div class="${product ? 'footer-grid' : 'footer-content'}">
            <a class="footer-logo" href="./index.html"><img src="./knotworks/logo.PNG" alt="Knot Works"></a>
            <div class="footer-contact">
                <a href="mailto:info@knotworks.eu">info@knotworks.eu</a>
                <a href="https://www.instagram.com/byknotworks/" target="_blank" rel="noopener noreferrer">@byknotworks</a>
                <div class="footer-location">the Hague,<br>Netherlands</div>
            </div>
            <nav class="footer-links">
                <a href="./shipping.html"${current('shipping')}>shipping &amp; returns</a>
                <a href="./care.html"${current('care')}>care instruction</a>
                <a href="./warranty.html"${current('warranty')}>warranty</a>
            </nav>
        </div>
        <div class="footer-bottom">@knotworks.eu</div>`;
})();
