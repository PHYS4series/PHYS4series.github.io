document.addEventListener("DOMContentLoaded", () => {
    const sidebarContainer = document.querySelector("#course-sidebar");
    if (!sidebarContainer) return;

    // Find the script tag for nav4A.js to determine path back to the 4D folder
    const scriptTag = document.querySelector('script[src$="nav4D.js"]');
    const scriptSrc = scriptTag ? scriptTag.getAttribute('src') : 'nav4D.js';
    
    // Everything before "nav4D.js" is our base path (e.g., "../")
    const basePath = scriptSrc.replace("nav4D.js", "");

    // -------------- Table of Contents -----------
    // Added flexbox to the h3 to push the ket to the right
    const sidebarHTML = `
        <h3 style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                Spacetime and Light
                <span class="subtitle"> The Geometric Form of Nature </span>
            </div>
            <div style="font-size: 1.5rem; color: #003c88;">$ \\ket{4D} $</div>
        </h3>
        <ul class="sidebar-links">
            <li><a href="${basePath}4D.html" style="font-weight: bold;">Book Draft (PDF)</a></li>
            
            <!-- Chapter Interference -->
            <li class="sidebar-category"> Interference </li>
            <ul class="sidebar-sublinks">
                <li><a href="${basePath}Interference/FourierTransform.html">The Fourier Transform in Practice</a></li>
            </ul>
        </ul>
    `;
    sidebarContainer.innerHTML = sidebarHTML;

    // Tell MathJax to process the newly injected ket in the sidebar
    function renderSidebarMath() {
        if (window.MathJax && window.MathJax.typesetPromise) {
            // Target only the sidebar container
            window.MathJax.typesetPromise([sidebarContainer]).catch((err) => console.log('MathJax error:', err));
        } else {
            // If MathJax hasn't loaded yet, wait 100ms and try again
            setTimeout(renderSidebarMath, 100);
        }
    }
    
    renderSidebarMath();
});