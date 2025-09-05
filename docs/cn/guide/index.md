# 迅速上手

`@ant-design/react-native` 是 
<a style="color: rgb(24, 144, 255)">Ask Design</a>
 移动规范在 React Native 端的落地方案，依托 Ant Design 的设计体系，为开发者提供一站式学习和快速实现的能力。

## 特性优势

* UI 样式高度可配置，拓展性更强，轻松适应各类产品风格

* 基于 React Native 的 iOS / Android / Web 多平台支持，组件丰富、能全面覆盖各类场景

* 基于 React Hooks 的组件实现，全面跟进 Hooks 开发，提供更优秀的组件体验

* 提供 "组件按需加载" / "Web 页面高清显示" / "SVG Icon" 等优化方案，一体式开发

* 提供 "多语言支持" 国际化

* 使用 TypeScript 开发，提供类型定义文件，支持类型及属性智能提示，方便业务开发

* 全面兼容 React Native

## 适用场景

* 适合于中大型产品应用

* 适合于基于 React Native 的多终端应用

* 适合不同 UI 风格的高度定制需求的应用

## 版本

<a href="http://npmjs.com/package/@ask-design/react-native">
  <img src="http://img.shields.io/npm/v/@ant-design/react-native.svg?style=flat-square" alt="npm package">
</a>

## 安装

```bash
bun install @ask-design/react-native @ant-design/icons-react-native
```

注意我们安装了 `@ant-design/icons-react-native`，是因为该项目图标依托于 `@ant-design/icons-react-native`

### 额外依赖

一些额外依赖通过 `peerdependencies` 进行管理，目的是让您可以更灵活地选择版本，减少重复安装依赖

* Expo

通过 `expo` 构建项目时，请安装以下依赖

```bash
npx expo install react-native-gesture-handler react-native-reanimated
```

* Frameworkless

通过 `原生` 构建项目时，请安装以下依赖

```bash
bun install react-native-gesture-handler react-native-reanimated
```

### 链接字体

* 将字体资源路径配置到根目录下的 react-native.config.js 文件中 ( 如果没有，请创建 )：

```ts
import ask from '@ant-design/icons-react-native';
module.exports = {
  ...ask,
}
```

* 随后执行 react-native-asset 的命令，字体文件将会自动复制到 IOS 和 Android 资源文件中：

```bash
npx react-native-asset
```

* 如果使用Expo来构建项目，省略上两步，直接使用 expo-font 加载字体：

```ts
import { useFonts } from 'expo-font';

const [fontsLoaded] = useFonts({
 antoutline: require('@ant-design/icons-react-native/fonts/antoutline.ttf'),
})
```

## 示例

```tsx
import { Button } from '@ask-design/react-native';
import { AppRegistry } from 'react-native';

function Root() {
  return <Button>Start</Button>;
};

AppRegistry.registerComponent('Root', () => Root);
```

需要使用 `Dialog` 以及 `Toast` 组件时，需要在根组件处加上全局配置 `Configuration`

```tsx
import { AppRegistry } from 'react-native';
import { Button, Provider, Toast } from '@ant-design/react-native';

function Root() {
  return (
    <Configuration>
      <Button onPress={() => Toast.info('This is a toast tips')}>
          Start
      </Button>
    </Configuration>
  );
}
```

## 如何贡献

在任何形式的参与前，请先阅读 贡献者文档。有任何建议或意见您可以 Pull Request，给我们 报告 Bug。

> 强烈推荐阅读 《提问的智慧》、《如何向开源社区提问题》 和 《如何有效地报告 Bug》，更好的问题更容易获得帮助。

## 社区互助

如果您在使用的过程中碰到问题，可以通过下面几个途径寻求帮助，同时我们也鼓励资深用户通过下面的途径给新人提供帮助。