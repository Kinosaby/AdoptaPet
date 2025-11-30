document.addEventListener('DOMContentLoaded', () => {
    let allPets = [];
    const petsGrid = document.querySelector('.pets-grid');

    // Cargar datos de mascotas
    fetch('pets.json')
        .then(response => response.json())
        .then(data => {
            allPets = data;
            window.pets = data; // Compartir datos con el modal
            renderPetCards(allPets);
        });

    // Función para renderizar tarjetas de mascotas
    function renderPetCards(petsToRender) {
        petsGrid.innerHTML = '';
        petsToRender.forEach(pet => {
            const card = document.createElement('div');
            card.className = 'pet-card';
            card.dataset.petId = pet.id;

            const imgSrc = pet.image || 'assets/placeholder.png';
            card.innerHTML = `
                <div class="card-top">
                    <div class="img-wrap"><img src="${imgSrc}" alt="${pet.name}" class="card-img"></div>
                    <button class="favorite-btn" aria-label="Favorito">
                        <i class="${checkFavorite(pet.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <h3 class="card-name">${pet.name || '-'}</h3>
                    <p class="card-breed">${pet.breed || '-'}</p>
                    <div class="card-tags">
                        <span class="tag">${pet.age || ''}</span>
                        <span class="tag">${pet.gender || ''}</span>
                    </div>
                </div>
            `;
            petsGrid.appendChild(card);
        });
    }

    // Lógica de filtrado
    const searchInput = document.getElementById('searchInput');
    const speciesFilter = document.getElementById('speciesFilter');
    const ageFilter = document.getElementById('ageFilter');
    const searchButton = document.querySelector('.search-filter button');

    function filterPets() {
        let filteredPets = allPets;

        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filteredPets = filteredPets.filter(pet => 
                pet.name.toLowerCase().includes(searchTerm) || 
                pet.breed.toLowerCase().includes(searchTerm)
            );
        }

        const species = speciesFilter.value;
        if (species) {
            filteredPets = filteredPets.filter(pet => pet.species === species);
        }

        const age = ageFilter.value;
        if (age) {
            filteredPets = filteredPets.filter(pet => pet.age === age);
        }

        renderPetCards(filteredPets);
    }

    searchButton.addEventListener('click', filterPets);
    searchInput.addEventListener('keyup', e => { if(e.key === 'Enter') filterPets() });
    speciesFilter.addEventListener('change', filterPets);
    ageFilter.addEventListener('change', filterPets);

    // Lógica de favoritos
    function getFavorites() {
        return JSON.parse(localStorage.getItem('favorites')) || [];
    }

    function saveFavorites(favorites) {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }

    function checkFavorite(petId) {
        return getFavorites().includes(petId);
    }

    function toggleFavorite(petId) {
        let favorites = getFavorites();
        if (favorites.includes(petId)) {
            favorites = favorites.filter(id => id !== petId);
        } else {
            favorites.push(petId);
        }
        saveFavorites(favorites);
    }

    // Manejo de clicks en las cards
    petsGrid.addEventListener('click', (event) => {
        const target = event.target;
        const card = target.closest('.pet-card');
        if (!card) return;
        const petId = card.dataset.petId;

        // Click en botón de favoritos
        if (target.closest('.favorite-btn')) {
            toggleFavorite(petId, target.closest('.favorite-btn'));
            event.stopPropagation();
            return;
        }

        // Click en la card abre el modal
        showPetModal(petId);
    });

    // Event listeners para el modal
    const petModal = document.getElementById('petModal');
    if (petModal) {
        petModal.addEventListener('click', (e) => {
            if (e.target === petModal) closePetModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('petModal');
            if (modal && modal.style.display === 'block') closePetModal();
        }
    });
});

// Modal functions
function showPetModal(petId) {
    const pet = window.pets.find(p => String(p.id) === String(petId));
    if (!pet) return;
    document.getElementById('modalPetName').textContent = pet.name;
    document.getElementById('modalName').textContent = pet.name;
    document.getElementById('modalSpecies').textContent = pet.species || '';
    document.getElementById('modalBreed').textContent = pet.breed || '';
    document.getElementById('modalColor').textContent = pet.color || '';
    document.getElementById('modalChip').textContent = pet.chip || pet.id;
    document.getElementById('modalDescription').textContent = pet.description || '';

    // Generar QR
    const qrContainer = document.getElementById('modalQR');
    qrContainer.innerHTML = '';
    try {
        new QRCode(qrContainer, { text: JSON.stringify(pet), width: 160, height: 160 });
    } catch (e) {
        qrContainer.innerHTML = '<i class="fas fa-qrcode" style="font-size:36px;color:var(--primary-color);"></i>';
    }

    const modal = document.getElementById('petModal');
    modal.classList.add('show');
    modal.style.display = 'block';
    setTimeout(() => {
        const btn = modal.querySelector('.qr-download-btn');
        if (btn) btn.focus();
    }, 300);
}

function closePetModal() {
    const modal = document.getElementById('petModal');
    if (!modal) return;
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
        const qrContainer = document.getElementById('modalQR');
        if (qrContainer) qrContainer.innerHTML = '';
    }, 250);
}

function downloadModalQR() {
    const canvas = document.querySelector('#modalQR canvas');
    if (!canvas) {
        alert('QR no disponible para descargar.');
        return;
    }
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `qr-mascota.png`;
    link.click();
}
