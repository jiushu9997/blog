import { contacts } from './data.js';
export class ContactManager {
    init() {
        const contactGridEl = document.querySelector('.contact-icons-grid');
        if (!contactGridEl)
            return;
        contactGridEl.innerHTML = '';
        contacts.forEach(contact => {
            const contactEl = document.createElement('div');
            contactEl.className = 'contact-icon';
            contactEl.setAttribute('data-platform', contact.platform);
            contactEl.setAttribute('title', `${contact.platform}: ${contact.username}`);
            contactEl.innerHTML = `
                <i class="${contact.icon}"></i>
                <span class="contact-platform">${contact.platform}</span>
            `;
            contactEl.addEventListener('click', () => {
                if (contact.url) {
                    if (contact.url.startsWith('mailto:') || contact.url.startsWith('http')) {
                        window.open(contact.url, '_blank');
                    }
                    else {
                        window.location.href = contact.url;
                    }
                }
                else {
                    navigator.clipboard.writeText(contact.username).then(() => {
                        alert(`${contact.platform}信息已复制到剪贴板: ${contact.username}`);
                    }).catch(err => {
                        console.error('复制失败:', err);
                    });
                }
            });
            contactGridEl.appendChild(contactEl);
        });
    }
}
//# sourceMappingURL=contact.js.map