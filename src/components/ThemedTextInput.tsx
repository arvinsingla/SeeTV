import { TextInput, View, type TextInputProps, StyleSheet } from 'react-native';
import { useScale } from '@/hooks/useScale';
import { useTheme } from "expo-router/react-navigation";

export function ThemedTextInput({
  style,
  ...rest
}: TextInputProps) {
	const scale = useScale();
	const styles = useThemedTextInputStyles(scale);
	const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: 'transparent',
            color: theme.colors.text,
          }
        ]}
        {...rest}
      />
    </View>
  );
}

const useThemedTextInputStyles = function (scale: number) {
	return StyleSheet.create({
		container: {
			height: 45 * scale,
			borderRadius: 10 * scale,
			overflow: 'hidden',
		},
		input: {
			flex: 1,
			fontSize: 23 * scale,
		}
	});
};
