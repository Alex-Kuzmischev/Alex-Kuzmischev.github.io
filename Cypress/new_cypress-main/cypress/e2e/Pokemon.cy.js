 describe('Покупка аватара в покемонах', function () {

   it('Верный пароль и верный логин', function () {   
        cy.visit('https://pokemonbattle.ru/');         // Зашел на сайт логин покемонов.

        cy.get('#k_email').type('USER_LOGIN');  // Находим поле mail, вводим верный логин.
        cy.get('#k_password').type('USER_PASSWORD');       // Находим поле пароль, вводим верный пароль.
        cy.get('.MuiButton-root').click();               // Нажал войти.

        cy.wait(2000);

        cy.get('.style_1_heading_38_400_pokemon_classic').contains('Покемоны'); // Проверяю что авторизация прошла успешно.
        cy.get('.style_1_heading_38_400_pokemon_classic').should('be.visible');  // Есть сообщение Покемоны и оно видено для пользователя.
        
        cy.get('.header_card_trainer').click();     // Нажал на кнопку своего тренера.

    

        cy.get('[data-qa="shop"]').click();     // Нажал на кнопку смена аватара.

    

        cy.get('.available > button').first().click();   // кликаем Купить у первого доступного аватара
        cy.get('.card_number').type('4111111111111111');                     // вводим номер карты
        cy.get('.card_csv').type('125');                             // вводим CVV карты
        cy.get('.card_date').type('1234');                           // вводим срок действия карты
        cy.get('.card_name').type('JasonStatham');                           // вводим имя владельца действия карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();     // нажимаем кнопку Оплатить
        cy.get('.threeds_number').type('56456');                            // вводим код подтверждения СМС
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // нажимаем кнопку Оплатить
        cy.contains('Покупка прошла успешно').should('be.visible');     // проверяем наличие и видимость сообщения об успешной покупке
    })

        
 })