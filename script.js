// 1. Target the elements
const greetingHeader = document.getElementById('greeting');
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const boxes = document.querySelectorAll('.box');

// 2. Function to change greeting text
greetBtn.addEventListener('click', () => {
    const userName = nameInput.value;
    if (userName.trim() !== "") {
        greetingHeader.textContent = `Hello, ${userName}`;
    } else {
        greetingHeader.textContent = "Hello";
    }
});

// 3. Loop through boxes to add click functionality
boxes.forEach(box => {
    box.addEventListener('click', () => {
        // The ID of each box matches its color name (red, blue, etc.)
        const color = box.id; 
        box.style.backgroundColor = color;
    });
});