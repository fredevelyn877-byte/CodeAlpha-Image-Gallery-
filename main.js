document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // 1. IMAGE COLLECTION
  // =====================================

  const photos = [
    {
      id: 1,
      title: "Mountain Escape",
      category: "nature",
      description: "A peaceful mountain landscape.",
      image: "images/mountain.jpg"
    },
    {
      id: 2,
      title: "Modern Architecture",
      category: "architecture",
      description: "Beautiful contemporary architecture.",
      image: "images/architecture.jpg"
    },
    {
      id: 3,
      title: "Floral Beauty",
      category: "nature",
      description: "A closer look at nature's beauty.",
      image: "images/flowers.jpg"
    },
    {
      id: 4,
      title: "Into the Forest",
      category: "nature",
      description: "The quiet beauty of green forests.",
      image: "images/forest.jpg"
    },
    {
      id: 5,
      title: "Travel Diaries",
      category: "travel",
      description: "Beautiful scenery from distant places.",
      image: "images/travel.jpg"
    },
    {
      id: 6,
      title: "Slow Mornings",
      category: "lifestyle",
      description: "Coffee, books and peaceful moments.",
      image: "images/coffee.jpg"
    },
    {
      id: 7,
      title: "Under the Stars",
      category: "nature",
      description: "A beautiful view of the night sky.",
      image: "images/sky.jpg"
    },
    {
      id: 8,
      title: "Green Corners",
      category: "lifestyle",
      description: "Bringing nature into everyday spaces.",
      image: "images/plants.jpg"
    },
    {
      id: 9,
      title: "Nature's Canvas",
      category: "travel",
      description: "A beautiful natural landscape.",
      image: "images/landscape.jpg"
    },
    {
      id: 10,
      title: "Perfect Reflection",
      category: "nature",
      description: "A peaceful mountain reflection.",
      image: "images/reflection.jpg"
    }
  ];


  // =====================================
  // 2. STORAGE
  // =====================================

  const STORAGE_KEY = "frameFocusFavorites";

  function getFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      return [];
    }
  }

  function saveFavorites(favorites) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(favorites)
    );
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }


  // =====================================
  // 3. PHOTO CARD
  // =====================================

  function createPhotoCard(photo) {

    const saved = isFavorite(photo.id);

    return `
      <article class="photo-card">

        <div class="photo-image-wrap"
             data-photo-id="${photo.id}">

          <img
            src="${photo.image}"
            alt="${photo.title}"
            loading="lazy"
          >

          <button
            class="favorite-btn ${saved ? "saved" : ""}"
            data-favorite-id="${photo.id}"
            aria-label="${saved ? "Remove from" : "Add to"} favorites"
            aria-pressed="${saved}"
            type="button"
          >
            ${saved ? "♥" : "♡"}
          </button>

        </div>

        <div class="photo-info">
          <h3>${photo.title}</h3>
          <p>${photo.category.toUpperCase()}</p>
        </div>

      </article>
    `;
  }


  // =====================================
  // 4. RENDER GALLERY
  // =====================================

  function renderPhotos(container, list) {

    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Nothing here yet</h3>
          <p>Try another category or explore more photographs.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(createPhotoCard).join("");
  }


  // =====================================
  // 5. HOME PAGE
  // =====================================

  const featuredGallery =
    document.getElementById("featuredGallery");

  if (featuredGallery) {
    renderPhotos(featuredGallery, photos.slice(0, 6));
  }


  // =====================================
  // 6. GALLERY PAGE
  // =====================================

  const galleryGrid =
    document.getElementById("galleryGrid");

  const filterButtons =
    document.querySelectorAll(".filter-btn");

  const searchInput =
    document.getElementById("gallerySearch");

  const resultsCount =
    document.getElementById("resultsCount");

  let currentFilter = "all";
  let currentSearch = "";

  function updateGallery() {

    if (!galleryGrid) return;

    let filtered = photos.filter(function (photo) {

      const matchesCategory =
        currentFilter === "all" ||
        photo.category === currentFilter;

      const searchText =
        (photo.title + " " +
         photo.category + " " +
         photo.description).toLowerCase();

      const matchesSearch =
        searchText.includes(currentSearch.toLowerCase());

      return matchesCategory && matchesSearch;

    });

    renderPhotos(galleryGrid, filtered);

    if (resultsCount) {
      resultsCount.textContent =
        filtered.length + " photographs found";
    }
  }

  if (galleryGrid) {

    // Read category from URL

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    const validCategories = [
      "nature",
      "architecture",
      "lifestyle",
      "travel"
    ];

    if (validCategories.includes(requestedCategory)) {
      currentFilter = requestedCategory;

      filterButtons.forEach(function (button) {
        button.classList.toggle(
          "active",
          button.dataset.filter === currentFilter
        );
      });
    }

    updateGallery();

    filterButtons.forEach(function (button) {

      button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (item) {
          item.classList.remove("active");
        });

        button.classList.add("active");

        updateGallery();

      });

    });

    if (searchInput) {

      searchInput.addEventListener("input", function () {

        currentSearch = searchInput.value.trim();

        updateGallery();

      });

    }

  }


  // =====================================
  // 7. FAVORITES PAGE
  // =====================================

  const favoritesGrid =
    document.getElementById("favoritesGrid");

  function updateFavorites() {

    if (!favoritesGrid) return;

    const savedIds = getFavorites();

    const favoritePhotos = photos.filter(function (photo) {
      return savedIds.includes(photo.id);
    });

    renderPhotos(favoritesGrid, favoritePhotos);

  }

  updateFavorites();


  // =====================================
  // 8. FAVORITE BUTTONS
  // =====================================

  document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-favorite-id]");

    if (!button) return;

    event.preventDefault();
    event.stopPropagation();

    const id = Number(button.dataset.favoriteId);

    if (!photos.some(function (photo) {
      return photo.id === id;
    })) return;

    let favorites = getFavorites();

    if (favorites.includes(id)) {

      favorites = favorites.filter(function (item) {
        return item !== id;
      });

    } else {

      favorites.push(id);

    }

    saveFavorites(favorites);

    // Refresh visible galleries

    updateGallery();
    updateFavorites();

    if (featuredGallery) {
      renderPhotos(featuredGallery, photos.slice(0, 6));
    }

  });


  // =====================================
  // 9. LIGHTBOX
  // =====================================

  const lightbox = document.createElement("div");

  lightbox.className = "lightbox";

  lightbox.innerHTML = `
    <button class="lightbox-close"
            aria-label="Close image">&times;</button>

    <button class="lightbox-prev"
            aria-label="Previous image">&#10094;</button>

    <div class="lightbox-content">
      <img src="" alt="">
      <p class="lightbox-caption"></p>
    </div>

    <button class="lightbox-next"
            aria-label="Next image">&#10095;</button>
  `;

  document.body.appendChild(lightbox);

  const lightboxImage =
    lightbox.querySelector("img");

  const lightboxCaption =
    lightbox.querySelector(".lightbox-caption");

  const closeButton =
    lightbox.querySelector(".lightbox-close");

  const previousButton =
    lightbox.querySelector(".lightbox-prev");

  const nextButton =
    lightbox.querySelector(".lightbox-next");

  let currentPhotoList = [];
  let currentPhotoIndex = 0;

  function showLightbox(index) {

    if (!currentPhotoList.length) return;

    currentPhotoIndex =
      (index + currentPhotoList.length) %
      currentPhotoList.length;

    const photo = currentPhotoList[currentPhotoIndex];

    lightboxImage.src = photo.image;
    lightboxImage.alt = photo.title;

    lightboxCaption.textContent =
      photo.title + " — " + photo.description;

    lightbox.classList.add("open");

    document.body.style.overflow = "hidden";

  }

  function closeLightbox() {

    lightbox.classList.remove("open");

    document.body.style.overflow = "";

    lightboxImage.src = "";

  }

  function nextPhoto() {
    showLightbox(currentPhotoIndex + 1);
  }

  function previousPhoto() {
    showLightbox(currentPhotoIndex - 1);
  }

  document.addEventListener("click", function (event) {

    const imageWrap =
      event.target.closest(".photo-image-wrap");

    if (!imageWrap) return;

    if (event.target.closest(".favorite-btn")) return;

    const photoId = Number(imageWrap.dataset.photoId);

    let visiblePhotos = photos;

    if (galleryGrid) {

      const cards = Array.from(
        galleryGrid.querySelectorAll(".photo-card")
      );

      visiblePhotos = cards.map(function (card) {

        const id = Number(
          card.querySelector(".photo-image-wrap").dataset.photoId
        );

        return photos.find(function (photo) {
          return photo.id === id;
        });

      }).filter(Boolean);

    } else if (favoritesGrid) {

      const cards = Array.from(
        favoritesGrid.querySelectorAll(".photo-card")
      );

      visiblePhotos = cards.map(function (card) {

        const id = Number(
          card.querySelector(".photo-image-wrap").dataset.photoId
        );

        return photos.find(function (photo) {
          return photo.id === id;
        });

      }).filter(Boolean);

    } else if (featuredGallery) {

      const cards = Array.from(
        featuredGallery.querySelectorAll(".photo-card")
      );

      visiblePhotos = cards.map(function (card) {

        const id = Number(
          card.querySelector(".photo-image-wrap").dataset.photoId
        );

        return photos.find(function (photo) {
          return photo.id === id;
        });

      }).filter(Boolean);

    }

    const index = visiblePhotos.findIndex(function (photo) {
      return photo.id === photoId;
    });

    if (index === -1) return;

    currentPhotoList = visiblePhotos;

    showLightbox(index);

  });

  closeButton.addEventListener("click", closeLightbox);

  nextButton.addEventListener("click", nextPhoto);

  previousButton.addEventListener("click", previousPhoto);

  lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });


  // =====================================
  // 10. KEYBOARD NAVIGATION
  // =====================================

  document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("open")) return;

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowRight") {
      nextPhoto();
    }

    if (event.key === "ArrowLeft") {
      previousPhoto();
    }

  });


  // =====================================
  // 11. MOBILE MENU
  // =====================================

  const menuToggle =
    document.getElementById("menuToggle");

  const mainNav =
    document.getElementById("mainNav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      mainNav.classList.toggle("show");

      menuToggle.textContent =
        mainNav.classList.contains("show") ? "✕" : "☰";

    });

    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {

        mainNav.classList.remove("show");
        menuToggle.textContent = "☰";

      });

    });

  }


  // =====================================
  // 12. IMAGE ERROR HANDLING
  // =====================================

  document.addEventListener("error", function (event) {

    if (event.target.tagName === "IMG") {

      event.target.alt = "Image could not be loaded";

      event.target.style.background = "#e5e4dc";

    }

  }, true);


  console.log("Frame & Focus is ready!");

});