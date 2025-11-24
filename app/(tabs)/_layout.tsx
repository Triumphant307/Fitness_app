import { Tabs } from 'expo-router';
import { Dumbbell, History } from 'lucide-react-native';
import { View } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarStyle: {
          backgroundColor: '#ffffff',
          position: 'absolute',
          borderTopWidth: 0,
          bottom: 25,
          height: 70,
          right: 20,
          marginHorizontal: 20,
          borderRadius: 20,
          width: '90%',
          alignSelf: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
        },

        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: -5,
          marginBottom: 10,
        },
        tabBarActiveTintColor: '#10b981',
        tabBarInactiveTintColor: '#94a3b8',

        tabBarBackground: () => (
          <View style={{ flex: 1, backgroundColor: 'transparent' }} />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Workouts',
          tabBarIcon: ({ size, color, focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                top: 2,
              }}
            >
              <Dumbbell
                size={24}
                color={color}
                strokeWidth={focused ? 2.5 : 2}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ size, color, focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                top: 2,
              }}
            >
              <History
                size={24}
                color={color}
                strokeWidth={focused ? 2.5 : 2}
              />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
