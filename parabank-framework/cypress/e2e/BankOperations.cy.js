//const { describe} = require("mocha");
//const cypress = require("cypress");

describe("Bank Testing", () => {
    let user;

    beforeEach(() => {
        cy.fixture('example').then((data) => {
        user = data
        })
    })
    it("T-001 Transfer money between accounts", () => {
        cy.visit("https://parabank.parasoft.com/parabank/index.htm");
        cy.get("input[name='username']")
            .type(user.username)
            .should("have.value",user.username);
        cy.get("input[name='password']")
            .type(user.password)
            .should("have.value",user.password);
        cy.get("[value = 'Log In']")
            .click();

        //Start Transference process
        cy.get("#leftPanel ul li")
            .contains("Transfer Funds")
            .click();

        cy.get("#amount")
            .type(user.totalAmount);

        cy.get("#fromAccountId")
            .select(user.originAccount);
        cy.get("#toAccountId")
            .select(user.destAccount);

        cy.get("[value='Transfer']")
            .should("be.visible")
            .click()

        cy.get("#fromAccountIdResult")
            .should("have.text", user.originAccount);
        cy.get("#toAccountIdResult")
            .should("have.text", user.destAccount);
        
        //Check transference
        cy.get("#leftPanel ul li")
            .contains("Accounts Overview")
            .click();
        cy.get("#accountTable tbody tr")
            .contains(user.originAccount)
            .click();
        cy.get("#transactionTable tbody tr:last-child td")
            .eq(1)
            .should("have.text", "Funds Transfer Sent")
            .click();

        
        cy.get("#rightPanel table tbody tr td")
            .should("contain", "Debit");
        cy.get("#rightPanel table tbody tr:last-child td:last-child")
            .should("contain", `$${user.totalAmount},00`);
    })

    it("Open new Account", () => {
        
        cy.visit("https://parabank.parasoft.com/parabank/index.htm");
        cy.get("input[name='username']")
            .type(user.username)
            .should("have.value",user.username);
        cy.get("input[name='password']")
            .type(user.password)
            .should("have.value",user.password);
        cy.get("[value = 'Log In']")
            .click();

        //Opening account
        cy.get("#leftPanel ul li")
            .contains("Open New Account").click();
        cy.get("#type")
            .select(user.accountType);
        cy.get("#fromAccountId")
            .select(user.originAccount);
        cy.get('[value="Open New Account"]')
            .should("be.visible")
            .click();

        cy.get('#newAccountId')
            .should('be.visible')
            .invoke('text')
            .should('not.be.empty')
            .as('accountCreated');
        
        cy.get('@accountCreated').then((accountCreated) => {
            cy.get("#leftPanel ul li")
                .contains("Accounts Overview")
                .click();
            cy.get("#accountTable tbody tr td")
                .contains(accountCreated)
                .click()
        });
    })
})