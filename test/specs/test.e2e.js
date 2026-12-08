const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')

describe('Login validation', () => {
    it('should reject invalid credentials', async () => {
        await LoginPage.open()
        await LoginPage.login('invalid_user', 'invalid_password')

        await expect($('//h3[@data-test="error"]')).toHaveText(
            expect.stringContaining('Epic sadface')
        )
    })
})

