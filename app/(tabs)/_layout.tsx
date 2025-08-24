import TopBar from "@/components/TopBar";
import { Tabs } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

export default function TabsLayout() {
  const { user } = useSelector((state: RootState) => state.auth);

  // if (!user) {
  //   return <Redirect href="/(auth)/signin" />;
  // }

  return (
    <>
      <Tabs screenOptions={{ headerShown: true, header: () => <TopBar /> }}>
        <Tabs.Screen name="dashboard" options={{ title: "Dashboard" }} />
        <Tabs.Screen name="myprofile" options={{ title: "My Profile" }} />
        <Tabs.Screen name="whishlist" options={{ title: "My Profile" }} />
        <Tabs.Screen name="cart" options={{ title: "My Profile" }} />
      </Tabs>
      {/* <Footer /> */}
    </>
  );
}
