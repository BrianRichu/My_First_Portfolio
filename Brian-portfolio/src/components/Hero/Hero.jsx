import './Hero.css'
import profile from '../../assets/portfolio.jpg'

function Hero() {
  return (
    <div className='hero'>
        <img src={profile} alt="" />
        <h1>I'm Brian Richu, <span>front-end web developer</span> based in Kenya</h1>
        <p>Hi, I’m Brian — a passionate front-end developer with one year of experience bringing ideas to life through code. I love solving problems, learning new technologies, and building meaningful digital solutions. </p>

        <div className="hero-action">
            <div className="hero-connect">Connect With Me</div>
            <div className="hero-resume">My Resume</div>
        </div>
      
    </div>
  )
}

export default Hero
