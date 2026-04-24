const focusify_wrapper = document.querySelector(".focusify-wrapper");

focusify_wrapper.onclick = () => {
    focusify_wrapper.classList.toggle("toggled");
}

tippy('#focusify', {
    content: 'Zen mode',
    inertia: true,
    duration: [272, 0],
    followCursor: 'horizontal',
    interactive: true,
    zIndex: 100,
    animation: 'scale-extreme',
    animateFill: true,
});