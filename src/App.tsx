import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyJoin from './components/WhyJoin';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <WhyJoin />
      <RegistrationForm />
      <Footer />
    </div>
  );
}

export default App;
