import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountAddressesPage extends AccountPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/account/addresses')
    }

    addAddressButton(): Locator {
        return this.page.locator('#add-address')
    }

    addressCards(): Locator {
        return this.page.getByTestId('address-card')
    }

    noAddressesMessage(): Locator {
        return this.page.getByTestId('no-addresses')
    }

    addressLimitHint(): Locator {
        return this.page.getByTestId('address-limit-hint')
    }

    addressDialog(): Locator {
        return this.page.getByTestId('address-modal')
    }

    addressLabelSelect(): Locator {
        return this.addressDialog().getByTestId('address-label')
    }

    fullNameInput(): Locator {
        return this.addressDialog().getByTestId('address-full-name')
    }

    addressLine1Input(): Locator {
        return this.addressDialog().getByTestId('address-line1')
    }

    addressLine2Input(): Locator {
        return this.addressDialog().getByTestId('address-line2')
    }

    cityInput(): Locator {
        return this.addressDialog().getByTestId('address-city')
    }

    postalCodeInput(): Locator {
        return this.addressDialog().getByTestId('address-postal-code')
    }

    countrySelect(): Locator {
        return this.addressDialog().getByTestId('address-country')
    }

    phoneInput(): Locator {
        return this.addressDialog().getByTestId('address-phone')
    }

    defaultAddressCheckbox(): Locator {
        return this.addressDialog().getByTestId('is-default')
    }

    addressFormError(): Locator {
        return this.addressDialog().getByTestId('address-form-error')
    }

    cancelAddressButton(): Locator {
        return this.addressDialog().getByTestId('cancel-address')
    }

    saveAddressButton(): Locator {
        return this.addressDialog().getByTestId('save-address')
    }

    deleteAddressDialog(): Locator {
        return this.page.getByTestId('delete-address-dialog')
    }

    cancelDeleteAddressButton(): Locator {
        return this.deleteAddressDialog().getByTestId('delete-address-cancel')
    }

    confirmDeleteAddressButton(): Locator {
        return this.deleteAddressDialog().getByTestId('delete-address-confirm')
    }

    addressCard(addressId: number): Locator {
        return this.addressCards().and(this.page.locator(`[data-address-id="${addressId}"]`))
    }

    editAddressButton(addressId: number): Locator {
        return this.addressCard(addressId).getByTestId('edit-address')
    }

    deleteAddressButton(addressId: number): Locator {
        return this.addressCard(addressId).getByTestId('delete-address')
    }

    makeDefaultAddressButton(addressId: number): Locator {
        return this.addressCard(addressId).getByTestId('make-default')
    }

    defaultAddressBadge(addressId: number): Locator {
        return this.addressCard(addressId).getByTestId('default-badge')
    }

    addressLabelError(): Locator {
        return this.addressDialog().getByTestId('address-label-error')
    }

    fullNameError(): Locator {
        return this.addressDialog().getByTestId('address-full-name-error')
    }

    addressLine1Error(): Locator {
        return this.addressDialog().getByTestId('address-line1-error')
    }

    addressLine2Error(): Locator {
        return this.addressDialog().getByTestId('address-line2-error')
    }

    cityError(): Locator {
        return this.addressDialog().getByTestId('address-city-error')
    }

    postalCodeError(): Locator {
        return this.addressDialog().getByTestId('address-postal-code-error')
    }

    countryError(): Locator {
        return this.addressDialog().getByTestId('address-country-error')
    }

    phoneError(): Locator {
        return this.addressDialog().getByTestId('address-phone-error')
    }
}
