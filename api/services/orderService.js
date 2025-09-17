import api from '../axios';

const OrderService = {
placeOrder: async ( data ) => {
    try {
      const response  = await api.post('order/create.php', JSON.stringify( data ) );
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
  placeBuyBulBulkOrder: async ( data ) => {
    try {
      const response  = await api.post('order/bulkbuy.php', JSON.stringify( data ) );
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
  getMyOrders: async (userid) => {
    try {
      const response = await api.get(`order/list.php?userId=${userid}`);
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

export { OrderService };