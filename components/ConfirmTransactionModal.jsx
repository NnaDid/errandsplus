import React, { useState, useMemo, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import Checkbox from 'expo-checkbox';
import ErrandModal from './ErrandModal';

const ConfirmTransactionModal = ({ visible, onClose, cartTotal, itemCount }) => {
  const [isExpressDelivery, setIsExpressDelivery] = useState(false);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [isErrandModalVisible, setIsErrandModalVisible] = useState(false);

  const handlePay = () => {
    setIsErrandModalVisible(true); // Show ErrandModal
  };

  const [grandTotal, setGrandTotal] = useState(cartTotal + 2500);     // Initial total with delivery fee

  const deliveryFee = 2500;
  const deliveryDate = '13 May 2024';

  // Get available time slots based on current time
  const availableTimeSlots = useMemo(() => {
    const now = new Date();
    const isBeforeThreePM = now.getHours() < 15;

    if (isBeforeThreePM) {
      return [
        { id: 1, time: '10:00 AM - 12:00 PM today', additionalFee: 1000 },
        { id: 2, time: '12:00 PM - 02:00 PM today', additionalFee: 1500 },
        { id: 3, time: '02:00 PM - 04:00 PM today', additionalFee: 2000 },
        { id: 4, time: '04:00 PM - 06:00 PM today', additionalFee: 2500 },
      ];
    } else {
      // Next day delivery slots
      return [
        { id: 5, time: '09:00 AM - 11:00 AM (Next Day)', additionalFee: 500 },
        { id: 6, time: '11:00 AM - 01:00 PM (Next Day)', additionalFee: 1000 },
        { id: 7, time: '01:00 PM - 03:00 PM (Next Day)', additionalFee: 1500 },
        { id: 8, time: '03:00 PM - 05:00 PM (Next Day)', additionalFee: 2000 },
      ];
    }
  }, []);

  // Update grand total when express delivery or time slot changes
  useEffect(() => {
    let total = cartTotal + deliveryFee;
    if (isExpressDelivery && selectedTimeSlot) {
      total += selectedTimeSlot.additionalFee;
    }
    setGrandTotal(total);
  }, [isExpressDelivery, selectedTimeSlot, cartTotal, deliveryFee]);

  return (
    <>
        <Modal
        visible={visible}
        transparent={true}
        animationType="slide"
        onRequestClose={onClose} // Allows closing the modal on Android back button
        >
        <TouchableWithoutFeedback onPress={onClose}>
            <View style={styles.modalBackdrop}>
            <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
                <ScrollView contentContainerStyle={styles.scrollViewContent}>
                    <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Confirm transaction</Text>

                    <View style={styles.detailsContainer}>
                        <Text style={styles.itemCount}>Total items bought: {itemCount} items</Text>

                        <View style={styles.costRow}>
                        <Text style={styles.costLabel}>Items cost:</Text>
                        <Text style={styles.costValue}>₦{cartTotal.toLocaleString()}</Text>
                        </View>

                        <View style={styles.costRow}>
                        <Text style={styles.costLabel}>Delivery fee:</Text>
                        <Text style={styles.costValue}>₦{deliveryFee.toLocaleString()}</Text>
                        </View>

                        <View style={styles.costRow}>
                        <Text style={styles.costLabel}>Delivery date:</Text>
                        <Text style={styles.costValue}>{deliveryDate}</Text>
                        </View>

                        <View style={styles.expressDeliveryContainer}>
                        <Checkbox
                            value={isExpressDelivery}
                            onValueChange={setIsExpressDelivery}
                            color={isExpressDelivery ? '#0096FF' : undefined}
                            style={styles.checkbox}
                        />
                        <Text style={styles.expressDeliveryText}>Make express delivery</Text>
                        </View>

                        {isExpressDelivery && (
                        <View style={styles.timeSelectionContainer}>
                            <Text style={styles.timeSelectionLabel}>Select preferred express delivery time:</Text>
                            <ScrollView style={styles.timeSlotList}>
                            {availableTimeSlots.map((slot) => (
                                <TouchableOpacity
                                key={slot.id}
                                style={[
                                    styles.timeSlot,
                                    selectedTimeSlot?.id === slot.id && styles.selectedTimeSlot
                                ]}
                                onPress={() => setSelectedTimeSlot(slot)}
                                >
                                <Text style={[
                                    styles.timeSlotText,
                                    selectedTimeSlot?.id === slot.id && styles.selectedTimeSlotText
                                ]}>
                                    {slot.time} (+₦{slot.additionalFee.toLocaleString()})
                                </Text>
                                </TouchableOpacity>
                            ))}
                            </ScrollView>
                        </View>
                        )}

                        <View style={styles.termsContainer}>
                        <Text style={styles.termsText}>By continuing you agree to our </Text>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Terms of Service</Text>
                        </TouchableOpacity>
                        <Text style={styles.termsText}> and </Text>
                        <TouchableOpacity>
                            <Text style={styles.termsLink}>Privacy Policy</Text>
                        </TouchableOpacity>
                        <Text style={styles.termsText}>.</Text>
                        </View>

                        <View style={styles.grandTotalContainer}>
                        <Text style={styles.grandTotalLabel}>Grand Total:</Text>
                        <Text style={styles.grandTotalValue}>₦{grandTotal.toLocaleString()}</Text>
                        </View>

                        <TouchableOpacity
                            style={[
                                styles.payButton,
                                isExpressDelivery && !selectedTimeSlot && styles.payButtonDisabled
                            ]}
                            disabled={isExpressDelivery && !selectedTimeSlot}
                            onPress={handlePay}
                        >
                        <Text style={styles.payButtonText}>Pay</Text>
                        </TouchableOpacity>
                    </View>
                    </View>
                </ScrollView>
                </View>
            </TouchableWithoutFeedback>
            </View>
        </TouchableWithoutFeedback>
        </Modal>

        {/* Render ErrandModal */}
      <ErrandModal visible={isErrandModalVisible} onClose={() => setIsErrandModalVisible(false)} />
    </>
   
  );
};



const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  modalContent: {
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#0096FF',
  },
  detailsContainer: {
    gap: 15,
  },
  itemCount: {
    fontSize: 16,
    color: '#333',
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  costLabel: {
    fontSize: 14,
    color: '#666',
  },
  costValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  expressDeliveryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    borderRadius: 4,
  },
  expressDeliveryText: {
    fontSize: 14,
    color: '#333',
  },
  timeSelectionContainer: {
    marginTop: 10,
  },
  timeSelectionLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  timeSlotList: {
    maxHeight: 200,
  },
  timeSlot: {
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
    marginBottom: 4,
  },
  selectedTimeSlot: {
    backgroundColor: '#0096FF',
  },
  timeSlotText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  selectedTimeSlotText: {
    color: 'white',
  },
  termsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  termsText: {
    fontSize: 12,
    color: '#666',
  },
  termsLink: {
    fontSize: 12,
    color: '#0096FF',
  },
  grandTotalContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  grandTotalLabel: {
    fontSize: 12,
    color: '#666',
  },
  grandTotalValue: {
    fontSize: 24,
    color: '#FF4B55',
    fontWeight: 'bold',
    marginTop: 5,
  },
  payButton: {
    backgroundColor: '#0096FF',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  payButtonDisabled: {
    backgroundColor: '#ccc',
  },
  payButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ConfirmTransactionModal;