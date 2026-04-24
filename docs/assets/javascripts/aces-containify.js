const detailsElements = document.querySelectorAll('.containify');
const reversedArray = Array.from(detailsElements).reverse();
reversedArray.forEach(detailsElement => {
    const containerDiv = document.createElement('div');
    containerDiv.classList.add('containify');

    const containerInnerDiv = document.createElement('div');
    containerInnerDiv.classList.add('containify-container');
    
    const closeDiv = document.createElement('div');
    closeDiv.classList.add('containify-close');
    
    const representDiv = document.createElement('div');
    representDiv.classList.add('containify-represent');
    
    const summaryElement = detailsElement.querySelector('summary');
    const title = summaryElement.textContent.trim();
    const htmlIcon = title.split(' ')[0];
    const iconSpan = document.createElement('span');
    iconSpan.textContent = htmlIcon;
    iconSpan.classList.add('containify-icon');
    representDiv.appendChild(iconSpan);
    
    const titleElement = document.createElement('div');
    titleElement.classList.add('containify-title');
    titleElement.textContent = title.substring(htmlIcon.length + 1); // Remove the HTML_icon from the title
    representDiv.appendChild(titleElement);
    closeDiv.appendChild(representDiv);
    containerInnerDiv.appendChild(closeDiv);
    
    const openDiv = document.createElement('div');
    openDiv.classList.add('containify-open');
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('containify-content');
    for (let i = 0; i < detailsElement.childNodes.length; i++) {
        const childNode = detailsElement.childNodes[i];
        if (childNode !== summaryElement) {
            contentDiv.appendChild(childNode.cloneNode(true));
        }
    }
    openDiv.appendChild(contentDiv);
    containerInnerDiv.appendChild(openDiv);
    containerDiv.appendChild(containerInnerDiv);
    detailsElement.parentNode.replaceChild(containerDiv, detailsElement);
});
