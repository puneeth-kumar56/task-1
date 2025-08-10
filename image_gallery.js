const galleryData = [
            { id: 1, title: "Mountain Landscape", category: "nature", src: "https://picsum.photos/400/300?random=1" },
            { id: 2, title: "Modern Building", category: "architecture", src: "https://picsum.photos/400/300?random=2" },
            { id: 3, title: "Portrait Study", category: "portrait", src: "https://picsum.photos/400/300?random=3" },
            { id: 4, title: "City Street", category: "street", src: "https://picsum.photos/400/300?random=4" },
            { id: 5, title: "Abstract Art", category: "abstract", src: "https://picsum.photos/400/300?random=5" },
            { id: 6, title: "Forest Path", category: "nature", src: "https://picsum.photos/400/300?random=6" },
            { id: 7, title: "Glass Tower", category: "architecture", src: "https://picsum.photos/400/300?random=7" },
            { id: 8, title: "Street Photography", category: "street", src: "https://picsum.photos/400/300?random=8" },
            { id: 9, title: "Ocean Waves", category: "nature", src: "https://picsum.photos/400/300?random=9" },
            { id: 10, title: "Bridge Architecture", category: "architecture", src: "https://picsum.photos/400/300?random=10" },
            { id: 11, title: "Creative Portrait", category: "portrait", src: "https://picsum.photos/400/300?random=11" },
            { id: 12, title: "Geometric Patterns", category: "abstract", src: "https://picsum.photos/400/300?random=12" },
            { id: 13, title: "Urban Life", category: "street", src: "https://picsum.photos/400/300?random=13" },
            { id: 14, title: "Sunset View", category: "nature", src: "https://picsum.photos/400/300?random=14" },
            { id: 15, title: "Modern Design", category: "architecture", src: "https://picsum.photos/400/300?random=15" },
            { id: 16, title: "Color Study", category: "abstract", src: "https://picsum.photos/400/300?random=16" },
            { id: 17, title: "Garden Scene", category: "nature", src: "https://picsum.photos/400/300?random=17" },
            { id: 18, title: "Night Street", category: "street", src: "https://picsum.photos/400/300?random=18" },
            { id: 19, title: "Minimalist Portrait", category: "portrait", src: "https://picsum.photos/400/300?random=19" },
            { id: 20, title: "Abstract Composition", category: "abstract", src: "https://picsum.photos/400/300?random=20" }
        ];

    
        const gallery = document.getElementById('gallery');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxCategory = document.getElementById('lightbox-category');
        const lightboxClose = document.getElementById('lightbox-close');
        const lightboxPrev = document.getElementById('lightbox-prev');
        const lightboxNext = document.getElementById('lightbox-next');
        const lightboxCounter = document.getElementById('lightbox-counter');

        let currentImageIndex = 0;
        let filteredImages = [...galleryData];

        function initGallery() {
            renderGallery(galleryData);
        }

        function renderGallery(items) {
            gallery.innerHTML = '';
            items.forEach((item, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item visible';
                galleryItem.dataset.category = item.category;
                galleryItem.dataset.index = index;
                
                galleryItem.innerHTML = `
                    <img src="${item.src}" alt="${item.title}" loading="lazy">
                    <div class="item-info">
                        <h3 class="item-title">${item.title}</h3>
                        <span class="item-category">${item.category}</span>
                    </div>
                `;
                
                galleryItem.addEventListener('click', () => openLightbox(index, items));
                gallery.appendChild(galleryItem);
            });
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
        
                if (filter === 'all') {
                    filteredImages = [...galleryData];
                    showAllItems();
                } else {
                    filteredImages = galleryData.filter(item => item.category === filter);
                    filterItems(filter);
                }
            });
        });

        function showAllItems() {
            const items = document.querySelectorAll('.gallery-item');
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.classList.remove('hidden');
                    item.classList.add('visible');
                }, index * 100);
            });
        }

        function filterItems(category) {
            const items = document.querySelectorAll('.gallery-item');
            items.forEach((item, index) => {
                if (item.dataset.category === category) {
                    setTimeout(() => {
                        item.classList.remove('hidden');
                        item.classList.add('visible');
                    }, index * 50);
                } else {
                    item.classList.remove('visible');
                    item.classList.add('hidden');
                }
            });
        }

        function openLightbox(index, imageArray = galleryData) {
            currentImageIndex = index;
            const image = imageArray[index];
            
            lightboxImage.src = image.src;
            lightboxTitle.textContent = image.title;
            lightboxCategory.textContent = image.category;
            lightboxCounter.textContent = `${index + 1} / ${imageArray.length}`;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function showNextImage() {
            currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
            const image = filteredImages[currentImageIndex];
            updateLightboxImage(image);
        }

        function showPrevImage() {
            currentImageIndex = currentImageIndex === 0 ? filteredImages.length - 1 : currentImageIndex - 1;
            const image = filteredImages[currentImageIndex];
            updateLightboxImage(image);
        }

        function updateLightboxImage(image) {
            lightboxImage.style.opacity = '0';
            setTimeout(() => {
                lightboxImage.src = image.src;
                lightboxTitle.textContent = image.title;
                lightboxCategory.textContent = image.category;
                lightboxCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
                lightboxImage.style.opacity = '1';
            }, 150);
        }

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxNext.addEventListener('click', showNextImage);
        lightboxPrev.addEventListener('click', showPrevImage);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (lightbox.classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        closeLightbox();
                        break;
                    case 'ArrowRight':
                        showNextImage();
                        break;
                    case 'ArrowLeft':
                        showPrevImage();
                        break;
                }
            }
        });
        let touchStartX = 0;
        let touchEndX = 0;

        lightbox.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        lightbox.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    showNextImage(); 
                } else {
                    showPrevImage(); 
                }
            }
        }
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('loading');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.addEventListener('DOMContentLoaded', () => {
            initGallery();  
            document.querySelectorAll('.gallery-item img').forEach(img => {
                img.classList.add('loading');
                imageObserver.observe(img);
            });
        });