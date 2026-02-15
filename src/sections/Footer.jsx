import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>Terms & Conditions</p>
        </div>
        <div className="socials">
          {socialImgs.map(({name, imgPath, site, invert}, index) => (
            <a key={index} className="icon" href={site} target="_blank" rel="noreferrer">
              <img src={imgPath} alt="social icon" className={`${invert ? "invert brightness-125": ""} size-5`} />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Argha Batabyal. All rights reserved.   
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;