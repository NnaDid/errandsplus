import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AxisSelectionModal from '../components/AxisSlectionModal';

const DeliveryAddress = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    street: '',
    landmark: '',
    state: 'Abuja',
    city: '',
    axis: '',
    additionalDirections: ''
  });

  const [errors, setErrors] = useState({});
  const [axisModalVisible, setAxisModalVisible] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.street.trim()) {
      newErrors.street = 'Street/Area Name is required';
    }
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City/Town is required';
    }
    if (!formData.axis.trim()) {
      newErrors.axis = 'Axis is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Handle form submission
      console.log('Form data:', formData);
    }
  };

  const handleAxisSelect = (selectedAxis) => {
    setFormData({ ...formData, axis: selectedAxis });
    if (errors.axis) {
      setErrors({ ...errors, axis: null });
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#0096FF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add delivery address</Text>
      </View>

      <ScrollView style={styles.formContainer}>
        {/* Previous fields remain the same */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Street/Area Name (Required)</Text>
          <TextInput
            style={[styles.input, errors.street && styles.inputError]}
            placeholder="e.g. Ajegunle Street"
            value={formData.street}
            onChangeText={(text) => setFormData({ ...formData, street: text })}
          />
          {errors.street && <Text style={styles.errorText}>{errors.street}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Landmark (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="E.g.Opposite ABC School"
            value={formData.landmark}
            onChangeText={(text) => setFormData({ ...formData, landmark: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>State (Required)</Text>
          <TouchableOpacity style={[styles.input, styles.selectInput]}>
            <Text>{formData.state}</Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>City/Town (Required)</Text>
          <TextInput
            style={[styles.input, errors.city && styles.inputError]}
            placeholder="City or Town"
            value={formData.city}
            onChangeText={(text) => setFormData({ ...formData, city: text })}
          />
          {errors.city && <Text style={styles.errorText}>{errors.city}</Text>}
        </View>

        {/* Updated Axis field with modal */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Axis (Required)</Text>
          <TouchableOpacity 
            style={[styles.input, styles.selectInput, errors.axis && styles.inputError]}
            onPress={() => setAxisModalVisible(true)}
          >
            <Text style={!formData.axis ? styles.placeholder : styles.selectedText}>
              {formData.axis || 'Select axis'}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666" />
          </TouchableOpacity>
          {errors.axis && <Text style={styles.errorText}>{errors.axis}</Text>}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Additional Directions (Optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="E.g. Third house on the left after the gate"
            value={formData.additionalDirections}
            onChangeText={(text) => setFormData({ ...formData, additionalDirections: text })}
            multiline
          />
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Save Address</Text>
      </TouchableOpacity>

      <AxisSelectionModal
        visible={axisModalVisible}
        onClose={() => setAxisModalVisible(false)}
        onSelect={handleAxisSelect}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  placeholder: {
    color: '#999',
  },
  selectedText: {
    color: '#000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 16,
    color: '#0096FF',
    marginLeft: 8,
  },
  formContainer: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ff0000',
  },
  errorText: {
    color: '#ff0000',
    fontSize: 12,
    marginTop: 4,
  },
  selectInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#0096FF',
    padding: 16,
    margin: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeliveryAddress;