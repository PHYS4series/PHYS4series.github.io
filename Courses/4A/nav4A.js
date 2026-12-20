document.addEventListener("DOMContentLoaded", () => {
    const sidebarContainer = document.querySelector("#course-sidebar");
    if (!sidebarContainer) return;

    // Find the script tag for nav4A.js to determine path back to the 4A folder
    const scriptTag = document.querySelector('script[src$="nav4A.js"]');
    const scriptSrc = scriptTag ? scriptTag.getAttribute('src') : 'nav4A.js';
    
    // Everything before "nav4A.js" is our base path (e.g., "../")
    const basePath = scriptSrc.replace("nav4A.js", "");

    // -------------- Table of Contents -----------
    // Added flexbox to the h3 to push the ket to the right
    const sidebarHTML = `
        <h3 style="display: flex; justify-content: space-between; align-items: center;">
            <div>
                Classical Mechanics
                <span class="subtitle"> The Birth of Physics </span>
            </div>
            <div style="font-size: 1.5rem; color: #003c88;">$ \\ket{4A} $</div>
        </h3>
        <ul class="sidebar-links">
            <li><a href="${basePath}4a.html" style="font-weight: bold;">Book Draft (PDF)</a></li>
            
            <!-- Chapter Kinematics -->
            <li class="sidebar-category">Kinematics</li>
            <ul class="sidebar-sublinks">
                <li><a href="${basePath}Kinematics/DescriptorsOfMotion.html">Descriptors of Motion</a></li>
            </ul>
            <ul class="sidebar-sublinks">
                <li><a href="${basePath}Kinematics/UniformMotion.html">The Uniform Acceleration Equations</a></li>
            </ul>
            <ul class="sidebar-sublinks">
                <li><a href="${basePath}Kinematics/CircularMotion.html">Uniform Circular Motion</a></li>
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