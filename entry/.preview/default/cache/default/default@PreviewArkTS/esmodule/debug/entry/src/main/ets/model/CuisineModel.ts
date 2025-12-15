/**
 * 菜系枚举
 */
export enum CuisineType {
    SICHUAN = "sichuan",
    CANTONESE = "cantonese",
    SHANDONG = "shandong",
    JIANGSU = "jiangsu",
    ZHEJIANG = "zhejiang",
    FUJIAN = "fujian",
    HUNAN = "hunan",
    ANHUI = "anhui",
    LIGHT = "light",
    SPICY = "spicy",
    SOUP = "soup",
    SNACKS = "snacks",
    DRINKS = "drinks",
    INTERNATIONAL = "international" // 全球风味
}
/**
 * 菜系信息
 */
export interface Cuisine {
    id: string;
    name: string;
    type: CuisineType;
    description: string;
    icon: string;
    color: string;
    recommendedTimes: number[]; // 推荐时间段（小时）
}
/**
 * 营养信息接口
 */
export interface Nutrition {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
}
/**
 * 时间范围接口
 */
export interface TimeRange {
    start: number; // 开始小时
    end: number; // 结束小时
}
/**
 * 菜谱信息
 */
export interface Recipe {
    id: string;
    name: string;
    cuisineType: CuisineType;
    description: string;
    image: string; // 菜谱图片或emoji
    cookingTime: number; // 烹饪时间（分钟）
    difficulty: 'easy' | 'medium' | 'hard';
    ingredients: string[];
    steps: string[];
    nutrition: Nutrition;
    tags: string[];
}
/**
 * 时间推荐配置
 */
export interface TimeRecommendation {
    timeRange: TimeRange;
    cuisineTypes: CuisineType[];
    reason: string;
}
