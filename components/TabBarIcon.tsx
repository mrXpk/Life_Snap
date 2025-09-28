import { MaterialIcons } from '@expo/vector-icons';
import { View } from 'react-native';

export default function TabBarIcon(props: {
  name: string;
  color: string;
  size?: number;
}) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <MaterialIcons 
        name={props.name as any} 
        color={props.color} 
        size={props.size || 25} 
      />
    </View>
  );
}