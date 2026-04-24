const ellipsisSpan = document.querySelector('label.md-nav__link .md-ellipsis');
const tableOfContent = document.querySelector('.md-nav--primary .md-nav__list');

const tocButton = document.createElement('toc-button');
tocButton.innerText = 'Toggle Table of Content';
tocButton.addEventListener('click', () => {
  tableOfContent.style.display = tableOfContent.style.display === 'none' ? 'block' : 'none';
});

ellipsisSpan.appendChild(tocButton);
