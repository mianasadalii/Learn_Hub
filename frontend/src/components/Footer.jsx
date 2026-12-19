// Simple footer component
function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <div className="container">
        <small>LearnHub &copy; {new Date().getFullYear()} - MERN Stack Project 1</small>
      </div>
    </footer>
  );
}

export default Footer;
