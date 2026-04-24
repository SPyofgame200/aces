// Javascript injection in reverse order from admonitions -> sliderify
let sliderifyTransformation = false;
if (sliderifyTransformation == false) {
    sliderifyTransformation = true;

    const sliderifyElement = document.querySelectorAll('details.sliderify');
    for (let sliderifyIndex = sliderifyElement.length - 1; sliderifyIndex >= 0; --sliderifyIndex) {
        // Variables of related elements
        const currentElement = sliderifyElement[sliderifyIndex];
        const tabbedContent = currentElement.querySelector('.tabbed-content');
        const tabbedBlock = tabbedContent.querySelectorAll('.tabbed-block');

        // Create the new HTML structure
        currentElement.innerHTML = `
                <div class="sliderify">
                <div class="sliderify__wrp swiper-wrapper">
                <div class="sliderify__item swiper-slide">
                    <div class="sliderify__img">
                    
                    <img src="https://res.cloudinary.com/muhammederdem/image/upload/q_60/v1535759872/kuldar-kalvik-799168-unsplash.webp" alt="">
                    </div>
                    <div class="sliderify__content">
                    <span class="sliderify__code">26 December 2019</span>
                    <div class="sliderify__title">Lorem Ipsum Dolor</div>
                    <div class="sliderify__text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae voluptate repellendus magni illo ea animi? </div>
                    <a href="#" class="sliderify__button">READ MORE</a>
                    </div>
                </div>
                <div class="sliderify__item swiper-slide">
                    <div class="sliderify__img">
                    <img src="https://res.cloudinary.com/muhammederdem/image/upload/q_60/v1535759871/jason-leung-798979-unsplash.webp" alt="">
                    </div>
                    <div class="sliderify__content">
                    <span class="sliderify__code">26 December 2019</span>
                    <div class="sliderify__title">Lorem Ipsum Dolor2</div>
                    <div class="sliderify__text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae voluptate repellendus magni illo ea animi?</div>
                    <a href="#" class="sliderify__button">READ MORE</a>
                    </div>
                </div>
                
                <div class="sliderify__item swiper-slide">
                    <div class="sliderify__img">
                    <img src="https://res.cloudinary.com/muhammederdem/image/upload/q_60/v1535759871/alessandro-capuzzi-799180-unsplash.webp" alt="">
                    </div>
                    <div class="sliderify__content">
                    <span class="sliderify__code">26 December 2019</span>
                    <div class="sliderify__title">Lorem Ipsum Dolor</div>
                    <div class="sliderify__text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Recusandae voluptate repellendus magni illo ea animi?</div>
                    <a href="#" class="sliderify__button">READ MORE</a>
                    </div>
                </div>
                
                </div>
                <div class="sliderify__pagination"></div>
            </div>
        `;


        for (let tabIndex = 0; tabIndex < tabbedBlock.length; ++tabIndex) {
            const tabbedElement = tabbedBlock[tabIndex];

        }
    };
}