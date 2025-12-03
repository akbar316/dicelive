
document.addEventListener('DOMContentLoaded', () => {
    const toolsData = {
        'PDF Tools': {
            icon: 'fas fa-file-pdf',
            className: 'tool-card-pdf',
            tools: [
                { name: 'PDF Merger', page: 'tools/pdf/pdf-merger.html' },
                { name: 'Split', page: '#' },
                { name: 'Convert', page: '#' },
                { name: 'Sign', page: '#' },
            ]
        },
        'Text Tools': {
            icon: 'fas fa-font',
            className: 'tool-card-text',
            tools: [
                { name: 'Word Counter', page: 'tools/text/word-counter.html' },
                { name: 'Case Converter', page: 'tools/text/case-converter.html' },
                { name: 'Lorem Ipsum Generator', page: 'tools/text/lorem-ipsum-generator.html' },
                { name: 'Text Reverse', page: 'tools/text/text-reverse.html' }
            ]
        },
        'Developer Tools': {
            icon: 'fas fa-code',
            className: 'tool-card-dev',
            tools: [
                { name: 'JSON Formatter', page: 'tools/developer/json-formatter.html' },
                { name: 'URL Encoder/Decoder', page: 'tools/text/url-encoder-decoder.html' },
                { name: 'Base64 Encoder/Decoder', page: 'tools/text/base64-encoder-decoder.html' },
                { name: 'API Tester', page: '#' }
            ]
        },
        'Image Tools': {
            icon: 'fas fa-image',
            className: 'tool-card-image',
            tools: [
                { name: 'Image Resizer', page: 'tools/image/image-resizer.html' },
                { name: 'Image Cropper', page: 'tools/image/image-cropper.html' },
                { name: 'Image to Base64', page: 'tools/image/image-to-base64.html' },
                { name: 'Filter Studio', page: '#' }
            ]
        }
    };

    const toolsGrid = document.querySelector('.tools-grid');
    if (toolsGrid) {
        toolsGrid.innerHTML = '';

        for (const category in toolsData) {
            const categoryData = toolsData[category];
            const toolCard = document.createElement('div');
            toolCard.classList.add('tool-card', categoryData.className);

            let toolLinksHTML = '';
            categoryData.tools.forEach(tool => {
                toolLinksHTML += `<a href="${tool.page}">${tool.name}</a>`;
            });

            toolCard.innerHTML = `
                <h3>${category}</h3>
                <div class="main-icon-wrapper">
                  <i class="${categoryData.icon}"></i>
                </div>
                <div class="tool-links">
                    ${toolLinksHTML}
                </div>
            `;

            toolsGrid.appendChild(toolCard);
        }
    }
});
