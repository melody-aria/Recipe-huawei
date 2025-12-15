import { Recipe } from '../model/CuisineModel';
import { EnhancedRecipeCard } from '../components/RecipeCard';
import router from '@ohos.router';

@Entry
@Component
struct Favorites {
  @State favorites: Recipe[] = [];
  @State isLoading: boolean = false;

  aboutToAppear(): void {
    // 目前未接入真实收藏数据，展示占位空态
    this.isLoading = false;
  }

  private goBack(): void {
    try { router.back(); } catch {}
  }

  private navigateToRecipeDetail(recipe: Recipe): void {
    try {
      router.pushUrl({
        url: 'pages/RecipeDetail',
        params: {
          recipe: recipe
        }
      });
    } catch {}
  }

  build(): void {
    Column() {
      // 头部导航
      Row() {
        Button('← 返回')
          .fontSize(16)
          .backgroundColor(Color.Transparent)
          .fontColor('#333333')
          .onClick(() => this.goBack())

        Text('收藏')
          .fontSize(20)
          .fontWeight(FontWeight.Medium)
          .fontColor('#333333')
          .layoutWeight(1)
          .textAlign(TextAlign.Center)

        Text('')
          .width(60)
      }
      .width('100%')
      .height(56)
      .padding({ left: 16, right: 16 })
      .justifyContent(FlexAlign.SpaceBetween)
      .alignItems(VerticalAlign.Center)

      if (this.isLoading) {
        Column() {
          Text('加载中...')
            .fontSize(16)
            .fontColor('#999999')
        }
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else if (this.favorites.length === 0) {
        // 空态占位
        Column() {
          Text('暂无收藏')
            .fontSize(18)
            .fontColor('#666666')
            .margin({ bottom: 8 })
          Text('去菜谱详情页点击收藏即可加入')
            .fontSize(12)
            .fontColor('#999999')
        }
        .layoutWeight(1)
        .justifyContent(FlexAlign.Center)
      } else {
        // 收藏列表
        Scroll() {
          Column() {
            ForEach(this.favorites, (recipe: Recipe, index: number): void => {
              EnhancedRecipeCard({
                recipe: recipe,
                index: index,
                onTap: () => this.navigateToRecipeDetail(recipe)
              })
            })
          }
          .padding(16)
        }
        .layoutWeight(1)
      }
    }
    .backgroundColor('#F6F7F8')
  }
}
