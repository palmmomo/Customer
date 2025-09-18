import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated, Easing, Dimensions } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: screenWidth } = Dimensions.get('window');
const ACTIVE_COLOR = '#6C9754'; // เปลี่ยนสีวงกลมให้เป็นสีเขียวเข้ม
const INACTIVE_COLOR = '#9e9e9e';
const BACKGROUND_COLOR = '#FFFFFF';
const TAB_BAR_HEIGHT = 60;
const CIRCLE_SIZE = 70; // ขยายวงกลมให้ใหญ่ขึ้น
const DURATION = 500; // ลดเวลาเพื่อให้รู้สึกเร็วขึ้น

const AnimatedPath = Animated.createAnimatedComponent(Path);

// ข้อมูลไอคอน (ไม่มีการเปลี่ยนแปลง)
const iconMap = {
  Home: { 
    label: 'หน้าหลัก',
    paths: [
      { key: 'h1', d: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' },
      { key: 'h2', d: 'M9 22V12h6v10' },
    ],
  },
  Products: { 
    label: 'สินค้า',
    paths: [
      { key: 'p1', d: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z' },
      { key: 'p2', d: 'M3 6h18' },
      { key: 'p3', d: 'M16 10a4 4 0 0 1-8 0' },
    ],
  },
  News: { 
    label: 'ข่าวสาร',
    paths: [
      { key: 'n1', d: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
    ],
  },
  Profile: { 
    label: 'โปรไฟล์',
    paths: [
      { key: 'pr1', d: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' },
      { key: 'pr2', d: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z' },
    ],
  },
};

const createScallopedPath = (targetX) => {
  const tabY = 20;

  return `
      M 0,${tabY}
      L ${screenWidth},${tabY}
      L ${screenWidth},${TAB_BAR_HEIGHT + 100}
      L 0,${TAB_BAR_HEIGHT + 100}
      Z
  `;
};


export default function CustomTabBar({ state, navigation, onTabChange }) {
  const tabWidth = screenWidth / state.routes.length;
  const animX = useRef(new Animated.Value(0)).current;
  const pathRef = useRef();

  const itemAnims = useRef(state.routes.map(() => ({
    scale: new Animated.Value(1),
    translateY: new Animated.Value(0),
    stroke: new Animated.Value(0),
    labelScale: new Animated.Value(1),
    labelTranslateY: new Animated.Value(0),
  }))).current;

  useEffect(() => {
    const targetX = tabWidth * state.index + (tabWidth / 2);
    
    Animated.timing(animX, {
      toValue: targetX,
      duration: DURATION,
      easing: Easing.bezier(0.4, 0, 0.2, 1),
      useNativeDriver: false,
    }).start();
    
    state.routes.forEach((_, index) => {
      const isFocused = state.index === index;
      
      Animated.timing(itemAnims[index].scale, {
        toValue: isFocused ? 1.1 : 1,
        duration: DURATION / 2,
        useNativeDriver: true,
      }).start();

      // ⭐ แก้ไข: คำนวณ translateY ใหม่ให้ไอคอนอยู่ตรงกลางวงกลมสีเขียว
      Animated.timing(itemAnims[index].translateY, {
        toValue: isFocused ? -20 : 0,  // ขยับไอคอนขึ้นให้อยู่ตรงกลางวงกลมมากขึ้น
        duration: DURATION,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: true,
      }).start();

      if (isFocused) {
        itemAnims[index].stroke.setValue(400);
        Animated.timing(itemAnims[index].stroke, {
          toValue: 0,
          duration: DURATION * 1.5,
          delay: 100,
          useNativeDriver: true,
        }).start();
      }

      Animated.parallel([
        Animated.timing(itemAnims[index].labelScale, {
            toValue: isFocused ? 1.1 : 1,
            duration: DURATION / 1.5,
            useNativeDriver: true,
        }),
        Animated.timing(itemAnims[index].labelTranslateY, {
            toValue: isFocused ? 0 : 5, 
            duration: DURATION / 1.5,
            useNativeDriver: true,
        }),
      ]).start();
    });

  }, [state.index]);

  useEffect(() => {
      const listener = animX.addListener(({ value }) => {
        if(pathRef.current) pathRef.current.setNativeProps({ d: createScallopedPath(value) });
      });
      return () => animX.removeListener(listener);
  }, []);

  return (
    <View style={styles.wrapper}>
      <Svg width={screenWidth} height={TAB_BAR_HEIGHT + 30} style={styles.svgBackground}>
        <Path ref={pathRef} d={createScallopedPath(tabWidth / 2)} fill={BACKGROUND_COLOR}/>
      </Svg>

      <Animated.View style={[ styles.activeCircle, { transform: [{ translateX: animX }, { translateX: -CIRCLE_SIZE / 2 }] }]}/>

      <View style={styles.tabContainer}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const { label, paths } = iconMap[route.name] || { label: route.name, paths: [] };
          const { scale, translateY, stroke, labelScale, labelTranslateY } = itemAnims[index];

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
              if (onTabChange) onTabChange(index);
            }
          };

          return (
            <TouchableOpacity key={route.key} onPress={onPress} style={styles.tabItem}>
              <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
                <Svg width={isFocused ? 30 : 26} height={isFocused ? 30 : 26} viewBox="0 0 24 24">
                  {paths.map(path => (
                    <AnimatedPath
                      key={path.key}
                      d={path.d}
                      stroke={isFocused ? '#FFFFFF' : INACTIVE_COLOR}
                      strokeWidth={1.5}
                      fill="transparent"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={400}
                      strokeDashoffset={stroke}
                    />
                  ))}
                </Svg>
              </Animated.View>
              <Animated.Text style={[
                styles.label, 
                { 
                  color: isFocused ? ACTIVE_COLOR : INACTIVE_COLOR,
                  opacity: isFocused ? 1: 0.8, // ทำให้ label ที่ไม่ active จางลงเล็กน้อย
                  transform: [
                      { scale: labelScale },
                      { translateY: labelTranslateY }
                  ]
                }
              ]}>
                {label}
              </Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    bottom: 0,
    width: screenWidth,
    height: TAB_BAR_HEIGHT + 30,
    zIndex: 100,
  },
  svgBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,  // ให้โค้งอยู่ด้านหน้าวงกลม
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 12,
  },
  activeCircle: {
    position: 'absolute',
    top: -10,  // ขยับวงกลมขึ้นให้อยู่ตรงกลางกับไอคอน
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: ACTIVE_COLOR,
    borderWidth: 8,  // เพิ่ม border เป็น 8px
    borderColor: '#FFFFFF',  // สีขาว
    zIndex: 3,  // เลื่อนขึ้นมาอยู่เหนือพื้นหลังสีขาว
  },
  tabContainer: {
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    marginTop: 15,  // ปรับตำแหน่งไอคอน
    zIndex: 4,  // ขยับขึ้นมาอยู่เหนือวงกลมสีเขียว
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: TAB_BAR_HEIGHT,
  },
  label: {
    fontSize: 12,
    fontWeight: '600', // ปรับ font weight
    position: 'absolute',
    bottom: 2, 
  },
});