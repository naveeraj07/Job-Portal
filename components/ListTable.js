import { FlatList, Text, View, StyleSheet } from "react-native";

export default function ListTable({data}) {
  

  return (
    <View style={styles.container}>
      
      <View style={[styles.row]}>
        <Text style={[styles.cell,styles.id]}>ID</Text>
        <Text style={[styles.cell,styles.name]}>Name</Text>
        <Text style={[styles.cell,styles.age]}>Age</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.row,styles.header]}>
            <Text style={[styles.cell,styles.id]}>{item.id}</Text>
            <Text style={[styles.cell,styles.name]}>{item.name}</Text>
            <Text style={[styles.cell,styles.age]}>{item.age}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    borderWidth: 1
  },
  row: {
    flexDirection: "row"
  },
  cell: {
    borderWidth: 1,
    padding: 10,
    textAlign: "center"
  },


  id: { width: 60 },
  name: { width: 150 },
  age: { width: 80 }
});