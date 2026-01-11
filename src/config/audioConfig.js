// 音频文件配置
// 支持 Electron 和 Web 环境
// 检测是否在Electron环境中
const isElectron = typeof window !== 'undefined' && (
    window.process?.type === 'renderer' || 
    window.electron || 
    window.require ||
    navigator.userAgent.includes('Electron')
);
// 根据环境选择路径前缀：Electron使用相对路径，Web使用相对路径
const pathPrefix = isElectron ? '' : './';

export const audioConfig = {
    // 按钮悬停音效
    buttonHover: `${pathPrefix}sounds/button_hover.mp3`,
    
    // 游戏音效
    hitEnemy: `${pathPrefix}sounds/hit_enemy.mp3`,
    heal: `${pathPrefix}sounds/heal_potion.mp3`,
    attackPotion: `${pathPrefix}sounds/attack_potion.mp3`,
    shield: `${pathPrefix}sounds/shield.mp3`,
    bombPotion: `${pathPrefix}sounds/bomb_potion.mp3`,
};

// 辅助函数：获取音频路径
export const getAudioPath = (key) => {
    return audioConfig[key] || null;
};

