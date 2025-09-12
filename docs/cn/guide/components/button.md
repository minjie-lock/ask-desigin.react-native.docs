# Button 按钮

点击后会触发一个操作

## 何时使用

标记一个或封装一组操作命令，响应用户点击行为，触发相应的业务逻辑。

## 示例

```tsx
import { Button, Spance } from '@ask-design/react-native';

export default function Root() {
  return (
    <Space wrap>
      <Button color="primary" fill="solid">
        Solid
      </Button>
      <Button color="primary" fill="outline">
        Outline
      </Button>
      <Button color="primary" fill="none">
        None
      </Button>
    </Space>
  )
}
```

## 属性

<table>
  <thead>
    <tr>
    </tr>
  </thead>

</table>

| 属性             | 说明                                                                           | 类型                           | 默认值      |
|------------------|--------------------------------------------------------------------------------|--------------------------------|-------------|
| `type`           | 按钮类型，可选值为 `primary` / `ghost` / `warning` 或不设                      | string                         | -           |
| `size`           | 按钮大小，可选值为 `large` / `small`                                           | string                         | `large`     |
| `activeStyle`    | 点击反馈的自定义样式（设为 `false` 时表示禁止点击反馈）                        | `{}` / `false`                 | `{}`        |
| `activeClassName`| 点击反馈的自定义类名                                                            | string                         | -           |
| `disabled`       | 设置禁用                                                                        | boolean                        | `false`     |
| `onPress`        | 点击按钮时的回调函数                                                            | `(e: Object) => void`          | 无          |
| `style`          | 自定义样式                                                                      | `Object`                       | 无          |
| `styles`         | 语义化结构样式                                                                 | `ButtonStyles`                 | -           |
| `onPressIn`      | 同 React Native `Pressable` 的 `onPressIn`                                     | `(e: Object) => void`          | 无          |
| `onPressOut`     | 同 React Native `Pressable` 的 `onPressOut`                                    | `(e: Object) => void`          | 无          |
| `onShowUnderlay` | 同 React Native `Pressable` 的 `onPressIn`，仅在 `activeStyle` 不为 `false` 时触发 | `(e: Object) => void`          | 无          |
| `onHideUnderlay` | 同 React Native `Pressable` 的 `onPressOut`，仅在 `activeStyle` 不为 `false` 时触发 | `(e: Object) => void`          | 无          |
