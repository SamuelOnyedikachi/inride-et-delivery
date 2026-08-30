import React, { Component } from 'react'
import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import tw from 'twrnc';

const data = [
    {
        id: '123',
        title: 'Get a ride',
        image: require('../assets/ride.png'),
        screen: 'MapScreen',
    },
    {
        id: '456',
        title: 'Order food',
        image: require('../assets/food.png'),
        screen: 'EatsScreen', //change in future read about flatlist
    },
    {
        id: '789',
        title: 'Bus geocaching',
        image: require('../assets/food.png'),
        screen: 'BusScreen', //change in future read about flatlist
    },
    
];

const NavOptions = () => {
    return (
      <FlatList
      data={data}
      horizontal
      keyExtractor={(item) => item.id}
      renderItem={( { item } ) => (
        <TouchableOpacity
        style= {tw `p-2 pl-6 pb-8 pt-4 bg-gray-200 m-2 w-40 items-center flex justify-center rounded-xl`}
        >
            <View>
                <Image 
                source={item.image}
                style={{ width: 120, height: 120, resizeMode: 'contain' }}
                />
                <Text style={tw`mt-2 text-lg font-semibold`}>{item.title}</Text>
            </View>
        </TouchableOpacity>
      )}
      />
    );
  };


export default NavOptions
