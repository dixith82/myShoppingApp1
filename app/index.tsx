import React, { useState } from "react";
import { View, Text, FlatList, Button, StyleSheet, TextInput } from "react-native";

export default function HomeScreen() {
  const [cart, setCart] = useState<Product[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const products = [
    { id: "1", name: "Laptop", price: 60000 },
    { id: "2", name: "Headphones", price: 2000 },
    { id: "3", name: "Smartphone", price: 30000 },
    { id: "4", name: "Shoes", price: 2500 },
  ];

  type Product = { id: string; name: string; price: number };

  const addToCart = (item: Product) => {
    setCart([...cart, item]);
  };

  const login = () => {
    if (username === "admin" && password === "1234") {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials!");
    }
  };

  if (!loggedIn) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>🔑 Login</Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <Button title="Login" onPress={login} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🛍️ Online Shopping</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.product}>
            <Text style={styles.text}>{item.name} - ₹{item.price}</Text>
            <Button title="Add to Cart" onPress={() => addToCart(item)} />
          </View>
        )}
      />

      <Text style={styles.cartHeading}>🛒 Cart ({cart.length} items)</Text>
      {cart.map((c, index) => (
        <Text key={index} style={styles.text}>
          {c.name} - ₹{c.price}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  product: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
  },
  text: { fontSize: 18 },
  cartHeading: { marginTop: 20, fontSize: 20, fontWeight: "bold" },
});
