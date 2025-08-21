document.addEventListener('DOMContentLoaded', () => {
    const worksPicker = document.querySelector('.works-picker');
    const galleryContent = document.querySelector('.gallery-content');
    const locationSelect = document.getElementById('location-select'); // new

    

const worksData = {
        "Location 1": {
            addressLabel: "LOCATION 1:",
            addressDetail: "123 Beach Road, Pondicherry",
            images: {
                img1: "Images/aayi-mandapam-pondicherry.jpg",
                img2: "Images/aayi-mandapam-pondicherry.jpg",
                img3: "Images/aayi-mandapam-pondicherry.jpg",
                img4: "Images/aayi-mandapam-pondicherry.jpg",
                img5: "Images/aayi-mandapam-pondicherry.jpg",
                img6: "Images/aayi-mandapam-pondicherry.jpg",
                img7: "Images/aayi-mandapam-pondicherry.jpg",
                img8: "Images/aayi-mandapam-pondicherry.jpg",
                img9: "Images/aayi-mandapam-pondicherry.jpg"
            }
        },
        "Location 2": {
            addressLabel: "LOCATION 2:",
            addressDetail: "45 White Town Street, Pondicherry",
            images: {
               img1: "Images/aayi-mandapam-pondicherry.jpg",
                img2: "Images/aayi-mandapam-pondicherry.jpg",
                img3: "Images/aayi-mandapam-pondicherry.jpg",
                img4: "Images/aayi-mandapam-pondicherry.jpg",
                img5: "Images/aayi-mandapam-pondicherry.jpg",
                img6: "Images/aayi-mandapam-pondicherry.jpg",
                img7: "Images/aayi-mandapam-pondicherry.jpg",
                img8: "Images/aayi-mandapam-pondicherry.jpg",
                img9: "Images/aayi-mandapam-pondicherry.jpg"
            }
        },
         "Location 3": {
            addressLabel: "LOCATION 3:",
            addressDetail: "45 White Town Street, Pondicherry",
            images: {
               img1: "Images/aayi-mandapam-pondicherry.jpg",
                img2: "Images/aayi-mandapam-pondicherry.jpg",
                img3: "Images/aayi-mandapam-pondicherry.jpg",
                img4: "Images/aayi-mandapam-pondicherry.jpg",
                img5: "Images/aayi-mandapam-pondicherry.jpg",
                img6: "Images/aayi-mandapam-pondicherry.jpg",
                img7: "Images/aayi-mandapam-pondicherry.jpg",
                img8: "Images/aayi-mandapam-pondicherry.jpg",
                img9: "Images/aayi-mandapam-pondicherry.jpg"
            }
        },
         "Location 4": {
            addressLabel: "LOCATION 4",
            addressDetail: "45 White Town Street, Pondicherry",
            images: {
                img1: "Images/aayi-mandapam-pondicherry.jpg",
                img2: "Images/aayi-mandapam-pondicherry.jpg",
                img3: "Images/aayi-mandapam-pondicherry.jpg",
                img4: "Images/aayi-mandapam-pondicherry.jpg",
                img5: "Images/aayi-mandapam-pondicherry.jpg",
                img6: "Images/aayi-mandapam-pondicherry.jpg",
                img7: "Images/aayi-mandapam-pondicherry.jpg",
                img8: "Images/aayi-mandapam-pondicherry.jpg",
                img9: "Images/aayi-mandapam-pondicherry.jpg"
            }
        },
         "Location 5": {
            addressLabel: "LOCATION 5:",
            addressDetail: "45 White Town Street, Pondicherry",
            images: {
                img1: "Images/aayi-mandapam-pondicherry.jpg",
                img2: "Images/aayi-mandapam-pondicherry.jpg",
                img3: "Images/aayi-mandapam-pondicherry.jpg",
                img4: "Images/aayi-mandapam-pondicherry.jpg",
                img5: "Images/aayi-mandapam-pondicherry.jpg",
                img6: "Images/aayi-mandapam-pondicherry.jpg",
                img7: "Images/aayi-mandapam-pondicherry.jpg",
                img8: "Images/aayi-mandapam-pondicherry.jpg",
                img9: "Images/aayi-mandapam-pondicherry.jpg"
            }
        },
       
    };


    function updateGallery(location) {
        // Highlight active button
        worksPicker.querySelectorAll('span').forEach(span => {
            span.classList.remove('active');
        });
        const activeSpan = Array.from(worksPicker.querySelectorAll('span'))
            .find(span => span.textContent === location);
        if (activeSpan) activeSpan.classList.add('active');

        // Sync dropdown if desktop clicked
        if (locationSelect && locationSelect.value !== location) {
            locationSelect.value = location;
        }

        // Fade out old content
        galleryContent.classList.add('fade-out');

        setTimeout(() => {
            const { addressLabel, addressDetail, images } = worksData[location];

            galleryContent.innerHTML = `
                <h3><strong>${addressLabel}</strong> ${addressDetail}</h3>
                <div class="image-grid">
                    ${Object.values(images).map(img => `<img src="${img}" alt="Gallery Image">`).join('')}
                </div>
            `;

            galleryContent.classList.remove('fade-out');
            galleryContent.classList.add('fade-in');
            setTimeout(() => galleryContent.classList.remove('fade-in'), 500);
        }, 300);
    }

    // Desktop spans
    worksPicker.querySelectorAll('span').forEach(span => {
        span.addEventListener('click', () => updateGallery(span.textContent));
    });

    // Mobile dropdown
    if (locationSelect) {
        locationSelect.addEventListener('change', (e) => {
            updateGallery(e.target.value);
        });
    }

    // Initialize with Location 1
    updateGallery("Location 1");
});









