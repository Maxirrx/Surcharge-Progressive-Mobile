import {Image} from 'expo-image';
import {Platform, StyleSheet, View, Text, ScrollView} from 'react-native';

import {HelloWave} from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import {ThemedText} from '@/components/themed-text';
import {ThemedView} from '@/components/themed-view';
import {Link, useRouter} from 'expo-router';
import React from "react";

export default function HomeScreen() {
    const router = useRouter();


    return (
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false} contentContainerStyle={styles.padbot}>
            <Text style={styles.page}>Acceuil</Text>
            <View style={styles.centre}>
                <View style={styles.divday}>
                <View style={styles.ligne}><Image
                    source={require('@/assets/icons/dumbell.png')}
                    style={{ width: 25, height: 25 , marginTop:20, marginLeft:30}}/>
                    <Text style={{ color: '#0090FF',fontSize:18, marginTop: 18, marginLeft:10 }}>poids</Text>
                    <Text style={{fontSize:18, marginTop: 18, marginLeft:3 }}>Kg</Text>
                </View>
               <View style={styles.ligne}><Image
                    source={require('@/assets/icons/fire.png')}
                    style={{ width: 25, height: 25 , marginTop:10, marginLeft:30}}/>
                   <Text style={{ color: '#F76B15',fontSize:18, marginTop: 11, marginLeft:10 }}>calories</Text>
                   <Text style={{fontSize:18, marginTop: 11, marginLeft:3 }}>Kcal</Text>

               </View>
               <View style={styles.ligne}><Image
                    source={require('@/assets/icons/clock.png')}
                    style={{ width: 25, height: 25 , marginTop:10, marginLeft:30}}/>
                   <Text style={{ color: '#0090FF',fontSize:18, marginTop: 12, marginLeft:11 }}>heure</Text>
                   <Text style={{fontSize:18, marginTop: 12, marginLeft:3 }}>H</Text>

               </View>
                </View>
                <View style={styles.divgraph}>
                    <View style={styles.ligne}>
                    <Image
                        source={require('@/assets/icons/time.png')}
                        style={{ width: 25, height: 25 , marginTop:20, marginLeft:30}}/>
                        <Text style={{fontSize:20, marginTop: 19, marginLeft:10 , fontWeight:600}}>Séance du jour</Text>
                    </View>
                    <Text style={{fontSize: 30, color: '#F76B15', fontWeight:800, marginLeft:33, marginTop:7}}>Push</Text>
                </View>
                <View style={styles.divgraph}>
                    <View style={styles.ligne}>
                    <Image
                        source={require('@/assets/icons/upcoming.png')}
                        style={{ width: 25, height: 25 , marginTop:20, marginLeft:30}}/>
                        <Text style={{fontSize:20, marginTop: 19, marginLeft:10 , fontWeight:600}}>Séance précédente</Text>
                    </View>
                    <Text style={{fontSize: 30, color: '#F76B15', fontWeight:800, marginLeft:33, marginTop:7}}>Pull</Text>
                </View>
                <View style={styles.divgraph}>
                    <View style={styles.ligne}>
                    <Image
                        source={require('@/assets/icons/yesterday.png')}
                        style={{ width: 25, height: 25 , marginTop:20, marginLeft:30}}/>
                        <Text style={{fontSize:20, marginTop: 19, marginLeft:10 , fontWeight:600}}>Prochaine séance</Text>
                    </View>
                    <Text style={{fontSize: 30, color: '#F76B15', fontWeight:800, marginLeft:33, marginTop:7}}>Legs</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    body: {
        backgroundColor: '#E8E8E8',


    },


    page: {
        marginTop:80,
        marginLeft:'7%',
        fontWeight: '600',
        fontSize: 40,
    },

    centre:{
        alignItems: 'center',
    },

    divday: {
        marginTop: 40,
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        height: 140,
        width: '90%',
    },

    ligne:{
        flexDirection: 'row'
    }
,
    divgraph: {
        marginTop: 17,
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        height: 250,
        width: '90%',
    },

    padbot:{
        paddingBottom: 100,
    }
});

