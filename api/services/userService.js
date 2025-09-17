
import api from '../axios'; 

const UserProducts = {
  getAll: async () => {
    try {
      const response = await api.get('product/list.php' );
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
const UserCategory = {
  getAll: async () => {
    try {
      const response  = await api.get('admin/category/list.php' );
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

const UserAxes = {
  getAll: async () => {
    try {
      const response  = await api.get('location/list.php' );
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

 


export {
    UserProducts,
    UserCategory,
    UserAxes,
    UserWallet, 
}