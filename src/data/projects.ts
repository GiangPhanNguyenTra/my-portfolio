import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    id: "wordwise",
    tags: ["ai", "fullstack", "mobile"],
    categoryLabel: "AI Integration",
    title: "WordWise AI Ecosystem",
    subtitle: {
      en: "Fullstack AI Developer · Multi-Agent Chatbot & Pronunciation",
      vi: "Fullstack AI Developer · Multi-Agent Chatbot & Chấm phát âm",
    },
    period: "9/2025 – 12/2025",
    role: {
      en: "Fullstack Developer · Team of 2",
      vi: "Fullstack Developer · Nhóm 2 người",
    },
    accentColor: "#F5B301",
    artLabel: "AI · LANGGRAPH · WHISPER",
    desc: {
      en: "Fullstack AI learning platform spanning Web, Mobile, Extension, Spring Boot Core Service, and FastAPI AI microservices with RAG chatbot and pronunciation scoring.",
      vi: "Nền tảng học tập AI đa nền tảng gồm Web, Mobile, Extension, Spring Boot Core và các microservices AI (chatbot RAG, chấm phát âm bằng Whisper).",
    },
    overview: {
      en: "Built across Web (Next.js), Mobile (React Native), Browser Extension, Spring Boot Core Service, and FastAPI AI microservices. Integrated LangGraph stateful agents, MongoDB Atlas Vector Search, OpenAI Whisper, DTW, Levenshtein Distance, KeyBERT, and CEFR filtering for end-to-end vocabulary acquisition.",
      vi: "Xây dựng trọn vẹn trên Web (Next.js), Mobile (React Native), Browser Extension, Spring Boot Core Service và FastAPI AI microservices. Tích hợp LangGraph, MongoDB Atlas Vector Search, OpenAI Whisper, DTW, Levenshtein Distance, KeyBERT và lọc CEFR để tối ưu quy trình học từ vựng.",
    },
    features: {
      en: [
        "Cross-platform vocabulary sync across Web, Mobile & Browser Extension",
        "LangGraph multi-agent conversational assistant powered by RAG",
        "Speech pronunciation scoring using Whisper + Dynamic Time Warping (DTW)",
        "Automated news vocabulary extraction with KeyBERT & CEFR level filtering",
      ],
      vi: [
        "Đồng bộ từ vựng đa nền tảng giữa Web, Mobile và Browser Extension",
        "Trợ lý hội thoại đa tác tử LangGraph kết hợp RAG",
        "Chấm điểm phát âm bằng OpenAI Whisper + Dynamic Time Warping (DTW)",
        "Trích xuất từ vựng tự động từ bài báo với KeyBERT & phân loại CEFR",
      ],
    },
    highlights: [
      { label: { en: "Architecture", vi: "Kiến trúc" }, value: "5 Services" },
      { label: { en: "AI Stack", vi: "Công nghệ AI" }, value: "LangGraph + Whisper" },
    ],
    tech: ["Next.js", "React Native", "Spring Boot", "FastAPI", "LangGraph", "Whisper"],
    github: "https://github.com/GiangPhanNguyenTra/wordwise-chatbot",
  },
  {
    id: "ride-hailing",
    tags: ["backend"],
    categoryLabel: "Backend Optimization",
    title: "Ride-Hailing Dispatch System",
    subtitle: {
      en: "Backend Developer · High-Throughput Driver Matching",
      vi: "Backend Developer · Tối ưu ghép nối tài xế",
    },
    period: "2025",
    role: { en: "Backend Developer", vi: "Backend Developer" },
    accentColor: "#FED053",
    artLabel: "KDTREE · < 5s MATCHING",
    desc: {
      en: "Matching drivers in under 5 seconds using spatial KDTree indexing and concurrent ThreadPoolExecutor pipelines.",
      vi: "Ghép nối tài xế dưới 5 giây bằng cấu trúc dữ liệu không gian KDTree và xử lý song song ThreadPoolExecutor.",
    },
    overview: {
      en: "Solved low-latency nearest-driver assignment under heavy concurrency by keeping an in-memory KDTree spatial index combined with non-blocking ThreadPoolExecutor workers and Redis state locking, bringing P99 matching latency down to 3.8s.",
      vi: "Giải quyết bài toán tìm tài xế gần nhất khi tải đồng thời cao bằng cách duy trì chỉ mục không gian KDTree trong bộ nhớ kết hợp ThreadPoolExecutor và khóa trạng thái Redis, giảm P99 latency xuống còn 3.8 giây.",
    },
    features: {
      en: [
        "O(log N) spatial driver lookup using in-memory KDTree",
        "Concurrent dispatch pipeline with ThreadPoolExecutor",
        "Atomic driver reservation with Redis locking",
        "P99 matching latency reduced to 3.8s under load",
      ],
      vi: [
        "Truy vấn vị trí O(log N) bằng KDTree trong bộ nhớ",
        "Pipeline ghép nối song song với ThreadPoolExecutor",
        "Giữ chỗ tài xế an toàn bằng cơ chế khóa Redis",
        "Giảm độ trễ P99 xuống 3.8 giây dưới tải cao",
      ],
    },
    highlights: [
      { label: { en: "P99 Latency", vi: "Độ trễ P99" }, value: "3.8 seconds" },
      { label: { en: "Algorithm", vi: "Thuật toán" }, value: "KDTree Spatial Index" },
    ],
    tech: ["Python", "FastAPI", "KDTree", "ThreadPoolExecutor", "Redis"],
    github: "https://github.com/GiangPhanNguyenTra/Demo_MatchingDriver",
  },
  {
    id: "dynamic-pricing",
    tags: ["backend", "ai"],
    categoryLabel: "Pricing Engine",
    title: "Dynamic Price Calculator",
    subtitle: {
      en: "Backend Developer · Real-Time Supply/Demand Pricing",
      vi: "Backend Developer · Tính giá động theo cung cầu",
    },
    period: "2025",
    role: { en: "Backend Developer", vi: "Backend Developer" },
    accentColor: "#F5B301",
    artLabel: "10,000 TRIPS · < 3s",
    desc: {
      en: "Dynamic pricing engine computing fares for 10,000 trips in under 3 seconds based on live supply and demand signals.",
      vi: "Engine tính giá động xử lý 10.000 chuyến trong chưa đầy 3 giây dựa trên dữ liệu cung/cầu thực tế.",
    },
    overview: {
      en: "Vectorized multi-factor surge pricing engine modeling real-time driver supply, passenger demand, weather conditions, and traffic density across 10,000 simultaneous trip requests without creating a compute bottleneck.",
      vi: "Engine tính giá surge đa biến được vector hóa bằng NumPy & Pandas, tổng hợp tín hiệu cung/cầu tài xế, thời tiết và mật độ giao thông cho 10.000 yêu cầu đồng thời trong chưa tới 3 giây.",
    },
    features: {
      en: [
        "Vectorized NumPy/Pandas fare calculation for 10k concurrent trips",
        "Multi-signal weighting: supply, demand, weather & traffic",
        "Asynchronous batch processing with FastAPI & Celery",
      ],
      vi: [
        "Tính toán vector hóa với NumPy/Pandas cho 10.000 chuyến đồng thời",
        "Tổng hợp đa tín hiệu: cung, cầu, thời tiết & giao thông",
        "Xử lý hàng đợi bất đồng bộ với FastAPI & Celery",
      ],
    },
    highlights: [
      { label: { en: "Throughput", vi: "Thông lượng" }, value: "10,000 trips < 3s" },
      { label: { en: "Engine", vi: "Công nghệ" }, value: "Vectorized NumPy" },
    ],
    tech: ["Python", "Pandas", "NumPy", "FastAPI", "Celery"],
    github: "https://github.com/GiangPhanNguyenTra/Demo_PriceCalculator",
  },
  {
    id: "toxic-comment",
    tags: ["ai"],
    categoryLabel: "Machine Learning",
    title: "Toxic Comment Classification",
    subtitle: {
      en: "Machine Learning Engineer · Fine-tuned RoBERTa",
      vi: "Machine Learning Engineer · Fine-tune RoBERTa",
    },
    period: "2025",
    role: { en: "Machine Learning Engineer", vi: "Machine Learning Engineer" },
    accentColor: "#FED053",
    artLabel: "98.97% ROC-AUC",
    desc: {
      en: "Fine-tuned RoBERTa transformer achieving 98.97% ROC-AUC with mixed-precision training for automated content moderation.",
      vi: "Fine-tune mô hình RoBERTa đạt 98.97% ROC-AUC với mixed precision phục vụ kiểm duyệt bình luận tự động.",
    },
    overview: {
      en: "Multi-label NLP toxicity classifier built with HuggingFace Transformers and PyTorch FP16 mixed-precision training (`autocast`), reducing GPU VRAM footprint by ~45% while preserving a 98.97% ROC-AUC validation score.",
      vi: "Hệ thống phân loại bình luận độc hại đa nhãn sử dụng HuggingFace Transformers và PyTorch FP16 mixed precision (`autocast`), giảm ~45% VRAM GPU nhưng vẫn giữ nguyên độ chính xác 98.97% ROC-AUC.",
    },
    features: {
      en: [
        "Multi-label toxicity classification across 6 moderation categories",
        "FP16 Mixed Precision Training cutting VRAM usage by ~45%",
        "Reproducible preprocessing and ROC-AUC evaluation pipeline",
      ],
      vi: [
        "Phân loại đa nhãn theo 6 nhóm nội dung độc hại",
        "Huấn luyện FP16 Mixed Precision giảm ~45% bộ nhớ VRAM",
        "Pipeline tiền xử lý và đánh giá ROC-AUC nhất quán",
      ],
    },
    highlights: [
      { label: { en: "Validation", vi: "Độ chính xác" }, value: "98.97% ROC-AUC" },
      { label: { en: "Optimization", vi: "Tối ưu" }, value: "-45% VRAM (FP16)" },
    ],
    tech: ["PyTorch", "HuggingFace", "RoBERTa", "NLP"],
    github: "https://github.com/GiangPhanNguyenTra/multi-toxic-text-detection",
  },
  {
    id: "edukit",
    tags: ["fullstack"],
    categoryLabel: "EdTech Workspace",
    title: "Edukit Teacher Workspace",
    subtitle: {
      en: "Fullstack Developer · Classroom & Lesson Management",
      vi: "Fullstack Developer · Không gian làm việc cho giáo viên",
    },
    period: "2026",
    role: { en: "Fullstack Developer", vi: "Fullstack Developer" },
    accentColor: "#F5B301",
    artLabel: "CLASSROOM · WORKSPACE",
    desc: {
      en: "Centralized workspace helping teachers organize lesson plans, track student progress, and manage classroom resources cleanly.",
      vi: "Nền tảng tập trung giúp giáo viên quản lý giáo án, theo dõi tiến độ học tập và tài nguyên lớp học trực quan.",
    },
    overview: {
      en: "Designed a clean, high-clarity EdTech workspace for instructors to structure syllabi, track student milestones, and manage teaching materials in one unified interface.",
      vi: "Thiết kế không gian làm việc EdTech rõ ràng giúp giáo viên sắp xếp giáo án, theo dõi tiến độ học viên và quản lý tài liệu giảng dạy trên cùng một nền tảng.",
    },
    features: {
      en: [
        "Structured lesson plan & syllabus organizer",
        "Student progress tracking & milestone views",
        "Fast resource tagging and classroom templates",
      ],
      vi: [
        "Tổ chức giáo án và lộ trình bài giảng trực quan",
        "Theo dõi tiến độ học viên theo từng cột mốc",
        "Phân loại tài nguyên và biểu mẫu lớp học nhanh chóng",
      ],
    },
    highlights: [
      { label: { en: "Domain", vi: "Lĩnh vực" }, value: "EdTech SaaS" },
      { label: { en: "Stack", vi: "Công nghệ" }, value: "Next.js + PostgreSQL" },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "lumi-reader",
    tags: ["mobile"],
    categoryLabel: "Android Mobile App",
    title: "Lumi Reader",
    subtitle: {
      en: "Mobile Developer · Book Reading App (Kotlin & Java)",
      vi: "Mobile Developer · Ứng dụng đọc sách (Kotlin & Java)",
    },
    period: "2025",
    role: { en: "Android Developer", vi: "Android Developer" },
    accentColor: "#FED053",
    artLabel: "KOTLIN · JAVA · READER",
    desc: {
      en: "Clean Android book-reading app built with Kotlin and Java featuring bookmarks, reading progress sync, and customizable night mode.",
      vi: "Ứng dụng đọc sách Android xây dựng bằng Kotlin & Java với tính năng đánh dấu trang, đồng bộ tiến độ và chế độ đọc ban đêm.",
    },
    overview: {
      en: "Native Android reading experience crafted with Kotlin and Java, prioritizing distraction-free typography, instant chapter bookmarking, offline SQLite persistence, and adaptive night reading themes.",
      vi: "Ứng dụng đọc sách Android native viết bằng Kotlin và Java, tối ưu trải nghiệm chữ rõ nét, đánh dấu chương tức thì, lưu trữ offline với SQLite và giao diện đọc ban đêm dịu mắt.",
    },
    features: {
      en: [
        "Distraction-free reader with customizable font size & night mode",
        "Instant bookmarks & persistent reading position",
        "Offline library storage backed by SQLite",
      ],
      vi: [
        "Giao diện đọc tập trung, tùy chỉnh cỡ chữ & chế độ ban đêm",
        "Đánh dấu trang nhanh & lưu vị trí đọc tự động",
        "Lưu trữ thư viện offline bằng SQLite",
      ],
    },
    highlights: [
      { label: { en: "Platform", vi: "Nền tảng" }, value: "Native Android" },
      { label: { en: "Storage", vi: "Lưu trữ" }, value: "Offline SQLite" },
    ],
    tech: ["Kotlin", "Java", "Android SDK", "SQLite"],
  },
  {
    id: "studybuddy",
    tags: ["fullstack"],
    categoryLabel: "Social Platform",
    title: "StudyBuddy",
    subtitle: {
      en: "Student Connection & Study Group Platform",
      vi: "Nền tảng kết nối sinh viên & nhóm học tập",
    },
    period: "4/2025 – 6/2025",
    role: {
      en: "Fullstack Developer · Team of 2",
      vi: "Fullstack Developer · Nhóm 2 người",
    },
    accentColor: "#F5B301",
    artLabel: "SPRING · NEO4J · KAFKA",
    desc: {
      en: "Fullstack platform helping UIT students discover study partners and manage groups, featuring Spring Boot microservices, graph-based recommendations, Kafka events, and Redis caching.",
      vi: "Nền tảng giúp sinh viên UIT tìm bạn học và quản lý nhóm học tập, kiến trúc microservices Spring Boot, gợi ý theo social graph, Kafka và Redis.",
    },
    overview: {
      en: "Built responsive Next.js collaboration views (profiles, feeds, study groups, real-time chat, recommendations) connected to Spring Boot microservices, Neo4j social-graph matching, Kafka event streams, and Redis caching.",
      vi: "Xây dựng giao diện cộng tác responsive bằng Next.js (hồ sơ, bài viết, nhóm học, chat, gợi ý) kết nối với Spring Boot microservices, thuật toán gợi ý đồ thị Neo4j, Kafka và Redis.",
    },
    features: {
      en: [
        "Spring Boot microservices for users, posts, friends, groups & chat",
        "Neo4j social graph recommendations by shared interests, schedule & location",
        "Event-driven notifications via Apache Kafka & Redis caching",
      ],
      vi: [
        "Spring Boot microservices cho người dùng, bài viết, bạn bè, nhóm & chat",
        "Gợi ý bạn học qua Neo4j theo sở thích, lịch học và vị trí",
        "Thông báo theo sự kiện với Apache Kafka & tăng tốc bằng Redis",
      ],
    },
    highlights: [
      { label: { en: "Graph Engine", vi: "Đồ thị" }, value: "Neo4j Social Graph" },
      { label: { en: "Messaging", vi: "Sự kiện" }, value: "Kafka + Redis" },
    ],
    tech: ["Next.js", "Spring Boot", "Neo4j", "Kafka", "Redis", "Docker"],
    github: "https://github.com/NguyenTanDung-2004/UIT-Network",
  },
];
