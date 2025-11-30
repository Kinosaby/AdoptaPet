document.addEventListener('DOMContentLoaded', () => {
    fetch('pets.json')
        .then(response => response.json())
        .then(data => {
            window.pets = data;
            generatePetCards();
        });

    // Event listeners para filtros
    const searchInput = document.getElementById('searchInput');
    const speciesFilter = document.getElementById('speciesFilter');
    const ageFilter = document.getElementById('ageFilter');
    const searchButton = document.querySelector('.search-filter button');

    searchInput.addEventListener('keyup', e => {
        if (e.key === 'Enter') filterPets();
    });
    speciesFilter.addEventListener('change', filterPets);
    ageFilter.addEventListener('change', filterPets);
    searchButton.addEventListener('click', filterPets);

    const petsGrid = document.querySelector('.pets-grid');
    petsGrid.addEventListener('click', (event) => {
        const target = event.target;
        const card = target.closest('.pet-card');
        if (!card) return;
        const petId = card.dataset.petId;

        // si se hace click en el botón favorito
        if (target.classList.contains('favorite-btn') || target.closest('.favorite-btn')) {
            toggleFavorite(petId, target.closest('.favorite-btn'));
            return;
        }

        // si se hace click en el botón de QR dentro de la card, abrir modal
        if (target.classList.contains('qr-download-btn') || target.closest('.qr-download-btn')) {
            showPetModal(petId);
            event.stopPropagation();
            return;
        }

        // Al hacer click en cualquier parte de la card, abrir modal con la información
        showPetModal(petId);
    });

    // cerrar modal al hacer click fuera del contenido
    const petModal = document.getElementById('petModal');
    if (petModal) {
        petModal.addEventListener('click', (e) => {
            if (e.target === petModal) closePetModal();
        });
    }

    // cerrar modal con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('petModal');
            if (modal && modal.style.display === 'block') closePetModal();
        }
    });

    // 🔄 Sincronizar favoritos cuando cambian en otras pestañas
    if (typeof favoritesManager !== 'undefined') {
        favoritesManager.subscribe(() => {
            // Regenerar tarjetas para reflejar cambios en favoritos desde otra pestaña
            const currentSearch = document.getElementById('searchInput').value.toLowerCase();
            const currentSpecies = document.getElementById('speciesFilter').value;
            const currentAge = document.getElementById('ageFilter').value;
            filterPets();
        });
    }
});

function generatePetCards(filteredPets = window.pets) {
    const petsGrid = document.querySelector('.pets-grid');
    petsGrid.innerHTML = '';

    filteredPets.forEach(pet => {
        const card = document.createElement('div');
        card.className = 'pet-card';
        card.dataset.petId = pet.id;

        // compact card layout: small image top-left, favorite at top-right, name + breed + tags
        const imgSrc = pet.image || 'assets/placeholder.png';
        const isFav = favoritesManager.isFavorite(pet.id);
        const heartClass = isFav ? 'fas' : 'far';
        
        card.innerHTML = `
            <div class="card-top">
                <div class="img-wrap"><img src="${imgSrc}" alt="${pet.name}" class="card-img"></div>
                <button class="favorite-btn" aria-label="Favorito"><i class="${heartClass} fa-heart"></i></button>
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

function filterPets() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const speciesFilter = document.getElementById('speciesFilter').value;
    const ageFilter = document.getElementById('ageFilter').value;

    const filteredPets = window.pets.filter(pet => {
        const matchesSearch = pet.name.toLowerCase().includes(searchInput) || pet.breed.toLowerCase().includes(searchInput);
        const matchesSpecies = !speciesFilter || pet.species === speciesFilter;
        const matchesAge = !ageFilter || pet.age === ageFilter;

        return matchesSearch && matchesSpecies && matchesAge;
    });

    generatePetCards(filteredPets);
}

function toggleFavorite(petId, button) {
    const wasAdded = favoritesManager.toggleFavorite(petId);
    const heartClass = wasAdded ? 'fas' : 'far';
    button.innerHTML = `<i class="${heartClass} fa-heart"></i>`;
}

// Mostrar modal con detalles y generar QR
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

    // generar QR
    const qrContainer = document.getElementById('modalQR');
    qrContainer.innerHTML = '';
    try {
        new QRCode(qrContainer, { text: JSON.stringify(pet), width: 160, height: 160 });
    } catch (e) {
        qrContainer.innerHTML = '<i class="fas fa-qrcode" style="font-size:36px;color:var(--primary-color);"></i>';
    }

    // Guardar la posición actual del scroll
    const scrollPosition = window.scrollY;
    
    // mostrar modal con animación
    const modal = document.getElementById('petModal');
    modal.classList.add('show');
    modal.style.display = 'block';
    
    // Prevenir el scroll del body mientras el modal está abierto
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = '100%';
    
    // enfocar el botón después de la animación
    setTimeout(() => {
        const btn = modal.querySelector('.qr-download-btn');
        if (btn) btn.focus();
    }, 300);
}

function closePetModal() {
    const modal = document.getElementById('petModal');
    if (!modal) return;
    
    // quitar clase para iniciar animación de cierre
    modal.classList.remove('show');
    
    // Restaurar la posición del scroll
    const scrollY = document.body.style.top;
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    window.scrollTo(0, parseInt(scrollY || '0') * -1);
    
    // esperar a que termine la transición antes de ocultar por completo
    setTimeout(() => {
        modal.style.display = 'none';
        // limpiar QR grande para liberar canvas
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

// Expande una card y genera el QR dentro de la card
