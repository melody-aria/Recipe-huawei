@Component
export struct LetterAvatar {
  @Prop name: string;
  @Prop badgeSize: number = 60; // 避免与框架通用属性 size 冲突
  @Prop colors: string[] = ['#FF9A9E', '#FECFEF'];
  @Prop showBackground: boolean = false; // 纯文字默认关闭背景

  private getInitial(): string {
    const n = this.name?.trim();
    return n && n.length > 0 ? n[0] : '·';
  }

  build() {
    Stack() {
      if (this.showBackground) {
        Circle()
          .width(this.badgeSize)
          .height(this.badgeSize)
          .fill(Color.Transparent)
          .linearGradient({
            angle: 135,
            colors: [[this.colors[0], 0.0], [this.colors[1], 1.0]]
          })
      }

      Text(this.getInitial())
        .fontSize(this.showBackground ? this.badgeSize * 0.5 : 20)
        .fontWeight(FontWeight.Bold)
        .fontColor(this.showBackground ? '#FFFFFF' : '#333333')
    }
    // 纯文字模式不设置固定容器尺寸，避免多余空白
  }
}