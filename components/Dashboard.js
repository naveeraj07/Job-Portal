import React, { useState, useEffect, useContext } from 'react';
import { 
  StyleSheet, Text, View, FlatList, 
  TextInput, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert 
} from 'react-native';
import axios from 'axios';
import { JobContext } from './JobContext'; // Ensure this path matches your file structure

const Dashboard = () => {
  const { applyForJob } = useContext(JobContext);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [allJobs, setAllJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  
  const fetchJobs = async (pageNum, shouldRefresh = false) => {
    try {
      if (pageNum === 1 && !shouldRefresh) setLoading(true);
      
      const response = await axios.get(
        'https://api.joinrise.io/api/v1/jobs/public', 
        {
          params: {
            page: pageNum,
            limit: 20,
            sort: 'asc',
            sortedBy: 'createdAt',
            includeDescription: true,
          }
        }
      );

      const newJobs = response.data?.result?.jobs || [];
      
      const updatedList = shouldRefresh ? newJobs : [...allJobs, ...newJobs];
      
      setAllJobs(updatedList);
      setFilteredJobs(updatedList);
    } catch (error) {
      console.error("Axios Error:", error);
      Alert.alert("Error", "Could not load jobs. Please check your internet.");
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchJobs(1);
  }, []);

  
  const handleLoadMore = () => {
    if (!loading && allJobs.length > 0) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchJobs(nextPage);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setPage(1);
    fetchJobs(1, true);
  };

  
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (query === '') {
      setFilteredJobs(allJobs);
    } else {
      const filtered = allJobs.filter(job => 
        job.title?.toLowerCase().includes(query) || 
        job.owner?.companyName?.toLowerCase().includes(query)
      );
      setFilteredJobs(filtered);
    }
  }, [searchQuery, allJobs]);

  
  const renderJobItem = ({ item }) => {
    const minSal = item.descriptionBreakdown?.salaryRangeMinYearly;
    const maxSal = item.descriptionBreakdown?.salaryRangeMaxYearly;
    
    
    const salaryDisplay = (minSal && maxSal) 
      ? `₹${minSal} - ₹${maxSal}` 
      : "Competitive";

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <View style={[styles.salaryBadge, { backgroundColor: (minSal && maxSal) ? '#ECFDF5' : '#F1F5F9' }]}>
            <Text style={[styles.salaryText, { color: (minSal && maxSal) ? '#059669' : '#64748B' }]}>
              {salaryDisplay}
            </Text>
          </View>
        </View>

        <Text style={styles.company}>
          <Text style={styles.companyName}>{item.owner?.companyName || "Unknown Company"}</Text> • {item.locationAddress || "Remote"}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{item.type || "Full-Time"}</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.applyBtn} 
            onPress={() => {
              applyForJob(item);
              Alert.alert("Success", "Application sent! Check your History tab.");
            }}
          >
            <Text style={styles.applyBtnText}>Apply Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchBar} 
          placeholder="Search roles or companies..." 
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {loading && page === 1 ? (
        <View style={styles.centerLoader}>
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text style={styles.loadingText}>Fetching latest jobs...</Text>
        </View>
      ) : (
        <FlatList
          data={filteredJobs}
          keyExtractor={(item, index) => (item._id || index.toString()) + index}
          renderItem={renderJobItem}
          onRefresh={handleRefresh}
          refreshing={isRefreshing}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.3}
          contentContainerStyle={styles.listPadding}
          ListFooterComponent={
            loading && page > 1 ? (
              <ActivityIndicator color="#3B82F6" style={{ marginVertical: 20 }} />
            ) : <View style={{ height: 20 }} />
          }
          ListEmptyComponent={
            !loading && <Text style={styles.emptyText}>No jobs found matching your search.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  searchContainer: { 
    padding: 15, 
    backgroundColor: '#FFF', 
    borderBottomWidth: 1, 
    borderBottomColor: '#E2E8F0',
    elevation: 2 
  },
  searchBar: { 
    backgroundColor: '#F8FAFC', 
    padding: 12, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#CBD5E1',
    color: '#1E293B'
  },
  listPadding: { paddingBottom: 20 },
  card: { 
    backgroundColor: '#FFF', 
    marginHorizontal: 15, 
    marginTop: 15, 
    padding: 16, 
    borderRadius: 12, 
    elevation: 3, 
    shadowColor: '#000', 
    shadowOpacity: 0.08, 
    shadowRadius: 4 
  },
  cardHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'flex-start',
    marginBottom: 8
  },
  title: { fontSize: 17, fontWeight: 'bold', color: '#1E293B', flex: 1, marginRight: 10 },
  salaryBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  salaryText: { fontSize: 11, fontWeight: 'bold' },
  company: { color: '#64748B', fontSize: 14, marginBottom: 12 },
  companyName: { fontWeight: '600', color: '#3B82F6' },
  cardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12
  },
  typeBadge: { backgroundColor: '#EFF6FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  typeText: { color: '#3B82F6', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase' },
  applyBtn: { backgroundColor: '#3B82F6', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8 },
  applyBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  centerLoader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { marginTop: 10, color: '#64748B', fontSize: 14 },
  emptyText: { textAlign: 'center', marginTop: 40, color: '#94A3B8', fontSize: 16 }
});

export default Dashboard;