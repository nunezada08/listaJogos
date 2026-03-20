import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, FlatList } from 'react-native';

export default function App() {

    const [novoJogo, setNovoJogo] = useState('');

    const [listaJogos, setListaJogos] = useState([])

    const adicionarJogo = () => {

        if (novoJogo.trim() === '') return;

        const jogosObjeto = {
            id: String(Date.now()),
            nome: novoJogo,
        }

        setListaJogos([...listaJogos, jogosObjeto]);

        setNovoJogo('');
    }

    const removerJogo = (id) => {
        const listaFiltrada = listaJogos.filter(item => item.id !== id)
        setListaJogos(listaFiltrada);
    }


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image source={require('./assets/VHGames.png')} style={{ width: 90, height: 130, marginLeft: 30, marginTop: 20 }} />
                <Text style={styles.textoHeader}>Lista</Text>
            </View>

        <View style={styles.main}>
            <View>
                <Image source={require('./assets/majoras.png')} style={{ width: 350, height: 197 }} />
                <View style={styles.infoBanner}>
                        <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginLeft: 20, marginTop: 10 }}>The Legend of Zelda: Majora's Mask</Text>
            </View>
                </View>

                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder='Adicionar novos jogos'
                        value={novoJogo}
                        onChangeText={setNovoJogo}
                    />
                    <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarJogo}>
                        <Text style={styles.textoBotaoAdicionar}>+</Text>
                    </TouchableOpacity>


                </View>

                <FlatList
                    data={listaJogos}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.itemLista}>
                            <Text style={styles.textoItem}>{item.texto}</Text>

                            <TouchableOpacity
                                style={styles.botaoRemover}
                                onPress={() => removerJogo(item.id)}>
                                    <Text style={styles.textoBotaoRemover}>X</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    ListEmptyComponent={() => (
                        <Text style={styles.textoVazio}>
                            Nenhum jogo no momento!!!
                        </Text>
                    )}

                ></FlatList>

        </View>


    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#111114',
    },
    header: {
        backgroundColor: '#09131F',
        height: 130,
        alignItems: 'center',
        flexDirection: 'row',
    },
    textoHeader: {
        color: '#FFFFFF',
        fontSize: 30,
        fontWeight: 'bold',
        marginLeft: 20,
    },
    main: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoBanner: {
        backgroundColor: '#1030A3',
        width: 350,
        height: 70,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
        justifyContent: 'center',
    },
    textoVazio: {
        color: '#ffff',
        fontSize: 18
    },
    inputContainer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    input: {
        width: 250,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 50,
        fontSize: 16,
    },
    botaoAdicionar: {
        width: 50,
        height: 50,
        backgroundColor: '#1030A3',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
});
