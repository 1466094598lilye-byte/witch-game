// 游戏资源配置文件
// 为了 Steam 打包和 Electron 封装，所有资源都在 public 目录下
// 使用相对路径以确保在不同环境下都能正确加载

// 检测是否在Electron环境中
const isElectron = typeof window !== 'undefined' && (
    window.process?.type === 'renderer' || 
    window.electron || 
    window.require ||
    navigator.userAgent.includes('Electron')
);
// 根据环境选择路径前缀：Electron使用相对路径，Web使用相对路径
const pathPrefix = isElectron ? '' : './';

export const resourceConfig = {
    // 音频资源
    audio: {
        bgMusic: `${pathPrefix}sounds/bg_music.mp3`,  // 开场音乐（封面界面）
        battleMusic: `${pathPrefix}sounds/battle_music.mp3`,  // 战斗音乐（游戏进行中）
        heEndingMusic: `${pathPrefix}sounds/he_ending.mp3`,  // HE结局音乐
        beEndingMusic: `${pathPrefix}sounds/be_ending.mp3`,  // BE结局音乐
        buttonHover: `${pathPrefix}sounds/button_hover.mp3`,  // ✅ 已在 public/sounds/
    },
    
    // 图片资源 - 已本地化
    images: {
        // 角色
        witch: `${pathPrefix}images/witch.png`,
        blackCat: `${pathPrefix}images/black_cat.png`,
        
        // 敌人
        knight: `${pathPrefix}images/enemies/knight.png`,
        heavy: `${pathPrefix}images/enemies/heavy_infantry.png`,
        archer: `${pathPrefix}images/enemies/archer.png`,
        gunner: `${pathPrefix}images/enemies/gunner.png`,
        fireoil: `${pathPrefix}images/enemies/fire_oil_soldier.png`,
        catapult: `${pathPrefix}images/enemies/catapult.png`,
        
        // 攻击元素
        arrow: `${pathPrefix}images/attacks/arrow.png`,
        bullet: `${pathPrefix}images/attacks/bullet.png`,
        fireoilExplosion: `${pathPrefix}images/attacks/fire_oil_explosion.png`,
        catapultExplosion: `${pathPrefix}images/attacks/stone_explosion.png`,
        warning: `${pathPrefix}images/attacks/warning_icon.png`,
        fireArea: `${pathPrefix}images/attacks/fire_area.png`,
        
        // UI
        cover: `${pathPrefix}images/ui/cover.png`,
        menuBg: `${pathPrefix}images/ui/menu_bg.png`,
        menuBgEn: `${pathPrefix}images/ui/menu_bg_en.png`,
        storyBranch: `${pathPrefix}images/ui/story_branch_zh.png`,
        storyBranchEn: `${pathPrefix}images/ui/story_branch_en.png`,
        // 道具icon
        healthPotion: `${pathPrefix}images/ui/health_potion.png`,
        attackPotion: `${pathPrefix}images/ui/attack_potion.png`,
        shield: `${pathPrefix}images/ui/shield.png`,
        bombPotion: `${pathPrefix}images/ui/bomb_potion.png`,
        // HE结局图
        heEnding1: `${pathPrefix}images/ui/he_ending_1.png`,
        heEnding2: `${pathPrefix}images/ui/he_ending_2.png`,
        heEnding3: `${pathPrefix}images/ui/he_ending_3.png`,
        heEnding4: `${pathPrefix}images/ui/he_ending_4.png`,
    }
};

// 辅助函数：获取资源路径
export const getResourcePath = (category, key, language = 'zh') => {
    // 根据语言返回菜单背景图
    if (category === 'images' && key === 'menuBg') {
        return language === 'en' 
            ? resourceConfig[category]?.menuBgEn || resourceConfig[category]?.menuBg
            : resourceConfig[category]?.menuBg;
    }
    // 根据语言返回结局分支背景图
    if (category === 'images' && key === 'storyBranch') {
        return language === 'en' 
            ? resourceConfig[category]?.storyBranchEn || resourceConfig[category]?.storyBranch
            : resourceConfig[category]?.storyBranch;
    }
    return resourceConfig[category]?.[key] || null;
};

