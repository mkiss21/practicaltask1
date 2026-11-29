Feature: EPAM website navigation and content

  Scenario: Open the EPAM homepage
    Given I open the EPAM homepage
    Then the page title should contain "EPAM"

  Scenario Outline: Navigate to EPAM pages from the homepage
    Given I open the EPAM homepage
    When I navigate to the "<page>" page
    Then the URL should contain "<path>"

    Examples:
      | page     | path      |
      | Careers  | /careers  |
      | Services | /services |

  Scenario: Display the About page heading
    Given I open the EPAM About page
    Then the About page heading should be displayed

  Scenario: Display the main navigation
    Given I open the EPAM homepage
    Then the main navigation should be displayed