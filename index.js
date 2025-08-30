const path = require('path');

/**
 * 对于项目是使用webpack作为脚手架搭建的项目，可以使用这个loader给组件自动添加相对路径
 * @param {*} source 源代码内容输入
 * @returns 
 */
function componentPathWebpackLoader(source) {
  const relativePath = path.relative(process.cwd(), this.resourcePath);
  let transformed = source;
  // 处理 Vue 文件
  if (this.resourcePath.endsWith('.vue')) {
    transformed = source.replace(
      /<template>\s*<([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/,
      (match, tagName, attributes) => {
        if (!attributes.includes('component-relative-path')) {
          return `<template>\n<${tagName} component-relative-path="${relativePath}"${attributes}>`;
        }
        return match;
      }
    );
  }

  if (this.resourcePath.match(/\.(jsx|tsx)$/)) {
    transformed = source.replace(
      /return\s*\(\s*<([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/,
      (match, tagName, attributes) => {
        if (!attributes.includes('component-relative-path')) {
          return `return (\n<${tagName} component-relative-path="${relativePath}"${attributes}>`;
        }
        return match;
      }
    );
  }
  return transformed;
}

module.exports = componentPathWebpackLoader;