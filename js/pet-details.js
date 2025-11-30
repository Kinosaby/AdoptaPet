document.addEventListener('DOMContentLoaded', () => {
    let allPets = [];
    const petDetailsContainer = document.getElementById('pet-details-container');

    // Obtener el ID de la mascota de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const petId = urlParams.get('id');

    // Cargar datos de mascotas
    fetch('pets.json')
        .then(response => response.json())
        .then(data => {
            allPets = data;
            const pet = allPets.find(p => p.id == petId);
            if (pet) {
                renderPetDetails(pet);
            } else {
                petDetailsContainer.innerHTML = '<p>Mascota no encontrada. <a href="pets.html">Volver a la lista</a></p>';
            }
        });

    // Renderizar detalles de la mascota
    function renderPetDetails(pet) {
        const isFavorite = favoritesManager && favoritesManager.isFavorite(pet.id);

        petDetailsContainer.innerHTML = `
            <a href="pets.html" class="back-link">&larr; Volver a todas las mascotas</a>
            <div class="pet-details-container">
                <div class="pet-details-image">
                    <img src="${pet.image}" alt="${pet.name}">
                </div>
                <div class="pet-details-info">
                    <h1>${pet.name}</h1>
                    <p class="breed">${pet.breed}</p>
                    <div class="pet-characteristics">
                        <div class="characteristic">
                            <h4>Edad</h4>
                            <p>${pet.age}</p>
                        </div>
                        <div class="characteristic">
                            <h4>Género</h4>
                            <p>${pet.gender}</p>
                        </div>
                        <div class="characteristic">
                            <h4>Tamaño</h4>
                            <p>${pet.size}</p>
                        </div>
                    </div>
                    <div class="pet-description">
                        <h3>Sobre ${pet.name}</h3>
                        <p>${pet.description}</p>
                    </div>
                    <div class="action-buttons">
                        <button class="adopt-btn">Adoptar a ${pet.name}</button>
                        <button class="favorite-btn-details ${isFavorite ? 'active' : ''}" data-id="${pet.id}">
                            <i class="fas fa-heart"></i> Favorito
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // Lógica de favoritos
    function getFavorites() {
        return JSON.parse(localStorage.getItem('favorites')) || [];
    }

    function saveFavorites(favorites) {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }

    function checkFavorite(petId) {
        return getFavorites().includes(String(petId));
    }

    function toggleFavorite(petId) {
        let favorites = getFavorites();
        petId = String(petId);
        if (favorites.includes(petId)) {
            favorites = favorites.filter(id => id !== petId);
        } else {
            favorites.push(petId);
        }
        saveFavorites(favorites);
    }

    // Event listener para los botones de acción
    petDetailsContainer.addEventListener('click', e => {
        const favButton = e.target.closest('.favorite-btn-details');
        const adoptButton = e.target.closest('.adopt-btn');

        if (favButton) {
            const petId = favButton.dataset.id;
            if (favoritesManager) {
                const isFav = favoritesManager.toggleFavorite(petId);
                favButton.classList.toggle('active', isFav);
            }
        } else if (adoptButton) {
            const petName = adoptButton.textContent.replace('Adoptar a ', '');
            window.location.href = `contact.html?pet=${encodeURIComponent(petName)}`;
        }
    });
});
