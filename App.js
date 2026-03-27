import { useState } from 'react';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity, FlatList } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import * as ImagePicker from 'expo-image-picker';

export default function App() {

    const [novoJogo, setNovoJogo] = useState('');

    const [listaJogos, setListaJogos] = useState([])

    const adicionarJogo = () => {

        if (novoJogo.trim() === '') return;

        const jogosObjeto = {
            id: String(Date.now()),
            nome: novoJogo,
            imagem: null,
        }

        setListaJogos([...listaJogos, jogosObjeto]);

        setNovoJogo('');
    }

    const removerJogo = (id) => {
        const listaFiltrada = listaJogos.filter(item => item.id !== id)
        setListaJogos(listaFiltrada);
    }

    const escolherImagem = async (id) => {
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissao.granted) {
            alert('Permissão necessária!');
            return;
        }

        const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!resultado.canceled) {
            const novaLista = listaJogos.map((jogo) => {
                if (jogo.id === id) {
                    return { ...jogo, imagem: resultado.assets[0].uri };
                }
                return jogo;
            });

            setListaJogos(novaLista);
        }
    };


    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={require('./assets/VHGames.png')}
                    style={{ width: 90, height: 130, marginLeft: 30, marginTop: 20 }}
                />
                <Text style={styles.textoHeader}>Lista</Text>
            </View>

            <View style={styles.main}>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Adicionar novos jogos"
                        value={novoJogo}
                        onChangeText={setNovoJogo}
                    />
                    <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarJogo}>
                        <Text style={styles.textoBotaoAdicionar}>
                            <FontAwesome name="plus" size={18} color="white" />
                        </Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={listaJogos}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <View style={styles.itemLista}>
                            <TouchableOpacity style={styles.fotoTexto}>
                                <TouchableOpacity
                                    style={styles.quadradoImagem}
                                    onPress={() => escolherImagem(item.id)}>
                                    {item.imagem ? (
                                        <Image
                                            source={{ uri: item.imagem }}
                                            style={styles.imagemJogo}
                                        />
                                    ) : (
                                        <FontAwesome name="image" size={20} color="white" />
                                    )}
                                </TouchableOpacity>

                                <Text style={styles.textoItem}>{item.nome}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.botaoRemover}
                                onPress={() => removerJogo(item.id)}>
                                <FontAwesome name="close" size={24} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}
                    ListEmptyComponent={() => (
                        <Text style={styles.textoVazio}>Nenhum jogo no momento!!!</Text>
                    )}
                />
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
    inputContainer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    input: {
        width: 250,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingHorizontal: 10,
        height: 55,
        fontSize: 16,
    },
    botaoAdicionar: {
        width: 55,
        height: 55,
        backgroundColor: '#1030A3',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
    },
    textoItem: {
        color: 'white',
        fontSize: 17,
    },
    itemLista: {
        backgroundColor: 'red',
        marginTop: 15,
        width: 320,
        height: 85,
        borderRadius: 15,
        backgroundColor: '#09131F',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    quadradoImagem: {
        width: 70,
        height: 70,
        backgroundColor: '#444',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
    },

    imagemJogo: {
        width: 70,
        height: 70,
        borderRadius: 8,
    },
    fotoTexto: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        width: 250
    }
});
