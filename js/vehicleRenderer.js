// Vehicle SVG renderer
const VehicleRenderer = {
    // Render a vehicle as SVG
    renderVehicle(vehicle, size = 'medium') {
        const dimensions = {
            small: { width: 200, height: 100 },
            medium: { width: 300, height: 150 },
            large: { width: 400, height: 200 }
        };

        const dim = dimensions[size];
        const scale = dim.width / 300; // Base scale on 300px width

        // Create SVG
        let svg = `<svg width="${dim.width}" height="${dim.height}" viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg">`;

        // Vehicle body based on type
        const color = vehicle.color || '#667eea';
        const type = vehicle.type || 'Sports Car';

        if (type === 'Sports Car' || type === 'Race Car') {
            // Sleek sports car body
            svg += `
                <!-- Main body -->
                <path d="M 50 90 L 80 70 L 120 60 L 180 60 L 220 70 L 250 90 L 250 110 L 50 110 Z" 
                      fill="${color}" stroke="#000" stroke-width="2"/>
                <!-- Windshield -->
                <path d="M 120 60 L 140 50 L 180 50 L 180 60 Z" 
                      fill="rgba(135, 206, 250, 0.5)" stroke="#000" stroke-width="1.5"/>
                <!-- Side window -->
                <path d="M 85 75 L 115 65 L 115 85 L 85 95 Z" 
                      fill="rgba(135, 206, 250, 0.5)" stroke="#000" stroke-width="1.5"/>
            `;
        } else if (type === 'Monster Truck') {
            // Tall monster truck
            svg += `
                <!-- Main body -->
                <rect x="70" y="50" width="160" height="50" 
                      fill="${color}" stroke="#000" stroke-width="2" rx="5"/>
                <!-- Cabin -->
                <rect x="140" y="30" width="60" height="20" 
                      fill="${color}" stroke="#000" stroke-width="2" rx="3"/>
                <!-- Windows -->
                <rect x="145" y="35" width="20" height="12" 
                      fill="rgba(135, 206, 250, 0.5)" stroke="#000" stroke-width="1"/>
                <rect x="175" y="35" width="20" height="12" 
                      fill="rgba(135, 206, 250, 0.5)" stroke="#000" stroke-width="1"/>
            `;
        } else {
            // Default car
            svg += `
                <!-- Main body -->
                <rect x="60" y="70" width="180" height="40" 
                      fill="${color}" stroke="#000" stroke-width="2" rx="8"/>
                <!-- Roof -->
                <path d="M 100 70 L 120 50 L 180 50 L 200 70 Z" 
                      fill="${color}" stroke="#000" stroke-width="2"/>
                <!-- Windows -->
                <rect x="125" y="55" width="50" height="12" 
                      fill="rgba(135, 206, 250, 0.5)" stroke="#000" stroke-width="1.5"/>
            `;
        }

        // Spoiler
        if (vehicle.hasSpoiler) {
            svg += `
                <!-- Spoiler -->
                <rect x="230" y="45" width="15" height="3" fill="#333" stroke="#000" stroke-width="1"/>
                <rect x="232" y="48" width="2" height="15" fill="#333" stroke="#000" stroke-width="1"/>
                <rect x="241" y="48" width="2" height="15" fill="#333" stroke="#000" stroke-width="1"/>
            `;
        }

        // Wheels
        const wheelY = type === 'Monster Truck' ? 105 : 110;
        const wheelRadius = type === 'Monster Truck' ? 20 : 15;
        const wheelColor = vehicle.wheelColor || '#444';

        svg += `
            <!-- Front wheel -->
            <circle cx="90" cy="${wheelY}" r="${wheelRadius}" fill="#222" stroke="#000" stroke-width="2"/>
            <circle cx="90" cy="${wheelY}" r="${wheelRadius - 5}" fill="${wheelColor}" stroke="#000" stroke-width="1"/>
            <circle cx="90" cy="${wheelY}" r="3" fill="#888"/>
            
            <!-- Back wheel -->
            <circle cx="210" cy="${wheelY}" r="${wheelRadius}" fill="#222" stroke="#000" stroke-width="2"/>
            <circle cx="210" cy="${wheelY}" r="${wheelRadius - 5}" fill="${wheelColor}" stroke="#000" stroke-width="1"/>
            <circle cx="210" cy="${wheelY}" r="3" fill="#888"/>
        `;

        // Stickers
        if (vehicle.stickers && vehicle.stickers !== 'None') {
            const stickerY = type === 'Monster Truck' ? 70 : 85;
            if (vehicle.stickers === 'Stars') {
                svg += `
                    <text x="150" y="${stickerY}" font-size="20" text-anchor="middle">⭐</text>
                    <text x="180" y="${stickerY}" font-size="20" text-anchor="middle">⭐</text>
                `;
            } else if (vehicle.stickers === 'Flames') {
                svg += `
                    <text x="150" y="${stickerY}" font-size="20" text-anchor="middle">🔥</text>
                    <text x="180" y="${stickerY}" font-size="20" text-anchor="middle">🔥</text>
                `;
            } else if (vehicle.stickers === 'Lightning') {
                svg += `
                    <text x="150" y="${stickerY}" font-size="20" text-anchor="middle">⚡</text>
                    <text x="180" y="${stickerY}" font-size="20" text-anchor="middle">⚡</text>
                `;
            } else if (vehicle.stickers === 'Hearts') {
                svg += `
                    <text x="150" y="${stickerY}" font-size="20" text-anchor="middle">❤️</text>
                    <text x="180" y="${stickerY}" font-size="20" text-anchor="middle">❤️</text>
                `;
            }
        }

        svg += '</svg>';
        return svg;
    },

    // Create a simple vehicle preview during building
    renderPartialVehicle(customizations) {
        const vehicle = {
            color: customizations.color || '#667eea',
            type: customizations.type || 'Sports Car',
            hasSpoiler: customizations.hasSpoiler || false,
            stickers: customizations.stickers || 'None'
        };
        return this.renderVehicle(vehicle, 'medium');
    }
};
