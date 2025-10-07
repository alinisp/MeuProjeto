import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 16,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    color: "#8e44ad",
    marginVertical: 15,
    marginTop: 35,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 45,
    marginBottom: 8,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#8e44ad",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 6,
    marginBottom: 5,
    borderRadius: 8,
    elevation: 1,
  },
  infoContainer: {
    flex: 2,
  },
  nome: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#2c3e50",
  },
  produtor: {
    color: "#7f8c8d",
    fontSize: 12,
  },
  quantidadeContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  quantidade: {
    marginHorizontal: 8,
    fontWeight: "bold",
  },
  precoContainer: {
    flex: 1,
    alignItems: "flex-end",
  },
  preco: {
    fontWeight: "bold",
    color: "#27ae60",
  },
  resumo: {
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    marginTop: 10,
    paddingTop: 10,
  },
  linhaResumo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  textoResumo: {
    color: "#7f8c8d",
  },
  totalLabel: {
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 20,
  },
  totalValor: {
    fontWeight: "bold",
    color: "#27ae60",
  },
});
