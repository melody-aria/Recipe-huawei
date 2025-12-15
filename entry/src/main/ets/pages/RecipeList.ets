import { Cuisine, Recipe } from '../model/CuisineModel';
import { CuisineDataService } from '../service/CuisineDataService';
import { EnhancedRecipeCard } from '../components/RecipeCard';
import { GradientBackground, GradientThemes } from '../components/GradientBackground';
import router from '@ohos.router';

@Entry
@Component
struct RecipeList {
  @State cuisine: Cuisine | null = null;
  @State recipes: Recipe[] = [];
  @State isLoading: boolean = true;
  
  private cuisineDataService: CuisineDataService = new CuisineDataService();

  aboutToAppear() {
    this.loadPageData();
  }

  private async loadPageData() {
    try {
      const params = router.getParams() as Record<string, ESObject>;
      if (params && params.cuisine) {
          this.cuisine = params.cuisine as Cuisine;
        this.recipes = await this.cuisineDataService.getRecipesByCuisineType(this.cuisine.type);
      }
    } catch (error) {
      console.error('Failed to load page data:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private navigateToRecipeDetail(recipe: Recipe) {
    try {
      router.pushUrl({
        url: 'pages/RecipeDetail',
        params: {
          recipe: recipe
        }
      });
    } catch {}
  }

  private goBack() {
    try { router.back(); } catch {}
  }

  build() {
    Stack() {
      // 渐变背景
      GradientBackground({
        colors: GradientThemes.OCEAN,
        angle: 135
      })

      Column() {
        // 头部导航
        Row() {
          Button('← 返回')
            .fontSize(16)
            .backgroundColor(Color.Transparent)
            .fontColor('#FFFFFF')
            .onClick(() => {
              this.goBack();
            })

          Text(this.cuisine?.name ?? '菜谱列表')
            .fontSize(20)
            .fontWeight(FontWeight.Medium)
            .fontColor('#FFFFFF')
            .layoutWeight(1)
            .textAlign(TextAlign.Center)
            .shadow({
              radius: 4,
              color: '#40000000',
              offsetX: 0,
              offsetY: 1
            })

          // 占位，保持标题居中
          Text('')
            .width(60)
        }
        .width('100%')
        .height(56)
        .padding({ left: 16, right: 16 })
        .justifyContent(FlexAlign.SpaceBetween)
        .alignItems(VerticalAlign.Center)

        if (this.isLoading) {
          // 加载状态
          Column() {
            Text('🍳')
              .fontSize(48)
              .margin({ bottom: 16 })
              .animation({
                duration: 1000,
                iterations: -1,
                curve: Curve.EaseInOut
              })

            Text('加载中...')
              .fontSize(16)
              .fontColor('#FFFFFF')
          }
          .justifyContent(FlexAlign.Center)
          .layoutWeight(1)
        } else if (this.recipes.length === 0) {
          // 空状态
          Column() {
            Text('🍽️')
              .fontSize(48)
              .margin({ bottom: 16 })
            
            Text('暂无菜谱')
              .fontSize(16)
              .fontColor('#FFFFFF')
              .margin({ bottom: 8 })
              
            Text('敬请期待更多美味菜谱')
              .fontSize(14)
              .fontColor('#E0FFFFFF')
          }
          .justifyContent(FlexAlign.Center)
          .layoutWeight(1)
        } else {
          // 菜谱列表
          Column() {
            // 菜系描述
            if (this.cuisine) {
              Row() {
                Text(this.cuisine.icon)
                  .fontSize(24)
                  .margin({ right: 12 })

                Column() {
                  Text(this.cuisine.description)
                    .fontSize(14)
                    .fontColor('#333333')
                    .alignSelf(ItemAlign.Start)
                  
                  Text(`共 ${this.recipes.length} 道菜谱`)
                    .fontSize(12)
                    .fontColor('#666666')
                    .alignSelf(ItemAlign.Start)
                    .margin({ top: 4 })
                }
                .alignItems(HorizontalAlign.Start)
                .layoutWeight(1)
              }
              .width('100%')
              .padding(16)
              .backgroundColor('#FFFFFF')
              .borderRadius(16)
              .margin({ left: 16, right: 16, bottom: 8 })
              .shadow({
                radius: 8,
                color: '#15000000',
                offsetX: 0,
                offsetY: 2
              })
            }

            // 菜谱列表
            List() {
              ForEach(this.recipes, (recipe: Recipe, index: number) => {
                ListItem() {
                  EnhancedRecipeCard({
                    recipe: recipe,
                    index: index,
                    onTap: () => {
                      this.navigateToRecipeDetail(recipe);
                    }
                  })
                }
                .margin({ bottom: 12 })
              })
            }
            .scrollBar(BarState.Auto)
            .padding({ left: 16, right: 16 })
          }
          .layoutWeight(1)
        }
      }
      .height('100%')
      .width('100%')
    }
    .height('100%')
    .width('100%')
  }
}
