import { updateLogs } from './data.js';

export class UpdateLogsManager {
    init(): void {
        const timelineEl = document.querySelector('.update-timeline');
        if (!timelineEl) return;
        
        timelineEl.innerHTML = '';
        
        // 按日期降序排序（最新的在前）
        const sortedLogs = [...updateLogs].sort((a, b) => 
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        
        sortedLogs.forEach(log => {
            const logEl = document.createElement('div');
            logEl.className = 'timeline-item';
            logEl.setAttribute('data-id', log.id.toString());
            logEl.setAttribute('data-type', log.type);
            
            const formattedDate = this.formatDate(log.date);
            
            logEl.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-date">${formattedDate}</div>
                <h4 class="timeline-title">${log.title}</h4>
                <p class="timeline-summary">${log.content.substring(0, 100)}${log.content.length > 100 ? '...' : ''}</p>
            `;
            
            logEl.addEventListener('click', () => {
                this.showUpdateLogModal(log);
            });
            
            timelineEl.appendChild(logEl);
        });
    }

    private showUpdateLogModal(log: any): void {
        const modalOverlay = document.getElementById('modalOverlay');
        const modalBody = document.getElementById('modalBody');
        
        if (!modalOverlay || !modalBody) return;
        
        const formattedDate = this.formatDate(log.date);
        
        modalBody.innerHTML = `
            <div class="modal-header">
                <h3 class="modal-title">${log.title}</h3>
                <div class="modal-date">${formattedDate}</div>
            </div>
            <div class="modal-text">
                <p>${log.content}</p>
            </div>
        `;
        
        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        this.setupModalEvents();
    }

    private hideModal(): void {
        const modalOverlay = document.getElementById('modalOverlay');
        if (!modalOverlay) return;
        
        modalOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    private formatDate(dateString: string): string {
        const date = new Date(dateString);
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const day = date.getDate().toString().padStart(2, "0");
        const year = date.getFullYear();
        return `${month}/${day}/${year}`;
    }

    private setupModalEvents(): void {
        const modalOverlay = document.getElementById('modalOverlay');
        const closeBtn = document.querySelector('.modal-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.hideModal());
        }
        
        if (modalOverlay) {
            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    this.hideModal();
                }
            });
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    }
}