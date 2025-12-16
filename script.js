document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev');
    const nextBtn = document.getElementById('next');
    const currentCounter = document.getElementById('current-slide');
    const totalCounter = document.getElementById('total-slides');
    const zoomBtn = document.getElementById('zoom-btn');
    const zoomModal = document.getElementById('zoom-modal');
    const zoomedImg = document.getElementById('zoomed-img');
    const zoomClose = document.querySelector('.zoom-close');
    const screenshotImgs = document.querySelectorAll('.screenshot-img');

    let currentIndex = 0;
    let isZoomed = false;
    const totalSlides = slides.length;

    totalCounter.textContent = totalSlides;

    function updateSlide() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index === currentIndex) {
                slide.classList.add('active');
            }
        });
        currentCounter.textContent = currentIndex + 1;
    }

    function nextSlide() {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
            updateSlide();
        }
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlide();
        }
    }

    // Zoom functionality
    function toggleZoom() {
        isZoomed = !isZoomed;
        if (isZoomed) {
            document.body.style.overflow = 'hidden';
            document.querySelector('.presentation-container').style.transform = 'scale(1.5)';
            document.querySelector('.presentation-container').style.transformOrigin = 'center center';
            zoomBtn.textContent = '🔍';
            zoomBtn.title = 'Desactivar zoom';
        } else {
            document.body.style.overflow = '';
            document.querySelector('.presentation-container').style.transform = 'scale(1)';
            zoomBtn.textContent = '🔍';
            zoomBtn.title = 'Activar zoom';
        }
    }

    // Image zoom modal
    function openImageZoom(imgSrc) {
        zoomedImg.src = imgSrc;
        zoomModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeImageZoom() {
        zoomModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Button Listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    zoomBtn.addEventListener('click', toggleZoom);

    // Image click listeners for zoom modal
    screenshotImgs.forEach(img => {
        img.addEventListener('click', () => {
            openImageZoom(img.src);
        });
    });

    // Close modal listeners
    zoomClose.addEventListener('click', closeImageZoom);
    zoomModal.addEventListener('click', (e) => {
        if (e.target === zoomModal) {
            closeImageZoom();
        }
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            if (!zoomModal.classList.contains('active')) {
                nextSlide();
            }
        } else if (e.key === 'ArrowLeft') {
            if (!zoomModal.classList.contains('active')) {
                prevSlide();
            }
        } else if (e.key === 'Escape') {
            if (zoomModal.classList.contains('active')) {
                closeImageZoom();
            } else if (isZoomed) {
                toggleZoom();
            }
        }
    });

    // Initialize
    updateSlide();
});
