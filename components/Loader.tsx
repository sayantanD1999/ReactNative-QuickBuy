import { WIDTH } from '@/styles/spacing';
import React from 'react';
import { Image, Modal, View } from 'react-native';

const Loader = ({ visible }: any) => {
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={() => {}} // You can handle this as needed
    >
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', // semi-transparent black background
        }}
      >
        <View style={{ backgroundColor: 'white', padding: 2, borderRadius: 100, elevation: 3  }}>
          {/* <ActivityIndicator size="large" color="#0000ff" /> */}
          <Image 
              resizeMode='cover'
              source={require('../assets/images/logo.png')}  
              style={{width: WIDTH*0.2, height: WIDTH*0.2, aspectRatio: 1}}
          />
        </View>
      </View>
    </Modal>
  );
};

export default Loader;
