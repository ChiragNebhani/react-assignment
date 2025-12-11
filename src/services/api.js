import axios from 'axios';

const API_ENDPOINTS = {
  PROFILE: 'https://7q3k6vhat1.execute-api.ap-south-1.amazonaws.com/dev/profile',
  CREDIT_CARD: 'https://7q3k6vhat1.execute-api.ap-south-1.amazonaws.com/dev/card/credit'
};

export const fetchProfileData = async () => {
  try {
    const response = await axios.post(API_ENDPOINTS.PROFILE, {
      count: 150,
      country_code: "en_IN",
      aadhar: true,
      dl: true,
      credit: true,
      debit: true,
      pan: true,
      passport: true,
      ssn: false
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching profile data:', error);
    throw error;
  }
};

export const fetchCreditCardData = async () => {
  try {
    const response = await axios.post(API_ENDPOINTS.CREDIT_CARD, {
      count: 250,
      country_code: "en_IN"
    });
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching credit card data:', error);
    throw error;
  }
};

export const fetchCombinedData = async () => {
  try {
    const [profileData, creditCardData] = await Promise.all([
      fetchProfileData(),
      fetchCreditCardData()
    ]);

    const normalizedProfileData = (Array.isArray(profileData) ? profileData : []).map(item => ({
      ...item,
      data_type: 'Profile'
    }));

    const normalizedCreditData = (Array.isArray(creditCardData) ? creditCardData : []).map(item => ({
      ...item,
      data_type: 'Credit Card'
    }));

    const combinedData = [
      ...normalizedProfileData,
      ...normalizedCreditData
    ];

    return combinedData;
  } catch (error) {
    console.error('Error fetching combined data:', error);
    throw error;
  }
};
