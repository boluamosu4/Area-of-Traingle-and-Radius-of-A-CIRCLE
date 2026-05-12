
        // document.querySelector('button').addEventListener('click', function() {
        //     const radius = parseFloat(document.getElementById('inputField').value);
        //     const resultDiv = Number(document.getElementById('result').value); 
        //     const area = Math.PI * radius * radius;
        //      resultDiv = area
        //     console.log(area)
        // });

const circleInput = document.getElementById('inputField');
const baseInput = document.getElementById('baseInput');
const heightInput = document.getElementById('heightInput');
const circleResult = document.getElementById('result');
const triangleResult = document.getElementById('triangleResult');

function calculateArea() {
    const radiusValue = circleInput.value.trim();
    if (!radiusValue) {
        circleResult.textContent = 'THE ANSWER: 0';
        return;
    }

    const radius = Number(radiusValue);
    const area = Math.PI * radius * radius;
    circleResult.textContent = 'THE ANSWER: ' + area.toFixed(2);
}

function calculateTriangleArea() {
    const baseValue = baseInput.value.trim();
    const heightValue = heightInput.value.trim();
    if (!baseValue || !heightValue) {
        triangleResult.textContent = 'THE ANSWER: ';
        return;
    }

    const base = Number(baseValue);
    const height = Number(heightValue);
    const area = 0.5 * base * height;
    triangleResult.textContent = 'THE ANSWER: ' + area.toFixed(2);
}

circleInput.addEventListener('input', () => {
    if (!circleInput.value.trim()) {
        circleResult.textContent = 'THE ANSWER: ';
    }
});

baseInput.addEventListener('input', () => {
    if (!baseInput.value.trim() || !heightInput.value.trim()) {
        triangleResult.textContent = 'THE ANSWER: ';
    }
});

heightInput.addEventListener('input', () => {
    if (!baseInput.value.trim() || !heightInput.value.trim()) {
        triangleResult.textContent = 'THE ANSWER: ';
    }
});
