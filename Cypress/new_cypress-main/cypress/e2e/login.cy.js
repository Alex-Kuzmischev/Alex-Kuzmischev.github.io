describe('Проверка авторизации', function () {

   it('Верный пароль и верный логин', function () {   
        cy.visit('https://login.qa.studio/');         // Зашел на сайт логин QA.

        cy.get('#mail').type('german@dolnikov.ru');  // Находим поле mail, вводим верный логин.
        cy.get('#pass').type('iLoveqastudio1');       // Находим поле пароль, вводим верный пароль.
        cy.get('#loginButton').click();               // Нажал войти.

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю что авторизация прошла успешно.
        cy.get('#messageHeader').should('be.visible');  // Есть сообщение текст и он виден для пользователя.
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть кнопка "крестик" и она видна для пользователя.
    })

    it('Логика восстановления пароля', function () {   
        cy.visit('https://login.qa.studio/');         // Зашел на сайт логин QA.

        cy.get('#forgotEmailButton').click();               // Нажал на кнопку "забыл пароль"
        cy.get('#mailForgot').type('Jason@Statham.ru');   // Находим поле mail, вводиме новую почту.
        cy.get('#restoreEmailButton').click();             // Нажал на кнопку "отправить код".
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); // Проверяю что код отправлен на почту.
        cy.get('#messageHeader').should('be.visible');               // Есть сообщение текст и он виден для пользователя.
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');  // Есть кнопка "крестик" и она видна для пользователя.
    })

    it('Верный пароль и НЕ верный логин', function () {   
        cy.visit('https://login.qa.studio/');         // Зашел на сайт логин QA.

        cy.get('#mail').type('Jason@Statham.ru');  // Находим поле mail, вводим НЕ верный логин.
        cy.get('#pass').type('iLoveqastudio1');       // Находим поле пароль, вводим верный пароль.
        cy.get('#loginButton').click();               // Нажал войти.

        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // Проверяю что авторизация не удалась.
        cy.get('#messageHeader').should('be.visible');  // Есть сообщение текст и он виден для пользователя.
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть кнопка "крестик" и она видна для пользователя.
    })


    it('Логин без @', function () {   
        cy.visit('https://login.qa.studio/');         // Зашел на сайт логин QA.

        cy.get('#mail').type('germandolnikov.ru');  // Находим поле mail, вводим логин без @.
        cy.get('#pass').type('iLoveqastudio1');       // Находим поле пароль, вводим верный пароль.
        cy.get('#loginButton').click();               // Нажал войти.

        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // Сообщении о проблемах с валидацией.
        cy.get('#messageHeader').should('be.visible');  // Есть сообщение текст и он виден для пользователя.
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть кнопка "крестик" и она видна для пользователя.
    })

    it('Верный пароль и строчные буквы в логине', function () {   
        cy.visit('https://login.qa.studio/');         // Зашел на сайт логин QA.

        cy.get('#mail').type('GerMan@Dolnikov.ru');  // Находим поле mail, вводим большие буквы в логине.
        cy.get('#pass').type('iLoveqastudio1');       // Находим поле пароль, вводим верный пароль.
        cy.get('#loginButton').click();               // Нажал войти.

       cy.get('#messageHeader').contains('Авторизация прошла успешно'); // Проверяю что авторизация прошла успешно.
        cy.get('#messageHeader').should('be.visible');  // Есть сообщение текст и он виден для пользователя.
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // Есть кнопка "крестик" и она видна для пользователя.
    })
 })