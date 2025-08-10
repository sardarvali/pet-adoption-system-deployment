function loadComponents() {
    // Since components.js is in assets/js/, we need to go up to public directory first
    const scriptPath = document.currentScript.src;
    const isInPagesDir = window.location.pathname.includes('/pages/');
    let pathToRoot = isInPagesDir ? '../' : '';
    
    // Load header
    fetch(`${pathToRoot}components/header.html`)
        .then(response => response.text())
        .then(data => {
            document.getElementById('header-placeholder').innerHTML = data;
            // Clean up header structure
            const header = document.getElementById('header-placeholder');
            const nav = header.querySelector('nav');
            if (nav) {
                header.innerHTML = nav.outerHTML;
            }
            
            // Update navigation links after header is loaded
            updateNavigationLinks(pathToRoot);
        })
        .catch(error => console.error('Error loading header:', error));

    // Load footer
    fetch(`${pathToRoot}components/footer.html`)
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer-placeholder').innerHTML = data;
            // Clean up footer structure
            const footer = document.getElementById('footer-placeholder');
            const footerContent = footer.querySelector('footer');
            if (footerContent) {
                footer.innerHTML = footerContent.outerHTML;
            }
        })
        .catch(error => console.error('Error loading footer:', error));
}

function updateNavigationLinks(prefix) {
    // Update dropdown items
    document.querySelectorAll('.dropdown-item').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('/')) {
            link.href = prefix + href.substring(1);
        }
    });

    // Update brand logo
    const brand = document.querySelector('.navbar-brand');
    if (brand) {
        brand.href = prefix || '/';
    }

    // Update authentication buttons
    document.querySelectorAll('.auth-buttons a, .user-dropdown a').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('/')) {
            link.href = prefix + href.substring(1);
        }
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', loadComponents);
