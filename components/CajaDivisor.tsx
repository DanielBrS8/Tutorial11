import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type CajaDivisorProps = {

    item:number

}

export default function CajaDivisor({ item }:CajaDivisorProps) {
    return (
        <View style={styles.contenedor}>
            <Text style={styles.texto}>{item}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    contenedor: {

        width: 70,
        height: 50,
        backgroundColor: "red",
        borderRadius: 15,
        margin: 3

    },

    texto: {

        color: "white",
        fontSize: 18,
        margin: "auto"
    }

})