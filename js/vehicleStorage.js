// Vehicle storage using localStorage
const VehicleStorage = {
    STORAGE_KEY: 'mathRacingVehicles',

    // Get all vehicles from storage
    getAllVehicles() {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    },

    // Save a new vehicle
    saveVehicle(vehicle) {
        const vehicles = this.getAllVehicles();
        vehicle.id = Date.now().toString();
        vehicle.createdAt = new Date().toISOString();
        vehicles.push(vehicle);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(vehicles));
        return vehicle;
    },

    // Delete a vehicle by ID
    deleteVehicle(id) {
        const vehicles = this.getAllVehicles();
        const filtered = vehicles.filter(v => v.id !== id);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
    },

    // Get vehicle by ID
    getVehicle(id) {
        const vehicles = this.getAllVehicles();
        return vehicles.find(v => v.id === id);
    },

    // Clear all vehicles (for testing)
    clearAll() {
        localStorage.removeItem(this.STORAGE_KEY);
    }
};
