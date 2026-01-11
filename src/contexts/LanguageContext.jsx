import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../config/translations';

const LanguageContext = createContext();

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export const LanguageProvider = ({ children }) => {
    // 从 localStorage 读取语言设置，如果没有则默认中文
    const getInitialLanguage = () => {
        try {
            const saved = localStorage.getItem('gameLanguage');
            return saved === 'en' ? 'en' : 'zh';
        } catch (error) {
            return 'zh'; // 默认中文
        }
    };

    const [language, setLanguageState] = useState(getInitialLanguage);

    // 切换语言并保存到 localStorage
    const setLanguage = (lang) => {
        if (lang === 'zh' || lang === 'en') {
            setLanguageState(lang);
            try {
                localStorage.setItem('gameLanguage', lang);
            } catch (error) {
                console.warn('Failed to save language preference:', error);
            }
        }
    };

    // 翻译函数
    const t = (key) => {
        const keys = key.split('.');
        let value = translations[language];
        
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                // 如果找不到翻译，返回 key 或尝试使用中文
                console.warn(`Translation missing for key: ${key} in language: ${language}`);
                const zhValue = getNestedValue(translations.zh, keys);
                return zhValue || key;
            }
        }
        
        return value || key;
    };

    // 辅助函数：获取嵌套对象的值
    const getNestedValue = (obj, keys) => {
        let value = obj;
        for (const k of keys) {
            if (value && typeof value === 'object' && k in value) {
                value = value[k];
            } else {
                return null;
            }
        }
        return value;
    };

    const value = {
        language,
        setLanguage,
        t
    };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

