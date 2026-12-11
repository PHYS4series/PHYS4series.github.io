document.addEventListener("DOMContentLoaded", () => {
    const footer = document.querySelector("#footer");

    if (!footer) return;

    const year = new Date().getFullYear();

    footer.innerHTML = `
        <footer>
            <div class="footer-content">

            <div class="social-links">
                    <a href="https://www.youtube.com/@PHYS4Series"
                       target="_blank"
                       aria-label="YouTube">
                        <i class="fab fa-youtube"></i>
                    </a>

                    <a href="https://www.instagram.com/phys4series"
                       target="_blank"
                       aria-label="Instagram">
                        <i class="fab fa-instagram"></i>
                    </a>
                </div>
        
                <p><strong>Standard Disclaimer:</strong></p>

                <p>
                    This website is a work in progress and is updated according
                    to UC San Diego's course offerings for lower-division
                    physics courses intended for physics majors. The material
                    presented here is not intended to replace lectures,
                    assigned coursework, discussion sections, laboratory
                    instruction, or official course resources.
                </p>

                <p>
                    For suggestions, corrections, feedback, or content
                    contributions, please contact us at
                    <a href="mailto:phys4series@gmail.com">
                        phys4series@gmail.com
                    </a>
                </p>

                <p class="copyright">
                    &copy; ${year} Physics 4 Series. All rights reserved.
                </p>

            </div>
        </footer>
    `;
});