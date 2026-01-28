// Letter messages for each gallery item
const letterMessages = [
    `Hello Babi Happy motmot day,

Thank you kaayo kay niabot ka sa akong life and you change me a lot hhaha nanambok na gali ko pero goods kaayo babi and kaning nasa kilid na image is mao ning nagsugod ta og kaila hahahah sa simple hi og hello or taga asa ka to babi. wala jud ko nag expect 
na ing ana ko nimo ka love maong thank you kaayo babi for choosing me and i'll do my best to be a good person sa imo,`,

    `The bus hahhaha wala na koy maisip na title but diri ta first na nag uban og uli haha kay di ka ganahan og datsco and diri sab ko nimo gikisan hahahahah wala ko kasabot sa akong na feel ato murag= kog mamatay hahah char and una nag confess na manguyab ko,`,

    `cutest girl hahahah lami chulaon haha char basta mao nana,`,

    `first hatag nimo sako og baon kay tapulan man mag baon hahahaha lami kaayo ang pancake pero mas lami ang torta hhehehehe lab you babiii. thankful kaayo ko kay naa ka ga care nako and di jud ko magutom pag permi tika kauban,`,

    `ganahan nako na picture with youuu yieee perfect kaayo ka babi sa akong mata ang cute nimo di ko kapugong sa akong kaugalingon nga di tika hikapon pirmi hahahaha lab you babi
,`,

    `kani jud na time kay gikulbaan ko gamay pero dapat chill lang heheheheheh meet the parentes wagaggagaagawahsdahsdahsbdajhd and first nato na simbang gabi na nag uban ta,`,

    
];

// Function to open the letter modal
function openLetter(element) {
    // Find which gallery item was clicked
    const galleryItems = document.querySelectorAll('.gallery-item');
    let index = 0;
    
    for (let i = 0; i < galleryItems.length; i++) {
        if (galleryItems[i] === element) {
            index = i;
            break;
        }
    }
    
    // Get the title, message, and image
    const title = element.querySelector('h3').textContent;
    const message = element.querySelector('.message p').textContent;
    const imageElement = element.querySelector('img');
    const imageSrc = imageElement ? imageElement.src : '';
    
    // Set the modal image
    const modalImage = document.getElementById('modalImage');
    modalImage.src = imageSrc;
    
    // Set the letter content
    const letterText = document.getElementById('letterText');
    letterText.innerHTML = `<strong>${title}:</strong><br><br>${letterMessages[index]}`;
    
    // Show the modal
    const modal = document.getElementById('letterModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
}

// Function to close the letter modal
function closeLetter() {
    const modal = document.getElementById('letterModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const modal = document.getElementById('letterModal');
    const carouselModal = document.getElementById('carouselModal');
    if (event.target === modal) {
        closeLetter();
    }
    if (event.target === carouselModal) {
        closeCarousel();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeLetter();
        closeCarousel();
    }
});

// CAROUSEL FUNCTIONALITY
let carouselIndex = 1;
let carouselInterval = null;
let isCarouselPlaying = true;
const totalPictures = 12;
const picturePaths = [
    'pictures/pic1.jpg',
    'pictures/pic2.jpg',
    'pictures/pic3.jpg',
    'pictures/pic4.jpg',
    'pictures/pic5.jpg',
    'pictures/pic6.jpg',
    'pictures/pic7.jpg',
    'pictures/pic8.jpg',
    'pictures/pic9.jpg',
    'pictures/pic10.jpg',
    'pictures/pic11.jpg',
    'pictures/pic12.jpg'
];

// Fallback images - using data URIs with colorful gradients
const fallbackImages = [
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad1)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 1 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad2" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(219,39,119);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad2)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 2 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad3" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(199,21,133);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad3)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 3 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad4" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(220,20,60);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad4)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 4 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad5" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(186,85,211);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad5)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 5 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad6" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(178,34,52);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad6)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 6 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad7" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(238,44,133);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad7)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 7 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad8" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(219,39,119);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad8)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 8 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad9" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(219,112,147);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad9)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 9 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad10" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,20,147);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(199,21,133);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad10)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 10 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad11" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(240,128,128);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad11)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 11 💕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="900" height="600"%3E%3Cdefs%3E%3ClinearGradient id="grad12" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(219,39,119);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(255,105,180);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="900" height="600" fill="url(%23grad12)"/%3E%3Ctext x="450" y="300" font-size="48" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold"%3E💕 Picture 12 💕%3C/text%3E%3C/svg%3E'
];

function openCarousel() {
    const carouselModal = document.getElementById('carouselModal');
    carouselModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    updateCarouselImage();
    startCarousel();
}

function closeCarousel() {
    const carouselModal = document.getElementById('carouselModal');
    carouselModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    stopCarousel();
}

function updateCarouselImage() {
    const img = document.getElementById('carouselImage');
    const counter = document.getElementById('carouselCounter');
    
    // Use fallback images directly (prettier placeholder images)
    img.src = fallbackImages[carouselIndex - 1];
    
    counter.textContent = carouselIndex + ' / ' + totalPictures;
}

function nextCarousel() {
    carouselIndex++;
    if (carouselIndex > totalPictures) {
        carouselIndex = 1;
    }
    updateCarouselImage();
}

function prevCarousel() {
    carouselIndex--;
    if (carouselIndex < 1) {
        carouselIndex = totalPictures;
    }
    updateCarouselImage();
}

function toggleCarousel() {
    if (isCarouselPlaying) {
        stopCarousel();
        document.getElementById('playPauseBtn').textContent = '▶ Play';
    } else {
        startCarousel();
        document.getElementById('playPauseBtn').textContent = '⏸ Pause';
    }
}

function startCarousel() {
    isCarouselPlaying = true;
    document.getElementById('playPauseBtn').textContent = '⏸ Pause';
    
    // Auto-advance every 3 seconds
    carouselInterval = setInterval(() => {
        nextCarousel();
    }, 3000);
}

function stopCarousel() {
    isCarouselPlaying = false;
    document.getElementById('playPauseBtn').textContent = '▶ Play';
    clearInterval(carouselInterval);
}

// Keyboard navigation for carousel
document.addEventListener('keydown', function(event) {
    const carouselModal = document.getElementById('carouselModal');
    if (carouselModal.classList.contains('active')) {
        if (event.key === 'ArrowLeft') {
            prevCarousel();
        } else if (event.key === 'ArrowRight') {
            nextCarousel();
        }
    }
});
