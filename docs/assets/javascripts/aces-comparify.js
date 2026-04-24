// Javascript injection in reverse order from admonitions -> comparify
let comparifyTransformation = false;
if (comparifyTransformation == false) {
    comparifyTransformation = true;

    const comparifyElement = document.querySelectorAll('details.comparify');
    for (let sliderIndex = comparifyElement.length - 1; sliderIndex >= 0; --sliderIndex) {
        // Variables of related elements
        const currentElement = comparifyElement[sliderIndex];
        const tabbedBlocks = currentElement.querySelector('.tabbed-content');
        const tabbedLeft = tabbedBlocks.children[0].innerHTML.trim();
        const tabbedRight = tabbedBlocks.children[1].innerHTML.trim();

        const labelBlocks = currentElement.querySelector('.tabbed-labels');
        const labelLeft = labelBlocks.children[0].outerHTML.trim();
        const labelRight = labelBlocks.children[1].outerHTML.trim();
        const labelLeftText = labelLeft.match(/<label for="(.*?)">/)[1];
        const labelRightText = labelRight.match(/<label for="(.*?)">/)[1];

        // Create the new HTML structure
        const newHtml = `
            <summary class="comparify-summary"> 
                ${currentElement.querySelector('summary').innerHTML}    
            </summary>
            <div class="comparify-container">
                <div class="comparify-cursory"> 
                    <label class="comparify-cursory-content" for="${labelLeftText}">
                        <a href="#${labelLeftText}" tabindex="-1">${labelLeft}</a>
                    </label>
                    <label class="comparify-cursory-compare" for="${labelRightText}">
                        <a href="#${labelRightText}" tabindex="-1">${labelRight}</a>
                    </label>
                </div>
                <div class="comparify-underlay">
                    <div class="comparify-content">${tabbedLeft}</div>
                </div>
                <div class="comparify-overlay">
                    <div class="comparify-compare">${tabbedRight}</div>
                </div>
                <div class="comparify-slider" id="slider-${sliderIndex}">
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
const sliderList = document.querySelectorAll('.comparify-slider');
for (let sliderIndex = sliderList.length - 1; sliderIndex >= 0; --sliderIndex) {
    const slider = sliderList[sliderIndex];
    const container = slider.parentNode;
    const comparify = container.parentNode;
    const summary = container.previousElementSibling;

    const overlay = slider.previousElementSibling;
    const underlay = overlay.previousElementSibling;
    const cursory = underlay.previousElementSibling;
    const content = underlay.querySelector('.comparify-content');
    const compare = overlay.querySelector('.comparify-compare');
    const thumb = slider.querySelector('.comparify-thumb');

    const sliderOpenContent = (event) => {
        event.stopPropagation();
        if (draggedElement === slider) { // Only allow dragging if this is the currently dragged element
            // Getting the slider
            let posX = comparifyWidth - sliderWidth / 2;;
            let comparifyWidth = container.offsetWidth;
            let sliderWidth = slider.offsetWidth;

            // Allow the slider to drag
            slider.style.left = (posX) + 'px';
            overlay.style.width = (slider.offsetLeft + sliderWidth / 2) + 'px';
            compare.style.width = (container.offsetWidth) + 'px';
            content.style.width = (container.offsetWidth) + 'px';
        }
    };

    const sliderOpenCompare = (event) => {
        event.stopPropagation();
        if (draggedElement === slider) { // Only allow dragging if this is the currently dragged element
            // Getting the slider
            let posX = sliderWidth / 2;
            let comparifyWidth = container.offsetWidth;
            let sliderWidth = slider.offsetWidth;

            // Allow the slider to drag
            slider.style.left = (posX) + 'px';
            overlay.style.width = (slider.offsetLeft + sliderWidth / 2) + 'px';
            compare.style.width = (container.offsetWidth) + 'px';
            content.style.width = (container.offsetWidth) + 'px';
        }
    };

    // Drag Trigger Function: [Click]
    const sliderDragTrigger = (event) => {
        draggedElement = slider;
        container.style.userSelect = "none";
        summary.style.userSelect = "none";
        cursory.style.userSelect = "none";
        slider.classList.add('active');
    };

    // Drag Function: [Hold]
    const sliderDragging = (event) => {
        if (draggedElement === slider) { // Only allow dragging if this is the currently dragged element
            // Getting the slider
            let posX = event.clientX - container.getBoundingClientRect().left;
            let comparifyWidth = container.offsetWidth;
            let sliderWidth = slider.offsetWidth;
            if (posX <= sliderWidth / 2) { // Left Most
                posX = sliderWidth / 2;
            } else if (posX >= comparifyWidth - sliderWidth / 2) { // Right Most
                posX = comparifyWidth - sliderWidth / 2;
            }

            // Allow the slider to drag
            slider.style.left = (posX) + 'px';
            overlay.style.width = (slider.offsetLeft + sliderWidth / 2) + 'px';
            compare.style.width = (container.offsetWidth) + 'px';
            content.style.width = (container.offsetWidth) + 'px';
        }
    };

    // Drop Function: [Release]
    const sliderDrop = (event) => {
        if (draggedElement === slider) { // Only release if this is the currently dragged element
            draggedElement = null;
            container.style.userSelect = "auto";
            summary.style.userSelect = "auto";
            cursory.style.userSelect = "auto";
            slider.classList.remove('active');
        }
    };

    // Element Height Update Function: Children.[Interact]
    const updateHeight = (event) => {
        if (content) content.style.height = 'auto';
        if (compare) compare.style.height = 'auto';
        let bothHeight = Math.max(content.offsetHeight, compare.offsetHeight) + cursory.offsetHeight;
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

    /// Add Button Listeners
    // contentCursory.addEventListener('click', sliderOpenContent);
    // contentCursory.addEventListener('mousedown', sliderOpenContent);
    // compareCursory.addEventListener('click', sliderOpenCompare);
    // compareCursory.addEventListener('mousedown', sliderOpenCompare);

    /// Add Dragging Listeners
    slider.addEventListener('mousedown', sliderDragTrigger);
    comparify.addEventListener('mousemove', sliderDragging);
    document.addEventListener('mouseup', sliderDrop);
    document.addEventListener('click', sliderDrop);
    document.addEventListener('dblclick', sliderDrop);

    /// Add Interaction Listeners
    document.addEventListener('mousemove', updateHeight);
    comparify.addEventListener('mousedown', updateHeight);
    comparify.addEventListener('click', updateHeight);
    comparify.addEventListener('mousemove', showThumb);
}
