import { useRouter } from "expo-router";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.mainTitle}>App คำนวณสารพัดนึก</Text>
        <Text style={styles.subTitle}>เลือกโปรแกรมที่ต้องการ</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* ปุ่มไปหน้าสี่เหลี่ยม */}
        <TouchableOpacity 
          style={[styles.button, styles.btnSquare]} 
          onPress={() => router.navigate('/square')}
        >
          <Text style={styles.buttonText}>📐 คำนวณพื้นที่สี่เหลี่ยม</Text>
        </TouchableOpacity>

        {/* ปุ่มไปหน้าเปอร์เซ็นต์ */}
        <TouchableOpacity 
          style={[styles.button, styles.btnPercent]} 
          onPress={() => router.navigate('/percentage')}
        >
          <Text style={styles.buttonText}>% คำนวณเปอร์เซ็นต์</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5", // เปลี่ยนพื้นหลังให้อ่อนลงดูสบายตา
    justifyContent: "center",
    alignItems: "center",
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: "#666",
  },
  menuContainer: {
    width: '80%',
    gap: 20, // เว้นระยะห่างระหว่างปุ่ม
  },
  button: {
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // เงาสำหรับ Android
  },
  btnSquare: {
    backgroundColor: "lightsalmon", // สีเดิมที่คุณชอบ
  },
  btnPercent: {
    backgroundColor: "#4facfe", // สีฟ้าสำหรับเปอร์เซ็นต์
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  }
});