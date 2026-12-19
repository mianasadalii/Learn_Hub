// Simple footer component
function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto">
      <div className="container">
        <small>LearnHub Pro &copy; {new Date().getFullYear()} - MERN Stack Project 2</small>
      </div>
    </footer>
  );
}

export default Footer;
