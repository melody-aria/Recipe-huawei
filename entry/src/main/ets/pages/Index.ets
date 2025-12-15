import { Cuisine, Recipe, CuisineType } from '../model/CuisineModel';
import { CuisineDataService } from '../service/CuisineDataService';
import { TimeRecommendationService } from '../service/TimeRecommendationService';
import { CuisineIcon } from '../components/CuisineIcon';
import { EnhancedRecipeCard } from '../components/RecipeCard';
import { GradientBackground, GradientThemes } from '../components/GradientBackground';
import router from '@ohos.router';

interface CuisineIntro {
  feature: string;
  signature: string;
}

interface FavoriteItem {
  title: string;
  subtitle: string;
}

@Entry
@Component
struct Index {
  @State recommendedCuisines: Cuisine[] = [];
  @State recommendedRecipes: Recipe[] = [];
  @State snackDrinkRecipes: Recipe[] = [];
  @State healthPairings: Recipe[] = [];
  @State activeTab: string = 'home';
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
  // 小吃饮品专区显示数量（可调整）
  private snackDrinkSectionSize: number = 8;
  @State browseRecipes: Recipe[] = [];
  @State currentTime: string = '';
  @State recommendationReason: string = '';
  @State isLoading: boolean = true;
  @State currentHour: number = new Date().getHours();
  @State favoriteRecipes: Recipe[] = [];
  private timeIntervalId?: number;
  // 水平滚动用 Scroller
  private horizontalScroller: Scroller = new Scroller();
  
  private dataService: CuisineDataService = new CuisineDataService();
  private timeService: TimeRecommendationService = TimeRecommendationService.getInstance();

  aboutToAppear(): void {
    const params = router.getParams() as Record<string, ESObject>;
    if (params && params.tab) {
      const t = String(params.tab);
      this.activeTab = (t === 'home' || t === 'category' || t === 'favorites' || t === 'recipes') ? t : 'home';
    } else {
      if (!(this.activeTab === 'home' || this.activeTab === 'category' || this.activeTab === 'favorites' || this.activeTab === 'recipes')) {
        this.activeTab = 'home';
      }
    }
    this.refreshFavorites();
    this.loadRecommendations();
    this.updateTime();
    // 每分钟更新一次时间（记录并在页面隐藏时清理定时器）
    this.timeIntervalId = setInterval(() => {
      this.updateTime();
    }, 60000);
  }

  aboutToDisappear(): void {
    if (this.timeIntervalId) {
      clearInterval(this.timeIntervalId);
      this.timeIntervalId = undefined;
    }
  }

  private async loadRecommendations() {
    try {
      // 先加载外部菜谱（一次性），确保推荐包含零食/奶茶
      await this.dataService.loadExternalRecipes();

      const recommendedCuisines = await this.timeService.getRecommendedCuisines();
      this.recommendedCuisines = recommendedCuisines;
      
      // 获取推荐菜品
      const allRecipes: Recipe[] = [];
      for (const cuisine of recommendedCuisines) {
        const recipes = await this.dataService.getRecipesByCuisineType(cuisine.type);
        allRecipes.push(...recipes);
      }
      
      // 随机选择3-4个菜品作为推荐（Fisher-Yates 洗牌）
      const shuffled = this.shuffle(allRecipes);
      this.recommendedRecipes = shuffled.slice(0, Math.min(4, shuffled.length));

      // 小吃/饮品推荐（从全库筛选后随机挑选）
      const snacks = await this.dataService.getRecipesByCuisineType(CuisineType.SNACKS);
      const drinks = await this.dataService.getRecipesByCuisineType(CuisineType.DRINKS);
      const snackDrinkPool = [...snacks, ...drinks];
      const snackDrinkShuffled = this.shuffle(snackDrinkPool);
      this.snackDrinkRecipes = snackDrinkShuffled.slice(0, Math.min(this.snackDrinkSectionSize, snackDrinkShuffled.length));

      const lightRecipes = await this.dataService.getRecipesByCuisineType(CuisineType.LIGHT);
      const lightShuffled = this.shuffle(lightRecipes);
      this.healthPairings = lightShuffled.slice(0, Math.min(2, lightShuffled.length));
      
      this.recommendationReason = this.timeService.getRecommendationReason();
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private refreshFavorites(): void {
    try {
      this.favoriteRecipes = this.dataService.getFavorites();
    } catch {}
  }

  private getFavoriteSubtitle(r: Recipe): string {
    const cuisine = this.getCuisineLabel(r.cuisineType);
    const ing = (r.ingredients || []).slice(0, 3).join(', ');
    return `${cuisine} / ${ing}`;
  }

  private async loadRandomRecommendations() {
    try {
      this.isLoading = true;
      
      // 获取所有菜系
      const allCuisines = await this.dataService.getAllCuisines();
      
      // 随机选择2-3个菜系（Fisher-Yates 洗牌）
      const shuffledCuisines = this.shuffle(allCuisines);
      const randomCuisines = shuffledCuisines.slice(0, Math.min(3, shuffledCuisines.length));
      this.recommendedCuisines = randomCuisines;
      
      // 获取所有菜品
      const allRecipes: Recipe[] = [];
      for (const cuisine of allCuisines) {
        const recipes = await this.dataService.getRecipesByCuisineType(cuisine.type);
        allRecipes.push(...recipes);
      }
      
      // 随机选择4-6个菜品作为推荐（Fisher-Yates 洗牌）
      const shuffledRecipes = this.shuffle(allRecipes);
      this.recommendedRecipes = shuffledRecipes.slice(0, Math.min(6, shuffledRecipes.length));
      
      this.recommendationReason = '为您随机推荐美味菜品，每次都有新发现！';
    } catch (error) {
      console.error('Failed to load random recommendations:', error);
    } finally {
      this.isLoading = false;
    }
  }

  private shuffle<T>(arr: T[]): T[] {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }
  private updateTime(): void {
    const now = new Date();
    this.currentHour = now.getHours();
    this.currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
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

  private navigateToRecipeList(cuisine: Cuisine): void {
    try {
      router.pushUrl({
        url: 'pages/RecipeList',
        params: {
          cuisine: cuisine
        }
      });
    } catch {}
  }

  private navigateToAllCuisines(): void {
    try {
      router.pushUrl({
        url: 'pages/AllCuisines'
      });
    } catch {}
  }

  private navigateToSearch(): void {
    try {
      router.pushUrl({
        url: 'pages/Search'
      });
    } catch {}
  }

  private navigateToFavorites(): void {
    try {
      router.pushUrl({
        url: 'pages/Favorites'
      });
    } catch {}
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

  private async handleCuisineTap(ct: CuisineType) {
    try {
      const recipes = await this.dataService.getRecipesByCuisineType(ct);
      this.browseRecipes = recipes;
      this.activeTab = 'recipes';
    } catch {}
  }

  private navigateToSearchWithQuery(q: string) {
    const keyword = String(q || '').toLowerCase();
    this.dataService.getAllRecipes().then(all => {
      this.browseRecipes = all.filter(r =>
        (r.name || '').toLowerCase().includes(keyword) ||
        (r.description || '').toLowerCase().includes(keyword) ||
        (r.ingredients || []).some(i => i.toLowerCase().includes(keyword)) ||
        (r.tags || []).some(t => t.toLowerCase().includes(keyword))
      );
      this.activeTab = 'recipes';
    });
  }

  private getGridRecipes(): Recipe[] {
    const base = this.browseRecipes.length > 0
      ? this.browseRecipes
      : this.recommendedRecipes.concat(this.snackDrinkRecipes);
    return base.slice(0, 12);
  }

  private getGreeting(): string {
    if (this.currentHour < 6) return '夜深了';
    if (this.currentHour < 9) return '早上好';
    if (this.currentHour < 12) return '上午好';
    if (this.currentHour < 14) return '中午好';
    if (this.currentHour < 18) return '下午好';
    if (this.currentHour < 22) return '晚上好';
    return '夜深了';
  }

  private getPeriodLabel(): string {
    const h = this.currentHour;
    if (h >= 5 && h < 9) return '清晨';
    if (h >= 9 && h < 12) return '上午';
    if (h >= 12 && h < 14) return '中午';
    if (h >= 14 && h < 18) return '下午';
    if (h >= 18 && h < 22) return '傍晚';
    return '夜间';
  }

  private getPeriodPhrase(): string {
    const h = this.currentHour;
    if (h >= 5 && h < 9) return '一日之计在于晨，用一碗热粥温暖你的胃吧。';
    if (h >= 9 && h < 12) return '精神饱满迎接一天，从清爽小食开始。';
    if (h >= 12 && h < 14) return '午间小憩后，来一顿营养均衡的正餐。';
    if (h >= 14 && h < 18) return '下午茶时光，轻负担更惬意。';
    if (h >= 18 && h < 22) return '晚餐时间，丰盛与温暖同在。';
    return '夜色温柔，清淡易消化更舒服。';
  }

  private isUrl(src: string | undefined): boolean {
    const s = String(src || '');
    return s.startsWith('http://') || s.startsWith('https://');
  }

  private getDifficultyText(diff: string | undefined): string {
    switch ((diff || '').toLowerCase()) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '较难';
      default: return '适中';
    }
  }

  // 顶部日期字符串（示例：4月18日，星期四）
  private getDateString(): string {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekday = getWeekdayName(now.getDay());
    return `${month}月${day}日，${weekday}`;
  }

  @Builder
  RecipeCard(recipe: Recipe, index: number) {
    EnhancedRecipeCard({
      recipe: recipe,
      index: index,
      onTap: () => {
        this.navigateToRecipeDetail(recipe);
      }
    })
  }

  @Builder
  CuisineCard(cuisine: Cuisine, index: number) {
    Column() {
      // 使用新的CuisineIcon组件
      CuisineIcon({
        cuisineType: cuisine.type,
        iconSize: 64
      })
      .margin({ bottom: 12 })
      .animation({
        duration: 300,
        delay: index * 100,
        curve: Curve.EaseOut
      })

      Text(cuisine.name)
        .fontSize(18)
        .fontWeight(FontWeight.Medium)
        .fontColor('#333333')
        .margin({ bottom: 8 })

      Text(this.getCuisineBrief(cuisine))
        .fontSize(12)
        .fontColor('#666666')
        .textAlign(TextAlign.Center)
        .maxLines(3)
        .textOverflow({ overflow: TextOverflow.Ellipsis })
        .lineHeight(16)

      // 特色与代表菜简介，填充原留白区域
      Flex({ wrap: FlexWrap.Wrap }) {
        // 特色
        Row() {
          Text('特色')
            .fontSize(11)
            .fontColor('#2196F3')
            .margin({ right: 4 })

          Text(this.getCuisineIntro(cuisine).feature)
            .fontSize(11)
            .fontColor('#666666')
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
        }
        .padding({ left: 8, right: 8, top: 4, bottom: 4 })
        .backgroundColor('#E3F2FD')
        .borderRadius(12)
        .margin({ right: 8, bottom: 8 })

        // 代表菜
        Row() {
          Text('代表')
            .fontSize(11)
            .fontColor('#FF9800')
            .margin({ right: 4 })

          Text(this.getCuisineIntro(cuisine).signature)
            .fontSize(11)
            .fontColor('#666666')
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
        }
        .padding({ left: 8, right: 8, top: 4, bottom: 4 })
        .backgroundColor('#FFF3E0')
        .borderRadius(12)
        .margin({ right: 8, bottom: 8 })
      }
    }
    .width('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
    .borderRadius(16)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .shadow({
      radius: 12,
      color: '#15000000',
      offsetX: 0,
      offsetY: 4
    })
    .onClick((): void => {
      this.navigateToRecipeList(cuisine);
    })
    .gesture(
      TapGesture()
        .onAction((): void => {
          // 添加点击反馈动画
          animateTo({
            duration: 150,
            curve: Curve.Sharp
          }, () => {
            // 可以添加缩放效果
          });
        })
    )
  }

  // 特色卡片（横向滑动项）支持点击
  @Builder
  FeatureCard(title: string, timeText: string, img: string, onTap?: () => void) {
    Column() {
      Image(img)
        .objectFit(ImageFit.Cover)
        .width(160)
        .height(160)
        .borderRadius({ topLeft: 12, topRight: 12 })
      Column() {
        Text(title)
          .fontWeight(FontWeight.Bold)
          .fontSize(14)
          .fontColor('#333333')
          .margin({ bottom: 4 })
        Text(timeText)
          .fontSize(12)
          .fontColor('#888888')
      }
      .padding(12)
      .width(160)
      .backgroundColor('#FFFFFF')
      .borderRadius({ bottomLeft: 12, bottomRight: 12 })
    }
    .onClick((): void => { if (onTap) { onTap(); } })
    .margin({ right: 12 })
  }

  @Builder
  SnackDrinkCard(recipe: Recipe) {
    Row() {
      if (this.isUrl(recipe.image)) {
        Image(recipe.image)
          .objectFit(ImageFit.Cover)
          .width(40)
          .height(40)
          .borderRadius(8)
          .margin({ right: 12 })
      } else {
        Text(recipe.image || '🍪')
          .fontSize(24)
          .width(40)
          .height(40)
          .textAlign(TextAlign.Center)
          .backgroundColor('#F0F4FF')
          .borderRadius(8)
          .margin({ right: 12 })
      }
      Column() {
        Text(recipe.name)
          .fontSize(14)
          .fontColor('#334155')
          .lineHeight(18)
          .maxLines(6)
        Text(recipe.description)
          .fontSize(12)
          .fontColor('#64748b')
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
          .lineHeight(18)
      }
      .layoutWeight(1)
    }
    .padding(12)
    .backgroundColor('#ffffff')
    .borderRadius(12)
    .shadow({ radius: 8, color: '#10000000', offsetX: 0, offsetY: 2 })
    .onClick(() => this.navigateToRecipeDetail(recipe))
  }

  @Builder
  HealthCard(recipe: Recipe) {
    Row() {
      Column() {
        Text(recipe.name)
          .fontSize(14)
          .fontColor('#334155')
          .lineHeight(18)
          .maxLines(6)
        Text(recipe.description)
          .fontSize(12)
          .fontColor('#64748b')
          .margin({ top: 4 })
          .lineHeight(18)
          .maxLines(2)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
      }
      .layoutWeight(1)
    }
    .padding(12)
    .backgroundColor('#ffffff')
    .borderRadius(12)
    .shadow({ radius: 8, color: '#12000000', offsetX: 0, offsetY: 2 })
    .border({ width: 1, color: '#E6F0FF' })
    .onClick(() => this.navigateToRecipeDetail(recipe))
  }

  // 快手晚餐列表项
  @Builder
  QuickDinnerItem(title: string, sub: string, rating: string, img: string, onTap?: () => void) {
    Row() {
      Image(img)
        .objectFit(ImageFit.Cover)
        .width(80)
        .height(80)
        .borderRadius(10)
        .margin({ right: 12 })

      Column() {
        Text(title)
          .fontWeight(FontWeight.Bold)
          .fontSize(16)
          .fontColor('#333333')
          .margin({ bottom: 4 })
        Text(sub)
          .fontSize(12)
          .fontColor('#888888')
      }
      .layoutWeight(1)

      Row() {
        Text('⭐')
          .fontSize(12)
          .fontColor('#F5A623')
        Text(rating)
          .fontSize(12)
          .fontColor('#F5A623')
      }
      .padding({ left: 10, right: 10, top: 6, bottom: 6 })
      .backgroundColor('#FFF1D6')
      .borderRadius(20)
    }
    .padding(12)
    .backgroundColor('#FFFFFF')
    .borderRadius(12)
    .margin({ bottom: 12 })
    .onClick((): void => { if (onTap) { onTap(); } })
  }

  // 底部导航按钮（更新样式：图标+标签，统一色彩）
  @Builder
  BottomNavItem(icon: string, label: string, active: boolean, onTap?: () => void) {
    Column() {
      Text(icon)
        .fontSize(20)
        .fontColor(active ? '#3b82f6' : '#64748b')
        .margin({ bottom: 4 })
      Text(label)
        .fontSize(12)
        .fontWeight(FontWeight.Medium)
        .fontColor(active ? '#3b82f6' : '#64748b')
      Row() {}
        .width(18)
        .height(2)
        .backgroundColor(active ? '#3b82f6' : '#00000000')
        .margin({ top: 6 })
    }
    .alignItems(HorizontalAlign.Center)
    .onClick((): void => {
      if (onTap) {
        onTap();
      }
    })
  }

  @Builder
  BottomNavItemImage(iconResName: string, label: string, tabKey: string, onTap?: () => void) {
    Column() {
      Stack() {
        Row() {}
          .width(32)
          .height(32)
          .backgroundColor(this.activeTab === tabKey ? '#E8F2FF' : '#00000000')
          .borderRadius(16)
        Image($r('app.media.' + iconResName))
          .objectFit(ImageFit.Contain)
          .width(24)
          .height(24)
          .opacity(this.activeTab === tabKey ? 1.0 : 0.65)
      }
      .margin({ bottom: 4 })
      .onClick((): void => { if (onTap) { onTap(); } })
      Text(label)
        .fontSize(12)
        .fontWeight(FontWeight.Medium)
        .fontColor(this.activeTab === tabKey ? '#3b82f6' : '#64748b')
        .onClick((): void => { if (onTap) { onTap(); } })
      Row() {}
        .width(24)
        .height(2)
        .backgroundColor(this.activeTab === tabKey ? '#3b82f6' : '#00000000')
        .margin({ top: 6 })
        .onClick((): void => { if (onTap) { onTap(); } })
    }
    .padding({ left: 10, right: 10, top: 8, bottom: 6 })
    .backgroundColor(this.activeTab === tabKey ? '#E8F2FF' : '#00000000')
    .borderRadius(12)
    .border({ width: this.activeTab === tabKey ? 1 : 0, color: '#3b82f6' })
    .width(72)
    .height(64)
    .alignItems(HorizontalAlign.Center)
    .gesture(
      TapGesture()
        .onAction((): void => {
          if (onTap) { onTap(); }
        })
    )
    .onClick((): void => { if (onTap) { onTap(); } })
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

  private getCuisineBrief(cuisine: Cuisine): string {
    const text = (cuisine.description ?? '').trim();
    if (text.length > 0) return text;
    switch (cuisine.type) {
      case CuisineType.SICHUAN:
        return '麻辣鲜香，重油重辣，代表菜：宫保鸡丁、麻婆豆腐';
      case CuisineType.CANTONESE:
        return '清淡鲜甜，强调食材原味，代表菜：白切鸡、叉烧';
      case CuisineType.SHANDONG:
        return '咸鲜浓郁，汤汁见长，代表菜：葱烧海参、糖醋鲤鱼';
      case CuisineType.JIANGSU:
        return '清鲜平和，刀工精细，代表菜：清炖狮子头、盐水鸭';
      case CuisineType.ZHEJIANG:
        return '清淡鲜美，注重时令，代表菜：西湖醋鱼、东坡肉';
      case CuisineType.FUJIAN:
        return '清鲜微甜，汤功见长，代表菜：佛跳墙、荔枝肉';
      case CuisineType.ANHUI:
        return '火功到位，咸鲜浓香，代表菜：红烧臭鳜鱼、毛豆腐';
      default:
        return '家常风味，口味多样，适合家庭日常烹饪';
    }
  }

  private getCuisineIntro(cuisine: Cuisine): CuisineIntro {
    switch (cuisine.type) {
      case CuisineType.SICHUAN:
        return { feature: '麻辣鲜香、重油重辣', signature: '宫保鸡丁、麻婆豆腐' };
      case CuisineType.CANTONESE:
        return { feature: '清淡鲜甜、注重原味', signature: '白切鸡、叉烧' };
      case CuisineType.SHANDONG:
        return { feature: '咸鲜浓郁、汤汁见长', signature: '葱烧海参、糖醋鲤鱼' };
      case CuisineType.JIANGSU:
        return { feature: '清鲜平和、刀工精细', signature: '清炖狮子头、盐水鸭' };
      case CuisineType.ZHEJIANG:
        return { feature: '清淡鲜美、注重时令', signature: '西湖醋鱼、东坡肉' };
      case CuisineType.FUJIAN:
        return { feature: '清鲜微甜、汤功见长', signature: '佛跳墙、荔枝肉' };
      case CuisineType.ANHUI:
        return { feature: '火功到位、咸鲜浓香', signature: '红烧臭鳜鱼、毛豆腐' };
      default:
        return { feature: '家常风味、口味多样', signature: '红烧肉、青椒土豆丝' };
    }
  }

  @Builder
  QuickActionButton(icon: string, text: string, color: string, action: () => void) {
    Column() {
      // 图标背景圆形
      Stack() {
        Circle()
          .width(44)
          .height(44)
          .fill(color)
          .shadow({
            radius: 6,
            color: '#20000000',
            offsetX: 0,
            offsetY: 2
          })

        Text(icon)
          .fontSize(22)
          .fontColor('#333333')
      }
      .margin({ bottom: 8 })

      Text(text)
        .fontSize(12)
        .fontColor('#666666')
        .fontWeight(FontWeight.Medium)
    }
    .width(80)
    .height(80)
    .backgroundColor('#FFFFFF')
    .borderRadius(16)
    .justifyContent(FlexAlign.Center)
    .alignItems(HorizontalAlign.Center)
    .shadow({
      radius: 8,
      color: '#15000000',
      offsetX: 0,
      offsetY: 3
    })
    .onClick(action)
  }

  private lightenColor(color: string): string {
    // 简单的颜色变亮函数
    const colorMap = new Map<string, string>();
    colorMap.set('#FF6B6B', '#FF8E8E');
    colorMap.set('#4ECDC4', '#6EDDD6');
    colorMap.set('#45B7D1', '#67C5D9');
    colorMap.set('#96CEB4', '#B0D6C4');
    colorMap.set('#FFEAA7', '#FFEFB7');
    
    return colorMap.get(color) || color;
  }

  build(): void {
    Column() {
      Row() {
        Column() {
          Text(`${this.getPeriodLabel()} ${this.currentTime}`)
            .fontSize(16)
            .fontColor('#137fec')
            .margin({ bottom: 4 })
          Text(this.getPeriodPhrase())
            .fontSize(12)
            .fontColor('#64748b')
        }
        .layoutWeight(1)
        Button('🔍')
          .height(40)
          .width(40)
          .borderRadius(20)
          .backgroundColor('#FFFFFF')
          .onClick((): void => this.navigateToSearch())
      }
      .height(64)
      .padding({ left: 16, right: 16, top: 8 })
      .justifyContent(FlexAlign.SpaceBetween)
      .alignItems(VerticalAlign.Center)

  Scroll() {
    Column() {
      if (this.activeTab === 'home') {
            Column() {
              Row() {
                Text(`${this.getPeriodLabel()}食光`)
                  .fontSize(16)
                  .fontColor('#137fec')
                  .layoutWeight(1)
                Row() {
                  Text('🔄')
                    .fontSize(12)
                    .fontColor('#64748b')
                  Button('换一换')
                    .fontSize(12)
                    .backgroundColor(Color.Transparent)
                    .fontColor('#64748b')
                    .onClick(() => this.loadRandomRecommendations())
                }
              }
              .margin({ bottom: 8 })

              Column() {
                Text(this.recommendedRecipes.length > 0 ? this.recommendedRecipes[0].name : '暖心小米粥')
                  .fontSize(22)
                  .fontWeight(FontWeight.Bold)
                  .fontColor('#334155')
                  .margin({ bottom: 8 })
                Text(this.recommendedRecipes.length > 0 ? (this.recommendedRecipes[0].description || '') : '金黄的小米，经过慢火熬煮，口感软糯香甜。简单却不失营养，为你的一天带来温暖的开始。')
                  .fontSize(12)
                  .fontColor('#64748b')
                  .lineHeight(18)
              }
              .padding(16)
              .backgroundColor('#ffffff')
              .borderRadius(12)
              .shadow({ radius: 12, color: '#15000000', offsetX: 0, offsetY: 4 })
              .onClick(() => {
                if (this.recommendedRecipes.length > 0) {
                  this.navigateToRecipeDetail(this.recommendedRecipes[0]);
                }
              })

              Text('精品零食小吃饮品推荐')
                .fontSize(16)
                .fontColor('#137fec')
                .textAlign(TextAlign.Center)
                .margin({ top: 16, bottom: 12 })

              Grid() {
                ForEach(this.snackDrinkRecipes.slice(0, 9), (recipe: Recipe) => {
                  GridItem() {
                    Column() {
                      Text(recipe.name)
                        .fontSize(16)
                        .fontColor('#334155')
                        .lineHeight(20)
                        .maxLines(6)
                      Text(recipe.description)
                        .fontSize(12)
                        .fontColor('#64748b')
                        .margin({ top: 4 })
                        .lineHeight(20)
                        .maxLines(2)
                        .textOverflow({ overflow: TextOverflow.Ellipsis })
                    }
                    .padding(16)
                    .backgroundColor('#ffffff')
                    .borderRadius(12)
                    .border({ width: 1, color: '#333b82f6' })
                    .shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 })
                    .onClick(() => this.navigateToRecipeDetail(recipe))
                  }
                })
              }
              .columnsTemplate('1fr 1fr 1fr')
              .rowsGap(12)
              .columnsGap(12)
              .width('100%')
              .padding({ left: 16, right: 16 })

              Text('健康搭配')
                .fontSize(16)
                .fontColor('#137fec')
                .textAlign(TextAlign.Center)
                .margin({ top: 8, bottom: 12 })

              Grid() {
                ForEach(this.healthPairings, (recipe: Recipe) => {
                  GridItem() {
                    Column() {
                      Text(recipe.name)
                        .fontSize(16)
                        .fontColor('#334155')
                        .lineHeight(20)
                        .maxLines(6)
                      Text(recipe.description)
                        .fontSize(12)
                        .fontColor('#64748b')
                        .margin({ top: 4 })
                        .lineHeight(20)
                        .maxLines(2)
                        .textOverflow({ overflow: TextOverflow.Ellipsis })
                    }
                    .padding(16)
                    .backgroundColor('#ffffff')
                    .borderRadius(12)
                    .border({ width: 1, color: '#333b82f6' })
                    .shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 })
                    .onClick(() => this.navigateToRecipeDetail(recipe))
                  }
                })
              }
              .columnsTemplate('1fr 1fr 1fr')
              .rowsGap(12)
              .columnsGap(12)
              .width('100%')
              .padding({ left: 16, right: 16 })
              .margin({ bottom: 24 })
            }
            .padding({ left: 16, right: 16 })
          } else if (this.activeTab === 'category') {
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
        } else if (this.activeTab === 'favorites') {
          if ((this.favoriteRecipes || []).length === 0) {
            Column() {
              Text('收藏')
                .fontSize(20)
                .fontColor('#334155')
                .textAlign(TextAlign.Center)
                .margin({ top: 16, bottom: 8 })
              Text('暂无收藏')
                .fontSize(14)
                .fontColor('#64748b')
                .textAlign(TextAlign.Center)
            }
            .width('100%')
            .height('100%')
            .backgroundColor('#f0f5ff')
            .padding({ left: 16, right: 16, top: 16 })
            .layoutWeight(1)
          } else {
            Column() {
              Row() {
                Text('收藏')
                  .fontSize(20)
                  .fontColor('#334155')
                  .textAlign(TextAlign.Center)
                  .layoutWeight(1)
              }
              .height(56)
              .padding({ left: 16, right: 16 })

              Scroll() {
                Column() {
                  ForEach(this.favoriteRecipes, (recipe: Recipe) => {
                    Row() {
                      Column() {
                        Text(recipe.name)
                          .fontSize(16)
                          .fontWeight(FontWeight.Bold)
                          .fontColor('#1f2937')
                          .lineHeight(20)
                          .maxLines(6)
                        Text(this.getFavoriteSubtitle(recipe))
                          .fontSize(13)
                          .fontColor('#6b7280')
                          .maxLines(1)
                          .textOverflow({ overflow: TextOverflow.Ellipsis })
                      }
                      .layoutWeight(1)

                      Button('🔖')
                        .fontSize(16)
                        .backgroundColor('#ffffff')
                        .fontColor('#1e88e5')
                        .width(32)
                        .height(32)
                        .borderRadius(16)
                        .onClick(() => {})
                    }
                    .padding(16)
                    .backgroundColor('#ffffff')
                    .borderRadius(16)
                    .shadow({ radius: 6, color: '#12000000', offsetX: 0, offsetY: 2 })
                    .margin({ bottom: 12 })
                    .onClick(() => this.navigateToRecipeDetail(recipe))
                  })
                }
                .justifyContent(FlexAlign.Start)
              .padding({ left: 16, right: 16, bottom: 24 })
            }
            .width('100%')
            .layoutWeight(1)
            .backgroundColor('#f0f5ff')
          }
          }
        } else if (this.activeTab === 'recipes') {
            Column() {
              Text('全部菜谱')
                .fontSize(20)
                .fontColor('#3b82f6')
                .textAlign(TextAlign.Center)
                .margin({ top: 16, bottom: 8 })
              Grid() {
                ForEach(this.getGridRecipes(), (recipe: Recipe) => {
                  GridItem() {
                    Column() {
                        Text(recipe.name)
                          .fontSize(16)
                          .fontColor('#334155')
                          .lineHeight(20)
                          .maxLines(6)
                      Text(recipe.description)
                        .fontSize(12)
                        .fontColor('#64748b')
                        .margin({ top: 4 })
                        .lineHeight(20)
                        .maxLines(2)
                        .textOverflow({ overflow: TextOverflow.Ellipsis })
                    }
                    .padding(16)
                    .backgroundColor('#ffffff')
                    .borderRadius(12)
                    .border({ width: 1, color: '#333b82f6' })
                    .shadow({ radius: 10, color: '#12000000', offsetX: 0, offsetY: 3 })
                    .onClick(() => this.navigateToRecipeDetail(recipe))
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
        }
      }
      .layoutWeight(1)
      .backgroundColor('#f0f5ff')

      Row() {
        this.BottomNavItemImage('nav_home','主页', 'home', () => { this.activeTab = 'home'; })
        this.BottomNavItemImage('nav_category','分类', 'category', () => { this.activeTab = 'category'; })
        this.BottomNavItemImage('nav_bookmark','收藏', 'favorites', () => { this.refreshFavorites(); this.activeTab = 'favorites'; })
        this.BottomNavItemImage('nav_ramen','菜品', 'recipes', () => { this.activeTab = 'recipes'; })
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
  }
}

// 星期名称工具
function getWeekdayName(day: number): string {
  const names = ['星期日','星期一','星期二','星期三','星期四','星期五','星期六'];
  return names[day] || '';
}
