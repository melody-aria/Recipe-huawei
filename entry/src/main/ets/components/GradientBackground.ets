/**
 * 渐变背景组件
 */
@Component
export struct GradientBackground {
  @Prop colors: string[] = ['#667eea', '#764ba2'];
  @Prop angle: number = 135;

  build() {
    Stack() {
      // 主渐变背景
      Column()
        .width('100%')
        .height('100%')
        .linearGradient({
          angle: this.angle,
          colors: this.colors.map((color, index) => [color, index / (this.colors.length - 1)])
        })

      // 装饰性图案
      Stack() {
        // 大圆形装饰
        Circle()
          .width(200)
          .height(200)
          .fill('#FFFFFF')
          .opacity(0.05)
          .position({ x: -50, y: -50 })

        Circle()
          .width(150)
          .height(150)
          .fill('#FFFFFF')
          .opacity(0.08)
          .position({ x: '80%', y: '20%' })

        Circle()
          .width(100)
          .height(100)
          .fill('#FFFFFF')
          .opacity(0.06)
          .position({ x: '70%', y: '70%' })

        // 小装饰点
        Circle()
          .width(20)
          .height(20)
          .fill('#FFFFFF')
          .opacity(0.15)
          .position({ x: '20%', y: '30%' })

        Circle()
          .width(15)
          .height(15)
          .fill('#FFFFFF')
          .opacity(0.12)
          .position({ x: '60%', y: '50%' })

        Circle()
          .width(25)
          .height(25)
          .fill('#FFFFFF')
          .opacity(0.1)
          .position({ x: '30%', y: '80%' })
      }
      .width('100%')
      .height('100%')
    }
    .width('100%')
    .height('100%')
  }
}

/**
 * 预定义的渐变主题
 */
export class GradientThemes {
  static readonly WARM = ['#FF9A9E', '#FECFEF', '#FECFEF'];
  static readonly COOL = ['#A8EDEA', '#FED6E3', '#D299C2'];
  static readonly OCEAN = ['#89F7FE', '#66A6FF', '#667eea'];
  static readonly SUNSET = ['#FFE53B', '#FF2525', '#FF9A9E'];
  static readonly PURPLE = ['#21D4FD', '#B721FF', '#667eea'];
  static readonly FRESH = ['#43e97b', '#38f9d7', '#A8EDEA'];
  static readonly FIRE = ['#fa709a', '#fee140', '#FFE53B'];
  static readonly SOFT = ['#a8edea', '#fed6e3', '#ffecd2'];
}