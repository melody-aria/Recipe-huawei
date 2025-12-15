import { describe, it, expect } from '@ohos/hypium';
import { TimeRecommendationService } from '../main/ets/service/TimeRecommendationService';
import { CuisineType } from '../main/ets/model/CuisineModel';

export default function recommendationServiceTest() {
  describe('TimeRecommendationService', () => {
    const service = TimeRecommendationService.getInstance();

    it('returns expected cuisines for lunch hours', 0, async () => {
      const cuisines = await service.getRecommendedCuisines(12);
      const types = cuisines.map(c => c.type);
      // 午餐时间包含丰富口味的正餐：SICHUAN/CANTONESE/HUNAN
      expect(types.includes(CuisineType.SICHUAN)).assertTrue();
      expect(types.includes(CuisineType.CANTONESE)).assertTrue();
    });

    it('provides correct recommendation reason for late night', 0, () => {
      const reason = service.getRecommendationReason(22);
      expect(reason).assertEqual('夜宵时间，清淡易消化为宜');
    });

    it('maps hour to correct time description', 0, () => {
      const descMorning = service.getTimeDescription(7);
      expect(descMorning).assertEqual('早餐时光 🌅');

      const descDinner = service.getTimeDescription(18);
      expect(descDinner).assertEqual('晚餐时间 🌆');
    });
  });
}