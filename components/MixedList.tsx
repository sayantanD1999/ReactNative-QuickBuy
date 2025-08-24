import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import SearchInput from "./SearchInput";
import TextComp from "./TextComp";

const MixedList = ({ data, searchBar = true, onSelect = () => {} }: any) => {
  const [list, setList] = useState([]);

  useEffect(() => {
    setList(data);
  }, [data]);

  const searchedVal = (val: string) => {
    let filteredList = data.filter((item: any) => {
      console.log(item.value.toLowerCase());
      return item.value.toLowerCase().includes(val.toLowerCase());
    });

    setList(filteredList);
    if (val.length == 0) {
      setList(data);
    }
  };

  const selectOption = (item: any) => {
    onSelect(item);
  };

  const renderItem = ({ item }: any) => {
    if (item.type === "image") {
      return (
        <TouchableOpacity style={styles.imageContainer}>
          <Image source={{ uri: item.value }} style={styles.image} />
        </TouchableOpacity>
      );
    }

    if (item.type === "text") {
      return (
        <TouchableOpacity
          style={styles.textContainer}
          onPress={() => selectOption(item)}
        >
          <TextComp content={item.value} />
        </TouchableOpacity>
      );
    }

    return null;
  };

  return (
    <>
      {searchBar && <SearchInput onType={searchedVal} placeholder="Search" />}
      <FlatList
        data={list}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 10,
  },
  textContainer: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
  imageContainer: {
    marginBottom: 8,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    resizeMode: "cover",
  },
});

export default MixedList;
