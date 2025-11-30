/**
 * Sistema centralizado de gestión de favoritos
 * Usado por todas las páginas para sincronización consistente
 */

class FavoritesManager {
    constructor() {
        this.storageKey = 'favorites';
        this.petsStorageKey = 'pets';
    }

    /**
     * Obtiene los IDs de favoritos (como array de strings)
     */
    getFavoriteIds() {
        const raw = JSON.parse(localStorage.getItem(this.storageKey)) || [];
        
        // Normalizar a array de strings
        if (Array.isArray(raw)) {
            return raw.map(item => {
                if (typeof item === 'object' && item.id) {
                    return String(item.id);
                }
                return String(item);
            });
        }
        return [];
    }

    /**
     * Verifica si una mascota está en favoritos
     */
    isFavorite(petId) {
        const favorites = this.getFavoriteIds();
        return favorites.includes(String(petId));
    }

    /**
     * Agrega una mascota a favoritos
     */
    addFavorite(petId) {
        const favorites = this.getFavoriteIds();
        const id = String(petId);
        if (!favorites.includes(id)) {
            favorites.push(id);
            this._saveFavorites(favorites);
            this._notifyListeners();
        }
    }

    /**
     * Remueve una mascota de favoritos
     */
    removeFavorite(petId) {
        const favorites = this.getFavoriteIds();
        const id = String(petId);
        const filtered = favorites.filter(f => f !== id);
        if (filtered.length < favorites.length) {
            this._saveFavorites(filtered);
            this._notifyListeners();
        }
    }

    /**
     * Toggle: agrega o remueve de favoritos
     */
    toggleFavorite(petId) {
        if (this.isFavorite(petId)) {
            this.removeFavorite(petId);
            return false;
        } else {
            this.addFavorite(petId);
            return true;
        }
    }

    /**
     * Obtiene los objetos de mascotas favoritas
     */
    getFavoritePets() {
        const favoriteIds = this.getFavoriteIds();
        const pets = JSON.parse(localStorage.getItem(this.petsStorageKey)) || [];
        
        return favoriteIds
            .map(id => pets.find(p => String(p.id) === String(id)))
            .filter(Boolean); // Remover nulls
    }

    /**
     * Limpia todos los favoritos
     */
    clearAll() {
        localStorage.setItem(this.storageKey, JSON.stringify([]));
        this._notifyListeners();
    }

    /**
     * Suscribirse a cambios de favoritos
     */
    subscribe(callback) {
        if (!this.listeners) {
            this.listeners = [];
            // Escuchar cambios en otras pestañas
            window.addEventListener('storage', (e) => {
                if (e.key === this.storageKey) {
                    this.listeners.forEach(cb => cb());
                }
            });
        }
        this.listeners.push(callback);
    }

    /**
     * Privados
     */
    _saveFavorites(favorites) {
        localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    }

    _notifyListeners() {
        if (this.listeners) {
            this.listeners.forEach(cb => cb());
        }
    }
}

// Instancia global
const favoritesManager = new FavoritesManager();
