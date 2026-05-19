import { works } from "./data.js";
import { Work } from "./types.js";
import { ScrollAnimator } from "./scroll.js";
import { ThemeManager } from "./theme toggle.js";

export class WorksApp {
  private worksGrid: HTMLElement | null = null;
  private allWorks: Work[] = works;

  constructor() {
    this.init();
  }

  private init(): void {
    this.cacheElements();
    this.renderWorks();
    ScrollAnimator.init();
  }

  private cacheElements(): void {
    this.worksGrid = document.getElementById("worksGrid");
  }

  private renderWorks(): void {
    if (!this.worksGrid) return;

    this.worksGrid.innerHTML = "";

    this.allWorks.forEach((work, index) => {
      const workCard = this.createWorkCard(work, index);
      this.worksGrid?.appendChild(workCard);
    });
  }

  private createWorkCard(work: Work, index: number): HTMLElement {
    const card = document.createElement("article");
    card.className = "work-card fade-in";
    card.style.animationDelay = `${index * 0.1}s`;

    const categoryNames: Record<string, string> = {
      js: "JS",
      ts: "TS",
      react: "React",
      vue: "Vue",
    };

    const categoryName = categoryNames[work.category] || work.category;
    const featuredBadge = work.featured
      ? '<span class="featured-badge">精选</span>'
      : "";

    card.innerHTML = `
            <div class="work-card-inner">
                ${featuredBadge}
                <div class="work-image">
                    <img src="${work.imageUrl}" alt="${work.title}" loading="lazy">
                    <div class="work-overlay">
                        <div class="work-overlay-content">
                            <h4>项目预览</h4>
                            <div class="work-overlay-buttons">
                                ${
                                  work.demoUrl
                                    ? `
                                    <a href="${work.demoUrl}" class="work-btn demo-btn" target="_blank">
                                        <i class="fas fa-external-link-alt"></i> 演示
                                    </a>
                                `
                                    : ""
                                }
                                ${
                                  work.githubUrl
                                    ? `
                                    <a href="${work.githubUrl}" class="work-btn github-btn" target="_blank">
                                        <i class="fab fa-github"></i> 代码
                                    </a>
                                `
                                    : ""
                                }
                            </div>
                        </div>
                    </div>
                </div>
                <div class="work-content">
                    <div class="work-header">
                        <h3 class="work-title">${work.title}</h3>
                        <span class="work-category">${categoryName}</span>
                    </div>
                    <p class="work-description">${work.description}</p>
                    <div class="work-technologies">
                        ${work.technologies
                          .map(
                            (tech) => `
                            <span class="work-tech">${tech}</span>
                        `,
                          )
                          .join("")}
                    </div>
                    <div class="work-footer">
                        <button class="work-detail-btn" data-work-id="${work.id}">
                            <i class="fas fa-info-circle"></i> 项目详情
                        </button>
                    </div>
                </div>
            </div>
        `;

    const detailBtn = card.querySelector(".work-detail-btn");
    if (detailBtn) {
      detailBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.showWorkDetail(work);
      });
    }

    card.addEventListener("click", () => {
      this.showWorkDetail(work);
    });

    return card;
  }

  private showWorkDetail(work: Work): void {
    const categoryNames: Record<string, string> = {
      js: "JS",
      ts: "TS",
      react: "React",
      vue: "Vue",
    };

    const categoryName = categoryNames[work.category] || work.category;

    const detailHTML = `
            <div class="work-detail-modal">
                <div class="work-detail-content">
                    <button class="work-detail-close">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="work-detail-header">
                        <h2>${work.title}</h2>
                        <div class="work-detail-meta">
                            <span class="work-detail-category">${categoryName}</span>
                            ${work.featured ? '<span class="work-detail-featured">精选项目</span>' : ""}
                        </div>
                    </div>
                    <div class="work-detail-body">
                        <div class="work-detail-image">
                            <img src="${work.imageUrl}" alt="${work.title}">
                        </div>
                        <div class="work-detail-description">
                            <h3>项目描述</h3>
                            <p>${work.description}</p>
                        </div>
                        <div class="work-detail-technologies">
                            <h3>使用技术</h3>
                            <div class="work-detail-tech-list">
                                ${work.technologies
                                  .map(
                                    (tech) => `
                                    <span class="work-detail-tech">${tech}</span>
                                `,
                                  )
                                  .join("")}
                            </div>
                        </div>
                        <div class="work-detail-links">
                            <h3>项目链接</h3>
                            <div class="work-detail-buttons">
                                ${
                                  work.demoUrl
                                    ? `
                                    <a href="${work.demoUrl}" class="work-detail-btn demo-btn" target="_blank">
                                        <i class="fas fa-external-link-alt"></i> 查看演示
                                    </a>
                                `
                                    : ""
                                }
                                ${
                                  work.githubUrl
                                    ? `
                                    <a href="${work.githubUrl}" class="work-detail-btn github-btn" target="_blank">
                                        <i class="fab fa-github"></i> GitHub仓库
                                    </a>
                                `
                                    : ""
                                }
                                <button class="work-detail-btn close-btn">
                                    <i class="fas fa-times"></i> 关闭
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

    const modalContainer = document.createElement("div");
    modalContainer.innerHTML = detailHTML;
    document.body.appendChild(modalContainer);

    const modal = modalContainer.querySelector(
      ".work-detail-modal",
    ) as HTMLElement;
    const closeBtn = modalContainer.querySelector(".work-detail-close");
    const closeDetailBtn = modalContainer.querySelector(".close-btn");

    setTimeout(() => modal.classList.add("active"), 10);

    const closeModal = () => {
      modal.classList.remove("active");
      setTimeout(() => modalContainer.remove(), 300);
    };

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (closeDetailBtn) closeDetailBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", handleEscape);

    modalContainer.addEventListener("remove", () => {
      document.removeEventListener("keydown", handleEscape);
    });
  }

}

document.addEventListener("DOMContentLoaded", () => {
  const themeManager = new ThemeManager();
  themeManager.init();

  new WorksApp();

  console.log(
    "%c💻 作品页面已加载",
    "color: #ffccbc; font-size: 16px; font-weight: bold;",
  );
});
