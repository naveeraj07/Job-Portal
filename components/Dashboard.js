import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';

export default function Dashboard() {

    const jobs = [
    { id: "1", title: "Frontend Developer", company: "TechFlow", date: "06 Apr 2026", location: "Remote" },
    { id: "2", title: "React Native Developer", company: "MobileFirst", date: "03 Apr 2026", location: "Chennai, India" },
    { id: "3", title: "Backend Developer", company: "DataStack", date: "01 Apr 2026", location: "Bangalore, India" },
    { id: "4", title: "Full Stack Engineer", company: "CloudScale", date: "28 Mar 2026", location: "Hybrid" },
    { id: "5", title: "UI/UX Designer", company: "CreativeEdge", date: "25 Mar 2026", location: "Remote" },
    { id: "6", title: "DevOps Engineer", company: "SecureOps", date: "20 Mar 2026", location: "Mumbai, India" },
    { id: "7", title: "Mobile UI Architect", company: "AppVantage", date: "15 Mar 2026", location: "Hyderabad, India" },
    { id: "8", title: "Python Developer", company: "AI Insights", date: "10 Mar 2026", location: "Remote" },
    { id: "9", title: "Data Scientist", company: "MetricBase", date: "05 Mar 2026", location: "Chennai, India" },
    { id: "10", title: "QA Automation Engineer", company: "BugFree", date: "01 Mar 2026", location: "Hybrid" },
    { id: "11", title: "Product Manager", company: "Visionary", date: "28 Feb 2026", location: "San Francisco" },
    { id: "12", title: "iOS Developer", company: "Swiftly", date: "25 Feb 2026", location: "Remote" },
    { id: "13", title: "Android Developer", company: "DroidWorks", date: "22 Feb 2026", location: "Delhi, India" },
    { id: "14", title: "Security Analyst", company: "CyberShield", date: "18 Feb 2026", location: "Pune, India" },
    { id: "15", title: "Cloud Architect", company: "AzureWay", date: "15 Feb 2026", location: "Remote" },
    { id: "16", title: "Project Manager", company: "AgileFlow", date: "10 Feb 2026", location: "Chennai, India" },
    { id: "17", title: "HR Generalist", company: "PeopleFirst", date: "05 Feb 2026", location: "Bangalore, India" },
    { id: "18", title: "Marketing Specialist", company: "BrandBoost", date: "02 Feb 2026", location: "Remote" },
    { id: "19", title: "Node.js Developer", company: "ServerSide", date: "30 Jan 2026", location: "Hybrid" },
    { id: "20", title: "Solution Architect", company: "EliteSystems", date: "25 Jan 2026", location: "Mumbai, India" }
];

    const renderItem = ({ item }) => (
        <View style={styles.jobCard}>
            <Text style={styles.jobTitle}>{item.title}</Text>
            <Text style={styles.jobMeta}>
                Applied on {item.date}
            </Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Job Portal Dashboard</Text>

            <Text style={styles.sectionTitle}>Applied Jobs</Text>

            <FlatList
                data={jobs}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        paddingHorizontal: 16,
        paddingTop: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#102133',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#102133',
        marginBottom: 10,
    },
    jobCard: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
    },
    jobTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#102133',
    },
    jobMeta: {
        fontSize: 13,
        color: '#5A6B7D',
        marginTop: 4,
    },
});