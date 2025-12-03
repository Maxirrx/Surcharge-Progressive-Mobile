import { Tabs } from 'expo-router';
import React from 'react';
import { BlurView } from 'expo-blur';
import { View, Image } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { HapticTab } from '@/components/haptic-tab';



export default function TabLayout() {

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarButton: HapticTab,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    borderTopWidth: 0,
                    backgroundColor: '#D9D9D9',
                    elevation: 0,
                    height: 90,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                marginTop: 50,
                                backgroundColor: '#F9F9F9',
                                borderRadius: 100,
                                height:65,
                                width:65,
                                alignItems: 'center',
                                justifyContent: 'center',                            }}
                        >
                            <Image
                                source={require('@/assets/icons/home.png')}
                                style={{ width: 22, height: 22 }}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="community"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                marginTop: 50,
                                backgroundColor: '#F9F9F9',
                                borderStyle:'solid',
                                borderRadius: 100,
                                height:65,
                                width:65,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Image
                                source={require('@/assets/icons/group.png')}
                                style={{ width: 30, height: 30 }}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="workout"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                marginTop: 50,
                                backgroundColor: '#F9F9F9',
                                borderStyle:'solid',
                                borderRadius: 100,
                                height:65,
                                width:65,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Image
                                source={require('@/assets/icons/dumbell.png')}
                                style={{ width: 30, height: 30 }}
                            />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="profil"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <View
                            style={{
                                marginTop: 50,
                                backgroundColor: '#F9F9F9',
                                borderStyle:'solid',
                                borderRadius: 100,
                                height:65,
                                width:65,
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Image
                                source={require('@/assets/icons/avatar.png')}
                                style={{ width: 22, height: 22 }}
                            />
                        </View>
                    ),
                }}
            />

        </Tabs>
    );
}
