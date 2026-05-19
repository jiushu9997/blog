interface Color {
    name: string;
    value: string;
}

export class PixelArtGame {
    private canvas: HTMLCanvasElement | null = null;
    private ctx: CanvasRenderingContext2D | null = null;
    private colorPalette: HTMLElement | null = null;
    private clearBtn: HTMLElement | null = null;

    private colors: Color[] = [
        { name: '薄荷绿', value: '#a7ffeb' },
        { name: '薰衣草紫', value: '#e1bee7' },
        { name: '蜜桃粉', value: '#ffccbc' },
        { name: '奶油黄', value: '#fff8e1' },
        { name: '粉蓝色', value: '#bbdefb' },
        { name: '淡黄色', value: '#fff9c4' },
        { name: '橡皮擦', value: '#ffffff' }
    ];

    private gridSize = 16;
    private cellSize = 0;
    private currentColor = '';
    private isDrawing = false;

    init(): void {
        this.canvas = document.getElementById('pixelCanvas') as HTMLCanvasElement;
        this.colorPalette = document.querySelector('.color-palette');
        this.clearBtn = document.querySelector('.clear-btn');
        if (!this.canvas || !this.colorPalette) return;

        this.ctx = this.canvas.getContext('2d');
        if (!this.ctx) return;

        this.currentColor = this.colors[0].value;
        this.cellSize = this.canvas.width / this.gridSize;

        this.initCanvas();
        this.createColorPalette();
        this.bindEvents();
    }

    private initCanvas(): void {
        if (!this.ctx || !this.canvas) return;

        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = '#f0f0f0';
        this.ctx.lineWidth = 1;

        for (let i = 0; i <= this.gridSize; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.cellSize, 0);
            this.ctx.lineTo(i * this.cellSize, this.canvas.height);
            this.ctx.stroke();
            
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.cellSize);
            this.ctx.lineTo(this.canvas.width, i * this.cellSize);
            this.ctx.stroke();
        }
    }

    private createColorPalette(): void {
        if (!this.colorPalette) return;

        this.colorPalette.innerHTML = '';
        this.colors.forEach((color, index) => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            if (index === this.colors.length - 1) {
                swatch.setAttribute('data-color', 'white');
            }
            swatch.style.backgroundColor = color.value;
            swatch.title = color.name;
            
            if (index === 0) {
                swatch.classList.add('active');
            }

            swatch.addEventListener('click', () => {
                document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
                swatch.classList.add('active');
                this.currentColor = color.value;
            });

            this.colorPalette!.appendChild(swatch);
        });
    }

    private drawCell(x: number, y: number): void {
        if (!this.ctx || !this.canvas) return;

        const gridX = Math.floor(x / this.cellSize);
        const gridY = Math.floor(y / this.cellSize);
        
        if (gridX >= 0 && gridX < this.gridSize && gridY >= 0 && gridY < this.gridSize) {
            this.ctx.fillStyle = this.currentColor;
            this.ctx.fillRect(gridX * this.cellSize, gridY * this.cellSize, this.cellSize, this.cellSize);
            
            this.ctx.strokeStyle = '#f0f0f0';
            this.ctx.strokeRect(gridX * this.cellSize, gridY * this.cellSize, this.cellSize, this.cellSize);
        }
    }

    private bindEvents(): void {
        if (!this.canvas) return;

        this.canvas.addEventListener('mousedown', (e: MouseEvent) => {
            this.isDrawing = true;
            const rect = this.canvas!.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.drawCell(x, y);
        });

        this.canvas.addEventListener('mousemove', (e: MouseEvent) => {
            if (!this.isDrawing) return;
            const rect = this.canvas!.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            this.drawCell(x, y);
        });

        this.canvas.addEventListener('mouseup', () => {
            this.isDrawing = false;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.isDrawing = false;
        });

        if (this.clearBtn) {
            this.clearBtn.addEventListener('click', () => {
                if (!this.ctx || !this.canvas) return;
                
                this.ctx.fillStyle = '#ffffff';
                this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
                
                this.ctx.strokeStyle = '#f0f0f0';
                for (let i = 0; i <= this.gridSize; i++) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(i * this.cellSize, 0);
                    this.ctx.lineTo(i * this.cellSize, this.canvas.height);
                    this.ctx.stroke();
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(0, i * this.cellSize);
                    this.ctx.lineTo(this.canvas.width, i * this.cellSize);
                    this.ctx.stroke();
                }
            });
        }

    }
}