const colors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#FFA07A', // Light Salmon
    '#98D8C8', // Mint
    '#F7DC6F', // Yellow
    '#BB8FCE', // Purple
    '#85C1E2', // Sky Blue
    '#F8B88B', // Peach
    '#6C5B7B', // Plum
    '#355C7D', // Dark Blue
    '#2ECC71', // Green
    '#E74C3C', // Crimson
    '#9B59B6', // Violet
    '#1ABC9C', // Turquoise
    '#34495E', // Dark Gray
    '#E67E22', // Orange
    '#16A085', // Dark Teal
    '#D35400', // Dark Orange
    '#8E44AD'  // Dark Purple
];

function changeBackgroundColor() {
    const randomIndex = Math.floor(Math.random() * colors.length);
    const selectedColor = colors[randomIndex];
    document.body.style.backgroundColor = selectedColor;
    document.getElementById('colorCode').textContent = selectedColor;
}