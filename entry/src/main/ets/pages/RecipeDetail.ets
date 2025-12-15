import { Recipe, CuisineType } from '../model/CuisineModel';
import { CuisineDataService } from '../service/CuisineDataService';
import router from '@ohos.router';

@Entry
@Component
struct RecipeDetail {
  @State recipe: Recipe | null = null;
  @State isLoading: boolean = true;
  @State currentStepIndex: number = -1;
  @State isFavorited: boolean = false;
  private dataService: CuisineDataService = new CuisineDataService();

  aboutToAppear() {
    this.loadPageData();
  }

  private loadPageData() {
    try {
      const params = router.getParams() as Record<string, ESObject>;
      if (params && params.recipe) {
          this.recipe = params.recipe as Recipe;
          if (this.recipe) {
            this.isFavorited = this.dataService.isFavorite(this.recipe.id);
          }
      }
    } catch (error) {
      console.error('Failed to load recipe data:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private toggleFavorite() {
    if (!this.recipe) { return; }
    this.isFavorited = this.dataService.toggleFavorite(this.recipe.id);
  }

  private goBack() {
    router.back();
  }

  private getDifficultyText(difficulty: string): string {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '困难';
      default: return difficulty;
    }
  }

  build() {
    Column() {
      // 头部导航
      Row() {
        Button('← 返回')
          .fontSize(16)
          .backgroundColor(Color.Transparent)
          .fontColor('#333333')
          .onClick(() => {
            this.goBack();
          })

        Text(this.recipe?.name ?? '菜谱详情')
          .fontSize(20)
          .fontWeight(FontWeight.Medium)
          .fontColor('#333333')
          .layoutWeight(1)
          .textAlign(TextAlign.Center)

        Button(this.isFavorited ? '已收藏 🔖' : '收藏 🔖')
          .fontSize(14)
          .backgroundColor(Color.Transparent)
          .fontColor(this.isFavorited ? '#1e88e5' : '#64748b')
          .onClick(() => this.toggleFavorite())
          .width(100)
          .height(36)
      }
      .width('100%')
      .height(56)
      .padding({ left: 16, right: 16 })
      .backgroundColor('#FFFFFF')
      .justifyContent(FlexAlign.SpaceBetween)
      .alignItems(VerticalAlign.Center)

      if (this.isLoading || !this.recipe) {
        // 加载状态
        Column() {
          Text('加载中...')
            .fontSize(16)
            .fontColor('#999999')
        }
        .justifyContent(FlexAlign.Center)
        .layoutWeight(1)
      } else {
        Scroll() {
          Column() {
            Column() {
              Text(this.recipe.name)
                .fontSize(28)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1f2937')
                .margin({ bottom: 8 })

              Text(this.recipe.description)
                .fontSize(14)
                .fontColor('#64748b')
                .lineHeight(20)
                .margin({ bottom: 12 })

              Row() {
                Column() {
                  Text('烹饪时间')
                    .fontSize(12)
                    .fontColor('#6b7280')
                  Text(`${this.recipe.cookingTime}分钟`)
                    .fontSize(16)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#1f2937')
                }
                .layoutWeight(1)

                Column() {
                  Text('难度')
                    .fontSize(12)
                    .fontColor('#6b7280')
                  Text(this.getDifficultyText(this.recipe.difficulty))
                    .fontSize(16)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#1f2937')
                }
                .layoutWeight(1)

                Column() {
                  Text('份量')
                    .fontSize(12)
                    .fontColor('#6b7280')
                  Text('2-3人份')
                    .fontSize(16)
                    .fontWeight(FontWeight.Bold)
                    .fontColor('#1f2937')
                }
                .layoutWeight(1)
              }
              .width('100%')
              .padding(16)
              .backgroundColor('#E9F2FF')
              .borderRadius(20)
            }
            .width('100%')
            .padding({ left: 16, right: 16, top: 12 })

            Column() {
              Text('准备食材')
                .fontSize(18)
                .fontWeight(FontWeight.Bold)
                .fontColor('#1f2937')
                .alignSelf(ItemAlign.Start)
                .margin({ bottom: 12 })

              ForEach(this.recipe.ingredients, (ingredient: string) => {
                Row() {
                  Text(ingredient)
                    .fontSize(14)
                    .fontColor('#1f2937')
                    .layoutWeight(1)
                  Text('')
                    .fontSize(14)
                    .fontColor('#64748b')
                }
                .padding(16)
                .backgroundColor('#ffffff')
                .borderRadius(16)
                .shadow({ radius: 6, color: '#12000000', offsetX: 0, offsetY: 2 })
                .margin({ bottom: 10 })
              })
            }
            .width('100%')
            .padding({ left: 16, right: 16, top: 12 })

            if (this.recipe.steps.length > 0) {
              Column() {
                Text('烹饪步骤')
                  .fontSize(18)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#1f2937')
                  .alignSelf(ItemAlign.Start)
                  .margin({ bottom: 12 })

                ForEach(this.recipe.steps, (step: string, index: number) => {
                  Row() {
                    Row() {
                      Text(`${index + 1}`)
                        .fontSize(14)
                        .fontColor('#ffffff')
                        .textAlign(TextAlign.Center)
                    }
                    .width(28)
                    .height(28)
                    .borderRadius(14)
                    .backgroundColor('#3b82f6')
                    .margin({ right: 12 })

                    Text(step)
                      .fontSize(14)
                      .fontColor('#64748b')
                      .layoutWeight(1)
                      .lineHeight(20)
                  }
                  .width('100%')
                  .margin({ bottom: 12 })
                  .alignItems(VerticalAlign.Center)
                })
              }
              .width('100%')
              .padding({ left: 16, right: 16, top: 12, bottom: 24 })
            }
          }
        }
        .layoutWeight(1)
        .scrollBar(BarState.Auto)
      }
    }
    .height('100%')
    .width('100%')
    .backgroundColor('#f0f5ff')
  }
}