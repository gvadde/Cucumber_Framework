package testRunner;

import org.junit.runner.RunWith;

import cucumber.api.CucumberOptions;
import cucumber.api.junit.Cucumber;
import cucumber.api.testng.AbstractTestNGCucumberTests;

@RunWith(Cucumber.class)
@CucumberOptions(dryRun = false,
features = {"./FeatureFile/ERP.feature"},
monochrome = true,glue = {"stepDefinition"},
plugin = {"pretty","html:target/report/cucumber.html"})
public class AppTest extends AbstractTestNGCucumberTests {

}
