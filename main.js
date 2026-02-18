
class ImageCaption extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'wrapper');

        const image = document.createElement('img');
        image.setAttribute('src', this.getAttribute('src'));
        image.setAttribute('alt', 'AI Generated Image');

        const caption = document.createElement('p');
        caption.textContent = this.getAttribute('caption');

        const style = document.createElement('style');
        style.textContent = `
            .wrapper {
                text-align: center;
            }
            img {
                max-width: 100%;
                border-radius: 8px 8px 0 0;
            }
            p {
                margin: 10px;
            }
        `;

        shadow.appendChild(style);
        wrapper.appendChild(image);
        wrapper.appendChild(caption);
        shadow.appendChild(wrapper);
    }
}

customElements.define('image-caption', ImageCaption);

document.getElementById('generateBtn').addEventListener('click', () => {
    const script = document.getElementById('scriptInput').value;
    const paragraphs = script.split(/\n+/).filter(p => p.trim() !== '');
    const imageContainer = document.getElementById('imageContainer');
    imageContainer.innerHTML = '';

    paragraphs.forEach(p => {
        const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(p)}/300/200`;
        const imageCaption = document.createElement('image-caption');
        imageCaption.setAttribute('src', imageUrl);
        imageCaption.setAttribute('caption', p);
        imageContainer.appendChild(imageCaption);
    });
});
