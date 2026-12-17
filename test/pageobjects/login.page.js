const { $ } = require('@wdio/globals')
const Page = require('./page');

class LoginPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inputUsername () {
        return $('//input[@id="user-name"]');
    }
    get inputPassword () {
        return $('//input[@id="password"]');
    }
    get btnSubmit () {
        return $('//input[@type="submit" and @value="Login"]');
    }

    async login (username, password) {
        await this.inputUsername.setValue(username);
        await this.inputPassword.setValue(password);
        await this.btnSubmit.click();
    }
    open () {
        return super.open('/');
    }
}

module.exports = new LoginPage();
