import React from 'react'

const Contact = () => {

  return (
         <>
         <style>
        {`
          .contact-container {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background: #f2f2f2;
          }

          .contact-form {
            background: white;
            padding: 25px;
            border-radius: 10px;
            width: 350px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
            transition: transform 0.3s ease;
          }

          .contact-form:hover {
            transform: scale(1.03);
          }

          .contact-form h2 {
            text-align: center;
            margin-bottom: 20px;
            color: #007bff;
          }

          .contact-form label {
            font-weight: bold;
            display: block;
            margin: 10px 0 5px;
          }

          .contact-form input {
            width: 100%;
            padding: 10px;
            margin-bottom: 15px;
            border: 1px solid #ccc;
            border-radius: 5px;
            transition: border 0.3s;
          }

          .contact-form input:focus {
            border: 1px solid #007bff;
            outline: none;
          }

          .contact-form button {
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 5px;
            background: #007bff;
            color: white;
            font-weight: bold;
            cursor: pointer;
            transition: background 0.3s;
          }

          .contact-form button:hover {
            background: #0056b3;
          }
        `}
      </style>

      <div className="contact-container">
        <form className="contact-form">
          <h2>Contact Form</h2>

          <label>Name:</label>
          <input type="text" placeholder="Enter your name" />

          <label>Email:</label>
          <input type="email" placeholder="Enter your email" />

          <label>Password:</label>
          <input type="password" placeholder="Enter your password" />

          <button type="submit">SUBMIT</button>
        </form>
      </div>
         </>
  )
};

export default Contact