import React from 'react';
import { StyleSheet, ImageBackground, View, Image, FlatList, FlatListProps } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { useScale } from '@/hooks/useScale';

type ParallaxFlatListProps<T> = Omit<FlatListProps<T>, 'ListHeaderComponent'> & {
  listHeader?: React.ReactElement;
};

export default function ParallaxFlatList<T>({ listHeader, contentContainerStyle, ...flatListProps }: ParallaxFlatListProps<T>) {
  const styles = useParallaxFlatListStyles();

  const header = (
    <>
      <View style={styles.header}>
        <ImageBackground source={require('../assets/images/seerrtv-background.png')} style={{ flex: 1 }} resizeMode="cover" />
        <Image source={require('../assets/images/seerrtv.png')} style={styles.logo} />
      </View>
      {listHeader && (
        <ThemedView style={styles.listHeaderContent}>
          {listHeader}
        </ThemedView>
      )}
    </>
  );

  return (
    <ThemedView style={styles.container}>
      <FlatList
        {...flatListProps}
        ListHeaderComponent={header}
        contentContainerStyle={[styles.content, contentContainerStyle]}
      />
    </ThemedView>
  );
}

const useParallaxFlatListStyles = function () {
  const scale = useScale();
  return StyleSheet.create({
    container: {
      flex: 1,
      margin: 0,
      padding: 0,
    },
    logo: {
      width: 70 * scale,
      height: 70 * scale,
      bottom: 15,
      left: 32 * scale,
      position: 'absolute',
    },
    header: {
      height: 85 * scale,
      overflow: 'hidden',
    },
    listHeaderContent: {
      padding: 32 * scale,
      gap: 16 * scale,
    },
    content: {
      paddingHorizontal: 32 * scale,
      paddingBottom: 32 * scale,
    },
  });
};
