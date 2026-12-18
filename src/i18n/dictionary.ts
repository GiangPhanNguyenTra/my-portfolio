import type { Dictionary, Language } from "./types";

export const dictionaries: Record<Language, Dictionary> = {
  en: {
    "nav.about": "About",
    "nav.certs": "Certs",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.blogs": "Blogs",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",

    "hero.badge": "Open to Fullstack, Backend & Mobile Opportunities",
    "hero.role": "Software Engineer · Fullstack, Mobile & AI Systems",
    "hero.bio":
      "Software Engineer with hands-on experience building end-to-end systems across web, mobile, backend, and AI-driven components. Strong in system design, API development, and data modeling—focused on delivering scalable, high-performance, and maintainable software.",
    "hero.ctaProjects": "View Projects",
    "hero.ctaContact": "Contact Me",
    "hero.eduLabel": "Education",
    "hero.eduPeriod": "2022 – 2026",
    "hero.eduSchool": "University of Information Technology",
    "hero.eduDegree":
      "VNU – Ho Chi Minh City · Bachelor of Software Engineering",
    "hero.gpaLabel": "Cumulative GPA",
    "hero.eduHonors": "Graduated with Excellence",

    "certs.eyebrow": "01 / Credentials",
    "certs.title": "Certifications & Scholarships",
    "certs.hint": "Hover to spread · Click to inspect",
    "certs.verified": "Verified",
    "certs.previewLabel": "Official Credential Preview",
    "certs.replaceNote":
      "You can replace the preview card above with an official certificate image URL anytime.",

    "skills.eyebrow": "02 / Tech Stack",
    "skills.title": "Skills & Expertise",
    "skills.subtitle":
      "Full-lifecycle engineering from responsive web & mobile interfaces to distributed backends and production AI workflows.",
    "skills.toolkitTitle": "Interactive Toolkit",
    "skills.toolkitSub": "Hover any node to inspect stack role",
    "skills.orbitSummary": "10+ stack",

    "exp.eyebrow": "03 / Career Timeline",
    "exp.title": "Experience",
    "exp.current": "Current",

    "proj.eyebrow": "04 / Selected Work",
    "proj.title": "Personal Projects",
    "proj.subtitle":
      "End-to-end builds across AI orchestration, low-latency backends, fullstack platforms, and mobile apps.",
    "proj.hoverHint":
      "Hover the showcase to snap projects into a clean grid · Click any card for case study",
    "proj.orbitView": "Orbit View",
    "proj.gridView": "Grid View",
    "proj.filterAll": "All",
    "proj.caseStudy": "Case Study →",
    "proj.overview": "Overview",
    "proj.features": "Key Highlights",
    "proj.techStack": "Tech Stack",
    "proj.viewAll": "All Projects",
    "proj.viewFullPage": "Open Full Page",
    "proj.backList": "Back to Projects",
    "proj.backHome": "Back to Portfolio",

    "blog.eyebrow": "05 / Engineering Notes",
    "blog.title": "Blog & Articles",
    "blog.subtitle":
      "Notes on architecture, real-time systems, SEO engineering, and lessons learned shipping production apps.",
    "blog.readNote": "Read note →",
    "blog.keyTakeaway": "Key Takeaway",
    "blog.viewAll": "All Articles",
    "blog.viewFullPage": "Open Article Page",
    "blog.backList": "Back to Blogs",
    "blog.backHome": "Back to Portfolio",
    "blog.thanks": "Thanks for reading this engineering note.",

    "test.eyebrow": "06 / Feedback",
    "test.title": "Testimonials",
    "test.subtitle":
      "What clients, engineering teammates, and operations stakeholders say about collaborating together.",

    "contact.eyebrow": "07 / Get in Touch",
    "contact.title": "Let's build something reliable together.",
    "contact.desc":
      "Open to software engineering roles, fullstack/mobile freelance, and tech collaborations. Drop a message, and I’ll reply soon.",
    "contact.formName": "Your Name",
    "contact.formEmail": "Email Address",
    "contact.formSubject": "Subject",
    "contact.formMessage": "Message",
    "contact.placeholderName": "Alex Nguyen",
    "contact.placeholderEmail": "alex@company.com",
    "contact.placeholderSubject": "Software Engineer Opportunity",
    "contact.placeholderMessage": "Tell me about the role or project...",
    "contact.send": "Send Message",
    "contact.toastSent": "Message received! I'll respond shortly.",

    "footer.rights": "Built with modern web standards.",
    "footer.top": "Back to top ↑",
    "common.backHome": "Back to Portfolio",
    "common.closeModal": "Close modal",
  },
  vi: {
    "nav.about": "Giới thiệu",
    "nav.certs": "Chứng chỉ",
    "nav.skills": "Kỹ năng",
    "nav.experience": "Kinh nghiệm",
    "nav.projects": "Dự án",
    "nav.blogs": "Blog",
    "nav.testimonials": "Đánh giá",
    "nav.contact": "Liên hệ",

    "hero.badge": "Sẵn sàng cho các cơ hội Fullstack, Backend & Mobile",
    "hero.role": "Kỹ sư Phần mềm · Fullstack, Mobile & Hệ thống AI",
    "hero.bio":
      "Kỹ sư phần mềm có kinh nghiệm thực chiến xây dựng hệ thống end-to-end từ web, mobile, backend đến tích hợp AI. Vững về thiết kế hệ thống, phát triển API và mô hình hóa dữ liệu — tập trung vào phần mềm mở rộng tốt, hiệu năng cao và dễ bảo trì.",
    "hero.ctaProjects": "Xem Dự án",
    "hero.ctaContact": "Liên hệ ngay",
    "hero.eduLabel": "Học vấn",
    "hero.eduPeriod": "2022 – 2026",
    "hero.eduSchool": "Trường Đại học Công nghệ Thông tin",
    "hero.eduDegree": "ĐHQG TP.HCM · Cử nhân Kỹ thuật Phần mềm",
    "hero.gpaLabel": "GPA Tích lũy",
    "hero.eduHonors": "Tốt nghiệp loại Xuất sắc",

    "certs.eyebrow": "01 / Chứng nhận",
    "certs.title": "Chứng chỉ & Học bổng",
    "certs.hint": "Di chuột để xòe thẻ · Click để xem chi tiết",
    "certs.verified": "Đã xác thực",
    "certs.previewLabel": "Xem trước chứng nhận",
    "certs.replaceNote":
      "Bạn có thể thay khung xem trước phía trên bằng ảnh chứng chỉ thật bất cứ lúc nào.",

    "skills.eyebrow": "02 / Công nghệ",
    "skills.title": "Kỹ năng & Chuyên môn",
    "skills.subtitle":
      "Phát triển trọn vòng đời từ giao diện web/mobile đến backend phân tán và quy trình AI thực tế.",
    "skills.toolkitTitle": "Bộ công cụ tương tác",
    "skills.toolkitSub": "Di chuột vào từng node để xem vai trò",
    "skills.orbitSummary": "10+ công nghệ",

    "exp.eyebrow": "03 / Hành trình sự nghiệp",
    "exp.title": "Kinh nghiệm làm việc",
    "exp.current": "Hiện tại",

    "proj.eyebrow": "04 / Sản phẩm nổi bật",
    "proj.title": "Dự án cá nhân",
    "proj.subtitle":
      "Các hệ thống end-to-end từ AI orchestration, backend độ trễ thấp đến web fullstack và ứng dụng mobile.",
    "proj.hoverHint":
      "Di chuột vào khu vực hiển thị để xếp gọn thành lưới · Click thẻ để xem case study",
    "proj.orbitView": "Chế độ Orbit",
    "proj.gridView": "Chế độ Lưới",
    "proj.filterAll": "Tất cả",
    "proj.caseStudy": "Chi tiết →",
    "proj.overview": "Tổng quan dự án",
    "proj.features": "Điểm nổi bật",
    "proj.techStack": "Công nghệ sử dụng",
    "proj.viewAll": "Tất cả dự án",
    "proj.viewFullPage": "Mở trang đầy đủ",
    "proj.backList": "Quay lại Dự án",
    "proj.backHome": "Về trang chủ",

    "blog.eyebrow": "05 / Ghi chép kỹ thuật",
    "blog.title": "Blog & Bài viết",
    "blog.subtitle":
      "Chia sẻ về kiến trúc hệ thống, real-time WebSocket, tối ưu SEO và kinh nghiệm triển khai sản phẩm.",
    "blog.readNote": "Đọc bài →",
    "blog.keyTakeaway": "Điểm cốt lõi",
    "blog.viewAll": "Tất cả bài viết",
    "blog.viewFullPage": "Mở trang bài viết",
    "blog.backList": "Quay lại Blog",
    "blog.backHome": "Về trang chủ",
    "blog.thanks": "Cảm ơn bạn đã dành thời gian đọc bài viết này.",

    "test.eyebrow": "06 / Phản hồi",
    "test.title": "Đánh giá & Nhận xét",
    "test.subtitle":
      "Cảm nhận từ khách hàng, đồng đội và các đối tác vận hành khi cùng triển khai sản phẩm.",

    "contact.eyebrow": "07 / Kết nối",
    "contact.title": "Cùng xây dựng những sản phẩm chất lượng.",
    "contact.desc":
      "Sẵn sàng trao đổi về cơ hội Software Engineer, dự án freelance fullstack/mobile hoặc hợp tác kỹ thuật.",
    "contact.formName": "Họ và tên",
    "contact.formEmail": "Địa chỉ Email",
    "contact.formSubject": "Tiêu đề",
    "contact.formMessage": "Nội dung",
    "contact.placeholderName": "Nguyễn Minh Anh",
    "contact.placeholderEmail": "anh@company.com",
    "contact.placeholderSubject": "Cơ hội hợp tác Software Engineer",
    "contact.placeholderMessage":
      "Chia sẻ thêm về vị trí hoặc dự án của bạn...",
    "contact.send": "Gửi tin nhắn",
    "contact.toastSent": "Đã nhận tin nhắn! Tôi sẽ phản hồi sớm nhất.",

    "footer.rights": "Thiết kế theo chuẩn web hiện đại.",
    "footer.top": "Lên đầu trang ↑",
    "common.backHome": "Về trang chủ",
    "common.closeModal": "Đóng cửa sổ",
  },
};
