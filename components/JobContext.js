import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const JobContext = createContext();

export const JobProvider = ({ children }) => {
  const [appliedJobs, setAppliedJobs] = useState([]);

  
  useEffect(() => {
    loadStoredJobs();
  }, []);

  const loadStoredJobs = async () => {
    try {
      const saved = await AsyncStorage.getItem('applied_list');
      if (saved) setAppliedJobs(JSON.parse(saved));
    } catch (e) { console.error("Load Error", e); }
  };

  
  const applyForJob = async (job) => {
    
    if (!job) return;

    const jobWithDate = {
      ...job,
      appliedDate: new Date().toLocaleDateString('en-IN'),
    };

    
    const alreadyApplied = appliedJobs.find(
      item => (item._id || item.id) === (job._id || job.id)
    );

    if (!alreadyApplied) {
      const newList = [jobWithDate, ...appliedJobs];
      setAppliedJobs(newList);
      try {
        await AsyncStorage.setItem('applied_list', JSON.stringify(newList));
      } catch (e) { 
        console.error("Save Error", e); 
      }
    }
  };

  return (
    <JobContext.Provider value={{ appliedJobs, applyForJob }}>
      {children}
    </JobContext.Provider>
  );
};