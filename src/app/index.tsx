import React, { useState } from "react";
import { View, Text, StyleSheet, Button, Alert, } from "react-native";

export default function Index() {
  const [colorFondo, setColorFondo] = useState("#1E293B");

  const cambiarColor = () => {
    const colores = [
      "#1E293B",
      "#2563EB",
      "#16A34A",
      "#DC2626",
      "#7C3AED",
      "#EA580C",
    ];

    const colorAleatorio =
      colores[Math.floor(Math.random() * colores.length)];

    setColorFondo(colorAleatorio);

    Alert.alert(
      "¡Hola!",
      "El color de fondo ha cambiado"
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colorFondo }
      ]}
    >
      <View style={styles.card}>
        <Text style={styles.titulo}>👋 Hola Mundo</Text>

        <Text style={styles.nombre}>
          Piero Jesus Sotelo Medrano
        </Text>

        <Text style={styles.carrera}>
          🎓 Análisis de Sistemas Empresariales
        </Text>

        <Text style={styles.ciclo}>
          📚 IV Ciclo
        </Text>

        <Text style={styles.emoji}>💻</Text>

        <Text style={styles.fecha}>
          📅 {new Date().toLocaleDateString()}
        </Text>

        <Button
          title="Saludar"
          onPress={cambiarColor}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    elevation: 8,
    alignItems: "center",
  },

  titulo: {
    fontSize: 30,
    color: "#2563EB",
    fontWeight: "bold",
    marginBottom: 15,
  },

  nombre: {
    fontSize: 22,
    color: "#111827",
    marginBottom: 10,
  },

  carrera: {
    fontSize: 18,
    color: "#16A34A",
    marginBottom: 10,
  },

  ciclo: {
    fontSize: 16,
    color: "#DC2626",
    marginBottom: 10,
  },

  emoji: {
    fontSize: 50,
    marginBottom: 10,
  },

  fecha: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 20,
  },
});