export function isImageField(name) {
  return name === 'image' || name === 'logo' || name === 'favicon' || name.endsWith('Image');
}

export function labelFor(name) {
  return name.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, first => first.toUpperCase());
}
