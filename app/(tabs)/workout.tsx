import { Image } from 'expo-image';
import {Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import React from "react";
import {useRouter } from "expo-router";

export default function TabTwoScreen() {
    const routeur = useRouter();

    return (
        <ScrollView style={styles.body}>
            <Text style={styles.page}>Entraînement</Text>
            <View style={styles.centre}>
                <View style={styles.flex}>
                    <TouchableOpacity style={styles.seance} onPress={() => routeur.push("/(tabs)/community")} >
                        <Image
                        source={require('@/assets/icons/group.png')}
                        style={{ width: 30, height: 30 , margin:20}}/>
                        <Text style={{fontSize:22, fontWeight:500 , marginLeft:20}}>Explorer {"\n"}
                            les séances</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.seance} onPress={() => routeur.push("pages/createworkout")} >
                        <Image
                            source={require('@/assets/icons/dumbell.png')}
                            style={{ width: 30, height: 30 , margin:20}}/>
                        <Text style={{fontSize:22, fontWeight:500 , marginLeft:20}}>Créer{"\n"}
                            une séances</Text>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.start}>
                    <Image
                        source={require('@/assets/icons/start.png')}
                        style={{ width: 30, height: 30, margin:30}}/>
                    <Text style={{fontSize:22, fontWeight:500 , marginTop:30}}>Lancer une séance libre</Text>
                </TouchableOpacity>
                <View style={styles.liste}></View>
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

    flex:{
        marginTop: 40,
        flexDirection: 'row',
        paddingHorizontal: 0,
        height:155,
        alignItems: 'flex-end',
        gap: "4%",
    },

    seance: {
        height: 155,
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        width: '42%',
    },

    start: {
        marginTop:17,
        flexDirection: 'row',
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        height: 90,
        width: '90%',
    },

    liste:{
        marginTop:20,
        borderRadius: 45,
        backgroundColor: '#F9F9F9',
        height: 500,
        width: '90%',
    }
});