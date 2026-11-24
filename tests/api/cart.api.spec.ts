import { test, expect } from '../../fixtures/shoplab.fixture'
import { CartApi, AddCartItemResponse, CartItemsResponse } from '../../api/cart.api'
import { WIRELESS_MOUSE } from '../../test-data/products'
import { MainPage } from '../../pages/main.page'

test('order 2 mice', async({ request }) => {
    
    const cartApi = new CartApi(request)
    const addToCartResponse = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 2 })
    expect(addToCartResponse.status()).toBe(201)
    
    const addToCartResponseBody: AddCartItemResponse = await addToCartResponse.json()
    expect(addToCartResponseBody.count).toBe(2)
    expect(addToCartResponseBody.items).toMatchObject([
        { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: 2 },
    ])
    
    const getCartItemsResponse = await cartApi.getItems()
    expect(getCartItemsResponse.status()).toBe(200)

    const getCartItemsResponseBody: CartItemsResponse = await getCartItemsResponse.json() 
    expect(getCartItemsResponseBody.count).toBe(2)
    expect(getCartItemsResponseBody.items.length).toBe(1)
    expect(getCartItemsResponseBody.items[0].quantity).toBe(2)
    expect(getCartItemsResponseBody.items[0].name).toBe(WIRELESS_MOUSE.name)
    expect(getCartItemsResponseBody.items[0].productId).toBe(WIRELESS_MOUSE.id)
})

test('merges repeated adds of the same product into one cart line', async({ request }) => {
    
    const cartApi = new CartApi(request)
    for(let expectedQuantity = 1; expectedQuantity <= 2; expectedQuantity++) {
        const addToCartResponse = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 1 })
        expect(addToCartResponse.status()).toBe(201)
        
        const addToCartResponseBody: AddCartItemResponse = await addToCartResponse.json()
        expect(addToCartResponseBody.count).toBe(expectedQuantity)
        expect(addToCartResponseBody.items).toMatchObject([
            { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: expectedQuantity },
        ])
    }
    
    const getCartItemsResponse = await cartApi.getItems()
    expect(getCartItemsResponse.status()).toBe(200)

    const getCartItemsResponseBody: CartItemsResponse = await getCartItemsResponse.json() 
    expect(getCartItemsResponseBody.count).toBe(2)
    expect(getCartItemsResponseBody.items).toHaveLength(1)
    expect(getCartItemsResponseBody.items[0].quantity).toBe(2)
    expect(getCartItemsResponseBody.items[0].name).toBe(WIRELESS_MOUSE.name)
    expect(getCartItemsResponseBody.items[0].productId).toBe(WIRELESS_MOUSE.id)
})