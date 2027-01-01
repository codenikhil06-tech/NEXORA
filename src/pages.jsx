/* What each page is made of, top to bottom. */
import About from "./components/About";
import Catalogue from "./components/Catalogue";
import Contact from "./components/Contact";
import Cta from "./components/Cta";
import Gaps from "./components/Gaps";
import Hero from "./components/Hero";
import Outcomes from "./components/Outcomes";
import PageHero from "./components/PageHero";
import Process from "./components/Process";
import Showcase from "./components/Showcase";
import Solutions from "./components/Solutions";
import Sources from "./components/Sources";
import Steps from "./components/Steps";
import TechStack from "./components/TechStack";
import WhyChooseUs from "./components/WhyChooseUs";
import { CONNECT_STEPS, NEXT_STEPS } from "./data";

/** The whole site in one scroll; the other pages open each part on its own. */
function Home({ prefill, onEnquire }) {
  return (
    <>
      <Hero />
      <About />
      <Outcomes />
      <Gaps />
      <Showcase onEnquire={onEnquire} />
      <WhyChooseUs />
      <ServicesParts onEnquire={onEnquire} heading="h2" />
      <IntegrationParts onEnquire={onEnquire} heading="h2" />
      <Cta
        title="Bring us one spreadsheet you are tired of."
        text="We will show you how the same work looks in a system built for your business."
      />
      <ContactPage prefill={prefill} heading="h2" />
    </>
  );
}

function ServicesParts({ onEnquire, heading }) {
  return (
    <>
      <PageHero
        heading={heading}
        id="services"
        title="One system for every department."
        lead="ERP, CRM, HR, inventory, purchase, sales and transport. We build them, automate them and connect them, so a number entered once is right everywhere."
        secondary={{ href: "#catalogue", label: "Browse All Services" }}
      />
      <Catalogue onEnquire={onEnquire} />
      <Solutions onEnquire={onEnquire} />
      <Process />
      <TechStack />
    </>
  );
}

function ServicesPage({ onEnquire }) {
  return (
    <>
      <ServicesParts onEnquire={onEnquire} />
      <Cta
        title="Which task does your team repeat every day?"
        text="Describe it to us. We will start with the department that loses the most time and connect the rest when you are ready."
        screen="automation"
        service="Business Process Automation"
        onEnquire={onEnquire}
      />
    </>
  );
}

function IntegrationParts({ onEnquire, heading }) {
  return (
    <>
      <PageHero
        heading={heading}
        id="integration"
        title="Your files and apps, finally in one place."
        lead="Excel, Google Sheets, databases and the software you already use, feeding one central system without anyone retyping data."
        secondary={{ href: "#sources", label: "See How It Connects" }}
      />
      <Sources onEnquire={onEnquire} />
      <Steps
        id="connect"
        title="How we connect your data"
        lead="Your team keeps working while the connection is set up."
        steps={CONNECT_STEPS}
        aside={{
          title: "What makes a connection possible",
          items: [
            "An API, a database login or a regular export from the software",
            "Permission from whoever owns the account",
            "Where none of these exist, we import the old data and move the work into the new system",
          ],
        }}
      />
    </>
  );
}

function IntegrationPage({ onEnquire }) {
  return (
    <>
      <IntegrationParts onEnquire={onEnquire} />
      <Cta
        title="List the apps you use. We will tell you what can connect."
        text="Send us the names of your files and software, and we will reply with what is possible."
        screen="automation"
        service="System Integration"
        onEnquire={onEnquire}
      />
    </>
  );
}

function ContactPage({ prefill, heading }) {
  return (
    <>
      <Contact prefill={prefill} heading={heading} />
      <Steps
        id="next"
        title="What happens next"
        steps={NEXT_STEPS}
        aside={{
          title: "Useful to have ready",
          items: [
            "One Excel sheet or register page you use every day",
            "The report you wish you had each morning",
            "The names of the software you use now",
          ],
        }}
      />
    </>
  );
}

export const VIEWS = {
  "/": Home,
  "/services": ServicesPage,
  "/integration": IntegrationPage,
  "/contact": ContactPage,
};
