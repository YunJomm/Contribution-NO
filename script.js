

const generateCodeButton = document.getElementById('generateCode');
const generateCode = document.getElementById('generatedCode');


generateCodeButton.addEventListener('click', () => {
    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    generatedCode.innerText = `${code}`;
})