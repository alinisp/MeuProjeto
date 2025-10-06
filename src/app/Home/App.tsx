import React, { useState } from 'react';
import { Alert, FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from "./styles";
import { MaterialIcons } from '@expo/vector-icons';

interface Item {
  id: string;
  food: string;
  calories: number;
}

export default function App() {
  const [food, setFood] = useState('');
  const [calories, setCalories] = useState('');
  const [items, setItems] = useState<Item[]>([]);

  function addItem() {
    if (!food || !calories) {
      Alert.alert("Erro", "Preencha os dois campos.");
      return;
    }

    const cal = parseInt(calories);
    if (isNaN(cal) || cal <= 0) {
      Alert.alert("Erro", "Digite um valor válido de calorias.");
      return;
    }

    const newItem: Item = {
      id: Date.now().toString(),
      food,
      calories: cal,
    };

    setItems([...items, newItem]);
    setFood('');
    setCalories('');
  }

  function removeItem(id: string) {
    setItems(items.filter(item => item.id !== id));
  }

  function clearList() {
    setItems([]);
  }

  const totalCalories = items.reduce((acc, item) => acc + item.calories, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calorias</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o alimento"
        placeholderTextColor="#8B8682"
        value={food}
        onChangeText={setFood}
      />
      <TextInput
        style={styles.input}
        placeholder="Digite as calorias"
        placeholderTextColor="#8B8682"
        value={calories}
        onChangeText={setCalories}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={addItem}>
        <Text style={styles.buttonText}>Adicionar</Text>
      </TouchableOpacity>

      <View style={styles.listContainer}>
        <View style={styles.listHeader}>
          <Text style={styles.listHeaderText}>Item</Text>
          <Text style={styles.listHeaderText}>Calorias</Text>
          <TouchableOpacity onPress={clearList}>
            <MaterialIcons name="delete" size={24} color="purple" />
          </TouchableOpacity>
        </View>

        <FlatList
          data={items}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.listItem}>
              <Text style={styles.foodText}>{item.food}</Text>
              <Text style={styles.calText}>{item.calories} kcal</Text>
              <TouchableOpacity onPress={() => removeItem(item.id)}>
                <MaterialIcons name="delete" size={24} color="red" />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.totalText}>{totalCalories} kcal</Text>
      </View>
    </View>
  );
}
