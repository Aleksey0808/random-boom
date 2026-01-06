import { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Animated,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import icons from '../helpers/icons';
import colors from '../helpers/colors';

const PrivacyPolicy = ({ onClose }) => {
  const backdrop = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(backdrop, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        damping: 20,
        stiffness: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(backdrop, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 300,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(onClose);
  };

  return (
    <Modal transparent visible animationType="none">
      {/* BACKDROP */}
      <Animated.View
        style={[
          styles.backdrop,
          { opacity: backdrop },
        ]}
      >
        <TouchableOpacity
          style={StyleSheet.absoluteFill}
          activeOpacity={1}
          onPress={handleClose}
        />
      </Animated.View>

      {/* SHEET */}
      <Animated.View
        style={[
          styles.sheet,
          { transform: [{ translateY }] },
        ]}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.iconCircle}>
              <Image source={require('../../assets/settings/shield.png')}  />
            </View>
            <Text style={styles.title}>Privacy Policy</Text>
          </View>

          <TouchableOpacity onPress={handleClose} style={styles.closeBtn}>
            <Image source={icons.close} style={styles.closeIcon} />
          </TouchableOpacity>
        </View>

        {/* CONTENT */}
        <ScrollView
  contentContainerStyle={styles.content}
  showsVerticalScrollIndicator={false}
>
  <Text style={styles.updated}>Last updated: December 24, 2025</Text>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Introduction</Text>
    <Text style={styles.sectionText}>
      This Privacy Policy applies to the Финансовый Рост+ mobile application
      (the “Application”), created by Artem Kovalev (the “Service Provider”) as a
      free service. The Application is provided “AS IS”. This policy explains how
      information is collected, used, and protected when you use the Application.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Information Collection and Use</Text>
    <Text style={styles.sectionText}>
      The Application may collect certain information automatically when you
      download and use it. This information may include:
      {'\n'}• Your device’s Internet Protocol address (IP address)
      {'\n'}• Pages/screens you visit within the Application, time and date of your visit,
      and time spent on those pages
      {'\n'}• Total time spent using the Application
      {'\n'}• Your device operating system
      {'\n\n'}
      The Application does not collect precise location information.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>User-Provided Information</Text>
    <Text style={styles.sectionText}>
      For a better experience, the Service Provider may ask you to provide certain
      information. Any information requested will be used only as described in this
      Privacy Policy and may be retained by the Service Provider for as long as it is
      needed to provide the service.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>How We Use Information</Text>
    <Text style={styles.sectionText}>
      Information is used to:
      {'\n'}• Provide and maintain the Application functionality
      {'\n'}• Improve performance, stability, and user experience
      {'\n'}• Send important service-related notices or updates
      {'\n\n'}
      The Service Provider may also use information to contact you from time to
      time with important information, required notices, or marketing promotions.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Third-Party Services</Text>
    <Text style={styles.sectionText}>
      The Application uses third-party services that may collect information used
      to identify you. These services have their own Privacy Policies. The
      third-party service providers used by the Application may include:
      {'\n'}• Google Play Services
      {'\n'}• Google Analytics for Firebase
      {'\n'}• Unity
      {'\n'}• OneSignal
      {'\n'}• Expo
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Third Party Access</Text>
    <Text style={styles.sectionText}>
      Only aggregated, anonymized data may be periodically transmitted to external
      services to help improve the Application and related services. The Service
      Provider may share your information with third parties only in the ways
      described in this Privacy Policy.
      {'\n\n'}
      The Service Provider may disclose User Provided and Automatically Collected
      Information:
      {'\n'}• As required by law, such as to comply with a subpoena or similar legal process
      {'\n'}• When disclosure is necessary to protect rights, your safety or the safety of others,
      investigate fraud, or respond to a government request
      {'\n'}• With trusted service providers working on behalf of the Service Provider, who
      do not have independent use of the information and have agreed to follow this policy
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Opt-Out Rights</Text>
    <Text style={styles.sectionText}>
      You can stop all information collection by the Application by uninstalling it.
      You may use the standard uninstall processes available through your mobile
      device or mobile application marketplace.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Data Retention Policy</Text>
    <Text style={styles.sectionText}>
      The Service Provider will retain User Provided data for as long as you use the
      Application and for a reasonable time thereafter. If you would like the
      Service Provider to delete User Provided Data you have provided through the
      Application, please contact:
      {'\n\n'}
      neilshaman1670@gmail.com
      {'\n\n'}
      The Service Provider will respond within a reasonable timeframe.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Children’s Privacy</Text>
    <Text style={styles.sectionText}>
      The Service Provider does not knowingly collect personally identifiable
      information from children under the age of 13.
      {'\n\n'}
      The Application does not address anyone under the age of 13. If the Service
      Provider discovers that a child under 13 has provided personal information,
      that information will be deleted immediately. If you are a parent or guardian
      and you believe your child has provided personal information, please contact:
      {'\n\n'}
      neilshaman1670@gmail.com
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Security</Text>
    <Text style={styles.sectionText}>
      The Service Provider is concerned about safeguarding the confidentiality of
      your information and uses reasonable physical, electronic, and procedural
      safeguards to protect information processed and maintained by the Service
      Provider.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Changes to This Policy</Text>
    <Text style={styles.sectionText}>
      This Privacy Policy may be updated from time to time for any reason. Any
      updates will be reflected in the “Last updated” date above. You are advised
      to review this Privacy Policy periodically. Continued use of the Application
      means you accept the updated Privacy Policy.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Your Consent</Text>
    <Text style={styles.sectionText}>
      By using the Application, you consent to the processing of your information
      as described in this Privacy Policy now and as amended in the future.
    </Text>
  </View>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Contact Us</Text>
    <Text style={styles.sectionText}>
      If you have any questions regarding privacy while using the Application, or
      questions about the practices, please contact the Service Provider at:
      {'\n\n'}
      neilshaman1670@gmail.com
    </Text>
  </View>

  <View style={{ height: 24 }} />
        </ScrollView>
        {/* FOOTER */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.closeAction} onPress={handleClose}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  );
};

export default PrivacyPolicy;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  sheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    maxHeight: '85%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#FDF2F8',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  iconCircle: {
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    width: 20,
    height: 20,
    tintColor: '#EC4899',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },

  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeIcon: {
    width: 18,
    height: 18,
    tintColor: '#6B7280',
  },

  content: {
    padding: 20,
  },

  updated: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 16,
  },

  section: {
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },

  sectionText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },

  footer: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    padding: 16,
    marginBottom: 20,
  },

  closeAction: {
    backgroundColor: colors.button2,
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: 'center',
  },

  closeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});

