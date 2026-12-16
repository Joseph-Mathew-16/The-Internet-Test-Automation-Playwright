# SauceDemo Add to Cart Test Plan

## Application Overview

SauceDemo (https://www.saucedemo.com/) add-to-cart flow. Single scenario: log in as standard_user / secret_sauce (credentials from the test data CSV), add 'Sauce Labs Backpack' (item name from test data) to the cart from the inventory page, open the cart, and verify the item is present with the expected name and description. All locators below were verified against the live site. Test data to externalise in CSV: username=standard_user, password=secret_sauce, itemName=Sauce Labs Backpack, itemDescription='carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.' (price $29.99, optional). The add-to-cart data-test id pattern is 'add-to-cart-' + item name lowercased with spaces replaced by hyphens (e.g. add-to-cart-sauce-labs-backpack); after clicking it becomes 'remove-' + same slug (remove-sauce-labs-backpack).

## Test Scenarios

### 1. Add to Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add Sauce Labs Backpack to cart and verify it in the cart

**File:** `tests/web/saucedemo-add-to-cart.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/ (fresh browser context, no session) and read credentials (standard_user / secret_sauce) from the test data CSV.
    - expect: Page title is 'Swag Labs'
    - expect: Username input getByPlaceholder('Username') (also [data-test="username"], #user-name) is visible
    - expect: Password input getByPlaceholder('Password') (also [data-test="password"], #password) is visible
    - expect: Login button getByRole('button',{name:'Login'}) (also [data-test="login-button"], #login-button) is visible
  2. Fill getByPlaceholder('Username') with 'standard_user', fill getByPlaceholder('Password') with 'secret_sauce', and click getByRole('button',{name:'Login'}).
    - expect: URL becomes https://www.saucedemo.com/inventory.html (toHaveURL(/inventory\.html/))
    - expect: [data-test="title"] has text 'Products'
    - expect: locator('[data-test="inventory-item"]') count is 6
    - expect: Cart link locator('[data-test="shopping-cart-link"]') has aria-label 'Cart, empty'
    - expect: Cart badge locator('[data-test="shopping-cart-badge"]') is not present (count 0) because the cart is empty
  3. Locate the inventory card for the item name from test data: locator('[data-test="inventory-item"]').filter({hasText:'Sauce Labs Backpack'}). Within it, [data-test="inventory-item-name"] is 'Sauce Labs Backpack', [data-test="inventory-item-desc"] is the description and [data-test="inventory-item-price"] is '$29.99'. Verify the button state before clicking.
    - expect: Button locator('[data-test="add-to-cart-sauce-labs-backpack"]') (also #add-to-cart-sauce-labs-backpack, getByRole('button',{name:'Add to cart'})) is visible with text 'Add to cart'
    - expect: Inventory description text is exactly: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
    - expect: Remove button [data-test="remove-sauce-labs-backpack"] is not present
  4. Click the 'Add to cart' button for the item. Build the locator from test data: [data-test="add-to-cart-<item-name-lowercase-hyphenated>"] i.e. [data-test="add-to-cart-sauce-labs-backpack"].
    - expect: The same button changes to text 'Remove' with data-test and id 'remove-sauce-labs-backpack' (getByRole('button',{name:'Remove'}))
    - expect: [data-test="add-to-cart-sauce-labs-backpack"] is no longer present
    - expect: Cart badge [data-test="shopping-cart-badge"] becomes visible with text '1'
    - expect: Cart link aria-label changes to 'Cart, 1 items' (verified, note the literal text '1 items')
    - expect: Other items still show 'Add to cart' and the badge count does not exceed 1
  5. Click the cart button locator('[data-test="shopping-cart-link"]') (role=button/link with aria-label 'Cart, 1 items', also .shopping_cart_link) in the top-right header.
    - expect: URL becomes https://www.saucedemo.com/cart.html (toHaveURL(/cart\.html/))
    - expect: [data-test="title"] has text 'Your Cart'
    - expect: Cart list locator('[data-test="cart-list"]') is visible
    - expect: Column labels '.cart_quantity_label' = 'QTY' and '.cart_desc_label' = 'Description' are shown
    - expect: [data-test="continue-shopping"] ('Continue Shopping') and [data-test="checkout"] ('Checkout') buttons are visible
    - expect: Cart badge still shows '1'
  6. Verify the item is in the cart: locator('[data-test="inventory-item"]') (cart rows reuse the same data-test as inventory cards) has count 1, and a row filtered by hasText 'Sauce Labs Backpack' exists.
    - expect: Exactly one cart row exists and contains 'Sauce Labs Backpack'
    - expect: Quantity locator('[data-test="item-quantity"]') has text '1'
    - expect: Price [data-test="inventory-item-price"] is '$29.99'
    - expect: Remove button [data-test="remove-sauce-labs-backpack"] is visible with text 'Remove'
  7. Verify the item's name and description against test data in the cart row: [data-test="inventory-item-name"] (also link [data-test="item-4-title-link"]) and [data-test="inventory-item-desc"].
    - expect: [data-test="inventory-item-name"] has exact text 'Sauce Labs Backpack' (matches itemName from test data)
    - expect: [data-test="inventory-item-desc"] has exact text 'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.' (matches itemDescription from test data)
    - expect: Failure condition: any mismatch in name or description, an empty cart list, quantity other than '1', or a URL other than /cart.html fails the test
