import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Swiper from "react-native-swiper";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>
        Travel Gallery
      </Text>

      <Text style={styles.subtitle}>
        Explore beautiful places around the world
      </Text>

      <View style={styles.sliderContainer}>

        <Swiper
          autoplay={true}
          autoplayTimeout={4}
          activeDotColor="#22D4FF"
          dotColor="#777"
          loop={true}
          showsButtons={false}
        >

          <View style={styles.slide}>
            <Image
              source={{
                uri: "https://picsum.photos/800/400?random=1",
              }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <View style={styles.slide}>
            <Image
              source={{
                uri: "https://picsum.photos/800/400?random=2",
              }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <View style={styles.slide}>
            <Image
              source={{
                uri: "https://picsum.photos/800/400?random=3",
              }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

          <View style={styles.slide}>
            <Image
              source={{
                uri: "https://picsum.photos/800/400?random=4",
              }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>

        </Swiper>

      </View>
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1B1F2A",
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 20,
    marginLeft: 20,
  },

  subtitle: {
    color: "#B0B0B0",
    fontSize: 16,
    marginTop: 8,
    marginLeft: 20,
    marginBottom: 25,
  },

  sliderContainer: {
    width: "90%",
    height: 240,
    alignSelf: "center",
    borderRadius: 18,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },

    shadowOpacity: 0.3,
    shadowRadius: 10,

    elevation: 10,
  },

  slide: {
    flex: 1,
  },

  image: {
    width: "100%",
    height: "100%",
  },
});