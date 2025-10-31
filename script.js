const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Set canvas dimensions
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Function to generate a random star field
function generateStarField(numStars) {
    for (let i = 0; i < numStars; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radius = Math.random() * 1.5;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
    }
}

// Clear the canvas and generate stars
// ctx.fillStyle = 'black';
// ctx.fillRect(0, 0, canvas.width, canvas.height);
// generateStarField(500);

//animate stars (optional)
function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    generateStarField(500);
    requestAnimationFrame(animate);
}

animate();

//draw image spinning
const image = new Image();
image.src = 'Anakin.png';

image.onload = function() {
    let angle = 0;
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    function drawRotatingImage() {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle);
        ctx.drawImage(image, -image.width / 2, -image.height / 2);
        ctx.restore();
        
        angle += 0.01;
        requestAnimationFrame(drawRotatingImage);
    }
    
    drawRotatingImage();
}



