let page = 0;
const slider = document.getElementById("slider");
const totalPages = document.querySelectorAll(".page").length;

function updateSlide() {
    slider.style.transform = `translateX(-${page * 100}vw)`;
}

function next() {
    if (page < totalPages - 1) {
        page++;
        updateSlide();
    }
}

function prev() {
    if (page > 0) {
        page--;
        updateSlide();
    }
}