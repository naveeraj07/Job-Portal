import React, { useContext } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView } from 'react-native';
import { JobContext } from './JobContext'; // Adjust path if necessary

export default function Appliedjobs() {
    
    const { appliedJobs } = useContext(JobContext);

    const renderItem = ({ item }) => (
        <View style={styles.jobCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.jobTitle} numberOfLines={1}>
                    {item.title || "Position"}
                </Text>
                <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>Applied</Text>
                </View>
            </View>
            
            
            <Text style={styles.companyName}>
                {item.owner?.companyName || item.company || "Direct Employer"}
            </Text>
            
            <View style={styles.cardFooter}>
                <Text style={styles.locationText}>
                    📍 {item.locationAddress || item.location || "Remote"}
                </Text>
                <Text style={styles.dateText}>
                    📅 {item.appliedDate || "Just now"}
                </Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            
            <View style={styles.header}>
                <Text style={styles.title}>Application History</Text>
                <Text style={styles.subtitle}>
                    {appliedJobs.length > 0 
                        ? `You have applied to ${appliedJobs.length} positions` 
                        : "No recent activity found."}
                </Text>
            </View>

            
            <FlatList
                data={appliedJobs}
                keyExtractor={(item, index) => (item._id || item.id || index).toString()}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>Start applying to see your history here!</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC', 
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    subtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
    },
    listContent: {
        padding: 20,
    },
    jobCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        elevation: 3, 
        shadowColor: '#000', 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    jobTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1E293B',
        flex: 1,
        marginRight: 10,
    },
    statusBadge: {
        backgroundColor: '#E0F2FE', 
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    statusText: {
        fontSize: 11,
        color: '#0369A1',
        fontWeight: '700',
        textTransform: 'uppercase',
    },
    companyName: {
        fontSize: 15,
        color: '#3B82F6', 
        fontWeight: '600',
        marginTop: 4,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 15,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    locationText: {
        fontSize: 13,
        color: '#64748B',
    },
    dateText: {
        fontSize: 13,
        color: '#94A3B8',
        fontStyle: 'italic',
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 50,
        paddingHorizontal: 40,
    },
    emptyText: {
        color: '#94A3B8',
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
    }
});