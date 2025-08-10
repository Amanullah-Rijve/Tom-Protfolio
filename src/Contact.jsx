import React from "react";


function Contact() {
  return (
    <div className="contact-section container py-5">
      <h2 className="text-center text-white mb-5">Contact Me</h2>

      <div className="row justify-content-center">
        <div className="col-md-8">
          <form className="contact-form p-4 rounded shadow">
            <div className="mb-3">
              <label className="form-label text-white">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-white">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-white">Message</label>
              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter your message"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-custom w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
