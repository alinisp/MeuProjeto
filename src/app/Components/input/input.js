// import React, { useState } from "react";
// import { View, TextInput, Button } from "react-native";
// import styles from "./styles";

// export default function InputProduct({ onAdd }) {
//   const [text, setText] = useState("");

//   const handleAdd = () => {
//     onAdd(text);
//     setText("");
//   };

//   return (
//     <View style={styles.inputContainer}>
//       <TextInput
//         style={styles.input}
//         placeholder="Digite um item"
//         value={text}
//         onChangeText={setText}
//       />
//       <Button title="Adicionar" onPress={handleAdd} />
//     </View>
//   );
// }

// // import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, TextInputProps } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
// import {AntDesign} from "@expo/vector-icons";
// import styles from "./styles";

// type Props = TextInputProps&{
//     placeH:string,
// }

// export function Input({placeH, onChangeText, onPress, value}:Props){
//   return(
//       <View style={styles.container}> 
//         <TextInput
//         style={styles.container}
//         placeholder={placeH}
//         placeholderTextColor={"#ada9a8"}
//         onChangeText={onChangeText}
//         value={value}
//         />
//         <TouchableOpacity style={styles.button} onPress={onPress}>
//           <Text style={styles.buttonText}><AntDesign name="pluscircle" size={24} color="#ff8080"/></Text>
//         </TouchableOpacity>
//       </View>
//   )
// }

// export default function InputProduct({ onAdd }) {
//   const [text, setText] = useState("");

//   return (
//     <View style={styles.container}>
//       <TextInput
//         style={styles.input}
//         placeholder="Digite o Produto"
//         placeholderTextColor="#ccc"
//         value={text}
//         onChangeText={setText}
//       />
//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => {
//           if (text.trim()) {
//             onAdd(text);
//             setText("");
//           }
//         }}
//       >
//         <Ionicons name="add" size={24} color="white" />
//       </TouchableOpacity>
//     </View>
//   );
// }