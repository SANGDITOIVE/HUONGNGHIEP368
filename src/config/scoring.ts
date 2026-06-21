import type { FactorBreakdown } from "@/types"

// =============================================================
// Trọng số chấm điểm ngành. CHỈNH TẠI ĐÂY, không đụng logic.
// Tổng phải = 1. Lưu ý: hoàn cảnh/tài chính gia đình KHÔNG còn là
// yếu tố chấm điểm. "familyFit" chỉ xét nền tảng lĩnh vực của gia đình
// và việc người dùng có muốn đi theo hay không.
// =============================================================
export const FACTOR_WEIGHTS: Record<keyof FactorBreakdown, number> = {
	interestFit: 0.16, // sở thích
	skillFit: 0.15, // kỹ năng
	familyFit: 0.14, // nền tảng & định hướng gia đình (không xét tài chính)
	knowledgeAreaFit: 0.13, // vùng kiến thức muốn học
	personalityFit: 0.13, // MBTI
	roleModelFit: 0.12, // hình mẫu lý tưởng
	careerFit: 0.09, // đích đến nghề nghiệp
	streamFit: 0.08, // khối / ban đang học
}

// Hệ số tin cậy khi fitKey chỉ gần đúng (personalityConfidence = "low").
export const LOW_CONFIDENCE_FACTOR = 0.85

// Trọng số 4 trục điểm trường (tổng = 1).
export const UNIVERSITY_SCORE_WEIGHTS = {
	programReputation: 0.3,
	trainingStrength: 0.3,
	relevance: 0.25,
	recognitionBreadth: 0.15,
}

// Số ngành tối đa / tối thiểu hiển thị ở trang kết quả.
export const MAX_RECOMMENDATIONS = 5
export const MIN_RECOMMENDATIONS = 3
