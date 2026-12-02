import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountWishlistPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/wishlist')
    }

    newBoardNameInput(): Locator {
        return this.page.getByTestId('new-board-name')
    }

    createBoardButton(): Locator {
        return this.page.getByTestId('new-board')
    }

    boardLinks(): Locator {
        return this.page.getByTestId('board-tab')
    }

    boardTitle(): Locator {
        return this.page.getByTestId('board-title')
    }

    renameBoardButton(): Locator {
        return this.page.getByTestId('board-rename')
    }

    shareBoardButton(): Locator {
        return this.page.getByTestId('board-share')
    }

    holdToDeleteBoardButton(): Locator {
        return this.page.getByTestId('board-delete')
    }

    boardItems(): Locator {
        return this.page.getByTestId('wishlist-item')
    }

    boardEmptyMessage(): Locator {
        return this.page.getByTestId('board-empty')
    }

    boardStatus(): Locator {
        return this.page.getByTestId('board-status')
    }

    noBoardsMessage(): Locator {
        return this.page.getByTestId('no-boards')
    }

    savedProducts(): Locator {
        return this.page.getByTestId('wishlist').getByTestId('product-card')
    }

    wishlistEmptyMessage(): Locator {
        return this.page.getByTestId('wishlist-empty')
    }

    boardLink(boardId: number): Locator {
        return this.boardLinks().and(this.page.locator(`[data-board-id="${boardId}"]`))
    }

    savedProduct(productId: number): Locator {
        return this.savedProducts().and(this.page.locator(`[data-product-id="${productId}"]`))
    }

    moveToCartControl(productId: number): Locator {
        return this.savedProduct(productId).getByTestId('move-to-cart')
    }

    removeSavedProductButton(productId: number): Locator {
        return this.savedProduct(productId).getByTestId('remove-from-wishlist')
    }

    addToBoardSelect(productId: number): Locator {
        return this.savedProduct(productId).getByTestId('add-to-board')
    }
}
