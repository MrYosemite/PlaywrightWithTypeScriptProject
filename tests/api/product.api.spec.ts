import { test, expect } from '../../fixtures/api.fixture'
import { WIRELESS_MOUSE } from '../../test-data/products'

test('check', async ({ productApi }) => {
    const response = await productApi.getProduct(WIRELESS_MOUSE.slug)
    expect(response.status()).toBe(200)
})
