import localUnitTest from './LocalUnit.test';
import recommendationServiceTest from './RecommendationService.test';

export default function testsuite() {
  localUnitTest();
  recommendationServiceTest();
}