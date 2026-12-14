export const Locators = {
    flashMessage: '#flash',
} as const;

export const Roles = {
    usernameField: { role: 'textbox', options: { name: 'Username' } },
    passwordField: { role: 'textbox', options: { name: 'Password' } },
    loginButton: { role: 'button', options: { name: 'Login' } },
} as const;
