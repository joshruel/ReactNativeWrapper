import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    SafeAreaView,
    StatusBar,
    Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import WebViewScreen from "./webview";
import SupportScreen from "./test";

// Replace with your actual PythonAnywhere URL
const WEBSITE_URL = "https://google.com";

// Define your screens here
const SCREENS = {
    webview: {
        name: "Website",
        component: <WebViewScreen url={WEBSITE_URL} />,
    },
    support: {
        name: "Support",
        component: <SupportScreen />,
    },
};

export default function HomeScreen() {
    const [activeScreen, setActiveScreen] = useState<keyof typeof SCREENS>("webview");
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

            {/* Main Content - Full screen except bottom menu */}
            <View style={styles.contentContainer}>
                {SCREENS[activeScreen].component}
            </View>

            {/* Bottom Navigation Menu */}
            <View style={[styles.menuContainer, { paddingBottom: insets.bottom || 8 }]}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.menuScrollContent}
                >
                    {Object.keys(SCREENS).map((key) => {
                        const screenKey = key as keyof typeof SCREENS;
                        const isActive = activeScreen === screenKey;

                        return (
                            <TouchableOpacity
                                key={screenKey}
                                style={[
                                    styles.menuButton,
                                    isActive && styles.activeMenuButton,
                                ]}
                                onPress={() => setActiveScreen(screenKey)}
                                activeOpacity={0.7}
                            >
                                <Text
                                    style={[
                                        styles.menuButtonText,
                                        isActive && styles.activeMenuButtonText,
                                    ]}
                                >
                                    {SCREENS[screenKey].name}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    contentContainer: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    menuContainer: {
        backgroundColor: "#ffffff",
        borderTopWidth: 1,
        borderTopColor: "#e8e8e8",
        paddingVertical: 8,
        paddingHorizontal: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 4,
    },
    menuScrollContent: {
        paddingHorizontal: 8,
        alignItems: "center",
    },
    menuButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginHorizontal: 6,
        borderRadius: 25,
        backgroundColor: "#f5f5f5",
        minWidth: 80,
        alignItems: "center",
    },
    activeMenuButton: {
        backgroundColor: "#007AFF",
        shadowColor: "#007AFF",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    menuButtonText: {
        fontSize: 15,
        fontWeight: "500",
        color: "#666666",
        letterSpacing: 0.3,
    },
    activeMenuButtonText: {
        color: "#ffffff",
        fontWeight: "600",
    },
});