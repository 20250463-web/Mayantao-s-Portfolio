document.addEventListener("DOMContentLoaded", () => {
    
    // ========================================
    // 1. Navigation Active State on Scroll
    // ========================================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".side-nav a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // ========================================
    // 2. Initialize Interactive Map (Keyless Dark Tiles)
    // ========================================
    if (document.getElementById('portfolio-map')) {
        
        const map = L.map('portfolio-map', {
            scrollWheelZoom: false
        }).setView([8.365, 124.865], 14);

        // Using Esri's Dark Gray Canvas
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
            maxZoom: 16,
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
        }).addTo(map);

        // Custom glowing marker icon
        const glowIcon = L.divIcon({
            className: 'custom-glow-icon',
            html: `<div style="
                background-color: #2dd4bf; 
                width: 14px; 
                height: 14px; 
                border-radius: 50%; 
                border: 3px solid #0f172a; 
                box-shadow: 0 0 15px #2dd4bf, 0 0 30px #2dd4bf;
            "></div>`,
            iconSize: [20, 20],
            iconAnchor: [10, 10],
            popupAnchor: [0, -10]
        });

        // The 10 locations
        const locations = [
            { name: "🏠 My Home", lat: 8.3620, lng: 124.8630, desc: "Where I live and study." },
            { name: "🏫 NBSC", lat: 8.3601644, lng: 124.8683384, desc: "Northern Bukidnon State College." },
            { name: "🍔 Jollibee Manolo Fortich", lat: 8.3674375, lng: 124.8654375, desc: "Favorite fast food spot." },
            { name: "⛪ Immaculate Conception Church", lat: 8.3685938, lng: 124.8657909, desc: "Local Catholic church." },
            { name: "🚓 Police Station", lat: 8.3695000, lng: 124.8640000, desc: "Local police headquarters." },
            { name: "🚒 Fire Station", lat: 8.3670000, lng: 124.8620000, desc: "Bureau of Fire Protection." },
            { name: "🏛 Municipal Hall", lat: 8.3690000, lng: 124.8660000, desc: "Local government center." },
            { name: "🛒 Public Market", lat: 8.3655000, lng: 124.8645000, desc: "Local wet and dry market." },
            { name: "⛳ Camp Phillips", lat: 8.3850000, lng: 124.8800000, desc: "Historical golf course and plantation." },
            { name: "🏫 National High School", lat: 8.3630000, lng: 124.8700000, desc: "Local public high school." }
        ];

        // Loop through locations and place markers
        locations.forEach(loc => {
            L.marker([loc.lat, loc.lng], { icon: glowIcon })
                .addTo(map)
                .bindPopup(`<b>${loc.name}</b><br><span style="color: #94a3b8; font-size: 0.9rem;">${loc.desc}</span>`);
        });

        // Fix rendering issue on load
        setTimeout(() => { map.invalidateSize(); }, 500);
    }
});