// Input handling system
export const input = { x: 0, y: 0 };

export function updateInputFromMouse(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    input.x = (event.clientX - rect.left) * dpr;
    input.y = (event.clientY - rect.top) * dpr;
}

export function updateInputFromTouch(event, canvas) {
    event.preventDefault();
    if (event.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        input.x = (event.touches[0].clientX - rect.left) * dpr;
        input.y = (event.touches[0].clientY - rect.top) * dpr;
    }
}

export function getAimAngle(playerX, playerY) {
    return Math.atan2(input.y - playerY, input.x - playerX);
}