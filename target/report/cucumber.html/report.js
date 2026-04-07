$(document).ready(function() {var formatter = new CucumberHTML.DOMFormatter($('.cucumber-report'));formatter.uri("./FeatureFile/ERP.feature");
formatter.feature({
  "name": "",
  "description": "As a Admin user I want to validate Suppliers and Customer modules",
  "keyword": "Feature",
  "tags": [
    {
      "name": "@tag"
    }
  ]
});
formatter.scenarioOutline({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.step({
  "name": "user provides supplier details such as \"\u003cName\u003e\",\"\u003cAddress\u003e\",\"\u003cCity\u003e\",\"\u003cCountry\u003e\",\"\u003cContactPerson\u003e\",\"\u003cPhonenumber\u003e\",\"\u003cEmail\u003e\",\"\u003cMobilenumber\u003e\",\"\u003cNotes\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "Name",
        "Address",
        "City",
        "Country",
        "ContactPerson",
        "Phonenumber",
        "Email",
        "Mobilenumber",
        "Notes"
      ]
    },
    {
      "cells": [
        "Test supplierA",
        "Lane10",
        "NewYork",
        "USA",
        "TestuserA",
        "1234567890",
        "malinatortest@gmail.com",
        "2345678912",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test supplierB",
        "Lane20",
        "NewYork",
        "USA",
        "TestuserB",
        "1234567891",
        "malinatortest2@gmail.com",
        "2345678913",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test supplierC",
        "Lane30",
        "NewYork",
        "USA",
        "TestuserC",
        "1234567892",
        "malinatortest3@gmail.com",
        "2345678914",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test supplierD",
        "Lane40",
        "NewYork",
        "USA",
        "TestuserD",
        "1234567893",
        "malinatortest4@gmail.com",
        "2345678915",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test supplierE",
        "Lane50",
        "NewYork",
        "USA",
        "TestuserE",
        "1234567894",
        "malinatortest5@gmail.com",
        "2345678916",
        "Testing"
      ]
    }
  ]
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides supplier details such as \"Test supplierA\",\"Lane10\",\"NewYork\",\"USA\",\"TestuserA\",\"1234567890\",\"malinatortest@gmail.com\",\"2345678912\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides supplier details such as \"Test supplierB\",\"Lane20\",\"NewYork\",\"USA\",\"TestuserB\",\"1234567891\",\"malinatortest2@gmail.com\",\"2345678913\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides supplier details such as \"Test supplierC\",\"Lane30\",\"NewYork\",\"USA\",\"TestuserC\",\"1234567892\",\"malinatortest3@gmail.com\",\"2345678914\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides supplier details such as \"Test supplierD\",\"Lane40\",\"NewYork\",\"USA\",\"TestuserD\",\"1234567893\",\"malinatortest4@gmail.com\",\"2345678915\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Suppliers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@suppliers"
    }
  ]
});
formatter.step({
  "name": "user is on add suppliers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures suppliers number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides supplier details such as \"Test supplierE\",\"Lane50\",\"NewYork\",\"USA\",\"TestuserE\",\"1234567894\",\"malinatortest5@gmail.com\",\"2345678916\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the supplier number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding supplier record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenarioOutline({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.step({
  "name": "user provides customer details such as \"\u003cName\u003e\",\"\u003cAddress\u003e\",\"\u003cCity\u003e\",\"\u003cCountry\u003e\",\"\u003cContactPerson\u003e\",\"\u003cPhonenumber\u003e\",\"\u003cEmail\u003e\",\"\u003cMobilenumber\u003e\",\"\u003cNotes\u003e\"",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.examples({
  "name": "",
  "description": "",
  "keyword": "Examples",
  "rows": [
    {
      "cells": [
        "Name",
        "Address",
        "City",
        "Country",
        "ContactPerson",
        "Phonenumber",
        "Email",
        "Mobilenumber",
        "Notes"
      ]
    },
    {
      "cells": [
        "Test CustomerA",
        "street10",
        "NewYork",
        "USA",
        "Testreporter1",
        "1234567890",
        "testmalinator91@gmail.com",
        "2345678425",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test CustomerB",
        "street20",
        "NewYork",
        "USA",
        "Testreporter2",
        "1234577891",
        "testmalinator92@gmail.com",
        "2345678426",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test CustomerC",
        "street30",
        "NewYork",
        "USA",
        "Testreporter3",
        "1234587892",
        "testmalinator93@gmail.com",
        "2345678427",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test CustomerD",
        "street40",
        "NewYork",
        "USA",
        "Testreporter4",
        "1234597893",
        "testmalinator94@gmail.com",
        "2345678428",
        "Testing"
      ]
    },
    {
      "cells": [
        "Test CustomerE",
        "street50",
        "NewYork",
        "USA",
        "Testreporter5",
        "1234557894",
        "testmalinator95@gmail.com",
        "2345678429",
        "Testing"
      ]
    }
  ]
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides customer details such as \"Test CustomerA\",\"street10\",\"NewYork\",\"USA\",\"Testreporter1\",\"1234567890\",\"testmalinator91@gmail.com\",\"2345678425\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides customer details such as \"Test CustomerB\",\"street20\",\"NewYork\",\"USA\",\"Testreporter2\",\"1234577891\",\"testmalinator92@gmail.com\",\"2345678426\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides customer details such as \"Test CustomerC\",\"street30\",\"NewYork\",\"USA\",\"Testreporter3\",\"1234587892\",\"testmalinator93@gmail.com\",\"2345678427\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides customer details such as \"Test CustomerD\",\"street40\",\"NewYork\",\"USA\",\"Testreporter4\",\"1234597893\",\"testmalinator94@gmail.com\",\"2345678428\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.background({
  "name": "",
  "description": "Sucessfull Login",
  "keyword": "Background"
});
formatter.step({
  "name": "application is launched and user is on login page",
  "keyword": "Given "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "User enter username as \"admin\" and password as \"master\"",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "click on login button",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "Dashboard should be displayed",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.scenario({
  "name": "",
  "description": "As Admin user I want to validate Customers with multiple data",
  "keyword": "Scenario Outline",
  "tags": [
    {
      "name": "@tag"
    },
    {
      "name": "@Customers"
    }
  ]
});
formatter.step({
  "name": "user is on add customers page",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user captures customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user provides customer details such as \"Test CustomerE\",\"street50\",\"NewYork\",\"USA\",\"Testreporter5\",\"1234557894\",\"testmalinator95@gmail.com\",\"2345678429\",\"Testing\"",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on Add",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on confirm ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user clicks on alert window ok",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user searches with the Customer number",
  "keyword": "And "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user can validate the corresponding Customer record",
  "keyword": "Then "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
formatter.step({
  "name": "user close browser",
  "keyword": "When "
});
formatter.match({});
formatter.result({
  "status": "undefined"
});
});