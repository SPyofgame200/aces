/**
 * @file aces-parallax.js
 * @brief Make Background with Parallax Effect for certain themes
**/

// Extract and create .md-parallax... divs
var mdParallax1 = document.createElement('div');
var mdParallax2 = document.createElement('div');
var mdParallax3 = document.createElement('div');
var mdParallax4 = document.createElement('div');
var mdParallax5 = document.createElement('div');
mdParallax1.classList.add('md-parallax1');
mdParallax2.classList.add('md-parallax2');
mdParallax3.classList.add('md-parallax3');
mdParallax4.classList.add('md-parallax4');
mdParallax5.classList.add('md-parallax5');

// Move parallax into .md-main as a background
var mdMain = document.querySelector('.md-main');
var mdParallax = document.createElement('div');
mdParallax.classList.add('md-parallax');
mdParallax.insertBefore(mdParallax1, mdParallax.firstChild);
mdParallax.insertBefore(mdParallax2, mdParallax.firstChild);
mdParallax.insertBefore(mdParallax3, mdParallax.firstChild);
mdParallax.insertBefore(mdParallax4, mdParallax.firstChild);
mdParallax.insertBefore(mdParallax5, mdParallax.firstChild);
while (mdMain.firstChild) { mdParallax.appendChild(mdMain.firstChild); }
mdMain.appendChild(mdParallax);