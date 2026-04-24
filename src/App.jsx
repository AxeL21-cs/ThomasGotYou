import { useState } from 'react';
import PhoneFrame from './components/PhoneFrame';
import BottomNavigation from './components/BottomNavigation';
// Placeholders for screens
import HomeScreen from './screens/HomeScreen';
import TutorialScreen from './screens/TutorialScreen';
import MealsLogScreen from './screens/MealsLogScreen';
import ScanScreen from './screens/ScanScreen';
import ScanResultScreen from './screens/ScanResultScreen';
import NearbyMapScreen from './screens/NearbyMapScreen';
import RestaurantRecommendationScreen from './screens/RestaurantRecommendationScreen';
import ProfileScreen from './screens/ProfileScreen';

function App() {
  const [currentTab, setCurrentTab] = useState('tutorial'); // start at tutorial

  const renderScreen = () => {
    switch (currentTab) {
      case 'home': return <HomeScreen onNavigate={setCurrentTab} />;
      case 'meals': return <MealsLogScreen onNavigate={setCurrentTab} />;
      case 'scan': return <ScanScreen onNavigate={setCurrentTab} />;
      case 'scanResult': return <ScanResultScreen onNavigate={setCurrentTab} />;
      case 'nearby': return <NearbyMapScreen onNavigate={setCurrentTab} />;
      case 'restaurantDetail': return <RestaurantRecommendationScreen onNavigate={setCurrentTab} />;
      case 'more': return <ProfileScreen onNavigate={setCurrentTab} />;
      case 'tutorial': return <TutorialScreen onComplete={() => setCurrentTab('home')} />;
      default: return <HomeScreen onNavigate={setCurrentTab} />;
    }
  };

  return (
    <PhoneFrame isTutorial={currentTab === 'tutorial'}>
      {renderScreen()}
      {currentTab !== 'tutorial' && (
        <BottomNavigation currentTab={currentTab} onTabChange={setCurrentTab} />
      )}
    </PhoneFrame>
  );
}

export default App;
