import { TextInput, View, Text, StyleSheet } from "react-native";

type Props = {
  placeholder: string;
  onChange: (text: string) => void;
  value: string;
};

export default function CustomInput({ placeholder, onChange, value }: Props) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "80%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 15,
  },
});