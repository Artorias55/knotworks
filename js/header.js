/* Synchronous insertion keeps the shared header in the initial document layout. */
(() => {
    const header = document.currentScript.parentElement;
    const page = document.body.dataset.page;
    const current = name => page === name ? ' class="current" aria-current="page"' : '';
    header.innerHTML = `
        <nav class="navigation nav-left">
            <a href="./works.html"${current('works')}>works</a>
            <a href="./posts.html"${current('posts')}>posts</a>
        </nav>
        <a class="header-logo" href="./index.html"><img src="./knotworks/logo.PNG" alt="Knot Works"></a>
        <nav class="navigation nav-right">
            <a href="./aboutus.html"${current('aboutus')}>about us</a>
            <a href="#" data-cart-open>bag (<span data-cart-count>0</span>)</a>
        </nav>`;
})();
