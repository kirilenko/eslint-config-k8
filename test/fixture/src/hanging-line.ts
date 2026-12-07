export const join = (parts: string[]) => {
  const path = parts
    .map((part) => part.trim())
    .filter((part) => part.length > 0)
    .join('/')
  return path
}
