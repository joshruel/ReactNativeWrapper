import React from "react";
import { View, StyleSheet, ActivityIndicator, Platform } from "react-native";
import { WebView } from "react-native-webview";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface WebViewScreenProps {
    url: string;
}

export default function WebViewScreen({ url }: WebViewScreenProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: url }}
                startInLoadingState={true}
                renderLoading={() => (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#007AFF" />
                    </View>
                )}
                // Essential settings
                javaScriptEnabled={true}
                domStorageEnabled={true}
                mixedContentMode="always"
                // Better mobile experience
                scalesPageToFit={true}
                allowsBackForwardNavigationGestures={true}
                // Hide scroll indicators for cleaner look
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                // Handle errors
                onError={(syntheticEvent) => {
                    const { nativeEvent } = syntheticEvent;
                    console.warn("WebView error: ", nativeEvent);
                }}
                // Inject CSS to fix status bar overlap on the website itself
                injectedJavaScript={`
          // Add padding to the body to prevent status bar overlap
          const style = document.createElement('style');
          style.textContent = \`
            body {
              padding-top: env(safe-area-inset-top, 0px) !important;
              margin-top: 0 !important;
            }
            @media only screen and (device-width: 375px) and (device-height: 812px) {
              body { padding-top: 44px !important; }
            }
            @media only screen and (device-width: 414px) and (device-height: 896px) {
              body { padding-top: 48px !important; }
            }
          \`;
          document.head.appendChild(style);
          true;
        `}
                // Optional: Add margin top for WebView content
                style={[
                    styles.webview,
                    // Add extra padding on iOS devices with notch
                    Platform.OS === 'ios' && {
                        marginTop: -insets.top, // Negative margin to pull content up
                    }
                ]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
    },
    webview: {
        flex: 1,
    },
});