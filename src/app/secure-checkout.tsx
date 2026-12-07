import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SecureCheckout() {
    const router = useRouter();
    const [paymentMethod, setPaymentMethod] = useState('upi');

    return (
        <SafeAreaView className="bg-background min-h-screen flex-1">
            {/* TopAppBar */}
            <View className="w-full z-50 bg-surface/80 dark:bg-surface-dim/80 shadow-sm flex-row items-center justify-between px-container-margin h-16">
                <View className="flex-row items-center gap-4">
                    <TouchableOpacity onPress={() => router.back()} className="active:scale-95 duration-200 hover:opacity-80 transition-opacity">
                        <MaterialIcons name="arrow-back" size={24} color="#006c49" />
                    </TouchableOpacity>
                    <Text className="font-title-lg text-title-lg-mobile md:text-title-lg text-on-surface">Checkout</Text>
                </View>
                <Text className="font-display-lg text-headline-lg-mobile text-primary dark:text-primary-fixed-dim tracking-tight">
                    Physiq-AI
                </Text>
                <View className="flex-row items-center">
                    <MaterialIcons name="lock" size={24} color="#006c49" />
                </View>
            </View>

            <ScrollView contentContainerStyle={{ paddingBottom: 140 }} className="pt-4 px-container-margin flex-grow max-w-2xl mx-auto w-full">
                {/* Secure Banner */}
                <View className="bg-primary-fixed/20 rounded-xl p-md mb-lg flex-row items-start gap-md">
                    <MaterialIcons name="verified-user" size={24} color="#006c49" />
                    <View className="flex-shrink">
                        <Text className="font-label-md text-label-md text-on-primary-fixed uppercase tracking-wider">Secure Payment</Text>
                        <Text className="text-on-surface-variant font-body-md text-body-md mt-1">Your transaction is protected with 256-bit SSL encryption.</Text>
                    </View>
                </View>

                {/* Order Summary Card */}
                <View className="bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(15,23,42,0.05)] overflow-hidden mb-xl">
                    <View className="p-md bg-surface-container-high border-b border-outline-variant/10">
                        <Text className="font-title-lg text-title-lg text-on-surface">Order Summary</Text>
                    </View>
                    <View className="p-lg">
                        <View className="flex-row justify-between items-center mb-md">
                            <View className="flex-shrink">
                                <Text className="font-title-lg text-title-lg-mobile text-on-surface">Annual Pro Plan</Text>
                                <Text className="text-on-surface-variant">Full access to all workouts & nutrition tools</Text>
                            </View>
                            <View className="items-end ml-4">
                                <Text className="font-stats-lg text-stats-lg text-on-surface">₹1,499</Text>
                                <Text className="text-on-surface-variant font-label-md text-label-md">per year</Text>
                            </View>
                        </View>
                        <View className="space-y-sm pt-md border-t border-outline-variant/20">
                            <View className="flex-row justify-between">
                                <Text className="text-on-surface-variant">Subtotal</Text>
                                <Text className="text-on-surface font-label-md text-label-md">₹1,499.00</Text>
                            </View>
                            <View className="flex-row justify-between">
                                <Text className="text-on-surface-variant">Tax (GST 18%)</Text>
                                <Text className="text-on-surface font-label-md text-label-md">Included</Text>
                            </View>
                            <View className="flex-row justify-between pt-sm">
                                <Text className="font-title-lg text-title-lg text-on-surface">Total</Text>
                                <Text className="font-title-lg text-title-lg text-primary">₹1,499.00</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Payment Methods */}
                <View className="mb-xl">
                    <Text className="font-title-lg text-title-lg text-on-surface mb-md px-base">Payment Method</Text>
                    <View className="flex-col gap-md">
                        {/* UPI */}
                        <TouchableOpacity 
                            activeOpacity={0.8}
                            onPress={() => setPaymentMethod('upi')}
                            className={`group relative bg-surface-container-lowest rounded-xl p-lg border-2 transition-all hover:shadow-md ${paymentMethod === 'upi' ? 'border-primary bg-primary/5' : 'border-transparent'}`}
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center gap-md flex-1">
                                    <View className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center">
                                        <MaterialIcons name="account-balance-wallet" size={24} color="#5c647a" />
                                    </View>
                                    <View className="flex-shrink">
                                        <Text className="font-title-lg text-title-lg-mobile text-on-surface">UPI</Text>
                                        <Text className="text-on-surface-variant font-body-md text-body-md mt-1">Google Pay, PhonePe, Paytm</Text>
                                    </View>
                                </View>
                                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${paymentMethod === 'upi' ? 'border-primary' : 'border-outline'}`}>
                                    {paymentMethod === 'upi' && <View className="w-3 h-3 bg-primary rounded-full" />}
                                </View>
                            </View>
                            {paymentMethod === 'upi' && (
                                <View className="mt-md overflow-hidden transition-all">
                                    <TextInput 
                                        className="w-full h-12 px-md bg-surface-container border-none focus:ring-2 focus:ring-primary rounded-lg text-body-md text-on-surface" 
                                        placeholder="Enter UPI ID (e.g., user@okhdfc)" 
                                        placeholderTextColor="#5c647a"
                                    />
                                </View>
                            )}
                        </TouchableOpacity>

                        {/* Card */}
                        <TouchableOpacity 
                            activeOpacity={0.8}
                            onPress={() => setPaymentMethod('card')}
                            className={`group bg-surface-container-lowest rounded-xl p-lg border-2 transition-all hover:shadow-md ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-transparent'}`}
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center gap-md flex-1">
                                    <View className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center">
                                        <MaterialIcons name="credit-card" size={24} color="#5c647a" />
                                    </View>
                                    <View className="flex-shrink">
                                        <Text className="font-title-lg text-title-lg-mobile text-on-surface">Credit / Debit Card</Text>
                                        <Text className="text-on-surface-variant font-body-md text-body-md mt-1">Visa, Mastercard, RuPay</Text>
                                    </View>
                                </View>
                                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${paymentMethod === 'card' ? 'border-primary' : 'border-outline'}`}>
                                    {paymentMethod === 'card' && <View className="w-3 h-3 bg-primary rounded-full" />}
                                </View>
                            </View>
                        </TouchableOpacity>

                        {/* Net Banking */}
                        <TouchableOpacity 
                            activeOpacity={0.8}
                            onPress={() => setPaymentMethod('netbanking')}
                            className={`group bg-surface-container-lowest rounded-xl p-lg border-2 transition-all hover:shadow-md ${paymentMethod === 'netbanking' ? 'border-primary bg-primary/5' : 'border-transparent'}`}
                        >
                            <View className="flex-row items-center justify-between">
                                <View className="flex-row items-center gap-md flex-1">
                                    <View className="w-12 h-12 bg-surface-container rounded-lg flex items-center justify-center">
                                        <MaterialIcons name="account-balance" size={24} color="#5c647a" />
                                    </View>
                                    <View className="flex-shrink">
                                        <Text className="font-title-lg text-title-lg-mobile text-on-surface">Net Banking</Text>
                                        <Text className="text-on-surface-variant font-body-md text-body-md mt-1">All major Indian banks supported</Text>
                                    </View>
                                </View>
                                <View className={`w-6 h-6 rounded-full border-2 items-center justify-center ${paymentMethod === 'netbanking' ? 'border-primary' : 'border-outline'}`}>
                                    {paymentMethod === 'netbanking' && <View className="w-3 h-3 bg-primary rounded-full" />}
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Trust Badges */}
                <View className="flex-row flex-wrap justify-center items-center gap-xl opacity-60 mb-xl pb-10">
                    <View className="flex-row items-center gap-xs">
                        <MaterialIcons name="verified" size={16} color="#5c647a" />
                        <Text className="font-label-md text-label-md text-on-surface-variant ml-1">PCI-DSS COMPLIANT</Text>
                    </View>
                    <View className="flex-row items-center gap-xs ml-4">
                        <MaterialIcons name="lock" size={16} color="#5c647a" />
                        <Text className="font-label-md text-label-md text-on-surface-variant ml-1">SSL SECURED</Text>
                    </View>
                    <View className="flex-row items-center gap-xs ml-4">
                        <MaterialIcons name="shield" size={16} color="#5c647a" />
                        <Text className="font-label-md text-label-md text-on-surface-variant ml-1">TRUSTED BY 1M+</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Pay Button Section (Sticky Bottom) */}
            <View className="absolute bottom-0 left-0 w-full bg-surface/90 px-container-margin py-md shadow-[0px_-4px_20px_rgba(15,23,42,0.05)] z-50 border-t border-outline-variant/10">
                <View className="max-w-2xl mx-auto w-full">
                    <TouchableOpacity className="w-full h-14 bg-primary text-on-primary rounded-xl flex-row items-center justify-center gap-md active:scale-95 transition-transform shadow-lg shadow-primary/20">
                        <MaterialIcons name="lock" size={20} color="#ffffff" />
                        <Text className="text-on-primary font-title-lg text-title-lg ml-2">Pay ₹1,499</Text>
                    </TouchableOpacity>
                    <Text className="text-center mt-sm text-on-surface-variant font-body-md text-body-md mt-2">
                        One-time payment for 12 months access.
                    </Text>
                </View>
            </View>
        </SafeAreaView>
    );
}
