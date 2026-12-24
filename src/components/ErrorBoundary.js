import React, { Component } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Text,
  TouchableOpacity,
} from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111418",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 32,
  },
  title: {
    color: "#F1F5F9",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    color: "#94A3B8",
    fontSize: 13.5,
    marginBottom: 16,
  },
  box: {
    backgroundColor: "#1C2128",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2D3440",
    marginBottom: 20,
  },
  errorText: {
    color: "#FCA5A5",
    fontSize: 13,
    lineHeight: 19,
  },
  stackText: {
    color: "#94A3B8",
    fontSize: 11,
    lineHeight: 16,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#0096FA",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: "",
      errorStack: "",
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error ? String(error.message || error) : "Unknown error",
    };
  }

  componentDidCatch(error, info) {
    this.setState({
      errorMessage: error ? String(error.message || error) : "Unknown error",
      errorStack: (info && info.componentStack) || (error && error.stack) || "",
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      errorMessage: "",
      errorStack: "",
    });
  };

  render() {
    const { hasError, errorMessage, errorStack } = this.state;
    const { children } = this.props;
    if (hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Something went wrong</Text>
          <Text style={styles.subtitle}>
            A screen error occurred. Share the message below to fix it quickly:
          </Text>
          <ScrollView style={styles.box}>
            <Text selectable style={styles.errorText}>
              {errorMessage}
            </Text>
            {errorStack ? (
              <Text selectable style={styles.stackText}>
                {errorStack.slice(0, 1200)}
              </Text>
            ) : null}
          </ScrollView>
          <TouchableOpacity style={styles.button} onPress={this.handleReset}>
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return children;
  }
}

export default ErrorBoundary;
