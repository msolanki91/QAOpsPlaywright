Feature: Ecommerce Validations

@Regression
Scenario: Placing the Order
  Given a login to Ecommerce application with "solankimayaank@gmail.com" and "Mayank@123"
    When Add "ZARA COAT 3" to the cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and place the order
    Then Verify the order is present in the OrderHistory



     @Validation
  Scenario Outline: Placing the Order
  Given a login to Ecommerce2 application with "<username> " and "<password>"
   Then Verify Error message is displayed
   Examples:
     | username              | password |
     |solankimayank@gmail.com|Mayank@123|