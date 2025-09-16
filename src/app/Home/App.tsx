import { useState } from "react";
import {  ScrollView, StyleSheet, View, Text, TextInput } from "react-native";
import { Input } from '../Components/input/input.js';
// import { Itens } from '../Components/Itens';
import InputProduct from "../Components/input/input.js";
import ShoppingList from "../Components/lista/listadeCompras.js";
import  styles  from "./styles";

export default function App(){
  const [list, setList] = useState<string[]>([])
  const [listName, setListName] = useState('')

  function handleAdd(){
    setList(prevState => [...prevState, listName])
    setListName('')
  }

  return(
    <View style={styles.container}>
      <Text style={styles.text}>Lista de Compras</Text>
      <Input placeH='Digite o Produto' onChangeTExt={e => setListName(e)}
      onPress={handleAdd}
      value={listName}/>
      <View style={styles.area}>
        <ScrollView>
          {
            list.map(item=> (
              <Itens
              key={item}
              name={item}
              />
            ))
          }
      
        </ScrollView>
      </View>
    </View>

  )
}

// export default function App() {
//   const [items, setItems] = useState<string[]>(["Maçã", "Banana", "Melancia"]);

//   const addItem = (item: string) => {
//     setItems((prev) => [...prev, item]);
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Lista de Compras</Text>
//       <InputProduct onAdd={addItem} />
//       <ShoppingList items={items} />
//     </View>
//   );
// }