import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router"; // เพิ่มเพื่อทำปุ่มย้อนกลับแบบ Custom ได้ถ้าต้องการ

export default function Square() {
  // width = กว้าง, length = ยาว
  // สูตร: กว้าง * ยาว
  const [width, setWidth] = useState(0);
  const [length, setLength] = useState(0); // แก้คำผิดจาก lenght เป็น length
  const [area, setArea] = useState(0);

  function calSquare() {
    let result = width * length;
    setArea(result);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>
      
      {/* ส่วนแสดงผลลัพธ์ */}
      <View style={styles.resultBox}>
        <Text style={styles.resultText}>
          กว้าง {width} x ยาว {length}
        </Text>
        <Text style={styles.resultValue}>
          พื้นที่คือ: {area} ตร.ซม.
        </Text>
      </View>

      {/* Input กว้าง */}
      <Text style={styles.label}>ความกว้าง (ซม.)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="กรอกความกว้าง"
        keyboardType="numeric" // บังคับคีย์บอร์ดตัวเลข
        value={width === 0 ? "" : width.toString()}
        onChangeText={(w) => setWidth(Number(w))}
      />

      {/* Input ยาว */}
      <Text style={styles.label}>ความยาว (ซม.)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="กรอกความยาว"
        keyboardType="numeric"
        value={length === 0 ? "" : length.toString()}
        onChangeText={(l) => setLength(Number(l))}
      />

      {/* ปุ่มคำนวณ */}
      <TouchableOpacity style={styles.calcButton} onPress={calSquare}>
        <Text style={styles.btnText}>คำนวณ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    paddingTop: 50, // ดันลงมาจากขอบบน
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 30,
    color: "#333",
  },
  resultBox: {
    backgroundColor: "#f0f0f0",
    width: "100%",
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    alignItems: "center",
  },
  resultText: {
    fontSize: 16,
    color: "#555",
  },
  resultValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "lightsalmon",
    marginTop: 5,
  },
  label: {
    alignSelf: 'flex-start',
    marginLeft: '10%',
    marginBottom: 5,
    fontSize: 14,
    color: '#666',
  },
  textInput: {
    borderWidth: 1,
    width: "80%",
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  calcButton: {
    marginTop: 10,
    backgroundColor: "lightsalmon",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  btnText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  }
});