import { test, expect } from '../../fixtures/api.fixture'
import type { AddItemResponses, GetItemsResponses } from '../../api/cart.api'
import { WIRELESS_MOUSE } from '../../test-data/products'

test('order 2 mice', async ({ cartApi }) => {
    const addToCartResponse = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 2 })
    expect(addToCartResponse.status()).toBe(201)

    const addToCartResponseBody: AddItemResponses[201] = await addToCartResponse.json()
    expect(addToCartResponseBody.count).toBe(2)
    expect(addToCartResponseBody.items).toMatchObject([
        { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: 2 },
    ])

    const getCartItemsResponse = await cartApi.getItems()
    expect(getCartItemsResponse.status()).toBe(200)

    const getCartItemsResponseBody: GetItemsResponses[200] = await getCartItemsResponse.json()
    expect(getCartItemsResponseBody.count).toBe(2)
    expect(getCartItemsResponseBody.items.length).toBe(1)
    expect(getCartItemsResponseBody.items[0].quantity).toBe(2)
    expect(getCartItemsResponseBody.items[0].name).toBe(WIRELESS_MOUSE.name)
    expect(getCartItemsResponseBody.items[0].productId).toBe(WIRELESS_MOUSE.id)
})

test('merges repeated adds of the same product into one cart line', async ({ cartApi }) => {
    for (let expectedQuantity = 1; expectedQuantity <= 2; expectedQuantity++) {
        const addToCartResponse = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 1 })
        expect(addToCartResponse.status()).toBe(201)

        const addToCartResponseBody: AddItemResponses[201] = await addToCartResponse.json()
        expect(addToCartResponseBody.count).toBe(expectedQuantity)
        expect(addToCartResponseBody.items).toMatchObject([
            { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: expectedQuantity },
        ])
    }

    const getCartItemsResponse = await cartApi.getItems()
    expect(getCartItemsResponse.status()).toBe(200)

    const getCartItemsResponseBody: GetItemsResponses[200] = await getCartItemsResponse.json()
    expect(getCartItemsResponseBody.count).toBe(2)
    expect(getCartItemsResponseBody.items).toHaveLength(1)
    expect(getCartItemsResponseBody.items[0].quantity).toBe(2)
    expect(getCartItemsResponseBody.items[0].name).toBe(WIRELESS_MOUSE.name)
    expect(getCartItemsResponseBody.items[0].productId).toBe(WIRELESS_MOUSE.id)
})
