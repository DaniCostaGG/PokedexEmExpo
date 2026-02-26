import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  ActivityIndicator, 
  Alert, 
  ScrollView,
  ImageBackground
} from 'react-native';

const POKEMON_API_BASE_URL = 'https://pokeapi.co/api/v2/pokemon/';

export default function App() {
  const [numeroBusca, setNumeroBusca] = useState('');
  const [nomeBusca, setNomeBusca] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const buscarPokemon = async (query) => {
    if (!query) return;

    setCarregando(true);
    setPokemon(null);

    try {
      const response = await fetch(`${POKEMON_API_BASE_URL}${query.toLowerCase()}`);
      if (!response.ok) throw new Error('Pokémon não encontrado!');
      const data = await response.json();

      setPokemon({
        id: data.id,
        nome: data.name,
        imagem: data.sprites.front_default, // apenas front_default
        tipos: data.types.map(t => t.type.name).join(', '),
        altura: data.height / 10,
        peso: data.weight / 10,
      });

    } catch (err) {
      Alert.alert('Erro', err.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <ImageBackground 
      source={{uri: 'https://i.pinimg.com/originals/0b/8f/7f/0b8f7f3b04e54b7f21b37b61a35f9e5a.jpg'}} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        <ScrollView 
          style={styles.scrollContainer} 
          contentContainerStyle={styles.container} 
          showsVerticalScrollIndicator={false}
        >
          <Image 
            source={{ uri: 'https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png' }}
            style={styles.logo}
          />
          <Text style={styles.title}>Pokédex</Text>
          
          <View style={styles.pokemonDisplay}>
            {carregando && <ActivityIndicator size="large" color="#FFD700" />}
            
            {pokemon && (
              <View style={styles.pokemonCard}>
                <Image 
                  style={styles.pokemonImage} 
                  source={{ uri: pokemon.imagem }} 
                />
                <Text style={styles.detailText}>
                  Número: <Text style={styles.dataValue}>#{pokemon.id}</Text>
                </Text>
                <Text style={styles.detailText}>
                  Nome: <Text style={styles.dataValue}>{pokemon.nome.toUpperCase()}</Text>
                </Text>
                <Text style={styles.detailText}>
                  Tipo: <Text style={styles.dataValue}>{pokemon.tipos}</Text>
                </Text>
                <Text style={styles.detailText}>
                  Altura: <Text style={styles.dataValue}>{pokemon.altura} m</Text>
                </Text>
                <Text style={styles.detailText}>
                  Peso: <Text style={styles.dataValue}>{pokemon.peso} kg</Text>
                </Text>
              </View>
            )}

            {!carregando && !pokemon && (
              <Text style={styles.placeholderText}>
                Busque um Pokémon pelo número ou pelo nome!
              </Text>
            )}
          </View>

          <View style={styles.searchSection}>
            <TextInput
              style={styles.input}
              placeholder="Digite o número (ex: 25)"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={numeroBusca}
              onChangeText={setNumeroBusca}
            />
            <TouchableOpacity 
              style={styles.button} 
              onPress={() => { buscarPokemon(numeroBusca); setNomeBusca(''); }}
              disabled={carregando}
            >
              <Text style={styles.buttonText}>BUSCAR POR NÚMERO</Text>
            </TouchableOpacity>

            <TextInput
              style={[styles.input, { marginTop: 15 }]}
              placeholder="Digite o nome (ex: pikachu)"
              placeholderTextColor="#aaa"
              value={nomeBusca}
              onChangeText={setNomeBusca}
              autoCapitalize="none"
            />
            <TouchableOpacity 
              style={styles.button} 
              onPress={() => { buscarPokemon(nomeBusca); setNumeroBusca(''); }}
              disabled={carregando}
            >
              <Text style={styles.buttonText}>BUSCAR POR NOME</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)', // escurece o fundo
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
  },
  logo: {
    width: 140,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 20,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  pokemonDisplay: {
    width: '100%',
    minHeight: 330,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    borderRadius: 20,
    backgroundColor: 'rgba(40, 40, 40, 0.85)',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
    elevation: 6,
  },
  placeholderText: {
    fontSize: 16,
    color: '#ccc',
  },
  pokemonCard: {
    alignItems: 'center',
  },
  pokemonImage: {
    width: 160,
    height: 160,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  detailText: {
    fontSize: 17,
    marginTop: 4,
    fontWeight: '600',
    color: '#fff',
  },
  dataValue: {
    fontWeight: 'bold',
    color: '#FFD700',
  },
  searchSection: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  input: {
    width: '90%',
    height: 45,
    borderColor: '#555',
    borderWidth: 1,
    borderRadius: 25,
    paddingHorizontal: 20,
    marginBottom: 10,
    fontSize: 16,
    backgroundColor: '#1e1e1e',
    color: '#fff',
  },
  button: {
    width: '90%',
    height: 50,
    backgroundColor: '#3b4cca',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  buttonText: {
    color: '#FFD700',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
