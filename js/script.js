const tools = [
    { name: 'Word Counter', category: 'Text Tools', page: 'tools/text/word-counter.html' },
    { name: 'Image Resizer', category: 'Image Tools', page: 'tools/image/image-resizer.html' },
    { name: 'PDF Merger', category: 'PDF Tools', page: 'tools/pdf/pdf-merger.html' },
    { name: 'Unit Converter', category: 'Converter Tools', page: 'tools/converter/unit-converter.html' },
    { name: 'BMI Calculator', category: 'Calculator Tools', page: 'tools/calculator/bmi-calculator.html' },
    { name: 'JSON Formatter', category: 'Developer Tools', page: 'tools/developer/json-formatter.html' },
    { name: 'Meta Tag Generator', category: 'SEO Tools', page: 'tools/seo/meta-tag-generator.html' },
    { name: 'QR Code Generator', category: 'Utility Tools', page: 'tools/utility/qr-code-generator.html' },
    { name: 'Video to GIF Converter', category: 'Media Tools', page: 'tools/media/video-to-gif-converter.html' },
    { name: 'Inspirational Quote Generator', category: 'Miscellaneous Tools', page: 'tools/misc/inspirational-quote-generator.html' },
];

const categories = [...new Set(tools.map(tool => tool.category))];

const categoryButtonsContainer = document.querySelector('.category-buttons');
categories.forEach(category => {
    const button = document.createElement('button');
    button.classList.add('category-button');
    button.textContent = category;
    button.addEventListener('click', () => filterTools(category));
    categoryButtonsContainer.appendChild(button);
});

const toolsGrid = document.getElementById('tools-grid');

function displayTools(filteredTools) {
    toolsGrid.innerHTML = '';
    filteredTools.forEach(tool => {
        const toolCard = document.createElement('div');
        toolCard.classList.add('tool-card');
        toolCard.innerHTML = `
            <h3>${tool.name}</h3>
            <a href="${tool.page}">Go to tool</a>
        `;
        toolsGrid.appendChild(toolCard);
    });
}

function filterTools(category) {
    const filteredTools = tools.filter(tool => tool.category === category);
    displayTools(filteredTools);
}

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('keyup', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredTools = tools.filter(tool => tool.name.toLowerCase().includes(searchTerm));
    displayTools(filteredTools);
});

displayTools(tools);