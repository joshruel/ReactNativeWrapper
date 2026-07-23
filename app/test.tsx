import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    Linking,
    ScrollView,
    SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SupportScreen() {
    const handleEmailPress = () => {
        Linking.openURL("mailto:internt@yourdomain.com?subject=Support%20Request");
    };

    const handlePhonePress = () => {
        Alert.alert(
            "Call Support",
            "Would you like to call support? phone number: +1234567890",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Call", onPress: () => Linking.openURL("tel:+1234567890") },
            ]
        );
    };

    const handleWebsitePress = () => {
        Linking.openURL("https://reactnative.dev/");
    };

    const handleFAQPress = () => {
        Alert.alert(
            "FAQ",
            "Common questions:\n\n1. How to reset password?\n2. How to update profile?\n3. How to contact support?",
            [{ text: "Close", style: "default" }]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Ionicons name="help-circle-outline" size={60} color="#007AFF" />
                    <Text style={styles.title}>Support Center</Text>
                    <Text style={styles.subtitle}>We're here to help you</Text>
                </View>

                <View style={styles.card}>
                    <TouchableOpacity style={styles.optionItem} onPress={handleFAQPress}>
                        <View style={styles.optionLeft}>
                            <Ionicons name="help-circle" size={24} color="#007AFF" />
                            <Text style={styles.optionText}>Frequently Asked Questions</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.optionItem} onPress={handleEmailPress}>
                        <View style={styles.optionLeft}>
                            <Ionicons name="mail-outline" size={24} color="#007AFF" />
                            <Text style={styles.optionText}>Email Support</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.optionItem} onPress={handlePhonePress}>
                        <View style={styles.optionLeft}>
                            <Ionicons name="call-outline" size={24} color="#007AFF" />
                            <Text style={styles.optionText}>Call Support</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.optionItem} onPress={handleWebsitePress}>
                        <View style={styles.optionLeft}>
                            <Ionicons name="globe-outline" size={24} color="#007AFF" />
                            <Text style={styles.optionText}>Visit Support Website</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                </View>

                <View style={styles.contactInfo}>
                    <Text style={styles.contactLabel}>Available Hours</Text>
                    <Text style={styles.contactText}>Monday - Friday: 9:00 AM - 6:00 PM</Text>
                    <Text style={styles.contactText}>Saturday: 10:00 AM - 4:00 PM</Text>
                    <Text style={styles.contactText}>Sunday: Closed</Text>
                </View>

                <TouchableOpacity
                    style={styles.feedbackButton}
                    onPress={() =>
                        Alert.alert(
                            "Send Feedback",
                            "We'd love to hear from you!",
                            [
                                { text: "Cancel", style: "cancel" },
                                {
                                    text: "Send",
                                    onPress: () => Alert.alert("Thanks!", "Your feedback has been sent."),
                                },
                            ]
                        )
                    }
                >
                    <Text style={styles.feedbackButtonText}>Send Feedback</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f5f7fa",
    },
    scrollContent: {
        flexGrow: 1,
        padding: 20,
    },
    header: {
        alignItems: "center",
        marginBottom: 30,
        marginTop: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1a1a2e",
        marginTop: 10,
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        marginTop: 5,
    },
    card: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        paddingVertical: 5,
        marginBottom: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    optionItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    optionLeft: {
        flexDirection: "row",
        alignItems: "center",
    },
    optionText: {
        fontSize: 16,
        color: "#1a1a2e",
        marginLeft: 12,
        fontWeight: "500",
    },
    divider: {
        height: 1,
        backgroundColor: "#f0f0f0",
        marginHorizontal: 16,
    },
    contactInfo: {
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    contactLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: "#1a1a2e",
        marginBottom: 8,
    },
    contactText: {
        fontSize: 14,
        color: "#666",
        marginVertical: 2,
    },
    feedbackButton: {
        backgroundColor: "#007AFF",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
        marginBottom: 20,
    },
    feedbackButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
});