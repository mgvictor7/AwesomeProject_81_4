import * as React from 'react';
import { View, Text } from 'react-native';
import {
  useNavigation,
} from '@react-navigation/native';

export default function HomeScreen(props) {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#32a851' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 20, }}>Home Screen - RN0.81.4</Text>

      <Text
        onPress={() => { navigation.push('User'); }}
        style={{ color: 'blue', fontSize: 16, marginTop: 25 }}
      >
          Go to profile
      </Text>
    </View>
  );
}
