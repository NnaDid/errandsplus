// components/AxisSelectionModal.js
import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const AXIS_OPTIONS = [
  // Residential Areas
  { id: '1', name: 'Maitama', type: 'residential' },
  { id: '2', name: 'Asokoro', type: 'residential' },
  { id: '3', name: 'Wuse 1', type: 'residential' },
  { id: '4', name: 'Wuse 2', type: 'residential' },
  { id: '5', name: 'Utako', type: 'residential' },
  { id: '6', name: 'Jabi', type: 'residential' },
  { id: '7', name: 'Garki', type: 'residential' },
  { id: '8', name: 'Gudu', type: 'residential' },
  { id: '9', name: 'Gwarimpa 1', type: 'residential' },
  { id: '10', name: 'Gwarimpa 2', type: 'residential' },
  { id: '11', name: 'Lugbe', type: 'residential' },
  { id: '12', name: 'Kubwa', type: 'residential' },
  { id: '13', name: 'Dutse', type: 'residential' },
  { id: '14', name: 'Bwari', type: 'residential' },
  { id: '15', name: 'Kado', type: 'residential' },
  { id: '16', name: 'Kuja', type: 'residential' },
  { id: '17', name: 'Gwagwalada', type: 'residential' },
  { id: '18', name: 'Guwri', type: 'residential' },
  { id: '19', name: 'Dei-dei', type: 'residential' },
  { id: '20', name: 'Sabori', type: 'residential' },
  { id: '21', name: 'Tugamaji', type: 'residential' },
  { id: '22', name: 'Katempe', type: 'residential' },
  { id: '23', name: 'Jahi', type: 'residential' },
  { id: '24', name: 'Mpape', type: 'residential' },
  { id: '25', name: 'Karu', type: 'residential' },
  { id: '26', name: 'Dawaki', type: 'residential' },
  { id: '27', name: 'Zuba', type: 'residential' },
  { id: '28', name: 'Hilltop Life Camp', type: 'residential' },

  // Landmarks & Tourist Attractions
  { id: '29', name: 'Zuma Rock', type: 'landmark' },
  { id: '30', name: 'Millennium Park', type: 'landmark' },
  { id: '31', name: 'Aso Rock', type: 'landmark' },
  { id: '32', name: 'National Church of Nigeria', type: 'landmark' },
  { id: '33', name: 'Abuja Arts and Crafts Village', type: 'landmark' },
  { id: '34', name: 'Abuja National Mosque', type: 'landmark' },
  { id: '35', name: 'Sarius Palmetum', type: 'landmark' },
  { id: '36', name: 'National Children\'s Park and Zoo', type: 'landmark' },
  { id: '37', name: 'Shehu Musa Yar\'adua Center', type: 'landmark' },
  { id: '38', name: 'Lokogoma Junction', type: 'landmark' }
].sort((a, b) => a.name.localeCompare(b.name));

const AxisSelectionModal = ({ visible, onClose, onSelect }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredAxis = AXIS_OPTIONS.filter(axis =>
    axis.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => {
        onSelect(item.name);
        onClose();
      }}
    >
      <Text style={styles.optionText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
            <Text style={styles.title}>Select Axis</Text>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search axis..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
            />
          </View>

          <FlatList
            data={filteredAxis}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 50,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  closeButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f5f5f5',
    margin: 16,
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  optionItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
  },
});

export default AxisSelectionModal;