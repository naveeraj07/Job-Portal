import { useState } from "react";
import { StyleSheet } from "react-native";
import { View,Text,Image, TextInput, Button } from "react-native";


export default function HelloWorld(){
    const [text, setText] = useState("");
    return(
        <View style={styles.container}>
            
            <Image source={{uri:"https://storage.googleapis.com/gd-prod/images/a910d418-7123-4bc4-aa3b-ef7e25e74ae6.60c498c559810aa0.webp"}} style={styles.image} />
            <View style={styles.search}>
                <TextInput value={text} onChangeText={setText} style={styles.input} placeholder="Search Google"/>
                <Button title="Search" style={styles.button}/>
            </View>
            
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
    image:{
        width:500,
        height:190,
        marginTop:150,
    },
    input:{
        height: 40,
        margin: 12,
        width:250,
        borderWidth: 1,
        padding: 10,
        borderRadius:10,
        
    },
    button:{
        color:"white",
        borderRadius:10

    },
    search:{
        flexDirection:"row",
        alignItems:"center"
    }

})