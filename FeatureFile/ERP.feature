@tag
Feature:
As a Admin user I want to validate Suppliers and Customer modules
Background:
Sucessfull Login
Given application is launched and user is on login page 
When User enter username as "admin" and password as "master"
And click on login button
Then Dashboard should be displayed
@suppliers
Scenario Outline:
As Admin user I want to validate Suppliers with multiple data
When user is on add suppliers page
And user captures suppliers number
And user provides supplier details such as "<Name>","<Address>","<City>","<Country>","<ContactPerson>","<Phonenumber>","<Email>","<Mobilenumber>","<Notes>"
And user clicks on Add
And user clicks on confirm ok
And user clicks on alert window ok
And user searches with the supplier number
Then user can validate the corresponding supplier record
When user close browser
Examples:
|Name|Address|City|Country|ContactPerson|Phonenumber|Email|Mobilenumber|Notes|
|Test supplierA|Lane10|NewYork|USA|TestuserA|1234567890|malinatortest@gmail.com|2345678912|Testing|
|Test supplierB|Lane20|NewYork|USA|TestuserB|1234567891|malinatortest2@gmail.com|2345678913|Testing|
|Test supplierC|Lane30|NewYork|USA|TestuserC|1234567892|malinatortest3@gmail.com|2345678914|Testing|
|Test supplierD|Lane40|NewYork|USA|TestuserD|1234567893|malinatortest4@gmail.com|2345678915|Testing|
|Test supplierE|Lane50|NewYork|USA|TestuserE|1234567894|malinatortest5@gmail.com|2345678916|Testing|

@Customers
Scenario Outline:
As Admin user I want to validate Customers with multiple data
When user is on add customers page
And user captures customer number
And user provides customer details such as "<Name>","<Address>","<City>","<Country>","<ContactPerson>","<Phonenumber>","<Email>","<Mobilenumber>","<Notes>"
And user clicks on Add
And user clicks on confirm ok
And user clicks on alert window ok
And user searches with the Customer number
Then user can validate the corresponding Customer record
When user close browser
Examples:
|Name|Address|City|Country|ContactPerson|Phonenumber|Email|Mobilenumber|Notes|
|Test CustomerA|street10|NewYork|USA|Testreporter1|1234567890|testmalinator91@gmail.com|2345678425|Testing|
|Test CustomerB|street20|NewYork|USA|Testreporter2|1234577891|testmalinator92@gmail.com|2345678426|Testing|
|Test CustomerC|street30|NewYork|USA|Testreporter3|1234587892|testmalinator93@gmail.com|2345678427|Testing|
|Test CustomerD|street40|NewYork|USA|Testreporter4|1234597893|testmalinator94@gmail.com|2345678428|Testing|
|Test CustomerE|street50|NewYork|USA|Testreporter5|1234557894|testmalinator95@gmail.com|2345678429|Testing|
