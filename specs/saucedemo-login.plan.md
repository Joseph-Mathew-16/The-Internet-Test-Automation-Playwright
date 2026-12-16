# SauceDemo Login Test Plan

## Application Overview

SauceDemo (https://www.saucedemo.com/) login page. Single scenario: successful login with standard_user / secret_sauce, landing on the inventory page.

## Test Scenarios

### 1. Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with standard_user

**File:** `tests/login/successful-login.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/ (fresh browser context, no session).
    - expect: Page title is 'Swag Labs'
    - expect: Username input getByPlaceholder('Username') (also [data-test="username"], #user-name) is visible
    - expect: Password input getByPlaceholder('Password') (also [data-test="password"], #password, type=password) is visible
    - expect: Login button getByRole('button',{name:'Login'}) (also [data-test="login-button"], #login-button; it is input type=submit value=Login) is visible
  2. Fill the username field getByPlaceholder('Username') with 'standard_user'.
    - expect: Field value is 'standard_user'
  3. Fill the password field getByPlaceholder('Password') with 'secret_sauce'.
    - expect: Field value is 'secret_sauce' and is masked
  4. Click getByRole('button',{name:'Login'}).
    - expect: URL becomes https://www.saucedemo.com/inventory.html (toHaveURL(/inventory\.html/))
    - expect: No error message is shown (locator [data-test="error"] has count 0)
  5. Verify the inventory page header and content.
    - expect: Title getByText('Products') / locator('[data-test="title"]') is visible with text 'Products'
    - expect: Logo locator('.app_logo') shows 'Swag Labs'
    - expect: Inventory list locator('[data-test="inventory-list"]') is visible
    - expect: locator('[data-test="inventory-item"]') count is 6
    - expect: Cart link locator('[data-test="shopping-cart-link"]') (role=button, aria-label 'Cart, empty') is visible
    - expect: Cart badge locator('[data-test="shopping-cart-badge"]') is not present (cart empty)
    - expect: Sort dropdown locator('[data-test="product-sort-container"]') (aria-label 'Sort products') is visible, default 'Name (A to Z)'
    - expect: Menu button getByRole('button',{name:'Open Menu'}) (#react-burger-menu-btn) is present
    - expect: Login form inputs are no longer visible
