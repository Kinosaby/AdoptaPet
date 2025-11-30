document.addEventListener('DOMContentLoaded', () => {
    fetch('pets.json')
        .then(response => response.json())
        .then(data => {
            window.pets = data;
            generateFavoritePetCards();
        });

    const favoritesGrid = document.getElementById('favorites-grid');
    favoritesGrid.addEventListener('click', (event) => {
        const target = event.target;
        const card = target.closest('.pet-card');
        const petId = card.dataset.petId;

        if (target.closest('.favorite-btn')) {
            toggleFavorite(petId, target.closest('.favorite-btn'));
        } else {
            window.location.href = `pet-details.html?id=${petId}`;
        }
    });
});

function generateFavoritePetCards() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoritePets = window.pets.filter(pet => favorites.includes(String(pet.id)));

    const favoritesGrid = document.getElementById('favorites-grid');
    favoritesGrid.innerHTML = '';

    if (favoritePets.length > 0) {
        favoritePets.forEach(pet => {
            const card = document.createElement('div');
            card.className = 'pet-card';
            card.dataset.petId = pet.id;

            card.innerHTML = `
                <div class="pet-image-container">
                    <img src="${pet.image}" alt="${pet.name}" class="pet-image">
                    <button class="favorite-btn favorited"><i class="fas fa-heart"></i></button>
                </div>
                <div class="pet-info">
                    <h3>${pet.name}</h3>
                    <p>${pet.breed}</p>
                    <div class="pet-tags">
                        <span>${pet.age}</span>
                        <span>${pet.gender}</span>
                    </div>
                </div>
            `;

            favoritesGrid.appendChild(card);
        });
    } else {
        favoritesGrid.innerHTML = "<p>Aún no has agregado ninguna mascota a tus favoritos.</p>";
    }
}

function toggleFavorite(petId, button) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const petIndex = favorites.indexOf(petId);

    if (petIndex > -1) {
        favorites.splice(petIndex, 1);
        // Remove the card from the DOM
        button.closest('.pet-card').remove();
        if (favorites.length === 0) {
            document.getElementById('favorites-grid').innerHTML = "<p>Aún no has agregado ninguna mascota a tus favoritos.</p>";
        }
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
}
