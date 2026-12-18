import type { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "robo-hi",
    company: "Robo-hi Vietnam",
    role: { en: "Software Engineer", vi: "Kỹ sư Phần mềm" },
    period: { en: "7/2026 – Present", vi: "7/2026 – Hiện tại" },
    current: true,
    bullets: {
      en: [
        "Architected and maintained web management portals, real-time monitoring dashboards, and analytics views for fleet/robot operations—turning raw telemetry into actionable insights.",
        "Contributed to the DANCE project (human–robot collaboration workflows), designing clear task-state interfaces that keep robots and staff synchronized reliably.",
        "Supported the Swift Staff App mobile experience with step-by-step guided task execution, reducing onboarding time and repetitive briefing sessions.",
        "Partnered with product and operations teams to improve UI/UX clarity, system observability, and workflow efficiency.",
      ],
      vi: [
        "Thiết kế và phát triển cổng quản lý web, dashboard giám sát thời gian thực và phân tích dữ liệu vận hành robot.",
        "Tham gia dự án DANCE (phối hợp người – robot), xây dựng luồng trạng thái công việc rõ ràng giúp đồng bộ hiệu quả.",
        "Hỗ trợ ứng dụng di động Swift Staff App với hướng dẫn từng bước, giúp giảm thời gian đào tạo và các buổi hướng dẫn lặp lại.",
        "Phối hợp với team sản phẩm và vận hành để tối ưu trải nghiệm người dùng và khả năng quan sát hệ thống.",
      ],
    },
  },
  {
    id: "freelance-lthuetran",
    company: "Personal Portfolio — Marketing Designer (Freelance)",
    role: {
      en: "Fullstack Developer & UI Motion Designer",
      vi: "Fullstack Developer & UI Motion Designer",
    },
    period: { en: "8/2026 – 10/2026", vi: "8/2026 – 10/2026" },
    link: "https://lthuetran.id.vn",
    linkLabel: "lthuetran.id.vn",
    bullets: {
      en: [
        "Translated client requirements, CV, and event photography into a bespoke bilingual portfolio with custom UI interactions and smooth animations.",
        'Implemented technical SEO best practices (metadata, semantic structure, Google Search Console), ranking in the top 5 Google search results for keywords like "marketing portfolio" and "portfolio marketing".',
        "Built an intuitive admin CMS allowing content updates, event gallery uploads, and visitor engagement tracking.",
        "Integrated automated contact inquiry email notifications; delivered beyond client expectations.",
      ],
      vi: [
        "Thiết kế và xây dựng portfolio song ngữ hoàn chỉnh từ yêu cầu khách hàng, CV và ảnh sự kiện với hiệu ứng animation tự thiết kế.",
        'Tối ưu technical SEO (metadata, cấu trúc semantic, Search Console), đạt top 5 kết quả tìm kiếm Google cho các từ khóa như "marketing portfolio", "portfolio marketing".',
        "Xây dựng trang quản trị CMS giúp khách hàng tự cập nhật nội dung, tải ảnh mới và theo dõi lượt tương tác.",
        "Tích hợp gửi email tự động khi có người liên hệ; đạt kết quả vượt mong đợi của khách hàng.",
      ],
    },
  },
  {
    id: "cybertech",
    company: "Cybertech JSC",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    period: { en: "4/2025 – 5/2026", vi: "4/2025 – 5/2026" },
    bullets: {
      en: [
        "Developed fullstack systems for AI-powered kiosks, OCR document processing, banking, and enterprise management platforms.",
        "Built RESTful APIs using Python, FastAPI, and Django; designed MySQL, PostgreSQL, and MongoDB schemas with JWT, RBAC, and Celery background jobs.",
        "Developed responsive interfaces using Next.js, Angular, and Tailwind CSS for dashboards and AI kiosk flows.",
        "Integrated RAG pipelines, OpenAI, Gemini, Vintern, PaddleOCR, Vector Search, and WebSocket real-time synchronization.",
      ],
      vi: [
        "Phát triển hệ thống fullstack cho kiosk AI, xử lý tài liệu OCR, ngân hàng và quản trị doanh nghiệp.",
        "Xây dựng RESTful API với Python, FastAPI, Django; thiết kế MySQL, PostgreSQL, MongoDB kèm JWT, RBAC và Celery.",
        "Xây dựng giao diện responsive bằng Next.js, Angular và Tailwind CSS cho dashboard và kiosk AI.",
        "Tích hợp RAG, OpenAI, Gemini, Vintern, PaddleOCR, Vector Search và WebSocket real-time.",
      ],
    },
  },
];
