import React from "react";

// Social media icon-gulor jonno inline SVG component toiri kora hoyeche
const FacebookIcon = () => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z"></path></svg>
);

const YoutubeIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z"></path></svg>
);

const GithubIcon = () => (
    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12,2C6.477,2,2,6.477,2,12c0,4.419,2.865,8.166,6.839,9.491c0.5,0.092,0.682-0.217,0.682-0.482 c0-0.237-0.009-0.865-0.014-1.699c-2.782,0.602-3.369-1.34-3.369-1.34c-0.455-1.157-1.11-1.465-1.11-1.465 c-0.908-0.62,0.069-0.608,0.069-0.608c1.004,0.07,1.532,1.03,1.532,1.03c0.891,1.529,2.341,1.089,2.91,0.833 c0.092-0.647,0.349-1.086,0.635-1.337c-2.22-0.251-4.555-1.111-4.555-4.943c0-1.091,0.39-1.984,1.032-2.682 C6.536,9.444,6.203,8.39,6.695,7.185c0,0,0.84-0.269,2.75,1.025C10.296,8.093,11.15,8.02,12,8.02 c0.85,0,1.704,0.073,2.555,0.22c1.91-1.293,2.748-1.025,2.748-1.025c0.492,1.205,0.159,2.259,0.05,2.52 C16.57,9.924,16.96,10.83,16.96,11.921c0,3.841-2.337,4.686-4.565,4.935c0.359,0.307,0.679,0.917,0.679,1.852 c0,1.336-0.012,2.415-0.012,2.741c0,0.267,0.18,0.577,0.688,0.481C19.135,20.166,22,16.419,22,12C22,6.477,17.523,2,12,2z"></path></svg>
);


// Ei component-ti "Contact Us" page toiri korbe
const ContactPage = () => {
  return (
    <div className="py-24 bg-luxora-bg font-poppins">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold font-playfair text-luxora-primary">Get In Touch</h1>
          <p className="text-luxora-gray mt-4 max-w-2xl mx-auto text-lg">
            We’d love to hear from you! Whether you have a question, feedback, or a business inquiry, our team is here to help.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Page-er dan dike contact details o form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-lg shadow-xl">
              <h3 className="text-4xl font-bold font-playfair text-luxora-primary mb-8">Send us a message</h3>
              <form action="#" method="POST" className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                          <label htmlFor="name" className="block text-sm font-medium text-luxora-gray mb-1">Full Name</label>
                          <input type="text" id="name" name="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-luxora-gold focus:border-luxora-gold" placeholder="John Doe" />
                      </div>
                       <div>
                          <label htmlFor="email" className="block text-sm font-medium text-luxora-gray mb-1">Email Address</label>
                          <input type="email" id="email" name="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-luxora-gold focus:border-luxora-gold" placeholder="you@example.com" />
                      </div>
                  </div>
                  <div>
                      <label htmlFor="message" className="block text-sm font-medium text-luxora-gray mb-1">Message</label>
                      <textarea id="message" name="message" rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-luxora-gold focus:border-luxora-gold" placeholder="Your message here..."></textarea>
                  </div>
                  <div>
                      <button type="submit" className="w-full bg-luxora-gold text-luxora-primary px-6 py-4 rounded-lg text-lg font-semibold hover:bg-luxora-highlight hover:text-white transition-all duration-300">
                          Send Message
                      </button>
                  </div>
              </form>
          </div>

           {/* Page-er bam dike image o contact info */}
           <div className="lg:col-span-5">
               <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl">
                 <h3 className="text-3xl font-bold font-playfair text-luxora-primary mb-6">Contact Information</h3>
                <div className="space-y-4 text-luxora-gray text-lg">
                    <div><p className="font-semibold text-luxora-primary">Phone:</p><span>+44 548 954 2251</span></div>
                    <div><p className="font-semibold text-luxora-primary">Email:</p><span>support@luxora.com</span></div>
                    <div><p className="font-semibold text-luxora-primary">Address:</p><span>123 Luxury Avenue, Dhaka, Bangladesh</span></div>
                </div>
                {/* Social media link gulo */}
                <div className="flex space-x-6 mt-8 text-3xl text-luxora-primary">
                    <a href="#" target="_blank" className="hover:text-luxora-gold transition-colors"><FacebookIcon /></a>
                    <a href="#" target="_blank" className="hover:text-luxora-gold transition-colors"><YoutubeIcon /></a>
                    <a href="#" target="_blank" className="hover:text-luxora-gold transition-colors"><GithubIcon /></a>
                </div>
               </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

