const backToTop = document.getElementById("myBtn");

function topFunction() {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector(".monogram").focus({ preventScroll: true });
}

if (backToTop) {
    const updateBackToTop = () => {
        backToTop.hidden = window.scrollY <= window.innerHeight
            && document.activeElement !== backToTop;
    };

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    backToTop.addEventListener("blur", updateBackToTop);
    updateBackToTop();
}
