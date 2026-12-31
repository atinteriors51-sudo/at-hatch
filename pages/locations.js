import { html, page } from 'lib/html.js';
export const access = 'public';

const ranges = [[1,15],[17,24],[25,32],[33,37],[38,45],[46,57],[58,67],[68,75],[76,95],[99,113],[114,115]];
const sectors = ranges.flatMap(([a,b]) => Array.from({length:b-a+1}, (_,i) => a+i));
const localities = ['Sadar Bazar','Civil Lines','New Colony','Jacobpura','Laxman Vihar','Rajendra Park','Ashok Vihar','Palam Vihar','Sheetla Colony','Basai Road','Khandsa Road','Kadipur','Carterpuri','DLF Phase 1','DLF Phase 2','DLF Phase 3','DLF Phase 4','DLF Phase 5','Golf Course Road','Golf Course Extension Road','Sushant Lok 1','Sushant Lok 2','Sushant Lok 3','South City 1','South City 2','Nirvana Country','Malibu Town','Unitech World','Hamilton Court','MG Road','Dwarka Expressway','SPR Road','Sohna Road','Vatika India Next','Bajghera','Daulatabad','Hayatpur','Garhi Harsaru','Badshahpur','Sohna','Gwal Pahari','Tikri','Wazirabad','Islampur','Jharsa','Fazilpur','Behrampur','Dhankot','IMT Manesar','Residential Manesar','Cyber City','Cyber Hub','Udyog Vihar Phase 1','Udyog Vihar Phase 2','Udyog Vihar Phase 3','Udyog Vihar Phase 4','Udyog Vihar Phase 5','Udyog Vihar Phase 6'];
const slug = s => s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function leadForm() {
  return html`<form class="lead-form" action="https://formsubmit.co/atinteriors51@gmail.com" method="POST">
    <input type="hidden" name="_subject" value="New Website Lead – AT Interiors">
    <input type="hidden" name="_template" value="table">
    <input type="hidden" name="_next" value="https://www.atinteriors.in/thank-you.html">
    <input type="hidden" name="_captcha" value="true">
    <input name="Full Name" placeholder="Full Name *" required maxlength="100">
    <input name="Mobile Number" type="tel" placeholder="Mobile Number *" required pattern="[+]?[0-9\\s-]{10,15}">
    <input name="email" type="email" placeholder="Email Address">
    <input name="Property Location / Gurgaon Sector" placeholder="Property Location *" required value="Gurgaon">
    <select name="Property Type" required><option value="">Property Type *</option><option>2BHK</option><option>3BHK</option><option>4BHK</option><option>Villa</option><option>Office</option><option>Showroom</option><option>Other</option></select>
    <select name="Service Required" required><option value="">Service Required *</option><option>Home Interiors</option><option>Flat Interiors</option><option>Office Interiors</option><option>Showroom Interiors</option><option>Rooftop Pergola</option><option>Modular Kitchen</option><option>Painting</option><option>Renovation</option><option>Other</option></select>
    <input name="Approximate Budget" placeholder="Approximate Budget">
    <select name="Preferred Contact Method"><option>Call</option><option>WhatsApp</option></select>
    <textarea name="Project Description / Requirements" placeholder="Project requirements"></textarea>
    <input type="hidden" name="Service / Page" value="Gurgaon Location Directory">
    <button class="btn dark" type="submit">Request a Consultation</button>
  </form>`;
}
export default async function(req,res) {
  const sectorLinks = sectors.map(n => html`<a href="/interior-designer-sector-${n}-gurgaon">Sector ${n}</a>`);
  const areaLinks = localities.map(n => html`<a href="/interior-designer-${slug(n)}-gurgaon">${n}</a>`);
  const body = html`
    <header class="site-header" style="position:absolute">
      <a class="brand" href="/">AT INTERIORS<small>DESIGN · BUILD · TRANSFORM</small></a>
      <nav class="nav"><a href="/#services">Services</a><a href="/#projects">Projects</a><a href="/locations">Locations</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>
      <a class="btn" href="/#contact">Get Consultation</a>
    </header>
    <main>
      <section class="page-hero"><div class="section-inner">
        <p class="eyebrow">Gurugram service directory</p>
        <h1>Interior Designers Across Gurgaon.</h1>
        <p class="copy">Explore AT Interiors service coverage across Old Gurgaon, New Gurgaon, premium residential neighbourhoods, commercial hubs, Sohna Road, Dwarka Expressway and Manesar. Select a sector or locality to view relevant services and enquire.</p>
      </div></section>
      <section class="section"><div class="section-inner">
        <h2>Sector-wise coverage</h2>
        <p class="copy">We welcome enquiries from the sectors listed below. Please confirm the exact project address and sector designation with our team when enquiring.</p>
        <div class="location-list">${sectorLinks}</div>
        <h2 style="margin-top:65px">Localities & neighbourhoods</h2>
        <div class="location-list">${areaLinks}</div>
      </div></section>
      <section class="section contact-wrap"><div class="section-inner">
        <h2>Planning a project in Gurgaon?</h2>
        ${html.raw(leadForm())}
      </div></section>
    </main>
    <footer class="site-footer"><div class="footer-grid">
      <div><a class="brand" href="/">AT INTERIORS</a><p>Interior design and turnkey solutions across Gurgaon and NCR.</p></div>
      <div><b>Explore</b><p><a href="/locations">Service Locations</a><br><a href="/residential-interior-design-gurgaon">Residential</a><br><a href="/office-interior-design-gurgaon">Office</a></p></div>
      <div><b>Contact</b><p><a href="tel:+918851887693">+91 88518 87693</a><br><a href="mailto:atinteriors51@gmail.com">atinteriors51@gmail.com</a></p></div>
    </div></footer>
    <a class="float-wa" href="https://wa.me/918851887693">WhatsApp ↗</a>
    <div class="mobile-cta"><a href="tel:+918851887693">Call Now</a><a href="/#contact">Get Enquiry</a></div>`;
  return res.send(page({
    title:'Gurgaon Locations | AT Interiors – Interior Designer Across Gurugram',
    description:'Explore AT Interiors service locations across Gurgaon sectors, DLF, Golf Course Road, Sohna Road, Dwarka Expressway, Manesar and NCR.',
    canonical:'https://www.atinteriors.in/locations'
  }, body));
}