document.addEventListener("DOMContentLoaded", () => {
    // 1. Find this script to determine the root path dynamically
    const scriptTag = document.querySelector('script[src$="nav.js"]');
    const scriptSrc = scriptTag ? scriptTag.getAttribute('src') : 'nav.js';
    
    // Everything before "nav.js" is our path to the root (e.g., "../../../")
    const root = scriptSrc.replace("nav.js", "");

    const navHTML = `
        <nav class="navbar">
            <div class="nav-container">
                <a href="${root}index.html" class="logo">Physics  $\\ket{4} $  Series</a>
                <ul class="nav-links">
                    <li><a href="${root}Courses/4A/4a.html">$ \\ket{4A} $</a></li>
                    <li><a href="${root}Courses/4B/4b.html">$ \\ket{4B} $</a></li>
                    <li><a href="${root}Courses/4C/4c.html">$ \\ket{4C} $</a></li>
                    <li><a href="${root}Courses/4D/4d.html">$ \\ket{4D} $</a></li>
                    <li><a href="${root}Courses/4E/4e.html">$ \\ket{4E} $</a></li>
                </ul>
            </div>
        </nav>
    `;

    document.body.insertAdjacentHTML("afterbegin", navHTML);

    // Tell MathJax to process the newly injected kets
    function renderNavMath() {
        if (window.MathJax && window.MathJax.typesetPromise) {
            const navElement = document.querySelector('.navbar');
            window.MathJax.typesetPromise([navElement]).catch((err) => console.log('MathJax error:', err));
        } else {
            setTimeout(renderNavMath, 100);
        }
    }
    
    renderNavMath();
});