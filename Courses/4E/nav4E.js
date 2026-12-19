document.addEventListener("DOMContentLoaded", () => {
    const sidebarContainer = document.querySelector("#course-sidebar");
    if (!sidebarContainer) return;

    // Find the script tag for nav4E.js to determine path back to the 4E folder
    const scriptTag = document.querySelector('script[src$="nav4E.js"]');
    const scriptSrc = scriptTag ? scriptTag.getAttribute('src') : 'nav4E.js';
    
    // Everything before "nav4E.js" is our base path (e.g., "../")
    const basePath = scriptSrc.replace("nav4E.js", "");

    // -------------- Table of Contents -----------
    // Added flexbox to the h3 to push the ket to the right
    const sidebarHTML = `
        <h3 style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                Quantum Mechanics
                <span class="subtitle"> Intuition Beyond Perception </span>
            </div>
            <div style="font-size: 1.5rem; color: #003c88;">$ \\ket{4E} $</div>
        </h3>
        <ul class="sidebar-links">
            <li><a href="${basePath}4e.html" style="font-weight: bold;">Book Draft (PDF)</a></li>
            
            <!-- Chapter The Wave Formulation of Quantum Mechanics -->
            <li class="sidebar-category">The Wave Formulation of Quantum Mechanics</li>
            <ul class="sidebar-sublinks">
                <li><a href="${basePath}WaveFormulation/TheWaveEquation.html">The Wave Equation and Continuous Representations</a></li>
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