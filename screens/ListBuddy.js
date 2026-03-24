import { View, Text, TextInput, FlatList } from "react-native";
import React, { useContext, useEffect, useState } from "react";
import { TodoContext, TodoList } from "../store/TodoContext";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ThemeContext } from "@react-navigation/native";

const ListBuddy = () => {
  const [todo, setTodo] = useState("");
  const todocontext = useContext(TodoContext);
  const todoList = useContext(TodoList);

  // ✅ Access the theme object from context
  const { colors } = useContext(ThemeContext);

  const handledelete = (id) => {
    todocontext.removeTodo(id);
  };

  useEffect(() => {
    const unsubList = todocontext.initList();
    return () => {
      unsubList.map((unsub) => unsub());
    };
  }, []);

  const addTodo = () => {
    if (todo.trim() === "") return;
    todocontext.add({
      todo,
    });
    setTodo("");
  };

  const List = ({ todo }) => {
    return (
      <View>
        <FlatList
          data={todo}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: colors.card, // 🟢 uses theme card color
                padding: 12,
                borderRadius: 8,
                marginVertical: 6,
                marginHorizontal: 10,
                borderWidth: 1,
                borderColor: colors.border, // 🟢 uses theme border color
              }}
            >
              <Text
                style={
                  item.completed
                    ? {
                        fontSize: 16,
                        color: colors.text,
                        flex: 1,
                        fontStyle: "italic",
                        opacity: 0.4,
                      }
                    : {
                        color: colors.text,
                        fontSize: 16,
                        flex: 1,
                      }
                }
              >
                {item.todo}
              </Text>
              <View style={{ flexDirection: "row", gap: 5 }}>
                <AntDesign
                  name="delete"
                  size={24}
                  color={colors.notification || "red"}
                  onPress={() => handledelete(item.id)}
                />
                <Ionicons
                  name="checkmark-done"
                  size={24}
                  color={colors.primary}
                  onPress={() => todocontext.toggleCompleted(item)}
                />
              </View>
            </View>
          )}
          keyExtractor={(item) => item.id}
          style={{
            marginTop: 30,
            backgroundColor: colors.background, // 🟢 background color from theme
            borderRadius: 10,
            padding: 10,
          }}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    );
  };

  return (
    <View
      style={{
        flex: 1,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
        backgroundColor: colors.background, // 🟢 base background color
      }}
    >
      <View
        style={{
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.primary, // 🟢 header background color
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "900",
            color: colors.text,
          }}
        >
          Todo List
        </Text>
        <TextInput
          value={todo}
          onChangeText={setTodo}
          style={{
            borderColor: colors.border,
            borderWidth: 1,
            borderRadius: 10,
            width: "90%",
            marginBottom: 10,
            color: colors.text,
            backgroundColor: colors.card,
            padding: 10,
          }}
          placeholderTextColor={colors.placeholder || "#888"}
          placeholder="Enter your todo"
          onSubmitEditing={addTodo}
        />
      </View>

      <View style={{ flex: 1, width: "100%", backgroundColor: colors.background }}>
        <List todo={todoList} />
      </View>
    </View>
  );
};

export default ListBuddy;
