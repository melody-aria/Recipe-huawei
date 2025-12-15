import { Recipe, CuisineType } from '../model/CuisineModel';
import { CuisineDataService } from '../service/CuisineDataService';
import router from '@ohos.router';

@Entry
@Component
struct SearchPage {
  @State searchText: string = '';
  @State searchResults: Recipe[] = [];
  @State isLoading: boolean = false;
  @State hasSearched: boolean = false;
  private dataService: CuisineDataService = new CuisineDataService();

  aboutToAppear() {
    try {
      const params = router.getParams() as Record<string, ESObject>;
      if (params && params.q) {
        this.searchText = String(params.q);
        this.performSearch();
      }
    } catch (e) {}
  }

  private goBack() {
    try { router.back(); } catch {}
  }

  private async performSearch() {
    if (!this.searchText.trim()) {
      return;
    }

    this.isLoading = true;
    this.hasSearched = true;

    try {
      this.searchResults = await this.dataService.searchRecipes(this.searchText.trim());
    } catch (error) {
      console.error('Search failed:', error);
      this.searchResults = [];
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

  private getCuisineTypeName(type: CuisineType): string {
    switch (type) {
      case CuisineType.SICHUAN: return '川菜';
      case CuisineType.CANTONESE: return '粤菜';
      case CuisineType.SHANDONG: return '鲁菜';
      case CuisineType.JIANGSU: return '苏菜';
      case CuisineType.ZHEJIANG: return '浙菜';
      case CuisineType.FUJIAN: return '闽菜';
      case CuisineType.HUNAN: return '湘菜';
      case CuisineType.ANHUI: return '徽菜';
      case CuisineType.SNACKS: return '零食小吃';
      case CuisineType.DRINKS: return '奶茶饮品';
      default: return '其他';
    }
  }

  private getDifficultyText(difficulty: string): string {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '困难';
      default: return difficulty;
    }
  }

  @Builder
  RecipeCard(recipe: Recipe) {
    Row() {
      // 菜谱图标
      Text(recipe.image)
        .fontSize(40)
        .width(60)
        .height(60)
        .textAlign(TextAlign.Center)
        .backgroundColor('#F0F0F0')
        .borderRadius(8)
        .margin({ right: 12 })

      // 菜谱信息
      Column() {
        Text(recipe.name)
          .fontSize(16)
          .fontWeight(FontWeight.Medium)
          .fontColor('#333333')
          .alignSelf(ItemAlign.Start)
          .margin({ bottom: 4 })

        Text(recipe.description)
          .fontSize(12)
          .fontColor('#666666')
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
          .alignSelf(ItemAlign.Start)
          .margin({ bottom: 8 })

        Row() {
          Text(this.getCuisineTypeName(recipe.cuisineType))
            .fontSize(10)
            .fontColor('#4CAF50')
            .backgroundColor('#E8F5E8')
            .padding({ left: 6, right: 6, top: 2, bottom: 2 })
            .borderRadius(4)
            .margin({ right: 8 })

          Text(`${recipe.cookingTime}分钟`)
            .fontSize(10)
            .fontColor('#FF9800')
            .backgroundColor('#FFF3E0')
            .padding({ left: 6, right: 6, top: 2, bottom: 2 })
            .borderRadius(4)
            .margin({ right: 8 })

          Text(this.getDifficultyText(recipe.difficulty))
            .fontSize(10)
            .fontColor('#2196F3')
            .backgroundColor('#E3F2FD')
            .padding({ left: 6, right: 6, top: 2, bottom: 2 })
            .borderRadius(4)
        }
        .alignSelf(ItemAlign.Start)
      }
      .layoutWeight(1)
      .alignItems(HorizontalAlign.Start)
    }
    .width('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
    .borderRadius(8)
    .margin({ bottom: 12 })
    .onClick(() => {
      this.navigateToRecipeDetail(recipe);
    })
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

        Text('搜索菜谱')
          .fontSize(20)
          .fontWeight(FontWeight.Medium)
          .fontColor('#333333')
          .layoutWeight(1)
          .textAlign(TextAlign.Center)

        // 占位，保持标题居中
        Text('')
          .width(60)
      }
      .width('100%')
      .height(56)
      .padding({ left: 16, right: 16 })
      .backgroundColor('#FFFFFF')
      .justifyContent(FlexAlign.SpaceBetween)
      .alignItems(VerticalAlign.Center)

      // 搜索框
      Row() {
        TextInput({ placeholder: '搜索菜谱名称或食材...' })
          .layoutWeight(1)
          .height(40)
          .backgroundColor('#F5F5F5')
          .borderRadius(20)
          .padding({ left: 16, right: 16 })
          .onChange((value: string) => {
            this.searchText = value;
          })
          .onSubmit(() => {
            this.performSearch();
          })

        Button('搜索')
          .fontSize(14)
          .backgroundColor('#4CAF50')
          .fontColor('#FFFFFF')
          .height(40)
          .padding({ left: 16, right: 16 })
          .borderRadius(20)
          .margin({ left: 12 })
          .onClick(() => {
            this.performSearch();
          })
      }
      .width('100%')
      .padding(16)
      .backgroundColor('#FFFFFF')

      // 搜索结果
      if (this.isLoading) {
        // 加载状态
        Column() {
          Text('搜索中...')
            .fontSize(16)
            .fontColor('#999999')
        }
        .justifyContent(FlexAlign.Center)
        .layoutWeight(1)
      } else if (this.hasSearched) {
        if (this.searchResults.length > 0) {
          // 搜索结果列表
          Scroll() {
            Column() {
              Text(`找到 ${this.searchResults.length} 个相关菜谱`)
                .fontSize(14)
                .fontColor('#666666')
                .alignSelf(ItemAlign.Start)
                .margin({ bottom: 16 })

              ForEach(this.searchResults, (recipe: Recipe) => {
                this.RecipeCard(recipe)
              })
            }
            .width('100%')
            .padding(16)
          }
          .layoutWeight(1)
          .scrollBar(BarState.Auto)
        } else {
          // 无搜索结果
          Column() {
            Text('🔍')
              .fontSize(48)
              .margin({ bottom: 16 })

            Text('没有找到相关菜谱')
              .fontSize(16)
              .fontColor('#666666')
              .margin({ bottom: 8 })

            Text('试试其他关键词吧')
              .fontSize(14)
              .fontColor('#999999')
          }
          .justifyContent(FlexAlign.Center)
          .layoutWeight(1)
        }
      } else {
        // 初始状态
        Column() {
          Text('🍳')
            .fontSize(48)
            .margin({ bottom: 16 })

          Text('搜索你想要的菜谱')
            .fontSize(16)
            .fontColor('#666666')
            .margin({ bottom: 8 })

          Text('输入菜名或食材开始搜索')
            .fontSize(14)
            .fontColor('#999999')
        }
        .justifyContent(FlexAlign.Center)
        .layoutWeight(1)
      }
    }
    .height('100%')
    .width('100%')
    .backgroundColor('#F5F5F5')
  }
}
