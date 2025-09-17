import api from '../axios';

const TxnService = {

  fund: async (data) => {
    try {
      const response = await api.post('wallet/fundwallet.php', data);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw error.response.data;
      } else if (error.request) {
        throw { error: 'No response from server. Please check your connection.' };
      } else {
        throw { error: 'Failed to send request. Please try again.' };
      }
    }
  },

 
  verify: async (reference, userid) => {
    try {
      const response = await api.get(`wallet/verify.php?reference=${reference}&userid=${userid}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw error.response.data;
      } else if (error.request) {
        throw { error: 'No response from server. Please check your connection.' };
      } else {
        throw { error: 'Failed to send request. Please try again.' };
      }
    }
  },

  getBalance: async ( userid ) => {
    try {
      const response  = await api.post('wallet/balance.php', {id:userid});
      return response.data;
    } catch (error) {
      if (error.response) { 
        throw error.response.data;
      } else if (error.request) { 
        throw { error: 'No response from server. Please check your connection.' };
      } else { 
        throw { error: 'Failed to send request. Please try again.' };
      }
    }
  },

  getMyTxns: async (userid) => {
    try {
      const response = await api.get(`transactions/list.php?userId=${userid}`);
      return response.data;
    } catch (error) {
      if (error.response) {
        throw error.response.data;
      } else if (error.request) {
        throw { error: 'No response from server. Please check your connection.' };
      } else {
        throw { error: 'Failed to send request. Please try again.' };
      }
    }
  },

};

export { TxnService };