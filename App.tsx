import React, { useState, useEffect } from 'react';
import LevelSelect from './components/LevelSelect';
import GameEngine from './components/GameEngine';
import ProfileSetup from './components/ProfileSetup';
import TeacherPortal from './components/TeacherPortal';
import { GameState, LevelData, PlayerProfile } from './types';
import { LEVELS } from './constants';

function App() {
  const [appState, setAppState] = useState<GameState>(GameState.PROFILE_SETUP);
  const [currentLevel, setCurrentLevel] = useState<LevelData | null>(null);
  const [playerProfile, setPlayerProfile] = useState<PlayerProfile | null>(null);
  const [unlockedLevel, setUnlockedLevel] = useState<number>(1);

  // Load saved data on mount
  useEffect(() => {
    const savedLevel = localStorage.getItem('mathquest_unlocked');
    if (savedLevel) {
      setUnlockedLevel(parseInt(savedLevel, 10));
    }

    const savedProfile = localStorage.getItem('mathquest_profile');
    if (savedProfile) {
      try {
        const parsedProfile = JSON.parse(savedProfile);
        setPlayerProfile(parsedProfile);
        setAppState(GameState.MENU);
      } catch (e) {
        setAppState(GameState.PROFILE_SETUP);
      }
    } else {
      setAppState(GameState.PROFILE_SETUP);
    }
  }, []);

  const handleSaveProfile = (profile: PlayerProfile) => {
    setPlayerProfile(profile);
    localStorage.setItem('mathquest_profile', JSON.stringify(profile));
    setAppState(GameState.MENU);
  };

  const handleSelectLevel = (level: LevelData) => {
    setCurrentLevel(level);
    setAppState(GameState.PLAYING);
  };

  const handleLevelComplete = () => {
    if (currentLevel) {
      const nextLevelId = currentLevel.id + 1;
      // If there's a next level, unlock it
      if (nextLevelId <= LEVELS.length && nextLevelId > unlockedLevel) {
        setUnlockedLevel(nextLevelId);
        localStorage.setItem('mathquest_unlocked', nextLevelId.toString());
      }
      
      // Auto transition to next level or menu if finished all
      const nextLevel = LEVELS.find(l => l.id === nextLevelId);
      if (nextLevel) {
        setCurrentLevel(nextLevel);
        setAppState(GameState.PLAYING);
      } else {
        setAppState(GameState.MENU);
      }
    }
  };

  const handleBackToMenu = () => {
    setAppState(GameState.MENU);
    setCurrentLevel(null);
  };

  const handleEditProfile = () => {
    setAppState(GameState.PROFILE_SETUP);
  };

  const handleTeacherLoginClick = () => {
    setAppState(GameState.TEACHER_LOGIN);
  };

  return (
    <div className="w-full h-full font-sans antialiased bg-indigo-900">
      {appState === GameState.PROFILE_SETUP && (
        <ProfileSetup 
          initialProfile={playerProfile} 
          onSave={handleSaveProfile} 
          onTeacherLogin={handleTeacherLoginClick}
        />
      )}

      {appState === GameState.MENU && playerProfile && (
        <LevelSelect 
          unlockedLevel={unlockedLevel} 
          onSelectLevel={handleSelectLevel}
          profile={playerProfile}
          onEditProfile={handleEditProfile}
          onTeacherLogin={handleTeacherLoginClick}
        />
      )}
      
      {(appState === GameState.PLAYING || appState === GameState.QUESTION || appState === GameState.LEVEL_COMPLETE || appState === GameState.GAME_OVER) && currentLevel && playerProfile && (
        <GameEngine 
          level={currentLevel}
          profile={playerProfile}
          onLevelComplete={handleLevelComplete}
          onBackToMenu={handleBackToMenu}
        />
      )}

      {(appState === GameState.TEACHER_LOGIN || appState === GameState.TEACHER_DASHBOARD) && (
        <TeacherPortal 
          onBack={() => {
            if (playerProfile) {
              setAppState(GameState.MENU);
            } else {
              setAppState(GameState.PROFILE_SETUP);
            }
          }} 
        />
      )}
    </div>
  );
}

export default App;
