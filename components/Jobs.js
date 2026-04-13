import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, FlatList, 
  TextInput, TouchableOpacity, SafeAreaView 
} from 'react-native';

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // The full list of jobs
  const fullJobList = [
  { id: '1', title: 'Frontend Developer', company: 'TechCorp', location: 'Chennai', salary: '₹6L - ₹12L' },
  { id: '2', title: 'Data Analyst', company: 'DataViz', location: 'Bangalore', salary: '₹8L - ₹15L' },
  { id: '3', title: 'UI/UX Designer', company: 'Creative', location: 'Chennai', salary: '₹5L - ₹10L' },
  { id: '4', title: 'Python Backend Engineer', company: 'AI Innovations', location: 'Remote', salary: '₹10L - ₹20L' },
  { id: '5', title: 'Software Tester', company: 'Global IT', location: 'Chennai', salary: '₹4L - ₹7L' },
  { id: '6', title: 'React Native Developer', company: 'AppWorks', location: 'Chennai', salary: '₹7L - ₹14L' },
  { id: '7', title: 'DevOps Engineer', company: 'CloudScale', location: 'Hyderabad', salary: '₹12L - ₹22L' },
  { id: '8', title: 'Full Stack Developer', company: 'NexGen Systems', location: 'Chennai', salary: '₹9L - ₹18L' },
  { id: '9', title: 'Machine Learning Engineer', company: 'DeepLogic', location: 'Bangalore', salary: '₹15L - ₹30L' },
  { id: '10', title: 'Technical Project Manager', company: 'FinTech Hub', location: 'Chennai', salary: '₹14L - ₹25L' },
  { id: '11', title: 'Cyber Security Analyst', company: 'SecureNet', location: 'Mumbai', salary: '₹10L - ₹18L' },
  { id: '12', title: 'Mobile App Designer', company: 'Pixel Studio', location: 'Chennai', salary: '₹6L - ₹11L' },
  { id: '13', title: 'QA Automation Lead', company: 'TestMasters', location: 'Pune', salary: '₹12L - ₹20L' },
  { id: '14', title: 'System Administrator', company: 'Legacy IT', location: 'Chennai', salary: '₹5L - ₹9L' },
  { id: '15', title: 'Cloud Architect', company: 'SkyHigh Solutions', location: 'Bangalore', salary: '₹25L - ₹45L' },
  { id: '16', title: 'Java Developer', company: 'Enterprise Pro', location: 'Chennai', salary: '₹8L - ₹16L' },
  { id: '17', title: 'Business Analyst', company: 'Global Insights', location: 'Hyderabad', salary: '₹7L - ₹13L' },
  { id: '18', title: 'Database Administrator', company: 'DataKeep', location: 'Chennai', salary: '₹9L - ₹15L' },
  { id: '19', title: 'Product Owner', company: 'Agile Flow', location: 'Remote', salary: '₹18L - ₹32L' },
  { id: '20', title: 'iOS Developer', company: 'Apple Partners', location: 'Chennai', salary: '₹10L - ₹19L' }
];

  // The list that actually gets displayed
  const [filteredJobs, setFilteredJobs] = useState(fullJobList);

  // --- Search Logic ---
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredJobs(fullJobList);
    } else {
      const filtered = fullJobList.filter(job => 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredJobs(filtered);
    }
  }, [searchQuery]); // Runs every time searchQuery changes

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchBar} 
          placeholder="Search by title, company, or city..." 
          value={searchQuery}
          onChangeText={(text) => setSearchQuery(text)} // Updates state on every keystroke
          clearButtonMode="while-editing" // Adds an 'X' to clear on iOS
        />
        {searchQuery.length > 0 && (
          <Text style={styles.resultsText}>
            Showing {filteredJobs.length} results
          </Text>
        )}
      </View>

      <FlatList
        data={filteredJobs}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No jobs found matching "{searchQuery}"</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.salary}>{item.salary}</Text>
            </View>
            <Text style={styles.company}>{item.company} • {item.location}</Text>
            <TouchableOpacity style={styles.btn} onPress={() => alert(`Applying to ${item.company}`)}>
              <Text style={styles.btnText}>Apply Now</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F1F5F9' },
  searchContainer: { padding: 15, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E2E8F0' },
  searchBar: { 
    backgroundColor: '#F8FAFC', 
    padding: 12, 
    borderRadius: 10, 
    borderWidth: 1, 
    borderColor: '#CBD5E1',
    fontSize: 16 
  },
  resultsText: { marginTop: 8, fontSize: 12, color: '#64748B', fontWeight: '600' },
  card: { backgroundColor: '#FFF', margin: 10, padding: 16, borderRadius: 12, elevation: 3, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1E293B', flex: 1 },
  salary: { fontSize: 14, color: '#10B981', fontWeight: 'bold' },
  company: { color: '#64748B', marginVertical: 6, fontSize: 15 },
  btn: { backgroundColor: '#3B82F6', marginTop: 12, padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold' },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { color: '#94A3B8', fontSize: 16 }
});

export default Jobs;