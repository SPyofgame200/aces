function loadScript(url, callback) {
    const script = document.createElement('script');
    script.src = url;
    script.onload = callback;
    document.head.appendChild(script);
}

// Load markmap-view.js
loadScript('https://unpkg.com/markmap-view@0.14.0/dist/index.min.js', () => {
    // markmap-view.js loaded, now load markmap-lib.js
    loadScript('https://unpkg.com/markmap-lib@0.14.1/dist/browser/index.min.js', () => {
        // markmap-lib.js loaded, now call the markmapSetup() function
        setTimeout(() => {
            markmapSetup();
        }, 272);
    });
});

function markmapSetup() {
    const markmapifyElements = document.querySelectorAll('.markmapify');
    markmapifyElements.forEach(markmapifyElement => {
        updateMarkmapScaling(markmapifyElement);
        // markmapifyElement.addEventListener('click', () => {
        //     updateMarkmapScaling(markmapifyElement);
        // });
        // markmapifyElement.addEventListener('mouseenter', () => {
        //     updateMarkmapScaling(markmapifyElement);
        // });
    });

    const markmapElements = document.querySelectorAll('details.markmap');
    markmapElements.forEach(markmapElement => {
        markmapPrettier();
        markmapElement.addEventListener('click', markmapPrettier);
        markmapElement.addEventListener('scroll', markmapPrettier);
        markmapElement.addEventListener('mousemove', markmapPrettier);
    });
}


function updateMarkmapScaling(markmapifyElement) {
    const markmaps = markmapifyElement.querySelectorAll('.markmap');
    markmaps.forEach(markmap => {
        const gElement = markmap.querySelector('g');
        const markmapX = markmap.__zoom.x;
        const markmapY = markmap.__zoom.y;
        const markmapK = markmap.__zoom.k;

        var trigger = false;
        gElement.style.transition = 'transform 0.27s cubic-bezier(0.1, 0.9, 0.2, 1)';

        function resetPosition() {
            markmap.__zoom.x = markmapX;
            markmap.__zoom.y = markmapY;
            markmap.__zoom.k = markmapK;
            gElement.setAttribute('transform', `translate(${markmap.__zoom.x}, ${markmap.__zoom.y}) scale(${markmap.__zoom.k})`);
        }

        function preventPosition() {
            markmap.__zoom.x = Math.min(Math.max(markmap.__zoom.x, 0), markmapX * 2);
            markmap.__zoom.y = Math.min(Math.max(markmap.__zoom.y, 0), markmapY * 2);
            markmap.__zoom.k = Math.min(Math.max(markmap.__zoom.k, markmapK / 2), markmapK * 2);
            gElement.setAttribute('transform', `translate(${markmap.__zoom.x}, ${markmap.__zoom.y}) scale(${markmap.__zoom.k})`);
        }

        markmap.addEventListener('mousemove', (event) => {
            preventPosition();
        });
        markmap.addEventListener('scroll', (event) => {
            preventPosition();
        });
        markmap.addEventListener('wheel', (event) => {
            preventPosition();
        });
        markmap.addEventListener('mousewheel', (event) => {
            preventPosition();
        });
        markmap.addEventListener('DOMMouseScroll', (event) => {
            preventPosition();
        });
        markmap.addEventListener('mouseleave', (event) => {
            resetPosition();
        });
        markmap.addEventListener('mouseenter', (event) => {
            resetPosition();
            gElement.style.userSelect = 'auto';
        });
        markmap.addEventListener('mousedown', (event) => {
            event.stopimmediatepropagation();
            preventPosition();
            gElement.style.userSelect = 'none';
        });
        markmap.addEventListener('click', (event) => {
            resetPosition();
            gElement.style.userSelect = 'auto';
        });
        markmap.addEventListener('mouseup', (event) => {
            preventPosition();
            gElement.style.userSelect = 'auto';
        });
    });
}

// Function to handle click and scroll events
function markmapPrettier() {
    // Get all path and g elements with data-depth attribute within current ".markmap" element
    const elements = this.querySelectorAll('path[data-depth], g[data-depth]');

    // Loop through each element
    elements.forEach(element => {
        // Get the data-depth attribute value
        const depth = element.getAttribute('data-depth');

        // Set stroke-width based on data-depth value
        switch (depth) {
            case '0':
                element.setAttribute('stroke-width', '8.9');
                break;
            case '1':
                element.setAttribute('stroke-width', '5.5');
                break;
            case '2':
                element.setAttribute('stroke-width', '3.4');
                break;
            case '3':
                element.setAttribute('stroke-width', '2.1');
                break;
            case '4':
                element.setAttribute('stroke-width', '1.3');
                break;
            case '5':
                element.setAttribute('stroke-width', '0.8');
                break;
            case '6':
                element.setAttribute('stroke-width', '0.5');
                break;
            default:
                // Set default stroke-width value for other data-depth values
                element.setAttribute('stroke-width', '1');
                break;
        }
    });

    // Get all line elements within current ".markmap" element
    const lineElements = this.querySelectorAll('g.markmap-node line');

    // Loop through each line element
    lineElements.forEach(lineElement => {
        // Get the data-depth attribute value from the parent g element
        const depth = lineElement.parentNode.getAttribute('data-depth');

        // Set stroke-width based on data-depth value
        switch (depth) {
            case '0':
                lineElement.setAttribute('stroke-width', '8.9');
                break;
            case '1':
                lineElement.setAttribute('stroke-width', '5.5');
                break;
            case '2':
                lineElement.setAttribute('stroke-width', '3.4');
                break;
            case '3':
                lineElement.setAttribute('stroke-width', '2.1');
                break;
            case '4':
                lineElement.setAttribute('stroke-width', '1.3');
                break;
            case '5':
                lineElement.setAttribute('stroke-width', '0.8');
                break;
            case '6':
                lineElement.setAttribute('stroke-width', '0.5');
                break;
            default:
                // Set default stroke-width value for other data-depth values
                lineElement.setAttribute('stroke-width', '1');
                break;
        }
    });
}

function outerHTMLmarkmapSetup() {
    function scaleLimit(event) {
        event.preventDefault();

        const delta = event.deltaY > 0 ? -0.1 : 0.1; // Change the scaling factor based on wheel direction
        const newScale = scale + delta;

        // Apply maximum and minimum scale limits
        const maxScale = 2; // Set the maximum scale limit
        const minScale = 0.1; // Set the minimum scale limit
        const clampedScale = Math.max(minScale, Math.min(maxScale, newScale));
        scale = clampedScale;
        markmap.__zoom.k = 1;

        // Update posX and posY based on current transform value
        const currentTransform = gElement.getAttribute('transform');
        const translateMatch = currentTransform.match(/translate\(([^)]+)\)/);
        if (translateMatch) {
            const translateValues = translateMatch[1].split(',');
            posX = parseFloat(translateValues[0]);
            posY = parseFloat(translateValues[1]);
        }

        gElement.setAttribute('transform', `translate(${posX}, ${posY}) scale(${clampedScale})`);
        console.log('Scale:', scale); // Log the current scale value
    }
    markmap.removeEventListener('wheel', scaleLimit);
    markmap.removeEventListener('scroll', scaleLimit);
    markmap.addEventListener('wheel', scaleLimit, { passive: false });
    markmap.addEventListener('scroll', scaleLimit, { passive: false });
    markmap.addEventListener('mouseenter', scaleLimit, { passive: false }); // Add mouseenter event listener
}
