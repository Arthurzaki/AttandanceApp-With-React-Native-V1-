import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Home = () => {
    const presentCount = history.filter((item) => item.status === "Present").length;
    const absentCount = history.filter(( item ) => item.status === "Absent").length;
    const renderItem = ({ item }) => (
        <View style={styles.item}>

            <View>
                <Text style={styles.course}>{item.course}</Text>
                <Text style={styles.date}>{item.date}</Text>
            </View>

            <View style={styles.statusContainer}>
                <MaterialIcons 
                    name={item.status === "Present" ? "check" : "close"} 
                    size={16} 
                    color={item.status === "Present" ? "green" : "red"} 
                />
                <Text style={item.status === "Present" ? styles.present : styles.absent}>
                    {item.status}
                </Text>
            </View>
        </View>
        
    );
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>Attedance App</Text>
        
        <View style={styles.card}>
            <View style={styles.icon}>
                <MaterialIcons name="person" size={40} color="#555"/>
            </View>
            <View>
            <Text style={styles.name}>Fathur Zaki</Text>
            <Text>NIM : 0920240025</Text>
            <Text>Class : TRPL 2B</Text>
            </View>
        </View>

        <View style={styles.classCard}>
            <Text style={styles.subtitle}>Today's Class</Text>
            <Text>Mobile Programming</Text>
            <View style={styles.infoRow}>
                <MaterialIcons name="access-time" size={14} color="gray"/>
                <Text style={styles.infoText}>06.00 - 09.00</Text>
            </View>
                <View style={styles.infoRow}>
                <MaterialIcons name="location-on" size={14} color="gray"/>
                <Text style={styles.infoText}>Ruangan Rapat</Text>
            </View>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>CHECK IN</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.upClass}>
            <View style={styles.upcomingBadge}>
    <Text style={styles.upcomingBadgeText}>Upcoming</Text>
        </View>
            <Text style={styles.upcomingCourse}>Database System</Text>
            <View style={styles.infoRow}>
                <MaterialIcons name="access-time" size={14} color="#3A6FD8 "/>
                <Text style={styles.infoText}>07.00 - 16.00</Text>
            </View>
                <View style={styles.infoRow}>
                <MaterialIcons name="location-on" size={14} color="#3A6FD8 "/>
                <Text style={styles.infoText}>Lapangan Badminton</Text>
            </View>
        </View>
        
        <View style={styles.summClass}>
            <Text style={styles.subtitle}>Attandance Summary</Text>
            <Text>Present : {presentCount}</Text>
            <Text>Absent : {absentCount}</Text>
        </View>

        <Text style={styles.subtitle}>Attedance History</Text>
        <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            scrollEnabled={false}
            />
            </ScrollView>    
        </SafeAreaView>
       
    );
};

const history = [
    { id: "1", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "2", course: "Darabase System", date: "2026-03-02", status: "Present" },
    { id: "3", course: "Operating System", date: "2026-03-03", status: "Absent" },
    { id: "4", course: "Computer Network", date: "2026-03-04", status: "Present" },
    { id: "5", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "6", course: "Darabase System", date: "2026-03-02", status: "Present" },
    { id: "7", course: "Operating System", date: "2026-03-03", status: "Absent" },
    { id: "8", course: "Computer Network", date: "2026-03-04", status: "Present" },
    { id: "9", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "10", course: "Darabase System", date: "2026-03-02", status: "Present" },
    { id: "11", course: "Operating System", date: "2026-03-03", status: "Absent" },
    { id: "12", course: "Computer Network", date: "2026-03-04", status: "Present" },
    { id: "13", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "14", course: "Darabase System", date: "2026-03-02", status: "Present" },
    { id: "15", course: "Operating System", date: "2026-03-03", status: "Absent" },
    { id: "16", course: "Computer Network", date: "2026-03-04", status: "Present" },
    { id: "17", course: "Mobile Programming", date: "2026-03-01", status: "Present" },
    { id: "18", course: "Darabase System", date: "2026-03-02", status: "Present" },
    { id: "19", course: "Operating System", date: "2026-03-03", status: "Absent" },
    { id: "20", course: "Computer Network", date: "2026-03-04", status: "Present" },
    
]

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f5f5f5"
    },

    title: {
        fontSize: 24,
        fontWeight: "bold"
    },

    card: {
        flexDirection: "row",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20
    },

    icon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 15
    },

    name: {
        fontSize: 18,
        fontWeight: "bold"
    },
    
    classCard: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: "#007AFF"
    },

    subtitle:{
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 10
    },

    button: {
        marginTop: 10,
        backgroundColor: "#007AFF",
        padding: 10,
        borderRadius: 8,
        alignItems: "center"
    },

    buttonText: {
        color: "white"
    },

    content: {
        padding: 20,
        paddingBottom: 40
    },

    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        backgroundColor: "white",
        padding: 12,
        borderRadius: 8,
        marginBottom: 8
    },

    course: {
        fontSize: 16
    },

    date: {
        fontSize: 12,
        color: "gray"
    },

    present: {
        color: "green",
        fontWeight: "bold"
    },

    absent: {
        color : "red",
        fontWeight: "bold"
    },

    upClass: {
    backgroundColor: "white",  
    padding: 15,
    borderRadius: 14,
    marginBottom: 20,
    },

    summClass: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        marginBottom: 20
    },

    statusContainer: {
        flexDirection : "row",
        alignItems: "center",
    },
    
    infoRow:{
        flexDirection : "row",
        alignItems: "center",
        marginBottom: 4,
    },

    infoText: {
    color: "gray",
    fontSize : 14,
    marginLeft: 4,
},
upcomingBadge: {
    backgroundColor: "#C7D9FF",
    alignSelf: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 6,
},
upcomingBadgeText: {
    fontSize: 13,
    color: "#3A6FD8",
    fontWeight: "bold",
},

upcomingCourse: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#3A6FD8"
}

});
export default Home;