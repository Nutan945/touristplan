const axios = require('axios');

const options = {
  method: 'GET',
  url: 'https://irctc1.p.rapidapi.com/api/v3/getLiveStation',
  params: {
    fromStationCode: 'NDLS',  // ✅ Required
    hours: '1'
  },
  headers: {
    'x-rapidapi-key': 'f8f773f017mshe0e277b752eb4e8p1bc403jsn05c2b1ce6f77',
    'x-rapidapi-host': 'irctc1.p.rapidapi.com'
  }
};

async function fetchData() {
  try {
    const response = await axios.request(options);
    console.log(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

fetchData();
