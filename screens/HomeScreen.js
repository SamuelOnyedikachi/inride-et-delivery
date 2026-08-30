import React from "react";
import { StyleSheet, Text, View, Image} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import tw from 'twrnc';
import NavOptions from "../components/NavOptions";


const HomeScreen = () => {
    return (
        <SafeAreaView style={tw`h-full bg-white`}>
            <View style={tw`p-5`}>
                <Image 
                style={{
                    width: 100,
                    height: 100,
                    resizeMode: 'contain',
                }}
                source={require('../assets/favicon.png')}
                />

                <NavOptions/>
            </View>
           
        </SafeAreaView>
    
    )
}

export default HomeScreen;

const styles = StyleSheet.create({
    text: {
        color: 'blue',
    }
});