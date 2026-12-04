
describe("Portfolio E2E Testing", () => {
  it("loads the portfolio homepage", () => {
    cy.visit("http://localhost:5174/");

    cy.get("body").should("be.visible");
    cy.get("nav").should("exist");
  });

  it("opens the Education page", () => {
    cy.visit("http://localhost:5174/education");

    cy.get("body").should("be.visible");
    cy.url().should("include", "/education");
  });

  it("opens the Contact page", () => {
    cy.visit("http://localhost:5174/contact");

    cy.get("body").should("be.visible");
    cy.url().should("include", "/contact");
  });
});
