import { useState } from "react";
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from "react-native";

export default function Percentage() {
  // สูตร: (ส่วน / ทั้งหมด) * 100
  // ตัวอย่าง: 25 / 200 = 12.5%
  const [part, setPart] = useState(0);   // ค่าส่วน (ตัวตั้ง)
  const [total, setTotal] = useState(0); // ค่าทั้งหมด (ตัวหาร)
  const [percent, setPercent] = useState(0);

  function calPercent() {
    // ป้องกันการหารด้วย 0
    if (total === 0) {
      setPercent(0);
      return;
    }
    
    // คำนวณตามสูตร
    let result = (part / total) * 100;
    
    // ปัดทศนิยม 2 ตำแหน่งเพื่อให้สวยงาม (optional)
    // result = parseFloat(result.toFixed(2)); 
    
    setPercent(result);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>คำนวณเปอร์เซ็นต์ (%)</Text>
      
      <View style={styles.resultBox}>
         <Text style={styles.resultText}>
          {part} จาก {total} คิดเป็น
        </Text>
        <Text style={styles.resultValue}>
          {percent} %
        </Text>
      </View>

      {/* Input ส่วน (Part) */}
      <Text style={styles.label}>จำนวนส่วน (Part)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="เช่น 25"
        keyboardType="numeric"
        value={part === 0 ? "" : part.toString()}
        onChangeText={(text) => setPart(Number(text))}
      />

      <Text style={styles.operator}>หารด้วย (/)</Text>

      {/* Input ทั้งหมด (Total) */}
      <Text style={styles.label}>จำนวนทั้งหมด (Total)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="เช่น 200"
        keyboardType="numeric"
        value={total === 0 ? "" : total.toString()}
        onChangeText={(text) => setTotal(Number(text))}
      />

      <TouchableOpacity style={styles.calcButton} onPress={calPercent}>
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
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 30,
    color: "#333",
  },
  resultBox: {
    backgroundColor: "#e3f2fd", // สีฟ้าอ่อน
    width: "100%",
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#bbdefb"
  },
  resultText: {
    fontSize: 16,
    color: "#555",
  },
  resultValue: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1976d2", // สีน้ำเงินเข้ม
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
    borderColor: "#90caf9", // ขอบสีฟ้า
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  operator: {
    fontSize: 14,
    color: "#999",
    marginVertical: 5,
  },
  calcButton: {
    marginTop: 20,
    backgroundColor: "#4facfe", // ปุ่มสีฟ้าสดใส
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