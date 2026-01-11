import React, { createContext, useState, useContext, useEffect } from 'react';
// Electron环境下不需要Base44 API，移除相关导入
// import { base44 } from '@/api/base44Client';
// import { appParams } from '@/lib/app-params';
// import { createAxiosClient } from '@base44/sdk/dist/utils/axios-client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);
  const [isLoadingPublicSettings, setIsLoadingPublicSettings] = useState(true);
  const [authError, setAuthError] = useState(null);
  const [appPublicSettings, setAppPublicSettings] = useState(null); // Contains only { id, public_settings }

  useEffect(() => {
    checkAppState();
  }, []);

  const checkAppState = async () => {
    // 检测是否在Electron环境中
    const isElectron = typeof window !== 'undefined' && (
      window.process?.type === 'renderer' || 
      window.electron || 
      window.require ||
      navigator.userAgent.includes('Electron') ||
      window.location.protocol === 'file:'
    );
    
    // Electron环境下完全跳过Base44 API检查
    if (isElectron) {
      console.log('Electron环境 detected，跳过所有Base44 API调用');
      setIsLoadingPublicSettings(false);
      setIsLoadingAuth(false);
      setIsAuthenticated(false); // Electron环境下不需要认证
      return;
    }
    
    // Web环境下的原有逻辑（保留以防万一）
    try {
      setIsLoadingPublicSettings(true);
      setAuthError(null);
      
      // 如果不在Electron环境，尝试使用Base44 API（但通常不会执行到这里）
      // 为了安全，直接设置为完成状态
      setIsLoadingPublicSettings(false);
      setIsLoadingAuth(false);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Unexpected error:', error);
      setIsLoadingPublicSettings(false);
      setIsLoadingAuth(false);
    }
  };

  const checkUserAuth = async () => {
    // Electron环境下不需要用户认证
    setIsLoadingAuth(false);
    setIsAuthenticated(false);
  };

  const logout = (shouldRedirect = true) => {
    // Electron环境下只需要清除本地状态
    setUser(null);
    setIsAuthenticated(false);
  };

  const navigateToLogin = () => {
    // Electron环境下不需要登录，什么都不做
    console.log('Electron环境下不需要登录');
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      isLoadingAuth,
      isLoadingPublicSettings,
      authError,
      appPublicSettings,
      logout,
      navigateToLogin,
      checkAppState
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
