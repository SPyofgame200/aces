(function () {
    const container = document.querySelector(".footer-bubble");

    const animateBubble = x => {
        const bubble = document.createElement("div");
        bubble.className = "bubble";
        bubble.style.left = `${x}px`;
        container.appendChild(bubble);
        setTimeout(() => {
            if (container.contains(bubble)) {
                container.removeChild(bubble);
            }
        }, 2702);
    };

    const isFooterMetaTypesetVisible = () => {
        const footerMetaTypeset = document.querySelector('.md-footer__inner');
        if (!footerMetaTypeset) {
            return false; // Element not found
        }
        const style = window.getComputedStyle(footerMetaTypeset);
        if (style.display === 'none' || style.visibility === 'hidden') {
            return false; // Element is hidden
        }
        const rect = footerMetaTypeset.getBoundingClientRect();
        if (rect.top < 0 || rect.left < 0 || rect.bottom > window.innerHeight || rect.right > window.innerWidth) {
            return false; // Element is not in the viewport
        }
        return true; // Element is visible
    };

    const hideAllBubbles = () => {
        while (container.firstChild) {
            container.removeChild(container.firstChild);
        }
    };

    const checkFooterVisibilityAndHideBubbles = () => {
        if (!isFooterMetaTypesetVisible()) {
            hideAllBubbles();
        }
    };

    window.onmousemove = e => {
        if (isFooterMetaTypesetVisible()) {
            animateBubble(e.clientX);
        }
    };

    // Check footer visibility on window scroll and resize
    window.addEventListener('scroll', checkFooterVisibilityAndHideBubbles);
    window.addEventListener('resize', checkFooterVisibilityAndHideBubbles);

    // Initial check
    checkFooterVisibilityAndHideBubbles();
})();
