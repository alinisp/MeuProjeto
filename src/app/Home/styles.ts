import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#CD5C5C',
        padding: 20,
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#black',
        marginBottom: 20,
        marginTop: 30,
    },
    Conteudo: {
        flex: 1,
        backgroundColor: '#CD5C5C',
        borderRadius: 10,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },
    form: {
        marginBottom: 20,
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
        backgroundColor: '#CDC9C9',
    },
    button: {
        backgroundColor: '#696969',
        borderRadius: 5,
        padding: 10,
        marginBottom: 0, 
        alignItems: 'center',
    },
    borda: {
        marginTop: 5,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        backgroundColor: "#BEBEBE",
    },
    buttonText: {
      fontSize: 16,
      color: '#FFFFFF',
      textAlign: 'center',
    },
});