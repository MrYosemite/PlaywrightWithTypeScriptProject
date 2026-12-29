const randomDesign = (): string => {
    const hex = Math.floor(Math.random() * 0x1000000).toString(16)
    return `#${hex.padStart(6, '0')}`
}

export const GIFT_CARD_DESIGN = {
    green: '#0f766e',
    red: '#be185d',
    black: '#1e293b',
    orange: '#d97706',
    random: randomDesign
} as const
