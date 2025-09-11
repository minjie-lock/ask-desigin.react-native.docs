# SafeArea 安全区

`SafeArea` 在全面屏下提供自适应的边距调整

## 何时使用

从 IPhone X 开始，iPhone X 屏幕的顶部和底部被安全区域（Safe Area）所占用，用于显示状态栏和通知栏。
原生 `SafeAreaView` 只在 IOS 系统下有效，但 `@ant-design/react-native` 不局限于 IOS 系统，一样的功能在 Android 系统下也一样兼顾。

## 示例

```tsx
import { SafeArea } from '@ask-design/react-native';

export default function Root() {
  return (
    <SafeArea>
      <View>
        <Text>
          效果演示
        </Text>
      </View>
    </SafeArea>
  )
}
```
