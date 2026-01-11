// 游戏翻译配置
export const translations = {
    zh: {
        // 菜单界面
        title: '女巫的战斗',
        subtitle: '抵御夜晚的入侵者！',
        story: {
            p1: '你原本住在森林深处，和你的猫一起过着安静的日子。',
            p2: '人们常常害怕他们无法理解的东西，国王更是如此。',
            p3: '当宫廷里流传起"女巫会给王国带来厄运"的谣言时，',
            p4: '恐惧迅速变成了命令。',
            p5: '"烧尽树林，捉拿那名女巫。"',
            p6: '铁甲踏入森林的那一刻，你的生活就再也回不去了。',
            p7: '为了活下去，你带着猫飞上夜空，一边逃亡，一边抵抗。'
        },
        
        // 按钮
        startGame: '开始游戏',
        howToPlay: '玩法介绍',
        close: '关闭',
        exitGame: '退出游戏',
        playAgain: '再玩一次',
        playAgainVengeance: '再来一次',
        continue: '继续',
        
        // 音乐控制
        playMusic: '🎵 播放音乐',
        stopMusic: '🔇 关闭音乐',
        
        // 封面
        clickToStart: '点击任意处开始游戏',
        
        // 玩法介绍
        howToPlayTitle: '玩法介绍',
        viewCharacterDex: '查看角色图鉴',
        controls: {
            move: '移动:',
            moveKeys: 'W/A/S/D 或 方向键',
            switchMode: '切换模式:',
            switchModeKey: 'X键 - 在攻击和治疗模式间切换',
            attackMode: '攻击模式:',
            attackModeDesc: '自动发射魔法弹',
            healMode: '治疗模式:',
            healModeDesc: '黑猫出现，持续恢复生命'
        },
        powerups: {
            title: '道具说明',
            health: '♥ 治疗药水 - 恢复100点生命',
            attack: '✨ 攻击药水 - 攻击速度提升3倍，持续8秒',
            shield: '🛡️ 护盾 - 抵挡一次伤害',
            bomb: '💣 爆炸药水 - 清除所有敌人'
        },
        
        // 角色图鉴
        characterDex: '角色图鉴',
        closeDex: '关闭图鉴',
        backToDex: '返回图鉴',
        
        // 角色类型
        enemy: '敌人',
        player: '玩家',
        companion: '伙伴',
        enemyUnit: '敌人单位',
        playerCharacter: '玩家角色',
        gameCompanion: '游戏伙伴',
        
        // 角色属性
        health: '生命值',
        speed: '速度',
        attack: '攻击',
        score: '得分',
        role: '提示者',
        special: '成就通知',
        
        // 角色故事
        characterStory: '角色故事',
        characterStats: '角色属性',
        
        // 游戏内UI
        score: '得分',
        time: '时间',
        seconds: '秒',
        switchModeHint: '切换模式:',
        switchModeKeyHint: 'X',
        
        // 游戏结束
        gameOver: '游戏结束',
        finalScore: '最终得分',
        survivalTime: '生存时间',
        
        // 游戏内通知
        gotPowerup: '获得了{name}！',
        gotPowerupSuffix: '',
        attackBoostEnded: '攻击提升效果已结束！',
        shieldEnded: '护盾效果已结束！',
        shieldBlocked: '护盾抵挡了伤害！',
        attackBoost: '攻击提升',
        shield: '护盾',
        levelUp: '等级提升！当前等级:',
        vengeanceMode: '血债血偿！进入无尽追猎模式！',
        
        // 成就消息
        achievements: {
            message0: '夜幕更深了……',
            message1: '骑士在集结……',
            message2: '黑猫轻声警告你要小心……',
            message3: '风越来越大了……',
            message4: '星星开始隐匿……',
            message5: '敌人更加凶猛……',
            message6: '你的魔法在增强……',
            message7: '黑夜即将过去……',
            message8: '黎明就在眼前……',
            message9: '你是真正的女巫英雄！'
        },
        
        // 道具名称
        healthPotion: '治疗药水',
        attackPotion: '攻击药水',
        shieldPowerup: '护盾',
        bombPotion: '爆炸药水',
        
        // 结局
        endings: {
            mercy: {
                title: '你是真正的女巫英雄！',
                content: '你对王国的骑士们下了诅咒，他们永远不得再次靠近森林，同时每年你必须给你奉上金银财宝。渐渐地，城市里流传起关于仙女的传闻，疲惫的母亲在顶针旁发现一枚金币，穷学生的书桌旁扫出一叠金箔，沿街叫卖的小女孩突然从口袋里摸出珍珠。有人声称他亲眼见到被荆棘刺穿胸膛的夜莺带着一枚红宝石飞向了天空，他信誓旦旦地声称即使国王权杖上的红宝石也没有夜莺身上的美丽。没有人知道这些奇妙的事从何而来。只是偶尔，人们会看见一只黑猫在屋檐上停留， 或者一位骑着扫帚的女人掠过夜空。当然，你只是安静地住在森林深处，和和你的猫一起过着安静的日子—— 那些传闻，又与你有什么关系呢？',
                buttonText: '结束游戏',
                pages: [
                    '你对王国的骑士们下了诅咒，他们永远不得再次靠近森林，同时每年你必须给你奉上金银财宝。',
                    '渐渐地，城市里流传起关于仙女的传闻，疲惫的母亲在顶针旁发现一枚金币，穷学生的书桌旁扫出一叠金箔，沿街叫卖的小女孩突然从口袋里摸出珍珠。',
                    '有人声称他亲眼见到被荆棘刺穿胸膛的夜莺带着一枚红宝石飞向了天空，他信誓旦旦地声称即使国王权杖上的红宝石也没有夜莺身上的美丽。没有人知道这些奇妙的事从何而来。',
                    '只是偶尔，人们会看见一只黑猫在屋檐上停留， 或者一位骑着扫帚的女人掠过夜空。当然，你只是安静地住在森林深处，和和你的猫一起过着安静的日子—— 那些传闻，又与你有什么关系呢？'
                ]
            },
            vengeance: {
                title: '血债血偿！',
                content: '自从女巫在月下刻下那道无形的魔法阵，从那之后，没有人能真正离开。他们奔跑、躲藏、追逐着什么，但谁也不记得最初在寻找什么。他们一次次倒下，又一次次醒来。继续奔跑，继续死去，继续复活。直到某一天，他们连"自己曾经是谁"都无法想起。',
                buttonText: '再来一次'
            }
        },
        
        // 故事选择
        storyTitle: '黎明到来',
        storyText: '随着黎明逐渐到来，你的魔力不仅没有衰减，反而更加强盛，最终以飞跃千军万马，来到骑士团长身前并将他束缚在魔法阵中，骑士团长向你求饶：',
        storyQuote: '"求求您！饶我一命吧！我并不想杀你，只是被迫按国王的命令行事！"',
        mercyChoice: '饶他一命',
        mercyDesc: '结束游戏',
        vengeanceChoice: '血债血偿',
        vengeanceDesc: '进入无尽模式',
        
        // 角色数据
        characters: {
            witch: {
                name: '女巫',
                description: '勇敢的女巫，能够在攻击和治疗模式之间切换。',
                stats: {
                    health: '100点',
                    speed: '中等',
                    attack: '魔法弹',
                    special: '模式切换'
                },
                story: '生活在幽暗森林中的年轻女巫，掌握着古老的魔法。她与一只神秘的黑猫为伴，在月光下守护着这片被人类遗忘的土地。当王国的骑士们带着恐惧和偏见闯入她的领地时，她必须运用自己的智慧和魔法来保护家园。'
            },
            knight: {
                name: '骑士',
                description: '普通的骑士，移动速度较快，生命值较低。',
                stats: {
                    health: '1点',
                    speed: '快',
                    attack: '近战',
                    score: '1分'
                },
                story: '没人知道他为什么总是第一个冲锋，或许是因为他真的很勇敢；也可能是因为他的马比他更聪明。\n他的最大烦恼是：\n马比他更受欢迎。\n\n王国最底层的骑士，大多是被强制征召的农民。他们对森林中的女巫充满恐惧，但在领主的鞭策下不得不前进。这些可怜的人并不知道自己正在对抗的究竟是什么。'
            },
            archer: {
                name: '弓箭手',
                description: '远程攻击单位，能够发射箭矢攻击女巫。',
                stats: {
                    health: '1点',
                    speed: '中等',
                    attack: '箭矢 (5点伤害)',
                    score: '2分'
                },
                story: '她的箭法从来不是因为天赋，而是小时候太喜欢往邻居的屋顶射树果子，久而久之，就练成了不可思议的准头。同伴们都很佩服她的技巧——尤其擅长射中教官靴子上唯一那块干净的位置。现在，这位来自北方森林的精灵射手被王国高价雇佣。她有着敏锐的观察力和精准的箭术，但内心深处对同为自然守护者的女巫有着复杂的情感。'
            },
            heavy: {
                name: '重装步兵',
                description: '重装甲单位，生命值高，移动速度慢。',
                stats: {
                    health: '5点',
                    speed: '慢',
                    attack: '近战',
                    score: '3分'
                },
                story: '他是全军里最不适合玩捉迷藏的人。因为不管他躲在哪里，巨盾都会先暴露位置。同伴说他有两个速度——慢走，以及，原地思考人生。但无论如何，他从没掉过队，\n因为队伍都会自动围着他形成一个缓冲区。\n\n王国最精锐的重装步兵，身上的铠甲由矮人工匠打造，能够抵御大部分魔法攻击。他们是国王的忠实走狗，坚信自己是在执行正义的使命。'
            },
            gunner: {
                name: '火枪手',
                description: '高级远程单位，能够发射多枚子弹。',
                stats: {
                    health: '3点',
                    speed: '中等',
                    attack: '子弹 (8点伤害)',
                    score: '4分'
                },
                story: '他每次上阵前都要拍三下火枪，说那是为了增进感情。\n据说他还偷偷给火枪取了名字，\n但没人记得那个名字是什么——\n因为每次他介绍的时候，火枪都会在关键时刻发出一声可疑的咔哒。\n\n来自南方殖民地的火枪手，掌握着最新的火药技术。他们对魔法充满好奇，希望能够研究女巫的魔法并将其与火药技术结合。'
            },
            fireoil: {
                name: '火油兵',
                description: '特殊单位，投掷火油瓶造成持续伤害。',
                stats: {
                    health: '3点',
                    speed: '中等',
                    attack: '爆炸（8点伤害）火油区 (每1秒1点伤害)',
                    score: '5分'
                },
                story: '火油兵在营地很受欢迎，因为他做的烤蘑菇味道比厨师还好。但是行军时，他总是被安排在队伍的最后，因为大家都怕离他的火油瓶太近。\n每次吃午饭时，别人都以为他带着火油瓶坐下来是在准备点火，\n于是整个长桌会在三秒内瞬间清空。\n\n曾经是炼金术士的学徒，因实验事故被毁容。现在他将自己的知识用于制造毁灭性的火油武器，对一切美好的事物都充满仇恨。'
            },
            catapult: {
                name: '投石车',
                description: '终极单位，发射多枚爆炸物，造成大范围伤害。',
                stats: {
                    health: '10点',
                    speed: '很慢',
                    attack: '爆炸 (15点伤害)',
                    score: '7分'
                },
                story: '投石车是全军里唯一一个从出生开始就拒绝移动的单位。没人愿意和它分到同一营帐，因为它占地太大、脾气又不好，睡觉时稍微踢到它的一条腿，它就会啪地甩出去一块石头，让整个营地凌晨三点突然进入紧急集合。\n\n王国花费三年时间打造的终极战争机器，由最优秀的工程师设计。它不仅仅是武器，更是国王对魔法世界宣战的象征。这台机械巨兽每一次发射都代表着王国对森林的无情践踏。'
            },
            blackCat: {
                name: '黑猫',
                description: '女巫的忠实伙伴，会在游戏中给予提示。',
                stats: {
                    type: '伙伴',
                    role: '提示者',
                    special: '成就通知'
                },
                story: '黑猫坚信自己是队伍里最重要的人。\n但只要女巫不在视线范围内三秒钟，\n她就会立刻慌得像掉进水里的毛线团。\n她会躲在女巫的帽子后面偷听敌人的八卦，\n然后在晚上若无其事地对着空气发出哦~的点评。'
            }
        }
    },
    
    en: {
        // 菜单界面
        title: "The Witch's Battle",
        subtitle: 'Resist the Invaders of the Night!',
        story: {
            p1: 'You originally lived deep in the forest, living quiet days with your cat.',
            p2: 'People often feared things they couldn\'t understand, and the king was even more so.',
            p3: 'When rumors spread in the court that "witches would bring misfortune to the kingdom,"',
            p4: 'fear quickly turned into a command.',
            p5: '"Burn down the forest, capture that witch."',
            p6: 'The moment the iron armor stepped into the forest, your life could never go back.',
            p7: 'To survive, you took your cat and flew into the night sky, fleeing and resisting.'
        },
        
        // 按钮
        startGame: 'Start Game',
        howToPlay: 'How to Play',
        close: 'Close',
        exitGame: 'Exit Game',
        playAgain: 'Play Again',
        playAgainVengeance: 'Try Again',
        continue: 'Continue',
        
        // 音乐控制
        playMusic: '🎵 Play Music',
        stopMusic: '🔇 Stop Music',
        
        // 封面
        clickToStart: 'Click anywhere to start',
        
        // 玩法介绍
        howToPlayTitle: 'How to Play',
        viewCharacterDex: 'View Character Dex',
        controls: {
            move: 'Movement:',
            moveKeys: 'W/A/S/D or Arrow Keys',
            switchMode: 'Switch Mode:',
            switchModeKey: 'X key - Switch between Attack and Heal modes',
            attackMode: 'Attack Mode:',
            attackModeDesc: 'Automatically fires magic bullets',
            healMode: 'Heal Mode:',
            healModeDesc: 'Black cat appears, continuously restores health'
        },
        powerups: {
            title: 'Power-ups',
            health: '♥ Health Potion - Restores 100 HP',
            attack: '✨ Attack Potion - 3x attack speed for 8 seconds',
            shield: '🛡️ Shield - Blocks one hit',
            bomb: '💣 Explosion Potion - Clears all enemies'
        },
        
        // 角色图鉴
        characterDex: 'Character Dex',
        closeDex: 'Close Dex',
        backToDex: 'Back to Dex',
        
        // 角色类型
        enemy: 'Enemy',
        player: 'Player',
        companion: 'Companion',
        enemyUnit: 'Enemy Unit',
        playerCharacter: 'Player Character',
        gameCompanion: 'Game Companion',
        
        // 角色属性
        health: 'Health',
        speed: 'Speed',
        attack: 'Attack',
        score: 'Score',
        role: 'Advisor',
        special: 'Achievement Notifications',
        
        // 角色故事
        characterStory: 'Character Story',
        characterStats: 'Character Stats',
        
        // 游戏内UI
        score: 'Score',
        time: 'Time',
        seconds: 's',
        switchModeHint: 'Switch Mode:',
        switchModeKeyHint: 'X',
        
        // 游戏结束
        gameOver: 'Game Over',
        finalScore: 'Final Score',
        survivalTime: 'Survival Time',
        
        // 结局
        endings: {
            mercy: {
                title: 'You are a true witch hero!',
                content: 'You cast a curse upon the kingdom\'s knights — they shall never again set foot near the forest, and each year they must offer you tribute in gold and jewels. In time, strange rumors begin to drift through the city: a weary mother finds a gold coin beside her thimble; a poor student sweeps a stack of gold leaf from beneath his desk; a young street vendor reaches into her pocket and pulls out a pearl.\n\nSome claim they once saw a nightingale, its chest pierced by thorns, soaring into the sky with a ruby in its beak. One man swears the gem was more beautiful than the one in the king\'s own scepter.\n\nNo one knows where these wonders come from. Only sometimes, people glimpse a black cat perched on a rooftop, or a woman on a broom gliding across the night sky.\n\nAs for you, you simply live quietly in the depths of the forest with your cat. What could any of those stories possibly have to do with you?',
                buttonText: 'End Game',
                pages: [
                    'You cast a curse upon the kingdom\'s knights — they shall never again set foot near the forest, and each year they must offer you tribute in gold and jewels.',
                    'In time, strange rumors begin to drift through the city: a weary mother finds a gold coin beside her thimble; a poor student sweeps a stack of gold leaf from beneath his desk; a young street vendor reaches into her pocket and pulls out a pearl.',
                    'Some claim they once saw a nightingale, its chest pierced by thorns, soaring into the sky with a ruby in its beak. One man swears the gem was more beautiful than the one in the king\'s own scepter.\n\nNo one knows where these wonders come from.',
                    'Only sometimes, people glimpse a black cat perched on a rooftop, or a woman on a broom gliding across the night sky.\n\nAs for you, you simply live quietly in the depths of the forest with your cat. What could any of those stories possibly have to do with you?'
                ]
            },
            vengeance: {
                title: 'Blood for Blood!',
                content: 'Ever since the witch inscribed that unseen circle beneath the moon, no soul has truly departed this place.\n\nThey run— in frantic arcs through the trembling dark— they hide, they hunt, they flee from shapes they no longer recognize. Yet none remember what first set their hearts in motion.\n\nThey collapse; the forest swallows them whole. And still they rise again, drawn back by some silent command that coils through their bones.\n\n\n\nOver and over, until the very notion of self dissolves—\n\nUntil one day, not a single one of them can recall who they used to be.',
                buttonText: 'Try Again'
            }
        },
        
        // 故事选择
        storyTitle: 'Dawn Arrives',
        storyText: 'As dawn gradually arrives, your magic not only didn\'t weaken but grew even stronger. You finally leaped over thousands of troops and came before the knight commander, binding him in a magic circle. The knight commander begs for mercy:',
        storyQuote: '"Please! Spare my life! I didn\'t want to kill you, I was just forced to follow the king\'s orders!"',
        mercyChoice: 'Show Mercy',
        mercyDesc: 'End Game',
        vengeanceChoice: 'Blood for Blood',
        vengeanceDesc: 'Endless Mode',
        
        // 游戏内通知
        gotPowerup: 'Got ',
        gotPowerupSuffix: '!',
        attackBoostEnded: 'Attack boost effect ended!',
        shieldEnded: 'Shield effect ended!',
        shieldBlocked: 'Shield blocked the damage!',
        attackBoost: 'Attack Boost',
        shield: 'Shield',
        levelUp: 'Level Up! Current Level:',
        vengeanceMode: 'Blood for Blood! Entering Endless Hunt Mode!',
        
        // 成就消息
        achievements: {
            message0: 'The night grows deeper...',
            message1: 'The knights are gathering...',
            message2: 'The black cat whispers a warning to be careful...',
            message3: 'The wind grows stronger...',
            message4: 'The stars begin to hide...',
            message5: 'The enemies grow fiercer...',
            message6: 'Your magic is growing stronger...',
            message7: 'The night is about to pass...',
            message8: 'Dawn is near...',
            message9: 'You are a true witch hero!'
        },
        
        // 道具名称
        healthPotion: 'Health Potion',
        attackPotion: 'Attack Potion',
        shieldPowerup: 'Shield',
        bombPotion: 'Explosion Potion',
        
        // 角色数据
        characters: {
            witch: {
                name: 'Witch',
                description: 'Brave witch who can switch between attack and heal modes.',
                stats: {
                    health: '100 HP',
                    speed: 'Medium',
                    attack: 'Magic Bullet',
                    special: 'Mode Switch'
                },
                story: 'She can command ancient magic capable of reshaping the forest… yet she mostly uses it to automate the pettiest tasks imaginable — stirring her tea, folding laundry, and nudging her cat off the table when she refuses to move — as if the entire world is a personal automation project. She rarely leaves the house, and whenever she visits the nearby town, she pays and walks off without waiting for change — a habit everyone knows so well that merchants quietly add two or three percent extra to her purchases.\n\nShe is a young witch living deep within the shadowed forest, wielding ancient magic passed down through forgotten ages. With a mysterious black cat at her side, she guards this land abandoned by humankind, keeping silent watch under the moonlight. But when the kingdom\'s knights invade her territory, driven by fear and prejudice, she must rely on her wisdom and her magic to protect the home she loves.'
            },
            knight: {
                name: 'Knight',
                description: 'Common knight, fast movement speed, low health.',
                stats: {
                    health: '1 HP',
                    speed: 'Fast',
                    attack: 'Melee',
                    score: '1 Point'
                },
                story: 'No one really knows why he\'s always the first to charge. Maybe he\'s brave… or maybe his horse is just smarter than he is. His biggest problem? His horse is way more popular than he\'ll ever be — and yes, he\'s painfully aware of that.\n\nMost low-ranking knights in the kingdom are merely peasants forced into service. They fear the witch said to live in the forest, yet under the lord\'s whip they have no choice but to advance. These poor souls have no idea what they are actually fighting against.'
            },
            archer: {
                name: 'Archer',
                description: 'Ranged attack unit that can shoot arrows at the witch.',
                stats: {
                    health: '1 HP',
                    speed: 'Medium',
                    attack: 'Arrow (5 damage)',
                    score: '2 Points'
                },
                story: 'She didn\'t become a good archer through talent — she just spent her childhood firing nuts onto her neighbors\' rooftops. After a few thousand shots, she accidentally ended up with perfect aim. Her teammates admire her skills, especially the way she can hit the only clean spot on the instructor\'s boots. Every. Single. Time.\n\nNow, this elf archer from the northern forests has been hired by the kingdom at a handsome price. She has sharp eyes and impeccable marksmanship, yet deep down, she holds complicated feelings toward the witch — another guardian of the natural world.'
            },
            heavy: {
                name: 'Heavy Infantry',
                description: 'Heavy armor unit with high health and slow movement speed.',
                stats: {
                    health: '5 HP',
                    speed: 'Slow',
                    attack: 'Melee',
                    score: '3 Points'
                },
                story: 'He is a legendary failure at hide-and-seek. He once tried hiding behind his own shield. The shield still gave him away. His comrades swear he has exactly two speeds: slow… and the kind of stillness that suggests he\'s reconsidering every choice that led him to this moment. He never falls behind, though. The squad just subconsciously forms a protective circle around him like he\'s a moving obstacle they all agreed to avoid.\n\nAs one of the kingdom\'s elite heavy infantry, his armor is crafted by dwarven smiths and can withstand most magical attacks. They are the king\'s loyal hounds, convinced that they are carrying out a righteous mission.'
            },
            gunner: {
                name: 'Gunner',
                description: 'Advanced ranged unit that can fire multiple bullets.',
                stats: {
                    health: '3 HP',
                    speed: 'Medium',
                    attack: 'Bullet (8 damage)',
                    score: '4 Points'
                },
                story: 'He pats his musket three times before every battle. He swears it makes the musket trust him more. He even gave it a secret name, but no one has ever heard it — the musket always fires a suspicious click at the exact moment he starts to say it, like it\'s embarrassed for him.\n\nA musketeer from the southern colonies, he is trained in the latest gunpowder technology. He is deeply curious about magic and hopes to study the witch\'s powers, dreaming of one day combining sorcery with the weapons he carries.'
            },
            fireoil: {
                name: 'Fire Oil Soldier',
                description: 'Special unit that throws fire oil bottles causing continuous damage.',
                stats: {
                    health: '3 HP',
                    speed: 'Medium',
                    attack: 'Explosion (8 damage) Fire Area (1 damage per second)',
                    score: '5 Points'
                },
                story: 'He\'s strangely popular in camp, mostly because his roasted mushrooms taste better than the chef\'s. But during marches, he\'s always placed at the very back of the column — everyone agrees that being near his oil flask is a terrible life choice. Whenever he sits down for lunch, people assume he\'s about to ignite something, and the entire table clears out within three seconds.\n\nOnce an apprentice alchemist, he was disfigured in an experiment gone wrong. Now he uses his knowledge to create devastating fire-oil weapons, harboring a deep hatred for anything beautiful.'
            },
            catapult: {
                name: 'Catapult',
                description: 'Ultimate unit that launches multiple explosives, causing wide area damage.',
                stats: {
                    health: '10 HP',
                    speed: 'Very Slow',
                    attack: 'Explosion (15 damage)',
                    score: '7 Points'
                },
                story: 'It\'s the only unit in the army that has refused to move since the day it was built. In fact, it treats staying put like a personal philosophy. No one dares share a tent with it — it hogs the entire floor and has the emotional stability of a kicked beehive. If someone bumps one of its legs at night, it immediately catapults a stone across camp, throwing everyone into a surprised 3 a.m. roll call.\n\nForged over three years by the kingdom\'s finest engineers, this siege engine is more than a weapon — it is the king\'s declaration of war against the magical world. Each stone it hurls is a brutal reminder of the kingdom\'s relentless assault on the forest.'
            },
            blackCat: {
                name: 'Black Cat',
                description: 'The witch\'s faithful companion, provides hints during the game.',
                stats: {
                    type: 'Companion',
                    role: 'Advisor',
                    special: 'Achievement Notifications'
                },
                story: 'She is absolutely certain she\'s the most important member of the team — truly the star of the show. Until the witch leaves her sight for three seconds. Then she melts into panic like a ball of yarn hurled into a river. She hides behind the witch\'s hat to eavesdrop on enemy gossip, and later delivers a dramatic nighttime "oh~" review to absolutely no one.'
            }
        }
    }
};

