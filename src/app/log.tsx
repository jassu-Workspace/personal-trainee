import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useStore } from '../store';
import { LineChart, CartesianChart, Line } from 'victory-native';

export default function LogScreen() {
    const router = useRouter();
    const weightLog = useStore((state) => state.weightLog);
    const addWeightLog = useStore((state) => state.addWeightLog);
    const [currentWeight, setCurrentWeight] = useState('');

    const handleLogWeight = () => {
        if (!currentWeight || isNaN(parseFloat(currentWeight))) return;
        
        addWeightLog({
            date: new Date().toISOString().split('T')[0],
            weight: parseFloat(currentWeight),
        });
        setCurrentWeight('');
    };

    // Sort weight history descending
    const sortedLog = [...weightLog].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    // Prepare data for chart
    const chartData = [...weightLog]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map((log, i) => ({ x: i, y: log.weight }));

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="bg-background text-on-background pb-24 flex-1">
                {/* TopAppBar */}
                <View className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm border-b border-outline-variant/20">
                    <View className="flex flex-row items-center justify-between px-container-margin h-16 w-full">
                        <TouchableOpacity 
                            className="text-on-surface-variant hover:opacity-80 active:scale-95 transition-transform"
                            onPress={() => router.back()}
                        >
                            <MaterialIcons name="arrow-back" size={24} className="text-on-surface-variant" color="#6c7a71" />
                        </TouchableOpacity>
                        <Text className="font-display-lg text-headline-md text-primary tracking-tight">physiq-ai</Text>
                        <View className="w-6"></View>
                    </View>
                </View>

                <ScrollView className="pt-20 px-container-margin">
                    <View className="mt-md mb-lg">
                        <Text className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Log Daily Biomarker</Text>
                        <Text className="font-body-lg text-body-lg text-on-surface-variant mt-xs">Track your weight and body metrics</Text>
                    </View>

                    {/* Chart Card */}
                    <View className="bg-surface-container-lowest rounded-xl p-md shadow-sm mb-lg">
                        <Text className="font-title-lg text-title-lg text-on-surface mb-md">Weight Trend</Text>
                        <View className="h-48 w-full">
                            {chartData.length > 0 && (
                                <CartesianChart data={chartData} xKey="x" yKeys={["y"]}>
                                    {({ points }) => (
                                        <Line points={points.y} color="#006c49" strokeWidth={3} animate={{ type: "timing", duration: 300 }} />
                                    )}
                                </CartesianChart>
                            )}
                        </View>
                    </View>

                    {/* Input Area */}
                    <View className="bg-surface-container-lowest rounded-xl p-md shadow-sm mb-lg flex flex-col gap-md">
                        <Text className="font-title-lg text-title-lg text-on-surface">Current Weight (kg)</Text>
                        <View className="flex flex-row gap-sm items-center">
                            <TextInput
                                className="flex-1 h-14 px-4 bg-surface-container-low border-2 border-transparent rounded-xl font-body-lg text-body-lg outline-none focus:border-primary text-on-surface"
                                placeholder="e.g. 82.4"
                                keyboardType="numeric"
                                value={currentWeight}
                                onChangeText={setCurrentWeight}
                            />
                            <TouchableOpacity 
                                onPress={handleLogWeight}
                                className="h-14 px-6 bg-primary rounded-xl active:scale-[0.98] transition-transform flex items-center justify-center shadow-md"
                            >
                                <Text className="text-white font-title-lg">Log</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Verified History */}
                    <View className="space-y-sm pb-xl">
                        <Text className="font-title-lg text-title-lg text-on-surface mb-sm">Verified History</Text>
                        {sortedLog.slice(0, 30).map((log, idx) => (
                            <View key={idx} className="bg-surface-container-lowest rounded-lg p-md shadow-sm flex flex-row items-center justify-between mb-2">
                                <View className="flex flex-row items-center gap-md">
                                    <View className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                                        <MaterialIcons name="monitor-weight" size={20} color="#00422b" />
                                    </View>
                                    <View>
                                        <Text className="font-body-lg text-body-lg text-on-surface font-semibold">{log.date}</Text>
                                        <Text className="font-body-md text-body-md text-on-surface-variant">Logged via app</Text>
                                    </View>
                                </View>
                                <View className="bg-surface-container px-3 py-1 rounded-full">
                                    <Text className="text-on-surface font-label-lg font-bold">{log.weight} kg</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </View>
        </SafeAreaView>
    );
}
