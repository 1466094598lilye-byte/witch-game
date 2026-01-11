import React, { useEffect, useRef, useState } from 'react';
import { getAudioPath } from '../config/audioConfig';
import { getResourcePath } from '../config/resourceConfig';
import { useLanguage } from '../contexts/LanguageContext';

// 游戏配置
const gameConfig = {
    canvasWidth: 800,
    canvasHeight: 600,
    witch: {
        width: 60,
        height: 75,
        speed: 8,
        initialX: 100,
        initialY: 300,
        shotInterval: 150,
        healInterval: 100,
        imageSrc: getResourcePath('images', 'witch')
    },
    blackCat: {
        width: 60,
        height: 60,
        imageSrc: getResourcePath('images', 'blackCat')
    },
    enemies: {
        knight: {
            type: 'knight',
            name: '普通骑士',
            width: 80,
            height: 100,
            health: 1,
            speedBase: 3,
            speedMultiplier: 0.6,
            dropRate: 0.2,
            imageSrc: getResourcePath('images', 'knight')
        },
        heavy: {
            type: 'heavy',
            name: '重装步兵',
            width: 95,
            height: 105,
            health: 5,
            speedBase: 2,
            speedMultiplier: 0.3,
            dropRate: 1.0,
            imageSrc: getResourcePath('images', 'heavy')
        },
        archer: {
            type: 'archer',
            name: '弓箭手',
            width: 75,
            height: 95,
            health: 1,
            speedBase: 3,
            speedMultiplier: 0.2,
            dropRate: 1.0,
            damage: 5,
            imageSrc: getResourcePath('images', 'archer'),
            arrowSpeed: 3.2,
            shootInterval: 2000,
            arrowImageSrc: getResourcePath('images', 'arrow'),
            arrowWidth: 54,
            arrowHeight: 18
        },
        gunner: {
            type: 'gunner',
            name: '火枪手',
            width: 85,
            height: 105,
            health: 3,
            speedBase: 2.5,
            speedMultiplier: 0.2,
            dropRate: 1.0,
            imageSrc: getResourcePath('images', 'gunner'),
            shootInterval: 3000,
            bulletCount: 3,
            bulletSpeed: 4,
            bulletImageSrc: getResourcePath('images', 'bullet'),
            bulletWidth: 28,
            bulletHeight: 28,
            pauseDuration: 300,
            damage: 8
        },
        catapult: {
            type: 'catapult',
            name: '投石车',
            width: 160,
            height: 120,
            health: 10,
            speedBase: 1.5,
            speedMultiplier: -0.1,
            dropRate: 1.0,
            imageSrc: getResourcePath('images', 'catapult'),
            shootInterval: 2000,
            explosionMinCount: 3,
            explosionMaxCount: 5,
            warningDuration: 1000,
            explosionDamage: 15,
            explosionRadius: 50,
            explosionImageSrc: getResourcePath('images', 'catapultExplosion'),
            warningImageSrc: getResourcePath('images', 'warning')
            },
        fireoil: {
            type: 'fireoil',
            name: '火油兵',
            width: 85,
            height: 105,
            health: 3,
            speedBase: 2.2,
            speedMultiplier: 0.15,
            dropRate: 1.0,
            imageSrc: getResourcePath('images', 'fireoil'),
            shootInterval: 2000,
            pauseDuration: 300,
            warningDuration: 1000,
            explosionDamage: 8,
            explosionRadius: 40,
            explosionImageSrc: getResourcePath('images', 'fireoilExplosion'),
            fireAreaImageSrc: getResourcePath('images', 'fireArea'),
            fireAreaDuration: 3000,
            fireAreaDamage: 1,
            fireAreaDamageInterval: 1000,
            fireAreaRadius: 30,
            damagePerTick: 1,
            warningImageSrc: getResourcePath('images', 'warning')
            }
    },
    spawnSettings: {
        initialSpawnInterval: 1200,
        minSpawnInterval: 500,
        spawnIntervalDecrease: 120,
        initialMaxEnemies: 3,
        maxEnemiesIncrease: 1,
        initialMaxHeavy: 2,
        maxHeavyIncrease: 1,
        maxHeavyInterval: 3,
        enemyWeights: {
            level7Plus: { knight: 0.15, archer: 0.15, heavy: 0.15, gunner: 0.15, fireoil: 0.15, catapult: 0.05 },
            level5To6: { knight: 0.2, archer: 0.2, heavy: 0.2, gunner: 0.2, fireoil: 0.2 },
            level4: { knight: 0.3, archer: 0.3, heavy: 0.2, gunner: 0.2 },
            level3: { knight: 0.4, archer: 0.4, heavy: 0.2 },
            level2: { knight: 0.6, archer: 0.4 },
            belowLevel2: { knight: 0.7, archer: 0.3 }
        }
    },
    bullet: { width: 10, height: 5, speed: 10, color: '#f39c12' },
    health: { initial: 100, damagePerHit: 10, arrowDamage: 3, gunnerBulletDamage: 8, catapultDamage: 10, healPerSecond: 10 },
    scoring: {
        pointsPerEnemy: { knight: 1, archer: 2, heavy: 3, gunner: 4, fireoil: 5, catapult: 7 },
        pointsPerBomb: 5
    },
    powerups: {
        spawnChance: 0.2,
        types: [
            { type: 'health', name: '治疗药水', icon: 'heart', color: '#e74c3c', probability: 0.2, effect: { health: 100 } },
            { type: 'attack', name: '攻击药水', icon: 'wand-2', color: '#f39c12', probability: 0.3, effect: { attackSpeedBoost: 3, duration: 8000 } },
            { type: 'shield', name: '护盾', icon: 'shield', color: '#3498db', probability: 0.4, effect: { invulnerable: true } },
            { type: 'bomb', name: '爆炸药水', icon: 'bomb', color: '#9b59b6', probability: 0.1, effect: { clearEnemies: true, points: 5 } }
        ],
        width: 40,
        height: 40,
        speed: 2
    },
    gameStates: { menu: 'menu', playing: 'playing', gameOver: 'gameOver', story: 'story' },
    modes: { attack: 'attack', heal: 'heal' },
    level: { duration: 20, storyTriggerTime: 200 },
    achievements: {
        intervals: [20, 40, 60, 80, 100, 120, 140, 160, 180, 200],
        // messages 现在通过翻译函数获取，不再硬编码
    },
    endings: {
        mercy: {
            title: '你是真正的女巫英雄！',
            content: '你对王国的骑士们下了诅咒，他们永远不得再次靠近森林，同时每年你必须给你奉上金银财宝。渐渐地，城市里流传起关于仙女的传闻，疲惫的母亲在顶针旁发现一枚金币，穷学生的书桌旁扫出一叠金箔，沿街叫卖的小女孩突然从口袋里摸出珍珠。有人声称他亲眼见到被荆棘刺穿胸膛的夜莺带着一枚红宝石飞向了天空，他信誓旦旦地声称即使国王权杖上的红宝石也没有夜莺身上的美丽。没有人知道这些奇妙的事从何而来。只是偶尔，人们会看见一只黑猫在屋檐上停留， 或者一位骑着扫帚的女人掠过夜空。当然，你只是安静地住在森林深处，和和你的猫一起过着安静的日子—— 那些传闻，又与你有什么关系呢？',
            buttonText: '结束游戏'
        },
        vengeance: {
            title: '血债血偿！',
            content: '自从女巫在月下刻下那道无形的魔法阵，从那之后，没有人能真正离开。他们奔跑、躲藏、追逐着什么，但谁也不记得最初在寻找什么。他们一次次倒下，又一次次醒来。继续奔跑，继续死去，继续复活。直到某一天，他们连"自己曾经是谁"都无法想起。',
            buttonText: '再来一次'
        }
    }
};

// 角色数据（函数形式，支持翻译）
const getCharacterData = (t) => {
    const chars = t('characters');
    return {
    witch: {
            name: chars.witch.name,
            type: "player",
            image: getResourcePath('images', 'witch'),
            description: chars.witch.description,
            stats: chars.witch.stats,
            story: chars.witch.story
    },
    knight: {
            name: chars.knight.name,
            type: "enemy",
            image: getResourcePath('images', 'knight'),
            description: chars.knight.description,
            stats: chars.knight.stats,
            story: chars.knight.story
    },
    archer: {
            name: chars.archer.name,
            type: "enemy",
            image: getResourcePath('images', 'archer'),
            description: chars.archer.description,
            stats: chars.archer.stats,
            story: chars.archer.story
    },
    heavy: {
            name: chars.heavy.name,
            type: "enemy",
            image: getResourcePath('images', 'heavy'),
            description: chars.heavy.description,
            stats: chars.heavy.stats,
            story: chars.heavy.story
    },
    gunner: {
            name: chars.gunner.name,
            type: "enemy",
            image: getResourcePath('images', 'gunner'),
            description: chars.gunner.description,
            stats: chars.gunner.stats,
            story: chars.gunner.story
    },
    fireoil: {
            name: chars.fireoil.name,
            type: "enemy",
            image: getResourcePath('images', 'fireoil'),
            description: chars.fireoil.description,
            stats: chars.fireoil.stats,
            story: chars.fireoil.story
    },
    catapult: {
            name: chars.catapult.name,
            type: "enemy",
            image: getResourcePath('images', 'catapult'),
            description: chars.catapult.description,
            stats: chars.catapult.stats,
            story: chars.catapult.story
    },
    blackCat: {
            name: chars.blackCat.name,
            type: "companion",
            image: getResourcePath('images', 'blackCat'),
            description: chars.blackCat.description,
            stats: chars.blackCat.stats,
            story: chars.blackCat.story
        }
    };
};

export default function WitchGamePage() {
    const { t, language, setLanguage } = useLanguage();
    const characterData = getCharacterData(t);
    const canvasRef = useRef(null);
    const gameRef = useRef(null);
    const [gameState, setGameState] = useState('menu');
    const [health, setHealth] = useState(100);
    const [score, setScore] = useState(0);
    const [time, setTime] = useState(0);
    const [mode, setMode] = useState('attack');
    const [activePowerups, setActivePowerups] = useState([]);
    const [floatingText, setFloatingText] = useState('');
    const [notification, setNotification] = useState('');
    const [showHowToPlay, setShowHowToPlay] = useState(false);
    const [showCharacterDex, setShowCharacterDex] = useState(false);
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [finalScore, setFinalScore] = useState(0);
    const [finalTime, setFinalTime] = useState(0);
    const [endingType, setEndingType] = useState(null);
    const [mercyEndingPage, setMercyEndingPage] = useState(0);
    const [mercyEndingSentence, setMercyEndingSentence] = useState(0);
    const [isMusicPlaying, setIsMusicPlaying] = useState(false);
    const [showCover, setShowCover] = useState(true);
    const bgMusicRef = useRef(null); // 开场音乐（封面界面）
    const battleMusicRef = useRef(null); // 战斗音乐（游戏进行中）
    const heEndingMusicRef = useRef(null); // HE结局音乐
    const beEndingMusicRef = useRef(null); // BE结局音乐
    const buttonHoverSoundRef = useRef(null);

    useEffect(() => {
        // 开场音乐（封面界面）
        const bgMusicPath = getResourcePath('audio', 'bgMusic') || 'https://cdn.jsdelivr.net/gh/1466094598lilye-byte/witch-game-assets/bg_music.mp3';
        bgMusicRef.current = new Audio(bgMusicPath);
        bgMusicRef.current.loop = true;
        bgMusicRef.current.volume = 0.3;
        
        // 战斗音乐（游戏进行中）
        const battleMusicPath = getResourcePath('audio', 'battleMusic');
        if (battleMusicPath) {
            battleMusicRef.current = new Audio(battleMusicPath);
            battleMusicRef.current.loop = true;
            battleMusicRef.current.volume = 0.3;
        }
        
        // HE结局音乐
        const heEndingMusicPath = getResourcePath('audio', 'heEndingMusic');
        if (heEndingMusicPath) {
            heEndingMusicRef.current = new Audio(heEndingMusicPath);
            heEndingMusicRef.current.loop = true;
            heEndingMusicRef.current.volume = 0.4;
        }
        
        // BE结局音乐
        const beEndingMusicPath = getResourcePath('audio', 'beEndingMusic');
        if (beEndingMusicPath) {
            beEndingMusicRef.current = new Audio(beEndingMusicPath);
            beEndingMusicRef.current.loop = true;
            beEndingMusicRef.current.volume = 0.4;
        }

        // 从配置文件读取音频路径，可以随时更改文件位置
        const audioPath = getAudioPath('buttonHover');
        if (audioPath) {
            buttonHoverSoundRef.current = new Audio(audioPath);
            buttonHoverSoundRef.current.volume = 0.5;
        }

        return () => {
            if (bgMusicRef.current) bgMusicRef.current.pause();
            if (battleMusicRef.current) battleMusicRef.current.pause();
            if (heEndingMusicRef.current) heEndingMusicRef.current.pause();
            if (beEndingMusicRef.current) beEndingMusicRef.current.pause();
        };
    }, []);

    // 封面显示时自动播放开场音乐
    useEffect(() => {
        if (showCover && bgMusicRef.current && bgMusicRef.current.paused) {
            bgMusicRef.current.play().catch(e => console.log("Opening music play failed:", e));
            setIsMusicPlaying(true);
        }
    }, [showCover]);

    const toggleMusic = () => {
        // 根据当前游戏状态决定控制哪个音乐
        let currentMusic = null;
        if (gameState === 'gameOver') {
            // 结局时，根据结局类型选择音乐
            if (endingType === 'mercy' && heEndingMusicRef.current) {
                currentMusic = heEndingMusicRef.current;
            } else if (endingType === 'vengeance' && beEndingMusicRef.current) {
                currentMusic = beEndingMusicRef.current;
            }
        } else if (gameState === 'playing' && battleMusicRef.current) {
            currentMusic = battleMusicRef.current;
        } else {
            currentMusic = bgMusicRef.current;
        }
        
        if (currentMusic && currentMusic.paused) {
            currentMusic.play().catch(e => console.log("Music play failed:", e));
            setIsMusicPlaying(true);
        } else if (currentMusic) {
            currentMusic.pause();
            setIsMusicPlaying(false);
        }
    };

    const playButtonHoverSound = () => {
        if (buttonHoverSoundRef.current) {
            buttonHoverSoundRef.current.currentTime = 0;
            buttonHoverSoundRef.current.play().catch(e => console.log("Button hover sound failed:", e));
        }
    };

    const showFloatingTextFn = (text) => {
        setFloatingText(text);
        setTimeout(() => setFloatingText(''), 2000);
    };

    const showNotification = (text) => {
        setNotification(text);
        setTimeout(() => setNotification(''), 3000);
    };

    const startGame = () => {
        // 停止所有音乐
        if (bgMusicRef.current && !bgMusicRef.current.paused) {
            bgMusicRef.current.pause();
            bgMusicRef.current.currentTime = 0;
        }
        if (battleMusicRef.current && !battleMusicRef.current.paused) {
            battleMusicRef.current.pause();
            battleMusicRef.current.currentTime = 0;
        }
        if (heEndingMusicRef.current && !heEndingMusicRef.current.paused) {
            heEndingMusicRef.current.pause();
            heEndingMusicRef.current.currentTime = 0;
        }
        if (beEndingMusicRef.current && !beEndingMusicRef.current.paused) {
            beEndingMusicRef.current.pause();
            beEndingMusicRef.current.currentTime = 0;
        }
        
        // 开始播放战斗音乐
        if (battleMusicRef.current) {
            battleMusicRef.current.currentTime = 0;
            battleMusicRef.current.play().catch(e => console.log("Battle music play failed:", e));
            setIsMusicPlaying(true);
        }
        
        setGameState('playing');
        setHealth(100);
        setScore(0);
        setTime(0);
        setMode('attack');
        setActivePowerups([]);
        setEndingType(null);
        
        if (canvasRef.current && !gameRef.current) {
            gameRef.current = new WitchGameEngine(
                canvasRef.current,
                { setHealth, setScore, setTime, setMode, setActivePowerups, showFloatingTextFn, showNotification, setGameState, setFinalScore, setFinalTime, setEndingType, t }
            );
        }
        
        if (gameRef.current) {
            gameRef.current.start();
        }
    };

    // 将文本拆分成句子
    const splitIntoSentences = (text) => {
        if (!text) return [];
        // 按句号、问号、感叹号、换行符分割
        // 使用正则表达式匹配中英文标点符号
        const sentences = text.split(/([.!?。！？\n]+)/).filter(s => s.trim().length > 0);
        const result = [];
        let currentSentence = '';
        
        for (let i = 0; i < sentences.length; i++) {
            const part = sentences[i];
            // 如果是标点符号或换行符
            if (/^[.!?。！？\n]+$/.test(part)) {
                currentSentence += part;
                if (currentSentence.trim()) {
                    result.push(currentSentence.trim());
                    currentSentence = '';
                }
            } else {
                currentSentence += part;
            }
        }
        
        // 处理最后剩余的文本
        if (currentSentence.trim()) {
            result.push(currentSentence.trim());
        }
        
        return result.filter(s => s.length > 0);
    };

    const handleMercyChoice = () => {
        setGameState('gameOver');
        setEndingType('mercy');
        setMercyEndingPage(0); // 重置到第一页
        setMercyEndingSentence(0); // 重置到第一句
        if (gameRef.current) {
            setFinalScore(gameRef.current.score);
            setFinalTime(Math.floor(gameRef.current.gameTime));
            gameRef.current.gameState = 'gameOver';
        }
        // 停止战斗音乐
        if (battleMusicRef.current && !battleMusicRef.current.paused) {
            battleMusicRef.current.pause();
            battleMusicRef.current.currentTime = 0;
        }
        // 停止BE结局音乐（如果有）
        if (beEndingMusicRef.current && !beEndingMusicRef.current.paused) {
            beEndingMusicRef.current.pause();
        }
        // 播放HE结局音乐
        if (heEndingMusicRef.current) {
            heEndingMusicRef.current.currentTime = 0;
            heEndingMusicRef.current.play().catch(e => console.log("HE Ending music failed:", e));
        }
    };

    // 处理点击对话框显示下一句
    const handleMercyDialogClick = () => {
        const currentPageText = t('endings.mercy.pages')[mercyEndingPage];
        const sentences = splitIntoSentences(currentPageText);
        
        if (mercyEndingSentence < sentences.length - 1) {
            // 还有下一句，显示下一句
            setMercyEndingSentence(mercyEndingSentence + 1);
        } else {
            // 当前页的句子显示完了，切换到下一页
            if (mercyEndingPage < 3) {
                setMercyEndingPage(mercyEndingPage + 1);
                setMercyEndingSentence(0);
            }
        }
    };

    // 当页面切换时，重置句子索引
    useEffect(() => {
        if (endingType === 'mercy') {
            setMercyEndingSentence(0);
        }
    }, [mercyEndingPage, endingType]);

    // 当结局类型变为mercy且游戏状态为gameOver时，播放HE结局音乐
    useEffect(() => {
        if (endingType === 'mercy' && gameState === 'gameOver') {
            // 停止战斗音乐
            if (battleMusicRef.current && !battleMusicRef.current.paused) {
                battleMusicRef.current.pause();
                battleMusicRef.current.currentTime = 0;
            }
            // 停止BE结局音乐（如果有）
            if (beEndingMusicRef.current && !beEndingMusicRef.current.paused) {
                beEndingMusicRef.current.pause();
            }
            // 播放HE结局音乐
            if (heEndingMusicRef.current) {
                heEndingMusicRef.current.currentTime = 0;
                heEndingMusicRef.current.play().catch(e => console.log("HE Ending music failed:", e));
            }
        }
    }, [endingType, gameState]);

    // 当结局类型变为vengeance且游戏状态为gameOver时，播放BE结局音乐
    // 注意：无尽模式战斗时（gameState === 'playing'）继续播放战斗音乐，只有死亡后才播放BE结局音乐
    useEffect(() => {
        if (endingType === 'vengeance' && gameState === 'gameOver') {
            // 停止战斗音乐
            if (battleMusicRef.current && !battleMusicRef.current.paused) {
                battleMusicRef.current.pause();
                battleMusicRef.current.currentTime = 0;
            }
            // 停止HE结局音乐（如果有）
            if (heEndingMusicRef.current && !heEndingMusicRef.current.paused) {
                heEndingMusicRef.current.pause();
            }
            // 播放BE结局音乐
            if (beEndingMusicRef.current) {
                beEndingMusicRef.current.currentTime = 0;
                beEndingMusicRef.current.play().catch(e => console.log("BE Ending music failed:", e));
            }
        }
    }, [endingType, gameState]);

    const handleVengeanceChoice = () => {
        setGameState('playing');
        if (gameRef.current) {
            gameRef.current.continueEndlessMode();
        }
    };

    const exitGame = () => {
        // 停止所有音乐
        if (battleMusicRef.current && !battleMusicRef.current.paused) {
            battleMusicRef.current.pause();
            battleMusicRef.current.currentTime = 0;
        }
        if (heEndingMusicRef.current && !heEndingMusicRef.current.paused) {
            heEndingMusicRef.current.pause();
        }
        if (beEndingMusicRef.current && !beEndingMusicRef.current.paused) {
            beEndingMusicRef.current.pause();
        }
        // 播放开场音乐
        if (bgMusicRef.current) {
            bgMusicRef.current.currentTime = 0;
            bgMusicRef.current.play().catch(e => console.log("Opening music play failed:", e));
            setIsMusicPlaying(true);
        }
        setGameState('menu');
        if (gameRef.current) {
            gameRef.current.gameState = 'menu';
        }
    };

    return (
                <div className="h-screen w-screen bg-[#1a1a2e] flex flex-col items-center justify-center overflow-hidden" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif" }}>
                    <style>{`
                        .character-story-scroll::-webkit-scrollbar {
                            width: 8px;
                        }
                        .character-story-scroll::-webkit-scrollbar-track {
                            background: rgba(255, 255, 255, 0.1);
                            border-radius: 4px;
                        }
                        .character-story-scroll::-webkit-scrollbar-thumb {
                            background: #9b59b6;
                            border-radius: 4px;
                        }
                        .character-story-scroll::-webkit-scrollbar-thumb:hover {
                            background: #8e44ad;
                        }
                    `}</style>

                    {/* 音乐控制按钮 */}
                    <button
                        onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
                        className="fixed top-5 right-5 px-5 py-2.5 rounded-lg text-white z-[100] transition-all"
                        style={{ background: isMusicPlaying ? '#e74c3c' : '#8e44ad' }}
                    >
                        {isMusicPlaying ? t('stopMusic') : t('playMusic')}
                    </button>

                    {/* 语言切换按钮 */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            setLanguage(language === 'zh' ? 'en' : 'zh');
                        }}
                        className="fixed top-5 left-5 px-5 py-2.5 rounded-lg text-white z-[100] transition-all hover:opacity-80 font-bold"
                        style={{ background: '#6c5ce7', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)' }}
                        title={language === 'zh' ? 'Switch to English' : '切换到中文'}
                    >
                        {language === 'zh' ? 'EN' : '中'}
                    </button>

                    {/* 游戏封面 */}
                    {showCover && (
                        <div 
                            className="fixed inset-0 z-[90] flex flex-col items-center justify-center cursor-pointer bg-[#1a1a2e]"
                            onClick={() => setShowCover(false)}
                        >
                            <img 
                                src={getResourcePath('images', 'cover')}
                                alt="Witch's Stand" 
                                className="max-w-[90%] max-h-[80vh] object-contain rounded-xl shadow-2xl"
                            />
                            <p className="mt-6 text-gray-400 text-lg animate-pulse">{t('clickToStart')}</p>
                        </div>
                    )}

                    <div className="relative w-[800px] h-[600px] rounded-xl overflow-hidden shadow-2xl" style={{ background: 'linear-gradient(to bottom, #16213e, #0f3460)' }}>
                <canvas ref={canvasRef} width={800} height={600} className="absolute top-0 left-0" />
                
                {/* UI覆盖层 */}
                {gameState === 'playing' && (
                    <div className="absolute inset-0 pointer-events-none">
                        {/* 生命条 */}
                        <div className="absolute top-5 left-5 w-[200px] h-5 bg-white/20 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 transition-all duration-300" style={{ width: `${health}%` }} />
                        </div>
                        
                        {/* 分数和时间 */}
                        <div className="absolute top-5 right-5 text-right text-white">
                            <div>{t('score')}: {score}</div>
                            <div>{t('time')}: {Math.floor(time)}{t('seconds')}</div>
                        </div>
                        
                        {/* 模式指示器 */}
                                                    <div className={`absolute bottom-5 left-5 w-12 h-12 rounded-full flex items-center justify-center`} style={{ background: mode === 'attack' ? '#9b59b6' : '#27ae60' }}>
                                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                            {mode === 'attack' ? (
                                                                                                <>
                                                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6" />
                                                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 6h.01M6 8h.01M16 18h.01M18 16h.01M14 4h.01M4 14h.01" />
                                                                                                </>
                                                                                            ) : (
                                                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                                                            )}
                                                                                        </svg>
                                                    </div>
                        
                        {/* 模式提示 */}
                        <div className="absolute bottom-5 right-5 bg-white/20 px-3 py-2 rounded">
                            {t('switchModeHint')} <span className="bg-white/20 px-2 py-1 rounded">{t('switchModeKeyHint')}</span>
                        </div>
                        
                        {/* 激活的道具 - 显示在右上角得分旁边 */}
                                                    {activePowerups.map((powerup, index) => {
                                                        // 判断是攻击药水还是护盾
                                                        // updateActivePowerups生成的格式是："攻击提升 (Xs)" 或 "护盾 (Xs)"
                                                        // 使用当前语言的翻译键来匹配
                                                        const attackBoostText = t('attackBoost'); // 中文："攻击提升"，英文："Attack Boost"
                                                        const shieldText = t('shield'); // 中文："护盾"，英文："Shield"
                                                        
                                                        // 检查powerup字符串是否包含这些关键词
                                                        const isAttack = powerup.indexOf(attackBoostText) >= 0;
                                                        const isShield = powerup.indexOf(shieldText) >= 0;
                                                        
                                                        return (
                                                            <div 
                                                                key={index} 
                                                                className="absolute w-10 h-10 rounded-full flex items-center justify-center overflow-hidden" 
                                                                style={{ 
                                                                    top: '20px', 
                                                                    right: `${140 + index * 50}px`, 
                                                                    background: isAttack ? '#f39c12' : isShield ? '#3498db' : '#9b59b6'
                                                                }}
                                                            >
                                                                {isAttack ? (
                                                                    <img 
                                                                        src={getResourcePath('images', 'attackPotion')} 
                                                                        alt="Attack Boost" 
                                                                        className="w-full h-full object-cover"
                                                                    />
                                                                ) : isShield ? (
                                                                    <img 
                                                                        src={getResourcePath('images', 'shield')} 
                                                                        alt="Shield" 
                                                                        className="w-full h-full object-cover"
                                                                    />
                                                                ) : null}
                                                        </div>
                                                        );
                                                    })}
                    </div>
                )}

                {/* 浮动文本 */}
                {floatingText && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl text-white animate-pulse z-50">
                        {floatingText}
                    </div>
                )}

                {/* 道具通知 */}
                {notification && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-500/90 text-white px-6 py-4 rounded-xl text-lg font-bold z-50 animate-bounce">
                        {notification}
                    </div>
                )}

                {/* 开始界面 */}
                                          {gameState === 'menu' && (
                                              <div className="absolute inset-0">
                                                  {/* 背景图 - 完整显示，包含所有文字 */}
                                                                                          <img 
                                                                                              src={getResourcePath('images', 'menuBg', language)}
                                                                                              alt="Menu Background" 
                                                                                              className="absolute inset-0 w-full h-full object-cover"
                                                                                          />

                                                  {/* 透明按钮区域 - 覆盖底图按钮位置 */}
                                                                                            <div 
                                                      className="absolute"
                                                                                                style={{ 
                                                          bottom: language === 'en' ? '-2%' : '15%',
                                                          left: '50%',
                                                                                                    transform: 'translateX(-50%)',
                                                          display: 'flex',
                                                          gap: '28px',
                                                          alignItems: 'center'
                                                      }}
                                                  >
                                                      <button 
                                                          onClick={startGame}
                                                          onMouseEnter={playButtonHoverSound}
                                                          style={{
                                                              width: '160px',
                                                              height: '60px',
                                                              background: 'transparent',
                                                              border: 'none',
                                                              cursor: 'pointer',
                                                              fontSize: 0,
                                                              padding: 0
                                                          }}
                                                          aria-label="开始游戏"
                                                      >
                                                      </button>
                                                      <button 
                                                          onClick={() => setShowHowToPlay(true)}
                                                          onMouseEnter={playButtonHoverSound}
                                                          style={{
                                                              width: '160px',
                                                              height: '60px',
                                                              background: 'transparent',
                                                              border: 'none',
                                                              cursor: 'pointer',
                                                              fontSize: 0,
                                                              padding: 0
                                                          }}
                                                          aria-label="玩法介绍"
                                                      >
                                                      </button>
                                                                                            </div>
                                              </div>
                                          )}

                {/* 故事选择界面 */}
                {gameState === 'story' && (
                    <div className="absolute inset-0 bg-black/95 flex items-center justify-center z-50">
                        <div className="relative w-[800px] h-[600px] rounded-xl overflow-hidden">
                            {/* 背景图 - 包含所有文字和按钮 */}
                            <img 
                                src={getResourcePath('images', 'storyBranch', language)}
                                alt="Story Branch" 
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            
                            {/* 透明按钮区域 - 覆盖底图按钮位置 */}
                            <div 
                                className="absolute"
                                                                                                style={{ 
                                    bottom: '25%',
                                    left: '50%',
                                                                                                    transform: 'translateX(-50%)',
                                    display: 'flex',
                                    gap: '40px',
                                    alignItems: 'center'
                                }}
                            >
                                {/* 饶他一命按钮 */}
                                <button 
                                    onClick={handleMercyChoice}
                                    onMouseEnter={playButtonHoverSound}
                                    style={{
                                        width: '180px',
                                        height: '70px',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: 0,
                                        padding: 0
                                    }}
                                    aria-label={t('mercyChoice')}
                                >
                                </button>
                                
                                {/* 血债血偿按钮 */}
                                <button 
                                    onClick={handleVengeanceChoice}
                                    onMouseEnter={playButtonHoverSound}
                                    style={{
                                        width: '180px',
                                        height: '70px',
                                        background: 'transparent',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: 0,
                                        padding: 0
                                    }}
                                    aria-label={t('vengeanceChoice')}
                                >
                                </button>
                                                                                            </div>
                        </div>
                    </div>
                )}

                {/* 游戏结束界面 */}
                {gameState === 'gameOver' && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-40">
                        {/* 饶他一命结局 - 视觉小说模式 */}
                        {endingType === 'mercy' ? (
                            <div className="relative w-full h-full flex flex-col">
                                {/* 背景图片 - 占据上面80% */}
                                <div className="relative flex-1" style={{ height: '80%' }}>
                                    <img 
                                        src={getResourcePath('images', mercyEndingPage === 0 ? 'heEnding1' : mercyEndingPage === 1 ? 'heEnding2' : mercyEndingPage === 2 ? 'heEnding3' : 'heEnding4')}
                                        alt="HE Ending"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                
                                {/* 文字对话框 - 占据下面20%，完全独立 */}
                                <div 
                                    className="w-full text-white cursor-pointer bg-black"
                                                                                                style={{ 
                                        height: '20%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'center',
                                        padding: '15px'
                                    }}
                                    onClick={handleMercyDialogClick}
                                >
                                    {(() => {
                                        const currentPageText = t('endings.mercy.pages')[mercyEndingPage];
                                        const sentences = splitIntoSentences(currentPageText);
                                        const currentSentence = sentences[mercyEndingSentence] || '';
                                        const isLastSentence = mercyEndingSentence >= sentences.length - 1;
                                        const isLastPage = mercyEndingPage >= 3;
                                        
                                        return (
                                            <div 
                                                className="mx-auto w-[90%] max-w-[800px] rounded-2xl border-2 border-white/30"
                                                style={{
                                                    background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.95))',
                                                    backdropFilter: 'blur(10px)',
                                                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)'
                                                }}
                                            >
                                                <div className="p-4">
                                                    <p 
                                                        className="text-base leading-relaxed text-center mb-2" 
                                                        style={{ 
                                                            whiteSpace: 'pre-wrap',
                                                            lineHeight: '1.8',
                                                            minHeight: '40px'
                                                        }}
                                                    >
                                                        {currentSentence}
                                                    </p>
                                                    
                                                    {/* 提示文字 */}
                                                    {!isLastPage && (
                                                        <div className="flex justify-center">
                                                            <span className="text-xs text-white/60 animate-pulse">
                                                                {language === 'zh' ? '点击继续...' : 'Click to continue...'}
                                                            </span>
                                                                                    </div>
                                                    )}
                                                    
                                                    {/* 最后一页显示分数和按钮 */}
                                                    {isLastPage && isLastSentence && (
                                                        <div className="flex flex-col items-center gap-3 mt-2">
                                                            <div className="text-center text-sm">
                                                                <p className="mb-1">{t('finalScore')}: {finalScore}</p>
                                                                <p>{t('survivalTime')}: {finalTime}{t('seconds')}</p>
                                                            </div>
                                                            <div className="flex gap-3">
                                                                                                                      <button 
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        startGame();
                                                                    }} 
                                                                    className="px-6 py-2 bg-purple-600/90 text-white rounded-lg font-bold hover:bg-purple-700 transition-all text-sm"
                                                                >
                                                                    {t('playAgain')}
                                                                                                                      </button>
                                                                                                                      <button 
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        exitGame();
                                                                    }} 
                                                                    className="px-6 py-2 bg-red-500/90 text-white rounded-lg font-bold hover:bg-red-600 transition-all text-sm"
                                                                >
                                                                    {t('exitGame')}
                                                                                                                      </button>
                                                            </div>
                                              </div>
                                          )}
                                </div>
                                </div>
                                        );
                                    })()}
                            </div>
                        </div>
                        ) : (
                            /* 其他结局 - 原样式 */
                            <>
                        <h2 className="text-4xl mb-4 text-white font-bold">
                                    {endingType === 'vengeance' ? t('endings.vengeance.title') : t('gameOver')}
                        </h2>
                        {endingType && (
                            <p className="text-lg mb-6 max-w-[600px] text-center text-gray-200 leading-relaxed px-4">
                                        {t('endings.vengeance.content')}
                            </p>
                        )}
                                <p className="text-2xl mb-2 text-white">{t('finalScore')}: {finalScore}</p>
                                <p className="text-2xl mb-6 text-white">{t('survivalTime')}: {finalTime}{t('seconds')}</p>
                        <div className="flex gap-5">
                            <button onClick={startGame} className="px-8 py-4 text-xl bg-purple-600 text-white rounded-full font-bold hover:bg-purple-700 transition-all">
                                        {endingType === 'vengeance' ? t('playAgainVengeance') : t('playAgain')}
                            </button>
                            <button onClick={exitGame} className="px-8 py-4 text-xl bg-red-500 text-white rounded-full font-bold hover:bg-red-600 transition-all">
                                        {t('exitGame')}
                            </button>
                        </div>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* 玩法介绍模态框 */}
            {showHowToPlay && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={() => setShowHowToPlay(false)}>
                    <div className="bg-[#333] p-8 rounded-xl max-w-[600px] w-[90%] text-white" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-3xl font-bold">{t('howToPlayTitle')}</h2>
                            <button onClick={() => setShowCharacterDex(true)} className="px-4 py-2 bg-purple-600 rounded text-sm hover:bg-purple-700">{t('viewCharacterDex')}</button>
                        </div>
                        <div className="space-y-4">
                            <p><strong>{t('controls.move')}</strong> {t('controls.moveKeys')}</p>
                            <p><strong>{t('controls.switchMode')}</strong> {t('controls.switchModeKey')}</p>
                            <p><strong>{t('controls.attackMode')}</strong> {t('controls.attackModeDesc')}</p>
                            <p><strong>{t('controls.healMode')}</strong> {t('controls.healModeDesc')}</p>
                            <div className="mt-4 pt-4 border-t border-gray-600">
                                <h3 className="text-xl font-bold mb-3">{t('powerups.title')}</h3>
                                <p>{t('powerups.health')}</p>
                                <p>{t('powerups.attack')}</p>
                                <p>{t('powerups.shield')}</p>
                                <p>{t('powerups.bomb')}</p>
                            </div>
                        </div>
                        <button onClick={() => setShowHowToPlay(false)} className="mt-6 w-full py-3 bg-purple-600 rounded-lg font-bold hover:bg-purple-700">{t('close')}</button>
                    </div>
                </div>
            )}

            {/* 角色图鉴模态框 */}
            {showCharacterDex && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setShowCharacterDex(false)}>
                    <div className="bg-[#2d1b69] p-8 rounded-xl max-w-[800px] w-[90%] text-white border-2 border-purple-400 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                        <h2 className="text-3xl font-bold text-center text-purple-300 mb-6 flex-shrink-0">{t('characterDex')}</h2>
                        <div className="character-story-scroll grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 overflow-y-auto flex-1 min-h-0 pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#9b59b6 rgba(255, 255, 255, 0.1)' }}>
                            {Object.entries(characterData).map(([key, char]) => (
                                <div
                                    key={key}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedCharacter(char);
                                        setShowCharacterDex(false);
                                    }}
                                    className="flex flex-col items-center p-4 bg-[#3c2a7a] rounded-xl cursor-pointer hover:border-purple-400 border-2 border-transparent transition-all hover:-translate-y-1"
                                >
                                    <img src={char.image} alt={char.name} className="w-20 h-20 object-contain mb-2 rounded-lg" />
                                    <div className="font-bold">{char.name}</div>
                                    <div className="text-sm text-purple-300">{char.type === 'enemy' ? t('enemy') : char.type === 'player' ? t('player') : t('companion')}</div>
                                </div>
                            ))}
                        </div>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowCharacterDex(false);
                            }} 
                            className="w-full py-3 bg-purple-600 rounded-lg font-bold hover:bg-purple-700 transition-all cursor-pointer flex-shrink-0 relative z-10"
                            style={{ pointerEvents: 'auto' }}
                        >
                            {t('closeDex')}
                        </button>
                    </div>
                </div>
            )}

            {/* 角色详情模态框 */}
            {selectedCharacter && (
                <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50" onClick={() => setSelectedCharacter(null)}>
                    <div className="bg-[#1e0f3e] p-8 rounded-xl max-w-[600px] w-[90%] text-white border-3 border-green-400 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                        <div className="character-story-scroll overflow-y-auto flex-1 min-h-0 pr-2" style={{ scrollbarWidth: 'thin', scrollbarColor: '#9b59b6 rgba(255, 255, 255, 0.1)' }}>
                            <div className="text-center mb-6 flex-shrink-0">
                            <img src={selectedCharacter.image} alt={selectedCharacter.name} className="w-28 h-28 object-contain mx-auto mb-4 rounded-xl" />
                            <h3 className="text-3xl text-green-400 font-bold">{selectedCharacter.name}</h3>
                                <p className="text-purple-300">{selectedCharacter.type === 'enemy' ? t('enemyUnit') : selectedCharacter.type === 'player' ? t('playerCharacter') : t('gameCompanion')}</p>
                        </div>
                        <div className="bg-white/10 p-4 rounded-lg mb-4">
                            <p>{selectedCharacter.description}</p>
                        </div>
                        <div className="mb-4">
                                <h4 className="text-xl text-green-400 mb-3">{t('characterStats')}</h4>
                            <div className="grid grid-cols-2 gap-3">
                                    {Object.entries(selectedCharacter.stats).map(([key, value]) => {
                                        const keyTranslations = {
                                            'health': t('health'),
                                            'speed': t('speed'),
                                            'attack': t('attack'),
                                            'score': t('score'),
                                            'special': t('special'),
                                            'type': t('companion'),
                                            'role': t('role')
                                        };
                                        return (
                                    <div key={key} className="bg-white/5 p-3 rounded">
                                                <div className="text-sm text-purple-300">{keyTranslations[key] || key}</div>
                                        <div className="font-bold">{value}</div>
                                    </div>
                                        );
                                    })}
                            </div>
                        </div>
                        {selectedCharacter.story && (
                                <div className="bg-white/10 p-4 rounded-lg border-l-4 border-purple-400 mb-4">
                                    <h4 className="text-xl text-green-400 mb-2">{t('characterStory')}</h4>
                                    <div 
                                        className="character-story-scroll italic leading-relaxed overflow-y-auto pr-2"
                                        style={{ 
                                            maxHeight: '200px',
                                            whiteSpace: 'pre-wrap',
                                            scrollbarWidth: 'thin',
                                            scrollbarColor: '#9b59b6 rgba(255, 255, 255, 0.1)'
                                        }}
                                    >
                                        <p className="pr-1">{selectedCharacter.story}</p>
                                    </div>
                            </div>
                        )}
                        </div>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCharacter(null);
                            }} 
                            className="mt-6 w-full py-3 bg-green-600 rounded-lg font-bold hover:bg-green-700 flex-shrink-0 relative z-10 transition-all cursor-pointer"
                            style={{ pointerEvents: 'auto' }}
                        >
                            {t('backToDex')}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// 游戏引擎类
class WitchGameEngine {
    constructor(canvas, callbacks) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.callbacks = callbacks;
        
        this.gameState = 'menu';
        this.score = 0;
        this.health = 100;
        this.gameTime = 0;
        this.level = 0;
        this.lastTime = 0;
        this.lastEnemySpawn = 0;
        this.storyTriggered = false;
        this.choseVengeance = false;
        this.storyTimeout = null;

        this.sounds = {
            hit: new Audio(getAudioPath('hitEnemy')),
            heal: new Audio(getAudioPath('heal')),
            attackPotion: new Audio(getAudioPath('attackPotion')),
            shield: new Audio(getAudioPath('shield')),
            bombPotion: new Audio(getAudioPath('bombPotion'))
        };
        this.sounds.hit.volume = 0.5;
        this.sounds.heal.volume = 0.6;
        this.sounds.attackPotion.volume = 0.6;
        this.sounds.shield.volume = 0.6;
        this.sounds.bombPotion.volume = 0.4;
        
        this.witch = {
            x: gameConfig.witch.initialX,
            y: gameConfig.witch.initialY,
            width: gameConfig.witch.width,
            height: gameConfig.witch.height,
            speed: gameConfig.witch.speed,
            mode: 'attack',
            lastShotTime: 0,
            lastHealTime: 0,
            image: new Image()
        };
        this.witch.image.src = gameConfig.witch.imageSrc;
        
        this.blackCat = {
            x: 0, y: 0,
            width: gameConfig.blackCat.width,
            height: gameConfig.blackCat.height,
            image: new Image()
        };
        this.blackCat.image.src = gameConfig.blackCat.imageSrc;
        
        this.enemyImages = {};
        for (const [type, config] of Object.entries(gameConfig.enemies)) {
            this.enemyImages[type] = new Image();
            this.enemyImages[type].src = config.imageSrc;
        }

        this.arrowImage = new Image();
        this.arrowImage.src = gameConfig.enemies.archer.arrowImageSrc;

        this.bulletImage = new Image();
        this.bulletImage.src = gameConfig.enemies.gunner.bulletImageSrc;

        this.fireoilExplosionImage = new Image();
        this.fireoilExplosionImage.src = gameConfig.enemies.fireoil.explosionImageSrc;

        this.fireAreaImage = new Image();
        this.fireAreaImage.src = gameConfig.enemies.fireoil.fireAreaImageSrc;

        this.warningImage = new Image();
        this.warningImage.src = gameConfig.enemies.catapult.warningImageSrc;

        this.catapultExplosionImage = new Image();
        this.catapultExplosionImage.src = gameConfig.enemies.catapult.explosionImageSrc;
        
        // 加载道具icon图片
        this.powerupImages = {
            health: new Image(),
            attack: new Image(),
            shield: new Image(),
            bomb: new Image()
        };
        this.powerupImages.health.src = getResourcePath('images', 'healthPotion');
        this.powerupImages.attack.src = getResourcePath('images', 'attackPotion');
        this.powerupImages.shield.src = getResourcePath('images', 'shield');
        this.powerupImages.bomb.src = getResourcePath('images', 'bombPotion');
        
        this.bullets = [];
        this.enemies = [];
        this.arrows = [];
        this.gunnerBullets = [];
        this.powerups = [];
        this.activePowerups = [];
        this.fireAreas = [];
        this.explosions = [];
        
        this.isInvulnerable = false;
        this.shieldEndTime = 0;
        this.attackSpeedBoost = 1;
        this.attackBoostEndTime = 0;
        
        this.keys = {};
        this.bindEvents();
    }
    
    bindEvents() {
        this.keydownHandler = (e) => {
            this.keys[e.key.toLowerCase()] = true;
            this.keys[e.key] = true;
            
            if (e.key.toLowerCase() === 'x' && this.gameState === 'playing') {
                const newMode = this.witch.mode === 'attack' ? 'heal' : 'attack';
                if (newMode === 'heal') {
                    this.sounds.heal.currentTime = 0;
                    this.sounds.heal.play().catch(() => {});
                }
                this.witch.mode = newMode;
                this.callbacks.setMode(newMode);
            }
        };
        
        this.keyupHandler = (e) => {
            this.keys[e.key.toLowerCase()] = false;
            this.keys[e.key] = false;
        };
        
        document.addEventListener('keydown', this.keydownHandler);
        document.addEventListener('keyup', this.keyupHandler);
    }
    
    start() {
        // 清除之前的storyTimeout（如果存在），防止计时器累积
        // 这确保每次重新开始游戏时，计时器都从0开始
        if (this.storyTimeout) {
            clearTimeout(this.storyTimeout);
            this.storyTimeout = null;
        }
        
        this.reset();
        this.lastTime = performance.now();
        this.gameLoop(this.lastTime);
        
        // 设置新的storyTimeout，从0开始计时200秒
        this.storyTimeout = setTimeout(() => {
            if (this.gameState === 'playing' && !this.storyTriggered) {
                this.gameState = 'story';
                this.callbacks.setGameState('story');
            }
        }, gameConfig.level.storyTriggerTime * 1000);
    }
    
    reset() {
        this.witch.x = gameConfig.witch.initialX;
        this.witch.y = gameConfig.witch.initialY;
        this.witch.mode = 'attack';
        this.witch.lastShotTime = 0;
        this.witch.lastHealTime = 0;
        
        this.bullets = [];
        this.enemies = [];
        this.arrows = [];
        this.gunnerBullets = [];
        this.powerups = [];
        this.activePowerups = [];
        this.fireAreas = [];
        this.explosions = [];
        
        this.score = 0;
        this.health = 100;
        this.gameTime = 0;
        this.level = 0;
        this.lastEnemySpawn = 0;
        this.storyTriggered = false;
        
        this.isInvulnerable = false;
        this.shieldEndTime = 0;
        this.attackSpeedBoost = 1;
        this.attackBoostEndTime = 0;
        
        this.callbacks.setHealth(100);
        this.callbacks.setScore(0);
        this.callbacks.setTime(0);
        this.callbacks.setMode('attack');
        this.callbacks.setActivePowerups([]);
        
        this.gameState = 'playing';
    }
    
    gameLoop(timestamp) {
        if (this.gameState !== 'playing') return;
        
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        
        this.gameTime += deltaTime / 1000;
        this.callbacks.setTime(this.gameTime);
        
        const newLevel = Math.floor(this.gameTime / 20);
        if (newLevel > this.level) {
            this.level = newLevel;
            this.callbacks.showFloatingTextFn(`${this.callbacks.t('levelUp')} ${this.level}`);
        }
        
        this.handleAchievements();
        this.updateActivePowerups();
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.updateWitchPosition();
        this.spawnEnemies(timestamp);
        this.updateBullets();
        this.updateEnemies(timestamp);
        this.updateCatapultWarnings(timestamp);
        this.updateArrows();
        this.updateGunnerBullets();
        this.updateFireAreas(timestamp);
        this.updateExplosions(timestamp);
        this.updatePowerups();
        this.handleCollisions();
        this.drawWitch();
        
        requestAnimationFrame(this.gameLoop.bind(this));
    }
    
    updateWitchPosition() {
        let moveX = 0, moveY = 0;
        
        if (this.keys['w'] || this.keys['ArrowUp']) moveY -= this.witch.speed;
        if (this.keys['s'] || this.keys['ArrowDown']) moveY += this.witch.speed;
        if (this.keys['a'] || this.keys['ArrowLeft']) moveX -= this.witch.speed;
        if (this.keys['d'] || this.keys['ArrowRight']) moveX += this.witch.speed;
        
        if (moveX !== 0 && moveY !== 0) {
            const factor = 1 / Math.sqrt(2);
            moveX *= factor;
            moveY *= factor;
        }
        
        this.witch.x += moveX;
        this.witch.y += moveY;
        
        this.witch.x = Math.max(this.witch.width / 2, Math.min(this.canvas.width - this.witch.width / 2, this.witch.x));
        this.witch.y = Math.max(this.witch.height / 2, Math.min(this.canvas.height - this.witch.height / 2, this.witch.y));
        
        this.blackCat.x = this.witch.x + this.witch.width / 2;
        this.blackCat.y = this.witch.y;
    }
    
    spawnEnemies(timestamp) {
        const spawnInterval = Math.max(gameConfig.spawnSettings.minSpawnInterval, gameConfig.spawnSettings.initialSpawnInterval - this.level * gameConfig.spawnSettings.spawnIntervalDecrease);
        const maxEnemies = gameConfig.spawnSettings.initialMaxEnemies + this.level * gameConfig.spawnSettings.maxEnemiesIncrease;
        const maxHeavy = gameConfig.spawnSettings.initialMaxHeavy + Math.floor(this.level / gameConfig.spawnSettings.maxHeavyInterval);
        
        const currentHeavyCount = this.enemies.filter(e => e.type === 'heavy').length;
        
        if (timestamp - this.lastEnemySpawn > spawnInterval && this.enemies.length < maxEnemies) {
            const weights = this.getEnemyWeights();
            const enemyType = this.selectEnemyType(weights, currentHeavyCount, maxHeavy);
            
            if (enemyType) {
                const enemy = this.createEnemy(enemyType);
                this.enemies.push(enemy);
                this.lastEnemySpawn = timestamp;
            }
        }
    }
    
    getEnemyWeights() {
        if (this.level >= 7) return gameConfig.spawnSettings.enemyWeights.level7Plus;
        if (this.level >= 5) return gameConfig.spawnSettings.enemyWeights.level5To6;
        if (this.level === 4) return gameConfig.spawnSettings.enemyWeights.level4;
        if (this.level === 3) return gameConfig.spawnSettings.enemyWeights.level3;
        if (this.level === 2) return gameConfig.spawnSettings.enemyWeights.level2;
        return gameConfig.spawnSettings.enemyWeights.belowLevel2;
    }
    
    selectEnemyType(weights, currentHeavyCount, maxHeavy) {
        const random = Math.random();
        let cumulativeProbability = 0;
        
        for (const [type, weight] of Object.entries(weights)) {
            cumulativeProbability += weight;
            if (random <= cumulativeProbability) {
                if (type === 'heavy' && currentHeavyCount >= maxHeavy) continue;
                return type;
            }
        }
        return 'knight';
    }
    
    createEnemy(type) {
        const config = gameConfig.enemies[type];
        const enemy = {
            type,
            x: this.canvas.width,
            y: Math.random() * (this.canvas.height - config.height) + config.height / 2,
            width: config.width,
            height: config.height,
            health: config.health,
            maxHealth: config.health,
            speed: config.speedBase + this.level * config.speedMultiplier,
            dropRate: config.dropRate,
            lastShotTime: 0
        };
        
        if (type === 'archer') {
            enemy.arrowSpeed = enemy.speed + 2;
            enemy.shootInterval = config.shootInterval;
            enemy.arrowColor = config.arrowColor;
            enemy.arrowWidth = config.arrowWidth;
            enemy.arrowHeight = config.arrowHeight;
        }
        
        if (type === 'gunner') {
            enemy.shootInterval = config.shootInterval;
            enemy.bulletCount = config.bulletCount;
            enemy.bulletSpeed = config.bulletSpeed;
            enemy.bulletColor = config.bulletColor;
            enemy.bulletWidth = config.bulletWidth;
            enemy.bulletHeight = config.bulletHeight;
            enemy.pauseDuration = config.pauseDuration;
            enemy.isPaused = false;
            enemy.pauseStartTime = 0;
        }
        
        if (type === 'catapult') {
            enemy.shootInterval = config.shootInterval;
            enemy.explosionMinCount = config.explosionMinCount;
            enemy.explosionMaxCount = config.explosionMaxCount;
            enemy.warningDuration = config.warningDuration;
            enemy.explosionDamage = config.explosionDamage;
            enemy.explosionRadius = config.explosionRadius;
            enemy.hasStopped = false;
            enemy.stopX = this.canvas.width - 300 - Math.random() * 200;
            enemy.warnings = [];
        }
        
        if (type === 'fireoil') {
            enemy.shootInterval = config.shootInterval;
            enemy.pauseDuration = config.pauseDuration;
            enemy.warningDuration = config.warningDuration;
            enemy.explosionDamage = config.explosionDamage;
            enemy.explosionRadius = config.explosionRadius;
            enemy.fireAreaDuration = config.fireAreaDuration;
            enemy.fireAreaDamage = config.fireAreaDamage;
            enemy.fireAreaDamageInterval = config.fireAreaDamageInterval;
            enemy.fireAreaRadius = config.fireAreaRadius;
            enemy.isPaused = false;
            enemy.pauseStartTime = 0;
            enemy.lastDamageTime = 0;
            enemy.warnings = [];
        }
        
        return enemy;
    }
    
    updateBullets() {
        const now = performance.now();
        if (this.witch.mode === 'attack' && now - this.witch.lastShotTime > gameConfig.witch.shotInterval / this.attackSpeedBoost) {
            this.bullets.push({
                x: this.witch.x + this.witch.width / 2,
                y: this.witch.y,
                width: gameConfig.bullet.width,
                height: gameConfig.bullet.height,
                speed: gameConfig.bullet.speed
            });
            this.witch.lastShotTime = now;
        }
        
        this.bullets = this.bullets.filter(bullet => {
            bullet.x += bullet.speed;
            this.ctx.fillStyle = gameConfig.bullet.color;
            this.ctx.beginPath();
            this.ctx.arc(bullet.x, bullet.y, bullet.width / 2, 0, Math.PI * 2);
            this.ctx.fill();
            return bullet.x < this.canvas.width;
        });
    }
    
    updateEnemies(timestamp) {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            
            if (enemy.type === 'catapult') {
                if (!enemy.hasStopped) {
                    enemy.x -= enemy.speed;
                    if (enemy.x <= enemy.stopX) {
                        enemy.x = enemy.stopX;
                        enemy.hasStopped = true;
                    }
                }
            } else {
                enemy.x -= enemy.speed;
            }
            
            this.ctx.drawImage(this.enemyImages[enemy.type], enemy.x - enemy.width / 2, enemy.y - enemy.height / 2, enemy.width, enemy.height);
            
            if (['heavy', 'gunner', 'fireoil', 'catapult'].includes(enemy.type)) {
                this.drawHealthBar(enemy);
            }
            
            if (enemy.x + enemy.width < 0) {
                this.enemies.splice(i, 1);
                continue;
            }
            
            if (this.checkWitchCollision(enemy)) {
                this.takeDamage();
                this.enemies.splice(i, 1);
                continue;
            }
            
            if (enemy.type === 'archer' && timestamp - enemy.lastShotTime > enemy.shootInterval) {
                this.shootArrow(enemy);
                enemy.lastShotTime = timestamp;
            }
            
            if (enemy.type === 'gunner') {
                if (!enemy.isPaused && timestamp - enemy.lastShotTime > enemy.shootInterval) {
                    enemy.isPaused = true;
                    enemy.pauseStartTime = timestamp;
                } else if (enemy.isPaused && timestamp - enemy.pauseStartTime > enemy.pauseDuration) {
                    this.shootGunnerBullets(enemy);
                    enemy.isPaused = false;
                    enemy.lastShotTime = timestamp;
                }
            }
            
            if (enemy.type === 'catapult' && enemy.hasStopped && timestamp - enemy.lastShotTime > enemy.shootInterval) {
                this.shootCatapultRocks(enemy, timestamp);
                enemy.lastShotTime = timestamp;
            }
            
            if (enemy.type === 'fireoil') {
                if (!enemy.isPaused && timestamp - enemy.lastShotTime > enemy.shootInterval) {
                    enemy.isPaused = true;
                    enemy.pauseStartTime = timestamp;
                } else if (enemy.isPaused && timestamp - enemy.pauseStartTime > enemy.pauseDuration) {
                    this.shootFireOilBottle(enemy, timestamp);
                    enemy.isPaused = false;
                    enemy.lastShotTime = timestamp;
                }
            }
        }
    }
    
    shootArrow(enemy) {
        this.arrows.push({
            x: enemy.x,
            y: enemy.y + enemy.height / 4,
            width: enemy.arrowWidth,
            height: enemy.arrowHeight,
            speed: enemy.arrowSpeed
        });
    }
    
    drawHealthBar(enemy) {
        const barWidth = enemy.width;
        const barHeight = 5;
        const barX = enemy.x - barWidth / 2;
        const barY = enemy.y - enemy.height / 2 - 10;
        
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(barX, barY, barWidth, barHeight);
        
        const healthPercent = enemy.health / enemy.maxHealth;
        this.ctx.fillStyle = healthPercent > 0.5 ? '#4CAF50' : healthPercent > 0.25 ? '#FFC107' : '#F44336';
        this.ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);
    }
    
    updateArrows() {
        for (let i = this.arrows.length - 1; i >= 0; i--) {
            const arrow = this.arrows[i];
            const prevX = arrow.x;
            arrow.x -= arrow.speed;

            this.ctx.drawImage(this.arrowImage, arrow.x - arrow.width / 2, arrow.y - arrow.height / 2, arrow.width, arrow.height);
            
            if (this.checkArrowCollision(this.witch, arrow, prevX)) {
                this.takeDamage(gameConfig.health.arrowDamage);
                this.arrows.splice(i, 1);
                continue;
            }
            
            if (arrow.x + arrow.width < 0) {
                this.arrows.splice(i, 1);
            }
        }
    }
    
    checkArrowCollision(witch, arrow, prevX) {
        const arrowLeft = Math.min(prevX, arrow.x) - arrow.width / 2;
        const arrowRight = Math.max(prevX, arrow.x) + arrow.width / 2;
        const arrowTop = arrow.y - arrow.height / 2;
        const arrowBottom = arrow.y + arrow.height / 2;
        
        const witchLeft = witch.x - witch.width / 2;
        const witchRight = witch.x + witch.width / 2;
        const witchTop = witch.y - witch.height / 2;
        const witchBottom = witch.y + witch.height / 2;
        
        return !(arrowRight < witchLeft || arrowLeft > witchRight || arrowBottom < witchTop || arrowTop > witchBottom);
    }
    
    shootGunnerBullets(enemy) {
        const dx = this.witch.x - enemy.x;
        const dy = this.witch.y - (enemy.y + enemy.height / 2);
        const mainAngle = Math.atan2(dy, dx);
        
        for (let i = 0; i < enemy.bulletCount; i++) {
            const angleOffset = (i - Math.floor(enemy.bulletCount / 2)) * 0.3;
            const angle = mainAngle + angleOffset;
            
            this.gunnerBullets.push({
                x: enemy.x,
                y: enemy.y + enemy.height / 2,
                width: enemy.bulletWidth,
                height: enemy.bulletHeight,
                speedX: Math.cos(angle) * enemy.bulletSpeed,
                speedY: Math.sin(angle) * enemy.bulletSpeed
            });
        }
    }
    
    shootCatapultRocks(enemy, timestamp) {
        const rockCount = Math.floor(Math.random() * (enemy.explosionMaxCount - enemy.explosionMinCount + 1)) + enemy.explosionMinCount;
        
        for (let i = 0; i < rockCount; i++) {
            enemy.warnings.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                startTime: timestamp,
                duration: enemy.warningDuration,
                radius: enemy.explosionRadius
            });
        }
    }
    
    shootFireOilBottle(enemy, timestamp) {
        const targetX = Math.max(50, Math.min(this.canvas.width - 50, this.witch.x + (Math.random() - 0.5) * 200));
        const targetY = Math.max(50, Math.min(this.canvas.height - 50, Math.random() * (this.canvas.height - 100) + 50));
        
        enemy.warnings.push({
            x: targetX,
            y: targetY,
            startTime: timestamp,
            duration: enemy.warningDuration,
            radius: enemy.explosionRadius,
            onExplode: () => {
                this.fireAreas.push({
                    x: targetX,
                    y: targetY,
                    radius: enemy.fireAreaRadius,
                    startTime: timestamp + enemy.warningDuration,
                    duration: 3000,
                    damage: enemy.damagePerTick || 5,
                    damageInterval: 500,
                    lastDamageTime: timestamp + enemy.warningDuration
                });
            }
        });
    }
    
    updateGunnerBullets() {
        for (let i = this.gunnerBullets.length - 1; i >= 0; i--) {
            const bullet = this.gunnerBullets[i];
            bullet.x += bullet.speedX;
            bullet.y += bullet.speedY;

            this.ctx.drawImage(this.bulletImage, bullet.x - bullet.width / 2, bullet.y - bullet.height / 2, bullet.width, bullet.height);
            
            if (this.checkWitchCollision(bullet)) {
                this.takeDamage(gameConfig.health.gunnerBulletDamage);
                this.gunnerBullets.splice(i, 1);
                continue;
            }
            
            if (bullet.x < -50 || bullet.x > this.canvas.width + 50 || bullet.y < -50 || bullet.y > this.canvas.height + 50) {
                this.gunnerBullets.splice(i, 1);
            }
        }
    }
    
    updatePowerups() {
        this.powerups = this.powerups.filter(powerup => {
            powerup.y += powerup.speed;
            
            // 绘制道具icon图片（去掉背景圆圈，放大icon使其更易识别）
            const powerupImage = this.powerupImages[powerup.type];
            if (powerupImage && powerupImage.complete) {
                const iconSize = powerup.width * 1.5; // icon放大到60px（原大小的1.5倍）
                this.ctx.drawImage(
                    powerupImage,
                    powerup.x - iconSize / 2,
                    powerup.y - iconSize / 2,
                    iconSize,
                    iconSize
                );
            }
            
            if (this.checkWitchCollision(powerup)) {
                this.collectPowerup(powerup);
                return false;
            }
            
            return powerup.y < this.canvas.height + powerup.height;
        });
    }
    
    handleCollisions() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            for (let j = this.enemies.length - 1; j >= 0; j--) {
                if (this.checkCollision(this.bullets[i], this.enemies[j])) {
                    this.bullets.splice(i, 1);
                    this.enemies[j].health--;
                    
                    if (this.enemies[j].health <= 0) {
                        const enemy = this.enemies.splice(j, 1)[0];
                        const points = gameConfig.scoring.pointsPerEnemy[enemy.type] || 1;
                        this.score += points;
                        this.callbacks.setScore(this.score);
                        
                        this.sounds.hit.currentTime = 0;
                        this.sounds.hit.play().catch(() => {});
                        
                        if (['catapult', 'fireoil'].includes(enemy.type) || Math.random() < enemy.dropRate) {
                            this.spawnPowerup(enemy.x, enemy.y);
                        }
                    }
                    break;
                }
            }
        }
        
        if (this.witch.mode === 'heal') {
            const now = performance.now();
            if (now - this.witch.lastHealTime > gameConfig.witch.healInterval) {
                this.health = Math.min(100, this.health + gameConfig.health.healPerSecond / 10);
                this.callbacks.setHealth(this.health);
                this.witch.lastHealTime = now;
            }
        }
    }
    
    checkCollision(obj1, obj2) {
        // 两个对象都使用中心点坐标
        const obj1Left = obj1.x - obj1.width / 2;
        const obj1Right = obj1.x + obj1.width / 2;
        const obj1Top = obj1.y - obj1.height / 2;
        const obj1Bottom = obj1.y + obj1.height / 2;
        
        const obj2Left = obj2.x - obj2.width / 2;
        const obj2Right = obj2.x + obj2.width / 2;
        const obj2Top = obj2.y - obj2.height / 2;
        const obj2Bottom = obj2.y + obj2.height / 2;
        
        return !(obj1Right < obj2Left || obj1Left > obj2Right || obj1Bottom < obj2Top || obj1Top > obj2Bottom);
    }
    
    checkWitchCollision(obj) {
        // 女巫使用中心点坐标
        const witchLeft = this.witch.x - this.witch.width / 2;
        const witchRight = this.witch.x + this.witch.width / 2;
        const witchTop = this.witch.y - this.witch.height / 2;
        const witchBottom = this.witch.y + this.witch.height / 2;
        
        // 其他对象也使用中心点坐标
        const objLeft = obj.x - obj.width / 2;
        const objRight = obj.x + obj.width / 2;
        const objTop = obj.y - obj.height / 2;
        const objBottom = obj.y + obj.height / 2;
        
        return !(witchRight < objLeft || witchLeft > objRight || witchBottom < objTop || witchTop > objBottom);
    }
    
    drawWitch() {
        this.ctx.drawImage(this.witch.image, this.witch.x - this.witch.width / 2, this.witch.y - this.witch.height / 2, this.witch.width, this.witch.height);
        
        if (this.witch.mode === 'heal') {
            this.ctx.drawImage(this.blackCat.image, this.blackCat.x, this.blackCat.y - this.blackCat.height / 2, this.blackCat.width, this.blackCat.height);
        }
        
        if (this.witch.mode === 'attack') {
            this.ctx.fillStyle = 'rgba(243, 156, 18, 0.5)';
            for (let i = 0; i < 5; i++) {
                const angle = Math.random() * Math.PI * 2;
                const distance = 30 + Math.random() * 20;
                const x = this.witch.x + Math.cos(angle) * distance;
                const y = this.witch.y + Math.sin(angle) * distance;
                const size = 2 + Math.random() * 3;
                
                this.ctx.beginPath();
                this.ctx.arc(x, y, size, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
    }
    
    handleAchievements() {
        gameConfig.achievements.intervals.forEach((interval, index) => {
            if (Math.floor(this.gameTime) === interval) {
                const messageKey = `achievements.message${index}`;
                this.callbacks.showFloatingTextFn(this.callbacks.t(messageKey));
            }
        });
    }
    
    spawnPowerup(x, y) {
        let selectedPowerup = null;
        let random = Math.random();
        let cumulativeProbability = 0;
        
        for (const powerup of gameConfig.powerups.types) {
            cumulativeProbability += powerup.probability;
            if (random <= cumulativeProbability) {
                selectedPowerup = powerup;
                break;
            }
        }
        
        if (selectedPowerup) {
            this.powerups.push({
                x, y,
                type: selectedPowerup.type,
                name: selectedPowerup.name,
                icon: selectedPowerup.icon,
                color: selectedPowerup.color,
                width: gameConfig.powerups.width,
                height: gameConfig.powerups.height,
                speed: gameConfig.powerups.speed,
                effect: selectedPowerup.effect
            });
        }
    }
    
    collectPowerup(powerup) {
        const effect = powerup.effect;
        
        switch (powerup.type) {
            case 'health':
                this.health = Math.min(100, this.health + effect.health);
                this.callbacks.setHealth(this.health);
                this.sounds.heal.currentTime = 0;
                this.sounds.heal.play().catch(() => {});
                break;
            case 'attack':
                if (this.attackSpeedBoost > 1) {
                    const currentRemaining = Math.max(0, this.attackBoostEndTime - Date.now());
                    this.attackBoostEndTime = Date.now() + currentRemaining + effect.duration;
                } else {
                    this.attackSpeedBoost = effect.attackSpeedBoost;
                    this.attackBoostEndTime = Date.now() + effect.duration;
                }
                this.sounds.attackPotion.currentTime = 0;
                this.sounds.attackPotion.play().catch(() => {});
                break;
            case 'shield':
                this.isInvulnerable = true;
                this.shieldEndTime = Date.now() + 40000;
                this.sounds.shield.currentTime = 0;
                this.sounds.shield.play().catch(() => {});
                break;
            case 'bomb':
                this.enemies = [];
                this.score += effect.points;
                this.callbacks.setScore(this.score);
                this.sounds.bombPotion.currentTime = 0;
                this.sounds.bombPotion.play().catch(() => {});
                break;
        }
        
        this.updateActivePowerups();
        const powerupNameMap = {
            'health': this.callbacks.t('healthPotion'),
            'attack': this.callbacks.t('attackPotion'),
            'shield': this.callbacks.t('shieldPowerup'),
            'bomb': this.callbacks.t('bombPotion')
        };
        const powerupName = powerupNameMap[powerup.type] || powerup.name;
        // 替换{name}占位符或直接拼接
        const gotPowerupText = this.callbacks.t('gotPowerup');
        const notification = gotPowerupText.includes('{name}') 
            ? gotPowerupText.replace('{name}', powerupName)
            : `${gotPowerupText}${powerupName}${this.callbacks.t('gotPowerupSuffix') || ''}`;
        this.callbacks.showNotification(notification);
    }
    
    updateActivePowerups() {
        if (this.attackSpeedBoost > 1 && Date.now() > this.attackBoostEndTime) {
            this.attackSpeedBoost = 1;
            this.callbacks.showNotification(this.callbacks.t('attackBoostEnded'));
        }
        
        if (this.isInvulnerable && Date.now() > this.shieldEndTime) {
            this.isInvulnerable = false;
            this.callbacks.showNotification(this.callbacks.t('shieldEnded'));
        }
        
        const active = [];
        if (this.attackSpeedBoost > 1) {
            const remainingTime = Math.ceil((this.attackBoostEndTime - Date.now()) / 1000);
            active.push(`${this.callbacks.t('attackBoost')} (${remainingTime}s)`);
        }
        if (this.isInvulnerable) {
            const remainingTime = Math.ceil((this.shieldEndTime - Date.now()) / 1000);
            active.push(`${this.callbacks.t('shield')} (${remainingTime}s)`);
        }
        this.callbacks.setActivePowerups(active);
    }
    
    updateCatapultWarnings(timestamp) {
        for (const enemy of this.enemies) {
            if (enemy.type === 'catapult' || enemy.type === 'fireoil') {
                for (let i = enemy.warnings.length - 1; i >= 0; i--) {
                    const warning = enemy.warnings[i];
                    const elapsed = timestamp - warning.startTime;
                    const progress = Math.min(elapsed / warning.duration, 1);
                    
                    if (progress < 1) {
                        const warningRadius = enemy.type === 'catapult' ? 50 : 40;
                        const scale = 0.3 + (progress * 0.7);
                        const size = warningRadius * 2 * scale;
                        this.ctx.globalAlpha = 0.5 + (progress * 0.5);
                        this.ctx.drawImage(this.warningImage, warning.x - size / 2, warning.y - size / 2, size, size);
                        this.ctx.globalAlpha = 1;
                    } else {
                        if (enemy.type === 'catapult') {
                            this.triggerExplosion(warning.x, warning.y, warning.radius, gameConfig.health.catapultDamage);
                        } else if (enemy.type === 'fireoil') {
                            this.triggerFireOilExplosion(enemy, warning.x, warning.y, warning.radius);
                            if (warning.onExplode) warning.onExplode();
                        }
                        enemy.warnings.splice(i, 1);
                    }
                }
            }
        }
    }
    
    triggerExplosion(x, y, radius, damage) {
        this.explosions.push({
            x, y,
            radius,
            startTime: performance.now(),
            duration: 800,
            type: 'catapult'
        });
        
        const dx = this.witch.x - x;
        const dy = this.witch.y - y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < radius) {
            this.takeDamage(damage);
        }
    }
    
    updateExplosions(timestamp) {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            const explosion = this.explosions[i];
            const elapsed = timestamp - explosion.startTime;
            const progress = Math.min(elapsed / explosion.duration, 1);
            
            if (progress < 1) {
                const alpha = Math.max(0.3, 1 - progress * 0.7);
                const scale = 1 + progress * 0.5;
                const size = explosion.radius * 2 * scale;
                this.ctx.globalAlpha = alpha;
                if (explosion.type === 'catapult') {
                    this.ctx.drawImage(this.catapultExplosionImage, explosion.x - size / 2, explosion.y - size / 2, size, size);
                } else {
                    this.ctx.drawImage(this.fireoilExplosionImage, explosion.x - size / 2, explosion.y - size / 2, size, size);
                }
                this.ctx.globalAlpha = 1;
            } else {
                this.explosions.splice(i, 1);
            }
        }
    }
    
    triggerFireOilExplosion(enemy, x, y, radius) {
        this.explosions.push({
            x, y,
            radius,
            startTime: performance.now(),
            duration: 500,
            type: 'fireoil'
        });
        
        const dx = this.witch.x - x;
        const dy = this.witch.y - y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < radius) {
            this.takeDamage(enemy.explosionDamage);
        }
        
        this.fireAreas.push({
            x, y,
            radius: enemy.fireAreaRadius,
            startTime: performance.now(),
            duration: enemy.fireAreaDuration,
            damage: enemy.fireAreaDamage,
            damageInterval: enemy.fireAreaDamageInterval,
            lastDamageTime: 0
        });
    }
    
    updateFireAreas(timestamp) {
        for (let i = this.fireAreas.length - 1; i >= 0; i--) {
            const fireArea = this.fireAreas[i];
            const elapsed = timestamp - fireArea.startTime;
            const progress = Math.min(elapsed / fireArea.duration, 1);
            
            if (progress < 1) {
                const alpha = 1 - (progress * 0.5);
                this.ctx.globalAlpha = alpha;
                this.ctx.drawImage(this.fireAreaImage, fireArea.x - fireArea.radius, fireArea.y - fireArea.radius, fireArea.radius * 2, fireArea.radius * 2);
                this.ctx.globalAlpha = 1;
                
                const dx = this.witch.x - fireArea.x;
                const dy = this.witch.y - fireArea.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < fireArea.radius) {
                    if (timestamp - fireArea.lastDamageTime > fireArea.damageInterval) {
                        this.takeDamage(fireArea.damage);
                        fireArea.lastDamageTime = timestamp;
                    }
                }
            } else {
                this.fireAreas.splice(i, 1);
            }
        }
    }
    
    takeDamage(amount = gameConfig.health.damagePerHit) {
        if (!this.isInvulnerable) {
            this.health -= amount;
            this.callbacks.setHealth(this.health);
            
            if (this.health <= 0) {
                this.gameOver();
            }
        } else {
            this.callbacks.showNotification(this.callbacks.t('shieldBlocked'));
            this.isInvulnerable = false;
            this.shieldEndTime = 0;
            this.updateActivePowerups();
        }
    }
    
    gameOver() {
        // 清除storyTimeout，防止计时器继续运行
        if (this.storyTimeout) {
            clearTimeout(this.storyTimeout);
            this.storyTimeout = null;
        }
        
        this.gameState = 'gameOver';
        this.callbacks.setFinalScore(this.score);
        this.callbacks.setFinalTime(Math.floor(this.gameTime));
        
        if (this.choseVengeance) {
            this.callbacks.setEndingType('vengeance');
        }
        
        this.callbacks.setGameState('gameOver');
    }
    
    continueEndlessMode() {
        this.choseVengeance = true;
        this.level = 10;
        this.gameTime = 0;
        
        this.callbacks.showFloatingTextFn(this.callbacks.t('vengeanceMode'));
        
        this.enemies = [];
        this.arrows = [];
        this.gunnerBullets = [];
        this.fireAreas = [];
        
        this.gameState = 'playing';
        this.storyTriggered = true;
        
        this.callbacks.setHealth(this.health);
        this.callbacks.setScore(this.score);
        this.callbacks.setTime(this.gameTime);
        
        this.lastTime = performance.now();
        requestAnimationFrame(this.gameLoop.bind(this));
    }
}