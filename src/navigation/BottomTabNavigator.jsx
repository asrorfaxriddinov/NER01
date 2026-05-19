import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, radius } from '../theme/theme';

// ── Screens ───────────────────────────────────────────────────────────────────
import DashboardScreen      from '../screens/home/DashboardScreen';
import ProductionScreen     from '../screens/production/ProductionScreen';
import PlataScreen          from '../screens/production/plata/PlataScreen';
import DvigatelScreen       from '../screens/production/dvigatel/DvigatelScreen';
import EnergyScreen         from '../screens/EnergyScreen';
import PPRScreen            from '../screens/PPR/Pprscreen';
import StaffScreen          from '../screens/Xodimlar/StaffScreen';
import KPIScreen            from '../screens/KPIScreen';
import HRContractsScreen    from '../screens/vazifalar/HRContractsScreen';
import ContractDetailScreen from '../screens/vazifalar/ContractDetailScreen';
import ContractModalScreen  from '../screens/vazifalar/ContractModals';
import OrdersScreen         from '../screens/home/OrdersScreen';
import OrderDetailScreen    from '../screens/home/OrderDetailScreen';
import RevenueDetailScreen  from '../screens/home/RevenueDetailScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const stackScreenOptions = {
  headerStyle:      { backgroundColor: colors.card },
  headerTintColor:  colors.text,
  headerTitleStyle: { fontWeight: '700', fontSize: 16 },
  headerBackTitle:  'Orqaga',
  contentStyle:     { backgroundColor: colors.bg },
};

const TAB_CONFIG = [
  { name: 'Bosh',         label: 'Bosh',     icon: 'home-outline',          iconActive: 'home'          },
  { name: 'Ishlab chiq',  label: 'Ishlab',   icon: 'business-outline',      iconActive: 'business'      },
  { name: 'Energiya',     label: 'Energiya', icon: 'flash-outline',         iconActive: 'flash'         },
  { name: 'PPR',          label: 'PPR',      icon: 'build-outline',         iconActive: 'build'         },
  { name: 'Xodimlar',     label: 'Xodimlar', icon: 'people-outline',        iconActive: 'people'        },
  { name: 'KPI',          label: 'KPI',      icon: 'bar-chart-outline',     iconActive: 'bar-chart'     },
  { name: 'Shartnomalar', label: 'Shartn.',  icon: 'document-text-outline', iconActive: 'document-text' },
];

// ── Stack Navigatorlar ────────────────────────────────────────────────────────
function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="DashboardMain"     component={DashboardScreen}     options={{ headerShown: false }} />
      <Stack.Screen name="RevenueDetail"     component={RevenueDetailScreen} options={{ title: 'Daromad tafsiloti' }} />
      <Stack.Screen name="MarginDetail"      component={RevenueDetailScreen} options={{ title: 'Rentabellik' }} />
      <Stack.Screen name="ReceivablesDetail" component={RevenueDetailScreen} options={{ title: 'Debitorlik' }} />
      <Stack.Screen name="Orders"            component={OrdersScreen}        options={{ title: 'Buyurtmalar' }} />
      <Stack.Screen name="Delayed"           component={OrdersScreen}        options={{ title: 'Kechikkan buyurtmalar' }} />
      <Stack.Screen name="OrderDetail"       component={OrderDetailScreen}   options={({ route }) => ({ title: route.params?.orderId || 'Buyurtma' })} />
    </Stack.Navigator>
  );
}

function ProductionStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="ProductionMain" component={ProductionScreen}  options={{ title: 'Ishlab chiqarish' }} />
      <Stack.Screen name="PlataScreen"    component={PlataScreen}       options={{ headerShown: false }} />
      <Stack.Screen name="DvigatelScreen" component={DvigatelScreen}    options={{ headerShown: false }} />
      <Stack.Screen name="Orders"         component={OrdersScreen}      options={{ title: 'Buyurtmalar' }} />
      <Stack.Screen name="OrderDetail"    component={OrderDetailScreen} options={({ route }) => ({ title: route.params?.orderId || 'Buyurtma' })} />
    </Stack.Navigator>
  );
}

function EnergyStack({ route }) {
  const pushParams = route?.params?.params || {};
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="EnergyMain" component={EnergyScreen} options={{ title: 'Energiya' }} initialParams={pushParams} />
    </Stack.Navigator>
  );
}

function PPRStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="PPRMain" component={PPRScreen} options={{ title: 'PPR — Profilaktika' }} />
    </Stack.Navigator>
  );
}

function StaffStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="StaffMain" component={StaffScreen} options={{ title: 'Xodimlar' }} />
    </Stack.Navigator>
  );
}

function KPIStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="KPIMain" component={KPIScreen} options={{ title: 'KPI' }} />
    </Stack.Navigator>
  );
}

function TasksStack() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="TasksMain"      component={HRContractsScreen}    options={{ title: 'Shartnomalar' }} />
      <Stack.Screen name="ContractDetail" component={ContractDetailScreen} options={{ title: 'Tafsilotlar' }} />
      <Stack.Screen name="ContractModal"  component={ContractModalScreen}  options={{ title: 'Yangi Shartnoma', presentation: 'modal', headerShown: false }} />
    </Stack.Navigator>
  );
}

// ── Custom Tab Bar ────────────────────────────────────────────────────────────
function CustomTabBar({ state, navigation }) {
  // telefon sistemasi egallagan pastki bo'sh joyni olamiz
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      tabStyles.container,
      // pastki system UI (gesture bar / 3-tugma panel) dan pastga tushmasin
      { paddingBottom: insets.bottom > 0 ? insets.bottom : 8 },
    ]}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const tab       = TAB_CONFIG[index];
        const iconName  = isFocused ? tab?.iconActive : tab?.icon;
        const iconColor = isFocused ? colors.accent : colors.muted;

        return (
          <TouchableOpacity
            key={route.key}
            style={tabStyles.tab}
            onPress={() => navigation.navigate(route.name)}
            activeOpacity={0.6}
          >
            {isFocused && <View style={tabStyles.indicator} />}

            <View style={[tabStyles.iconWrap, isFocused && tabStyles.iconWrapActive]}>
              <Ionicons name={iconName} size={20} color={iconColor} />
            </View>

            <Text
              style={[tabStyles.label, isFocused && tabStyles.labelActive]}
              numberOfLines={1}
            >
              {tab?.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ── Navigator ─────────────────────────────────────────────────────────────────
export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={props => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Bosh"         component={HomeStack} />
      <Tab.Screen name="Ishlab chiq"  component={ProductionStack} />
      <Tab.Screen name="Energiya"     component={EnergyStack} />
      <Tab.Screen name="PPR"          component={PPRStack} />
      <Tab.Screen name="Xodimlar"     component={StaffStack} />
      <Tab.Screen name="KPI"          component={KPIStack} />
      <Tab.Screen name="Shartnomalar" component={TasksStack} />
    </Tab.Navigator>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────
const tabStyles = StyleSheet.create({
  container: {
    flexDirection:   'row',
    backgroundColor: colors.card,
    borderTopWidth:  1,
    borderTopColor:  colors.cardBorder,
    paddingTop:      8,
    // paddingBottom — yuqorida insets.bottom bilan dinamik beriladi
    elevation:       12,
    shadowColor:     '#000',
    shadowOffset:    { width: 0, height: -2 },
    shadowOpacity:   0.15,
    shadowRadius:    8,
  },
  tab: {
    flex:       1,
    alignItems: 'center',
    position:   'relative',
    paddingTop: 4,
  },
  indicator: {
    position:        'absolute',
    top:             0,
    left:            '20%',
    right:           '20%',
    height:          2,
    backgroundColor: colors.accent,
    borderRadius:    0,
  },
  iconWrap: {
    width:          36,
    height:         28,
    alignItems:     'center',
    justifyContent: 'center',
    borderRadius:   radius.sm,
  },
  iconWrapActive: {
    backgroundColor: colors.accent + '18',
  },
  label: {
    color:      colors.muted,
    fontSize:   10,
    marginTop:  2,
    fontWeight: '400',
  },
  labelActive: {
    color:      colors.accent,
    fontWeight: '600',
  },
});