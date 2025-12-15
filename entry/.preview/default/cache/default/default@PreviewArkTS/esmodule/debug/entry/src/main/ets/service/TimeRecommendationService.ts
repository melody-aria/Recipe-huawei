import { CuisineType } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import type { Cuisine, TimeRecommendation } from "@normalized:N&&&entry/src/main/ets/model/CuisineModel&";
import { CuisineDataService } from "@normalized:N&&&entry/src/main/ets/service/CuisineDataService&";
/**
 * 时间推荐服务类
 */
export class TimeRecommendationService {
    private static instance: TimeRecommendationService;
    private cuisineDataService: CuisineDataService;
    private timeRecommendations: TimeRecommendation[] = [];
    private constructor() {
        this.cuisineDataService = new CuisineDataService();
        this.initializeTimeRecommendations();
    }
    public static getInstance(): TimeRecommendationService {
        if (!TimeRecommendationService.instance) {
            TimeRecommendationService.instance = new TimeRecommendationService();
        }
        return TimeRecommendationService.instance;
    }
    /**
     * 初始化时间推荐配置
     */
    private initializeTimeRecommendations(): void {
        this.timeRecommendations = [
            {
                timeRange: { start: 6, end: 9 },
                cuisineTypes: [CuisineType.LIGHT, CuisineType.CANTONESE],
                reason: '早餐时光，适合清淡易消化的菜品'
            },
            {
                timeRange: { start: 10, end: 11 },
                cuisineTypes: [CuisineType.LIGHT, CuisineType.SOUP],
                reason: '上午茶时间，来点清淡的小食或汤品'
            },
            {
                timeRange: { start: 11, end: 14 },
                cuisineTypes: [CuisineType.SICHUAN, CuisineType.CANTONESE, CuisineType.HUNAN],
                reason: '午餐时间，可以享受丰富口味的正餐'
            },
            {
                timeRange: { start: 15, end: 17 },
                cuisineTypes: [CuisineType.LIGHT, CuisineType.CANTONESE],
                reason: '下午茶时光，清淡小食最适宜'
            },
            {
                timeRange: { start: 17, end: 20 },
                cuisineTypes: [CuisineType.SICHUAN, CuisineType.SOUP, CuisineType.HUNAN],
                reason: '晚餐时间，丰盛的菜肴配上暖胃汤品'
            },
            {
                timeRange: { start: 21, end: 23 },
                cuisineTypes: [CuisineType.LIGHT, CuisineType.SOUP],
                reason: '夜宵时间，清淡易消化为宜'
            }
        ];
    }
    /**
     * 获取推荐菜系
     */
    public async getRecommendedCuisines(currentHour?: number): Promise<Cuisine[]> {
        const hour = currentHour ?? new Date().getHours();
        // 查找匹配的时间推荐
        const matchingRecommendation = this.timeRecommendations.find(rec => hour >= rec.timeRange.start && hour <= rec.timeRange.end);
        if (!matchingRecommendation) {
            return await this.getDefaultRecommendations();
        }
        // 根据推荐的菜系类型获取菜系信息
        const recommendedCuisines: Cuisine[] = [];
        for (const type of matchingRecommendation.cuisineTypes) {
            const cuisine = await this.cuisineDataService.getCuisineByType(type);
            if (cuisine) {
                recommendedCuisines.push(cuisine);
            }
        }
        return recommendedCuisines;
    }
    /**
     * 获取推荐理由
     */
    public getRecommendationReason(currentHour?: number): string {
        const hour = currentHour ?? new Date().getHours();
        const matchingRecommendation = this.timeRecommendations.find(rec => hour >= rec.timeRange.start && hour <= rec.timeRange.end);
        return matchingRecommendation?.reason ?? '随时享受美食的时光';
    }
    /**
     * 获取默认推荐
     */
    private async getDefaultRecommendations(): Promise<Cuisine[]> {
        // 深夜或其他时间，推荐清淡菜系
        const lightCuisine = await this.cuisineDataService.getCuisineByType(CuisineType.LIGHT);
        const soupCuisine = await this.cuisineDataService.getCuisineByType(CuisineType.SOUP);
        const recommendations: Cuisine[] = [];
        if (lightCuisine)
            recommendations.push(lightCuisine);
        if (soupCuisine)
            recommendations.push(soupCuisine);
        return recommendations;
    }
    /**
     * 获取时间段描述
     */
    public getTimeDescription(currentHour?: number): string {
        const hour = currentHour ?? new Date().getHours();
        if (hour >= 6 && hour <= 9) {
            return '早餐时光 🌅';
        }
        else if (hour >= 10 && hour <= 11) {
            return '上午茶时间 ☕';
        }
        else if (hour >= 11 && hour <= 14) {
            return '午餐时间 🍽️';
        }
        else if (hour >= 15 && hour <= 17) {
            return '下午茶时光 🫖';
        }
        else if (hour >= 17 && hour <= 20) {
            return '晚餐时间 🌆';
        }
        else if (hour >= 21 && hour <= 23) {
            return '夜宵时间 🌙';
        }
        else {
            return '深夜时光 🌌';
        }
    }
    /**
     * 获取所有时间推荐配置
     */
    public getAllTimeRecommendations(): TimeRecommendation[] {
        return [...this.timeRecommendations];
    }
    /**
     * 根据菜系类型获取最佳推荐时间
     */
    public getBestTimeForCuisine(cuisineType: CuisineType): string[] {
        const bestTimes: string[] = [];
        this.timeRecommendations.forEach(rec => {
            if (rec.cuisineTypes.includes(cuisineType)) {
                const timeDesc = this.getTimeDescription(rec.timeRange.start);
                bestTimes.push(timeDesc);
            }
        });
        return bestTimes;
    }
}
