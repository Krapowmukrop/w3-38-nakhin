import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; 

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: "lightsalmon", // สีเมนูตอนที่เลือก
      headerShown: true, // แสดงชื่อหน้าด้านบน
    }}>
      {/* เมนูหน้าหลัก */}
      <Tabs.Screen
        name="index"
        options={{
          title: "หน้าแรก",
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />

      {/* เมนูหน้าคำนวณสี่เหลี่ยม */}
      <Tabs.Screen
        name="square"
        options={{
          title: "สี่เหลี่ยม",
          tabBarIcon: ({ color }) => <Ionicons name="square" size={24} color={color} />,
        }}
      />

      {/* เมนูหน้าคำนวณเปอร์เซ็นต์ */}
      <Tabs.Screen
        name="percentage"
        options={{
          title: "เปอร์เซ็นต์",
          tabBarIcon: ({ color }) => <Ionicons name="stats-chart" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}