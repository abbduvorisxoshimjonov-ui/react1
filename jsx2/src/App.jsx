import"./App.css"
import logo from './assets/Icon.svg'
import logo2 from './assets/Illustration.svg'
import logo3 from './assets/Logo.svg'
import logo4 from './assets/Logo (1).svg'
import logo5 from './assets/Logo (2).svg'
import logo6 from './assets/Logo (3).svg'
import logo7 from './assets/Logo (4).svg'
import logo8 from './assets/Logo (5).svg'
import Icon from './assets/Icon (1).svg'
import Icon2 from './assets/Icon (2).svg'
import Icon3 from './assets/Icon (3).svg'
import Frame from './assets/Frame 35.svg'


function App() {
  return(
    <>
    <nav style={{display:"flex", alignItems:"center", justifyContent:"space-between",marginLeft:100, marginRight:100, paddingTop:30}}>
      
      <div style={{display:"flex", alignItems:"center"}}>
      <img style={{width:'35px',height:"35px"}} src={logo}alt="" />
       <h1>Nexcent</h1>
    </div>

    <div style={{display: "flex", gap:40, alignItems:"center"}}>
      <a href="">Home</a>
      <a href="">Features</a>
      <a href="">Community</a>
      <a href="">Blog</a>
      <a href="">Pricing</a>
      <button className="btn" style={{backgroundColor:'#4CAF4F', color:'white', padding:10, }}>Register Now</button>
    </div>
    </nav>
    <div className="title">
      <div className="ota">

      <h1 className="main_h1">Lessons and insights <br/> <span>from 8 years</span></h1>
      <p className="main_p">Where to grow your business as a photographer: site or social media?</p>

      <button className="btn2">Register</button>
      </div>
      <img className="img2" src={logo2} alt="" />
    </div>

    <h1 className="text2">Our Clients</h1>
    <p className="text3">We have been working with some Fortune 500+ clients</p>

    <div className="main">
      <img className="img3" src={logo3} alt="" />
      <img className="img4" src={logo4} alt="" />
      <img className="img4" src={logo5} alt="" />
      <img className="img4" src={logo6} alt="" />
      <img className="img4" src={logo7} alt="" />
      <img className="img4" src={logo8} alt="" />
      <img className="img4" src={logo5} alt="" />
    </div>
    <h1 className="main__h1">Manage your entire community <br /> in a single system</h1>

<div className="main2">
    <section className="sec">
 <img className="img4" src={Icon} alt="" />
 <h1 className="section_h1">Membership <br/> Organisations</h1>
 <p className="section_p">Our membership management <br /> software provides full automation of <br/> membership renewals and payments</p>
    </section>
    <section className="sec">
 <img className="img4" src={Icon2} alt="" />
 <h1 className="section_h1">National <br /> Associations</h1>
 <p className="section_p">Our membership management <br /> software provides full automation of <br /> membership renewals and <br /> payments</p>
    </section>
    <section className="sec">
 <img className="img4" src={Icon3} alt="" />
 <h1 className="section_h1">Clubs And <br /> Groups</h1>
 <p className="section_p">Our membership management <br /> software provides full automation of <br /> membership renewals and payments</p>
    </section>
    </div>
    
    <footer>
        <img className="footer_svg" src={Frame} alt="" />
        <div className="footer_text">
          <h1 className="footer_h1">The unseen of spending three <br /> years at Pixelgrade</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed  sit amet justo ipsum. Sed <br />accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed <br /> porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam <br /> quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
          <button className="footer_btn">Learn More</button>
        </div>
    </footer>
    </>
  )
}

export default App