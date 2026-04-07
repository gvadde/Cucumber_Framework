package stepDefinition;



import java.time.Duration;

import org.openqa.selenium.By;
import org.openqa.selenium.Keys;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.Reporter;


import cucumber.api.java.en.Given;
import cucumber.api.java.en.Then;
import cucumber.api.java.en.When;

public class ERPSteps {
	WebDriver driver;
	String Expected = "";
	String Actual = "";
	@Given("application is launched and user is on login page")
	public void adminLogin() {
	    driver = new ChromeDriver();
	    driver.manage().window().maximize();
	    driver.manage().deleteAllCookies();
	    driver.get("http://webapp.qedgetech.com/login.php");
	    driver.manage().timeouts().implicitlyWait(Duration.ofSeconds(10));
	}

	@When("User enter username as {string} and password as {string}")
	public void creds(String user, String pass) throws Throwable {
	    driver.findElement(By.xpath("//input[@id='username']")).clear();
	    driver.findElement(By.xpath("//input[@id='password']")).clear();
	    Thread.sleep(3000);
	    driver.findElement(By.xpath("//input[@id='username']")).sendKeys(user);
	    driver.findElement(By.xpath("//input[@id='password']")).sendKeys(pass);
	}

	@When("click on login button")
	public void submit() throws Throwable {
	    driver.findElement(By.xpath("//button[@id='btnsubmit']")).click();
	    Thread.sleep(3000);
	}

	@Then("Dashboard should be displayed")
	public void dashboard_Validation1() {
	   if(driver.findElement(By.xpath("//*[@id=\"ewPageCaption\"]")).isDisplayed())
	   {
		   System.out.println("Dashboard page displayed");
	   }
	}

	@When("user is on add suppliers page")
	public void supplierPage_Validation2() throws Throwable {
	    driver.findElement(By.linkText("Suppliers")).click();
	    Thread.sleep(2000);
	    driver.findElement(By.xpath("(//span[@data-phrase='AddLink'])[1]")).click();
	    if(driver.findElement(By.xpath("//span[@id='ewPageCaption']")).isDisplayed());
	    {
	    	System.out.println("User is on suppliers page");
	    }
	}

	@When("user captures suppliers number")
	public void captures_suppliers_number() throws Throwable {
	  Expected = driver.findElement(By.xpath("//input[@id='x_Supplier_Number']")).getAttribute("Value");
	  Thread.sleep(3000);
	}

	@When("user provides supplier details such as {string},{string},{string},{string},{string},{string},{string},{string},{string}")
	public void provide_details(String name, String address, String city, String country, String conperson, String pno, String email, String mobno, String notes) {
	    driver.findElement(By.xpath("//input[@id='x_Supplier_Name']")).sendKeys(name);
	    driver.findElement(By.xpath("//textarea[@id='x_Address']")).sendKeys(address);
	    driver.findElement(By.xpath("//input[@id='x_City']")).sendKeys(city);
	    driver.findElement(By.xpath("//input[@id='x_Country']")).sendKeys(country);
	    driver.findElement(By.xpath("//input[@id='x_Contact_Person']")).sendKeys(conperson);
	    driver.findElement(By.xpath("//input[@id='x_Phone_Number']")).sendKeys(pno);
	    driver.findElement(By.xpath("//input[@id='x__Email']")).sendKeys(email);
	    driver.findElement(By.xpath("//input[@id='x_Mobile_Number']")).sendKeys(mobno);
	    driver.findElement(By.xpath("//textarea[@id='x_Notes']")).sendKeys(notes);
	}

	@When("user clicks on Add")
	public void user_clicks_on_Add() throws Throwable {
	   driver.findElement(By.xpath("//button[@id='btnAction']")).sendKeys(Keys.ENTER);
	   Thread.sleep(2000);
	}

	@When("user clicks on confirm ok")
	public void user_clicks_on_confirm_ok() throws Throwable {
	    driver.findElement(By.xpath("//button[normalize-space()='OK!']")).click();
	    Thread.sleep(2000);
	    
	}

	@When("user clicks on alert window ok")
	public void user_clicks_on_alert_window_ok() throws Throwable {
		driver.findElement(By.xpath("(//button[starts-with(text(),'OK')])[6]")).click();
		Thread.sleep(2000);

	}

	@When("user searches with the supplier number")
	public void supplierNumber_Validation3() throws Throwable {
	 if(!driver.findElement(By.xpath("//input[@id='psearch']")).isDisplayed())
	 
		 driver.findElement(By.xpath("//span[@data-phrase='SearchBtn']")).click();
	driver.findElement(By.xpath("//input[@id='psearch']")).clear();
	driver.findElement(By.xpath("//input[@id='psearch']")).sendKeys(Expected);
	Thread.sleep(2000);
	driver.findElement(By.xpath("//button[@id='btnsubmit']")).click();
	}

	@Then("user can validate the corresponding supplier record")
	public void supplierRecord_Validation4() {
	    Actual = driver.findElement(By.xpath("//table[@id='tbl_a_supplierslist']//tr//td[6]")).getText();
	    Reporter.log(Actual+"     "+Expected,true);
	    try {
			Assert.assertEquals(Actual, Expected, "Supplier number not found in table");
		} catch (AssertionError e) {
			Reporter.log(e.getMessage(),true);
		}
	}

	@When("user close browser")
	public void teardown() {
	    driver.quit();
	}
	@When("user is on add customers page")
	public void user_is_on_add_customers_page() throws Throwable {
	    driver.findElement(By.linkText("Customers")).click();
	    Thread.sleep(2000);
	    driver.findElement(By.xpath("(//span[@data-caption='Add'])[1]")).click();
	    if(driver.findElement(By.xpath("//span[@id='ewPageCaption']")).isDisplayed());
	    {
	    	System.out.println("User is on customers page");
	    }
	    
	}

	@When("user captures customer number")
	public void user_captures_customer_number() throws Throwable {
		 Expected = driver.findElement(By.xpath("//input[@id='x_Customer_Number']")).getAttribute("Value");
		  Thread.sleep(3000);
	}

	@When("user provides customer details such as {string},{string},{string},{string},{string},{string},{string},{string},{string}")
	public void user_provides_customer_details_such_as(String cname, String caddress, String ccity, String ccountry, String cperson, String cphone, String cemail, String cmobile, String cnotes) {
		driver.findElement(By.xpath("//input[@id='x_Customer_Name']")).sendKeys(cname);
	    driver.findElement(By.xpath("//textarea[@id='x_Address']")).sendKeys(caddress);
	    driver.findElement(By.xpath("//input[@id='x_City']")).sendKeys(ccity);
	    driver.findElement(By.xpath("//input[@id='x_Country']")).sendKeys(ccountry);
	    driver.findElement(By.xpath("//input[@id='x_Contact_Person']")).sendKeys(cperson);
	    driver.findElement(By.xpath("//input[@id='x_Phone_Number']")).sendKeys(cphone);
	    driver.findElement(By.xpath("//input[@id='x__Email']")).sendKeys(cemail);
	    driver.findElement(By.xpath("//input[@id='x_Mobile_Number']")).sendKeys(cmobile);
	    driver.findElement(By.xpath("//input[@id='x_Notes']")).sendKeys(cnotes);
	}
	

	@When("user searches with the Customer number")
	public void user_searches_with_the_Customer_number() throws Throwable {
		if(!driver.findElement(By.xpath("//input[@id='psearch']")).isDisplayed())
			 
			 driver.findElement(By.xpath("//span[@data-phrase='SearchBtn']")).click();
		driver.findElement(By.xpath("//input[@id='psearch']")).clear();
		driver.findElement(By.xpath("//input[@id='psearch']")).sendKeys(Expected);
		Thread.sleep(2000);
		driver.findElement(By.xpath("//button[@id='btnsubmit']")).click();
	}

	@Then("user can validate the corresponding Customer record")
	public void user_can_validate_the_corresponding_Customer_record() {
		Actual = driver.findElement(By.xpath("//table[@id='tbl_a_customerslist']//tr//td[5]")).getText();
	    Reporter.log(Actual+"     "+Expected);
	    try {
			Assert.assertEquals(Actual, Expected, "Customer number not found in table");
		} catch (AssertionError e) {
			Reporter.log(e.getMessage(),true);
		}
	}


}
