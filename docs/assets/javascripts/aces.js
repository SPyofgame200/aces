// var metaViewport = document.createElement('meta');
// metaViewport.setAttribute('name', 'viewport');
// metaViewport.setAttribute('content', 'width=device-width, initial-scale=1.00, minimum-scale=0.50, maximum-scale=2.00');
// document.head.appendChild(metaViewport);
// document.documentElement.style.setProperty('--webkit-min-zoom', '50%', 'important'); // Set the minimum zoom level to 50%
// document.documentElement.style.setProperty('--webkit-max-zoom', '200%', 'important'); // Set the maximum zoom level to 200%

/* Header */
/* ====== */

tippy('#myButton', {
    content: "I'm a Tippy tooltip!",
});

var mdHeader = document.querySelector('.md-header');
var mdSubHead = document.createElement('div');
mdSubHead.classList.add('md-subhead');
mdHeader.insertBefore(mdSubHead, mdHeader.firstChild);

// // Make Custom Scrollbar for certain themes
// var scrollbarTotal = document.createElement('div');
// var scrollbarTrack = document.createElement('div');
// var scrollbarThumb = document.createElement('div');
// scrollbarTotal.classList.add('scrollbar-total');
// scrollbarTrack.classList.add('scrollbar-track');
// scrollbarThumb.classList.add('scrollbar-thumb');
// scrollbarTrack.appendChild(scrollbarThumb);
// scrollbarTotal.appendChild(scrollbarTrack);
// mdParallax.insertBefore(scrollbarTotal, mdParallax.firstChild);


/* Footer */
/* ====== */

// // Make effect
// const mdFooter = document.querySelector('.md-footer');
// const bubbles = document.createElement('div');
// bubbles.classList.add('bubbles');
// mdFooter.appendChild(bubbles);

// for (let i = 0; i < 128; i++) {
//     const bubble = document.createElement('div');
//     bubble.classList.add('bubble');
//     bubble.style.setProperty('--size', `${2 + Math.random() * 4}rem`);
//     bubble.style.setProperty('--distance', `${6 + Math.random() * 4}rem`);
//     bubble.style.setProperty('--position', `${-5 + Math.random() * 110}%`);
//     bubble.style.setProperty('--time', `${2 + Math.random() * 2}s`);
//     bubble.style.setProperty('--delay', `${-1 * (2 + Math.random() * 2)}s`);
//     bubbles.appendChild(bubble);
// }

// Make the footer stay below
const contentInner = document.querySelector('.md-content__inner');
const mdFeedback = document.querySelector('.md-feedback');
const contentHeight = contentInner.getBoundingClientRect().height;
const viewportHeight = window.innerHeight;
const contentHeightPercentage = (contentHeight / viewportHeight) * 100;
mdFeedback.style.marginTop = Math.max(0, 42 - contentHeightPercentage) + 'vh';


// scrollbarTrack.addEventListener('scroll', function() {
//   var scrollPercentage = (scrollbarTrack.scrollTop + scrollbarTrack.clientHeight) / scrollbarTrack.scrollHeight * 100;
//   scrollbarThumb.style.backgroundColor = 'hsl(' + scrollPercentage + ', 100%, 50%)';
// });

// const mdPrefCont1 = document.createElement('div');
// const mdPrefCont2 = document.createElement('div');
// const mdPrefCont3 = document.createElement('div');
// const mdMain = document.querySelector('.md-container');
// const mdSuffCont1 = document.createElement('div');
// const mdSuffCont2 = document.createElement('div');
// const mdSuffCont3 = document.createElement('div');
// mdPrefCont1.classList.add('md-parallax1');
// mdPrefCont2.classList.add('md-parallax2');
// mdPrefCont3.classList.add('md-parallax3');
// mdSuffCont3.classList.add('md-xallarap3');
// mdSuffCont2.classList.add('md-xallarap2');
// mdSuffCont1.classList.add('md-xallarap1');
// while (mdMain.children.length > 0) {
//   const childElement = mdMain.children[0];
//   mdSuffCont3.appendChild(childElement);
// }
// document.body.appendChild(mdPrefCont3);
// mdPrefCont3.appendChild(mdPrefCont2);
// mdPrefCont2.appendChild(mdPrefCont1);
// mdPrefCont1.appendChild(mdMain);
// mdPrefCont1.appendChild(mdMain);
// mdMain.appendChild(mdSuffCont1);
// mdSuffCont1.appendChild(mdSuffCont2);
// mdSuffCont2.appendChild(mdSuffCont3);
// Select the header