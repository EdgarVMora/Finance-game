import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Inicio() {
  return (
    <View className="flex-1 items-center justify-center gap-6 bg-white p-6">
      <Text className="text-3xl font-bold">Ara</Text>
      <Link href="/juego" className="text-lg text-blue-600">
        Empezar partida
      </Link>
    </View>
  );
}
