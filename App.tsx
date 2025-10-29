import { StatusBar } from 'expo-status-bar';
import { use, useState } from 'react';
import { Alert, FlatList, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { calcularDivisores, toEnteroPositivo } from './utils/Funciones';
import CajaDivisor from './components/CajaDivisor';

export default function App() {

  const [texto, setTexto] = useState("")
  const [listaDivisores, setListaDivisores] = useState<Array<number>>([])
  const [modalVisible, setModalVisible] = useState(false)

  function aceptarPulsado() {

    const { exito, valor } = toEnteroPositivo(texto)

    if (!exito) {

      Alert.alert("Error", "Debe ser un numero positivooo")

    } else {

      const lista = calcularDivisores(valor)
      setListaDivisores(lista)
      setModalVisible(true)
    }

  }

  return (
    <View style={styles.contenedorPrincipal}>
      <View style={styles.fila}>

        <TextInput
          placeholder='Escribe un numero positivo'
          style={styles.cuadroTexto}
          value={texto}
          onChangeText={setTexto}
        ></TextInput>

        <Pressable
          onPress={aceptarPulsado}
          style={({ pressed }) => pressed ? [styles.boton, { opacity: 0.4 }] : styles.boton}>
          <Text style={styles.textoBoton}>Aceptar</Text>
        </Pressable>

        {

          modalVisible && (

            <Modal
              animationType={"slide"}
              transparent={true}>
              <Pressable onPress={() => setModalVisible(false)} style={styles.zonaSuperiorModal}></Pressable>
              <View style={styles.zonaInferiorModal}>
                <FlatList
                  data={listaDivisores}
                  renderItem={CajaDivisor}
                  keyExtractor={numero => numero.toString()}
                  numColumns={5}
                ></FlatList>
                </View>
            </Modal>

          )

        }

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: "#e6f0ff",
    padding: 30,
    rowGap: 20,
  },
  contenedorSecundario: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  botonPulsado: {
    flex: 1,
    backgroundColor: "#4a90e2",
    opacity: 0.6,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    shadowColor: "#4a90e2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  cuadroTexto: {
    flex: 3,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  fila: {
    flexDirection: "row",
    columnGap: 20,
    marginTop: 20,
  },
  boton: {
    flex: 1,
    backgroundColor: "#4a90e2",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    shadowColor: "#4a90e2",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  textoBoton: {
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  zonaInferiorModal: {
    position: "absolute",   // lo posiciona de forma fija sobre otros elementos
    bottom: 0,              // lo pega al borde inferior
    width: "100%",          // ocupa todo el ancho
    backgroundColor: "#fff", // fondo blanco
    borderTopLeftRadius: 24, // esquinas superiores redondeadas
    borderTopRightRadius: 24,
    paddingHorizontal: 24,  // espacio interno lateral
    paddingTop: 16,         // espacio interno superior
    paddingBottom: 32,      // espacio interno inferior
    alignItems: "center",   // centra horizontalmente el contenido
  },

  zonaSuperiorModal:{

    flex:1,
    backgroundColor:'rgba(0,0,0,0.1)'

  }
});
