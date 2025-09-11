# Space 布局

类比于盒子布局，将一些属性通过封装，实现 CSS 盒子布局

## 何时使用

适用于盒子布局的情况下，可使用

## 示例

```tsx
import { View, StyleSheet } from 'react-native';
import { SeparationLine, Space, Button } from '@ask-design/react-native';

export default function Root() {
  return (
    <View style={styles.container}>
      <SeparationLine children="水平方向" />
      <Space>
        <Button>Button</Button>
        <Button>Button</Button>
        <Button>Button</Button>
      </Space>
      <SeparationLine children="换行" />
      <Space wrap>
        <Button>Button</Button>
        <Button>Button</Button>
        <Button>Button</Button>
      </Space>
      <SeparationLine children="垂直方向" />
      <Space direction="vertical">
        <Button>Button</Button>
        <Button>Button</Button>
        <Button>Button</Button>
      </Space>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
  }
});
```

## 属性

| 属性      | 说明                                 | 类型                                                                 | 默认值       |
|-----------|--------------------------------------|----------------------------------------------------------------------|--------------|
| align     | 交叉轴对齐方式                       | `'start'` \| `'end'` \| `'center'` \| `'baseline'`                   | -            |
| block     | 是否容器独占一行                     | `boolean`                                                            | `false`      |
| direction | 同 flexDirection                     | `'vertical'` \| `'horizontal'`                                       | `'horizontal'` |
| justify   | 主轴对齐方式                         | `'start'` \| `'end'` \| `'center'` \| `'between'` \| `'around'` \| `'evenly'` \| `'stretch'` | - |
| onClick   | 点击事件                             | `(event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void`     | -            |
| wrap      | 是否自动换行，仅在 horizontal
