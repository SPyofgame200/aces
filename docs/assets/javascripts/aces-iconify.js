const logoContainer = document.querySelector('.md-header__button.md-logo');
const logoImage = logoContainer.querySelector('img');
const iconifyStructure = `
<div class="iconify">
 <div class="iconify_wrapper">
    <div class="iconify_box">
      <div class="iconify_box-inner">
        <div class="iconify_bar"></div>
        <div class="iconify_bar"></div>
        <div class="iconify_bar"></div>
        <div class="iconify_bar"></div>
        <img class="iconify_img" alt="${logoImage.alt}" src="${logoImage.src}">
      </div>
    </div>
 </div>
</div>
`;
// Replace the original <img> tag with the new iconify structure
logoContainer.innerHTML = iconifyStructure;
