// Javascript injection in reverse order from admonitions -> comparify
let comparifyTransformation = false;
if (comparifyTransformation == false) {
    comparifyTransformation = true;

    const comparifyElement = document.querySelectorAll('details.comparify');
    for (let handleIndex = comparifyElement.length - 1; handleIndex >= 0; --handleIndex) {
        // Variables of related elements
        const currentElement = comparifyElement[handleIndex];
        const tabbedBlocks = currentElement.querySelector('.tabbed-content');
        const alphacurrentElements = tabbedBlocks.children[0].innerHTML.trim();
        const betacurrentElements = tabbedBlocks.children[1].innerHTML.trim();

        // Create the new HTML structure
        const newHtml = `
            <summary class="comparify-summary"> 
                ${currentElement.querySelector('summary').innerHTML}    
            </summary>
            <div class="comparify-container">
                <div class="comparify-content">${alphacurrentElements}</div>
                <div class="comparify-overlay">
                    <div class="comparify-compare">${betacurrentElements}</div>
                </div>
                <div class="comparify-handle" id="handle-${handleIndex}">
                    <div class="comparify-thumb"> </div>
                </div>
            </div>
        `;

        // Replace the original HTML structure with the new one
        currentElement.innerHTML = newHtml;
        currentElement.classList.add('comparify');
        const container = currentElement.querySelector('.comparify-container');
        const content = container.querySelector('.comparify-content');
        const compare = container.querySelector('.comparify-compare');
        container.style.height = Math.max(content.offsetHeight, compare.offsetHeight) + 'px';
    };
}

// Interactive Slider for Comparison
let draggedElement = null;
const handleList = document.querySelectorAll('.comparify-handle');
for (let handleIndex = handleList.length - 1; handleIndex >= 0; --handleIndex) {
    const handle = handleList[handleIndex];
    const container = handle.parentNode;
    const comparify = container.parentNode;
    const overlay = handle.previousElementSibling;
    const content = overlay.previousElementSibling;
    const summary = content.previousElementSibling;
    const compare = overlay.querySelector('.comparify-compare');
    const thumb = handle.querySelector('.comparify-thumb');

    // Drag Trigger Function: [Click]
    const handleDragTrigger = (event) => {
        event.stopPropagation();
        draggedElement = handle;
        container.style.userSelect = "none";
        if (summary) summary.style.userSelect = "none";
        handle.classList.add('active');
    };

    // Drag Function: [Hold]
    const handleDragging = (event) => {
        event.stopPropagation();
        if (draggedElement === handle) { // Only allow dragging if this is the currently dragged element
            // Getting the slider
            let posX = event.clientX - container.getBoundingClientRect().left;
            let comparifyWidth = container.offsetWidth;
            let handleWidth = handle.offsetWidth;
            if (posX <= handleWidth / 2) { // Left Most
                posX = handleWidth / 2;
            } else if (posX >= comparifyWidth - handleWidth / 2) { // Right Most
                posX = comparifyWidth - handleWidth / 2;
            }

            // Allow the slider to drag
            handle.style.left = (posX) + 'px';
            overlay.style.width = (handle.offsetLeft + handleWidth / 2) + 'px';
            compare.style.width = (container.offsetWidth) + 'px';
            content.style.width = (container.offsetWidth) + 'px';
        }
    };

    // Drop Function: [Release]
    const handleDrop = (event) => {
        event.stopPropagation();
        if (draggedElement === handle) { // Only release if this is the currently dragged element
            draggedElement = null;
            container.style.userSelect = "auto";
            if (summary) summary.style.userSelect = "auto";
            handle.classList.remove('active');
        }
    };

    // Element Height Update Function: Children.[Interact]
    const updateHeight = (event) => {
        event.stopPropagation();
        content.style.height = 'auto';
        compare.style.height = 'auto';
        let bothHeight = Math.max(content.offsetHeight, compare.offsetHeight);
        container.style.transition = 'height 0.5s ease-out background 0.5s ease-in-out';
        content.style.transition = 'height 0.5s ease-in background 0.5s ease-in-out';
        compare.style.transition = 'height 0.5s ease-in background 0.5s ease-in-out';
        container.style.height = (bothHeight) + 'px';
        content.style.height = (bothHeight) + 'px';
        compare.style.height = (bothHeight) + 'px';
    };

    // Slider Animation: [Interact]
    const showThumb = (event) => {
        const mouseY = event.clientY - container.getBoundingClientRect().top - thumb.offsetHeight / 2;
        thumb.style.top = `${mouseY}px`;
    }

    /// Add Listeners
    handle.addEventListener('mousedown', handleDragTrigger);
    comparify.addEventListener('mousemove', handleDragging);
    document.addEventListener('mouseup', handleDrop);
    document.addEventListener('click', handleDrop);
    document.addEventListener('dblclick', handleDrop);
    comparify.addEventListener('mousemove', updateHeight);
    comparify.addEventListener('mousemove', showThumb);
    handle.addEventListener('mouseenter', showThumb);
    handle.addEventListener('mousedown', showThumb);
    handle.addEventListener('click', showThumb);
}
