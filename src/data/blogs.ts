import type { BlogArticle } from "@/types/portfolio";

export const blogsData: BlogArticle[] = [
  {
    id: "rag-prod",
    date: "Oct 2026",
    readTime: { en: "5 min read", vi: "5 phút đọc" },
    category: "AI Engineering",
    coverTag: "RAG · VECTOR SEARCH · PROD",
    title: {
      en: "Building Reliable RAG Pipelines in Production",
      vi: "Xây dựng RAG Pipeline ổn định trong Production",
    },
    excerpt: {
      en: "Lessons learned from semantic chunking, hybrid retrieval, and vector search latency optimization.",
      vi: "Kinh nghiệm từ semantic chunking, tìm kiếm kết hợp và tối ưu độ trễ vector search.",
    },
    callout: {
      en: "Key takeaway: Hybrid retrieval (BM25 + Vector Search) cut irrelevant context chunks significantly compared to pure embedding lookup.",
      vi: "Bài học chính: Tìm kiếm kết hợp (BM25 + Vector Search) giảm đáng kể ngữ cảnh nhiễu so với chỉ dùng embedding thuần.",
    },
    body: {
      en: [
        "Moving a Retrieval-Augmented Generation (RAG) demo into production requires much more than connecting an LLM to a vector database. Chunking boundaries, metadata filtering, and fallback handling determine real-world accuracy.",
        "In enterprise OCR and learning platforms, combining lexical search with MongoDB Atlas Vector Search consistently reduced irrelevant context while keeping latency predictable for end users.",
        "Adding lightweight caching for frequent semantic queries and structured prompt templates also keeps token costs under control as traffic scales.",
      ],
      vi: [
        "Đưa một bản demo RAG lên môi trường production đòi hỏi nhiều hơn việc nối LLM với vector database. Cách chia chunk, lọc metadata và xử lý fallback mới quyết định độ chính xác thực tế.",
        "Khi triển khai trên hệ thống OCR và học tập, việc kết hợp tìm kiếm từ khóa với MongoDB Atlas Vector Search giúp giảm ngữ cảnh nhiễu và giữ tốc độ phản hồi ổn định.",
        "Bổ sung lớp cache cho các truy vấn phổ biến và chuẩn hóa prompt template cũng giúp kiểm soát chi phí token hiệu quả hơn.",
      ],
    },
  },
  {
    id: "ws-realtime",
    date: "Sep 2026",
    readTime: { en: "4 min read", vi: "4 phút đọc" },
    category: "Architecture",
    coverTag: "WEBSOCKET · ROBOTICS · SYNC",
    title: {
      en: "Real-Time State Sync with WebSockets for Robotics & Kiosks",
      vi: "Đồng bộ trạng thái Real-time với WebSocket cho Robot & Kiosk",
    },
    excerpt: {
      en: "Keeping dashboards, physical kiosks, and mobile staff apps reliably synchronized.",
      vi: "Giữ dashboard, kiosk và ứng dụng nhân viên luôn đồng bộ chính xác.",
    },
    callout: {
      en: "Always pair WebSocket streams with an idempotent REST snapshot endpoint for clean recovery after network drops.",
      vi: "Luôn kết hợp luồng WebSocket với một REST snapshot endpoint để phục hồi trạng thái mượt sau khi rớt mạng.",
    },
    body: {
      en: [
        "When hardware devices or robots emit continuous state updates, polling quickly becomes wasteful. Designing clean WebSocket event contracts with reconnection backoff ensures operators always see fresh state.",
        "Pairing real-time streams with lightweight REST snapshots makes initial load fast and recovery seamless after network blips.",
      ],
      vi: [
        "Khi thiết bị hoặc robot gửi trạng thái liên tục, polling gây lãng phí tài nguyên. Thiết kế sự kiện WebSocket rõ ràng kèm cơ chế tự kết nối lại giúp người vận hành luôn theo dõi chính xác.",
        "Kết hợp luồng real-time với REST snapshot khi khởi tạo giúp tải trang nhanh và phục hồi mượt khi mạng gián đoạn.",
      ],
    },
  },
  {
    id: "seo-portfolio",
    date: "Aug 2026",
    readTime: { en: "4 min read", vi: "4 phút đọc" },
    category: "Frontend & SEO",
    coverTag: "SEO · TOP 5 · CMS",
    title: {
      en: "From Figma to Top-5 Search Ranking: A Freelance Portfolio Case",
      vi: "Từ Figma đến Top 5 Google: Case study làm Freelance Portfolio",
    },
    excerpt: {
      en: "How semantic HTML, clean metadata, and CMS flexibility helped lthuetran.id.vn stand out.",
      vi: "Cách HTML semantic, metadata chuẩn và CMS giúp lthuetran.id.vn nổi bật.",
    },
    callout: {
      en: "Technical SEO + fast media loading pushed target keywords into the top 5 Google search results organically.",
      vi: "Technical SEO kết hợp tối ưu tải ảnh giúp các từ khóa mục tiêu vào top 5 kết quả tìm kiếm Google tự nhiên.",
    },
    body: {
      en: [
        "Visual polish catches a recruiter’s eye, but technical SEO ensures they find the site in the first place. Structuring headings, Open Graph tags, and fast-loading assets pushed target keywords into the top 5 results.",
        "Adding a custom admin CMS meant the client could update event galleries independently without waiting on developer deployments.",
      ],
      vi: [
        "Hiệu ứng đẹp giúp gây ấn tượng ngay lập tức, nhưng technical SEO mới giúp nhà tuyển dụng tìm thấy trang. Cấu trúc semantic, Open Graph và tối ưu tốc độ tải đã đưa các từ khóa mục tiêu vào top 5.",
        "Việc tích hợp trang quản trị CMS giúp khách hàng tự cập nhật ảnh sự kiện nhanh chóng mà không cần chờ chỉnh code.",
      ],
    },
  },
];
