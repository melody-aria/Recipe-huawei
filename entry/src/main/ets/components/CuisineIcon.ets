import { CuisineType } from '../model/CuisineModel';
import { GlyphBadge } from './GlyphBadge';
import { LetterAvatar } from './LetterAvatar';

class CuisineIconConfig {
  icon: string = '';
  colors: CuisineColors = new CuisineColors();
}

class CuisineColors {
  start: string = '';
  end: string = '';
}

class CuisineConfigMap {
  static getConfig(cuisine: string): CuisineIconConfig {
    const configs = new Map<string, CuisineIconConfig>();
    
    const chuanCai = new CuisineIconConfig();
    chuanCai.icon = '🌶️';
    chuanCai.colors.start = '#FF6B6B';
    chuanCai.colors.end = '#FF8E53';
    configs.set('川菜', chuanCai);
    
    const yueCai = new CuisineIconConfig();
    yueCai.icon = '🦐';
    yueCai.colors.start = '#4ECDC4';
    yueCai.colors.end = '#44A08D';
    configs.set('粤菜', yueCai);
    
    const luCai = new CuisineIconConfig();
    luCai.icon = '🥟';
    luCai.colors.start = '#A8E6CF';
    luCai.colors.end = '#7FCDCD';
    configs.set('鲁菜', luCai);
    
    const suCai = new CuisineIconConfig();
    suCai.icon = '🐟';
    suCai.colors.start = '#FFD93D';
    suCai.colors.end = '#FF6B6B';
    configs.set('苏菜', suCai);
    
    const zheCai = new CuisineIconConfig();
    zheCai.icon = '🦀';
    zheCai.colors.start = '#6C5CE7';
    zheCai.colors.end = '#A29BFE';
    configs.set('浙菜', zheCai);
    
    const minCai = new CuisineIconConfig();
    minCai.icon = '🐠';
    minCai.colors.start = '#FD79A8';
    minCai.colors.end = '#FDCB6E';
    configs.set('闽菜', minCai);
    
    const xiangCai = new CuisineIconConfig();
    xiangCai.icon = '🌶️';
    xiangCai.colors.start = '#E17055';
    xiangCai.colors.end = '#FDCB6E';
    configs.set('湘菜', xiangCai);
    
    const huiCai = new CuisineIconConfig();
    huiCai.icon = '🍄';
    huiCai.colors.start = '#00B894';
    huiCai.colors.end = '#00CEC9';
    configs.set('徽菜', huiCai);
    
    const other = new CuisineIconConfig();
    other.icon = '🍽️';
    other.colors.start = '#74B9FF';
    other.colors.end = '#0984E3';
    configs.set('其他', other);
    
    return configs.get(cuisine) || configs.get('其他')!;
  }
}

interface IconData {
  colors: string[];
}

/**
 * 菜系图标组件
 */
@Component
export struct CuisineIcon {
  @Prop cuisineType: CuisineType;
  @Prop iconSize: number = 48;

  private getIconData(type: CuisineType): IconData {
    const cuisineName = this.getCuisineName(type);
    const config = CuisineConfigMap.getConfig(cuisineName);
    return {
      colors: [config.colors.start, config.colors.end]
    };
  }

  private getCuisineName(type: CuisineType): string {
    switch (type) {
      case CuisineType.SICHUAN: return '川菜';
      case CuisineType.CANTONESE: return '粤菜';
      case CuisineType.SHANDONG: return '鲁菜';
      case CuisineType.JIANGSU: return '苏菜';
      case CuisineType.ZHEJIANG: return '浙菜';
      case CuisineType.FUJIAN: return '闽菜';
      case CuisineType.HUNAN: return '湘菜';
      case CuisineType.ANHUI: return '徽菜';
      default: return '其他';
    }
  }

  build() {
    // 统一使用纯组件徽章展示
    if (this.getEmojiForCuisine(this.cuisineType)?.length > 0) {
      GlyphBadge({
        glyph: this.getEmojiForCuisine(this.cuisineType),
        colors: this.getIconData(this.cuisineType).colors,
        badgeSize: this.iconSize,
        showBackground: false
      })
    } else {
      LetterAvatar({
        name: this.getCuisineName(this.cuisineType),
        colors: this.getIconData(this.cuisineType).colors,
        badgeSize: this.iconSize,
        showBackground: false
      })
    }
  }

  private getEmojiForCuisine(type: CuisineType): string {
    const cuisineName = this.getCuisineName(type);
    const config = CuisineConfigMap.getConfig(cuisineName);
    return config.icon;
  }
}