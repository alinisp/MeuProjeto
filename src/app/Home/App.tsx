import React, { useState } from "react";
import { View, Text } from "react-native";
import InputProduct from "../Components/input/input.js";
import ShoppingList from "../Components/lista/listadeCompras.js";
import styles from "./styles";

export default function App() {
  const [items, setItems] = useState<string[]>(["Maçã", "Banana", "Melancia"]);

  const addItem = (item: string) => {
    setItems((prev) => [...prev, item]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Compras</Text>
      <InputProduct onAdd={addItem} />
      <ShoppingList items={items} />
    </View>
  );
}