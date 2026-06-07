const express = require('express');
const path = require('path');
const app = express();

const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

const systemUser = {
    username: "abuzar",
    password: "password123"
};

// --- DYNAMIC 60-PRODUCTS DATABASE GENERATOR PROTOCOL ---
const baseProducts = [
    { name: "Pro Wireless Headphones", basePrice: 7999, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=60" },
    { name: "Smart Watch Elite", basePrice: 12499, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=60" },
    { name: "RGB Gaming Mouse x7", basePrice: 3499, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&auto=format&fit=crop&q=60" },
    { name: "Mechanical Tactile Keyboard", basePrice: 5999, img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=300&auto=format&fit=crop&q=60" },
    { name: "4K Action Cyber Camera", basePrice: 24999, img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300&auto=format&fit=crop&q=60" },
    { name: "Wireless Controller Deck", basePrice: 4199, img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&auto=format&fit=crop&q=60" },
    { name: "Studio Condenser Microphone", basePrice: 8499, img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&auto=format&fit=crop&q=60" }
];

const genericTechImgs = [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1547119957-637f8679db1e?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?w=300&auto=format&fit=crop&q=60"
];

const prefixes = ["Ultra", "Quantum", "Nexus", "Matrix", "Hyper", "Vortex", "Apex", "Titan", "Phantom", "Alpha"];
const devices = ["Node Modulator", "Cyber Stand", "Data Pipeline", "Acoustic Shield", "RGB Pad", "Thermal Core", "Grid Router", "Sync Link", "Sound Deck", "Laser Beam"];

let productsDatabase = [];
let idCounter = 1;

// Loop rules to safely deploy exactly 60 premium items
for (let i = 0; i < 60; i++) {
    if (i < baseProducts.length) {
        // Core items mapping
        productsDatabase.push({
            id: idCounter,
            name: baseProducts[i].name,
            price: `₹${baseProducts[i].basePrice.toLocaleString('en-IN')}`,
            numericPrice: baseProducts[i].basePrice,
            image: baseProducts[i].img
        });
    } else {
        // Generating automated procedural items with different pricing logic
        const randomPref = prefixes[i % prefixes.length];
        const randomDev = devices[(i + 3) % devices.length];
        const computedName = `${randomPref} ${randomDev} v${(i%4)+1}.0`;
        const calculatedPrice = 1200 + ((i * 473) % 45000); // Dynamic balanced pricing mesh
        const selectedImg = genericTechImgs[i % genericTechImgs.length];

        productsDatabase.push({
            id: idCounter,
            name: computedName,
            price: `₹${calculatedPrice.toLocaleString('en-IN')}`,
            numericPrice: calculatedPrice,
            image: selectedImg
        });
    }
    idCounter++;
}
// --------------------------------------------

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/products', (req, res) => {
    res.json(productsDatabase);
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === systemUser.username && password === systemUser.password) {
        res.json({ success: true });
    } else {
        res.status(401).json({ success: false, message: "Invalid key!" });
    }
});

app.listen(PORT, () => {
    console.log(`Mega Server running at http://localhost:${PORT}`);
});