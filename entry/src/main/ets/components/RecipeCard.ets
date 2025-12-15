import { Recipe } from '../model/CuisineModel';
import { GlyphBadge } from './GlyphBadge';
import { LetterAvatar } from './LetterAvatar';

/**
 * 增强的菜谱卡片组件
 */
@Component
export struct EnhancedRecipeCard {
  @Prop recipe: Recipe;
  @Prop index: number = 0;
  onTap?: () => void;

  private getRecipeGradient(): string[] {
    // 根据菜谱类型返回不同的渐变色
    const gradients = [
      ['#FF9A9E', '#FECFEF'], // 粉色渐变
      ['#A8EDEA', '#FED6E3'], // 青色到粉色
      ['#D299C2', '#FEF9D7'], // 紫色到黄色
      ['#89F7FE', '#66A6FF'], // 蓝色渐变
      ['#FFE53B', '#FF2525'], // 黄色到红色
      ['#21D4FD', '#B721FF'], // 蓝色到紫色
      ['#FDBB2D', '#22C1C3'], // 橙色到青色
      ['#FF8A80', '#EA80FC']  // 红色到紫色
    ];
    return gradients[this.index % gradients.length];
  }

  private getDifficultyColor(difficulty: string): string {
    switch (difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#9E9E9E';
    }
  }

  private getDifficultyText(difficulty: string): string {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '困难';
      default: return '未知';
    }
  }

  private getCornerLabel(): string {
    const tags = this.recipe?.tags ?? [];
    if (tags.length > 0) {
      return tags[0];
    }
    return this.getDifficultyText(this.recipe.difficulty);
  }

  build() {
    Column() {
      // 主要内容区域
      Column() {
        // 顶部图标和标题区域
        Row() {
          // 紧凑模式：徽章与角标并排展示，避免空白占位与溢出
          Row() {
            if (this.recipe.image && this.recipe.image.length > 0) {
              GlyphBadge({
                glyph: this.recipe.image,
                colors: this.getRecipeGradient(),
                badgeSize: 60,
                showBackground: false
              })
            } else {
              LetterAvatar({
                name: this.recipe.name,
                colors: this.getRecipeGradient(),
                badgeSize: 60,
                showBackground: false
              })
            }

            // 小标签作为角标并排显示
            Row() {
              Text(this.getCornerLabel())
                .fontSize(10)
                .fontColor('#FFFFFF')
                .fontWeight(FontWeight.Medium)
                .maxLines(1)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
            }
            .padding({ left: 6, right: 6, top: 2, bottom: 2 })
            .backgroundColor('#FF6B6B')
            .borderRadius(10)
            .margin({ left: 6 })
          }
          .margin({ right: 8 })

          // 菜谱信息
          Column() {
            Text(this.recipe.name)
              .fontSize(16)
              .fontWeight(FontWeight.Bold)
              .fontColor('#333333')
              .maxLines(6)
              .lineHeight(18)
              .alignSelf(ItemAlign.Start)
              .margin({ bottom: 4 })

            Text(this.recipe.description)
              .fontSize(12)
              .fontColor('#666666')
              .maxLines(2)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
              .lineHeight(16)
              .alignSelf(ItemAlign.Start)
          }
          .alignItems(HorizontalAlign.Start)
          .layoutWeight(1)
        }
        .width('100%')
        .alignItems(VerticalAlign.Top)
        .margin({ bottom: 12 })

        // 信息标签行（可换行，避免在双列卡片中溢出）
        Flex({ wrap: FlexWrap.Wrap }) {
          // 时间标签
          Row() {
            Text('⏱️')
              .fontSize(12)
              .margin({ right: 4 })
            Text(`${this.recipe.cookingTime}分钟`)
              .fontSize(11)
              .fontColor('#666666')
          }
          .padding({ left: 8, right: 8, top: 4, bottom: 4 })
          .backgroundColor('#F5F5F5')
          .borderRadius(12)
          .margin({ right: 8, bottom: 8 })

          // 难度标签
          Row() {
            Text('📊')
              .fontSize(12)
              .margin({ right: 4 })
            Text(this.getDifficultyText(this.recipe.difficulty))
              .fontSize(11)
              .fontColor(this.getDifficultyColor(this.recipe.difficulty))
              .fontWeight(FontWeight.Medium)
          }
          .padding({ left: 8, right: 8, top: 4, bottom: 4 })
          .backgroundColor('#F5F5F5')
          .borderRadius(12)
          .margin({ right: 8, bottom: 8 })

          // 卡路里标签
          Row() {
            Text('🔥')
              .fontSize(12)
              .margin({ right: 4 })
            Text(`${this.recipe.nutrition.calories}卡`)
              .fontSize(11)
              .fontColor('#666666')
          }
          .padding({ left: 8, right: 8, top: 4, bottom: 4 })
          .backgroundColor('#F5F5F5')
          .borderRadius(12)
          .margin({ right: 8, bottom: 8 })
        }
        .width('100%')

        // 标签区域
        if (this.recipe.tags.length > 0) {
          Flex({ wrap: FlexWrap.Wrap }) {
            ForEach(this.recipe.tags.slice(0, 3), (tag: string, tagIndex: number) => {
              Text(`#${tag}`)
                .fontSize(10)
                .fontColor('#888888')
                .backgroundColor('#F0F0F0')
                .padding({ left: 6, right: 6, top: 2, bottom: 2 })
                .borderRadius(8)
                .margin({ right: 6, bottom: 6 })
                .maxLines(1)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
            })
          }
          .width('100%')
          .margin({ top: 8 })
        }
      }
      .width('100%')
      .padding(16)
      .backgroundColor('#FFFFFF')
      .borderRadius(16)
      .shadow({
        radius: 12,
        color: '#15000000',
        offsetX: 0,
        offsetY: 4
      })
      .animation({
        duration: 300,
        delay: this.index * 50,
        curve: Curve.EaseOut
      })
    }
    .width('100%')
    .onClick(() => {
      if (this.onTap) {
        this.onTap();
      }
    })
    .gesture(
      TapGesture()
        .onAction(() => {
          // 保持轻量点击反馈，无额外动画
        })
    )
  }
}
