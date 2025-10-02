import * as React from 'react';
import { View, Text } from 'react-native';
import {
  useNavigation,
} from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#329da8' }}>
      <Text style={{ fontWeight: 'bold', fontSize: 20, }}>Profile Screen</Text>
    </View>
  );
}
