import { Cuisine, CuisineType } from '../model/CuisineModel';
import { CuisineDataService } from '../service/CuisineDataService';
import { CuisineIcon } from '../components/CuisineIcon';
import { GradientBackground, GradientThemes } from '../components/GradientBackground';
import router from '@ohos.router';

@Entry
@Component
struct AllCuisines {
  @State cuisines: Cuisine[] = [];
  @State isLoading: boolean = true;
  private dataService: CuisineDataService = new CuisineDataService();
  private cuisineTypeOptions: CuisineType[] = [
    CuisineType.SICHUAN,
    CuisineType.CANTONESE,
    CuisineType.HUNAN,
    CuisineType.SHANDONG,
    CuisineType.JIANGSU,
    CuisineType.ZHEJIANG
  ];
  private ingredientOptions: string[] = ['猪肉','鸡肉','牛肉','鱼','蔬菜','鸡蛋'];
  private sceneOptions: string[] = ['家常菜','快手菜','下饭菜','早餐','午餐','晚餐'];

  @Builder
  BottomNavItemImage(iconResName: string, label: string, active: boolean, onTap?: () => void) {
    Column() {
      Stack() {
        Row() {}
          .width(32)
          .height(32)
          .backgroundColor(active ? '#E8F2FF' : '#00000000')
          .borderRadius(16)
        Image($r('app.media.' + iconResName))
          .objectFit(ImageFit.Contain)
          .width(24)
          .height(24)
          .opacity(active ? 1.0 : 0.65)
      }
      .margin({ bottom: 4 })
      .onClick((): void => { if (onTap) { onTap(); } })
      Text(label)
        .fontSize(12)
        .fontWeight(FontWeight.Medium)
        .fontColor(active ? '#3b82f6' : '#64748b')
        .onClick((): void => { if (onTap) { onTap(); } })
      Row() {}
        .width(24)
        .height(2)
        .backgroundColor(active ? '#3b82f6' : '#00000000')
        .margin({ top: 6 })
        .onClick((): void => { if (onTap) { onTap(); } })
    }
    .padding({ left: 10, right: 10, top: 8, bottom: 6 })
    .backgroundColor(active ? '#E8F2FF' : '#00000000')
    .borderRadius(12)
    .border({ width: active ? 1 : 0, color: '#3b82f6' })
    .width(72)
    .height(64)
    .alignItems(HorizontalAlign.Center)
    .gesture(
      TapGesture()
        .onAction((): void => { if (onTap) { onTap(); } })
    )
  }

  aboutToAppear() {
    this.loadCuisines();
  }

  private async loadCuisines() {
    try {
      this.cuisines = await this.dataService.getAllCuisines();
    } catch (error) {
      console.error('Failed to load cuisines:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private goBack() {
    try { router.back(); } catch {}
  }

  private navigateToRecipeList(cuisine: Cuisine) {
    try {
      router.pushUrl({
        url: 'pages/RecipeList',
        params: {
          cuisine: cuisine
        }
      });
    } catch {}
  }

  @Builder
  TagButton(label: string, onTap: () => void) {
    Column() {
      Text(label)
        .fontSize(14)
        .fontColor('#334155')
        .fontWeight(FontWeight.Medium)
        .textAlign(TextAlign.Center)
    }
    .width('100%')
    .height(64)
    .padding(12)
    .backgroundColor('#ffffff')
    .borderRadius(12)
    .border({ width: 1, color: '#333b82f6' })
    .shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 })
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .onClick(onTap)
  }

  build() {
    Column() {
      Column() {
        Text('菜谱分类')
          .fontSize(20)
          .fontColor('#3b82f6')
          .textAlign(TextAlign.Center)
          .margin({ bottom: 6 })
        Text('探索不同风味，发现烹饪新灵感。')
          .fontSize(12)
          .fontColor('#64748b')
          .textAlign(TextAlign.Center)
      }
      .width('100%')
      .padding({ top: 16 })

      Scroll() {
        Column() {
          Text('按菜系')
            .fontSize(16)
            .fontColor('#3b82f6')
            .margin({ left: 16, right: 16, top: 12, bottom: 8 })

          Grid() {
            ForEach(this.cuisineTypeOptions, (ct: CuisineType) => {
              GridItem() {
                this.TagButton(this.getCuisineLabel(ct), () => { this.handleCuisineTap(ct); })
              }
            })
          }
          .columnsTemplate('1fr 1fr 1fr')
          .rowsGap(12)
          .columnsGap(12)
          .width('100%')
          .padding({ left: 16, right: 16 })

          Text('按食材')
            .fontSize(16)
            .fontColor('#3b82f6')
            .margin({ left: 16, right: 16, top: 24, bottom: 8 })

          Grid() {
            ForEach(this.ingredientOptions, (ing: string) => {
              GridItem() {
                this.TagButton(ing, () => { this.navigateToSearchWithQuery(ing); })
              }
            })
          }
          .columnsTemplate('1fr 1fr 1fr')
          .rowsGap(12)
          .columnsGap(12)
          .width('100%')
          .padding({ left: 16, right: 16 })

          Text('按场景')
            .fontSize(16)
            .fontColor('#3b82f6')
            .margin({ left: 16, right: 16, top: 24, bottom: 8 })

          Grid() {
            ForEach(this.sceneOptions, (sc: string) => {
              GridItem() {
                this.TagButton(sc, () => { this.navigateToSearchWithQuery(sc); })
              }
            })
          }
          .columnsTemplate('1fr 1fr 1fr')
          .rowsGap(12)
          .columnsGap(12)
          .width('100%')
          .padding({ left: 16, right: 16, bottom: 24 })
        }
      }
      .layoutWeight(1)

      Row() {
        this.BottomNavItemImage('nav_home','主页', false, () => { try { router.pushUrl({ url: 'pages/Index', params: { tab: 'home' } }); } catch {} })
        this.BottomNavItemImage('nav_category','分类', true, () => { try { router.pushUrl({ url: 'pages/Index', params: { tab: 'category' } }); } catch {} })
        this.BottomNavItemImage('nav_bookmark','收藏', false, () => { try { router.pushUrl({ url: 'pages/Index', params: { tab: 'favorites' } }); } catch {} })
        this.BottomNavItemImage('nav_ramen','菜品', false, () => { try { router.pushUrl({ url: 'pages/Index', params: { tab: 'recipes' } }); } catch {} })
      }
      .width('100%')
      .height(80)
      .linearGradient({ angle: 180, colors: [['#FFFFFF', 0], ['#F8FBFF', 1]] })
      .opacity(0.92)
      .border({ width: 1, color: '#333b82f6' })
      .borderRadius({ topLeft: 16, topRight: 16 })
      .shadow({ radius: 12, color: '#14000000', offsetX: 0, offsetY: -2 })
      .padding({ left: 24, right: 24 })
      .justifyContent(FlexAlign.SpaceBetween)
      .alignItems(VerticalAlign.Center)
    }
    .width('100%')
    .height('100%')
    .backgroundColor('#f0f5ff')
  }

  private getCuisineLabel(ct: CuisineType): string {
    switch (ct) {
      case CuisineType.SICHUAN: return '川菜';
      case CuisineType.CANTONESE: return '粤菜';
      case CuisineType.HUNAN: return '湘菜';
      case CuisineType.SHANDONG: return '鲁菜';
      case CuisineType.JIANGSU: return '苏菜';
      case CuisineType.ZHEJIANG: return '浙菜';
      default: return '其他';
    }
  }

  private navigateToSearchWithQuery(q: string) {
    try { router.pushUrl({ url: 'pages/Search', params: { q } }); } catch {}
  }

  private handleCuisineTap(ct: CuisineType) {
    const cuisine = this.cuisines.find(c => c.type === ct);
    if (cuisine) {
      this.navigateToRecipeList(cuisine);
    }
  }

  private navigateToHome() {
    try { router.pushUrl({ url: 'pages/Index' }); } catch {}
  }

  private navigateToFavorites() {
    try { router.pushUrl({ url: 'pages/Favorites' }); } catch {}
  }
}
