@Component
export struct GlyphBadge {
  @Prop glyph: string; // emoji 或文字
  @Prop colors: string[] = ['#89F7FE', '#66A6FF'];
  @Prop badgeSize: number = 60; // 避免与框架通用属性 size 冲突
  @Prop showBackground: boolean = false; // 纯文字默认关闭背景

  build() {
    Stack() {
      if (this.showBackground) {
        Circle()
          .width(this.badgeSize)
          .height(this.badgeSize)
          .fill(Color.Transparent)
          .linearGradient({
            angle: 45,
            colors: [[this.colors[0], 0.0], [this.colors[1], 1.0]]
          })
          .shadow({
            radius: 6,
            color: '#20000000',
            offsetX: 0,
            offsetY: 2
          })
      }

      Text(this.glyph ?? '')
        .fontSize(this.showBackground ? this.badgeSize * 0.45 : 22)
        .fontColor(this.showBackground ? '#FFFFFF' : '#333333')
    }
    // 纯文字模式不设置固定容器尺寸，避免多余空白
  }
}