import "./Body.css";

function Body() {
  return (
    <div className="body">
      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
        alt="massage"
      />

      <div className="banner">
        <h2>Think Health. Think Massage.</h2>
        <p>
          We are open 9am to 6pm, Monday through Sunday.
        </p>

        <button>LEARN MORE ABOUT US</button>
        <button>CONTACT US TODAY</button>
      </div>

      <div className="content">
        <p>
          We provide professional massage therapy for better health and relaxation.
        </p>
      </div>
    </div>
  );
}
export default Body;