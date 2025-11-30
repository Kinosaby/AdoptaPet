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
        })
        .catch(err => {
            console.error('Error cargando mascotas:', err);
            petsGrid.innerHTML = '<p>Error al cargar las mascotas.</p>';
        });

    // Función para renderizar tarjetas de mascotas
    function renderPetCards(petsToRender) {
        petsGrid.innerHTML = '';
        petsToRender.forEach(pet => {
            const card = document.createElement('div');
            card.className = 'pet-card';
            card.dataset.petId = pet.id;

            const imgSrc = pet.image || 'assets/placeholder.png';
            const isFav = favoritesManager && favoritesManager.isFavorite(pet.id);
            card.innerHTML = `
                <div class="card-top">
                    <div class="img-wrap"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(pet.name)}" class="card-img"></div>
                    <button class="favorite-btn" aria-label="Favorito">
                        <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <div class="card-body">
                    <h3 class="card-name">${escapeHtml(pet.name || '-')}</h3>
                    <p class="card-breed">${escapeHtml(pet.breed || '-')}</p>
                    <div class="card-tags">
                        <span class="tag">${escapeHtml(pet.age || '')}</span>
                        <span class="tag">${escapeHtml(pet.gender || '')}</span>
                    </div>
                </div>
            `;
            petsGrid.appendChild(card);
        });
    }

    // Escape HTML para evitar XSS
    function escapeHtml(str = '') {
        return String(str)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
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
                (pet.name || '').toLowerCase().includes(searchTerm) || 
                (pet.breed || '').toLowerCase().includes(searchTerm)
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

    if (searchButton) searchButton.addEventListener('click', filterPets);
    if (searchInput) searchInput.addEventListener('keyup', e => { if(e.key === 'Enter') filterPets() });
    if (speciesFilter) speciesFilter.addEventListener('change', filterPets);
    if (ageFilter) ageFilter.addEventListener('change', filterPets);

    // Manejo de clicks en las cards
    if (petsGrid) {
        petsGrid.addEventListener('click', (event) => {
            const target = event.target;
            const card = target.closest('.pet-card');
            if (!card) return;
            const petId = card.dataset.petId;

            // Click en botón de favoritos
            if (target.closest('.favorite-btn')) {
                const btn = target.closest('.favorite-btn');
                if (favoritesManager) {
                    const isFav = favoritesManager.toggleFavorite(petId);
                    btn.innerHTML = `<i class="${isFav ? 'fas' : 'far'} fa-heart"></i>`;
                }
                event.stopPropagation();
                return;
            }

            // Click en la card abre el modal
            showPetModal(petId);
        });
    }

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
            if (modal && modal.classList.contains('show')) closePetModal();
        }
    });
});

// Modal functions
function showPetModal(petId) {
    if (!window.pets) return;
    const pet = window.pets.find(p => String(p.id) === String(petId));
    if (!pet) return;

    const modalName = document.getElementById('modalPetName');
    const modalSpec = document.getElementById('modalName');
    const modalSpecies = document.getElementById('modalSpecies');
    const modalBreed = document.getElementById('modalBreed');
    const modalColor = document.getElementById('modalColor');
    const modalChip = document.getElementById('modalChip');
    const modalDesc = document.getElementById('modalDescription');
    const qrContainer = document.getElementById('modalQR');

    if (modalName) modalName.textContent = pet.name || '';
    if (modalSpec) modalSpec.textContent = pet.name || '';
    if (modalSpecies) modalSpecies.textContent = pet.species || '';
    if (modalBreed) modalBreed.textContent = pet.breed || '';
    if (modalColor) modalColor.textContent = pet.color || '';
    if (modalChip) modalChip.textContent = pet.chip || pet.id || '';
    if (modalDesc) modalDesc.textContent = pet.description || '';

    // Generar QR
    if (qrContainer) {
        qrContainer.innerHTML = '';
        try {
            new QRCode(qrContainer, { text: JSON.stringify(pet), width: 160, height: 160 });
        } catch (e) {
            console.error('Error generando QR:', e);
            qrContainer.innerHTML = '<i class="fas fa-qrcode" style="font-size:36px;color:var(--primary-color);"></i>';
        }
    }

    const modal = document.getElementById('petModal');
    if (modal) {
        modal.classList.add('show');
        modal.style.display = 'block';
        setTimeout(() => {
            const btn = modal.querySelector('.qr-download-btn');
            if (btn) btn.focus();
        }, 300);
    }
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
        const img = document.querySelector('#modalQR img');
        if (img && img.src) {
            const link = document.createElement('a');
            link.href = img.src;
            link.download = 'qr-mascota.png';
            link.click();
            return;
        }
        alert('QR no disponible para descargar.');
        return;
    }
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `qr-mascota.png`;
    link.click();
}
