export const money = (cents: number) => (cents / 100).toFixed(2)
export const isProd = process.env.NODE_ENV === 'production'